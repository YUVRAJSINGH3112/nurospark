import Link from "next/link";

export function Brand(){
  return <Link href="/" className="brand" aria-label="NuroSpark home">
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22.7 10.1C21.5 1.8 9.6 3.6 10 12.2C3.9 13 2.4 18.4 4.7 22.1C-.6 28.7 5.1 35.1 9.6 34.7C9.8 44.4 21.2 45.2 22.7 37.1V10.1ZM10 12.2Q15.9 11.8 16 17.5M4.7 22.1C7 24.2 10 25 12.7 22M9.6 34.7Q9.6 29.4 14.2 29M16.5 36.5C15.8 32 18.2 27 22.7 26.4M22.7 18.6Q19.5 20.5 19.7 23.5"/>
      <path d="M27 14.8V9.1Q28.2 2.7 34 5M27 25v12c1 8.2 13.4 6.6 13-2q7-1.6 5.1-8.3M27 28.5Q34 28.5 34 34"/>
      <path fill="currentColor" strokeWidth=".9" d="M37.2 6.8c.9 7.3 2 10 10.1 11.4-7.6 1.1-9.4 3.5-10.1 11-1.4-7.3-2.6-9.6-10.3-11 7.2-1.4 9.3-3.9 10.3-11.4Z"/>
    </svg>
    <span>Nuro<span>Spark</span></span>
  </Link>
}