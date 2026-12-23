"use client";
import {ArrowRight,BookOpen,Heart,Globe,Users,ScrollText,Compass} from "lucide-react";
import {SiteLink} from "@/lib/site-paths";
import {learningApproach,resourceAnchor} from "@/lib/learning-approach";
import type {ViewProps} from "../types";

const valueIcons=[Compass,BookOpen,Globe,Heart];
const practiceIcons=[BookOpen,ScrollText,Users];
export function PhilosophyPage({copy,language}:ViewProps){
 const a=learningApproach[language];
 const figures=[{id:"sejong",href:resourceAnchor("yutnori"),Icon:BookOpen,mark:"訓民正音"},{id:"yi",href:resourceAnchor("admiral-yi"),Icon:ScrollText,mark:"亂中日記"}];
 const practice=[{title:copy.classes,desc:a.features[0][2],href:"/classes"},{title:a.features[1][1],desc:a.features[2][2],href:"/resources"},{title:copy.programs,desc:a.features[3][2],href:"/programs"}];
 return <section className="section philosophy-section" aria-labelledby="philosophy-title">
  <header className="philosophy-hero"><span className="kicker">{copy.philosophy}</span><h1 id="philosophy-title">{a.heading}</h1><p>{a.lead}</p></header>
  <article className="philosophy-ideal" data-philosophy="hongik"><div className="ideal-symbol"><span lang="ko" aria-hidden="true">弘益人間</span><strong>{a.quote}</strong></div><div><h2>{a.ideal}</h2><p>{a.idealText}</p></div></article>
  <section className="philosophy-identity"><h2>{a.identity}</h2><p>{a.identityText}</p></section>
  <section className="philosophy-values" aria-labelledby="values-heading"><h2 id="values-heading">{a.valuesTitle}</h2><div className="philosophy-value-grid">{a.values.map(([title,text],i)=>{const Icon=valueIcons[i];return <article key={title}><Icon size={25} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>})}</div></section>
  <section className="philosophy-heroes" aria-labelledby="heroes-heading"><h2 id="heroes-heading">{a.heroesTitle}</h2><p>{a.heroesIntro}</p><div className="philosophy-hero-grid">{a.heroes.map(([name,value,description,link],i)=>{const f=figures[i],Icon=f.Icon;return <article key={f.id} data-historical-figure={f.id}><div className="historical-emblem"><Icon size={29} aria-hidden="true"/><span lang="ko" aria-hidden="true">{f.mark}</span></div><h3>{name}</h3><strong>{value}</strong><p>{description}</p><SiteLink className="philosophy-text-link" href={f.href}>{link}<ArrowRight size={16} aria-hidden="true"/></SiteLink></article>})}</div></section>
  <section className="philosophy-practice" aria-labelledby="practice-heading"><h2 id="practice-heading">{a.practice}</h2><p>{a.practiceText}</p><div className="philosophy-practice-grid">{practice.map((p,i)=>{const Icon=practiceIcons[i];return <SiteLink href={p.href} key={p.href}><Icon size={22} aria-hidden="true"/><h3>{p.title}</h3><p>{p.desc}</p><span className="philosophy-text-link">{a.more}<ArrowRight size={15} aria-hidden="true"/></span></SiteLink>})}</div></section>
  <p className="philosophy-closing">{a.closing}</p>
 </section>;
}
