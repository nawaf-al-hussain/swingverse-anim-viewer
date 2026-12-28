// The animation viewer's fallback build: esbuild instead of vite (the vite
// config loader resolves 'vite' outside the game's node_modules). Same
// defines injected into the bundle, so the game's own pack loader runs
// unmodified. Static files are copied after the bundle.
//   node scripts/anim-esbuild.mjs
import {execFileSync} from 'node:child_process'
import {cpSync,mkdirSync,readdirSync,existsSync,readFileSync,writeFileSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'

const HERE=dirname(fileURLToPath(import.meta.url))
const SITE=process.env.SITE_DIR||join(HERE,'..','anim-viewer-site')
const GAME=process.env.GAME_DIR||join(HERE,'..','earthtojake')
const DIST=join(SITE,'dist')
const hash=b=>createHash('sha256').update(b).digest('hex')

const step=4*1024*1024
function split(pack){
  const slug=hash(pack).slice(0,16),parts=[]
  for(let o=0;o<pack.length;o+=step)
    parts.push({url:'./scene/'+slug+'-'+parts.length,offset:o,length:Math.min(step,pack.length-o)})
  return parts
}
const parts=split(readFileSync(join(GAME,'out','pack.bin')))
const peopleBin=id=>readFileSync(join(GAME,'out','people',id+'.bin'))
const people=Object.fromEntries((existsSync(join(GAME,'out','people'))?
  readdirSync(join(GAME,'out','people')):[]).filter(f=>f.endsWith('.bin')).sort()
  .map(f=>[f.slice(0,-4),split(peopleBin(f.slice(0,-4)))]))

mkdirSync(join(DIST,'assets'),{recursive:true})
mkdirSync(join(DIST,'scene'),{recursive:true})
mkdirSync(join(DIST,'data'),{recursive:true})
// The chunk files themselves: every pack referenced by the defines must be
// served from dist/scene/. (They used to arrive as a side effect of the
// last capture build — which broke the moment out/people changed under it.)
const writeChunks=(pack,prs)=>{for(const p of prs)
  writeFileSync(join(DIST,'scene',p.url.slice(p.url.lastIndexOf('/')+1)),
    pack.subarray(p.offset,p.offset+p.length))}
writeChunks(readFileSync(join(GAME,'out','pack.bin')),parts)
for(const [id,prs] of Object.entries(people))writeChunks(peopleBin(id),prs)
// Cache-busting stamp: hashed from the viewer source BEFORE bundling (the
// bundle itself contains the stamp, so hashing the bundle would be circular).
const SRC=join(HERE,'src') // the kit's own src/ is the canonical viewer source
const stamp=hash(readFileSync(join(SRC,'app.js'))).slice(0,10)
execFileSync(join(GAME,'node_modules','esbuild','bin','esbuild'),
  [join(SRC,'app.js'),'--bundle','--format=esm',
  '--outfile='+join(DIST,'assets','app.js'),
  '--define:__SCENE_PARTS__='+JSON.stringify(parts),
  '--define:__PEOPLE__='+JSON.stringify(people),
  '--define:__CAPTURE__=false',
  '--define:__EDGE__=false',
  '--define:__BUILD__='+JSON.stringify(stamp),
  '--define:__SITE__='+JSON.stringify({origin:'',title:'swingverse animations'}),
],{stdio:'inherit',env:{...process.env,NODE_PATH:join(GAME,'node_modules')}})
// Every publish changes app.js/data under the same URLs, and both the CDN
// and the user's browser happily serve the stale pair (old code + new data
// = the crash users saw). Stamp every reference with the build stamp so
// each publish gets fresh URLs everywhere.
cpSync(join(SRC,'style.css'),join(DIST,'assets','style.css'))
// The source template lives beside the kit (the repo root's index.html is
// the BUILT page the Pages site serves — never read it as the template).
let html=readFileSync(join(HERE,'index.html'),'utf8')
html=html.replace('/src/style.css','./assets/style.css?v='+stamp)
  .replace('/src/app.js','./assets/app.js?v='+stamp)
writeFileSync(join(DIST,'index.html'),html)
if(existsSync(join(GAME,'out','capture','scene')))
  cpSync(join(GAME,'out','capture','scene'),join(DIST,'scene'),{recursive:true})
if(existsSync(join(SITE,'data')))
  cpSync(join(SITE,'data'),join(DIST,'data'),{recursive:true})
console.log('dist ready:',
  readdirSync(join(DIST,'scene')).length,'scene blocks,',
  readdirSync(join(DIST,'data')).filter(f=>f.endsWith('.json')).length,'data files')
