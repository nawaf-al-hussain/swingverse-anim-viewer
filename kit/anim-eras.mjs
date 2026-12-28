// The historical-era capture runner: for every era in kit/inventory.mjs,
// checks the game out at its commit in a git worktree, builds the capture
// build there (sharing node_modules and the recovered packs), records the
// era's segments for every catalog character with CLIP_PREFIX=<era>__,
// then removes the worktree. Fully resumable — existing era clips with a
// matching engine stamp are skipped by the capture kit itself.
//   node kit/anim-eras.mjs [--eras id,id] [--chars id,id] [--force]
import {spawn,spawnSync} from 'node:child_process'
import {mkdirSync,existsSync,symlinkSync,rmSync,writeFileSync,readdirSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {ERAS,CHARACTERS} from './inventory.mjs'

const HERE=dirname(fileURLToPath(import.meta.url))
const GAME=process.env.GAME_DIR||'/home/z/my-project/earthtojake'
const ERAS_ROOT=process.env.ERAS_ROOT||'/home/z/my-project/work/eras'
const CHROME=process.env.CHROME||(()=>{try{
  const root=join(process.env.HOME,'.cache','ms-playwright')
  const dir=readdirSync(root).filter(n=>n.startsWith('chromium_headless_shell-'))
    .sort().reverse()[0]
  return join(root,dir,'chrome-headless-shell-linux64','chrome-headless-shell')
}catch{return ''}})()
const KIT=join(HERE,'anim-capture.mjs')

const argv=process.argv.slice(2)
const flag=s=>{const i=argv.indexOf(s);return i>=0?argv.splice(i,2)[1]:null}
const onlyEras=flag('--eras')?.split(',').filter(Boolean)
const onlyChars=flag('--chars')?.split(',').filter(Boolean)
const force=argv.includes('--force')
const chars=onlyChars||CHARACTERS.map(c=>c.id)
const eras=ERAS.filter(e=>!onlyEras||onlyEras.includes(e.id))
const killed=[]

function sh(cmd,cwd,env){const r=spawnSync(cmd,{cwd,shell:'/bin/bash',encoding:'utf8',
  env:{...process.env,...env}})
  return r}

async function main(){
  // One long-lived chromium for every era.
  spawnSync('pkill',['-f','chrome-headless-shell'])
  await new Promise(r=>setTimeout(r,800))
  const chrome=spawn(CHROME,['--headless','--remote-debugging-port=9222',
    '--use-angle=swiftshader','--disable-dev-shm-usage','--enable-unsafe-swiftshader',
    '--enable-webgl','--no-sandbox','--disable-gpu-sandbox','about:blank'],{stdio:'ignore'})
  killed.push(()=>chrome.kill('SIGKILL'))
  await new Promise(r=>setTimeout(r,3500))
  mkdirSync(ERAS_ROOT,{recursive:true})
  const report=[]
  try{
    for(const era of eras){
      const wt=join(ERAS_ROOT,era.id)
      console.log(`\n=== era ${era.id} @ ${era.commit} — ${era.label}`)
      if(existsSync(wt)){sh(`git worktree remove --force ${wt}`,GAME);rmSync(wt,{recursive:true,force:true})}
      let r=sh(`git worktree add --detach ${wt} ${era.commit}`,GAME)
      if(r.status!==0){console.log('worktree failed:',r.stderr?.slice(0,200));report.push({era:era.id,error:'worktree'});continue}
      // Share the dependency tree and the recovered build inputs; the era
      // build writes its own out/capture.
      symlinkSync(join(GAME,'node_modules'),join(wt,'node_modules'))
      mkdirSync(join(wt,'out'),{recursive:true})
      symlinkSync(join(GAME,'out','pack.bin'),join(wt,'out','pack.bin'))
      symlinkSync(join(GAME,'out','people'),join(wt,'out','people'))
      symlinkSync(join(GAME,'out','sound'),join(wt,'out','sound'))
      r=sh('npx vite build --mode capture',wt)
      if(r.status!==0){console.log('era build failed');report.push({era:era.id,error:'build'});continue}
      r=sh(`node ${KIT} --chars ${chars.join(',')} --only ${era.segments.join(',')}${force?' --force':''}`,
        HERE,{GAME_DIR:wt,CLIP_PREFIX:era.id+'__'})
      if(r.status!==0){console.log('era capture failed');report.push({era:era.id,error:'capture'});continue}
      report.push({era:era.id,commit:era.commit,ok:true})
      sh(`git worktree remove --force ${wt}`,GAME)
      rmSync(wt,{recursive:true,force:true})
    }
  }finally{
    for(const k of killed)k()
  }
  writeFileSync(join(SITE_DIR_DATA(),'era-report.json'),JSON.stringify(report,null,1))
  console.log('\nera runner done:',JSON.stringify(report))
}
function SITE_DIR_DATA(){
  const site=process.env.SITE_DIR||join(HERE,'..','anim-viewer-site')
  return join(site,'data')
}
main().catch(e=>{console.error(e);process.exit(1)})
