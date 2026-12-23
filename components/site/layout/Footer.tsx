"use client";
import type {RefObject} from "react";
import {RotateCcw} from "lucide-react";
import {SiteImage,SiteLink} from "@/lib/site-paths";
import type {SitePage} from "@/lib/site-page";
import type {ViewProps} from "../types";
import {LocationLink} from "../shared/LocationLink";
import identity from "@/config/school-identity.json";

export function Footer({editor,copy,language,page,replayRef,onReplay}:Pick<ViewProps,'editor'|'copy'|'language'>&{page:SitePage;replayRef:RefObject<HTMLButtonElement|null>;onReplay:()=>void}){
 const {current,admin,textField,pageText}=editor;
 return <footer><SiteImage src="/logo.png" alt=""/><div><strong>{current.schoolName}</strong><span>{current.affiliation}</span><span className="footer-school-status" data-school-identity="true">{identity[language].summary}</span><LocationLink label={copy.openGoogleMaps}/><SiteLink className="footer-admissions" href="/admissions">{copy.admissions}</SiteLink></div>{admin&&page==="about"?textField("footerText","하단 문구"):<p>{pageText("footerText")}</p>}{page==="home"&&<button ref={replayRef} className="replay-intro" type="button" onClick={onReplay}><RotateCcw size={15}/>{copy.replayIntro}</button>}</footer>;
}
