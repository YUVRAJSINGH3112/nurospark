import type {Metadata} from "next";
import Script from "next/script";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata={
  title:{default:"NuroSpark — Psychology Courses & Counselling",template:"%s | NuroSpark"},
  description:"Explore practical psychology and counselling courses, meet NuroSpark counsellors, and discover mental health resources and assessments.",
};
export default function Layout({children}:{children: React.ReactNode}){
  return <html lang="en-IN"><body>
    <a href="#content" className="skip-link">Skip to content</a>
    <Header/>
    <div id="content" tabIndex={-1}>{children}</div>
    <Footer/>
    <Experience/>
    {process.env.NUROSPARK_ANALYTICS==="enabled"&&<Script id="official-analytics" strategy="afterInteractive">{`
      window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
      var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtm.js?id=GTM-KQ9924TM';document.head.appendChild(g);
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=true;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init','1748991906048489');fbq('track','PageView');
    `}</Script>}
  </body></html>
}