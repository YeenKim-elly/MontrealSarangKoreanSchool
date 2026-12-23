"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import {SitePaths,SiteLink} from "../lib/site-paths";
import BookIntro from "./book-intro";
import Resources from "./resources";
import type {SiteContent} from "../lib/site-content";
import {ui,type Language} from "../lib/site-language";
import {classUrl,teacherHistoryUrl,philosophyUrl,type SitePage} from "../lib/site-page";
import {useSiteEditor} from "../hooks/use-site-editor";
import {Header} from "@/components/site/layout/Header";
import {Footer} from "@/components/site/layout/Footer";
import {EditBar,LoginDialog} from "@/components/site/layout/AdminControls";
import {HomePage} from "@/components/site/pages/HomePage";
import {ClassesPage} from "@/components/site/pages/ClassesPage";
import {ClassDetailPage} from "@/components/site/pages/ClassDetailPage";
import {TeachersPage} from "@/components/site/pages/TeachersPage";
import {GalleryPage} from "@/components/site/pages/GalleryPage";
import {ProgramsPage} from "@/components/site/pages/ProgramsPage";
import {AboutPage} from "@/components/site/pages/AboutPage";
import {SchedulePage} from "@/components/site/pages/SchedulePage";
import {AdmissionsPage} from "@/components/site/pages/AdmissionsPage";
import {TeacherHistoryPage} from "@/components/site/pages/TeacherHistoryPage";
import {PhilosophyPage} from "@/components/site/pages/PhilosophyPage";
export type {SitePage} from "../lib/site-page";
export default function SiteClient({initialContent,page="home",classId,staticMode=false,basePath="",language="ko"}:{staticMode?:boolean;basePath?:string;initialContent:SiteContent;page?:SitePage;classId?:string;language?:Language}){
 const copy=ui[language];
 const sectionPath=page==="home"?"/":page==="class-detail"&&classId?classUrl(classId):page==="teacher-history"?teacherHistoryUrl:page==="philosophy"?philosophyUrl:"/"+page;
 const editor=useSiteEditor(initialContent,staticMode);
 const {current,admin,showLogin}=editor;
 const [introVisible,setIntroVisible]=useState(page==="home");
 const [introMounted,setIntroMounted]=useState(false);
 const [introRun,setIntroRun]=useState(0);
 const mainRef=useRef<HTMLElement>(null),replayRef=useRef<HTMLButtonElement>(null);
 const completeIntro=useCallback(()=>setIntroVisible(false),[]);
 useEffect(()=>setIntroMounted(true),[]);
 useEffect(()=>{if(page==="home"&&!introVisible&&introMounted){(introRun>0?replayRef.current:mainRef.current)?.focus({preventScroll:true})}},[page,introVisible,introMounted,introRun]);
 const detail=current.classes.find(c=>c.id===classId);
 const view={editor,copy,language};
 return <SitePaths value={{basePath,language}}>
  {page==="home"&&<noscript><style>{".book-intro{display:none!important}"}</style></noscript>}
  {introVisible&&<BookIntro key={introRun} schoolName={current.schoolName} title={current.heroTitle} language={language} onComplete={completeIntro}/>}
  <main ref={mainRef} tabIndex={-1} inert={introVisible&&introMounted}>
  <SiteLink href="#page-content" className="skip-link">{copy.skipContent}</SiteLink>
  <Header {...view} page={page} staticMode={staticMode} basePath={basePath} sectionPath={sectionPath}/>
  {admin&&<EditBar editor={editor}/>}
  <div id="page-content" tabIndex={-1} className={"page-body page-"+page}>
   {page!=="home"&&<div className="breadcrumb"><SiteLink href="/">{copy.home}</SiteLink><span>/</span>{page==="class-detail"?<><SiteLink href="/classes">{copy.classes}</SiteLink><span>/</span><span>{detail?.name}</span></>:page==="teacher-history"?<><SiteLink href="/teachers">{copy.teachers}</SiteLink><span>/</span><span>{copy["teacher-history"]}</span></>:page==="philosophy"?<><SiteLink href="/about">{copy.about}</SiteLink><span>/</span><span>{copy.philosophy}</span></>:<span>{copy[page]}</span>}</div>}
   {page==="resources"&&<Resources basePath={basePath} language={language}/>}
  {page==="home"&&<HomePage {...view}/>}
  {page==="classes"&&<ClassesPage {...view}/>}
  {page==="class-detail"&&<ClassDetailPage {...view} classId={classId}/>}
  {page==="teachers"&&<TeachersPage {...view}/>}
  {page==="teacher-history"&&<TeacherHistoryPage {...view}/> }
  {page==="gallery"&&<GalleryPage {...view}/>}
  {page==="programs"&&<ProgramsPage {...view}/>}
  {page==="about"&&<AboutPage {...view}/>}
  {page==="philosophy"&&<PhilosophyPage {...view}/>}
  {page==="schedule"&&<SchedulePage {...view}/>}
  {page==="admissions"&&<AdmissionsPage {...view}/>}
  </div>
  <Footer {...view} page={page} replayRef={replayRef} onReplay={()=>{window.scrollTo({top:0,behavior:"instant"});setIntroRun(n=>n+1);setIntroVisible(true)}}/>
  {showLogin&&<LoginDialog editor={editor}/>}
  </main></SitePaths>;
}
