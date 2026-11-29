"use client";
import {createContext,useContext,forwardRef,type ComponentProps} from "react";
import {languagePath,type Language} from "./site-language";
export const SitePaths=createContext<{basePath:string;language:Language}>({basePath:"",language:"ko"});
function resolve(path:string|undefined,base:string,link=false){
 if(!path||!base||!path.startsWith("/")||path.startsWith("//"))return path;
 const [pathname,hash]=path.split("#");
 return base.replace(/\/$/,"")+pathname+(link&&!pathname.endsWith("/")&&!pathname.split("/").pop()?.includes(".")?"/":"")+(hash?"#"+hash:"");
}
export const SiteLink=forwardRef<HTMLAnchorElement,ComponentProps<"a">>(function SiteLink({href,...props},ref){
 const {basePath,language}=useContext(SitePaths);
 if(href?.startsWith("/")&&!href.startsWith("//")&&language!=="ko"){
  const [path,hash]=href.split("#");
  href=languagePath(basePath,language,path)+(hash?"#"+hash:"");
 }else href=resolve(href,basePath,true);
 return <a {...props} ref={ref} href={href}/>;
});
export function SiteImage({src,...props}:ComponentProps<"img">){return <img {...props} src={resolve(typeof src==="string"?src:undefined,useContext(SitePaths).basePath)}/>}
