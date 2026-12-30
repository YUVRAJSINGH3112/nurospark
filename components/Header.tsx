"use client";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {ArrowUpRight,ChevronDown,Menu,X} from "lucide-react";
import {Brand} from "./Brand";

const menus=[
  {label:"Home",url:"/"},
  {label:"Courses",url:"/courses",items:[["All courses","/courses"],["Certification","/course/certification-courses"],["Short courses","/course/short-courses"],["Diplomas","/course/diploma-courses"],["Master’s","/course/masters-course"],["Eligibility test","/nurospark-eligibility-test"]]},
  {label:"About Us",url:"/about-us"},
  {label:"Counselling",url:"/counsellors"},
  {label:"Resources",url:"/resources",items:[["All resources","/resources"],["Mental health assessments","/assessment"],["Blogs","/blogs"],["E-books","/e-books"],["News","/news"]]},
];
export function Header(){
  const path=usePathname(), head=useRef<HTMLElement>(null);
  const [mobile,setMobile]=useState(false),[opened,setOpened]=useState("");
  const [down,scroll]=useState(false);
  function close(){setMobile(false);setOpened("")}
  useEffect(()=>{close()},[path]);
  useEffect(()=>{
    const onScroll=()=>scroll(window.scrollY>32);
    const outside=(e:Event)=>{if(!head.current?.contains(e.target as Node)) close()};
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    document.addEventListener("pointerdown",outside);
    document.addEventListener("focusin",outside);
    return ()=>{window.removeEventListener("scroll",onScroll);document.removeEventListener("pointerdown",outside);document.removeEventListener("focusin",outside)};
  },[]);
  return <header ref={head} className={"ns-header"+(down||mobile?" raised":"")} onKeyDown={e=>{if(e.key==="Escape"){head.current?.querySelector<HTMLButtonElement>(opened?".nav-main [aria-expanded=true]":".menu-toggle")?.focus();if(opened)setOpened("");else close()}}}>
    <div className="nav-wrap">
      <Brand/>
      <nav id="primary" aria-label="Main" data-lenis-prevent className={"nav-main"+(mobile?" expanded":"")} onClick={e=>{if((e.target as HTMLElement).closest("a"))close()}}>
        {menus.map(({url,label,items})=>{
          const active=url===path||items?.some(([,p])=>path.startsWith(p));
          return <div key={url} className={"nav-entry"+(active?" active":"")}>
            {items?<button type="button" aria-expanded={opened===label} aria-controls={"links-"+label} onClick={()=>setOpened(opened===label?"":label)}>{label} <ChevronDown size={14}/></button>:<Link href={url} aria-current={active?"page":undefined}>{label}</Link>}
            {items&&<div className="nav-select" id={"links-"+label} hidden={opened!==label}>{items.map(([name,p])=><Link key={p} href={p}>{name}<ArrowUpRight size={15}/></Link>)}</div>}
          </div>
        })}
        <Link className="nav-small-contact" href="/contact-us">Contact Us</Link>
      </nav>
      <div className="nav-actions">
        <Link href="/contact-us" className="nav-contact" onClick={close}>Contact Us <ArrowUpRight size={18}/></Link>
        <button type="button" className="menu-toggle" aria-controls="primary" aria-expanded={mobile} aria-label={mobile?"Close menu":"Open menu"} onClick={()=>{setMobile(!mobile);setOpened("")}}>{mobile?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}