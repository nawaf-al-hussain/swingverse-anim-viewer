// The swingverse animation viewer. Loads the real character packs through
// the game's own loader (src/load.js — the same code the game ships), then
// plays two kinds of animation on each rig:
//   · the captured procedural clips (data/<id>.json — the engine's own
//     pose output, recorded by scripts/anim-capture.mjs), and
//   · the pack's own baked clips (asset.animations — e.g. the ASM2 bank's
//     idle/walk/run on Spider-Man), discovered at load time so packs that
//     gain clips later need no viewer changes.
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {person} from '../../earthtojake/src/load.js'
import {makePlayer} from '../../earthtojake/src/player/index.js'
import {makeSpiderPlayer,isSpider} from '../../earthtojake/src/player/spider/index.js'
import {isNative,makeNativePlayer} from '../../earthtojake/src/player/native/index.js'

const LABELS={
  spider:'Spider-Man (TASM2)',gwen:'Spider-Gwen',miles:'Miles Morales',
  'miles-fn':'Miles (Fortnite)',tam:'Tam',nia:'Nia',
}
const GROUPS=[
  ['Motion',['idle','walk','run','sprint','skid','perch']],
  ['Air',['jump','fall','dive','wallrun','swim']],
  ['Swing',['swing-point','swing-corner','zip']],
  ['Landings',['land-step','land-crouch','land-roll','land-three']],
  ['Dances',['dance-moonwalk','dance-sway','dance-gun','dance-wave','dance-heart','dance-box']],
  ['Tricks',['trick-flip','trick-back','trick-front','trick-twist','trick-barrel']],
]
const groupOf=name=>GROUPS.find(([,ns])=>ns.includes(name))?.[0]||'Other'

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
let current=null          // {id, scene, mixer, baked, clips, helper}
let playing=null          // {action, clipName, duration}
let paused=false
const cache=new Map()     // id -> loaded character
const $=q=>document.querySelector(q)
const loading=$('#loading')

function setHash(model,anim){
  const h=new URLSearchParams()
  if(model)h.set('model',model)
  if(anim)h.set('anim',anim)
  history.replaceState(null,'','#'+h.toString())
}

// --- clip construction ------------------------------------------------------
// The capture stores, per tick, every bone's local quaternion (and position)
// in skeleton order. A bone is skipped only when its captured pose equals the
// pack's authored pose; otherwise it gets tracks — constant ones for bones
// the engine holds at an offset rest (jaw, eyes, the solved hips), so the
// replay reproduces the engine's rest, not the pack's authored one.
function capturedClip(id,entry,clip,byName,caproot){
  const times=[]
  for(let k=0;k<clip.frames.length;k++)times.push(k/clip.fps)
  const q=[],p=[]
  // The captured root frame, relative to frame 0 so the figure stays centred
  // while keeping the engine's orientation (and any real root motion).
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
    const aq=[node.quaternion.x,node.quaternion.y,node.quaternion.z,node.quaternion.w]
    const ap=[node.position.x,node.position.y,node.position.z]
    // Never skip: re-rigged packs bind their mesh to the engine's boot rest,
    // not the authored node rest, so a skipped bone would snap to the wrong
    // bind and fold the figure (the crouched-idle bug). Writing every bone
    // always reproduces the engine's rest exactly.
    q.push(new T.QuaternionKeyframeTrack(entry.names[i]+'.quaternion',times,qArr))
    p.push(new T.VectorKeyframeTrack(entry.names[i]+'.position',times,pArr))
  }
  return new T.AnimationClip(clip.name,clip.duration,[...q,...p])
}
function maxDiff(arr,rest,stride){
  let m=0
  for(let k=0;k<arr.length;k+=stride)
    for(let j=0;j<stride;j++)m=Math.max(m,Math.abs(arr[k+j]-rest[j]))
  return m
}
// The recorder's action shape, reduced to the idle boot state: the one
// reset tick a freshly built spider/native player needs to run its boot
// solve (which rebinds the skeleton exactly as the game's first frame
// does). Captured locals then play on the bind they were recorded with.
function bootActionFor(player){
  return {mode:'ground',age:0,velocity:player.feet&&player.feet[0]?
      player.feet[0].clone().setScalar(0):new T.Vector3(),hand:0,
    anchor:null,wall:null,support:null,grade:null,sample:null,
    impact:0,tension:0,dive:false,touchdown:Infinity,rise:0,crest:0,
    clearance:25,boundary:false,ascent:null,hoist:null,holdDist:0,
    catchAge:Infinity,catchSpeed:0,releaseRise:0,releaseQuality:0,
    move:null,moveAge:0,flow:0,releaseAge:Infinity,hang:0,speed:0,swivel:0,
    cornerLeft:null,cornerRight:null,runWall:null}
}

