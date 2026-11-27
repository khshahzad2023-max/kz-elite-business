"use client";
import { usePathname } from "next/navigation";
import { useRef, useEffect, useState } from "react";

function festival(date: Date): string {
  const parts = (calendar: string) => {
    const p = new Intl.DateTimeFormat("en-US", {calendar,timeZone:"Asia/Muscat",month:"numeric",day:"numeric"}).formatToParts(date);
    return [p.find(v=>v.type==="month")?.value,p.find(v=>v.type==="day")?.value];
  };
  const [m,d]=parts("gregory").map(Number);
  if(m===11 && (d===20||d===21)) return "Happy Oman National Day";
  if(m===1 && d===1) return "Happy New Year";
  if(m===12 && d===25) return "Merry Christmas";
  if(m===8 && d===14) return "Happy Pakistan Independence Day";
  if(m===8 && d===15) return "Happy India Independence Day";
  const [hm,hd]=parts("islamic-umalqura").map(Number);
  if(hm===10 && hd<=3) return "Eid Mubarak";
  if(hm===12 && hd>=10 && hd<=12) return "Eid Mubarak";
  if(hm===9) return "Ramadan Kareem";
  const [cm,cd]=parts("chinese").map(Number);
  if(cm===1 && cd===1) return "Happy Lunar New Year";
  const year=Number(new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Muscat",year:"numeric"}).format(date));
  const diwali:Record<number,string>={2026:"11-8",2027:"10-29",2028:"10-17",2029:"11-5",2030:"10-26"};
  if(diwali[year]===m+"-"+d) return "Happy Diwali";
  return "";
}

export default function SiteIntro(){
  const [greeting,setGreeting]=useState("");
  useEffect(()=>{const update=()=>{try{setGreeting(festival(new Date()));}catch{setGreeting("");}};update();const timer=setInterval(update,60000);return()=>clearInterval(timer);},[]);
  const pathname = usePathname();
  const initialPath = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== initialPath.current) navigated.current = true;
  const quick = navigated.current || pathname !== "/";
  return <div key={pathname} className="site-intro-css" style={quick ? {animationDuration:"0.6s"} : undefined} aria-hidden="true">
    <div className="intro-beam beam-one"/><div className="intro-beam beam-two"/>
    <div className="intro-mark"><img src="/kz-hero-logo-transparent.png" alt=""/><div className="intro-line"/><strong>K&Z ELITE BUSINESS</strong><span>ONE NAME • MANY SOLUTIONS</span>{!quick && greeting && <div style={{marginTop:20,color:"#e5c16e",fontSize:"clamp(18px,4vw,30px)",fontWeight:700,textAlign:"center",padding:"0 16px",textShadow:"0 0 24px #d4af3755"}}>✦ {greeting} ✦</div>}</div>
    <div className="intro-floor"/><div className="intro-shine"/>
  </div>
}