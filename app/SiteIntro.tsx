"use client";
import { usePathname } from "next/navigation";
import { useRef, useEffect, useState } from "react";

function festival(date: Date): string {
  const parts = (calendar: string) => {
    const p = new Intl.DateTimeFormat("en-US", {calendar,timeZone:"Asia/Muscat",month:"numeric",day:"numeric"}).formatToParts(date);
    return [p.find(v=>v.type==="month")?.value,p.find(v=>v.type==="day")?.value];
  };
  const [m,d]=parts("gregory").map(Number);
  if(m===11 && (d===20||d===21)) return d===20 ? "Happy Oman National Day • World Children’s Day" : "Happy Oman National Day";
  if(m===1 && d===1) return "Happy New Year";
  if(m===12 && d===25) return "Merry Christmas";
  if(m===8 && d===14) return "Happy Pakistan Independence Day";
  if(m===8 && d===15) return "Happy India Independence Day";
  if(m===9 && d===23) return "Happy Saudi National Day";
  if(m===12 && d===16) return "Happy Bahrain National Day";
  if(m===12 && d===18) return "Happy Qatar National Day";
  if(m===2 && d===25) return "Happy Kuwait National Day";
  if(m===1 && d===26) return "Happy India Republic Day";
  if(m===3 && d===23) return "Happy Pakistan Day";
  if(m===3 && d===8) return "International Women's Day";
  if(m===6 && d===5) return "World Environment Day";
  if(m===5 && d===1) return "International Workers' Day";
  if(m===10 && d===17) return "Omani Women's Day";
  const asianDays:Record<string,string>={
    "1-4":"Myanmar Independence Day","2-4":"Sri Lanka Independence Day",
    "2-11":"Iran National Day","2-23":"Japan National Day • Brunei National Day",
    "3-26":"Bangladesh Independence Day","4-17":"Syria Independence Day",
    "5-22":"Yemen National Day","5-25":"Jordan Independence Day",
    "5-26":"Georgia Independence Day","5-28":"Azerbaijan Independence Day",
    "6-12":"Philippines Independence Day • Russia National Day",
    "7-11":"Mongolia National Day","8-9":"Singapore National Day",
    "8-17":"Indonesia Independence Day","8-19":"Afghanistan Independence Day",
    "8-31":"Malaysia National Day • Kyrgyzstan Independence Day",
    "9-1":"Uzbekistan Independence Day","9-2":"Vietnam National Day",
    "9-9":"Tajikistan Independence Day • North Korea National Day",
    "9-19":"Nepal National Day","9-21":"Armenia Independence Day",
    "9-27":"Turkmenistan Independence Day","10-1":"China National Day • Cyprus Independence Day",
    "10-3":"South Korea National Day • Iraq National Day",
    "10-25":"Kazakhstan Republic Day","10-29":"Türkiye Republic Day",
    "11-9":"Cambodia Independence Day","11-15":"Palestine National Day",
    "11-22":"Lebanon Independence Day","11-28":"Timor-Leste Independence Proclamation Day",
    "12-5":"Thailand National Day","12-17":"Bhutan National Day"
  };
  if(m===12 && d===2) return "Happy UAE National Day • Laos National Day";
  if(asianDays[m+"-"+d]) return asianDays[m+"-"+d];
  const [hm,hd]=parts("islamic-umalqura").map(Number);
  if(hm===10 && hd<=3) return "Eid Mubarak";
  if(hm===12 && hd>=10 && hd<=12) return "Eid Mubarak";
  if(hm===1 && hd===1) return "Islamic New Year";
  if(hm===3 && hd===12) return "Mawlid Al Nabi";
  if(hm===7 && hd===27) return "Isra and Miraj";
  if(hm===9) return "Ramadan Kareem";
  const [cm,cd]=parts("chinese").map(Number);
  if(cm===1 && cd===1) return "Happy Lunar New Year";
  const year=Number(new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Muscat",year:"numeric"}).format(date));
  const diwali:Record<number,string>={2026:"11-8",2027:"10-29",2028:"10-17",2029:"11-5",2030:"10-26"};
  if(diwali[year]===m+"-"+d) return "Happy Diwali";
  const globalDays:Record<string,string>={
    "1-24":"International Day of Education",
    "3-20":"International Day of Happiness",
    "3-22":"World Water Day",
    "4-7":"World Health Day",
    "4-22":"Earth Day",
    "5-15":"International Day of Families",
    "6-8":"World Oceans Day",
    "8-12":"International Youth Day",
    "9-8":"International Literacy Day",
    "9-21":"International Day of Peace",
    "9-27":"World Tourism Day",
    "10-5":"World Teachers' Day",
    "10-10":"World Mental Health Day",
    "10-16":"World Food Day",
    "11-20":"World Children's Day",
    "11-26":"World Sustainable Transport Day",
    "12-3":"International Day of Persons with Disabilities",
    "12-10":"Human Rights Day"
  };
  return globalDays[m+"-"+d] || "";
}

export default function SiteIntro(){
  const [greeting,setGreeting]=useState("");
  useEffect(()=>{const update=()=>{try{setGreeting(festival(new Date()));}catch{setGreeting("");}};update();const timer=setInterval(update,60000);return()=>clearInterval(timer);},[]);
  const pathname = usePathname();
  const initialPath = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== initialPath.current) navigated.current = true;
  const quick = navigated.current || pathname !== "/";
  const festive = !quick && !!greeting;
  const national = /National Day|Independence Day|Republic Day|Pakistan Day/.test(greeting);
  const islamic = /Eid|Ramadan|Islamic|Mawlid|Miraj/.test(greeting);
  const christmas = greeting.includes("Christmas");
  const accent = national ? "#65d8a0" : christmas ? "#ff8f91" : greeting.includes("Lunar") ? "#ffad70" : "#e5c16e";
  const symbols = islamic ? ["☾","✦","⋆"] : christmas ? ["❄","✦","❄"] : national ? ["✦","◆","✧"] : greeting.includes("Diwali") ? ["✧","✺","✦"] : ["✦","✧","⋆"];
  return <div key={pathname} className="site-intro-css" style={quick ? {animationDuration:"0.6s"} : festive ? {background: `radial-gradient(ellipse at 50% 55%, ${accent}35, #07121e 55%, #010409 90%)`} : undefined} aria-hidden="true">
    <div className="intro-beam beam-one"/><div className="intro-beam beam-two"/>
    <div className="intro-mark"><img src="/kz-hero-logo-transparent.png" alt=""/><div className="intro-line"/><strong>K&Z ELITE BUSINESS</strong><span>ONE NAME • MANY SOLUTIONS</span>{!quick && greeting && <div style={{marginTop:20,color:accent,fontSize:"clamp(18px,4vw,30px)",fontWeight:700,textAlign:"center",padding:"0 16px",textShadow:"0 0 24px #d4af3755"}}>✦ {greeting} ✦</div>}</div>
    {festive && <div aria-hidden="true" style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}><style>{`@keyframes kzFestiveGlow{0%{opacity:0;transform:translateY(18px) scale(.7)}50%{opacity:.8}100%{opacity:.25;transform:translateY(-24px) scale(1.1)}} @media(prefers-reduced-motion:reduce){.kz-festive-spark{animation:none!important}}`}</style>{Array.from({length:18},(_,i)=><span key={i} className="kz-festive-spark" style={{position:"absolute",left:((i*37+5)%94)+"%",top:((i*23+7)%90)+"%",fontSize:16+(i%4)*10,color:accent,opacity:.35,animation:`kzFestiveGlow 2s ease ${(i%5)*.2}s both`}}>{symbols[i%3]}</span>)}</div>}
    <div className="intro-floor"/><div className="intro-shine"/>
  </div>
}