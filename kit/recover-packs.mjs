// Recover out/pack.bin + out/people/*.bin from the swingverse-anim-viewer
// GitHub Pages site. The viewer build inlines the same __SCENE_PARTS__ /
// __PEOPLE__ defines the game bundles do, and serves every chunk as a plain
// static file — no handshake needed. Every recovered pack is byte-verified
// against its own slug (sha256, first 16 hex). The scene pack itself is
// recovered separately from production with the game's own
// scripts/recover-scene.mjs (the deployed viewer bundle carries only the
// people map).
//   node recover-packs.mjs <game-repo-dir>
import {writeFileSync, mkdirSync, existsSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'

const BASE = 'https://nawaf-al-hussain.github.io/swingverse-anim-viewer/'
const GAME = process.argv[2]
if (!GAME) throw Error('usage: node recover-packs.mjs <game-repo-dir>')
const slug = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 16)

const entry = /\{\s*"?url"?\s*:\s*"\.\/scene\/([0-9a-f]{16})-(\d+)"\s*,\s*"?offset"?\s*:\s*(\d+)\s*,\s*"?length"?\s*:\s*(\d+)\s*\}/g

function parseArray(text, start) {
  let depth = 0, end = -1
  for (let i = start; i < text.length; i++) {
    if (text[i] === '[') depth++
    else if (text[i] === ']') { depth--; if (!depth) { end = i; break } }
  }
  if (end < 0) throw Error('unbalanced array at ' + start)
  return {text: text.slice(start, end + 1), end}
}
function parseParts(arrText, label) {
  const parts = []
  for (const m of arrText.matchAll(entry)) {
    const n = +m[2]
    if (n !== parts.length) throw Error(`${label}: unexpected part index ${n}`)
    parts.push({slug: m[1], url: `${m[1]}-${n}`, offset: +m[3], length: +m[4]})
  }
  if (!parts.length) throw Error(label + ': parsed empty')
  return parts
}

console.log('fetching the deployed viewer bundle…')
const BUNDLE = '/tmp/viewer-bundle.js'
if (!existsSync(BUNDLE)) {
  const html = await (await fetch(BASE, {headers: {'cache-control': 'no-store'}})).text()
  const ref = html.match(/assets\/(?:app|index-[\w-]+)\.js(?:\?v=[\w-]+)?/)?.[0]
  if (!ref) throw Error('no app bundle reference on the viewer page')
  writeFileSync(BUNDLE, Buffer.from(await (await fetch(BASE + ref, {headers: {'cache-control': 'no-store'}})).arrayBuffer()))
}
const js = (await import('node:fs')).readFileSync(BUNDLE, 'utf8')
console.log('bundle:', js.length, 'bytes')

// The deployed viewer bundle has no __SCENE_PARTS__ (people-only build); the
// scene pack is recovered separately from production (recover-scene.mjs).
let sceneStart = -1
for (const m of js.matchAll(/\[\s*\{\s*"?url"?\s*:/g)) {
  const before = js.slice(Math.max(0, m.index - 16), m.index)
  if (/[:,]\s*$/.test(before) || /"\s*$/.test(before)) continue
  sceneStart = m.index
  break
}
const sceneParts = sceneStart >= 0
  ? parseParts(parseArray(js, sceneStart).text, 'scene')
  : null
if (sceneParts) console.log(`scene: ${sceneParts.length} chunk(s), slug ${sceneParts[0].slug}`)
else console.log('scene: not in the viewer bundle (recovering from production instead)')

// The people map: every other chunk array, keyed by the pack id that owns it
// (quoted or minified-bare keys both accepted).
const people = {}
for (const m of js.matchAll(/["']?([\w$-]+)["']?\s*:\s*\[\s*\{\s*"?url"?\s*:\s*"\.\/scene\//g)) {
  const id = m[1]
  if (!/^[a-z][a-z0-9_-]*$/i.test(id)) continue
  const arrStart = js.indexOf('[', m.index)
  const arr = parseArray(js, arrStart)
  if (!arr.text.includes('"./scene/')) continue
  people[id] = parseParts(arr.text, id)
}
const ids = Object.keys(people).sort()
console.log(`people map: ${ids.length} pack(s): ${ids.join(',')}`)
const NEED = ['spider', 'gwen', 'ghost', 'nia', 'tam', 'iron', 'miles', 'miles-fn']
const missing = NEED.filter(id => !people[id])
if (missing.length) throw Error('catalog characters missing from the people map: ' + missing.join(','))
if (!ids.length) throw Error('people map looks truncated — refusing to write')

async function getChunk(url, tries = 3) {
  for (let k = 0; k < tries; k++) {
    try {
      const res = await fetch(BASE + 'scene/' + url, {headers: {'cache-control': 'no-store'}})
      if (!res.ok) throw Error('HTTP ' + res.status)
      return Buffer.from(await res.arrayBuffer())
    } catch (e) {
      if (k === tries - 1) throw Error(`chunk ${url}: ${e.message}`)
      await new Promise(r => setTimeout(r, 1500))
    }
  }
}

async function recover(label, parts, dest) {
  const pieces = new Array(parts.length)
  const queue = parts.map((part, i) => ({part, i}))
  const workers = Array.from({length: 4}, async () => {
    while (queue.length) {
      const {part, i} = queue.shift()
      const buf = await getChunk(part.url)
      if (buf.length !== part.length) throw Error(`${part.url}: ${buf.length} B != ${part.length}`)
      pieces[i] = buf
    }
  })
  await Promise.all(workers)
  const bytes = Buffer.concat(pieces)
  const hash = slug(bytes)
  if (hash !== parts[0].slug) throw Error(`${label}: hash ${hash} != slug ${parts[0].slug}`)
  writeFileSync(dest, bytes)
  console.log(`recovered ${label}: ${bytes.length} B, slug ${hash}`)
  return bytes.length
}

mkdirSync(join(GAME, 'out', 'people'), {recursive: true})
let total = 0
if (sceneParts) total += await recover('pack.bin', sceneParts, join(GAME, 'out', 'pack.bin'))
for (const id of ids) total += await recover('people/' + id, people[id], join(GAME, 'out', 'people', id + '.bin'))
console.log(`DONE: ${sceneParts ? 'pack.bin + ' : ''}${ids.length} people packs, ${total} bytes total`)
