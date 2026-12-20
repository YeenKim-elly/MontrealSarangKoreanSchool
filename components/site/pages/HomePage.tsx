"use client";
import {ArrowRight,Clock3,MapPin} from "lucide-react";
import {Field} from "../shared/Field";
import {LocationLink} from "../shared/LocationLink";
import {RegistrationButton} from "../shared/RegistrationButton";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function HomePage({editor,copy}:ViewProps){
 const {current,admin,setField}=editor;
 return <>
    <section className="hero home-hero">
     <div className="hero-copy"><span className="eyebrow">MONTRÉAL · CANADA</span>
      {admin?<><Field label="홈 제목" value={current.heroTitle} onChange={v=>setField("heroTitle",v)}/><Field label="홈 소개" value={current.heroText} multiline onChange={v=>setField("heroText",v)}/></>:<><h1 className="home-title">{current.heroTitle==="한글로 이어지는 우리"?<>한글로 이어지는<br/><em>우리</em></>:current.heroTitle}</h1><p>{current.heroText}</p></>}
      <div className="hero-actions"><RegistrationButton className="primary-link" label={copy.registerNow}/><SiteLink className="home-secondary-link" href="/classes">{copy.exploreClasses}</SiteLink></div>
     </div>
     <figure className="home-illustration">
      <SiteImage className="book-reveal-art" src="/images/sarang-ink-hero.webp" width="1536" height="1024" fetchPriority="high" alt={copy.heroImage}/>
     </figure>
    </section>
    <div className="home-information" aria-label={copy.schedule}><div><Clock3/><span>{copy.morning}<strong>{current.schedule}</strong></span></div><div><MapPin/><span>{copy.whereWeMeet}<strong>{current.location}</strong><LocationLink label={copy.openGoogleMaps}/></span></div><SiteLink href="/schedule">{copy.schedule}<ArrowRight size={18}/></SiteLink></div>
    <div className="home-shortcuts">{[["/about",copy.about,copy.schoolMission],["/teachers",copy.teachers,copy.teamSummary],["/programs",copy.programs,copy.afternoonSummary]].map(([url,title,subtitle],i)=><SiteLink href={url} key={url}><span className="shortcut-index" aria-hidden="true">0{i+1}</span><span><strong>{title}</strong><small>{subtitle}</small></span><ArrowRight size={18}/></SiteLink>)}</div>
   </>;
}