// --- characters -------------------------------------------------------------
async function loadCharacter(id){
  if(cache.has(id))return cache.get(id)
  loading.textContent=`loading ${LABELS[id]||id}…`
  loading.style.display='flex'
  const [asset,data]=await Promise.all([
    person(id),
    fetch(`./data/${id}.json?v=${__BUILD__}`).then(r=>r.ok?r.json():{names:[],rest:[],clips:{}}),
  ])
  // Spider-Man renders straight from his pack: his skeleton ships inside the
  // scene, and his baked clips target its nodes. Everyone else plays through
  // the game's own player builders — makeNativePlayer (makeSpiderPlayer's
  // machinery) for packs re-rigged onto the game skeleton, makePlayer (the
  // cutting table) for tailored scan packs — the same rigs the captures
  // recorded their bone locals from. Rendering the raw pack mesh instead
  // tears the figure apart: its bone hierarchy hangs outside the pack scene
  // in an arrangement the mesh's weights were never skinned against.
  const scene=asset.scene
  let modelRoot=scene
  let baked=asset.animations??[]
  // The pack's own material renders fine outside the game (the raw-pack era
  // proved it); the game's spiderSkin ShaderMaterial does not — it expects
  // stage uniforms the viewer never sets. Keep the pack material for
  // spider; the builder is wanted here only for its boot rebind.
  const packMat=scene.getObjectByProperty('isSkinnedMesh',true)?.material
  try{
    // The game's own routing (src/game/play.js): spider builds through
    // makeSpiderPlayer, native packs through makeNativePlayer, the rest
    // through the cutting table. Every builder re-binds the skeleton at
    // boot exactly as the game does — the idle-truth experiment measured
    // all 88 boneInverses differing by up to 1.9 when the raw pack mesh
    // was used, which folded the figure (advisor's row: viewer boot
    // differs from game boot).
    const isSp=isSpider(asset),isNat=isNative(asset)
    const player=isSp?makeSpiderPlayer(asset,{},{}):
      isNat?makeNativePlayer(asset,{},{}):makePlayer(asset,{},{})
    if(!player?.root)throw new Error('builder returned no rig')
    // The spider/native builders defer the boot solve to the first update:
    // without one reset tick the skeleton keeps the pack's authored bind
    // and the captured engine-space locals fold the figure.
    if(isSp||isNat)player.update(0,1/30,0,true,bootActionFor(player))
    modelRoot=player.root
    baked=[]  // the pack's baked clips target its own nodes, not this rig
    const mat=new T.MeshStandardMaterial({
      color:0xcfd6de,roughness:.72,metalness:.08,skinning:true,
    })
    modelRoot.traverse(o=>{if(o.isSkinnedMesh){
      // The geometry's vertices live in the pack's bind frame (the game's
      // world, y≈519) — its bounding sphere is nowhere near where the
      // posed figure renders, so the camera would cull it. The game
      // disables culling on the suit for the same reason.
      o.frustumCulled=false
      // The sewn figure carries its paint as a per-vertex 'pigment'
      // attribute (the game's shader reads it directly); the pack's
      // diffuse atlas targets the raw mesh's UV layout, not these UVs.
      // Re-home it as 'color' so the standard material shades the suit.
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
    modelRoot=scene
  }
  const byName={}
  modelRoot.traverse(o=>{(byName[o.name]??=[]).push(o)})
  // The captures recorded bone locals under the game's player root, which
  // stands somewhere else entirely (y≈519, yawed ~144°). A caproot node
  // between the holder and the rig replays that frame per clip.
  const caproot=new T.Object3D()
  caproot.name='__caproot__'
  const holder=new T.Group()
  holder.add(caproot)
  caproot.add(modelRoot)
  // The pack's own baked clips (standard glTF animations), discovered live.
  const mixer=new T.AnimationMixer(holder)
  const actions=new Map()
  for(const c of baked)actions.set('pack:'+c.name,mixer.clipAction(c))
  const groups={}
  for(const [label] of GROUPS)groups[label]=[]
  for(const [name,clip] of Object.entries(data.clips||{})){
    const c=capturedClip(id,data,clip,byName,caproot)
    actions.set(name,mixer.clipAction(c))
    // Clips recorded outside the known groups (launch, hoist, catch, the
    // hang shapes) land in a fallback bucket instead of crashing the load.
    ;(groups[groupOf(name)]??=[]).push({name,duration:clip.duration,kind:'procedural'})
  }
  for(const c of baked)
    (groups.Pack??=[]).push({name:'pack:'+c.name,duration:c.duration,kind:'baked'})
  // The ASM2 library (spider only): the ORIGINAL Amazing Spider-Man 2 model
  // playing its own 403 baked clips through GLTFLoader. Mesh, skin, bind and
  // animations all come from the game's own asset dump and are authored for
  // each other — nothing is retargeted, so nothing can warp. The sidebar
  // list (names/durations) comes from index.json; the actions come from the
  // loaded glTF. The pack rig keeps the procedural clips and is hidden while
  // an ASM2 clip plays.
  let asm2Lib=null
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
              // Stand the original model on the grid at pack-figure height.
              const b=new T.Box3().setFromObject(sc)
              const s=1.75/Math.max(1e-6,b.max.y-b.min.y)
              sc.scale.setScalar(s)
              sc.position.set(-(b.min.x+b.max.x)/2*s,-b.min.y*s,-(b.min.z+b.max.z)/2*s)
              const h=new T.Group(); h.name='__asm2__'; h.add(sc); h.visible=false
              h.traverse(o=>{if(o.isSkinnedMesh)o.frustumCulled=false})
              asm2Lib.holder=h; asm2Lib.mixer=new T.AnimationMixer(sc)
              asm2Lib.clipsByName=Object.fromEntries(gltf.animations.map(c=>[c.name,c]))
              holder.add(h)
              asm2Lib.boneHelper=new T.SkeletonHelper(sc)
              asm2Lib.boneHelper.visible=false
              holder.add(asm2Lib.boneHelper)
              res(asm2Lib)
            },undefined,rej)
        })
        asm2Lib={index:ix,ready,active:false}
        ready.catch(err=>console.warn('asm2 model failed to load',err))
        groups.ASM2=items
      }
    }catch(err){console.warn('asm2 index unavailable',err)}
  }
  const helper=new T.SkeletonHelper(modelRoot)
  helper.visible=false
  holder.add(helper)
  modelRoot.updateMatrixWorld(true)
  // Feet on the grid: centre the figure at the origin by its own bounds.
  const box=new T.Box3().setFromObject(modelRoot)
  const center=box.getCenter(new T.Vector3())
  caproot.position.set(-center.x,-box.min.y,-center.z)
  // Adopt the capture's live bind verbatim (the advisor row-3 fix). The
  // game's boot pipeline leaves boneInverses untouched (nothing in
  // src/player writes them; atelier.js only reads them), and the suit's
  // vertex shader skins through the standard three.js chunks with
  // modelMatrix (player/spider/index.js) — the same formula the viewer's
  // standard material uses. With the bind identical, playback matches the
  // game bit-for-bit; the rig's root placement is free, so the
  // root-relative tracks need no anchor. (An __capanchor__/REL conjugation
  // of the bind stood here once and broke walk — reverted.)
  if(data.bindModel&&modelRoot!==scene){
    const mesh=modelRoot.getObjectByProperty('isSkinnedMesh',true)
    if(mesh&&mesh.skeleton&&mesh.skeleton.bones.length===data.bindModel.count){
      const vidx={};mesh.skeleton.bones.forEach((b,i)=>{vidx[b.name]=i})
      data.bindModel.names.forEach((nm,i)=>{
        const j=vidx[nm]
        if(j!=null)mesh.skeleton.boneInverses[j].fromArray(data.bindModel.inverses[i])
      })
    }else{
      console.warn('[bind] bindModel count mismatch',
        mesh?.skeleton?.bones?.length, data.bindModel.count)
    }
  }
  const character={id,scene:modelRoot,mixer,actions,groups,helper,holder,baked}
  if(asm2Lib)character.asm2=asm2Lib
  cache.set(id,character)
  // The diagnostic tooling reads the posed skeleton through this hook.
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
function play(name){
  if(!current)return
  if(playing){playing.action.stop();playing=null}
  const action=current.actions.get(name)
  if(!action)return
  // ASM2 clips show the original model; everything else the pack rig.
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
  setHash('model='+current.id,'anim='+name.replace(/^pack:/,''))
}

