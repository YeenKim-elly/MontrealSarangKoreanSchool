import {loadContent} from "../../../lib/load-content";
import SiteClient from "../../site-client";
import {pageMetadata} from "../../../lib/seo";
import {historyCopy} from "../../../lib/teacher-history";
export const dynamic="force-dynamic";
export async function generateMetadata(){
 const content=await loadContent();
 return {...pageMetadata(content,{path:"/teachers/history/",title:historyCopy.ko.nav+" | "+content.schoolName,description:historyCopy.ko.intro}),robots:{index:false,follow:true}};
}
export default async function TeacherHistory(){
 return <SiteClient initialContent={await loadContent()} page="teacher-history"/>;
}
