import {THREE as T,OrbitControls,finish,locations} from './viewer/engine.js';
const $=s=>document.getElementById(s),V=T.Vector3,clamp=T.MathUtils.clamp,clock=()=>performance.now();
const tileAt=(x,y)=>'b_'+(Math.floor(x/1000)+4)+'_'+(Math.floor(y/1000)+4);
const center=r=>[r.x*1000-3500,r.y*1000-3500];
const distance=(x,y,p)=>Math.hypot(x-p.x,y-p.y);
export function createCity(meta,hidden){
 const panel=$('city'),surface=$('viewport'),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,10,16000);
 camera.up.set(0,0,1);
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
 renderer.setClearColor(0xebe9df);
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFShadowMap;
 const canvas=renderer.domElement;surface.append(canvas);canvas.setAttribute('aria-label','Continuous 3D view of London');canvas.tabIndex=0;
 const controls=new OrbitControls(camera,canvas);
 controls.screenSpacePanning=false;controls.zoomToCursor=false;controls.minPolarAngle=.08;controls.maxPolarAngle=1.18;
 controls.mouseButtons.LEFT=T.MOUSE.PAN;controls.mouseButtons.RIGHT=T.MOUSE.ROTATE;
 controls.touches.ONE=T.TOUCH.PAN;controls.touches.TWO=T.TOUCH.DOLLY_ROTATE;
 controls.enableDamping=false;controls.zoomSpeed=1.15;controls.rotateSpeed=.7;
 const sun=new T.DirectionalLight(0xfff6e7,2.25);
 sun.castShadow=true;sun.shadow.bias=-.00023;sun.shadow.normalBias=.36;
 sun.shadow.mapSize.set(innerWidth<700?1024:2048,innerWidth<700?1024:2048);
 const sky=new T.HemisphereLight(0xfffcfa,0xc9d9e9,1.95);sky.position.set(0,0,1);scene.add(sun,sun.target,sky);
 // There is a source ground tile in every covered cell, including the 52 without buildings.
 const surfaceId=id=>'r_'+id.slice(2);
 const materials={
  prop:new T.MeshStandardMaterial({roughness:.91}),
  foliage:new T.MeshStandardMaterial({flatShading:true,roughness:.91}),
  surface:new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}),
  mass:new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}),
  single:new T.MeshLambertMaterial({vertexColors:true}),repeat:new T.MeshLambertMaterial()
 };
 const tiles=new Map(meta.cells.map(r=>[r.id,r])),icons=new Map(meta.landmarks.map(r=>[r.id,r]));
 // The public district has no building proxies for these individual landmarks.
 // Intersect their full 3D bounds with the viewing frustum instead of truncating a list.
 const boxes=new Map();
 for(const r of icons.values())if(r.core){
  const {ground,bounds:b}=locations[r.id];
  boxes.set(r.id,new T.Box3(new V(b[0],b[1],b[2]-ground),new V(b[3],b[4],b[5]-ground)).expandByScalar(27))
 }
 const claims=new Map();
 for(const [id,map]of Object.entries(hidden))for(const [tile,list]of Object.entries(map)){
  if(!claims.has(tile))claims.set(tile,[]);
  for(const group of list)claims.get(tile).push([group,id])
 }
 const loaded=new Map(),pending=new Map(),failed=new Map(),workers=[],wanted=new Map(),keys=new Set();
 let width=0,height=0,phone=false,enabled=false,needShadow=true,raf=0;
 let focus='big-ben',focusId='westminster_palace',focusPoint=new V(),lastPlan=0,planTimer=0,shadowTimer=0;
 let lastDraw=0,frames=0,unloads=0,rejected=0,totalBytes=0,first=0,settled=0,lastHop=0,planID='';
 const target=controls.target,events=[];let capture=null;
 addEventListener('pagehide',e=>{
  if(e.persisted)return;
  enabled=false;clearTimeout(planTimer);clearTimeout(shadowTimer);
  for(const w of workers)w.worker.terminate();
  for(const id of loaded.keys())clear(id);
  renderer.dispose();controls.dispose()
 });
 const memo=(type,id,info={})=>{events.push({time:Math.round(clock()),type,id,...info});if(events.length>320)events.shift()};
 const present=id=>loaded.has(id);
 const span=()=>height/camera.zoom;
 const outside=(a,b)=>Math.max(0,Math.abs(a-b)-500);
 function resize(){
  if(!enabled)return;
  const prev=height?span():600;width=surface.clientWidth;height=surface.clientHeight;
  if(!width||!height)return;
  phone=width<700;
  renderer.setPixelRatio(Math.min(devicePixelRatio,phone?1.5:1.35));renderer.setSize(width,height,false);
  Object.assign(camera,{left:-width/2,right:width/2,top:height/2,bottom:-height/2});
  controls.minZoom=Math.max(height/1900,width/3000);controls.maxZoom=height/46;
  camera.zoom=clamp(height/prev,controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix();if(first)requestPlan();schedule(true)
 }
 new ResizeObserver(resize).observe(surface);
 function setPose(x,y,z,vertical,azimuth,polar){
  target.set(x,y,z);
  camera.position.set(Math.sin(azimuth)*Math.sin(polar),-Math.cos(azimuth)*Math.sin(polar),Math.cos(polar)).multiplyScalar(7000).add(target);
  camera.zoom=clamp(height/vertical,controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix();controls.update();camera.updateMatrixWorld();
 }
 const landmarkRange={st_pauls:370,tower_bridge:440,westminster_palace:505,westminster_abbey:330,london_eye:440,the_shard:540,white_tower:255,gherkin:350};
 function go(id){
  if(!enabled)show(true);
  const cell=tiles.get(id),mark=icons.get(id),big=!cell&&!mark;
  focus=big?'big-ben':id;focusId=big?'westminster_palace':id;lastHop=clock();settled=0;
  let x,y,z,n,angle=.47,polar=.91;
  if(big){
   [x,y,z]=meta.bigBen;n=phone?Math.max(1030,510*height/width):Math.max(500,1130*height/width);
   angle=phone?-.64:.52;polar=phone?1.02:.96
  }else if(cell){
   [x,y]=center(cell);z=5;n=Math.max(1240,1310*height/width);polar=.62;angle=.12
  }else{
   x=mark.x;y=mark.y;
   const b=locations[id]?.bounds,size=b?Math.max(b[3]-b[0],b[4]-b[1],b[5]-b[2]):135;
   z=b?Math.max(4,(b[5]-b[2])*.28):({the_shard:135,gherkin:83,london_eye:61,leadenhall:95,st_pauls:45,tower_bridge:31}[id]||28);
   n=Math.max(landmarkRange[id]||Math.max(155,size*1.92),size*1.5*height/width);
   if(id==='london_eye'){angle=-1.07;polar=1.03}
   if(id==='tower_bridge')angle=1.06;
   if(id==='st_pauls')angle=-.73;
  }
  focusPoint.set(x,y,z);
  setPose(x,y,z,n,angle,polar);
  $('placeName').textContent=big?'Big Ben':(mark?.name||id);
  $('placeNote').textContent=big?'Palace of Westminster · Conditional approval':cell?(cell.status==='core'?'Existing district · CANOPY team':cell.change):mark.core?'Existing district · CANOPY team':mark.note;
  $('infoPlace').hidden=false;
  for(const a of panel.querySelectorAll('[data-go]'))a.setAttribute('aria-pressed',String(a.dataset.go===focus));
  memo('jump',id,{x,y,z});plan(true);schedule(true)
 }
 function record(id,mode){
  if(mode==='street'){
   const src=tiles.get('b_'+id.slice(2));
   return {id,file:src.details,sha:src.detailsSha,street:true,x:src.x,y:src.y}
  }
  if(mode==='realm'){
   const src=tiles.get('b_'+id.slice(2));
   return {id,file:src.realm,sha:src.realmSha,surface:true,x:src.x,y:src.y}
  }
  const src=tiles.get(id)||icons.get(id);
  return {id,file:src.file,sha:src.sha,icon:!!src.name,detail:mode==='detail',groups:src.groups,profiles:src.profiles,x:src.x,y:src.y,hide:claims.get(id)||[]}
 }
 function makeWorker(w){
  w.worker=new Worker(new URL('./assemble.js',import.meta.url),{type:'module',name:'London geometry'});
  w.runs=0;
  w.worker.onerror=e=>{
   const job=w.job;if(!job)return;
   w.disabled=true;finishJob(w,{failure:e.message||'Geometry worker unavailable'});
  };
  w.worker.onmessage=e=>finishJob(w,e.data)
 }
 for(let i=0;i<2;i++){const w={};makeWorker(w);workers.push(w)}
 function dispatch(){
  if(!enabled)return;
  for(const w of workers){
   if(w.job||w.disabled)continue;
   for(const [id,req]of wanted){
    if(failed.has(id)||pending.has(id)||loaded.get(id)?.mode===req.mode)continue;
    if(w.runs>=32){w.worker.terminate();makeWorker(w)}
    w.job={id,mode:req.mode};w.runs++;pending.set(id,w.job);w.worker.postMessage(record(id,req.mode));break
   }
  }
 }
 function clear(id){
  const old=loaded.get(id);if(!old)return;
  scene.remove(old.node);
  for(const m of old.node.children){m.geometry.dispose();if(m.isInstancedMesh)m.dispose()}
  loaded.delete(id);unloads++;memo('unload',id)
 }
 function attach(id,mode,data){
  const node=new T.Group();node.position.fromArray(data.offset);node.name=id;
  let bytes=0;
  for(const part of data.parts){
   const geo=new T.BufferGeometry();
   for(const k of ['position','uv','color','normal'])if(part[k]){
    const a=part[k];geo.setAttribute(k,new T.BufferAttribute(a,k==='uv'?2:3,a instanceof Int8Array||a instanceof Uint8Array))
   }
   if(part.index)geo.setIndex(new T.BufferAttribute(part.index,1));
   const mat=part.type==='finish'?finish(part.style):materials[part.type];
   let mesh;
   if(part.matrix){
    mesh=new T.InstancedMesh(geo,mat,part.matrix.length/16);
    mesh.instanceMatrix.array.set(part.matrix);
    mesh.instanceColor=new T.InstancedBufferAttribute(part.tints,3);
    mesh.computeBoundingSphere()
   }else mesh=new T.Mesh(geo,mat);
   for(const v of Object.values(part))if(ArrayBuffer.isView(v))bytes+=v.byteLength;
   mesh.userData.replacement=part.replacement;
   mesh.receiveShadow=true;mesh.castShadow=mode==='street'?part.type==='foliage':mode!=='realm';node.add(mesh)
  }
  clear(id);loaded.set(id,{node,mode,bytes,matched:data.counter,bounds:data.bounds,instances:data.instances||0});
  scene.add(node);memo('loaded',id,{mode,bytes:data.bytes,ms:Math.round(data.ms)})
 }
 function finishJob(w,data){
  if(!w.job)return;
  const {id,mode}=w.job;w.job=null;pending.delete(id);totalBytes+=data.bytes||0;
  if(!wanted.has(id)||wanted.get(id).mode!==mode){rejected++;memo('stale',id)}
  else if(data.failure){
   failed.set(id,data.failure);console.error('Model unavailable',id,data.failure);memo('error',id)
  }else attach(id,mode,data);
  applyVisibility();dispatch();schedule(true)
 }
 // Exclusions are reversible. A failed, pending or evicted landmark leaves its original group visible.
 function applyVisibility(){
  for(const [id,item] of loaded){
   if(tiles.has(id)||item.mode==='street')item.node.visible=present(surfaceId(id));
   if(!claims.has(id))continue;
   for(const child of item.node.children)if(child.userData.replacement)child.visible=!present(child.userData.replacement)
  }
 }
 function plan(force=false){
  if(!enabled||!height)return;
  lastPlan=clock();clearTimeout(planTimer);planTimer=0;
  const h=span(),w=width/camera.zoom,cx=Math.floor(target.x/1000)+4,cy=Math.floor(target.y/1000)+4;
  const queue=[],current=tileAt(target.x,target.y);
  const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  const angle=controls.getPolarAngle(),bearing=controls.getAzimuthalAngle();
  const forward=h*.5/Math.cos(angle)+Math.abs(target.z)*Math.tan(angle);
  const ca=Math.abs(Math.cos(bearing)),sa=Math.abs(Math.sin(bearing));
  const dxMax=w*.5*ca+forward*sa,dyMax=w*.5*sa+forward*ca;
  const limit=h>1070||w>1640||Math.max(dxMax,dyMax)>1000?2:1;
  for(let dx=-limit;dx<=limit;dx++)for(let dy=-limit;dy<=limit;dy++){
   const id='b_'+(cx+dx)+'_'+(cy+dy),r=tiles.get(id);if(!r)continue;
   const [x,y]=center(r),d=Math.hypot(outside(x,target.x),outside(y,target.y));
   const seen=frustum.intersectsBox(new T.Box3(new V(x-500,y-500,0),new V(x+500,y+500,1)));
   if(!seen&&(Math.abs(dx)>1||Math.abs(dy)>1)&&d>Math.min(1890,Math.max(w,h)*.73))continue;
   queue.push({id:surfaceId(id),priority:id===current?-3:seen?0.5+d/520:7+d/74,mode:'realm'});
   queue.push({id:'d_'+id.slice(2),priority:id===current?1.25:seen?6+d/520:11+d/74,mode:'street'});
   const near=h<1150&&(id===current||d<100);
   queue.push({id,priority:id===current?0:8+d/74,mode:r.status==='empty'?'ground':near?'detail':'base'})
  }
  const activeTiles=new Set(queue.map(x=>x.id));
  for(const r of icons.values()){
   const d=distance(r.x,r.y,target),pinned=r.id===focusId&&d<1250;
   // Cross-border landmarks belong to every cell they touch. Each key is queued once.
   if(!r.core){
    if(pinned||r.geometryTiles.some(t=>activeTiles.has(t))){
     queue.push({id:r.id,mode:'icon',priority:pinned?-2:r.id==='london_eye'&&focus==='big-ben'?1:2+d/87})
    }
    continue
   }
   if(!pinned&&!(frustum.intersectsBox(boxes.get(r.id))&&(activeTiles.has(r.tile)||d<Math.max(w,h)*.86)))continue;
   queue.push({id:r.id,mode:'icon',priority:pinned?-2:2+d/87})
  }
  queue.sort((a,b)=>a.priority-b.priority);
  const next=queue.map(x=>x.id+':'+x.mode).join('|');
  if(next===planID&&!force)return;
  planID=next;wanted.clear();for(const r of queue)wanted.set(r.id,r);
  for(const id of loaded.keys())if(!wanted.has(id))clear(id);
  for(const [id,r]of wanted)if(r.mode==='ground'&&!present(id))loaded.set(id,{node:new T.Group(),mode:r.mode,bytes:0});
  settled=0;applyVisibility();dispatch();schedule(true)
 }
 function requestPlan(){
  if(!enabled)return;
  if(clock()-lastPlan>160)plan();
  else if(!planTimer)planTimer=setTimeout(()=>plan(),165);
 }
 function light(){
  const radius=clamp(Math.max(width,height)/camera.zoom*.68,260,1520),q=sun.shadow.camera;
  sun.position.copy(target).add(new V(-540,-760,1200));sun.target.position.copy(target);
  Object.assign(q,{left:-radius,right:radius,top:radius,bottom:-radius,near:1,far:3650});q.updateProjectionMatrix();
  renderer.shadowMap.needsUpdate=true;needShadow=false
 }
 function schedule(shadow=false){
  
  if(shadow)needShadow=true;
  if(!raf&&enabled)raf=requestAnimationFrame(render)
 }
 function change(){
  if(!enabled)return;
  const x=clamp(target.x,-22000,32000),y=clamp(target.y,-24000,25000);
  camera.position.x+=x-target.x;camera.position.y+=y-target.y;target.x=x;target.y=y;
  camera.updateMatrixWorld();requestPlan();schedule();
  clearTimeout(shadowTimer);shadowTimer=setTimeout(()=>schedule(true),170)
 }
 controls.addEventListener('change',change);
 controls.addEventListener('end',()=>{requestPlan();schedule(true)});
 window.addEventListener('surface-ready',()=>schedule());
 const keySet=new Set(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright']);
 addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();if(!enabled||!keySet.has(k)||e.target.matches('input,textarea')||e.metaKey||e.ctrlKey||e.altKey||$('about').open)return;
  keys.add(k);e.preventDefault();schedule()
 });
 addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
 addEventListener('blur',()=>keys.clear());
 function motion(t){
  const dt=Math.min(.055,(t-lastDraw)/1000),rate=dt*span()*.78;
  const R=(keys.has('d')||keys.has('arrowright'))-(keys.has('a')||keys.has('arrowleft'));
  const F=(keys.has('w')||keys.has('arrowup'))-(keys.has('s')||keys.has('arrowdown'));
  if(!R&&!F)return;
  const d=new V().setFromMatrixColumn(camera.matrixWorld,0);d.z=0;d.normalize();
  const move=new V(-d.y,d.x,0).multiplyScalar(F*rate).addScaledVector(d,R*rate);
  target.add(move);camera.position.add(move);controls.update()
 }
 const tagData=[['westminster_palace','Big Ben',...meta.bigBen.slice(0,2),101],['london_eye','London Eye',5598.15,-343.4,137],['westminster_abbey','Westminster Abbey',5062,-782,63],['st_pauls','St Paul’s Cathedral',7068,818,115],['tower_bridge','Tower Bridge',8668.3,-101.36,70]];
 const pins=tagData.map(([id,name,x,y,z])=>{
  const b=document.createElement('button');b.textContent=name;b.className='pin';b.onclick=()=>{location.hash=id==='westminster_palace'?'big-ben':id.replaceAll('_','-')};$('pins').append(b);
  return {id,b,v:new V(x,y,z)}
 });
 function overlay(){
  const occupied=[];
  for(const {id,b,v}of pins){
   const p=v.clone().project(camera),x=(1+p.x)*width/2,y=(1-p.y)*height/2;
   b.hidden=!present(id)||x<66||y<89||x>width-66||(x>width-123&&y<235)||y>height-103||(width<850&&y<137)||occupied.some(t=>Math.abs(x-t[0])<132&&Math.abs(y-t[1])<45);
   if(!b.hidden){b.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-145%)';occupied.push([x,y])}
  }
  const north=new V(0,1,0).transformDirection(camera.matrixWorldInverse);
  $('needle').style.transform='rotate('+Math.atan2(north.x,north.y)+'rad)';
  const here=tileAt(target.x,target.y),r=tiles.get(here),moved=distance(focusPoint.x,focusPoint.y,target)>Math.max(170,span()*.37);
  $('targetTile').textContent=r?here:'Outside coverage';$('placeCopy').hidden=moved;
  const done=[...wanted.keys()].filter(id=>loaded.get(id)?.mode===wanted.get(id).mode).length;
  const faults=[...wanted.keys()].filter(id=>failed.has(id)).length;
  const quiet=done+faults===wanted.size&&!pending.size;
  $('liveState').textContent=faults?faults+' unavailable':quiet?'Ready':'Loading '+done+' / '+wanted.size;
  $('liveState').dataset.state=faults?'error':quiet?'ready':'loading';
  $('loadBar').style.width=(100*done/Math.max(wanted.size,1))+'%';$('loadBar').hidden=quiet;
  const space=Math.min(width<850?104:180,width*.285);
  const meters=[500,200,100,50,20,10,5,2,1].find(n=>n*camera.zoom<=space)||1;
  $('scale3').textContent=meters+' m';$('scale3').style.width=(meters*camera.zoom)+'px';
  const eligible=present(here)&&present(surfaceId(here))&&present('d_'+here.slice(2))&&(!wanted.has(focusId)||present(focusId))&&(focus!=='big-ben'||!wanted.has('london_eye')||present('london_eye'));
  if(eligible||faults||!wanted.size){
   $('veil').hidden=true;
   if(!first&&eligible){first=clock();performance.mark('city-interactive');panel.dataset.ready='1'}
  }
  if(!settled&&quiet){settled=clock();memo('settled',here,{ms:Math.round(settled-lastHop)})}
  panel.dataset.settled=quiet?'1':'0';
 }
 function render(t){
  raf=0;if(!enabled)return;
  if(keys.size)motion(t);
  if(needShadow)light();
  renderer.render(scene,camera);frames++;lastDraw=t;
  if(!capture||frames%8===0)overlay();
  if(capture){
   const i=renderer.info.render;capture.samples.push([t,i.calls,i.triangles]);
   if(t-capture.start>=capture.duration){let a=capture;capture=null;a.resolve(a.samples);schedule(true)}
  }
  if(keys.size||capture)schedule()
 }
 function zoom(f){camera.zoom=clamp(camera.zoom*f,controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix();change()}
 $('closer').onclick=()=>zoom(1.42);$('further').onclick=()=>zoom(.70);
 $('north').onclick=()=>{setPose(target.x,target.y,target.z,span(),0,controls.getPolarAngle());schedule(true)};
 $('reset3').onclick=()=>go(focus);
 $('infoPlace').onclick=()=>$('about').showModal();
 canvas.addEventListener('dblclick',e=>{
  const r=canvas.getBoundingClientRect(),pt=new T.Vector2((e.clientX-r.left)/width*2-1,1-(e.clientY-r.top)/height*2);
  const ray=new T.Raycaster();ray.setFromCamera(pt,camera);const p=ray.ray.intersectPlane(new T.Plane(new V(0,0,1),0),new V());
  if(!p)return;const shift=p.sub(target);shift.z=0;target.add(shift);camera.position.add(shift);zoom(1.62);controls.update()
 });
 function show(on){
  enabled=on;controls.enabled=on;
  if(on){resize();schedule(true)}else{keys.clear();clearTimeout(planTimer);planTimer=0}
 }
 function snapshot(){
  const visible={},bounds={};let bytes=0;
  for(const [id,o]of loaded){
   bytes+=o.bytes;if(o.bounds)bounds[id]=o.bounds;
   if(o.matched)for(const ch of o.node.children)if(ch.userData.replacement)visible[id+'/'+ch.userData.replacement]=ch.visible
  }
  const streetInstances=Object.fromEntries([...loaded].filter(([k,o])=>o.mode==='street').map(([k,o])=>[k,o.instances]));
  return {streetInstances,focus,target:target.toArray(),span:span(),width,height,first,settled,lastHop,frames,unloads,rejected,totalBytes,bytes,visible,bounds,
   loaded:Object.fromEntries([...loaded].map(([k,o])=>[k,o.mode])),wanted:[...wanted.keys()],pending:[...pending.keys()],errors:[...failed],memory:{...renderer.info.memory},draw:{...renderer.info.render},events:events.slice()}
 }
 return {show,go,snapshot,measure(ms){
  if(!enabled||capture)throw Error('View unavailable');
  return new Promise(resolve=>{capture={start:clock(),duration:ms,samples:[],resolve};schedule()})
 }}
}
