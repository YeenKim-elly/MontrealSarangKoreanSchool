"use client";
import {ArrowLeft,BookOpen,Users,GraduationCap,Palette} from "lucide-react";
import {SiteLink} from "@/lib/site-paths";
import {historyCopy,historyRoles,type HistoryRole,type HistoryDate,type TeacherHistoryRecord} from "@/lib/teacher-history";
import rawRecords from "@/config/teacher-history.json";
import {linkedInProfile,LinkedInIcon} from "../shared/LinkedInIcon";
import type {ViewProps} from "../types";

// The public archive intentionally starts with no records.
// Never import an internal roster; publish individually verified and approved entries only.
const records: TeacherHistoryRecord[]=rawRecords;
const icons={regular:GraduationCap,assistant:Users,afterschool:Palette};
function dateLabel(date:HistoryDate|undefined,unknown:string){
 return date?.year?String(date.year)+(date.month?"."+String(date.month).padStart(2,"0"):""):unknown;
}
function dateSort(date:HistoryDate|undefined){return date?.year?date.year*100+(date.month??0):0;}
export function TeacherHistoryPage({copy,language}:ViewProps){
 const h=historyCopy[language];
 function table(role:HistoryRole,items:TeacherHistoryRecord[],status?:"current"|"former"){
  const sorted=[...items].sort((a,b)=>status==="current"?dateSort(b.start)-dateSort(a.start):dateSort(b.end)-dateSort(a.end)||dateSort(b.start)-dateSort(a.start));
  return <div className="history-table-wrap">
   <table className="staff-history-table" aria-label={h[role]+(status?" · "+h[status]:"")}>
    <colgroup><col className="history-name-col"/><col className="history-period-col"/><col className="history-profile-col"/></colgroup>
    <thead><tr><th scope="col">{h.name}</th><th scope="col">{h.period}</th><th scope="col">{h.profile}</th></tr></thead>
    <tbody>{sorted.length?sorted.map(record=>{
     const profile=linkedInProfile(record.linkedin);
     return <tr key={record.id} data-history-record="true"><th scope="row" lang="ko">{record.name}</th><td className="history-period">{dateLabel(record.start,h.unknown)} – {record.status==="current"?h.present:dateLabel(record.end,h.unknown)}</td><td>{profile?<a className="teacher-linkedin" href={profile} target="_blank" rel="noopener noreferrer" aria-label={record.name+" · "+copy.linkedinProfile}><LinkedInIcon/></a>:<span aria-hidden="true">—</span>}</td></tr>;
    }):<tr><td colSpan={3} className="history-empty">{h.empty}</td></tr>}</tbody>
   </table>
  </div>;
 }
 return <section className="section staff-history-section" aria-labelledby="staff-history-heading">
  <div className="staff-history-hero"><div><span className="kicker">{copy["teacher-history"]}</span><h1 id="staff-history-heading">{h.heading}</h1><p>{h.intro}</p></div><div className="staff-history-emblem" aria-hidden="true"><BookOpen size={52} strokeWidth={1.25}/></div></div>
  <p className="staff-history-note">{h.note}</p>
  <div className="staff-history-groups">{historyRoles.map(role=>{
   const Icon=icons[role],items=records.filter(r=>r.role===role);
   return <section className="staff-history-group" data-history-role={role} key={role} aria-labelledby={"history-"+role}><div className="staff-history-group-head"><Icon size={22} aria-hidden="true"/><h2 id={"history-"+role}>{h[role]}</h2></div>{items.length?(["current","former"] as const).map(status=>{const filtered=items.filter(r=>r.status===status);return filtered.length?<div className="history-status-group" key={status}><h3>{h[status]}</h3>{table(role,filtered,status)}</div>:null;}):table(role,[])}</section>;
  })}</div>
  <SiteLink className="staff-history-return" href="/teachers"><ArrowLeft size={17} aria-hidden="true"/>{h.return}</SiteLink>
 </section>;
}
