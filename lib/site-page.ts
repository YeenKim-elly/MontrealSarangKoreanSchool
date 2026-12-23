export type SitePage="home"|"classes"|"class-detail"|"teachers"|"programs"|"about"|"schedule"|"gallery"|"resources"|"admissions";
export const classUrl=(id:string)=>"/classes/"+encodeURIComponent(id);
