// The swingverse animation viewer. Loads the real character packs through
// the game's own loader (src/load.js — the same code the game ships), then
// plays three kinds of animation on each rig:
//   · the captured procedural clips (data/<who>/<clip>.json, one small file
//     per clip, lazy-loaded on select — the engine's own pose output,
//     recorded by kit/anim-capture.mjs),
//   · the historical era captures (data/<who>/<era>__<clip>.json —
//     superseded versions recovered from the engine's commit history), and
//   · the pack's own baked clips (asset.animations), discovered at load
//     time so packs that gain clips later need no viewer changes.
// The sidebar comes from data/catalog.json, which tags every variation
// with its production state: LIVE = on swing.ghostcity-mp.workers.dev,
// NEW = landed on main, deploy pending; HIST = a superseded era capture.
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {person} from '../../earthtojake/src/load.js'
import {makePlayer} from '../../earthtojake/src/player/index.js'
import {makeSpiderPlayer,isSpider} from '../../earthtojake/src/player/spider/index.js'
import {isNative,makeNativePlayer} from '../../earthtojake/src/player/native/index.js'

const TAGS={
  live:{label:'LIVE',title:'on swing.ghostcity-mp.workers.dev right now'},
  landed:{label:'NEW',title:'landed on main — deploy pending'},
  historical:{label:'HIST',title:'a superseded version, captured from its own commit'},
  retired:{label:'RETIRED',title:'no longer on the game roster — archived capture'},
}

