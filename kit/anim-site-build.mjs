// Build the animation viewer site: vite bundle + the pack blocks and the
// captured data copied in as static files, ready for GitHub Pages.
// The scene chunks are written straight from the pack sources (pack.bin +
// out/people/*.bin, split exactly like the game's builds) — copying the
// capture build's scene dir instead would clobber the site's blocks
// whenever that build is stale.
//   node scripts/anim-site-build.mjs
import {execSync} from 'node:child_process'
import {mkdirSync,readdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'

const HERE=dirname(fileURLToPath(import.meta.url))
const SITE=join(HERE,'..','anim-viewer-site')
const DIST=join(SITE,'dist')
const GAME=join(HERE,'..','earthtojake')
const hash=b=>createHash('sha256').update(b).digest('hex')

execSync('node '+join(GAME,'node_modules','vite','bin','vite.js')+' build',{cwd:SITE,stdio:'inherit'})
mkdirSync(join(DIST,'scene'),{recursive:true})
mkdirSync(join(DIST,'data'),{recursive:true})
if(existsSync(join(SITE,'data'))){
  for(const f of readdirSync(join(SITE,'data')))
    if(f.endsWith('.json'))writeFileSync(join(DIST,'data',f),readFileSync(join(SITE,'data',f)))
  // The original ASM2 model rides along; the retired retarget chunks do not.
  const asm2=join(SITE,'data','spider-asm2')
  if(existsSync(asm2)){
    mkdirSync(join(DIST,'data','spider-asm2'),{recursive:true})
    for(const f of readdirSync(asm2))
      if(!/^chunk-\d+\.bin$/.test(f))
        writeFileSync(join(DIST,'data','spider-asm2',f),readFileSync(join(asm2,f)))
  }
}else console.log('no data dir yet')

// Every chunk the defines reference, written from its source pack.
const step=4*1024*1024
function split(pack){
  const slug=hash(pack).slice(0,16),parts=[]
  for(let o=0;o<pack.length;o+=step)
    parts.push({slug,n:parts.length,bytes:pack.subarray(o,o+step)})
  return parts
}
let written=0
const emit=pack=>{for(const p of split(pack)){
  writeFileSync(join(DIST,'scene',`${p.slug}-${p.n}`),p.bytes);written++}}
emit(readFileSync(join(GAME,'out','pack.bin')))
const people=existsSync(join(GAME,'out','people'))
  ?readdirSync(join(GAME,'out','people')).filter(f=>f.endsWith('.bin')):[]
for(const f of people)emit(readFileSync(join(GAME,'out','people',f)))
console.log('dist ready:',
  written,'scene chunks from',1+people.length,'packs,',
  readdirSync(join(DIST,'data')).filter(f=>f.endsWith('.json')).length,'data files')
