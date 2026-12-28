// The animation viewer's catalog builder: assembles data/catalog.json from
// the inventory (kit/inventory.mjs) and the clips the capture produced
// (data/<who>/<clip>.json). The production tag is computed mechanically:
// an item is "live" when its introducing commit is an ancestor of the
// deployed commit (resolved from the game registry's lastDeploy record),
// "landed" when it is on main but not yet deployed, and era captures are
// always "historical".
//   node kit/anim-catalog.mjs [--game <dir>]
import {readdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {execSync} from 'node:child_process'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {ITEMS,ERAS,CHARACTERS} from './inventory.mjs'

const HERE=dirname(fileURLToPath(import.meta.url))
const SITE=process.env.SITE_DIR||join(HERE,'..','anim-viewer-site')
const DATA=join(SITE,'data')
const GAME=(()=>{const i=process.argv.indexOf('--game')
  return i>=0?process.argv[i+1]:'/home/z/my-project/earthtojake'})()

function git(args){try{
  return execSync('git '+args,{cwd:GAME}).toString().trim()
}catch{return ''}}

// --- the deployed commit, from the registry's own lastDeploy record ---------
const registry=readFileSync(join(GAME,'docs','agents','REGISTRY.md'),'utf8')
const lastDeploy=(()=>{try{
  const block=registry.match(/```registry\s*([\s\S]*?)```/)[1]
  const json=JSON.parse(block.slice(block.indexOf('{')))
  return json.lastDeploy
}catch(e){throw Error('registry lastDeploy unreadable: '+e.message)}})()
const ordinal=(lastDeploy.record.match(/([a-z-]+) record/i)||[])[1]
if(!ordinal)throw Error('cannot read the deploy ordinal from the registry record')
const prodCommit=(git(`log --format="%H|%s" --grep="${ordinal} record" -20`)
  .split('\n').map(l=>{const i=l.indexOf('|');return {h:l.slice(0,i),s:l.slice(i+1)}})
  .find(c=>/^deploy — /.test(c.s))||{}).h
if(!prodCommit)throw Error(`no deploy commit found for the ${ordinal} record`)
const head=git('rev-parse --short HEAD')
const isAncestor=(a,b)=>{try{
  execSync(`git merge-base --is-ancestor ${a} ${b}`,{cwd:GAME});return true
}catch{return false}}
const prodShort=prodCommit.slice(0,7)
console.log(`production: the ${ordinal} record @ ${prodShort} (worker ${lastDeploy.worker?.slice(0,8)}, bundle ${lastDeploy.bundle})`)
const tagOf=commit=>isAncestor(commit,prodCommit)?'live'
  :isAncestor(commit,head)?'landed':'unknown'

// --- what the capture produced ----------------------------------------------
const holds=existsSync(join(DATA,'hold.txt'))
  ?new Set(readFileSync(join(DATA,'hold.txt'),'utf8').split('\n').map(s=>s.trim()).filter(Boolean))
  :new Set()
const whos=existsSync(DATA)?readdirSync(DATA).filter(f=>existsSync(join(DATA,f,'_rig.json'))):[]
const produced={}
for(const who of whos){
  const files=readdirSync(join(DATA,who)).filter(f=>f.endsWith('.json')&&f!=='_rig.json')
  produced[who]=new Set(files.map(f=>f.replace(/\.json$/,'')))
  const rig=JSON.parse(readFileSync(join(DATA,who,'_rig.json'),'utf8'))
  console.log(`${who}: ${files.length} clips, ${rig.names.length} bones, bind ${rig.bindModel?'yes':'none'}`)
}

// --- assemble ---------------------------------------------------------------
// Era clips attach to the base items whose segment the era recorded. An
// era segment name maps to the current clip id that superseded it.
function eraItemsFor(era){
  return era.segments.map(seg=>{
    const item=ITEMS.find(i=>i.id===seg)
      ||ITEMS.find(i=>i.id.startsWith('hang-')&&i.id.endsWith('-'+seg))
    return item?item.id:null
  }).filter(Boolean)
}
const groups={}
for(const item of ITEMS){
  const tag=item.id==='spider'?null:tagOf(item.intro[0])
  const row={id:item.id,label:item.label,tag,intro:item.intro[0],date:item.intro[1]}
  if(item.pin)row.pin=item.pin
  if(item.note)row.note=item.note
  row.eras=ERAS.filter(e=>eraItemsFor(e).includes(item.id))
    .map(e=>({era:e.id,clipId:`${e.id}__${item.id}`,label:e.label,date:e.date,commit:e.commit,note:e.note}))
  ;(groups[item.group]??=[]).push(row)
}
const catalog={
  generated:new Date().toISOString().slice(0,10),
  engine:head,
  production:{commit:prodShort,ordinal,bundle:lastDeploy.bundle,sha256:lastDeploy.sha256,
    worker:lastDeploy.worker,when:lastDeploy.when},
  characters:CHARACTERS.map(c=>({...c,
    clips:produced[c.id]?produced[c.id].size:0,
    eras:ERAS.filter(e=>produced[c.id]&&produced[c.id].has(`${e.id}__${eraItemsFor(e)[0]||''}`)).length,
    listed:!holds.has(c.id)&&(produced[c.id]?.size||0)>0})),
  groups:Object.entries(groups).map(([label,items])=>({label,items})),
  eras:ERAS.map(e=>({id:e.id,label:e.label,date:e.date,commit:e.commit,note:e.note,
    segments:e.segments})),
}
writeFileSync(join(DATA,'catalog.json'),JSON.stringify(catalog))
// Coverage report: which current items have no clip anywhere yet.
const missing=ITEMS.filter(i=>!whos.some(w=>produced[w]?.has(i.id))).map(i=>i.id)
console.log('catalog written:',ITEMS.length,'current items,',ERAS.length,'eras,',whos.length,'characters')
if(missing.length)console.log('no clips yet for:',missing.join(', '))
