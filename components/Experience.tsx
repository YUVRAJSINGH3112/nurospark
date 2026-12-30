"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Experience(){
  const path=usePathname();
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const mq=gsap.matchMedia();
    mq.add("(prefers-reduced-motion: no-preference)",()=>{
      const lenis=new Lenis({lerp:.106, anchors:true, prevent:node=>node.hasAttribute("data-lenis-prevent")});
      const tick=(seconds:number)=>lenis.raf(seconds*1000);
      gsap.ticker.add(tick);
      lenis.on("scroll",ScrollTrigger.update);
      const reveals=gsap.utils.toArray<HTMLElement>("[data-reveal]");
      for(const el of reveals)gsap.from(el,{y:32,opacity:0,duration:.95,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 94%",once:true}});
      for(const el of document.querySelectorAll<HTMLElement>("[data-parallax]"))gsap.fromTo(el,{yPercent:-5},{yPercent:5,ease:"none",scrollTrigger:{trigger:el.parentElement, start:"top bottom",end:"bottom top",scrub:true}});
      const onPointer=(event:PointerEvent)=>{
        if(event.pointerType!=="mouse")return;
        const target=(event.target as HTMLElement).closest?.<HTMLElement>(".ns-button,.nav-contact");
        if(!target||target.dataset.magnetic)return;
        target.dataset.magnetic="true";
        const r=target.getBoundingClientRect();
        const move=(e:PointerEvent)=>{target.style.translate=(e.clientX-r.left-r.width/2)*.067+"px "+(e.clientY-r.top-r.height/2)*.12+"px"};
        const leave=()=>{target.removeEventListener("pointermove",move);target.style.translate="";delete target.dataset.magnetic};
        target.addEventListener("pointermove",move);
        target.addEventListener("pointerleave",leave,{once:true});
      };
      document.addEventListener("pointerover",onPointer);
      return ()=>{document.removeEventListener("pointerover",onPointer);gsap.ticker.remove(tick);lenis.destroy()};
    });
    return ()=>mq.revert();
  },[path]);
  return null;
}