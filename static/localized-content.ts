import {teacherRank, type SiteContent} from "../lib/site-content";
import type {Language} from "../lib/site-language";
import {en} from "./locales/en";
import {fr} from "./locales/fr";

export function localizeContent(base: SiteContent, language: Language): SiteContent {
 if (language === "ko") return base;
 const {classes, programmes, roles, bios, photos, ...school} = language === "en" ? en : fr;
 return {
  ...base, ...school,
  classes: base.classes.map(c => ({...c, ...classes[c.id]})),
  teachers: [...base.teachers].sort((a,b) => teacherRank(a.role)-teacherRank(b.role))
   .map(t => ({...t, role: roles[t.role] ?? t.role, bio: bios[t.id] ?? t.bio})),
  programs: base.programs.map(p => {
   const translated = programmes[p.id];
   return translated ? {...p, name: translated[0], description: translated[1]} : p;
  }),
  gallery: base.gallery.map(p => {
   const translated = photos[p.src.match(/traditional-games-(\d+)\.webp$/)?.[1] ?? ""];
   return translated ? {...p, alt: translated[0], caption: translated[1]} : p;
  }),
 };
}
