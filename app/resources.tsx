"use client";

import {useEffect,useRef,useState} from "react";
import {Dices,Landmark,MessagesSquare,ScrollText} from "lucide-react";
import {ui,type Language} from "../lib/site-language";
import {resourceLearning} from "../lib/learning-resources";
import {learningApproach} from "../lib/learning-approach";
import {SiteLink} from "../lib/site-paths";
import {philosophyUrl} from "../lib/site-page";

const activities = [
 {id:"yutnori", title:"윷놀이", description:"윷을 던지고 말을 움직이는 전통 놀이", href:"/activities/yutnori.html", embed:true, Icon:Dices},
 {id:"admiral-yi", title:"이순신 장군", description:"거북선과 학익진을 살펴보는 역사 체험", href:"https://yeenkim-elly.github.io/AdmiralYi/", embed:true, Icon:ScrollText},
 {id:"hangeul-party", title:"한글파티", description:"퀴즈로 함께 즐기는 한글 대잔치", href:"https://hangeulparty.netlify.app/", embed:true, Icon:MessagesSquare},
 {id:"mock-trial", title:"마음재판", description:"인물의 마음을 살펴보는 역할극 모의재판", href:"/activities/mock-trial.html", embed:true, Icon:Landmark},
];

type Activity = (typeof activities)[number];

export default function Resources({basePath,language}:{basePath:string;language:Language}) {
 const [selected,setSelected] = useState<Activity | null>(null);
 const viewerHeading = useRef<HTMLHeadingElement>(null);
 const gameDialog = useRef<HTMLDialogElement>(null);
 const launchLink = useRef<HTMLAnchorElement|null>(null);
 const isYutnori = selected?.id==="yutnori";
 useEffect(()=>{
  if(!isYutnori)return;
  const dialog=gameDialog.current;
  if(!dialog)return;
  if(!dialog.open)dialog.showModal();
  const previousOverflow=document.body.style.overflow;
  document.body.style.overflow="hidden";
  return()=>{document.body.style.overflow=previousOverflow;};
 },[isYutnori]);
 const copy=ui[language];
 const learning=resourceLearning[language];
 const activityHref=(href:string)=>href.startsWith("/")?basePath.replace(/\/$/,"")+href:href;

 return <section className="section resources-section" aria-labelledby="resources-title">
  <div className="section-head left">
   <span className="kicker">{learning.heading}</span><h1 id="resources-title">{copy.resources}</h1>
   <p>{copy.resourcesIntro} {learning.intro} {copy.activityLanguage}</p>
   <SiteLink href={philosophyUrl} className="philosophy-text-link resources-philosophy-link">{learningApproach[language].philosophyAction}<span aria-hidden="true">→</span></SiteLink>
  </div>
  <ul className="resource-grid">
   {activities.map(original => {
    const educational=learning.activities[original.id as keyof typeof learning.activities];
    const activity={...original,title:educational.title,description:educational.description};
    const {id,href,embed,Icon,title,description} = activity;
    return <li key={id}>
     <article id={"resource-"+id} className={"resource-card"+(selected?.id===id?" selected":"")} data-resource={id}>
      <div className="resource-card-head"><span className="resource-icon"><Icon size={26} aria-hidden="true"/></span><div><span className="resource-category">{educational.category}</span><h2>{title}</h2></div></div>
      <p className="resource-description">{description}</p>
      <dl className="resource-learning-details"><div data-learning-field="purpose"><dt>{learning.purpose}</dt><dd>{educational.purpose}</dd></div><div data-learning-field="audience"><dt>{learning.audience}</dt><dd>{educational.audience}</dd></div><div data-learning-field="method"><dt>{learning.method}</dt><dd>{educational.method}</dd></div></dl>
     <a href={activityHref(href)} target="_blank" rel="noopener noreferrer"
      className="resource-action"
      aria-current={selected?.id===id?"true":undefined} aria-label={title+" · "+copy.openActivity}
      onClick={event => {
       if (!embed || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
       event.preventDefault();
       launchLink.current=event.currentTarget;
       setSelected(activity);
       if(activity.id!=="yutnori")requestAnimationFrame(() => viewerHeading.current?.focus());
      }}>
      {embed?copy.openActivity:copy.openTab}<span aria-hidden="true">→</span>
     </a></article>
    </li>;
   })}
  </ul>
  {selected&&isYutnori&&<dialog className="resource-game-dialog" ref={gameDialog} aria-labelledby="resource-game-title" onClose={()=>{setSelected(null);requestAnimationFrame(()=>launchLink.current?.focus({preventScroll:true}));}}>
   <div className="resource-game-bar"><strong id="resource-game-title">{selected.title}</strong><a href={activityHref(selected.href)} target="_blank" rel="noopener noreferrer">{language==="ko"?"새 탭":language==="en"?"New tab":"Nouvel onglet"}</a><button type="button" onClick={()=>gameDialog.current?.close()} aria-label={language==="ko"?"게임 닫기":language==="en"?"Close game":"Fermer le jeu"}>{language==="ko"?"닫기":language==="en"?"Close":"Fermer"} ✕</button></div>
   <iframe title={selected.title} allowFullScreen src={activityHref(selected.href)}/>
  </dialog>}
  {selected&&!isYutnori&&<section className="resource-viewer" aria-labelledby="activity-title">
   <div className="resource-viewer-bar">
    <h2 id="activity-title" tabIndex={-1} ref={viewerHeading}>{selected.title}</h2>
    <a href={activityHref(selected.href)} target="_blank" rel="noopener noreferrer">{copy.openLarge}</a>
   </div>
   <iframe key={selected.id} title={selected.title} allowFullScreen
    src={activityHref(selected.href)}/>
  </section>}
 </section>;
}