// --- stage ------------------------------------------------------------------
const canvas=document.getElementById('view')
const renderer=new T.WebGLRenderer({canvas,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
const scene=new T.Scene()
scene.background=new T.Color(0x101418)
scene.fog=new T.Fog(0x101418,14,40)
const camera=new T.PerspectiveCamera(45,1,.1,120)
camera.position.set(2.4,1.55,3.6)
const controls=new OrbitControls(camera,canvas)
controls.target.set(0,.95,0)
controls.enableDamping=true
scene.add(new T.HemisphereLight(0x9db4c8,0x1a222b,1.25))
const sun=new T.DirectionalLight(0xfff2df,2.1)
sun.position.set(3,5,2)
scene.add(sun)
const grid=new T.GridHelper(12,24,0x2a3541,0x1c242e)
scene.add(grid)

function resize(){
  const w=canvas.clientWidth||canvas.parentElement.clientWidth
  const h=canvas.clientHeight||canvas.parentElement.clientHeight
  renderer.setSize(w,h,false)
  camera.aspect=w/Math.max(1,h)
  camera.updateProjectionMatrix()
}
addEventListener('resize',resize)

// --- state ------------------------------------------------------------------
let catalog=null         // data/catalog.json — groups, eras, production
let current=null         // {id, rig, byName, caproot, mixer, actions, helper, holder, monolith}
let playing=null         // {action, clipName, duration}
let paused=false
const cache=new Map()    // id -> loaded character
const $=q=>document.querySelector(q)
const loading=$('#loading')

function setHash(model,anim){
  const h=new URLSearchParams()
  if(model)h.set('model',model)
  if(anim)h.set('anim',anim)
  history.replaceState(null,'','#'+h.toString())
}
function chip(tag){
  const t=TAGS[tag];if(!t)return ''
  return `<span class="chip ${tag}" title="${t.title}">${t.label}</span>`
}

// --- clip construction ------------------------------------------------------
// The capture stores, per tick, every bone's local quaternion (and position)
// in skeleton order. Every bone gets tracks — constant ones for bones the
// engine holds at an offset rest — so the replay reproduces the engine's
// rest exactly (the crouched-idle bug taught this the hard way).
function capturedClip(id,entry,clip,byName){
  const times=[]
  for(let k=0;k<clip.frames.length;k++)times.push(k/clip.fps)
  const q=[],p=[]
  if(clip.frames[0]?.root){
    const p0=new T.Vector3(clip.frames[0].root[0],clip.frames[0].root[1],clip.frames[0].root[2])
    const q0=new T.Quaternion(clip.frames[0].root[3],clip.frames[0].root[4],clip.frames[0].root[5],clip.frames[0].root[6]).invert()
    const ps=[],qs=[]
    for(const f of clip.frames){
      const pos=new T.Vector3(f.root[0],f.root[1],f.root[2]).sub(p0).applyQuaternion(q0)
      const rot=new T.Quaternion(f.root[3],f.root[4],f.root[5],f.root[6]).multiply(q0)
      ps.push(pos.x,pos.y,pos.z);qs.push(rot.x,rot.y,rot.z,rot.w)
    }
    p.push(new T.VectorKeyframeTrack('__caproot__.position',times,ps))
    q.push(new T.QuaternionKeyframeTrack('__caproot__.quaternion',times,qs))
  }
  for(let i=0;i<entry.names.length;i++){
    const node=byName[entry.names[i]]?.[0]
    if(!node)continue
    const vals=clip.frames.map(f=>f.bones.slice(i*7,i*7+7))
    const qArr=[],pArr=[]
    for(const v of vals){qArr.push(v[0],v[1],v[2],v[3]);pArr.push(v[4],v[5],v[6])}
    q.push(new T.QuaternionKeyframeTrack(entry.names[i]+'.quaternion',times,qArr))
    p.push(new T.VectorKeyframeTrack(entry.names[i]+'.position',times,pArr))
  }
  return new T.AnimationClip(clip.name||id,clip.duration,[...q,...p])
}
// The recorder's action shape, reduced to the idle boot state: the one
// reset tick a freshly built spider/native player needs to run its boot
// solve (which rebinds the skeleton exactly as the game's first frame does).
function bootActionFor(player){
  return {mode:'ground',age:0,velocity:player.feet&&player.feet[0]?
      player.feet[0].clone().setScalar(0):new T.Vector3(),hand:0,
    anchor:null,wall:null,support:null,grade:null,sample:null,
    impact:0,tension:0,dive:false,touchdown:Infinity,rise:0,crest:0,
    clearance:25,boundary:false,ascent:null,hoist:null,holdDist:0,
    catchAge:Infinity,catchSpeed:0,releaseRise:0,releaseQuality:0,
    move:null,moveAge:0,flow:0,releaseAge:Infinity,hang:0,speed:0,swivel:0,
    cornerLeft:null,cornerRight:null,runWall:null,
    perched:false,windup:false,gliding:false,glide:1,
    beam:null,beamRadius:0,beamAxis:null,beamJoint:null}
}

// --- characters -------------------------------------------------------------
async function loadCharacter(id){
  if(cache.has(id))return cache.get(id)
  loading.textContent=`loading ${id}…`
  loading.style.display='flex'
  // The rig facts: the per-clip layout's _rig.json when the new capture has
  // run for this character, else the legacy monolith (which also carries
  // its clips eagerly — the transition path).
  let rig=null,monolith=null
  try{
    const r=await fetch(`./data/${id}/_rig.json?v=${__BUILD__}`)
    if(r.ok)rig=await r.json()
  }catch{}
  if(!rig){
    const r=await fetch(`./data/${id}.json?v=${__BUILD__}`)
    if(r.ok)monolith=await r.json()
  }
  if(!rig&&!monolith)throw Error('no capture data for '+id)
  const entry=rig||monolith
  const [asset]=await Promise.all([person(id)])
  const scene0=asset.scene
  let modelRoot=scene0
  let baked=asset.animations??[]
  const packMat=scene0.getObjectByProperty('isSkinnedMesh',true)?.material
  try{
    const isSp=isSpider(asset),isNat=isNative(asset)
    const player=isSp?makeSpiderPlayer(asset,{},{}):
      isNat?makeNativePlayer(asset,{},{}):makePlayer(asset,{},{})
    if(!player?.root)throw new Error('builder returned no rig')
    if(isSp||isNat)player.update(0,1/30,0,true,bootActionFor(player))
    modelRoot=player.root
    baked=[]  // the pack's baked clips target its own nodes, not this rig
    const mat=new T.MeshStandardMaterial({
      color:0xcfd6de,roughness:.72,metalness:.08,skinning:true,
    })
    modelRoot.traverse(o=>{if(o.isSkinnedMesh){
      o.frustumCulled=false
      const g=o.geometry
      if(g.getAttribute('pigment')){
        g.setAttribute('color',g.getAttribute('pigment'))
        mat.vertexColors=true
      }
      if(isSpider(asset))o.material=packMat||o.material
      else o.material=mat
    }})
  }catch(err){
    console.warn('rig build fell back to the raw pack for',id,err)
    modelRoot=scene0
  }
  const byName={}
  modelRoot.traverse(o=>{(byName[o.name]??=[]).push(o)})
  const caproot=new T.Object3D()
  caproot.name='__caproot__'
  const holder=new T.Group()
  holder.add(caproot)
  caproot.add(modelRoot)
  const mixer=new T.AnimationMixer(holder)
  const actions=new Map()
  for(const c of baked)actions.set('pack:'+c.name,mixer.clipAction(c))
  // Legacy monolith: every clip built eagerly, as the first viewer did.
  if(monolith){
    for(const [name,clip] of Object.entries(monolith.clips||{})){
      const c=capturedClip(name,monolith,clip,byName)
      actions.set(name,mixer.clipAction(c))
    }
  }
  const helper=new T.SkeletonHelper(modelRoot)
  helper.visible=false
  holder.add(helper)
  modelRoot.updateMatrixWorld(true)
  const box=new T.Box3().setFromObject(modelRoot)
  const center=box.getCenter(new T.Vector3())
  caproot.position.set(-center.x,-box.min.y,-center.z)
  // Adopt the capture's live bind verbatim (the advisor row-3 fix).
  if(entry.bindModel&&modelRoot!==scene0){
    const mesh=modelRoot.getObjectByProperty('isSkinnedMesh',true)
    if(mesh&&mesh.skeleton&&mesh.skeleton.bones.length===entry.bindModel.count){
      const vidx={};mesh.skeleton.bones.forEach((b,i)=>{vidx[b.name]=i})
      entry.bindModel.names.forEach((nm,i)=>{
        const j=vidx[nm]
        if(j!=null)mesh.skeleton.boneInverses[j].fromArray(entry.bindModel.inverses[i])
      })
    }else{
      console.warn('[bind] bindModel count mismatch',
        mesh?.skeleton?.bones?.length, entry.bindModel.count)
    }
  }
  const character={id,rig:entry,byName,caproot,scene:modelRoot,mixer,actions,
    helper,holder,baked,monolith:!!monolith,missing:new Set()}
  // The ASM2 library (spider only): the ORIGINAL Amazing Spider-Man 2 model
  // playing its own baked clips through GLTFLoader.
  if(id==='spider'){
    try{
      const ix=await(await fetch(`./data/spider-asm2/index.json?v=${__BUILD__}`)).json()
      const items=Object.entries(ix.clips).map(([name,c])=>({
        name:'asm2:'+name,duration:c.duration,kind:'asm2'}))
      if(items.length){
        const ready=new Promise((res,rej)=>{
          new GLTFLoader().load(
            `./data/spider-asm2/spiderman-animations.gltf?v=${__BUILD__}`,
            gltf=>{
              const sc=gltf.scene
              const b=new T.Box3().setFromObject(sc)
              const s=1.75/Math.max(1e-6,b.max.y-b.min.y)
              sc.scale.setScalar(s)
              sc.position.set(-(b.min.x+b.max.x)/2*s,-b.min.y*s,-(b.min.z+b.max.z)/2*s)
              const h=new T.Group(); h.name='__asm2__'; h.add(sc); h.visible=false
              h.traverse(o=>{if(o.isSkinnedMesh)o.frustumCulled=false})
              const lib={holder:h,mixer:new T.AnimationMixer(sc),
                clipsByName:Object.fromEntries(gltf.animations.map(c=>[c.name,c])),
                boneHelper:new T.SkeletonHelper(sc),active:false}
              lib.boneHelper.visible=false
              holder.add(h);holder.add(lib.boneHelper)
              res(lib)
            },undefined,rej)
        })
        const asm2Lib={index:ix,ready,active:false}
        ready.catch(err=>console.warn('asm2 model failed to load',err))
        character.asm2=asm2Lib
        character.packClips=items
      }
    }catch(err){console.warn('asm2 index unavailable',err)}
  }
  cache.set(id,character)
  window.__viewer=character
  loading.style.display='none'
  return character
}

function show(character){
  if(current)scene.remove(current.holder)
  current=character
  scene.add(character.holder)
  controls.target.set(0,.95,0)
  camera.position.set(2.4,1.55,3.6)
}

// --- playback ---------------------------------------------------------------
async function play(name){
  if(!current)return
  if(playing){playing.action.stop();playing=null}
  if(name.startsWith('asm2:')){
    loading.textContent=`loading the original model + ${name.slice(5)}…`
    loading.style.display='flex'
    try{
      const lib=await current.asm2.ready
      if(!current.actions.has(name)){
        const clip=lib.clipsByName[name.slice(5)]
        if(!clip)throw Error('no asm2 clip '+name.slice(5))
        current.actions.set(name,lib.mixer.clipAction(clip))
      }
    }catch(err){
      loading.textContent='asm2 load failed: '+String(err).slice(0,80)
      setTimeout(()=>loading.style.display='none',2500);return
    }
    loading.style.display='none'
  }else if(!current.actions.has(name)&&!current.monolith){
    // Lazy per-clip load: one small file per clip.
    loading.textContent='loading '+name+'…'
    loading.style.display='flex'
    const res=await fetch(`./data/${current.id}/${name}.json?v=${__BUILD__}`)
    loading.style.display='none'
    if(!res.ok){
      current.missing.add(name)
      const b=document.querySelector(`#side button[data-anim="${CSS.escape(name)}"]`)
      if(b){b.classList.add('dead');b.title='not captured for this character yet'}
      return
    }
    const clip=await res.json()
    clip.name=name
    current.actions.set(name,current.mixer.clipAction(
      capturedClip(name,current.rig,clip,current.byName)))
  }
  const action=current.actions.get(name)
  if(!action)return
  const isAsm=name.startsWith('asm2:')
  current.scene.visible=!isAsm
  if(current.asm2){
    current.asm2.active=isAsm
    current.asm2.ready.then(lib=>{
      lib.holder.visible=lib.active
      if(lib.boneHelper)lib.boneHelper.visible=$('#bones').checked&&lib.active
    }).catch(()=>{})
  }
  action.reset().setLoop(T.LoopRepeat,Infinity)
  action.paused=paused
  action.play()
  const clip=action.getClip()
  playing={action,name,duration:clip.duration}
  $('#scrub').value=0
  for(const b of document.querySelectorAll('#side button'))
    b.classList.toggle('on',b.dataset.anim===name)
  setHash('model='+current.id,'anim='+name.replace(/^(pack:|asm2:)/,''))
}

// --- UI ---------------------------------------------------------------------
function buildUI(){
  const chars=$('#chars')
  chars.innerHTML=''
  const list=(catalog?.characters||[]).filter(c=>c.listed!==false)
  for(const c of list){
    const b=document.createElement('button')
    b.textContent=(c.label||c.id)
    if(c.tag)b.innerHTML+=` ${chip(c.tag)}`
    b.dataset.id=c.id
    b.onclick=async()=>{
      for(const x of chars.children)x.classList.toggle('on',x===b)
      const ch=await loadCharacter(c.id)
      show(ch)
      buildList(ch)
      const want=location.hash.match(/anim=([\w:-]+)/)?.[1]
      if(want&&want.startsWith('asm2:')&&ch.asm2)play(want)
      else play(want&&(ch.actions.has(want)||!ch.monolith)?want:firstOf(ch))
    }
    chars.appendChild(b)
  }
}
function firstOf(c){
  const row=catalog?.groups?.find(g=>g.items.length)
  return row?.items[0].id||null
}
function buildList(c){
  const side=$('#groups')
  side.innerHTML=''
  const prod=catalog?.production
  const legend=document.createElement('div')
  legend.id='legend'
  legend.innerHTML=prod
    ?`<div class="prod">tags vs deploy #${prod.ordinal} @ <b>${prod.commit}</b> · ${prod.when}</div>`
    :''
  for(const [k,t] of Object.entries(TAGS))
    legend.innerHTML+=`<div class="key">${chip(k)} ${t.title}</div>`
  side.appendChild(legend)
  // The catalog groups: current variations with their era captures under
  // them; then the pack's own baked clips; then the ASM2 library.
  for(const group of catalog?.groups||[]){
    const h=document.createElement('h2')
    h.textContent=group.label
    side.appendChild(h)
    for(const item of group.items){
      side.appendChild(row(item.id,item.label,chip(item.tag),item.pin))
      for(const era of item.eras||[]){
        const sub=row(era.clipId,era.label,chip('historical'),'',true)
        sub.title=era.note||''
        side.appendChild(sub)
      }
    }
  }
  if(c.packClips?.length){
    const h=document.createElement('h2');h.textContent='ASM2 originals';side.appendChild(h)
    const f=document.createElement('input')
    f.id='asm2filter';f.placeholder='filter (swing, electro, grapple…)'
    f.oninput=()=>{
      const q=f.value.trim().toLowerCase()
      for(const b of side.querySelectorAll('button[data-asm2]'))
        b.style.display=!q||b.dataset.anim.slice(5).includes(q)?'':'none'
    }
    side.appendChild(f)
    for(const item of c.packClips.sort((a,b)=>a.name<b.name?-1:1))
      side.appendChild(row(item.name,item.name.slice(5),'', '',false,true))
  }
  if(c.baked.length){
    const h=document.createElement('h2');h.textContent='Pack clips';side.appendChild(h)
    for(const clip of c.baked)
      side.appendChild(row('pack:'+clip.name,clip.name,'', '',false,true))
  }
}
function row(name,label,tagChip,pin,sub=false,asm=false){
  const b=document.createElement('button')
  b.dataset.anim=name
  if(asm)b.dataset.asm2='1'
  if(sub)b.classList.add('sub')
  b.innerHTML=`${label}${tagChip}${pin?`<small class="pin">${pin}</small>`:''}`
  b.onclick=()=>play(name)
  return b
}

const clock=new T.Clock()
function frame(){
  requestAnimationFrame(frame)
  controls.update()
  if(current){
    const dt=Math.min(clock.getDelta(),.1)
    current.mixer.update(dt)
    if(current.asm2?.mixer)current.asm2.mixer.update(dt)
    if(playing&&!paused){
      const t=playing.action.time%playing.duration
      $('#scrub').value=t/playing.duration
      $('#time').textContent=t.toFixed(1)+'s'
    }
  }
  renderer.render(scene,camera)
}

$('#play').onclick=()=>{
  paused=!paused
  $('#play').textContent=paused?'▶':'⏸'
  if(playing)playing.action.paused=paused
}
$('#scrub').oninput=e=>{
  if(!playing)return
  playing.action.paused=true
  playing.action.time=e.target.value*playing.duration
  current.mixer.update(0)
  if(current.asm2?.mixer&&current.asm2.active)current.asm2.mixer.update(0)
  $('#time').textContent=(e.target.value*playing.duration).toFixed(1)+'s'
}
$('#scrub').onchange=()=>{if(playing)playing.action.paused=paused}
$('#speed').oninput=e=>{if(current)current.mixer.timeScale=+e.target.value}
$('#bones').onchange=e=>{
  if(current)current.helper.visible=e.target.checked
  if(current?.asm2?.boneHelper)
    current.asm2.boneHelper.visible=e.target.checked&&current.asm2.active
}

// --- boot -------------------------------------------------------------------
(async()=>{
  resize();frame()
  try{catalog=await(await fetch('./data/catalog.json?v='+__BUILD__)).json()}catch{}
  buildUI()
  const want=location.hash.match(/model=([\w-]+)/)?.[1]
  const list=(catalog?.characters||[]).filter(c=>c.listed!==false)
  const id=(list.find(c=>c.id===want)||list[0])?.id
  for(const b of [...$('#chars').children])if(b.dataset.id===id)b.classList.add('on')
  if(!id){loading.textContent='no capture data published yet';return}
  const c=await loadCharacter(id)
  show(c)
  buildList(c)
  const a=location.hash.match(/anim=([\w:.-]+)/)?.[1]
  play(a&&(c.actions.has(a)||!c.monolith)?a:firstOf(c))
})().catch(e=>{
  loading.textContent='failed to load: '+String(e).slice(0,120)
  console.error(e)
})

// exposed for the diagnostic tooling
export {person,loadCharacter}
