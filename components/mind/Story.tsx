"use client";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowRight, Pause, Play, Rotate3d } from "lucide-react";
import type { View } from "./Scene";
import { chapters, steps } from "./chapters";
const Scene=dynamic(()=>import("./Scene"),{ssr:false});

class SceneBoundary extends Component<{children:ReactNode; fail:()=>void},{error:boolean}>{
  state={error:false};
  static getDerivedStateFromError(){return {error:true}}
  componentDidCatch(){this.props.fail()}
  render(){return this.state.error?null:this.props.children}
}
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const pad=(n:number)=>String(n).padStart(2,"0");
export function Story(){
  const view=useRef<View>({progress:0,journey:0,mouseX:0,mouseY:0,spin:0,tilt:0,paused:false,visible:true});
  const [chapter,setChapter]=useState(0),[enabled,enable]=useState(false),[loaded,load]=useState(false),[failed,fail]=useState(false),[paused,pause]=useState(false);
  const [inStory,toggle]=useState(true);
  const ready=useCallback(()=>load(true),[]);
  const fallback=useCallback(()=>{fail(true);load(false)},[]);
  const surface=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const mq=matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
    const decide=()=>{
      if(!mq.matches){enable(false);load(false);return}
      const gl=document.createElement("canvas").getContext("webgl2");
      if(!gl){fallback();return}
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      enable(true);
    };
    decide();
    mq.addEventListener("change",decide);
    const stage=document.querySelector<HTMLElement>(".mind-story")!;
    const elements=chapters.map(([id])=>document.getElementById(id)!);
    const v=view.current;
    let anchors:number[]=[],height=innerHeight,journeyEnd=0;
    const scroll=()=>{
      const y=window.scrollY;
      let active=0, travel=0;
      for(let i=0;i<elements.length;i++){
        const start=i===3?journeyEnd:anchors[i];
        if(y>=anchors[i]-height*.46)active=i;
        if(y>=anchors[i])travel=i===6?6:i+clamp((y-start)/Math.max(1,anchors[i+1]-start));
      }
      v.progress=travel;
      v.journey=clamp((y-anchors[3])/Math.max(1,journeyEnd-anchors[3]));
      const wasVisible=v.visible;
      v.visible=travel<3.9||travel>5;
      if(wasVisible!==v.visible)window.dispatchEvent(new Event("scenechange"));
      if(surface.current) {
        surface.current.style.opacity=String((1-clamp((travel-3.1)*1.3)+clamp((travel-5)*1.3))*(1-clamp((y-anchors[6])/height)));
      }
      setChapter(active);
      toggle(y<anchors[6]+height*.13);
    };
    const measure=()=>{
      height=innerHeight;
      anchors=elements.map(el=>el.getBoundingClientRect().top+scrollY);
      journeyEnd=Math.max(anchors[3],anchors[4]-height);
      scroll();
    };
    const track=(e:PointerEvent)=>{v.mouseX=2*e.clientX/innerWidth-1;v.mouseY=2*e.clientY/innerHeight-1};
    const watcher=new ResizeObserver(measure);
    watcher.observe(stage);elements.forEach(el=>watcher.observe(el));measure();
    window.addEventListener("resize",measure);window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("pointermove",track);
    return ()=>{watcher.disconnect();window.removeEventListener("resize",measure);window.removeEventListener("scroll",scroll);window.removeEventListener("pointermove",track);mq.removeEventListener("change",decide)};
  },[fallback]);
  const show=loaded&&enabled&&!failed;
  const changePause=()=>{view.current.paused=!paused;pause(!paused);window.dispatchEvent(new Event("scenechange"))};
  const drag=useRef<{x:number;y:number}|null>(null);
  return <>
    <div className={"mind-stage"+(show?" online":"")} ref={surface} aria-hidden>
      {enabled&&!failed&&<SceneBoundary fail={fallback}><Scene view={view} ready={ready} fail={fallback}/></SceneBoundary>}
    </div>
    {show&&chapter===0&&!paused&&<div className="spin-zone" role="slider" tabIndex={0} aria-valuemin={0} aria-valuemax={360} aria-valuenow={0} aria-label="Rotate brain. Use the left and right arrow keys"
      onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"||e.key==="Home"||e.key==="End"){
        e.preventDefault();view.current.spin=e.key==="Home"?0:e.key==="End"?2*Math.PI:view.current.spin+(e.key==="ArrowLeft"?-.18:.18);
        e.currentTarget.setAttribute("aria-valuenow",String(Math.round((view.current.spin*180/Math.PI%360+360)%360)))
      }}}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY}}}
      onLostPointerCapture={()=>{drag.current=null}}
      onPointerMove={e=>{if(!drag.current)return;view.current.spin+=(e.clientX-drag.current.x)*.008;view.current.tilt=Math.min(.9,Math.max(-.9,view.current.tilt+(e.clientY-drag.current.y)*.004));drag.current={x:e.clientX,y:e.clientY};
        e.currentTarget.setAttribute("aria-valuenow",String(Math.round((view.current.spin*180/Math.PI%360+360)%360)))}}
      onDoubleClick={e=>{view.current.spin=0;view.current.tilt=0;e.currentTarget.setAttribute("aria-valuenow","0")}}/>}
    <div className={"story-ui"+(chapter===0?" first":"")+(inStory?"":" hidden-ui")}>
      <a className="explore-hint" href="#challenge"><span><ArrowDown size={18}/></span>Scroll to explore</a>
      <nav className="chapter-nav" aria-label="Story chapters">
        <strong>{pad(chapter+1)}</strong>
        <div>{chapters.map(([id,title],i)=><a href={"#"+id} aria-label={pad(i+1)+" "+title} key={id} aria-current={chapter===i?"step":undefined} title={title}><span/></a>)}</div>
        <span>07</span>
      </nav>
      {show&&<div className="spin-hint">{!paused&&<><Rotate3d size={19} strokeWidth={1.55}/>Drag to rotate</>}
        <button type="button" title={paused?"Resume motion":"Pause motion"} aria-label={paused?"Resume motion":"Pause motion"} onClick={changePause}>{paused?<Play size={15} fill="currentColor"/>:<Pause size={15} fill="currentColor"/>}</button>
      </div>}
    </div>
  </>
}

export function Journey(){
  const [step,change]=useState(0);
  const section=useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=section.current!;
    const scroll=()=>{const r=el.getBoundingClientRect();change(Math.round(clamp(-r.top/Math.max(1,r.height-innerHeight))*5))};
    scroll();
    window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);
    return ()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll)};
  },[]);
  function move(i:number){
    const r=section.current!.getBoundingClientRect();
    window.scrollTo({top:window.scrollY+r.top+(r.height-innerHeight)*i/5,behavior:"instant"});
  }
  return <section className="learning" id="journey" ref={section}>
    <div className="learning-pin ns-bound">
      <div className="story-copy right">
        <div className="kicker">04 &nbsp; / &nbsp; Your learning journey</div>
        <ol className="step-index" aria-label="Milestones">
          {steps.map(([label],i)=><li key={label}><button type="button" aria-current={i===step?"step":undefined} onClick={()=>move(i)} aria-label={label}>{pad(i+1)}</button></li>)}
        </ol>
        <div className="step-labels">
          {steps.map(([title,copy],i)=><div key={title} className={i===step?"visible-step":""}><h2>{title}</h2><p>{copy}</p></div>)}
        </div>
        <a href="#programs" className="text-link">Explore programs <ArrowRight size={17}/></a>
      </div>
    </div>
  </section>
}