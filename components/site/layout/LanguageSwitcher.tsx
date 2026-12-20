"use client";
import {ChevronDown} from "lucide-react";
import {languagePath,languages,locales,type Language} from "@/lib/site-language";
import type {SiteCopy} from "../types";

export function LanguageSwitcher({copy,language,basePath,sectionPath}:{copy:SiteCopy;language:Language;basePath:string;sectionPath:string}){
 return <details className="language-switch">
    <summary aria-label={copy.language}>{language.toUpperCase()}<ChevronDown size={14} aria-hidden="true"/></summary>
    <nav aria-label={copy.language}>
     {locales.map(code=><a href={languagePath(basePath,code,sectionPath)} key={code} hrefLang={code} lang={code} aria-current={code===language?"true":undefined}>{languages[code]}</a>)}
    </nav>
   </details>;
}
