"use client";
import {School,ArrowRight} from "lucide-react";
import {Field} from "../shared/Field";
import {SchoolInfo} from "../shared/SchoolInfo";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function AboutPage({editor,copy}:ViewProps){
 const {current,admin,setField}=editor;
 return <section className="section about-section"><div className="about-mark"><School/></div><div><span className="kicker">{copy.about}</span>{admin?<><Field label="학교 이름" value={current.schoolName} onChange={v=>setField("schoolName",v)}/><Field label="학교 소개 제목" value={current.aboutTitle} onChange={v=>setField("aboutTitle",v)}/><Field label={copy.about} value={current.aboutText} multiline onChange={v=>setField("aboutText",v)}/></>:<><h1>{current.aboutTitle}</h1><p>{current.aboutText}</p></>}<SchoolInfo editor={editor} copy={copy}/><SiteLink className="detail-link" href="/teachers">{copy.meetTeam}<ArrowRight size={17}/></SiteLink></div></section>;
}
