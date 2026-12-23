"use client";
import {ArrowRight} from "lucide-react";
import {classUrl} from "@/lib/site-page";
import {RegistrationButton} from "../shared/RegistrationButton";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function ClassesPage({editor,copy}:ViewProps){
 const {current,admin,textField,pageText}=editor;
 return <section className="section classes-section">
    <div className="section-head"><span className="kicker">{copy.morning}</span>{admin?<>{textField("classesTitle","반 안내 제목")}{textField("classesIntro","반 안내 소개",true)}</>:<><h1>{pageText("classesTitle")}</h1><p>{pageText("classesIntro")}</p></>}</div>
    <div className="class-registration"><div><strong>{copy.registration}</strong><span>{copy.freeMorning} · {copy.registrationHelp}</span></div><RegistrationButton label={copy.admissions}/></div>
    <div className="class-grid">{current.classes.map((c,i)=><article className={"class-card tone-"+i} key={c.id}><div className="class-number">{c.id==="adult"?copy.adultBadge:c.id.replace(/^class-/,"").padStart(2,"0")}</div><h2>{c.name}</h2><strong>{c.focus}</strong><p>{c.description}</p><SiteLink className="detail-link" href={classUrl(c.id)}>{admin?"상세 내용 편집":copy.courseDetails}<ArrowRight size={17}/></SiteLink></article>)}</div>
   </section>;
}
