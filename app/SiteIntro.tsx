"use client";
import { usePathname } from "next/navigation";
import { useRef } from "react";

export default function SiteIntro(){
  const pathname = usePathname();
  const initialPath = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== initialPath.current) navigated.current = true;
  const quick = navigated.current || pathname !== "/";
  return <div key={pathname} className="site-intro-css" style={quick ? {animationDuration:"0.6s"} : undefined} aria-hidden="true">
    <div className="intro-beam beam-one"/><div className="intro-beam beam-two"/>
    <div className="intro-mark"><img src="/kz-hero-logo-transparent.png" alt=""/><div className="intro-line"/><strong>K&Z ELITE BUSINESS</strong><span>ONE NAME • MANY SOLUTIONS</span></div>
    <div className="intro-floor"/><div className="intro-shine"/>
  </div>
}