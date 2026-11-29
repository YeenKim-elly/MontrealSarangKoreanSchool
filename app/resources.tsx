"use client";

import {useRef,useState} from "react";
import {Dices,Landmark,MessagesSquare,ScrollText} from "lucide-react";
import {SiteLink} from "../lib/site-paths";

const activities = [
 {id:"yutnori", title:"윷놀이", description:"윷을 던지고 말을 움직이는 전통 놀이", href:"https://sites.google.com/view/yutnoridomo/full-page-embed", embed:false, Icon:Dices},
 {id:"admiral-yi", title:"이순신 장군", description:"거북선과 학익진을 살펴보는 역사 체험", href:"https://yeenkim-elly.github.io/AdmiralYi/", embed:true, Icon:ScrollText},
 {id:"hangeul-party", title:"한글파티", description:"퀴즈로 함께 즐기는 한글 대잔치", href:"https://hangeulparty.netlify.app/", embed:true, Icon:MessagesSquare},
 {id:"mock-trial", title:"마음재판", description:"인물의 마음을 살펴보는 역할극 모의재판", href:"/activities/mock-trial.html", embed:true, Icon:Landmark},
];

type Activity = (typeof activities)[number];

export default function Resources({basePath}:{basePath:string}) {
 const [selected,setSelected] = useState<Activity | null>(null);
 const viewerHeading = useRef<HTMLHeadingElement>(null);

 return <section className="section resources-section" aria-labelledby="resources-title">
  <div className="section-head left">
   <h1 id="resources-title">자료실</h1>
   <p>놀이와 이야기로 배우는 한글학교 수업 활동을 골라 보세요.</p>
  </div>
  <ul className="resource-grid">
   {activities.map(activity => {
    const {id,title,description,href,embed,Icon} = activity;
    return <li key={id}>
     <SiteLink href={href} target="_blank" rel="noopener noreferrer"
      className={"resource-card"+(selected?.id===id?" selected":"")}
      aria-current={selected?.id===id?"true":undefined}
      onClick={event => {
       if (!embed || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
       event.preventDefault();
       setSelected(activity);
       requestAnimationFrame(() => viewerHeading.current?.focus());
      }}>
      <span className="resource-icon"><Icon size={26} aria-hidden="true"/></span>
      <strong>{title}</strong>
      <span className="resource-description">{description}</span>
      <span className="resource-action">{embed?"활동 열기":"새 탭에서 열기"}</span>
     </SiteLink>
    </li>;
   })}
  </ul>
  {selected&&<section className="resource-viewer" aria-labelledby="activity-title">
   <div className="resource-viewer-bar">
    <h2 id="activity-title" tabIndex={-1} ref={viewerHeading}>{selected.title}</h2>
    <SiteLink href={selected.href} target="_blank" rel="noopener noreferrer">새 탭에서 크게 보기</SiteLink>
   </div>
   <iframe key={selected.id} title={selected.title} allowFullScreen
    src={selected.href.startsWith("/")?basePath.replace(/\/$/,"")+selected.href:selected.href}/>
  </section>}
 </section>;
}
