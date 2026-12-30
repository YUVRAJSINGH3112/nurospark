import { Vector3, BufferGeometry, BufferAttribute, CatmullRomCurve3 } from "three";

function buffer(p:number[],data:number[]){
  const g = new BufferGeometry();
  g.setAttribute("position",new BufferAttribute(new Float32Array(p),3));
  g.setAttribute("info",new BufferAttribute(new Float32Array(data),4));
  return g;
}
export const path = new CatmullRomCurve3(Array.from({length:12},(_,i)=>
  new Vector3(.31*Math.sin(i*2.8+.2),2.5-i*.67,.28*Math.cos(i*2.3))));
export function geometry(lite:boolean){
  let seed=721;
  const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const point=()=>new Vector3(rand()-.5,rand()-.5,rand()-.5);
  const lines:number[]=[],lineData:number[]=[],nodes:number[]=[],nodeData:number[]=[],dust:number[]=[],dustData:number[]=[];
  const centers:Vector3[]=[];
  // Axons between irregularly spaced foci, branching into fine dendrites.
  function neuron(p:Vector3,r:number,warm:number){
    nodes.push(...p.toArray()); nodeData.push(r,rand(),warm,1);
  }
  function branch(a:Vector3,b:Vector3,weight:number,spread:number,steps:number) {
    const k=rand(),w=rand(), offset=point().multiplyScalar(spread);
    let prev=a;
    for(let i=1;i<=steps;i++){
      const t=i/steps, cur=a.clone().lerp(b,t).addScaledVector(offset,Math.sin(Math.PI*t)).addScaledVector(point(),.017*Math.sin(Math.PI*t));
      lines.push(...prev.toArray(),...cur.toArray());
      lineData.push((i-1)/steps,k,w,weight,t,k,w,weight);
      prev=cur;
    }
  }
  for(let i=0;i<5000&&centers.length<(lite?72:115);i++){
    const v=point().normalize().multiply(new Vector3(.814,.536,.62)).add(new Vector3(0,.155,0));
    if(v.y<-.22&&Math.abs(v.x)>.48||centers.some(a=>a.distanceTo(v)<.152))continue;
    centers.push(v);
  }
  for(const center of centers){
    const strength=rand();
    neuron(center,.075+.132*strength,rand());
    const near=centers.filter(p=>p!==center).sort((a,b)=>a.distanceToSquared(center)-b.distanceToSquared(center));
    for(const p of near.slice(0,3)){
      if(centers.indexOf(p)<centers.indexOf(center)) continue;
      branch(center,p,.93,.136,15);
      if(!lite)branch(center,p,.37,.21,20);
    }
    for(let j=0;j<(lite?4:9);j++) {
      const dest=center.clone().addScaledVector(point(),.25);
      branch(center,dest,.18+rand()*.42,.12,7);
      neuron(dest,.009+rand()*.035,rand());
    }
  }
  for(let i=0;i<(lite?360:880);i++){
    const p=point().normalize().multiplyScalar(.93+rand()**2*1.25);
    dust.push(p.x*1.11,p.y*.84,p.z*.8);
    dustData.push(.006+Math.pow(rand(),4)*.047,rand(),rand()>.45?1:0,.36+rand()*.63);
  }
  return {wires:buffer(lines,lineData),nodes:buffer(nodes,nodeData),dust:buffer(dust,dustData)};
}