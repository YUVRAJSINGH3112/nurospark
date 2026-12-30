"use client";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { AdditiveBlending, Group, ShaderMaterial, MathUtils, Mesh, PerspectiveCamera, Vector3 } from "three";
import { geometry, path } from "./network";
import * as shader from "./shaders";

export type View = {
  progress:number; journey:number; mouseX:number; mouseY:number;
  spin:number; tilt:number; paused:boolean; visible:boolean;
};
type Props={view:MutableRefObject<View>; ready:()=>void; fail:()=>void};
const smooth=MathUtils.smoothstep, mix=MathUtils.lerp;
const stops=[.726,.266,.719,.275,.275,.275,.718];
const scales=[1,1.08,.94,1,1,1,1.04];
function track(at:number,values:number[]){
  const i=Math.min(5,Math.floor(at));
  return mix(values[i],values[i+1],smooth(at-i,0,1));
}
const focus=new Vector3(), look=new Vector3();
function Mind({view,ready,lite}:Omit<Props,"fail">&{lite:boolean}){
  const {nodes}=useGLTF(lite?"/mind-lite.glb":"/mind.glb",false);
  const brainGeometry=(nodes.Cortex as Mesh).geometry;
  const mind=useRef<Group>(null!), root=useRef<Group>(null!), route=useRef<Group>(null!);
  const geo=useMemo(()=>geometry(lite),[lite]);
  const params=useMemo(()=>({
    time:{value:0}, opacity:{value:1}, light:{value:1}, cool:{value:0}, power:{value:1},
    px:{value:1}, breakup:{value:0}, journey:{value:0}, dust:{value:1}
  }),[]);
  // R3F copies individual uniform wrappers. Share their original references
  // across all passes so a scroll update reaches the surface, lines and points.
  useLayoutEffect(()=>{
    root.current.traverse(object=>{
      if("material" in object && object.material instanceof ShaderMaterial)object.material.uniforms=params;
    });
  },[params]);
  const markers=useRef<Group>(null!);
  const camera=useThree(s=>s.camera) as PerspectiveCamera;
  const gl=useThree(s=>s.gl);
  const perf=useRef({frames:0,elapsed:0,ready:false});
  const setDpr=useThree(s=>s.setDpr);
  useEffect(()=>()=>{Object.values(geo).forEach(g=>g.dispose())},[geo]);
  useFrame(({size},delta)=>{
    const state=view.current;
    const dt=Math.min(delta,.06), meter=perf.current;
    if(!meter.ready){
      meter.ready=true;
      requestAnimationFrame(ready);
    }
    // Lower the fill budget once on slower devices. A CSS fallback is kept
    // visible until the model and first frame are ready.
    if(meter.frames<95 && ++meter.frames>15) {
      meter.elapsed+=delta;
      if(meter.frames===95 && meter.elapsed>2.2 && gl.getPixelRatio()>.95)setDpr(.92);
    }
    if(!state.paused) params.time.value+=dt;
    const t=params.time.value,p=state.progress,j=state.journey;
    const collapse=smooth(p,.04,1)*(1-smooth(p,1,1.98));
    const travel=smooth(p,2.28,3);
    const dissolve=smooth(p,3.1,3.85), end=smooth(p,5.05,6);
    const scale=track(p,scales);
    const wide=Math.min(size.width*.447, size.height*.719, 800);
    const anchor=(size.width/2+(track(p,stops)-.5)*Math.min(size.width,1628));
    const depth=4-.7*Math.sin(Math.min(1,p)*Math.PI)-.26*travel-.32*j*travel;
    const span=1.84*size.height/(wide*scale);
    const dy=Math.sin(t*.75)*.016;
    params.px.value=gl.getPixelRatio()*size.height*depth/span;
    camera.fov=MathUtils.radToDeg(2*Math.atan(span/(2*depth)));
    path.getPointAt(.16+j*.68,focus);
    path.getPointAt(.163+j*.68,look);
    camera.position.set(focus.x*travel*.82,focus.y*travel,depth+focus.z*travel);
    camera.rotation.set(.04*(look.y-focus.y)*travel,.045*Math.sin(j*9)*travel,-.079*Math.sin(p*2)*collapse+.038*Math.cos(j*9)*travel);
    camera.setViewOffset(size.width,size.height,size.width*.5-anchor,-size.height*.017,size.width,size.height);
    root.current.position.y=dy;
    const x=state.paused?0:state.mouseX,y=state.paused?0:state.mouseY;
    mind.current.rotation.set(.123+y*.11+state.tilt, -.43+.082*Math.sin(t*.36)+x*.14+state.spin+p*.033+collapse*.53+travel*1.2+end*.45, -.055+.018*Math.sin(t*.39)+collapse*.4);
    params.breakup.value=collapse;
    params.journey.value=j;
    params.cool.value=smooth(p,.8,2);
    params.light.value=1-.57*collapse+.18*end;
    params.opacity.value=(1-.86*collapse)*(1-travel+end);
    params.dust.value=(1-dissolve+end);
    params.power.value=(1-.17*collapse)*(1-travel+end)*(1+.4*smooth(p,1,2));
    mind.current.visible=params.opacity.value>.004;
    mind.current.scale.setScalar(1+.13*collapse+.14*Math.sin(Math.PI*Math.min(1,p))+.29*(travel-end));
    route.current.visible=travel>.005 && dissolve<.999;
    const alpha=travel*(1-dissolve);
    route.current.scale.setScalar(.2+.8*alpha);
    route.current.children.forEach(child=>{if(child instanceof Mesh)child.material.opacity=alpha*Number(child.userData.alpha)});
    markers.current.children.forEach((item,i)=>{
      const s=1-smooth(Math.abs(j*5-i),0,1);
      item.scale.setScalar(.045+s*.058);
    });
  });
  return <>
    <group ref={root}>
      <group ref={mind}>
        <mesh geometry={brainGeometry} renderOrder={-1}>
          <meshBasicMaterial colorWrite={false}/>
        </mesh>
        <mesh geometry={brainGeometry} renderOrder={1}>
          <shaderMaterial transparent depthWrite={false} uniforms={params} vertexShader={shader.surfaceVertex} fragmentShader={shader.surfaceFragment}/>
        </mesh>
        <lineSegments geometry={geo.wires} renderOrder={2} frustumCulled={false}>
          <shaderMaterial transparent depthWrite={false} depthTest={false} uniforms={params} vertexShader={shader.networkVertex} fragmentShader={shader.wireFragment}/>
        </lineSegments>
        <points geometry={geo.nodes} renderOrder={3} frustumCulled={false}>
          <shaderMaterial transparent depthWrite={false} depthTest={false} uniforms={params} vertexShader={shader.networkVertex} fragmentShader={shader.nodeFragment}/>
        </points>
      </group>
      <points geometry={geo.dust} frustumCulled={false} renderOrder={4}>
        <shaderMaterial transparent depthWrite={false} uniforms={params} vertexShader={shader.dustVertex} fragmentShader={shader.dustFragment}/>
      </points>
    </group>
    <group ref={route}>
      {[.008,.023,.047,.09].map((r,i)=>
        <mesh key={r} userData={{alpha:[1,.32,.13,.065][i]}}>
          <tubeGeometry args={[path,260,r,8,false]}/><meshBasicMaterial transparent depthWrite={false} color={i?"#9165ff":"#fcfaff"} blending={i?undefined:AdditiveBlending}/>
        </mesh>)}
      <group ref={markers}>
        {Array.from({length:6},(_,i)=><group key={i} position={path.getPointAt(.16+i*.136)}>
          <mesh><sphereGeometry args={[1,24,20]}/><meshBasicMaterial color="#ffffff"/></mesh>
          {[1.22,1.55,2.1,2.7].map((r,n)=><mesh key={r}><sphereGeometry args={[r,22,20]}/><meshBasicMaterial color={n===0?"#ffffff":"#986eff"} transparent opacity={.48/(n+1)} depthWrite={false}/></mesh>)}
        </group>)}
      </group>
    </group>
  </>
}
export default function Scene({view,ready,fail}:Props){
  const [lite]=useState(()=>window.innerWidth<1080||navigator.hardwareConcurrency<=4);
  const [live,setLive]=useState(true);
  useEffect(()=>{
    const check=()=>setLive(!document.hidden && view.current.visible && !view.current.paused);
    check();
    window.addEventListener("scroll",check,{passive:true});
    document.addEventListener("visibilitychange",check);
    window.addEventListener("scenechange",check);
    return ()=>{window.removeEventListener("scroll",check);document.removeEventListener("visibilitychange",check);window.removeEventListener("scenechange",check)};
  },[view]);
  return <Canvas frameloop={live?"always":"demand"} flat dpr={[1,lite?1.15:1.65]} camera={{fov:34,near:.1,far:16,position:[0,0,4]}}
    gl={{alpha:true,antialias:true,powerPreference:"high-performance"}}
    onCreated={({gl})=>{gl.domElement.addEventListener("webglcontextlost",fail,{once:true})}}>
    <Suspense fallback={null}><Mind view={view} ready={ready} lite={lite}/></Suspense>
  </Canvas>
}