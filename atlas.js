'use strict';
const $=id=>document.getElementById(id), C=$('atlas'),ctx=C.getContext('2d'),fmt=x=>x.toLocaleString('en-GB');
const html=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const utc=t=>new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'UTC'})+' UTC';
const states={core:['Existing district · CANOPY team','#88aaca'],base:['Base reviewed','#74b299'],work:['Refining','#f0c15f'],refined:['Detail reviewed','#12544e'],empty:['No buildings','#dce4df'],landmark:['Landmarks','#cc5326']};
// A browser-only counter for read-only smoke tests. No reporting or persistent storage.
const inspect=location.hash==='#check';
const counters={errors:0,failed:0,unhandled:0};let stage='Loading';
function state(label){stage=label;document.title=label+' · London Geometry Atlas'+(inspect?' · errors '+counters.errors+' · failed '+counters.failed+' · exceptions '+counters.unhandled:'')}
function track(w){
 if(!inspect)return;
 const update=k=>{counters[k]++;state(stage)};
 w.addEventListener('error',e=>update(e.target===w?'unhandled':'failed'),true);
 w.addEventListener('unhandledrejection',()=>update('unhandled'));
 const old=w.console.error.bind(w.console);w.console.error=(...a)=>{update('errors');old(...a)};
 const request=w.fetch.bind(w);w.fetch=async(...a)=>{try{const response=await request(...a);if(!response.ok)update('failed');return response}catch(e){update('failed');throw e}}
}
track(window);
let meta,records,view='map',active,search=[],focusId='',x0=12,y0=2,scale=1,fitScale=1,width=1,height=1,marks=[],links=[],bbox,token=0;
const pos=(x,y)=>[width/2+(x-x0)*scale,height/2-(y-y0)*scale],project=(e,n)=>pos(e/1000+4,n/1000+4);
const itemName=r=>r.name||r.id,kind=r=>r.name?'landmark':r.status;
function redraw(){
 if(view!=='map'||!meta)return;
 ctx.clearRect(0,0,width,height);
 const du=Math.max(1,Math.round(80/scale));ctx.strokeStyle='#e2e8e3';ctx.lineWidth=1;
 for(let x=x0%du-du*2;x<width/scale+du;x+=du){const a=(width/2-x0*scale)%(scale*du)+Math.round(x/du)*du*scale;ctx.beginPath();ctx.moveTo(a,0);ctx.lineTo(a,height);ctx.stroke()}
 for(let b=(height/2+y0*scale)%(du*scale);b<height;b+=du*scale){ctx.beginPath();ctx.moveTo(0,b);ctx.lineTo(width,b);ctx.stroke()}
 const gap=Math.max(.4,Math.min(2.2,scale*.065)),dim=scale-gap;
 for(const r of meta.cells){
  let [a,b]=pos(r.x,r.y+1);if(a>width||b>height||a+scale<0||b+scale<0)continue;
  if(r.status==='base'){
   const t=Math.min(1,Math.sqrt(r.groups/2000));ctx.fillStyle='rgb('+[190-112*t,219-66*t,201-69*t].map(Math.round).join(',')+')';
  }else ctx.fillStyle=states[r.status][1];
  ctx.fillRect(a,b,dim,dim);
  if(r.partial&&scale>20){
   ctx.beginPath();ctx.strokeStyle=r.status==='core'?'#74889988':'#fff9';ctx.lineWidth=.95;
   for(let i=0;i<dim;i+=6){ctx.moveTo(a+i,b);ctx.lineTo(a,b+i);ctx.moveTo(a+dim,b+i);ctx.lineTo(a+i,b+dim)}
   ctx.stroke()
  }
 }
 ctx.fillStyle='#82b7d8';
 for(const poly of meta.rivers){ctx.beginPath();for(const [e,n]of poly)ctx.lineTo(...project(e,n));ctx.closePath();ctx.fill()}
 if(scale>62){
  ctx.font='500 10px ui-monospace,monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#0f3839';
  for(const r of meta.cells){const [a,b]=pos(r.x+.5,r.y+.5);if(a>0&&a<width&&b>0&&b<height)ctx.fillText(r.id,a,b)}
 }
 const list=meta.landmarks.map(r=>({r,p:project(r.x,r.y)}));
 marks=[];links=[];
 const low=scale<32,mid=scale<61;
 const labels=low?['st_pauls','tower_bridge','london_eye','royal_albert_hall']:mid?['st_pauls','tower_bridge','london_eye','the_shard','westminster_abbey','gherkin']:[];
 const placed=[];
 function point(p,radius,color,stroke){ctx.beginPath();ctx.arc(...p,radius,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke()}
 function tag(r,p,tx,ty,sign){
  const label=r.name;ctx.font='550 12px -apple-system,sans-serif';const w=Math.ceil(ctx.measureText(label).width)+18;
  let x=tx-(sign<0?w:0),y=ty-12;
  if(x<6||x+w>width-6||y<5||y+25>height-10||placed.some(t=>x<t[0]+t[2]+3&&x+w>t[0]-3&&y<t[1]+28&&y+28>t[1]))return false;
  placed.push([x,y,w]);links.push([x,y,w,r]);ctx.strokeStyle='#4e5657';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(tx,ty);ctx.stroke();
  ctx.fillStyle=focusId===r.id?'#152f34':'#ffffffef';ctx.beginPath();ctx.roundRect(x,y,w,24,5);ctx.fill();ctx.strokeStyle='#1a463239';ctx.stroke();ctx.fillStyle=focusId===r.id?'white':'#192f34';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(label,x+9,y+12);
  return true
 }
 const [qx,qy]=pos(10.5,4.4);
 for(const {r,p}of list){
  if(p[0]<-10||p[0]>width+10||p[1]<-10||p[1]>height+10)continue;
  const hot=focusId===r.id;const rank=labels.indexOf(r.id);
  if(r.core&&!hot&&rank<0){
   if(low&&!['buckingham_palace','hammersmith_bridge','kensington_palace','paddington_station','white_city_station','battersea_power_station','chelsea_bridge'].includes(r.id))continue;
   if(marks.some(m=>Math.hypot(m.p[0]-p[0],m.p[1]-p[1])<(low?9:mid?12:8)))continue
  }
  if(rank!==-1){
   const [dx,dy]=[[0,-68],[52,21],[-39,65],[45,66],[-44,104],[74,-31]][rank];
   if(r.core)tag(r,p,p[0]-12,p[1]-48,-1);else tag(r,p,qx+dx,qy+dy,dx<0?-1:1);
  }else if((!mid&&(!r.core||scale>152))||hot){
   const dir=p[0]>qx?1:-1;
   for(const off of [0,-30,30,-58,58])if(tag(r,p,p[0]+dir*(17+Math.abs(off)*.5),p[1]+off,dir))break;
  }
  marks.push({r,p})
 }
 for(const {r,p}of marks){
  if(links.some(([x,y,w])=>p[0]>x-5&&p[0]<x+w+5&&p[1]>y-5&&p[1]<y+29))continue;
  point(p,scale<11?2.6:low?3.6:r.core?4:5.6,'#c64b20','#fff');
 }
 const hovered=records.get(focusId);
 if(hovered?.name)point(project(hovered.x,hovered.y),8,'#ff7842','#18312d');
 else if(hovered){ctx.lineWidth=2.4;ctx.strokeStyle='#114c43';ctx.strokeRect(...pos(hovered.x,hovered.y+1),dim,dim)}
 const units=scale>95?.5:scale>42?1:scale>17?2:scale>7?5:10;
 $('scale').style.width=units*scale+'px';$('scale').textContent=units<1?'500 m':units+' km';
 ctx.fillStyle='#425c57';ctx.textAlign='center';ctx.font='600 12px -apple-system,sans-serif';ctx.fillText('N',width-39,height-103);ctx.beginPath();ctx.moveTo(width-39,height-91);ctx.lineTo(width-45,height-68);ctx.lineTo(width-39,height-73);ctx.lineTo(width-33,height-68);ctx.fill()
}
function fit(){
 const [l,r,b,t]=bbox;scale=fitScale=Math.min((width-32)/(r-l),(height-(width<730?100:85))/(t-b));x0=(l+r)/2;y0=(t+b)/2;
 if(width>720)x0-=Math.min(42/scale,(width-(r-l)*scale)/2/scale);
 focusId='';redraw()
}
function resize(reset=false){
 if(view!=='map')return;
 const b=C.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);width=b.width;height=b.height;
 C.width=Math.round(width*d);C.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0);
 if(reset||scale===fitScale)fit();else redraw()
}
function zoom(f,x=width/2,y=height/2){const before=scale;scale=Math.min(280,Math.max(fitScale*.8,scale*f));x0+=(x-width/2)*(1/before-1/scale);y0-=(y-height/2)*(1/before-1/scale);$('hover').hidden=true;redraw()}
function pick(x,y){
 for(const [a,b,w,r]of links)if(x>=a&&x<=a+w&&y>=b&&y<=b+24)return r;
 let near=null,best=scale<18?5:10;
 for(const {r,p}of marks){const d=Math.hypot(p[0]-x,p[1]-y);if(d<best){best=d;near=r}}
 return near||records.get('b_'+Math.floor(x0+(x-width/2)/scale)+'_'+Math.floor(y0-(y-height/2)/scale))
}
const pointer=new Map();let moved=false,start=[];
function xy(e){const r=C.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function pinch(){const [a,b]=[...pointer.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
C.onpointerdown=e=>{C.setPointerCapture(e.pointerId);start=xy(e);pointer.set(e.pointerId,start);moved=pointer.size>1;$('hover').hidden=true};
C.onpointermove=e=>{
 const [x,y]=xy(e);
 if(pointer.has(e.pointerId)){
  const old=pointer.get(e.pointerId),distance=pointer.size===2?pinch():0;pointer.set(e.pointerId,[x,y]);
  moved||=Math.hypot(x-start[0],y-start[1])>4;
  if(distance>0){const [a,b]=[...pointer.values()];zoom(pinch()/distance,(a[0]+b[0])/2,(a[1]+b[1])/2)}
  else if(moved){x0-=(x-old[0])/scale;y0+=(y-old[1])/scale;redraw()}
  return
 }
 const r=pick(x,y);C.style.cursor=r?'pointer':'grab';
 if((r?.id||'')!==focusId){focusId=r?.id||'';redraw()}
 const h=$('hover');h.hidden=!r||e.pointerType==='touch';
 if(!h.hidden){h.innerHTML='<b>'+html(itemName(r))+'</b><br>'+states[kind(r)][0]+(r.groups?' · '+fmt(r.groups)+' buildings':'');h.style.left=Math.max(3,Math.min(width-h.offsetWidth-5,x+14))+'px';h.style.top=Math.max(4,Math.min(height-h.offsetHeight-5,y+16))+'px'}
};
C.onpointerleave=()=>{$('hover').hidden=true;focusId='';redraw()};
C.onpointerup=e=>{pointer.delete(e.pointerId);if(!moved&&!pointer.size){const r=pick(...xy(e));if(r)openRecord(r)}};
C.onpointercancel=e=>pointer.delete(e.pointerId);
C.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-Math.max(-160,Math.min(160,e.deltaY))*.004),...xy(e))},{passive:false});
$('plus').onclick=()=>zoom(1.65);$('minus').onclick=()=>zoom(1/1.65);$('fit').onclick=fit;
function showPins(){setView('map');x0=6.4;y0=4;scale=Math.min(122,width/14,height/9);redraw()}
$('focus').onclick=showPins;
function keyToggle(expanded){$('keyBody').hidden=!expanded;$('keyToggle').setAttribute('aria-expanded',String(expanded));$('keyToggle').querySelector('span').textContent=expanded?'−':'+'}
$('keyToggle').onclick=()=>keyToggle($('keyBody').hidden);
function setView(v){
 if(view==='scene'&&v!=='scene'){token++;$('frame').replaceChildren()}
 state(v==='map'?'Map':v==='log'?'Changes':'Loading');view=v;for(const name of ['map','log','scene'])$(name).hidden=v!==name;
 $('home').setAttribute('aria-pressed',String(v!=='log'));$('updates').setAttribute('aria-pressed',String(v==='log'));
 $('hover').hidden=true;$('details').hidden=v!=='scene';$('browse').hidden=v==='scene';
 if(view==='map'){focusId='';resize()}
}
function renderList(){
 const norm=x=>x.toLowerCase().replace(/['’]/g,'').replace(/\s+/g,' ').trim();
 const q=norm($('query').value),list=$('items');list.replaceChildren();
 search=q?[...meta.landmarks,...meta.cells].filter(r=>norm([r.id,r.name||'',r.aliases||'',r.tile||''].join(' ')).includes(q)).sort((a,b)=>Number(b.id===q)-Number(a.id===q)):meta.landmarks;
 $('list-title').textContent=q?fmt(search.length)+' results':'Landmarks';
 $('focus').hidden=!!q;$('summary').hidden=$('pilot').hidden=!!q;
 for(const r of search.slice(0,q?120:meta.landmarks.length)){
  const b=document.createElement('button');b.className='item'+(r.name?'':' cell');b.dataset.id=r.id;if(r.core||r.status==='core')b.classList.add('existing');
  b.innerHTML='<i></i><span>'+html(itemName(r))+'</span><em>'+html(r.tile||(r.status==='core'?'CANOPY team':states[r.status][0]))+'</em>';
  b.onpointerenter=()=>{focusId=r.id;redraw()};b.onpointerleave=()=>{focusId='';redraw()};b.onclick=()=>openRecord(r);list.append(b)
 }
 if(!search.length)list.innerHTML='<p class="empty">No match. Try a name or a grid reference such as b_8_3.</p>';
 if(q&&search.length>120)list.insertAdjacentHTML('beforeend','<p class="empty">Showing 120 matches. Add more digits to narrow the list.</p>');
 $('browse').scrollTop=0
}
$('query').oninput=()=>{if(view!=='map')setView('map');renderList()};
$('query').onkeydown=e=>{if(e.key==='Enter'&&search[0])openRecord(search[0])};
$('pilot').onclick=()=>openRecord(records.get('b_8_3'));
function returnMap(){$('query').value='';setView('map');renderList()}
$('home').onclick=$('back').onclick=returnMap;
$('credits').onclick=()=>$('about').showModal();$('done').onclick=()=>$('about').close();
document.addEventListener('keydown',e=>{
 if($('about').open)return;
 if(e.key==='Escape')returnMap();
 if(e.key==='/'&&document.activeElement!==$('query')){e.preventDefault();$('query').focus()}
 if(e.target===C){const a=e.key;if(a==='+'||a==='=')zoom(1.5);if(a==='-')zoom(.67);if(a.startsWith('Arrow')){e.preventDefault();x0+=((a==='ArrowRight')-(a==='ArrowLeft'))*60/scale;y0+=((a==='ArrowUp')-(a==='ArrowDown'))*60/scale;redraw()}}
});


function openRecord(r){
 if(!r)return;
 $('query').blur();
 active=r;setView('scene');const current=++token,d=$('details');
 const entries=r.name?[['Grid cell',r.tile],['East',fmt(r.x)+' m'],['North',fmt(r.y)+' m']]:
 [['Grid area',r.partial?(r.share*100).toFixed(1)+'% · partial':'1 km²'],['East range',(r.x-4)+' to '+(r.x-3)+' km'],['North range',(r.y-4)+' to '+(r.y-3)+' km'],['Building groups',fmt(r.groups)],['Profiles',fmt(r.profiles)],['LiDAR heights',fmt(r.measured??0)],['Estimated heights',fmt(r.estimated??0)]];
 if(r.core||r.status==='core'){
  if(!r.name)entries.splice(-2,2,['Footprint recovery',fmt(r.footprints)]);
  entries.push(['Source','CANOPY team'],['Retrieved',meta.district.fetched])
 }else if(!r.name)entries.push(['Source',r.source]);
 d.innerHTML='<small>'+html(states[kind(r)][0].toUpperCase())+'</small><h2>'+html(itemName(r))+'</h2><p>'+html(r.change)+'</p><time>'+utc(r.updated)+'</time><dl>'+entries.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+html(v)+'</dd></div>').join('')+'</dl>'+
 '<p>'+html(r.note||(r.groups?'Roof and facade detail is inferred.':'This layer shows ground only.'))+'</p>';
 if(r.name&&!r.core)d.insertAdjacentHTML('beforeend','<p>Landmarks are displayed separately from the cell.</p>');
 if(r.core||r.status==='core')d.insertAdjacentHTML('beforeend','<p>Made by Yueyan’s CANOPY team. Public geometry demo · '+html(meta.district.commit.slice(0,8))+' · '+html(meta.district.fetched)+' UTC.</p>');
 const nearby=r.name?[records.get(r.tile)]:meta.landmarks.filter(l=>l.tile===r.id||(r.id==='b_8_3'&&l.id==='buckingham_palace'));
 for(const n of nearby.filter(Boolean)){
  const link=document.createElement('button');link.textContent=(n.name?'Open landmark · ':'Open cell · ')+itemName(n);link.onclick=()=>openRecord(n);d.append(link,document.createElement('br'))
 }
 d.insertAdjacentHTML('beforeend','<details><summary>Scene SHA256</summary><code>'+html(r.sha)+'</code></details>');
 d.scrollTop=0;$('modelLabel').textContent=itemName(r);
 const progress=$('progress');progress.textContent='Loading geometry…';progress.hidden=false;
 const frame=document.createElement('iframe');frame.title=itemName(r)+' · 3D viewer';
 const error=()=>{if(current===token){state('Load error');progress.hidden=false;progress.textContent='The scene could not be loaded. Return to the map and try again.'}};
 if(!/^(?:scenes|landmarks)\/[a-z0-9_-]+\/scene\.js$/.test(r.file))return error();
 const url=path=>html(new URL(path,document.baseURI).href);
 const script=name=>'<script src="'+url('viewer/'+name+'.js')+'"></script>';
 frame.srcdoc='<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="'+url(r.file.slice(0,-8))+'"><link rel="icon" href="data:,">'+
 (inspect?'<script>parent.track(window)</script>':'')+'<style>body{margin:0;overflow:hidden;height:100vh;background:radial-gradient(ellipse at 55% 30%,#f7f7ef,#d6dedb);font:12px system-ui;color:#173734}canvas{position:fixed;inset:0;display:block;touch-action:none}#reset,#legend{position:fixed;z-index:2;bottom:14px;border:1px solid #193c3030;border-radius:7px;background:#fffffff2;padding:9px 12px;font:inherit;color:inherit}#reset{right:14px;cursor:pointer}#legend{left:14px;max-width:calc(100% - 154px)}#stats{opacity:.8;margin-left:12px}@media(max-width:590px){#stats{display:none}#legend{font-size:11px}}</style></head><body>'+
 '<div hidden><h1 id="title"></h1><div id="detail"></div><span id="credit"></span><button id="compare"></button><label id="extras"><input type="checkbox"></label><select><option value="">All features</option></select><label id="solo"><input type="checkbox" checked></label><button id="edit"></button><button id="upload"></button><input type="file"><button id="download"></button><label id="fitted"><input type="checkbox"></label><dialog><strong id="scope"></strong><textarea></textarea><span id="problem"></span><button id="cancel"></button><button id="apply"></button></dialog><div id="notice"></div></div>'+
 '<button id="reset">Reset view</button><div id="legend">Drag to orbit · Scroll or pinch to zoom<span id="stats"></span></div>'+
 (r.kind==='buildings'?script('finishes'):'')+script('app')+'</body></html>';
 $('frame').replaceChildren(frame);
 const start=performance.now();
 function check(){
  if(current!==token)return;
  const state=frame.contentDocument?.body?.dataset.state;
  if(state==='ready'){progress.hidden=true;window.state(itemName(r)+' · 3D')}
  else if(state==='error'||performance.now()-start>60000)error();
  else setTimeout(check,110)
 }
 check()
}
$('updates').onclick=async()=>{
 setView('log');const events=$('events');if(events.childElementCount)return;
 try{
  const res=await fetch('changelog.json',{cache:'no-cache'});if(!res.ok)throw Error();
  for(const e of (await res.json()).reverse()){
   const a=document.createElement('article');
   a.innerHTML='<time>'+utc(e.utc)+'</time><h3>'+html(e.release)+' · '+html(e.tag)+'</h3><p>Existing district · CANOPY team<br><code>'+html(e.district.commit)+'</code> · '+html(e.district.fetched)+' UTC</p><p>'+html(e.summary)+'</p><details><summary>'+fmt(e.ids.length)+' items updated</summary></details><details><summary>Packages and SHA256</summary><pre>'+e.packages.map(p=>html(p.package)+'\n'+html(p.sha256)).join('\n\n')+'</pre></details>';
   const holder=a.querySelector('details');holder.ontoggle=()=>{if(!holder.open||holder.childElementCount>1)return;
    for(const id of e.ids){const r=records.get(id),b=document.createElement('button');b.textContent=r?itemName(r):id;b.className='link';b.disabled=!r;b.onclick=()=>openRecord(r);holder.append(b)}
   };events.append(a)
  }
 }catch{events.textContent='Update history unavailable.'}
};
(async()=>{
 const res=await fetch('status.json',{cache:'no-cache'});if(!res.ok)throw Error('Cannot load the coverage index.');
 meta=await res.json();records=new Map([...meta.cells,...meta.landmarks].map(r=>[r.id,r]));
 const xs=meta.cells.map(c=>c.x),ys=meta.cells.map(c=>c.y);
 bbox=[Math.min(...xs),Math.max(...xs)+1,Math.min(...ys),Math.max(...ys)+1];
 const counts={};for(const r of records.values())counts[kind(r)]=(counts[kind(r)]||0)+1;
 const groups=meta.cells.reduce((a,b)=>a+(b.groups||0),0);
 $('summary').innerHTML=[[fmt(meta.cells.length),'Cells'],[(groups/1e6).toFixed(2)+'m','Groups'],[meta.landmarks.length,'Landmarks']].map(([v,k])=>'<div><b>'+v+'</b><span>'+k+'</span></div>').join('');
 $('keyBody').innerHTML='<ul>'+Object.entries(states).map(([k,[name,col]])=>'<li><i style="background:'+col+(k==='landmark'?';border-radius:50%':'')+'"></i>'+name+'<em>'+fmt(counts[k]||0)+'</em></li>').join('')+'</ul>';
 $('previewLabel').textContent=meta.previewLabel||'Team preview';
 $('sourceInfo').textContent='The public canopy-geometry-demo snapshot was retrieved '+meta.district.fetched+' UTC at commit '+meta.district.commit+'. It may differ from the latest demo.';
 $('keyBody').insertAdjacentHTML('beforeend','<p class="byline">Blue cells by Yueyan’s CANOPY team<br>Demo '+html(meta.district.commit.slice(0,8))+' · '+html(meta.district.fetched)+'</p>');
 document.querySelector('#clock time').textContent=utc(meta.updated);
 keyToggle(innerWidth>720);renderList();resize(true);new ResizeObserver(()=>resize()).observe(C);
 document.body.dataset.state='ready';state('Map');
})().catch(e=>{$('items').textContent='Could not open this map.';console.error(e)});

