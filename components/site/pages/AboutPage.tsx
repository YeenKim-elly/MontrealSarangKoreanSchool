"use client";
import {ArrowRight} from "lucide-react";
import {Field} from "../shared/Field";
import {SchoolInfo} from "../shared/SchoolInfo";
import type {ViewProps} from "../types";
import {historyContent} from "@/lib/school-information";
import {learningApproach} from "@/lib/learning-approach";
import {philosophyUrl} from "@/lib/site-page";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function AboutPage({editor,copy,language}:ViewProps){
 const history=historyContent[language],approach=learningApproach[language];
 const {current,admin,setField}=editor;
 return <><section className="section about-section"><div className="about-intro"><span className="kicker">{copy.about}</span>{admin?<><Field label="학교 이름" value={current.schoolName} onChange={v=>setField("schoolName",v)}/><Field label="학교 소개 제목" value={current.aboutTitle} onChange={v=>setField("aboutTitle",v)}/><Field label={copy.about} value={current.aboutText} multiline onChange={v=>setField("aboutText",v)}/></>:<><h1>{current.aboutTitle}</h1><p>{current.aboutText}</p></>}</div><figure className="about-illustration"><SiteImage src="/images/sarang-learning-illustration.webp" width="1536" height="1536" alt={copy.aboutIllustrationAlt}/><figcaption>{copy.aboutIllustrationCaption}</figcaption></figure><div className="about-details"><SchoolInfo editor={editor} copy={copy} language={language}/><SiteLink className="detail-link" href="/teachers">{copy.meetTeam}<ArrowRight size={17}/></SiteLink></div></section><section className="about-philosophy-bridge"><SiteLink href={philosophyUrl} className="philosophy-bridge"><div><span className="kicker">{copy.philosophy}</span><h2>{approach.heading}</h2><p>{approach.aboutLead}</p><strong>{approach.philosophyAction} <ArrowRight size={17} aria-hidden="true"/></strong></div><span className="bridge-ideograph" lang="ko" aria-hidden="true">弘益人間</span></SiteLink></section><section className="section school-history" aria-labelledby="history-heading"><div className="section-head left"><span className="kicker">{history.kicker}</span><h2 id="history-heading">{history.title}</h2><p>{history.intro}</p></div><ol className="history-timeline">{history.items.map(([year,title,description])=><li key={year}><div className="history-year">{year}</div><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol></section></>;
}
