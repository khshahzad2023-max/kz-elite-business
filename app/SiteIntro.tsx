"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useEffect, useState, useMemo } from "react";

function localFestival(date: Date): string {
  const events:string[]=[];
  const parts = (calendar: string) => {
    const p = new Intl.DateTimeFormat("en-US", {calendar,timeZone:"Asia/Muscat",month:"numeric",day:"numeric"}).formatToParts(date);
    return [p.find(v=>v.type==="month")?.value,p.find(v=>v.type==="day")?.value];
  };
  const [m,d]=parts("gregory").map(Number);
  if(m===11 && (d===20||d===21)) events.push(d===20 ? "Happy Oman National Day • World Children’s Day" : "Happy Oman National Day");
  if(m===1 && d===1) events.push("Happy New Year");
  if(m===12 && d===25) events.push("Merry Christmas");
  if(m===8 && d===14) events.push("Happy Pakistan Independence Day");
  if(m===8 && d===15) events.push("Happy India Independence Day");
  if(m===9 && d===23) events.push("Happy Saudi National Day");
  if(m===12 && d===16) events.push("Happy Bahrain National Day");
  if(m===12 && d===18) events.push("Happy Qatar National Day");
  if(m===2 && d===25) events.push("Happy Kuwait National Day");
  if(m===1 && d===26) events.push("Happy India Republic Day");
  if(m===3 && d===23) events.push("Happy Pakistan Day");
  if(m===3 && d===8) events.push("International Women's Day");
  if(m===6 && d===5) events.push("World Environment Day");
  if(m===5 && d===1) events.push("International Workers' Day");
  if(m===10 && d===17) events.push("Omani Women's Day");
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
    "12-5":"Thailand National Day","12-16":"Kazakhstan Independence Day","12-17":"Bhutan National Day"
  };
  if(m===12 && d===2) events.push("Happy UAE National Day • Laos National Day");
  if(asianDays[m+"-"+d]) events.push(asianDays[m+"-"+d]);
  const [hm,hd]=parts("islamic-umalqura").map(Number);
  if(hm===10 && hd<=3) events.push("Eid Mubarak");
  if(hm===12 && hd>=10 && hd<=12) events.push("Eid Mubarak");
  if(hm===1 && hd===1) events.push("Islamic New Year");
  if(hm===3 && hd===12) events.push("Mawlid Al Nabi");
  if(hm===7 && hd===27) events.push("Isra and Miraj");
  if(hm===9) events.push("Ramadan Kareem");
  const [cm,cd]=parts("chinese").map(Number);
  if(cm===1 && cd===1) events.push("Happy Lunar New Year");
  const year=Number(new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Muscat",year:"numeric"}).format(date));
  const diwali:Record<number,string>={2026:"11-8",2027:"10-29",2028:"10-17",2029:"11-5",2030:"10-26"};
  if(diwali[year]===m+"-"+d) events.push("Happy Diwali");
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
    "12-5":"International Volunteer Day • World Soil Day",
    "12-7":"International Civil Aviation Day",
    "12-9":"International Anti-Corruption Day",
    "12-11":"International Mountain Day",
    "12-15":"World Turkic Language Family Day",
    "12-18":"International Migrants Day • Arabic Language Day",
    "12-19":"International Day of Recognition for Women Searchers of Missing Persons",
    "12-20":"International Human Solidarity Day",
    "12-21":"World Basketball Day • World Meditation Day",
    "12-24":"International Anti-Cybercrime Day",
    "12-27":"International Day of Epidemic Preparedness",
    "1-4":"World Braille Day",
    "12-10":"Human Rights Day"
  };
  if(globalDays[m+"-"+d]) events.push(globalDays[m+"-"+d]);
  return [...new Set(events.flatMap(v=>v.split(" • ")).map(v=>v.replace("World Children’s Day","World Children\'s Day")))].join(" • ");
}

