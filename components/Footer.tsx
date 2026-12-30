import Link from "next/link";
import { Brand } from "./Brand";
import { ArrowUpRight } from "lucide-react";
const links=[
  [["Courses","/courses"],["Eligibility test","/nurospark-eligibility-test"],["About us","/about-us"],["Contact us","/contact-us"]],
  [["Counselling","/counsellors"],["Assessments","/assessment"],["Blogs","/blogs"],["E-books","/e-books"],["News","/news"]]
];
export function Footer(){
  return <footer className="ns-footer">
    <div className="ns-bound">
      <div className="foot-top">
        <div><Brand/><p>Psychology for a better life.</p></div>
        {links.map((col,i)=><div key={i} className="foot-links"><strong>{i?"Support & resources":"NuroSpark"}</strong>{col.map(([s,p])=><Link href={p} key={p}>{s}</Link>)}</div>)}
        <div className="foot-links"><strong>Get in touch</strong>
          <a href="mailto:wecare@nurospark.com">wecare@nurospark.com</a>
          <a href="tel:+919220391856">+91 92203 91856</a>
          <a href="https://wa.me/919220391856">WhatsApp <ArrowUpRight size={14}/></a>
          <a href="https://pages.razorpay.com/pl_PuTrb2BdrubPvv/view">Make a payment <ArrowUpRight size={14}/></a>
        </div>
      </div>
      <div className="foot-base"><span>© {new Date().getFullYear()} NuroSpark</span>
        {[["Privacy policy","privacy-and-policy"],["Refund policy","refund-policy"],["Terms & conditions","terms-and-conditions"],["Disclaimer","disclaimer"]].map(([text,url])=><a key={url} href={"https://www.nurospark.com/"+url}>{text}</a>)}
      </div>
    </div>
  </footer>
}