// --- ASM2 library -------------------------------------------------------------
// The original model plays its own clips: GLTFLoader hands back
// AnimationClips already bound to the glTF's own node names, so an action is
// just mixer.clipAction(clip) — the exact animation the game shipped, on the
// exact skeleton it was authored for. While an ASM2 clip plays, the pack rig
// is hidden and the __asm2__ holder shows.
async function ensureAsm2(name){
  const c=current
  if(!c?.asm2)return
  if(c.actions.has(name))return c.actions.get(name)
  const key=name.slice(5)
  const lib=await c.asm2.ready
  const clip=lib.clipsByName[key]
  if(!clip)throw new Error('no asm2 clip '+key)
  const action=lib.mixer.clipAction(clip)
  c.actions.set(name,action)
  return action
}
async function playAsm2(name){
  loading.textContent=`loading the original model + ${name.slice(5)}…`
  loading.style.display='flex'
  try{
    await ensureAsm2(name)
    play(name)
  }catch(err){
    console.error(err)
    loading.textContent='asm2 load failed: '+String(err).slice(0,80)
    setTimeout(()=>loading.style.display='none',2500)
    return
  }
  loading.style.display='none'
}

// --- UI ---------------------------------------------------------------------
function buildUI(catalog){
  const chars=$('#chars')
  chars.innerHTML=''
  for(const id of catalog){
    const b=document.createElement('button')
    b.textContent=LABELS[id]||id
    b.dataset.id=id
    b.onclick=async()=>{
      for(const x of chars.children)x.classList.toggle('on',x===b)
      const c=await loadCharacter(id)
      show(c)
      buildList(c)
      const want=location.hash.match(/anim=([\w:-]+)/)?.[1]
      if(want&&want.startsWith('asm2:')&&c.asm2)playAsm2(want)
      else play(want&&c.actions.has(want)?want:firstOf(c))
    }
    chars.appendChild(b)
  }
}
function firstOf(c){
  for(const [,items] of Object.entries(c.groups))if(items.length)return items[0].name
  return null
}
function buildList(c){
  const side=$('#groups')
  side.innerHTML=''
  for(const [label,items] of Object.entries(c.groups)){
    if(!items.length)continue
    const h=document.createElement('h2')
    h.textContent=label+(label==='Pack'?' clips':'')
    side.appendChild(h)
    if(label==='ASM2'){
      // 403 clips: a filter box above the buttons, hiding non-matches.
      const f=document.createElement('input')
      f.id='asm2filter'
      f.placeholder='filter (swing, electro, grapple…)'
      f.oninput=()=>{
        const q=f.value.trim().toLowerCase()
        for(const b of side.querySelectorAll('button[data-asm2]'))
          b.style.display=!q||b.dataset.anim.slice(5).includes(q)?'':'none'
      }
      side.appendChild(f)
    }
    for(const item of items.sort((a,b)=>a.name<b.name?-1:1)){
      const b=document.createElement('button')
      b.dataset.anim=item.name
      if(item.kind==='asm2'){
        b.dataset.asm2='1'
        b.innerHTML=`${item.name.slice(5)}<small>${item.duration.toFixed(1)}s</small>`
        b.onclick=()=>playAsm2(item.name)
      }else{
        b.innerHTML=`${item.name.replace(/^pack:/,'')}<small>${item.duration.toFixed(1)}s</small>`
        b.onclick=()=>play(item.name)
      }
      side.appendChild(b)
    }
  }
}

const clock=new T.Clock()
function frame(){
  requestAnimationFrame(frame)
  controls.update()
  if(current){
    // A starved tab can hand the clock a huge delta; clamp so a stall can
    // never fling a pose to garbage.
    const dt=Math.min(clock.getDelta(),.1)
    current.mixer.update(dt)
    // The original model's mixer rides the same clamped clock.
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
  let catalog=['spider']
  try{catalog=await(await fetch('./data/catalog.json?v='+__BUILD__)).json()}catch{}
  buildUI(catalog)
  const want=location.hash.match(/model=([\w-]+)/)?.[1]
  const id=catalog.includes(want)?want:catalog[0]
  for(const b of [...$('#chars').children])if(b.dataset.id===id)b.classList.add('on')
  const c=await loadCharacter(id)
  show(c)
  buildList(c)
  const a=location.hash.match(/anim=([\w:-]+)/)?.[1]
  play(a&&c.actions.has(a)?a:firstOf(c))
})().catch(e=>{
  loading.textContent='failed to load: '+String(e).slice(0,120)
  console.error(e)
})

// exposed for the diagnostic tooling
export {person,loadCharacter}
