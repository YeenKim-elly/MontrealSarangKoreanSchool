"use client";
import {ArrowRight,Clock3,BookOpen,Dices,Landmark,MessagesSquare,ScrollText} from "lucide-react";
import {learningApproach,relatedResources,resourceAnchor} from "@/lib/learning-approach";
import {resourceLearning} from "@/lib/learning-resources";
import {classUrl} from "@/lib/site-page";
import {Field} from "../shared/Field";
import {LocationLink} from "../shared/LocationLink";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function ClassDetailPage({editor,copy,language,classId}:ViewProps&{classId?:string}){
 const {current,admin,editClass}=editor;
 const classIndex=current.classes.findIndex(c=>c.id===classId),detail=current.classes[classIndex];
 if(!detail)return null;
 const approach=learningApproach[language];
 const linked=relatedResources[detail.id]??[];
 const icons={yutnori:Dices,"admiral-yi":ScrollText,"hangeul-party":MessagesSquare,"mock-trial":Landmark};
 return <section className="section detail-section">
    <aside className="class-sidebar" aria-label={copy.otherClasses}><SiteLink href="/classes">{copy.allClasses}</SiteLink>{current.classes.map(c=><SiteLink key={c.id} href={classUrl(c.id)} aria-current={c.id===classId?"page":undefined}>{c.name}<span>{c.focus}</span></SiteLink>)}</aside>
    <article className="class-detail-content"><span className="kicker">{copy.morning}</span>
     {admin?<><Field label="반 이름" value={detail.name} onChange={v=>editClass(classIndex,{name:v})}/><Field label="중심 학습 내용" value={detail.focus} onChange={v=>editClass(classIndex,{focus:v})}/><Field label="반 소개" value={detail.description} multiline onChange={v=>editClass(classIndex,{description:v})}/></>:<><h1>{detail.name}<span>{detail.focus}</span></h1><p className="detail-lead">{detail.description}</p></>}
     <div className="learning-block"><h2>{copy.skills}</h2>{admin?<Field label="항목마다 한 줄씩 입력" value={detail.skills.join("\n")} multiline onChange={v=>editClass(classIndex,{skills:v.split("\n")})}/>:<ul className="skill-list">{detail.skills.filter(Boolean).map((s,i)=><li key={i}>{s}</li>)}</ul>}</div>
     <div className="learning-block"><h2>{copy.goals}</h2>{admin?<Field label="학습 목표" value={detail.goals||""} multiline onChange={v=>editClass(classIndex,{goals:v})}/>:<p>{detail.goals}</p>}</div>
     <div className="learning-block"><h2>{copy.examples}</h2>{admin?<Field label="활동 예시" value={detail.activities||""} multiline onChange={v=>editClass(classIndex,{activities:v})}/>:<p>{detail.activities}</p>}</div>
     {linked.length>0&&<section className="class-linked-resources" aria-labelledby="class-resources-title"><h2 id="class-resources-title">{approach.linkedTitle}</h2><p>{approach.linkedIntro}</p><div className="class-linked-grid">{linked.map(id=>{const resource=resourceLearning[language].activities[id],Icon=icons[id];return <SiteLink className="class-resource-link" href={resourceAnchor(id)} key={id} data-linked-resource={id}><Icon size={22} aria-hidden="true"/><span><strong>{resource.title}</strong><small>{resource.purpose}</small></span><ArrowRight size={16} aria-hidden="true"/></SiteLink>})}</div><SiteLink className="philosophy-text-link" href="/resources">{approach.allResources}<ArrowRight size={16} aria-hidden="true"/></SiteLink></section>}
     <div className="class-time"><Clock3 size={19}/><span>{current.schedule}<br/>{current.location}<LocationLink label={copy.openGoogleMaps}/></span><SiteLink href="/schedule">{copy.schedule}<ArrowRight size={16}/></SiteLink></div>
    </article>
   </section>;
}
