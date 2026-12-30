"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
export type LeadProps={kind:"demo"|"enroll"|"contact"; course?:string};
export function LeadForm({kind,course}:LeadProps) {
  const [status,setStatus]=useState<"ready"|"sending"|"sent">("ready");
  const [error,setError]=useState("");
  const call=kind==="enroll"&&!course;
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(status==="sending")return;
    const values=Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");setError("");
    try{
      const response=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...values,kind,course})});
      const data=await response.json();
      if(!response.ok||!data.success) {setError(data.message||"We couldn’t confirm your request. Please contact our team.");setStatus("ready");return;}
      setStatus("sent");
    } catch { setError("Request not confirmed. Please check your connection or call +91 92203 91856.");setStatus("ready"); }
  }
  if(status==="sent")return <div className="form-success" role="status"><CheckCircle2/> Thank you. Your {kind==="contact"?"message":"request"} has been received by NuroSpark.</div>;
  return <form className="lead-form" onSubmit={submit}>
    <label>Full name<input name="fullname" autoComplete="name" required maxLength={100} placeholder="Your full name"/></label>
    {!call&&<label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label>}
    <label>{call?"WhatsApp number":"Phone number"} (+91)<input type="tel" name="phone" inputMode="tel" autoComplete="tel-national" pattern="([+]91 ?)?[0-9]{10}" title="Enter a 10-digit phone number" required placeholder="10-digit number"/></label>
    {call&&<>
      <label>City (optional)<input name="city" maxLength={100} autoComplete="address-level2" placeholder="Your city"/></label>
      <label>Current role<select name="message" required defaultValue=""><option value="" disabled>Choose your role</option>{["Student","Working Professional","Homemaker","Other"].map(s=><option key={s}>{s}</option>)}</select></label>
    </>}
    {kind==="contact"&&<label>Message<textarea name="message" required maxLength={2000} rows={4} placeholder="How can we help?"/></label>}
    <small>By submitting, you agree to be contacted by NuroSpark about your enquiry. <a href="https://www.nurospark.com/privacy-and-policy" target="_blank" rel="noopener noreferrer">Privacy policy</a></small>
    {error&&<span className="form-error" role="alert">{error}</span>}
    <button type="submit" className="ns-button filled" disabled={status==="sending"}>{status==="sending"?"Sending…":kind==="demo"?"Request free demo":kind==="contact"?"Send message":course?"Submit application":"Request a free call"}<ArrowUpRight size={19}/></button>
  </form>
}