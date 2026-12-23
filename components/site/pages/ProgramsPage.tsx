"use client";
import {ArrowRight,ScrollText,Trash2,Plus} from "lucide-react";
import {Field} from "../shared/Field";
import type {ViewProps} from "../types";
import {admissionsContent} from "@/lib/school-information";
import {resourceAnchor} from "@/lib/learning-approach";
import {resourceLearning} from "@/lib/learning-resources";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function ProgramsPage({editor,copy,language}:ViewProps){
 const fees=admissionsContent[language];
 const {current,draft,admin,textField,pageText,editProgram,setField}=editor;
 return <section className="section programs-section"><div className="program-intro"><span className="kicker">{copy.programs}</span>{admin?<>{textField("programsTitle","오후 프로그램 제목")}{textField("programsIntro","오후 프로그램 소개",true)}</>:<><h1>{pageText("programsTitle")}</h1><p>{pageText("programsIntro")}</p></>}<p className="program-closure-note afterschool-closure-note" data-afterschool-closure="true">{copy.afterschoolClosureNote}</p><div className="program-fee"><strong>{fees.afternoonCost}</strong><p>{fees.afternoonDetail}</p><SiteLink className="light-link" href="/admissions">{copy.admissions}<ArrowRight size={18}/></SiteLink></div><SiteLink className="light-link" href="/schedule">{copy.schedule}<ArrowRight size={18}/></SiteLink></div><div className="program-list">{current.programs.map((p,i)=><article id={"program-"+p.id} key={p.id}><i aria-hidden="true">{p.icon==="📜"?<ScrollText size={20} strokeWidth={1.5}/>:p.icon}</i>{admin?<div><Field label="프로그램 이름" value={p.name} onChange={v=>editProgram(i,{name:v})}/><Field label="프로그램 설명" value={p.description} multiline onChange={v=>editProgram(i,{description:v})}/><Field label="표시 문자" value={p.icon} onChange={v=>editProgram(i,{icon:v})}/><button className="danger" onClick={()=>{if(window.confirm(p.name+" 프로그램을 삭제할까요?"))setField("programs",draft.programs.filter((_,n)=>n!==i))}}><Trash2 size={16}/>삭제</button></div>:<div><h2>{p.name}</h2><p>{p.description}</p>{p.id==="history"&&<SiteLink className="philosophy-text-link program-resource-link" href={resourceAnchor("admiral-yi")}>{resourceLearning[language].activities["admiral-yi"].title}<ArrowRight size={16} aria-hidden="true"/></SiteLink>}</div>}</article>)}{admin&&<button className="add-button" onClick={()=>setField("programs",[...draft.programs,{id:crypto.randomUUID(),name:"새 프로그램",description:"",icon:"+"}])}><Plus size={17}/>프로그램 추가</button>}</div></section>;
}
