// The viewer's character catalog: one entry per successfully captured
// character, Spider-Man first. Run after anim-capture.mjs.
//   node scripts/anim-catalog.mjs
import {readdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

const DATA=join(dirname(fileURLToPath(import.meta.url)),'..','anim-viewer-site','data')
// hold.txt lists ids whose data stays but whose catalog entry waits (a
// broken pack, an unverified render): the viewer never lists them.
const hold=existsSync(join(DATA,'hold.txt'))
  ?new Set(readFileSync(join(DATA,'hold.txt'),'utf8').split('\n')
    .map(s=>s.trim()).filter(Boolean))
  :new Set()
const ids=(existsSync(DATA)?readdirSync(DATA):[])
  .filter(f=>f.endsWith('.json')&&f!=='catalog.json')
  .filter(f=>!hold.has(f.replace(/\.json$/,'')))
  .map(f=>f.replace(/\.json$/,''))
  .sort((a,b)=>(a==='spider'?-1:b==='spider'?1:a<b?-1:1))
writeFileSync(join(DATA,'catalog.json'),JSON.stringify(ids))
console.log('catalog:',ids.join(', '))
