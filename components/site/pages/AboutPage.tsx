"use client";
import {ArrowRight} from "lucide-react";
import {Field} from "../shared/Field";
import {SchoolInfo} from "../shared/SchoolInfo";
import type {ViewProps} from "../types";
import {historyContent,historySource} from "@/lib/school-information";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function AboutPage({editor,copy,language}:ViewProps){
 const history=historyContent[language];
 const {current,admin,setField}=editor;
 return <><section className="section about-section"><div className="about-intro"><span className="kicker">{copy.about}</span>{admin?<><Field label="학교 이름" value={current.schoolName} onChange={v=>setField("schoolName",v)}/><Field label="학교 소개 제목" value={current.aboutTitle} onChange={v=>setField("aboutTitle",v)}/><Field label={copy.about} value={current.aboutText} multiline onChange={v=>setField("aboutText",v)}/></>:<><h1>{current.aboutTitle}</h1><p>{current.aboutText}</p></>}</div><figure className="about-illustration"><SiteImage src="/images/sarang-learning-illustration.webp" width="1536" height="1536" alt={copy.aboutIllustrationAlt}/><figcaption>{copy.aboutIllustrationCaption}</figcaption></figure><div className="about-details"><SchoolInfo editor={editor} copy={copy}/><SiteLink className="detail-link" href="/teachers">{copy.meetTeam}<ArrowRight size={17}/></SiteLink></div></section><section className="section school-history" aria-labelledby="history-heading"><div className="section-head left"><span className="kicker">{history.kicker}</span><h2 id="history-heading">{history.title}</h2><p>{history.intro}</p></div><ol className="history-timeline">{history.items.map(([year,title,description])=><li key={year}><div className="history-year">{year}</div><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol><p className="history-note">{history.note}</p><a className="history-source" href={historySource} target="_blank" rel="noopener noreferrer">{history.source}<ArrowRight size={15}/></a></section></>;
}
