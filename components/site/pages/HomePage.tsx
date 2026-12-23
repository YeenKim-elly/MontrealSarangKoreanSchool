"use client";
import {ArrowRight,Clock3,MapPin} from "lucide-react";
import {Field} from "../shared/Field";
import {LocationLink} from "../shared/LocationLink";
import {RegistrationButton} from "../shared/RegistrationButton";
import schoolSchedule from "@/config/afterschool-schedule.json";
import identity from "@/config/school-identity.json";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function HomePage({editor,copy,language}:ViewProps){
 const {current,admin,setField}=editor;
 const start=schoolSchedule.schoolDayStart,end=schoolSchedule.periods[schoolSchedule.periods.length-1].end;
 return <>
    <section className="hero home-hero">
     <div className="hero-copy"><span className="eyebrow">MONTRÉAL · CANADA</span>
      {admin?<><Field label="홈 제목" value={current.heroTitle} onChange={v=>setField("heroTitle",v)}/><Field label="홈 소개" value={current.heroText} multiline onChange={v=>setField("heroText",v)}/></>:<><h1 className="home-title">{current.heroTitle==="한글로 이어지는 우리"?<>한글로 이어지는<br/><em>우리</em></>:current.heroTitle}</h1><p>{current.heroText}</p></>}
      <div className="hero-actions"><RegistrationButton className="primary-link" label={copy.admissions}/><SiteLink className="home-secondary-link" href="/classes">{copy.exploreClasses}</SiteLink></div><p className="home-free-morning">{copy.freeMorning}</p><p className="home-school-status" data-school-identity="true">{identity[language].summary}</p>
     </div>
     <figure className="home-illustration">
      <SiteImage className="book-reveal-art" src="/images/sarang-ink-hero.webp" width="1536" height="1024" fetchPriority="high" alt={copy.heroImage}/>
     </figure>
    </section>
    <div className="home-information" aria-label={copy.schedule}><div className="home-hours"><Clock3/><span>{copy.operatingHours}<strong>{copy.weeklySunday} <time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time></strong><small className="home-hours-note">{copy.operatingHoursNote}</small><small className="home-hours-note afterschool-closure-note" data-afterschool-closure="true">{copy.afterschoolClosureNote}</small></span></div><div><MapPin/><span>{copy.whereWeMeet}<strong>{current.location}</strong><LocationLink label={copy.openGoogleMaps}/></span></div><SiteLink href="/schedule">{copy.schedule}<ArrowRight size={18}/></SiteLink></div>
    <div className="home-shortcuts">{[["/about",copy.about,copy.schoolMission],["/teachers",copy.teachers,copy.teamSummary],["/programs",copy.programs,copy.afternoonSummary]].map(([url,title,subtitle],i)=><SiteLink href={url} key={url}><span className="shortcut-index" aria-hidden="true">0{i+1}</span><span><strong>{title}</strong><small>{subtitle}</small></span><ArrowRight size={18}/></SiteLink>)}</div>
   </>;
}
