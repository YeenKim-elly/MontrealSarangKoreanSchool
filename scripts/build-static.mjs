import {build} from 'vite';
import {buildYutnori} from './build-yutnori.mjs';
import react from '@vitejs/plugin-react';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile,mkdir,rm} from 'node:fs/promises';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),out=resolve(root,'docs');
// Keep the configured custom domain when rebuilding the output directory.
let domain='';
try{domain=(await readFile(resolve(out,'CNAME'),'utf8')).trim()}catch(error){if(error.code!=='ENOENT')throw error}
if(domain&&!/^[a-z0-9.-]+$/i.test(domain))throw new Error('Invalid CNAME');
const base=domain?'/':'/MontrealSarangKoreanSchool/';
const origin=domain?'https://'+domain:'https://yeenkim-elly.github.io';
const common={configFile:false,root,base,plugins:[react()],resolve:{alias:{'@':root}}};
await buildYutnori(root);
await build({...common,publicDir:false,build:{ssr:resolve(root,'static/render.tsx'),outDir:resolve(root,'.static-render'),emptyOutDir:true}});
await build({...common,build:{outDir:out,emptyOutDir:true,rollupOptions:{input:resolve(root,'static/index.html')}}});
if(domain)await writeFile(resolve(out,'CNAME'),domain+'\n');
const {render,data,languagePath,locales,ui,localizeContent}=await import('../.static-render/render.js');
const template=await readFile(resolve(out,'static/index.html'),'utf8');
const sections=['about','teachers','gallery','schedule','classes','programs','resources','admissions'];
const routes=[['','home'],...sections.map(section=>[section,section]),['teachers/history','teacher-history'],...data.classes.map(c=>['classes/'+c.id,'class-detail',c.id])];
const pageUrl=(language,path)=>origin+languagePath(base,language,path);
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const homeTitles={"ko":"몬트리올 한글학교 | 사랑한글학교","en":"Korean Language School in Montréal | Sarang Korean School","fr":"Cours de coréen à Montréal | École de coréen Sarang"};
const homeDescriptions={"ko":"몬트리올 사랑교회 소속 사랑한글학교입니다. 0–4반과 성인반 한글 수업, 방과후 프로그램, 등록 안내 및 학습 자료를 제공합니다.","en":"Sarang Korean School in Montréal offers Korean language classes for levels 0–4 and adults, after-school programmes, registration information and learning resources.","fr":"L’École de coréen Sarang à Montréal propose des cours de coréen pour les niveaux 0 à 4 et les adultes, des activités parascolaires, des renseignements sur l’inscription et des ressources pédagogiques."};
const schoolLocation=JSON.parse(await readFile(resolve(root,'lib/school-location.json'),'utf8'));
const siteNames=["몬트리올 사랑한글학교","Sarang Korean School","École de coréen Sarang"];
for(const language of locales){
 const initialContent=localizeContent(data,language);
 for(const [path,page,classId] of routes){
  const props={initialContent,page,classId,language,staticMode:true,basePath:base};
  const url=pageUrl(language,path), classInfo=initialContent.classes.find(c=>c.id===classId);
  const {schoolName,heroText,affiliation,schedule,pageText}=initialContent;
  const title=classInfo?`${classInfo.name} · ${classInfo.focus} | ${schoolName}`:page==='home'?homeTitles[language]:`${ui[language][page]} | ${schoolName}`;
  const description=page==='home'?homeDescriptions[language]:(classInfo?.description || pageText?.[page+'Intro'] || (page==='resources'?ui[language].resourcesIntro:page==='admissions'?ui[language].admissionsIntro:page==='teacher-history'?ui[language].teacherHistoryIntro:`${heroText} ${affiliation}. ${schedule}`));
  const schema={'@context':'https://schema.org','@type':'EducationalOrganization',name:schoolName,url:pageUrl(language,''),description,inLanguage:language,logo:origin+base+'logo.png',address:schoolLocation.address,location:{'@type':'Place',name:'Montréal Sarang Church',address:schoolLocation.address,hasMap:schoolLocation.mapsUrl},parentOrganization:{'@type':'Organization',name:'몬트리올 사랑교회',url:schoolLocation.churchUrl}};
  const alternate=[...locales,'x-default'].map(code=>`<link rel="alternate" hreflang="${code}" href="${pageUrl(code==='x-default'?'ko':code,path)}">`).join('');
  const websiteSchema=page==='home'&&language==='ko'?{'@context':'https://schema.org','@type':'WebSite',name:schoolName,alternateName:siteNames,url:pageUrl('ko','')}:null;
  const websiteTag=websiteSchema?`<script type="application/ld+json">${JSON.stringify(websiteSchema).replaceAll('<','\\u003c')}</script>`:'';
  const head=`<title>${escape(title)}</title><meta name="description" content="${escape(description)}">${page==='teacher-history'?'<meta name="robots" content="noindex,follow">':''}<link rel="canonical" href="${url}">${alternate}<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><link rel="icon" type="image/png" sizes="96x96" href="${origin+base}favicon.png"><link rel="apple-touch-icon" href="${origin+base}logo.png"><meta property="og:site_name" content="${escape(schoolName)}"><meta property="og:image" content="${origin+base}logo.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1254"><meta property="og:image:height" content="1254"><meta property="og:image:alt" content="${escape(schoolName)}"><meta name="twitter:card" content="summary"><meta name="twitter:image" content="${origin+base}logo.png"><meta property="og:type" content="website"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>${websiteTag}`;
  const html=template.replace('<html lang="ko">',`<html lang="${language}">`).replace('<!--head-->',()=>head).replace('<!--app-->',()=>render(props)).replace('<!--props-->',()=>`<script type="application/json" id="site-props">${JSON.stringify(props).replaceAll('<','\\u003c')}</script>`);
  const folder=resolve(out,language==='ko'?'':language,path);
  await mkdir(folder,{recursive:true});await writeFile(resolve(folder,'index.html'),html);
 }
}
await rm(resolve(out,'static'),{recursive:true});await writeFile(resolve(out,'.nojekyll'),'');
await writeFile(resolve(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${origin+base}sitemap.xml\n`);
await writeFile(resolve(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${locales.flatMap(code=>routes.filter(([,page])=>page!=='teacher-history').map(([path])=>`<url><loc>${pageUrl(code,path)}</loc></url>`)).join('')}</urlset>`);
await writeFile(resolve(out,'404.html'),`<!doctype html><html lang="ko"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>페이지를 찾을 수 없습니다</title><h1>페이지를 찾을 수 없습니다</h1><a href="${base}">사랑한글학교 홈으로</a></html>`);
console.log(`Built ${locales.length * routes.length} static pages in docs/`);