const worldNationalDays:Record<string,string[]> = {"1-1":["Cuba","Haiti","Sudan","Slovakia"],"1-26":["Australia"],"1-31":["Nauru"],"2-6":["New Zealand"],"2-7":["Grenada"],"2-15":["Serbia"],"2-16":["Lithuania"],"2-17":["Kosovo"],"2-18":["Gambia"],"2-22":["Saint Lucia"],"2-23":["Guyana"],"2-24":["Estonia"],"2-27":["Dominican Republic"],"3-3":["Bulgaria"],"3-6":["Ghana"],"3-12":["Mauritius"],"3-17":["Ireland"],"3-20":["Tunisia"],"3-21":["Namibia"],"3-25":["Greece"],"4-4":["Senegal"],"4-18":["Zimbabwe"],"4-26":["Tanzania"],"4-27":["Netherlands","South Africa","Sierra Leone","Togo"],"5-1":["Marshall Islands"],"5-3":["Poland"],"5-8":["Vatican City"],"5-15":["Paraguay"],"5-17":["Norway"],"5-20":["Cameroon"],"5-24":["Eritrea"],"5-25":["Argentina"],"5-28":["Ethiopia"],"5-30":["Croatia"],"6-1":["Samoa"],"6-2":["Italy"],"6-4":["Tonga"],"6-5":["Denmark"],"6-6":["Sweden"],"6-10":["Portugal"],"6-17":["Iceland"],"6-23":["Luxembourg"],"6-25":["Slovenia","Mozambique"],"6-26":["Madagascar"],"6-27":["Djibouti"],"6-29":["Seychelles"],"6-30":["DR Congo"],"7-1":["Canada","Burundi","Rwanda","Somalia"],"7-3":["Belarus"],"7-4":["United States"],"7-5":["Cabo Verde","Venezuela"],"7-6":["Comoros","Malawi"],"7-7":["Solomon Islands"],"7-9":["Palau","South Sudan"],"7-10":["Bahamas"],"7-12":["Kiribati","São Tomé and Príncipe"],"7-13":["Montenegro"],"7-14":["France"],"7-20":["Colombia"],"7-21":["Belgium"],"7-23":["Egypt"],"7-26":["Liberia","Maldives"],"7-28":["Peru"],"7-30":["Vanuatu","Morocco"],"8-1":["Benin","Switzerland"],"8-6":["Bolivia","Jamaica"],"8-7":["Côte d’Ivoire"],"8-10":["Ecuador"],"8-11":["Chad"],"8-15":["Liechtenstein","Republic of the Congo"],"8-17":["Gabon"],"8-24":["Ukraine"],"8-25":["Uruguay"],"8-27":["Moldova"],"8-31":["Trinidad and Tobago"],"9-3":["San Marino"],"9-6":["Eswatini"],"9-7":["Brazil"],"9-8":["Andorra","North Macedonia"],"9-15":["Costa Rica","El Salvador","Guatemala","Honduras","Nicaragua"],"9-16":["Mexico","Papua New Guinea"],"9-18":["Chile"],"9-19":["Saint Kitts and Nevis"],"9-21":["Belize","Malta"],"9-22":["Mali"],"9-24":["Guinea-Bissau"],"9-30":["Botswana"],"10-1":["Nigeria","Tuvalu"],"10-2":["Guinea"],"10-3":["Germany"],"10-4":["Lesotho"],"10-9":["Uganda"],"10-10":["Fiji"],"10-12":["Spain","Equatorial Guinea"],"10-23":["Hungary"],"10-24":["Zambia"],"10-26":["Austria"],"10-27":["Saint Vincent and the Grenadines"],"10-28":["Czechia"],"11-1":["Algeria","Antigua and Barbuda"],"11-3":["Dominica","Panama","Micronesia"],"11-4":["Tonga"],"11-11":["Angola","Poland"],"11-18":["Latvia"],"11-19":["Monaco"],"11-25":["Suriname","Bosnia and Herzegovina"],"11-28":["Albania","Mauritania"],"11-30":["Barbados"],"12-1":["Romania","Central African Republic"],"12-6":["Finland"],"12-11":["Burkina Faso"],"12-12":["Kenya"],"12-18":["Niger"],"12-24":["Libya"]};
function festival(date:Date):string{
 const p=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Muscat",month:"numeric",day:"numeric"}).formatToParts(date);
 const key=Number(p.find(x=>x.type==="month")?.value)+"-"+Number(p.find(x=>x.type==="day")?.value);
 const local=localFestival(date);
 const names=worldNationalDays[key]||[];
 return [local,names.length?names.join(" • ")+" — National Day":""].filter(Boolean).join(" | ");
}
const aliases:Record<string,string>={"Kosovo":"XK","DR Congo":"CD","Republic of the Congo":"CG","Türkiye":"TR","Timor-Leste":"TL","Vatican City":"VA","Russia":"RU","South Korea":"KR","North Korea":"KP","Iran":"IR","Syria":"SY","Laos":"LA","Vietnam":"VN","Palestine":"PS","Côte d’Ivoire":"CI","Czechia":"CZ","United States":"US","Brunei":"BN","Micronesia":"FM","Tanzania":"TZ","Bolivia":"BO","Venezuela":"VE","Moldova":"MD","Taiwan":"TW"};
function eventSymbol(value:string):string {
 const themes:[RegExp,string][]=[
 [/Language|Braille/i,"📚"],[/Solidarity/i,"🤝"],[/Basketball/i,"🏀"],[/Meditation/i,"🧘"],[/Cybercrime/i,"🔐"],[/Epidemic/i,"🛡️"],[/Civil Aviation/i,"✈️"],[/Environment|Earth Day/i,"🌍"],[/Water Day/i,"💧"],[/Oceans/i,"🌊"],[/Mental Health/i,"🧠"],[/Health Day/i,"🩺"],[/Mountain/i,"🏔️"],[/Education|Teachers|Literacy/i,"📚"],[/Women/i,"🌷"],[/Workers/i,"⚙️"],[/Families/i,"👪"],[/Youth|Children/i,"🌟"],[/Peace/i,"🕊️"],[/Tourism/i,"🧳"],[/Food/i,"🌾"],[/Transport/i,"🚆"],[/Disabilities/i,"♿"],[/Volunteer/i,"🤝"],[/Soil/i,"🌱"],[/Anti-Corruption|Human Rights/i,"⚖️"],[/Migrants/i,"🌐"],[/Happiness/i,"☀️"],[/Christmas/i,"🎄"],[/Lunar/i,"🏮"],[/Diwali/i,"🪔"],[/Eid|Islamic|Mawlid|Miraj/i,"☾"],[/New Year/i,"🎆"]
 ];
 return themes.find(([pattern])=>pattern.test(value))?.[1] || "✦";
}
function greetingCards(greeting:string){
 const display=new Intl.DisplayNames(["en"],{type:"region"});
 const codes:Record<string,string>={...aliases};
 for(let a=65;a<=90;a++)for(let b=65;b<=90;b++){
  const code=String.fromCharCode(a,b);
  if(code==="IL")continue;
  const name=display.of(code);
  if(name&&name!==code&&!codes[name])codes[name]=code;
 }
 return greeting.split(" | ").flatMap(group=>{
  const world=group.endsWith(" — National Day");
  return (world?group.slice(0,-" — National Day".length):group).split(" • ").filter(Boolean).map(value=>{
   const clean=value.replace(/^Happy /,"");
   const match=Object.keys(codes).sort((a,b)=>b.length-a.length).find(name=>clean===name||clean.startsWith(name+" "));
   if(!match || !/National Day|Independence|Republic Day|Pakistan Day/.test(clean) && !world)return {flag:"",name:value,occasion:""};
   const code=codes[match];
   const occasion=world?(["Albania","Mauritania"].includes(match)?"Independence Day":"National Day"):clean.slice(match.length).trim();
   return {flag:code.toLowerCase(),name:match,occasion:"Happy "+occasion};
  });
 });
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
  const cards = useMemo(()=>{try{return greetingCards(greeting)}catch{return []}},[greeting]);
  const [slide,setSlide]=useState(0);
  useEffect(()=>{setSlide(0);if(cards.length<=4)return;const t=setInterval(()=>setSlide(v=>(v+1)%Math.ceil(cards.length/4)),3500);return()=>clearInterval(t);},[greeting,cards.length]);
  const visibleCards=cards.slice(slide*4,slide*4+4);
  const national = /National Day|Independence Day|Republic Day|Pakistan Day/.test(greeting);
  const islamic = /Eid|Ramadan|Islamic|Mawlid|Miraj/.test(greeting);
  const christmas = greeting.includes("Christmas");
  const accent = national ? "#65d8a0" : christmas ? "#ff8f91" : greeting.includes("Lunar") ? "#ffad70" : "#e5c16e";
  const eventIcons = cards.filter(c=>!c.flag && !/Ramadan/.test(c.name)).map(c=>eventSymbol(c.name));
  const symbols = eventIcons.length ? [...new Set([...eventIcons,"✦"])] : islamic && greeting.includes("Diwali") ? ["☾","🪔","🏮","✦"] : islamic ? ["☾","✦","🏮"] : christmas ? ["❄","✦","❄"] : greeting.includes("New Year") ? ["✺","✷","✦"] : national ? ["✦","◆","✧"] : greeting.includes("Diwali") ? ["🪔","✺","✦"] : ["✦","✧","⋆"];
  return <div key={pathname} className={"site-intro-css"+(festive?" kz-intro-festive":"")} style={quick ? {animationDuration:"0.6s"} : festive ? {animationDuration:cards.length>4?"10s":"7s",backgroundColor:"#07121e",background: `radial-gradient(ellipse at 50% 55%, #17364a, #07121e 55%, #010409 90%)`} : undefined} aria-hidden="true">
    <div className="intro-beam beam-one"/><div className="intro-beam beam-two"/>
    <div className="intro-mark"><Image src="/kz-hero-logo-transparent.png" alt="" width={640} height={640} sizes="(max-width: 600px) 210px, 320px" quality={85} priority/><div className="intro-line"/><strong>K&Z ELITE BUSINESS</strong><span>ONE NAME • MANY SOLUTIONS</span></div>
    {festive && <div aria-hidden="true" style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}><style>{`@keyframes kzGreetingFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}} @media(prefers-reduced-motion:reduce){.kz-greeting-float{animation:none!important}} @keyframes kzFestiveGlow{0%{opacity:0;transform:translateY(18px) scale(.7)}50%{opacity:.8}100%{opacity:.25;transform:translateY(-24px) scale(1.1)}} @media(prefers-reduced-motion:reduce){.kz-festive-spark{animation:none!important}}`}</style>{Array.from({length:18},(_,i)=><span key={i} className="kz-festive-spark" style={{position:"absolute",left:((i*37+5)%94)+"%",top:((i*23+7)%90)+"%",fontSize:16+(i%4)*10,color:accent,opacity:.35,animation:`kzFestiveGlow 2s ease ${(i%5)*.2}s both`}}>{symbols[i%symbols.length]}</span>)}</div>}
    {festive && <div style={{position:"absolute",inset:0,zIndex:5,pointerEvents:"none"}}>{visibleCards.map((c,i)=><div key={i} className="kz-greeting-float" style={{animation:`kzGreetingFloat ${3+i*.35}s ease-in-out ${-i*.65}s infinite`,position:"absolute",...(i%2===0?{left:"4%"}:{right:"4%"}),...(i<2?{top:"8%"}:{bottom:"8%"}),width:"min(40%,240px)",textAlign:"center",color:"#fff",padding:"8px 4px",background:"#07121e99",border:"1px solid #e5c16e66",borderRadius:12}}><div style={{fontSize:"clamp(36px,8vw,76px)",lineHeight:1.2}}>{c.flag && <img src={`https://flagcdn.com/w160/${c.flag}.png`} alt={`${c.name} flag`} style={{width:"clamp(48px,10vw,100px)",height:"auto",display:"block",margin:"0 auto 6px",borderRadius:3}}/>}{!c.flag && !/Ramadan/.test(c.name) && <span style={{display:"block",margin:"0 auto 6px"}}>{eventSymbol(c.name)}</span>}</div><strong style={{display:"block",fontSize:"clamp(14px,3vw,24px)",color:"#e5c16e"}}>{c.name}</strong><div style={{fontSize:"clamp(12px,2.5vw,17px)",lineHeight:1.3}}>{c.occasion}</div></div>)}</div>}
    <div className="intro-floor"/><div className="intro-shine"/>
  </div>
}