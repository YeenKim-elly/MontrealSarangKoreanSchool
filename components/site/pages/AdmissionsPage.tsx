"use client";
import {ArrowRight,BookOpen,Palette,MapPin,Clock3,CheckCircle2} from "lucide-react";
import {admissionsContent} from "@/lib/school-information";
import schedule from "@/config/afterschool-schedule.json";
import {RegistrationButton} from "../shared/RegistrationButton";
import {LocationLink} from "../shared/LocationLink";
import {SiteLink} from "@/lib/site-paths";
import type {ViewProps} from "../types";

export function AdmissionsPage({editor,copy,language}:ViewProps){
 const {current}=editor;
 const a=admissionsContent[language];
 return <section className="section admissions-section" aria-labelledby="admissions-title">
  <div className="admissions-hero"><div><span className="kicker">2027–2028 · MONTRÉAL</span><h1 id="admissions-title">{copy.admissions}</h1><p>{copy.admissionsIntro}</p><div className="admissions-actions"><RegistrationButton direct label={copy.registerNow} className="admissions-primary"/><SiteLink className="admissions-text-link" href="/classes">{copy.exploreClasses}<ArrowRight size={16}/></SiteLink></div><small>{a.applicationNote}</small></div><div className="admissions-free"><BookOpen size={26} aria-hidden="true"/><span>{a.morningTitle}</span><strong data-morning-fee="free">{a.morningCost}</strong><p>{a.morningDetail}</p></div></div>
  <div className="admissions-block" aria-labelledby="fees-title"><h2 id="fees-title">{a.feesHeading}</h2>
   <div className="admissions-fees"><article><BookOpen size={22} aria-hidden="true"/><h3>{a.morningTitle}</h3><strong>{a.morningCost}</strong><p>{a.morningDetail}</p></article><article><Palette size={22} aria-hidden="true"/><h3>{a.afternoonTitle}</h3><strong>{a.afternoonCost}</strong><p>{a.afternoonDetail}</p><SiteLink className="admissions-text-link" href="/programs">{copy.programs}<ArrowRight size={16}/></SiteLink></article></div>
   <div className="admissions-reference" data-fee-reference="2026-fall"><h3>{a.referenceTitle}</h3><p>{a.referenceNote}</p><table><thead><tr><th scope="col">{a.programLabel}</th><th scope="col">{a.feeLabel}</th></tr></thead><tbody>{a.feeRows.map(([label,fee])=><tr key={label}><th scope="row">{label}</th><td>{fee}</td></tr>)}</tbody></table></div>
  </div>
  <div className="admissions-block"><h2>{a.stepsHeading}</h2><ol className="admissions-steps">{a.steps.map(([title,text],i)=><li key={title}><span className="admissions-step-number" aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div>
  <div className="admissions-context"><article><h2>{a.levelTitle}</h2><p>{a.levelText}</p><SiteLink className="admissions-text-link" href="/classes">{copy.allClasses}<ArrowRight size={16}/></SiteLink></article><article><h2>{a.scheduleTitle}</h2><p>{a.scheduleNote}</p><div className="admissions-time"><Clock3 size={20} aria-hidden="true"/><div><strong>{copy.morning}</strong><p>{current.schedule}</p><strong>{copy.afterschoolSchedule}</strong><p>{schedule.periods.map((p,i)=><span key={p.start}>{i>0?" · ":""}{p.start}–{p.end}</span>)}</p></div></div><p data-afterschool-closure="true" className="afterschool-closure-note">{copy.afterschoolClosureNote}</p><div className="admissions-time"><MapPin size={20} aria-hidden="true"/><div><strong>{current.location}</strong><LocationLink label={copy.openGoogleMaps}/></div></div><SiteLink className="admissions-text-link" href="/schedule">{copy.schedule}<ArrowRight size={16}/></SiteLink></article></div>
  <div className="admissions-block"><h2>{a.faqTitle}</h2><div className="admissions-faq">{a.faq.map(([q,answer])=><details key={q}><summary>{q}</summary><p>{answer}</p></details>)}</div></div>
  <div className="admissions-cta"><div><CheckCircle2 size={24} aria-hidden="true"/><h2>{a.startTitle}</h2><p>{a.startText}</p></div><RegistrationButton direct label={copy.registerNow} className="admissions-primary"/></div>
 </section>;
}
