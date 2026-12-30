// Build the lightweight anatomical surface from the CC0 reference GLB.
// Usage: node scripts/brain.mjs path/to/brain-atlas.glb
import fs from "node:fs";
import {MeshoptSimplifier as S, MeshoptEncoder as E} from "meshoptimizer";
await Promise.all([S.ready, E.ready]);
const data = fs.readFileSync(process.argv[2]), end = 20+data.readUInt32LE(12);
const g = JSON.parse(data.toString('utf8',20,end));
function attrib(a){
  const acc=g.accessors[a], v=g.bufferViews[acc.bufferView], start=end+8+v.byteOffset;
  const T=({5126:Float32Array,5123:Uint16Array,5125:Uint32Array})[acc.componentType];
  return new T(data.buffer,data.byteOffset+start,v.byteLength/T.BYTES_PER_ELEMENT);
}
function blur(p, links, loops, fraction){
  let q=p.slice();
  for(let l=0;l<loops;l++){
    for(let i=0;i<links.length;i++)for(let k=0;k<3;k++){
      let v=0;
      for(const j of links[i]) v+=p[j*3+k];
      q[i*3+k]=(1-fraction)*p[i*3+k]+fraction*v/links[i].length;
    }
    [p,q]=[q,p];
  }
  return p;
}
for(const lite of [false,true]) {
  const positions=[],faces=[],shades=[];
  for (let [part,limit] of [[10,95000],[4,12500],[5,4500]]){
    const m=g.meshes[part].primitives[0];
    const source=attrib(m.attributes.POSITION), ids=Uint32Array.from(attrib(m.indices));
    const [idx] = S.simplify(ids,source,3,3*Math.round(limit*(lite?.4:1)),.02,['Regularize']);
    const [remap,n]=E.reorderMesh(idx,true,true), points=new Float32Array(n*3);
    const links=Array.from({length:n},()=>[]);
    for(let k=0;k<idx.length;k++)links[idx[k]].push(idx[k%3===2?k-2:k+1]);
    for(let i=0;i<remap.length;i++) {
      const j=remap[i]; if(j>=n)continue;
      const [x,y,z]=source.subarray(i*3,i*3+3);
      const taper=part===5?Math.max(0,Math.min(1,(-y-5)/27)):0;
      const spread=1+.4*taper;
      points.set([(-z-9-22)*spread+22-5*taper,y-17-taper*taper*19,x*spread],j*3);
    }
    const p=blur(points,links,part===10?(lite?3:6):5,.36);
    const rounded=blur(p.slice(),links,lite?7:13,.47);
    const base=positions.length/3;
    const a=new Float32Array(n*3);
    for(let k=0;k<idx.length;k+=3){
      const [i,j,h]=[idx[k]*3,idx[k+1]*3,idx[k+2]*3];
      for(let d=0;d<3;d++){
        let u=(d+1)%3,v=(d+2)%3;
        let dot=(p[j+u]-p[i+u])*(p[h+v]-p[i+v])-(p[j+v]-p[i+v])*(p[h+u]-p[i+u]);
        a[i+d]+=dot;a[j+d]+=dot;a[h+d]+=dot;
      }
    }
    const norm=blur(a,links,lite?1:2,.4);
    for(let i=0;i<n;i++){
      const j=i*3;
      let diff=0;
      const len=Math.hypot(norm[j],norm[j+1],norm[j+2])||1;
      for(let d=0;d<3;d++){
        positions.push(Math.round(p[j+d]*24)/2400);
        diff+=(p[j+d]-rounded[j+d])*norm[j+d]/len;
        shades.push(Math.round(norm[j+d]/len*127));
      }
      shades.push(Math.round(127*Math.max(.03,Math.min(1,.51+diff*.23))));
    }
    for(const i of idx)faces.push(i+base);
  }
  const gltf={asset:{version:'2.0',copyright:g.asset.copyright},extensionsUsed:['EXT_meshopt_compression'],extensionsRequired:['EXT_meshopt_compression'],scenes:[{nodes:[0]}],scene:0,nodes:[{name:'Cortex',mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1,_SHADE:2},indices:3}]}],buffers:[{byteLength:0},{byteLength:0,extensions:{EXT_meshopt_compression:{fallback:true}}}],bufferViews:[],accessors:[]};
  const chunks=[];
  function pack(array,stride,mode) {
    const bytes=new Uint8Array(array.buffer);
    const count=bytes.length/stride;
    const chunk=E.encodeGltfBuffer(bytes,count,stride,mode,0);
    let [bin,raw]=gltf.buffers;
    const ext={buffer:0,byteOffset:bin.byteLength,byteLength:chunk.length,byteStride:stride,count,mode};
    const view={buffer:1,byteOffset:raw.byteLength,byteLength:bytes.length,extensions:{EXT_meshopt_compression:ext}};
    if(mode==='ATTRIBUTES')view.byteStride=stride;
    gltf.bufferViews.push(view);
    const pad=Buffer.alloc((4-chunk.length%4)%4);
    chunks.push(chunk,pad);
    bin.byteLength+=chunk.length+pad.length;raw.byteLength+=bytes.length;
    return gltf.bufferViews.length-1;
  }
  const count=positions.length/3;
  const pos=pack(new Float32Array(positions),12,'ATTRIBUTES'), normal=pack(new Int8Array(shades),4,'ATTRIBUTES'), tri=pack(new Uint16Array(faces),2,'TRIANGLES');
  if(count>=65536)throw Error('mesh too large');
  gltf.accessors=[
    {bufferView:pos,componentType:5126,count,type:'VEC3',min:[-.92,-.85,-.7],max:[.92,.85,.7]},
    {bufferView:normal,componentType:5120,count,type:'VEC3',normalized:true},
    {bufferView:normal,byteOffset:3,componentType:5120,count,type:'SCALAR',normalized:true},
    {bufferView:tri,componentType:5123,count:faces.length,type:'SCALAR'}
  ];
  let json=JSON.stringify(gltf); json=json.padEnd(4*Math.ceil(json.length/4));
  const words=(...v)=>Buffer.from(new Uint32Array(v).buffer);
  const length=28+json.length+gltf.buffers[0].byteLength;
  const b=Buffer.concat([words(0x46546c67,2,length,json.length,0x4e4f534a),Buffer.from(json),words(gltf.buffers[0].byteLength,0x004e4942),...chunks]);
  fs.writeFileSync('public/mind'+(lite?'-lite':'')+'.glb',b);
  console.log(count,faces.length/3,length);
}