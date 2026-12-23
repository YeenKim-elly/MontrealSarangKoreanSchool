export type SitePage="home"|"classes"|"class-detail"|"teachers"|"programs"|"about"|"schedule"|"gallery"|"resources"|"admissions"|"teacher-history"|"philosophy";
export const classUrl=(id:string)=>"/classes/"+encodeURIComponent(id);
export const teacherHistoryUrl="/teachers/history";
export const philosophyUrl="/about/philosophy";
