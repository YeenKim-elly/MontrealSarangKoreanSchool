"use client";
import {School,MapPin,Clock3,CalendarDays} from "lucide-react";
import type {ViewProps} from "../types";
import {Field} from "./Field";
import {LocationLink} from "./LocationLink";
import {AfterschoolSchedule} from "./AfterschoolSchedule";

export function SchoolInfo({editor,copy}:Pick<ViewProps,'editor'|'copy'>){
 const {current,admin,setField}=editor;
 const rows=[
  [copy.affiliation,"affiliation",School],
  [copy.location,"location",MapPin],
  [copy.morning,"schedule",Clock3],
  [copy.academicYear,"yearStructure",CalendarDays]
 ] as const;
 const card=([label,key,Icon]:(typeof rows)[number])=><div key={key} data-info={key} className={key==="yearStructure"?"school-year-card":undefined}><Icon/><div>{admin?<Field label={label} value={current[key]} onChange={v=>setField(key,v)}/>:<><span>{label}</span><strong>{current[key]}</strong>{key==="location"&&<LocationLink label={copy.openGoogleMaps}/>}</>}</div></div>;
 return <div className="info-grid">{rows.slice(0,3).map(card)}<AfterschoolSchedule copy={copy}/>{rows.slice(3).map(card)}</div>;
}
