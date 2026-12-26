// The swingverse animation capture: boots each character in the offline
// capture build, pauses the motor, and drives the player's own update()
// with synthetic actions for every state the engine knows — recording the
// rig's bone tracks per tick. The output (data/<id>.json) is the raw
// material for the animation viewer site; re-running this after new
// animations land (procedural states or baked pack clips) regenerates it.
//
//   node scripts/anim-capture.mjs [who ...]     default: all characters
import {chromium} from '/home/z/my-project/earthtojake/node_modules/playwright-core/index.mjs'
import {spawn,spawnSync,execSync} from 'node:child_process'
import {mkdirSync,writeFileSync,existsSync,accessSync,readFileSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

const HERE=dirname(fileURLToPath(import.meta.url))            // /home/z/my-project/scripts
const SITE=join(HERE,'..','anim-viewer-site')                 // deliverable, outside earthtojake
const DATA=join(SITE,'data')
const GAME=process.env.GAME_DIR||'/home/z/my-project/earthtojake'
const BASE='http://localhost:8123'
const FPS=30

// The catalog: every animation the engine draws, by the action that draws
// it. name -> {ticks, speed, action(tick) fields}. Ground states walk the
// same rig; the swing family hangs off a synthetic anchor above the body.
export const SEGMENTS=[
  {name:'idle',        ticks:75, speed:0,    act:t=>({mode:'ground'})},
  {name:'walk',        ticks:90, speed:2.55, act:t=>({mode:'ground',vel:[0,0,2.55]})},
  {name:'run',         ticks:90, speed:7.6,  act:t=>({mode:'ground',vel:[0,0,7.6]})},
  {name:'sprint',      ticks:75, speed:17.4, act:t=>({mode:'ground',vel:[0,0,17.4]})},
  {name:'skid',        ticks:48, speed:11,   act:t=>({mode:'ground',vel:[0,0,11],move:'skid'})},
  {name:'perch',       ticks:45, speed:0,    act:t=>({mode:'ground',move:'perch'})},
  {name:'jump',        ticks:45, speed:3,    act:t=>({mode:'jump',vel:[0,6.4,3]})},
  {name:'fall',        ticks:60, speed:2,    act:t=>({mode:'air',vel:[0,-9.4,2]})},
  {name:'dive',        ticks:60, speed:0,    act:t=>({mode:'air',dive:true,vel:[0,-13.5,0]})},
  {name:'wallrun',     ticks:60, speed:8,    act:t=>({mode:'air',vel:[0,2.2,7.4],runWall:[1,0,0]})},
  {name:'land-step',   ticks:36, speed:2,    act:t=>({mode:'land',impact:5,vel:[0,0,2]})},
  {name:'land-crouch', ticks:48, speed:1,    act:t=>({mode:'land',impact:15,vel:[0,0,1]})},
  {name:'land-roll',   ticks:54, speed:8,    act:t=>({mode:'land',impact:30,vel:[0,0,8]})},
  {name:'land-three',  ticks:48, speed:2,    act:t=>({mode:'land',impact:40,vel:[0,0,2]})},
  {name:'swing-point', ticks:120,speed:9,    act:t=>({mode:'swing',vel:[0,0,9],anchor:[0,4.2,-2],hand:1,tension:1})},
  {name:'swing-corner',ticks:120,speed:9,    act:t=>({mode:'swing',vel:[0,0,9],anchor:[0.8,4.2,-2],hand:1,tension:1,move:'corner',cornerLeft:[-1,0,0]})},
  {name:'zip',         ticks:48, speed:12,   act:t=>({mode:'swing',vel:[0,4.5,10],anchor:[0,3.6,-3],hand:1,move:'zip'})},
  {name:'swim',        ticks:90, speed:2.2,  act:t=>({mode:'swim',vel:[0,0,2.2]})},
  // Tricks: the acrobat fires them on the swing->air transition (the web
  // release), so each segment swings for 1.2s, then releases with the
  // release fields the trick thresholds read (rise, clearance, quality).
  // The ?trick= capture hook forces the pick; the thresholds below still
  // must be met for the trick to be among the turn options.
  {name:'trick-flip',   ticks:90, speed:22,
    srcFn:`(t)=>t<1.2?{mode:'swing',vel:[0,0,22],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,3.5,22],releaseRise:24,releaseQuality:1,clearance:25}`},
  {name:'trick-back',   ticks:90, speed:22,
    srcFn:`(t)=>t<1.2?{mode:'swing',vel:[0,0,22],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,4.5,22],releaseRise:28,releaseQuality:1,clearance:25}`},
  {name:'trick-front',  ticks:90, speed:40,
    srcFn:`(t)=>t<1.2?{mode:'swing',vel:[0,0,40],anchor:[0,7,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,1,40],releaseRise:4,releaseQuality:1,clearance:25}`},
  {name:'trick-twist',  ticks:90, speed:9,
    srcFn:`(t)=>t<1.2?{mode:'swing',vel:[0,0,9],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,3,9],releaseRise:15,releaseQuality:1,clearance:25}`},
  {name:'trick-barrel', ticks:90, speed:28,
    srcFn:`(t)=>t<1.2?{mode:'swing',vel:[0,0,28],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,2,28],releaseRise:6,releaseQuality:1,clearance:25}`},
  // The launch move plays through jumps off the line; the hoist is the
  // ledge climb (action.hoist is the climb time in seconds); the catch
  // arrest blends the swing when a line lands in hand (catchAge since
  // contact, catchSpeed of the catch).
  {name:'launch',      ticks:45, speed:3,  act:t=>({mode:'jump',vel:[0,7.2,4],move:'launch'})},
  {name:'hoist',       ticks:40, speed:0,  act:t=>({mode:'ground',hoist:t*1.6})},
  {name:'catch',       ticks:30, speed:9,  act:t=>({mode:'swing',vel:[0,0,9],anchor:[0,4.2,-2],hand:1,tension:1,catchAge:t-.05,catchSpeed:34})},
  // The tip's additions: glide is the web wings with the fuel sweeping full
  // to sag; the two held perch poses split on the beam — the gargoyle plants
  // its hands on the surface, the watcher sits back with nothing to take.
  {name:'glide',       ticks:135, speed:17,
    act:t=>({mode:'air',gliding:1,glide:Math.max(.08,1-t/4.5),vel:[0,-5,17]})},
  {name:'perch-hold',  ticks:60, speed:0,
    act:t=>({mode:'ground',perched:1,windup:1,beam:[0,4.05,-2],beamRadius:.18})},
  {name:'perch-rest',  ticks:60, speed:0,
    act:t=>({mode:'ground',perched:1,windup:1})},
  // The corkscrew and the double: the two new whole turns (thresholds from
  // the turns list — rise, speed and room still have to qualify them).
  {name:'trick-cork',  ticks:90, speed:28,
    srcFn:`(t)=>t<1.2?{mode:'swing',vel:[0,0,28],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,7,28],releaseRise:25,releaseQuality:1,clearance:25}`},
  {name:'trick-double',ticks:90, speed:31,
    srcFn:`(t)=>t<1.2?{mode:'swing',vel:[0,0,31],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,9,31],releaseRise:29,releaseQuality:1,clearance:30}`},
  // The performance takes (performance.js pins them with ?take=N in the
  // capture build). Only the swing-only families get their own clips —
  // the speed line, the lazy hang and the plumb (the straight vertical
  // hang) — because the grounded cast families (takes 1-4) fire from the
  // director's idle cadence and already ride the idle/walk/run clips;
  // the recorder's synthetic drives never enter that window. vary=.75
  // seeds the probe's variation.
  {name:'take-5-speedline',ticks:150, speed:14, boot:'take=5&vary=.75',
    srcFn:`(t)=>t<2.4?{mode:'swing',vel:[0,-2,14],anchor:[0,4.2,-2],hand:1,tension:.8}`+
      `:{mode:'air',vel:[0,-6,16],clearance:60}`},
  {name:'take-6-lazyhang', ticks:150, speed:14, boot:'take=6&vary=.75',
    srcFn:`(t)=>t<2.4?{mode:'swing',vel:[0,-2,14],anchor:[0,4.2,-2],hand:1,tension:.8}`+
      `:{mode:'air',vel:[0,-6,16],clearance:60}`},
  {name:'take-7-plumb',   ticks:150, speed:14, boot:'take=7&vary=.75',
    srcFn:`(t)=>t<2.4?{mode:'swing',vel:[0,-2,14],anchor:[0,4.2,-2],hand:1,tension:.8}`+
      `:{mode:'air',vel:[0,-6,16],clearance:60}`},
  // The three-point landing's second take: the seeded variation pinned at .9.
  {name:'land-three-b',ticks:48, speed:2, boot:'vary=.9',
    act:t=>({mode:'land',impact:40,vel:[0,0,2]})},
  // The four release hang shapes (hang.js: Arch, Hurdle, Float, Star),
  // forced one per segment the same way the tricks are forced.
  {name:'hang-arch',   ticks:45, speed:20,
    srcFn:`(t)=>t<.9?{mode:'swing',vel:[0,0,20],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,4,20],releaseRise:20,releaseQuality:1,clearance:25}`},
  {name:'hang-hurdle', ticks:45, speed:20,
    srcFn:`(t)=>t<.9?{mode:'swing',vel:[0,0,20],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,4,20],releaseRise:20,releaseQuality:1,clearance:25}`},
  {name:'hang-float',  ticks:45, speed:20,
    srcFn:`(t)=>t<.9?{mode:'swing',vel:[0,0,20],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,4,20],releaseRise:20,releaseQuality:1,clearance:25}`},
  // The fifth shape the takes commit added to hang.js: the reach.
  {name:'hang-reach',  ticks:45, speed:20,
    srcFn:`(t)=>t<.9?{mode:'swing',vel:[0,0,20],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,4,20],releaseRise:20,releaseQuality:1,clearance:25}`},
  {name:'hang-star',   ticks:45, speed:20,
    srcFn:`(t)=>t<.9?{mode:'swing',vel:[0,0,20],anchor:[0,4.2,-2],hand:1,tension:1}`+
      `:{mode:'air',vel:[0,4,20],releaseRise:20,releaseQuality:1,clearance:25}`},
]
export const DANCES=[['moonwalk',9],['sway',5],['gun',3.4],['wave',3.2],['heart',3.8],['box',3.6]]
export const CHARS=['spider','gwen','miles','miles-fn','tam','nia','ghost','alexross','iron']

// In-page recorder: pauses the motor, then replays ticks through the
// player's own update and reads the rig. Vectors are cloned from the
// player's own live Vector3s so the solvers see real three objects.
export const RECORDER=()=>{window.__anim={
  ready(){return typeof rook!=='undefined'&&rook&&rook.bones&&rook.bones.length},
  names(){return rook.bones.map(b=>b.name)},
  rest(){rook.root.updateMatrixWorld(true)
    return rook.bones.map(b=>[b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w,
      +b.position.x.toFixed(5),+b.position.y.toFixed(5),+b.position.z.toFixed(5)])},
  animations(){return (rook.animations||[]).map(c=>({name:c.name,duration:c.duration}))},
  V(a){const v=rook.feet[0].clone().setScalar(0);if(a)v.set(a[0],a[1],a[2]);return v},
  // One tick: build the action, call the engine, read the rig.
  tick(c){const a=c.a||{};const action={mode:a.mode||'ground',age:c.t-(a.age0||0),
    velocity:this.V(a.vel),hand:a.hand||0,
    anchor:a.anchor?this.V(a.anchor):null,wall:null,support:null,grade:null,sample:null,
    impact:a.impact||0,tension:a.tension||0,dive:!!a.dive,touchdown:Infinity,rise:0,crest:0,
    clearance:a.clearance||25,
    boundary:false,ascent:null,hoist:a.hoist??null,holdDist:a.holdDist||0,
    catchAge:a.catchAge??Infinity,catchSpeed:a.catchSpeed||0,
    releaseRise:a.releaseRise||0,releaseQuality:a.releaseQuality||0,
    move:a.move||null,moveAge:a.move!=null?c.t-(a.age0||0):0,flow:0,
    // The tip's vocabulary: the held perch states, the web wings and the
    // synthetic beam the balance machinery reads.
    perched:a.perched||false,windup:a.windup||false,
    gliding:a.gliding||false,glide:a.glide??1,
    beam:a.beam?this.V(a.beam):null,beamRadius:a.beamRadius||0,
    beamAxis:a.beamAxis?this.V(a.beamAxis):null,beamJoint:a.beamJoint?this.V(a.beamJoint):null,
    releaseQuality:a.releaseQuality||0,releaseAge:Infinity,hang:a.hang||0,speed:c.s,swivel:0,
    cornerLeft:a.cornerLeft?this.V(a.cornerLeft):null,cornerRight:null,runWall:a.runWall?this.V(a.runWall):null}
    rook.update(c.t,c.dt,c.s,c.r,action)
    rook.root.updateMatrixWorld(true)
    const out=new Float32Array(rook.bones.length*7)
    for(let i=0;i<rook.bones.length;i++){const b=rook.bones[i]
      out[i*7]=b.quaternion.x;out[i*7+1]=b.quaternion.y;out[i*7+2]=b.quaternion.z;out[i*7+3]=b.quaternion.w
      out[i*7+4]=b.position.x;out[i*7+5]=b.position.y;out[i*7+6]=b.position.z}
    return {root:[+rook.root.position.x.toFixed(4),+rook.root.position.y.toFixed(4),
      +rook.root.position.z.toFixed(4),+rook.root.quaternion.x.toFixed(4),
      +rook.root.quaternion.y.toFixed(4),+rook.root.quaternion.z.toFixed(4),+rook.root.quaternion.w.toFixed(4)],
      bones:Array.from(out).map(v=>+v.toFixed(4))}},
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
  // "Already up" also means "serving THIS tree's build": a server left
  // over from another clone would boot the game from its stale bundle —
  // the trick pins would silently vanish. Compare the entry hashes.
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

// The engine commit the clips are captured from (see anim-sync.mjs).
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

// One character: boot, then record every segment + dances. The motor keeps
// running underneath, but each reading happens inside the same JS task as
// the synthetic update that produced it, so the capture always reads its
// own pose. A WebGL context loss reloads the page mid-run — every job is
// retried against a fresh boot, and segments are state-independent (each
// starts with reset=true), so a reload costs one retry, not the capture.
async function capture(page,who){
  if(!await boot(page,who))return {who,error:'boot failed'}
  const names=await page.evaluate(()=>window.__anim.names())
  const rest=await page.evaluate(()=>window.__anim.rest())
  const baked=await page.evaluate(()=>window.__anim.animations())
  const clips={}
  // The job list: procedural segments, then the six dances. Each job is
  // one evaluate round trip (the whole segment ticks inside the page).
  const jobs=SEGMENTS.map(seg=>({name:seg.name,ticks:seg.ticks,speed:seg.speed,boot:seg.boot||'',
    srcFn:seg.srcFn||`(t)=>({${Object.entries(seg.act(0)).map(([k,v])=>`${k}:${JSON.stringify(v)}`).join(',')}})`}))
  jobs.push(...DANCES.map(([dance,secs])=>({name:'dance-'+dance,ticks:Math.round(secs*FPS),
    speed:0,dance})))
  let pin=''
  for(const job of jobs){
    // A take job boots its own pinned page (?take=&vary=); a plain job
    // boots back to the unpinned page before recording.
    if((job.boot||'')!==pin){
      if(!await boot(page,who,job.boot))throw Error('take boot failed: '+job.boot)
      pin=job.boot||''
    }
    for(let attempt=0;attempt<3;attempt++){
      try{
        let frames,fired=null
        if(job.name.startsWith('trick-')){
          const target=job.name.slice(6)
          await page.evaluate(n=>{window.__forcedTrick=n;window.__tricks=[]},target)
        }
        if(job.name.startsWith('hang-')){
          const fig={arch:0,hurdle:1,float:2,star:3,reach:4}[job.name.slice(5)]
          await page.evaluate(n=>{window.__forcedFigure=n},fig)
        }
        if(job.dance){
          // The groove kills itself on the reset tick, so reset first, then
          // start the dance, then record with no resets in the loop.
          await page.evaluate(()=>window.__anim.tick({t:0,dt:1/30,s:0,r:true,a:{mode:'ground'}}))
          await page.evaluate(d=>{rook.playDance?rook.playDance(d):rook.toggleDance()},job.dance)
          frames=await page.evaluate(([ticks])=>{
            const dt=1/30,frames=[]
            for(let k=0;k<ticks;k++)frames.push(window.__anim.tick({t:(k+1)*dt,dt,s:0,r:false,a:{mode:'ground'}}))
            return frames},[job.ticks])
          // A step in the air hands the figure back: one airborne tick stops the dance.
          await page.evaluate(()=>window.__anim.tick({t:0,dt:1/30,s:0,r:false,a:{mode:'air',vel:[0,-1,0]}}))
        }else{
          frames=await page.evaluate(([fn,ticks,speed])=>
            window.__anim.segment(null,ticks,speed,fn),[job.srcFn,job.ticks,job.speed])
        }
        clips[job.name]={fps:FPS,duration:+(job.ticks/FPS).toFixed(3),frames,engine:ENGINE}
        if(job.name.startsWith('hang-'))
          await page.evaluate(()=>{window.__forcedFigure=null})
        if(job.name.startsWith('trick-')){
          fired=await page.evaluate(()=>{window.__forcedTrick=null
            return (window.__tricks||[]).filter(r=>r.release).map(v=>v.name)})
          console.log(`  ${job.name}: ${job.ticks} ticks, fired=${fired.join(',')||'NONE'}`)
        }else console.log(`  ${job.name}: ${job.ticks} ticks`)
        break
      }catch(e){
        console.log(`  ${job.name} attempt ${attempt+1} failed: ${String(e).slice(0,80)}`)
        if(!await boot(page,who,job.boot))throw Error('re-boot failed')
        pin=job.boot||''
      }
    }
    if(!clips[job.name])throw Error('segment failed after retries: '+job.name)
  }
  const out={who,names,rest,baked,clips}
  mkdirSync(DATA,{recursive:true})
  writeFileSync(join(DATA,`${who}.json`),JSON.stringify(out))
  const MB=(JSON.stringify(out).length/1048576).toFixed(1)
  console.log(`= ${who}: ${Object.keys(clips).length} clips, ${names.length} bones, ${MB} MB`)
  return {who,clips:Object.keys(clips).length}
}

async function main(){
  const whos=process.argv.slice(2).length?process.argv.slice(2):CHARS
  mkdirSync(DATA,{recursive:true})
  await serve()
  const browser=await chromium.connectOverCDP('http://localhost:9222')
  const ctx=browser.contexts()[0]||await browser.newContext()
  // A long-lived page under swiftshader eventually crashes; each character
  // gets a fresh page and up to three whole-capture attempts.
  for(const p of ctx.pages().slice(1))await p.close().catch(()=>{})
  const results=[]
  for(const who of whos){
    console.log('capturing',who)
    let result=null
    for(let attempt=0;attempt<3&&!result;attempt++){
      const page=await ctx.newPage()
      await page.addInitScript(RECORDER)
      try{result=await capture(page,who)}
      catch(e){console.log('ERROR',who,'attempt',attempt+1,String(e).slice(0,120))}
      await page.close().catch(()=>{})
    }
    results.push(result||{who,error:'all attempts failed'})
  }
  writeFileSync(join(SITE,'capture-report.json'),JSON.stringify(results,null,1))
  console.log('done:',JSON.stringify(results))
}
// Runnable directly, and importable for the sync tool (anim-sync.mjs):
// the entry only runs when this file is the script node was given.
import {pathToFileURL} from 'node:url'
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  main().catch(e=>{console.error(e);process.exit(1)})
