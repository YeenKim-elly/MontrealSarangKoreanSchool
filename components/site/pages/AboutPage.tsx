"use client";
import {ArrowRight} from "lucide-react";
import {Field} from "../shared/Field";
import {SchoolInfo} from "../shared/SchoolInfo";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function AboutPage({editor,copy}:ViewProps){
 const {current,admin,setField}=editor;
 return <section className="section about-section"><div className="about-intro"><span className="kicker">{copy.about}</span>{admin?<><Field label="학교 이름" value={current.schoolName} onChange={v=>setField("schoolName",v)}/><Field label="학교 소개 제목" value={current.aboutTitle} onChange={v=>setField("aboutTitle",v)}/><Field label={copy.about} value={current.aboutText} multiline onChange={v=>setField("aboutText",v)}/></>:<><h1>{current.aboutTitle}</h1><p>{current.aboutText}</p></>}</div><figure className="about-illustration"><SiteImage src="/images/sarang-learning-illustration.webp" width="1536" height="1536" alt={copy.aboutIllustrationAlt}/><figcaption>{copy.aboutIllustrationCaption}</figcaption></figure><div className="about-details"><SchoolInfo editor={editor} copy={copy}/><SiteLink className="detail-link" href="/teachers">{copy.meetTeam}<ArrowRight size={17}/></SiteLink></div></section>;
}
