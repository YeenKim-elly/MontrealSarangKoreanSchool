import type {Metadata} from "next";
import {env} from "cloudflare:workers";
import type {SiteContent} from "./site-content";
import schoolLocation from "./school-location.json";
import identity from "../config/school-identity.json";

export function siteOrigin(){
 const fallback="https://sarang-hangeul-school.yeen0528.chatgpt.site";
 try{const url=new URL(env.PUBLIC_SITE_URL||fallback);return url.protocol==="https:"?url.origin:fallback}catch{return fallback}
}

export function pageMetadata(content:SiteContent,{path="/",title,description}:{path?:string;title?:string;description?:string}={}):Metadata {
 const name=content.schoolName;
 const pageTitle=title||`몬트리올 한글학교 | ${name}`;
 const summary=description||identity.ko.meta;
 const origin=siteOrigin();
 return {
  metadataBase:new URL(origin),title:pageTitle,description:summary,
  alternates:{canonical:new URL(path,origin).href},
  robots:{index:true,follow:true},
  openGraph:{type:"website",locale:"ko_KR",siteName:name,title:pageTitle,description:summary,url:new URL(path,origin).href,images:[{url:"/logo.png",width:1254,height:1254,type:"image/png",alt:name}]},
  twitter:{card:"summary",title:pageTitle,description:summary,images:["/logo.png"]},
  ...(env.GOOGLE_SITE_VERIFICATION?{verification:{google:env.GOOGLE_SITE_VERIFICATION}}:{}),
 };
}

export function schoolStructuredData(content:SiteContent){
 const origin=siteOrigin();
 return {
  "@context":"https://schema.org","@type":"School","@id":origin+"/#school",
  name:content.schoolName,alternateName:["사랑 한글학교","몬트리올 사랑한글학교"],url:origin,
  description:identity.ko.meta,logo:origin+"/logo.png",image:origin+"/images/sarang-ink-hero.webp",
  address:schoolLocation.address,
  location:{"@type":"Place",name:"Montréal Sarang Church",address:schoolLocation.address,hasMap:schoolLocation.mapsUrl},
 };
}
