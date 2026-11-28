"use client";
import {useEffect,useState} from "react";
import Image from "next/image";

const cars=Array.from({length:10},(_,i)=>"/showcase/car-"+String(i+1).padStart(2,"0")+".webp");

export default function CarShowcaseSlider(){
 const [active,setActive]=useState(0);
 useEffect(()=>{
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  let interval: number | undefined;
  const sync=()=>{window.clearInterval(interval);if(!motion.matches)interval=window.setInterval(()=>setActive(i=>(i+1)%cars.length),4500);};
  sync();motion.addEventListener("change",sync);
  return ()=>{window.clearInterval(interval);motion.removeEventListener("change",sync);};
 },[]);
 return <div className="kz-car-slides" aria-hidden="true">
  {cars.map((src,i)=> (i===active || i===(active+1)%cars.length || i===(active+cars.length-1)%cars.length) && <Image fill sizes="(max-width: 768px) 100vw, 1200px" quality={75} key={src} src={src} alt="" className={"kz-car-slide"+(active===i?" is-active":"")} loading={i===0?"eager":"lazy"}/>)}
 </div>;
}
