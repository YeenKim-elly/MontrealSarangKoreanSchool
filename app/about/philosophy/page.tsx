import {loadContent} from "../../../lib/load-content";
import SiteClient from "../../site-client";
import {pageMetadata} from "../../../lib/seo";
import {learningApproach} from "../../../lib/learning-approach";
export const dynamic="force-dynamic";
export async function generateMetadata(){
 const content=await loadContent();
 return pageMetadata(content,{path:"/about/philosophy/",title:learningApproach.ko.nav+" | "+content.schoolName,description:learningApproach.ko.meta});
}
export default async function Philosophy(){
 return <SiteClient initialContent={await loadContent()} page="philosophy"/>;
}
