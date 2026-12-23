"use client";
import type {ReactNode} from "react";
import {ChevronDown,LockKeyhole,LogOut,Menu as MenuIcon} from "lucide-react";
import {DropdownMenu,DropdownMenuTrigger,DropdownMenuContent,DropdownMenuItem} from "@/components/ui/dropdown-menu";
import {Sheet,SheetTrigger,SheetContent,SheetHeader,SheetTitle,SheetDescription} from "@/components/ui/sheet";
import {SiteLink,SiteImage} from "@/lib/site-paths";
import {classUrl,teacherHistoryUrl,philosophyUrl,type SitePage} from "@/lib/site-page";
import type {ViewProps} from "../types";
import {LanguageSwitcher} from "./LanguageSwitcher";

function Menu({label,children,active=false}:{label:string;children:ReactNode;active?:boolean}){
 return <DropdownMenu><DropdownMenuTrigger className={"nav-trigger"+(active?" selected":"")}>{label}<ChevronDown size={16}/></DropdownMenuTrigger><DropdownMenuContent className="site-dropdown" align="start" sideOffset={10}>{children}</DropdownMenuContent></DropdownMenu>;
}
function MenuLink({href,children}:{href:string;children:ReactNode}){
 return <DropdownMenuItem asChild><SiteLink href={href}>{children}</SiteLink></DropdownMenuItem>;
}

export function Header({editor,copy,language,page,staticMode,basePath,sectionPath}:ViewProps&{page:SitePage;staticMode:boolean;basePath:string;sectionPath:string}){
 const {current,admin,saving,uploading,logout,setMessage,setShowLogin}=editor;
 return <header className={"topbar"+(staticMode?" has-language-switch":"")}>
   <SiteLink className="brand" href="/"><SiteImage src="/logo.png" alt=""/><span>{current.schoolName}</span></SiteLink>
   <nav className="desktop-nav" aria-label={copy.mainMenu}>
    <SiteLink href="/" className={"home-link"+(page==="home"?" selected":"")} aria-current={page==="home"?"page":undefined}>{copy.home}</SiteLink>
    <Menu label={copy.about} active={["about","philosophy","teachers","teacher-history","schedule","gallery"].includes(page)}>
     <MenuLink href="/about">{copy.about}</MenuLink><MenuLink href={philosophyUrl}>{copy.philosophy}</MenuLink><MenuLink href="/teachers">{copy.teachers}</MenuLink><MenuLink href={teacherHistoryUrl}>{copy["teacher-history"]}</MenuLink><MenuLink href="/gallery">{copy.gallery}</MenuLink><MenuLink href="/schedule">{copy.schedule}</MenuLink>
    </Menu>
    <Menu label={copy.classes} active={page==="classes"||page==="class-detail"}>
     <MenuLink href="/classes">{copy.allClasses}</MenuLink>
     {current.classes.map(c=><MenuLink key={c.id} href={classUrl(c.id)}><span>{c.name}</span><small>{c.focus}</small></MenuLink>)}
    </Menu>
    <Menu label={copy.programs} active={page==="programs"}>
     <MenuLink href="/programs">{copy.programs}</MenuLink>
     {current.programs.map(p=><MenuLink key={p.id} href={"/programs#program-"+encodeURIComponent(p.id)}>{p.name}</MenuLink>)}
    </Menu>
    <SiteLink href="/admissions" className={"home-link admissions-nav"+(page==="admissions"?" selected":"")} aria-current={page==="admissions"?"page":undefined}>{copy.admissions}</SiteLink>
    <SiteLink href="/resources" className={"home-link"+(page==="resources"?" selected":"")} aria-current={page==="resources"?"page":undefined}>{copy.resources}</SiteLink>
   </nav>
   <div className="header-actions">
   {staticMode&&<LanguageSwitcher copy={copy} language={language} basePath={basePath} sectionPath={sectionPath}/>}
   {!staticMode&&(admin?<button className="admin-pill active" aria-label="운영자 종료" disabled={saving||uploading} onClick={logout}><LogOut size={15}/><span>운영자 종료</span></button>:<button className="admin-pill" aria-label="운영자 모드 열기" onClick={()=>{setMessage("");setShowLogin(true)}}><LockKeyhole size={15}/><span>운영자</span></button>)}
   <Sheet><SheetTrigger asChild><button type="button" className="mobile-menu-button" aria-label={copy.menu}><MenuIcon size={23}/></button></SheetTrigger><SheetContent className="mobile-navigation" side="right"><SheetHeader><SheetTitle>{current.schoolName}</SheetTitle><SheetDescription>{copy.menuDescription}</SheetDescription></SheetHeader><nav className="mobile-links" aria-label={copy.mobileMenu}><SiteLink href="/">{copy.home}</SiteLink><div><span>{copy.about}</span><SiteLink href="/about">{copy.about}</SiteLink><SiteLink href={philosophyUrl} aria-current={page==="philosophy"?"page":undefined}>{copy.philosophy}</SiteLink><SiteLink href="/teachers">{copy.teachers}</SiteLink><SiteLink href={teacherHistoryUrl} className="mobile-history-link" aria-current={page==="teacher-history"?"page":undefined}>{copy["teacher-history"]}</SiteLink><SiteLink href="/gallery">{copy.gallery}</SiteLink><SiteLink href="/schedule">{copy.schedule}</SiteLink></div><div><span>{copy.morning}</span><SiteLink href="/classes">{copy.allClasses}</SiteLink>{current.classes.map(c=><SiteLink key={c.id} className="mobile-class-link" href={classUrl(c.id)}><span>{c.name}</span><small>{c.focus}</small></SiteLink>)}</div><div><span>{copy.programs}</span><SiteLink href="/programs">{copy.programs}</SiteLink></div><SiteLink href="/admissions" aria-current={page==="admissions"?"page":undefined}>{copy.admissions}</SiteLink><SiteLink href="/resources" aria-current={page==="resources"?"page":undefined}>{copy.resources}</SiteLink></nav></SheetContent></Sheet>
   </div>
  </header>;
}
