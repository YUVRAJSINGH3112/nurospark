"use client";
import { useEffect, useRef } from "react";
import { courses,categories } from "@/lib/courses";

export function Counts(){
  const holder=useRef<HTMLDListElement>(null);
  useEffect(()=>{
    if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
    let frame=0;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      const numbers=holder.current!.querySelectorAll("dd");
      const start=performance.now();
      const tick=(now:number)=>{
        const t=Math.min(1,(now-start)/900);
        numbers.forEach((el,i)=>el.textContent=String(Math.round([courses.length,categories.length][i]*(1-(1-t)**3))));
        if(t<1)frame=requestAnimationFrame(tick);
      };
      frame=requestAnimationFrame(tick);
    });observer.observe(holder.current!);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
  },[]);
  return <dl ref={holder} className="counts"><div><dt>Courses</dt><dd>{courses.length}</dd></div><div><dt>Program categories</dt><dd>{categories.length}</dd></div></dl>
}