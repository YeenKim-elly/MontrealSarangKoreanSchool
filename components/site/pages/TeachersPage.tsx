"use client";
import {ImagePlus,Users,Trash2,Plus} from "lucide-react";
import {teacherRank,type Teacher} from "@/lib/site-content";
import {Field} from "../shared/Field";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

function linkedInProfile(value?:string):string|null{
 if(!value)return null;
 try{
  const url=new URL(value.trim());
  if(url.protocol!=="https:"||url.username||url.password||url.port||!["linkedin.com","www.linkedin.com"].includes(url.hostname)&&!/^[a-z]{2}\.linkedin\.com$/.test(url.hostname)||!/^\/in\/[A-Za-z0-9_-]+\/?$/.test(url.pathname))return null;
  return "https://www.linkedin.com"+url.pathname.replace(/\/$/,"");
 }catch{return null;}
}

export function TeachersPage({editor,copy,language}:ViewProps){
 const {current,draft,admin,uploading,saving,editTeacher,uploadPhoto,setField,textField,pageText}=editor;
 function teacherCard(t:Teacher,i:number){
  const linkedin=linkedInProfile(t.linkedin);
  return <article className="teacher-card" key={t.id}><div className="teacher-photo">
   {t.photo?<SiteImage src={t.photo} alt={t.name+" · "+copy.photoOf}/>:<Users size={42} aria-label={copy.noPhoto}/>}
   {admin&&<label className="photo-button"><ImagePlus size={16}/>{uploading?"업로드 중…":"사진 선택"}<input disabled={uploading||saving} type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>uploadPhoto(i,e.target.files?.[0])}/></label>}
  </div><div>{admin?<><Field label="이름·호칭" value={t.name} onChange={v=>editTeacher(i,{name:v})}/><Field label="직책·담당 반" value={t.role} onChange={v=>editTeacher(i,{role:v})}/><Field label="간단한 소개" value={t.bio} multiline onChange={v=>editTeacher(i,{bio:v})}/><Field label="LinkedIn 프로필 주소" value={t.linkedin??""} onChange={v=>editTeacher(i,{linkedin:v})}/><button type="button" className="danger" onClick={()=>{if(window.confirm(t.name+" 소개를 삭제할까요? 저장 전에는 되돌릴 수 있습니다."))setField("teachers",draft.teachers.filter((_,n)=>n!==i))}}><Trash2 size={15}/>소개 삭제</button></>:<><span>{t.role}</span><h3 lang="ko" className="teacher-name">{t.name}{linkedin&&<a className="teacher-linkedin" href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={t.name+" · "+copy.linkedinProfile}><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="23" height="23"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 18.5H5V9h3v9.5ZM6.5 7.6a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 18.5h-3v-5.2c0-1.3-.5-1.9-1.5-1.9-1.2 0-1.8.8-1.8 2.1v5H9.8V9h2.8v1.3A3.4 3.4 0 0 1 15.5 9c2.3 0 3.5 1.4 3.5 4v5.5Z"/></svg></a>}</h3>{t.bio&&<p>{t.bio}</p>}</>}</div></article>;
 }
 const isLeader=(t:Teacher)=>t.role==="교장"||t.role==="교감"||t.id==="principal"||t.id==="vice-principal";
 const teachers=current.teachers.map((t,i)=>({t,i})).filter(({t})=>admin||t.name!=="선생님 이름").sort((a,b)=>language==="ko"?teacherRank(a.t.role)-teacherRank(b.t.role)||a.i-b.i:0);
 return <section className="section teachers-section">
    <div className="section-head left"><span className="kicker">{copy.teachers}</span>{admin?<>{textField("teachersTitle","교직원 페이지 제목")}{textField("teachersIntro","교직원 페이지 소개",true)}</>:<><h1>{pageText("teachersTitle")}</h1><p>{pageText("teachersIntro")}</p></>}</div>
    <h2 className="group-heading">{copy.leadership}</h2><div className="teacher-grid leadership-grid">{teachers.filter(({t})=>isLeader(t)).sort((a,b)=>(a.t.role==="교장"?0:1)-(b.t.role==="교장"?0:1)).map(({t,i})=>teacherCard(t,i))}</div>
    <h2 className="group-heading">{copy.instructors}</h2><div className="teacher-grid">{teachers.filter(({t})=>!isLeader(t)).map(({t,i})=>teacherCard(t,i))}</div>
    {!teachers.some(({t})=>!isLeader(t))&&<p className="empty-note">{copy.teachersPending}</p>}
    {admin&&<button className="add-button" disabled={uploading||saving} onClick={()=>setField("teachers",[...draft.teachers,{id:crypto.randomUUID(),name:"새 선생님",role:"담당 교사",bio:""}])}><Plus size={17}/>교직원 추가</button>}
   </section>;
}
