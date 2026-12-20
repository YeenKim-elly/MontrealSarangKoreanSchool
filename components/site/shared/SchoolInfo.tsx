"use client";
import {School,MapPin,Clock3,CalendarDays} from "lucide-react";
import type {ViewProps} from "../types";
import {Field} from "./Field";
import {LocationLink} from "./LocationLink";
export function SchoolInfo({editor,copy}:Pick<ViewProps,'editor'|'copy'>){
 const {current,admin,setField}=editor;
  return <div className="info-grid">{([
   [copy.affiliation,"affiliation",School],[copy.location,"location",MapPin],[copy.morning,"schedule",Clock3],[copy.academicYear,"yearStructure",CalendarDays]
  ] as const).map(([label,key,Icon])=><div key={key}><Icon/><div>{admin?<Field label={label} value={current[key]} onChange={v=>setField(key,v)}/>:<><span>{label}</span><strong>{current[key]}</strong>{key==="location"&&<LocationLink label={copy.openGoogleMaps}/>}</>}</div></div>)}</div>;
 }
