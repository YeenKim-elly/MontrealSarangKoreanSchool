"use client";
import {ArrowRight,Clock3,MapPin,GraduationCap,BookOpen,Gamepad2,Palette} from "lucide-react";
import {learningApproach} from "@/lib/learning-approach";
import {philosophyUrl} from "@/lib/site-page";
import {Field} from "../shared/Field";
import {LocationLink} from "../shared/LocationLink";
import {RegistrationButton} from "../shared/RegistrationButton";
import schoolSchedule from "@/config/afterschool-schedule.json";
import identity from "@/config/school-identity.json";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function HomePage({editor,copy,language}:ViewProps){
 const {current,admin,setField}=editor;
 const approach=learningApproach[language];
 const featureIds=["levels","teacher-developed","interactive","afterschool"];
 const featureIcons=[GraduationCap,BookOpen,Gamepad2,Palette];
 const featureUrls=["/classes","/resources","/resources","/programs"];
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
    <section className="home-learning-highlights" aria-labelledby="home-learning-title">
      <div className="home-learning-heading"><span className="kicker">{copy.philosophy}</span><h2 id="home-learning-title">{approach.homeTitle}</h2><p>{approach.homeIntro}</p></div>
      <div className="home-learning-grid">{approach.features.map(([label,title,description],i)=>{const Icon=featureIcons[i];return <SiteLink key={featureIds[i]} data-learning-highlight={featureIds[i]} href={featureUrls[i]} className="home-learning-card"><div className="home-learning-card-icon"><Icon size={23} aria-hidden="true"/></div><div><span className="home-learning-label">{label}</span><h3>{title}</h3><p>{description}</p></div><ArrowRight className="home-learning-arrow" size={17} aria-hidden="true"/></SiteLink>})}</div>
      <div className="home-learning-actions"><SiteLink className="home-learning-primary" href="/resources">{approach.resourcesAction}<ArrowRight size={17} aria-hidden="true"/></SiteLink><SiteLink className="philosophy-text-link" href={philosophyUrl}>{approach.philosophyAction}<ArrowRight size={16} aria-hidden="true"/></SiteLink></div>
    </section>
    <div className="home-shortcuts">{[["/about",copy.about,copy.schoolMission],["/teachers",copy.teachers,copy.teamSummary],["/programs",copy.programs,copy.afternoonSummary]].map(([url,title,subtitle],i)=><SiteLink href={url} key={url}><span className="shortcut-index" aria-hidden="true">0{i+1}</span><span><strong>{title}</strong><small>{subtitle}</small></span><ArrowRight size={18}/></SiteLink>)}</div>
   </>;
}
