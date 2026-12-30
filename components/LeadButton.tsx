"use client";
import { useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { LeadForm, type LeadProps } from "./LeadForm";

export function LeadButton({kind, course, className, children}: LeadProps & {className?: string; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [shown,setShown] = useState(false);
  const title = kind === "demo" ? "Book a free demo" : kind === "contact" ? "Contact us" : course ? "Apply for this course" : "Talk to admissions";
  return <>
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => {setShown(true); ref.current?.showModal();}}>{children}</button>
    <dialog data-lenis-prevent aria-label={title} className="lead-dialog" ref={ref} onClose={()=>setShown(false)} onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}>
      {shown && <div className="lead-wrap">
        <button className="close-dialog" aria-label="Close dialog" onClick={()=>ref.current?.close()}><X size={20}/></button>
        <span className="kicker">NuroSpark</span>
        <h2>{title}</h2>
        <p>{course || (kind==="demo"?"Register your interest and our team will contact you to arrange your free class.":"Share your details so our team can get in touch.")}</p>
        <LeadForm kind={kind} course={course}/>
      </div>}
    </dialog>
  </>
}