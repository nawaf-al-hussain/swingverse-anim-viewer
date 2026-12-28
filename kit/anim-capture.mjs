// The swingverse animation capture: boots each character in the offline
// capture build, pauses the motor, and drives the player's own update()
// with synthetic actions for every state and every variation the engine
// knows — recording the rig's bone tracks per tick. Clips land as one small
// file each (data/<who>/<clip>.json) so the viewer can lazy-load them; the
// rig facts (names, rest, bind, baked clips) land beside them as _rig.json.
//
//   node kit/anim-capture.mjs [who ...]            default: all characters
//     --chars spider,tam     subset of characters
//     --only idle,run        subset of clip ids (current segments only)
//     --force                re-record clips that already exist with the
//                            same engine stamp
// Existing clips whose engine stamp matches the current tree are skipped
// (resume); a clip from another engine commit is re-recorded.
import {spawn,spawnSync,execSync} from 'node:child_process'
import {mkdirSync,writeFileSync,existsSync,readFileSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

const HERE=dirname(fileURLToPath(import.meta.url))            // <repo>/kit
// The run layout: SITE_DIR holds data/ (the workspace layout symlinks the
// repo's anim-viewer-site here); GAME_DIR is the game clone to capture
// from. Both default to the layout the kit was born in.
const SITE=process.env.SITE_DIR||join(HERE,'..','anim-viewer-site')
const DATA=join(SITE,'data')
const GAME=process.env.GAME_DIR||'/home/z/my-project/earthtojake'
const BASE='http://localhost:8123'
const FPS=30
// Playwright rides the game's own node_modules.
const {chromium}=await import('file://'+join(GAME,'node_modules/playwright-core/index.mjs'))
// Era runs (historical captures) set CLIP_PREFIX=<era>__ so their clips
// land beside the current ones without clobbering them, and skip the rig
// file (the current run owns it).
const PREFIX=process.env.CLIP_PREFIX||''

// The swing release all take/shape segments ride, and the crest release the
// shapes ride. Self-contained sources: they are evaled inside the page.
const SWING_SRC=`(t)=>t<2.4?{mode:'swing',vel:[0,-2,14],anchor:[0,4.2,-2],hand:1,tension:.8}:{mode:'air',vel:[0,-6,16],clearance:60}`
const HANG_SRC=`(t)=>t<.9?{mode:'swing',vel:[0,0,20],anchor:[0,4.2,-2],hand:1,tension:1}:{mode:'air',vel:[0,4,20],releaseRise:20,releaseQuality:1,clearance:25}`
const TRICK_SRC=(speed,rise,vel)=>`(t)=>t<1.2?{mode:'swing',vel:[0,0,${speed}],anchor:[0,4.2,-2],hand:1,tension:1}:{mode:'air',vel:[${vel}],releaseRise:${rise},releaseQuality:1,clearance:25}`

// The catalog: every animation and variation the engine draws, by the
// action that draws it. name -> {ticks, speed, boot, srcFn | act(t) fields}.
// Ground states walk the same rig; the swing family hangs off a synthetic
// anchor above the body. ?take pins a swing family, ?shape pins a crest
// shape, ?trick pins a flourish, ?vary pins the seeded variation — all
// capture-build-only.
export const SEGMENTS=[
  {name:'idle',        ticks:75, speed:0,    act:t=>({mode:'ground'})},
  {name:'walk',        ticks:90, speed:2.55, act:t=>({mode:'ground',vel:[0,0,2.55]})},
  {name:'run',         ticks:90, speed:7.6,  act:t=>({mode:'ground',vel:[0,0,7.6]})},
  {name:'sprint',      ticks:75, speed:17.4, act:t=>({mode:'ground',vel:[0,0,17.4]})},
  {name:'skid',        ticks:48, speed:11,   act:t=>({mode:'ground',vel:[0,0,11],move:'skid'})},
  {name:'perch',       ticks:45, speed:0,    act:t=>({mode:'ground',move:'perch'})},
  {name:'windup',      ticks:60, speed:0,    act:t=>({mode:'ground',windup:1,vel:[0,0,.3]})},
  {name:'perch-hold',  ticks:60, speed:0,    act:t=>({mode:'ground',perched:1,windup:1,beam:[0,4.05,-2],beamRadius:.18})},
  {name:'perch-rest',  ticks:60, speed:0,    act:t=>({mode:'ground',perched:1,windup:1})},
  // The vault stream: the hurdle (rise under .57), the braced vault above
  // it, the speed vault out of a run (action.rushed), and the family-styled
  // variants the same draw serves (?take pins the style the vault reads).
  {name:'vault-step',  ticks:48, speed:6,  boot:'take=4&vary=.5',
    act:t=>({mode:'vault',vel:[0,0,6],rise:.42,crest:.1})},
  {name:'vault',       ticks:48, speed:8,  boot:'take=4&vary=.5',
    act:t=>({mode:'vault',vel:[0,0,8],rise:1.15,crest:.14})},
  {name:'vault-speed', ticks:48, speed:12, boot:'take=4&vary=.5',
    act:t=>({mode:'vault',vel:[0,0,12],rise:1.15,crest:.14,rushed:1})},
  {name:'vault-tuck',  ticks:48, speed:8,  boot:'take=2&vary=.5',
    act:t=>({mode:'vault',vel:[0,0,8],rise:1.15,crest:.14})},
  {name:'vault-split', ticks:48, speed:8,  boot:'take=1&vary=.5',
    act:t=>({mode:'vault',vel:[0,0,8],rise:1.15,crest:.14})},
  {name:'vault-turn',  ticks:48, speed:8,  boot:'take=3&vary=.5',
    act:t=>({mode:'vault',vel:[0,0,8],rise:1.15,crest:.14})},
  {name:'jump',        ticks:45, speed:3,    act:t=>({mode:'jump',vel:[0,6.4,3]})},
  {name:'fall',        ticks:60, speed:2,    act:t=>({mode:'air',vel:[0,-9.4,2]})},
  {name:'dive',        ticks:60, speed:0,    act:t=>({mode:'air',dive:true,vel:[0,-13.5,0]})},
  {name:'descent-long',ticks:200,speed:2,    act:t=>({mode:'air',vel:[0,-15,2],clearance:90})},
  {name:'descent-steep',ticks:200,speed:2,   act:t=>({mode:'air',vel:[0,-42,1],clearance:90})},
  {name:'spear',       ticks:80, speed:0,    boot:'take=0', act:t=>({mode:'air',dive:true,vel:[0,-40,0],clearance:90})},
  {name:'wallrun',     ticks:60, speed:8,    act:t=>({mode:'air',vel:[0,2.2,7.4],runWall:[1,0,0]})},
  {name:'glide',       ticks:135,speed:17,
    srcFn:`(t)=>({mode:'air',gliding:1,glide:Math.max(.08,1-t/4.5),vel:[0,-5,17]})`},
  {name:'swim',        ticks:90, speed:2.2,  act:t=>({mode:'swim',vel:[0,0,2.2]})},
  {name:'land-step',   ticks:36, speed:2,    act:t=>({mode:'land',impact:5,vel:[0,0,2]})},
  {name:'land-crouch', ticks:48, speed:1,    act:t=>({mode:'land',impact:15,vel:[0,0,1]})},
  {name:'land-roll',   ticks:54, speed:8,    act:t=>({mode:'land',impact:30,vel:[0,0,8]})},
  {name:'land-three',  ticks:48, speed:2,    boot:'vary=.1', act:t=>({mode:'land',impact:40,vel:[0,0,2]})},
  {name:'land-three-b',ticks:48, speed:2,    boot:'vary=.9', act:t=>({mode:'land',impact:40,vel:[0,0,2]})},
  {name:'swing-point', ticks:120,speed:9,    act:t=>({mode:'swing',vel:[0,0,9],anchor:[0,4.2,-2],hand:1,tension:1})},
  {name:'swing-corner',ticks:120,speed:9,    act:t=>({mode:'swing',vel:[0,0,9],anchor:[0.8,4.2,-2],hand:1,tension:1,move:'corner',cornerLeft:[-1,0,0]})},
  {name:'line-idle',   ticks:210,speed:.4,   srcFn:`(t)=>({mode:'swing',vel:[0,0,.4],anchor:[0,4.2,-2],hand:1,tension:1,catchAge:t-1.5})`},
  {name:'zip',         ticks:48, speed:12,   act:t=>({mode:'swing',vel:[0,4.5,10],anchor:[0,3.6,-3],hand:1,move:'zip'})},
  {name:'launch',      ticks:45, speed:3,    act:t=>({mode:'jump',vel:[0,7.2,4],move:'launch'})},
  {name:'hoist',       ticks:40, speed:0,    srcFn:`(t)=>({mode:'ground',hoist:t*1.6})`},
  {name:'catch',       ticks:30, speed:9,    srcFn:`(t)=>({mode:'swing',vel:[0,0,9],anchor:[0,4.2,-2],hand:1,tension:1,catchAge:t-.05,catchSpeed:34})`},
  // Tricks: the acrobat fires them on the swing->air transition; ?trick=name
  // pins the pick (rehearsedTrick) and the thresholds below still qualify.
  {name:'trick-flip',   ticks:90, speed:22, boot:'trick=flip',   srcFn:TRICK_SRC(22,24,'0,3.5,22')},
  {name:'trick-back',   ticks:90, speed:22, boot:'trick=back',   srcFn:TRICK_SRC(22,28,'0,4.5,22')},
  {name:'trick-front',  ticks:90, speed:40, boot:'trick=front',  srcFn:TRICK_SRC(40,4,'0,1,40')},
  {name:'trick-twist',  ticks:90, speed:9,  boot:'trick=twist',  srcFn:TRICK_SRC(9,15,'0,3,9')},
  {name:'trick-barrel', ticks:90, speed:28, boot:'trick=barrel', srcFn:TRICK_SRC(28,6,'0,2,28')},
  {name:'trick-cork',   ticks:90, speed:28, boot:'trick=cork',   srcFn:TRICK_SRC(28,25,'0,7,28')},
  {name:'trick-double', ticks:90, speed:31, boot:'trick=double', srcFn:TRICK_SRC(31,29,'0,9,31')},
  // The swing families: the base pendulum rides swing-point; the grounded
  // families (1-4) ride idle/walk/run; the nine cast-only takes 5..13 each
  // get their own pinned clip (?take=N&vary=.75).
  ...[5,6,7,8,9,10,11,12,13].map(n=>({
    name:`take-${n}-${['speedline','lazyhang','plumb','swan','swallow','helix','sail','compass','kite'][n-5]}`,
    ticks:150, speed:14, boot:`take=${n}&vary=.75`, srcFn:SWING_SRC})),
  // The crest shapes: the release figures, one per segment (?shape=N).
  ...['arch','hurdle','float','star','reach','coil','pike','needle','hammock','scroll','drop']
    .map((nm,n)=>({name:`hang-${n}-${nm}`, ticks:60, speed:20, boot:`shape=${n}&vary=.3`, srcFn:HANG_SRC})),
]
export const DANCES=[['moonwalk',9],['sway',5],['gun',3.4],['wave',3.2],
  ['heart',3.8],['box',3.6],['stretch',3.6],['peace',2.6],['bow',3]]
export const CHARS=['spider','gwen','ghost','miles-fn','nia','tam','miles','iron']

// In-page recorder: pauses the motor, then replays ticks through the
// player's own update and reads the rig. Vectors are cloned from the
// player's own live Vector3s so the solvers see real three objects.
export const RECORDER=()=>{window.__anim={
  ready(){return typeof rook!=='undefined'&&rook&&rook.bones&&rook.bones.length},
  names(){return rook.bones.map(b=>b.name)},
  rest(){rook.root.updateMatrixWorld(true)
    return rook.bones.map(b=>[b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w,
      +b.position.x.toFixed(5),+b.position.y.toFixed(5),+b.position.z.toFixed(5)])},
  // The rig's own bind: the skinned mesh's bone inverses, so the viewer can
  // adopt the capture's live bind verbatim (the row-3 fix).
  bind(){let mesh=null;rook.root.traverse(o=>{if(o.isSkinnedMesh&&!mesh)mesh=o})
    if(!mesh||!mesh.skeleton)return null
    return {count:mesh.skeleton.bones.length,
      names:mesh.skeleton.bones.map(b=>b.name),
      inverses:mesh.skeleton.boneInverses.map(m=>m.toArray())}},
  animations(){return (rook.animations||[]).map(c=>({name:c.name,duration:c.duration}))},
  V(a){const v=rook.feet[0].clone().setScalar(0);if(a)v.set(a[0],a[1],a[2]);return v},
  // One tick: build the action, call the engine, read the rig.
  tick(c){const a=c.a||{};const action={mode:a.mode||'ground',age:c.t-(a.age0||0),
    velocity:this.V(a.vel),hand:a.hand||0,
    anchor:a.anchor?this.V(a.anchor):null,wall:null,support:null,grade:null,sample:null,
    impact:a.impact||0,tension:a.tension||0,dive:!!a.dive,touchdown:Infinity,
    rise:a.rise||0,crest:a.crest||0,
    clearance:a.clearance||25,
    boundary:false,ascent:null,hoist:a.hoist??null,holdDist:a.holdDist||0,
    catchAge:a.catchAge??Infinity,catchSpeed:a.catchSpeed||0,
    releaseRise:a.releaseRise||0,releaseQuality:a.releaseQuality||0,
    move:a.move||null,moveAge:a.move!=null?c.t-(a.age0||0):0,flow:0,
    perched:a.perched||false,windup:a.windup||false,
    gliding:a.gliding||false,glide:a.glide??1,
    beam:a.beam?this.V(a.beam):null,beamRadius:a.beamRadius||0,
    beamAxis:a.beamAxis?this.V(a.beamAxis):null,beamJoint:a.beamJoint?this.V(a.beamJoint):null,
    releaseQuality:a.releaseQuality||0,releaseAge:Infinity,hang:a.hang||0,speed:c.s,swivel:0,
    cornerLeft:a.cornerLeft?this.V(a.cornerLeft):null,cornerRight:null,runWall:a.runWall?this.V(a.runWall):null,
    rushed:a.rushed||false}
    rook.update(c.t,c.dt,c.s,c.r,action)
    rook.root.updateMatrixWorld(true)
    const out=new Float32Array(rook.bones.length*7)
    for(let i=0;i<rook.bones.length;i++){const b=rook.bones[i]
      out[i*7]=b.quaternion.x;out[i*7+1]=b.quaternion.y;out[i*7+2]=b.quaternion.z;out[i*7+3]=b.quaternion.w
      out[i*7+4]=b.position.x;out[i*7+5]=b.position.y;out[i*7+6]=b.position.z}
    return {root:[+rook.root.position.x.toFixed(3),+rook.root.position.y.toFixed(3),
      +rook.root.position.z.toFixed(3),+rook.root.quaternion.x.toFixed(3),
      +rook.root.quaternion.y.toFixed(3),+rook.root.quaternion.z.toFixed(3),
      +rook.root.quaternion.w.toFixed(3)],
      bones:Array.from(out).map(v=>+v.toFixed(3))}},
  // A whole segment in one round trip: N ticks of the same action family.
  segment(name,ticks,speed,actFnSrc,age0=0){
    const actFn=eval(actFnSrc);const frames=[];const dt=1/30
    for(let k=0;k<ticks;k++){const t=k*dt
      frames.push(this.tick({t,dt,s:speed,r:k===0,a:{...actFn(t),age0}}))}
    return frames},
}}

function startServer(){
  const p=spawn('node',[join(GAME,'scripts/serve-capture.mjs')],{cwd:GAME,detached:true,stdio:'ignore'})
  p.unref();return new Promise(res=>setTimeout(()=>res(true),800))
}
export function serve(){ // out/capture static server, unless already up
  return new Promise(res=>{
    fetch(BASE+'/index.html').then(async r=>{
      if(!r.ok)return res(startServer())
      const local=readFileSync(join(GAME,'out','capture','index.html'),'utf8')
        .match(/index-[\w-]+\.js/)?.[0]
      const remote=(await r.text()).match(/index-[\w-]+\.js/)?.[0]
      if(local&&remote&&local!==remote){
        spawnSync('pkill',['-f','serve-capture.mjs'])
        await new Promise(r=>setTimeout(r,600))
        return res(startServer())
      }
      res(true)
    }).catch(()=>res(startServer()))
  })
}

// The engine commit the clips are captured from.
const ENGINE=(()=>{try{
  return execSync('git rev-parse --short HEAD',{cwd:GAME}).toString().trim()
}catch{return ''}})()
export async function boot(page,who,extra=''){ // capture build -> title -> play -> rook
  await page.goto(`${BASE}/?who=${who}&spiderprobe=1${extra?`&${extra}`:''}&t=${Date.now()}`,
    {waitUntil:'commit',timeout:60000})
  for(let i=0;i<45;i++){
    await page.waitForTimeout(1500)
    if(await page.evaluate(()=>window.__anim&&window.__anim.ready()))return true
    if(i===2||i===6)await page.keyboard.press('Escape').catch(()=>{})
    if(i===10)await page.keyboard.press('Enter').catch(()=>{})
    if(i===14){await page.mouse.click(640,400).catch(()=>{});await page.keyboard.press('Escape').catch(()=>{})}
  }
  return false
}

// The job list for one character: procedural segments, then the dances.
function jobsFor(only){
  const jobs=SEGMENTS.map(seg=>({name:seg.name,ticks:seg.ticks,speed:seg.speed,boot:seg.boot||'',
    srcFn:seg.srcFn||`(t)=>({${Object.entries(seg.act(0)).map(([k,v])=>`${k}:${JSON.stringify(v)}`).join(',')}})`}))
  jobs.push(...DANCES.map(([dance,secs])=>({name:'dance-'+dance,ticks:Math.round(secs*FPS),
    speed:0,dance})))
  const list=only&&only.length?jobs.filter(j=>only.includes(j.name)):jobs
  // Same-pinned segments run back to back: one boot serves them all.
  return list.sort((a,b)=>(a.boot||'').localeCompare(b.boot||''))
}

// One character: boot, record every requested segment, one file per clip.
// Existing clips whose engine stamp matches are skipped unless --force.
async function capture(page,who,only,force){
  const dir=join(DATA,who)
  mkdirSync(dir,{recursive:true})
  const rigPath=join(dir,'_rig.json')
  if(!PREFIX&&(!existsSync(rigPath)||force)){
    if(!await boot(page,who))return {who,error:'boot failed'}
    const names=await page.evaluate(()=>window.__anim.names())
    const rest=await page.evaluate(()=>window.__anim.rest())
    const bind=await page.evaluate(()=>window.__anim.bind())
    const baked=await page.evaluate(()=>window.__anim.animations())
    writeFileSync(rigPath,JSON.stringify({who,names,rest,bindModel:bind,baked}))
    console.log(`  rig: ${names.length} bones, bind ${bind?'yes':'none'}, baked ${baked.length}`)
  }
  const jobs=jobsFor(only)
  let done=0,skipped=0,pin='~'
  for(const job of jobs){
    const out=join(dir,`${PREFIX}${job.name}.json`)
    if(!force&&existsSync(out)){
      try{
        const old=JSON.parse(readFileSync(out,'utf8'))
        if(old.engine===ENGINE){skipped++;continue}
      }catch{/* re-record */}
    }
    if((job.boot||'')!==pin){
      if(!await boot(page,who,job.boot))throw Error('boot failed: '+who+' '+(job.boot||'(plain)'))
      pin=job.boot||''
    }
    for(let attempt=0;attempt<3;attempt++){
      try{
        let frames
        if(job.dance){
          await page.evaluate(()=>window.__anim.tick({t:0,dt:1/30,s:0,r:true,a:{mode:'ground'}}))
          await page.evaluate(d=>{rook.playDance?rook.playDance(d):rook.toggleDance()},job.dance)
          frames=await page.evaluate(([ticks])=>{
            const dt=1/30,frames=[]
            for(let k=0;k<ticks;k++)frames.push(window.__anim.tick({t:(k+1)*dt,dt,s:0,r:false,a:{mode:'ground'}}))
            return frames},[job.ticks])
          await page.evaluate(()=>window.__anim.tick({t:0,dt:1/30,s:0,r:false,a:{mode:'air',vel:[0,-1,0]}}))
        }else{
          frames=await page.evaluate(([fn,ticks,speed])=>
            window.__anim.segment(null,ticks,speed,fn),[job.srcFn,job.ticks,job.speed])
        }
        writeFileSync(out,JSON.stringify({fps:FPS,duration:+(job.ticks/FPS).toFixed(3),frames,engine:ENGINE}))
        done++
        console.log(`  ${job.name}: ${job.ticks} ticks`)
        break
      }catch(e){
        console.log(`  ${job.name} attempt ${attempt+1} failed: ${String(e).slice(0,80)}`)
        if(!await boot(page,who,job.boot))throw Error('re-boot failed')
        pin=job.boot||''
      }
    }
    if(!existsSync(out))throw Error('segment failed after retries: '+job.name)
  }
  return {who,recorded:done,skipped}
}

async function main(){
  const argv=process.argv.slice(2)
  const flag=s=>{const i=argv.indexOf(s);return i>=0?argv.splice(i,2)[1]:null}
  const charsArg=flag('--chars'),onlyArg=flag('--only')
  const force=argv.includes('--force')&&(argv.splice(argv.indexOf('--force'),1),true)
  const only=onlyArg?onlyArg.split(',').filter(Boolean):null
  const whos=charsArg?charsArg.split(',').filter(Boolean)
    :argv.length?argv:CHARS
  mkdirSync(DATA,{recursive:true})
  await serve()
  const browser=await chromium.connectOverCDP('http://localhost:9222')
  const ctx=browser.contexts()[0]||await browser.newContext()
  for(const p of ctx.pages().slice(1))await p.close().catch(()=>{})
  const results=[]
  for(const who of whos){
    console.log('capturing',who,ENGINE?'@'+ENGINE:'')
    let result=null
    for(let attempt=0;attempt<3&&!result;attempt++){
      const page=await ctx.newPage()
      await page.addInitScript(RECORDER)
      try{result=await capture(page,who,only,force)}
      catch(e){console.log('ERROR',who,'attempt',attempt+1,String(e).slice(0,120))}
      await page.close().catch(()=>{})
    }
    results.push(result||{who,error:'all attempts failed'})
  }
  writeFileSync(join(DATA,'capture-report.json'),JSON.stringify({engine:ENGINE,results},null,1))
  console.log('done:',JSON.stringify(results))
}
import {pathToFileURL} from 'node:url'
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  main().catch(e=>{console.error(e);process.exit(1)})
