"use client";
import {ArrowRight} from "lucide-react";
import {RegistrationButton} from "../shared/RegistrationButton";
import {SchoolInfo} from "../shared/SchoolInfo";
import {AfterschoolSchedule} from "../shared/AfterschoolSchedule";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function SchedulePage({editor,copy}:ViewProps){
 const {admin,textField,pageText}=editor;
 return <section className="section schedule-section"><div className="section-head left"><span className="kicker">{copy.schedule}</span>{admin?<>{textField("scheduleTitle","운영 안내 제목")}{textField("scheduleIntro","운영 안내 소개",true)}</>:<><h1>{pageText("scheduleTitle")}</h1><p>{pageText("scheduleIntro")}</p></>}</div><div className="class-registration schedule-registration"><div><strong>{copy.registration}</strong><span>{copy.registrationHelp}</span></div><RegistrationButton label={copy.registerNow}/></div><SchoolInfo editor={editor} copy={copy}/><AfterschoolSchedule copy={copy}/><div className="schedule-links"><SiteLink href="/classes"><strong>{copy.morning}</strong><span>{copy.classesSummary}</span><ArrowRight/></SiteLink><SiteLink href="/programs"><strong>{copy.programs}</strong><span>{copy.programsSummary}</span><ArrowRight/></SiteLink></div></section>;
}
