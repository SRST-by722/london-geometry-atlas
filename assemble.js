// Off-main-thread geometry assembly. The original compiled sources are immutable.
import {THREE as T,commands,ground,streetscape,compileModel,buildings,massing,locations,materialKeys} from './viewer/engine.js';
const attributes=['position','uv','normal','color'];
function data(g,extra={}){
 const out={...extra};
 for(const k of attributes)if(g.attributes[k])out[k]=g.attributes[k].array;
 if(g.index)out.index=g.index.array;
 return out
}
const finishes={london_stock:0,red_brick:5,stucco:2,portland_stone:4,modern_clad:11,metal_clad:7,glazing:7,glass:7};
function cell(scene,job){
 const root=scene(commands),claims=new Map(job.hide),counter={},detail=[],ordinary=[],replaced=new Map();
 if(root.id!==job.id||root.children.length!==job.groups)throw Error('Cell identity mismatch');
 let profiles=0;
 for(const group of root.children){
  const id=claims.get(group.id);profiles+=group.children.length;
  if(id){
   if(!replaced.has(id))replaced.set(id,[]);
   counter[id]=(counter[id]||0)+1;
  }
  if(!id&&job.detail){detail.push(group);continue}
  const target=id?replaced.get(id):ordinary;
  const base=Math.min(...group.children.map(h=>h.params[1].base));
  for(const child of group.children){
   const [rings,opts]=child.params,style=(opts.finish||'').split(':')[1];
   target.push([opts.base-base,opts.top-base,finishes[style]??8,...rings.map(r=>r.flat())])
  }
 }
 if(profiles!==job.profiles||Object.values(counter).reduce((a,b)=>a+b,0)!==claims.size)throw Error('Cell visibility mismatch');
 const parts=[];
 if(detail.length){
  const mesh=buildings(()=>({...root,children:detail}));
  const keys=new Map([...materialKeys].map(([k,m])=>[m,k]));
  for(const m of mesh.children)parts.push(data(m.geometry,{type:'finish',style:keys.get(m.material)}))
 }
 if(ordinary.length||replaced.size){
  const models=massing(({mass})=>{
   if(ordinary.length)mass(null,...ordinary);
   for(const [id,r]of replaced)mass(id,...r);
  });
  if(ordinary.length)parts.push(data(models.ordinary.geometry,{type:'mass'}));
  for(const [id,mesh]of models.landmarks)parts.push(data(mesh.geometry,{type:'mass',replacement:id}))
 }
 return {offset:root.pose.slice(0,3),parts,counter,profiles}
}
// Retain every triangle. Large repeated primitives use GPU instances, the rest share one draw.
function landmark(scene,job){
 const model=compileModel(scene(commands)),raw=model.mesh;
 const src=raw.geometry.attributes.position.array,nrm=raw.geometry.attributes.normal.array;
 const table=new Map(),colors=new Map(),scratch=new T.Color();
 const offset=[job.x,job.y,-(locations[job.id]?.ground||0)];
 for(let i=0;i<model.parts.length;i++){
  const id=raw.getGeometryIdAt(i);
  if(!table.has(id))table.set(id,{...raw.getGeometryRangeAt(id),items:[]});
  table.get(id).items.push(model.parts[i]);
 }
 function rgb(key){
  if(!colors.has(key)){
   scratch.set(key);colors.set(key,[scratch.r,scratch.g,scratch.b]);
  }
  return colors.get(key)
 }
 let count=0;const parts=[],singles=[];
 for(const group of [...table.values()].sort((a,b)=>b.count*(b.items.length-1)-a.count*(a.items.length-1))){
  const {count:n,start,items}=group;
  if(n*(items.length-1)>3600&&parts.length<14){
   const matrix=new Float32Array(items.length*16),tints=new Float32Array(items.length*3);
   for(let j=0;j<items.length;j++){
    const m=items[j];matrix.set(m.matrix.elements,j*16);
    matrix[j*16+12]=m.matrix.elements[12]-job.x;matrix[j*16+13]=m.matrix.elements[13]-job.y;tints.set(rgb(m.color),j*3)
   }
   parts.push({type:'repeat',position:src.slice(start*3,(start+n)*3),normal:nrm.slice(start*3,(start+n)*3),matrix,tints})
  }else{singles.push(group);count+=items.length*n}
 }
 if(count){
  const position=new Float32Array(count*3),normal=new Int8Array(count*3),color=new Uint8Array(count*3);let w=0;
  for(const {start,count:n,items}of singles){
   for(const a of items){
    const m=a.matrix.elements,[red,green,blue]=rgb(a.color).map(x=>Math.round(x*255));
    for(let p=start*3;p<(start+n)*3;p+=3){
     const x=src[p],y=src[p+1],z=src[p+2],nx=nrm[p],ny=nrm[p+1],nz=nrm[p+2];
     position[w]=m[0]*x+m[4]*y+m[8]*z+(m[12]-job.x);
     position[w+1]=m[1]*x+m[5]*y+m[9]*z+(m[13]-job.y);
     position[w+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
     normal[w]=Math.round(127*(m[0]*nx+m[4]*ny+m[8]*nz));
     normal[w+1]=Math.round(127*(m[1]*nx+m[5]*ny+m[9]*nz));
     normal[w+2]=Math.round(127*(m[2]*nx+m[6]*ny+m[10]*nz));
     color[w]=red;color[w+1]=green;color[w+2]=blue;w+=3
    }
   }
  }
  parts.push({type:'single',position,normal,color})
 }
 const bounds=[...model.bounds.min.toArray(),...model.bounds.max.toArray()];
 bounds[2]+=offset[2];bounds[5]+=offset[2];
 raw.dispose();raw.material.dispose();
 return {parts,offset,bounds,instances:model.parts.length}
}
// Ground coordinates in both source collections are already global ENU.
// Only the tops of the original slabs are drawn, as in the public district viewer.
function surfaces(scene,job){
 const root=scene(commands),site=root.children[0];
 if(root.id!=='realm_'+job.x+'_'+job.y||site.id!=='site'||site.kind!=='box'||
    site.pose[0]!==job.x*1000-3500||site.pose[1]!==job.y*1000-3500||
    site.params[0]!==1000||site.params[1]!==1000||site.pose[2]+site.params[2]!==0)
   throw Error('Ground origin mismatch');
 const mesh=ground(()=>root),part=data(mesh.geometry,{type:'surface'});
 mesh.geometry.dispose();mesh.material.dispose();
 return {offset:[0,0,0],parts:[part]}
}
// Public compiler uses real EN positions and the source's tile centre once.
function streetObjects(scene){
 const model=streetscape(scene),parts=[];
 for(const m of model.children){
  const leaf=m.name==='Street leaf';
  parts.push(data(m.geometry,{type:leaf?'foliage':'prop',matrix:m.instanceMatrix.array,tints:m.instanceColor.array}));
  m.geometry.dispose();m.material.dispose();m.dispose()
 }
 return {offset:[0,0,0],parts,instances:model.userData.instances}
}
export function assemble(scene,j){return j.street?streetObjects(scene):j.surface?surfaces(scene,j):j.icon?landmark(scene,j):cell(scene,j)}
async function build(job){
 const url=new URL(job.file,import.meta.url);
 const expected=job.street?/^details\/-?\d+_-?\d+\.js$/:job.surface?/^realm\/-?\d+_-?\d+\.js$/:/^(scenes|landmarks)\/[a-z0-9_-]+\/scene\.js$/;
 if(url.origin!==location.origin||!expected.test(job.file))throw Error('Unexpected scene URL');
 const res=await fetch(url);if(!res.ok)throw Error('HTTP '+res.status);
 const buf=await res.arrayBuffer();
 if(!crypto.subtle)throw Error('Open via HTTPS or a local server to verify models');
 {
  const verify=await crypto.subtle.digest('SHA-256',buf);
  const hash=Array.from(new Uint8Array(verify),b=>b.toString(16).padStart(2,'0')).join('');
  if(hash!==job.sha)throw Error('Scene checksum mismatch')
 }
 const src=URL.createObjectURL(new Blob([buf],{type:'text/javascript'}));
 try{
  const t=performance.now(),scene=(await import(src)).default;
  return {...assemble(scene,job),bytes:buf.byteLength,ms:performance.now()-t};
 }finally{URL.revokeObjectURL(src)}
}
if(typeof self!=='undefined')self.onmessage=async e=>{
 const j=e.data;
 try{
  const result=await build(j),transfer=[];
  for(const part of result.parts)for(const a of Object.values(part))if(ArrayBuffer.isView(a))transfer.push(a.buffer);
  self.postMessage(result,transfer)
 }catch(err){self.postMessage({failure:String(err),stack:err.stack})}
};
