"use client";
import {useEffect,useState} from "react";
import type {ClassInfo,Program,SiteContent,Teacher} from "@/lib/site-content";
import {Field} from "@/components/site/shared/Field";

export const clone=<T,>(v:T):T=>JSON.parse(JSON.stringify(v));

export function useSiteEditor(initialContent:SiteContent,staticMode:boolean){
 const [content,setContent]=useState(clone(initialContent)),[draft,setDraft]=useState(clone(initialContent));
 const [admin,setAdmin]=useState(false),[showLogin,setShowLogin]=useState(false),[password,setPassword]=useState(""),[message,setMessage]=useState(""),[saving,setSaving]=useState(false),[uploading,setUploading]=useState(false);
 const current=admin?draft:content;
 const dirty=admin&&JSON.stringify(content)!==JSON.stringify(draft);
 useEffect(()=>{if(staticMode)return;fetch("/api/admin/session",{cache:"no-store"}).then(r=>r.json()).then(d=>setAdmin(Boolean((d as {authenticated?:boolean}).authenticated))).catch(()=>{})},[]);
 useEffect(()=>{
  if(!dirty&&!uploading&&!saving)return;
  const before=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=""};
  const navigate=(e:MouseEvent)=>{
   const link=(e.target as Element)?.closest?.("a[href]");
   if(!link)return;
   if(uploading||saving){e.preventDefault();setMessage("저장 또는 사진 업로드가 끝난 뒤 이동해 주세요.");return;}
   if(!window.confirm("저장하지 않은 변경사항이 있습니다. 저장하지 않고 이동할까요?"))e.preventDefault();
  };
  window.addEventListener("beforeunload",before);document.addEventListener("click",navigate,true);
  return()=>{window.removeEventListener("beforeunload",before);document.removeEventListener("click",navigate,true)};
 },[dirty,uploading,saving]);
 useEffect(()=>{
  if(!showLogin)return;
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setShowLogin(false)};
  document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key);
 },[showLogin]);
 async function login(e:React.FormEvent){
  e.preventDefault();setMessage("");
  try{const r=await fetch("/api/admin/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({password})});
   if(r.ok){setAdmin(true);setShowLogin(false);setPassword("");setDraft(clone(content))}
   else setMessage("비밀번호를 확인해 주세요.");
  }catch{setMessage("연결하지 못했습니다. 다시 시도해 주세요.")}
 }
 async function logout(){
  if(dirty&&!window.confirm("저장하지 않은 내용을 취소하고 운영자 모드를 종료할까요?"))return;
  try{const r=await fetch("/api/admin/logout",{method:"POST"});if(!r.ok)throw new Error();setAdmin(false);setDraft(clone(content));setMessage("")}catch{setMessage("종료하지 못했습니다. 다시 시도해 주세요.")}
 }
 async function save(){
  setSaving(true);setMessage("");
  try{const r=await fetch("/api/content",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(draft)});
   if(!r.ok)throw new Error();setContent(clone(draft));setMessage("변경사항을 저장했습니다.");
  }catch{setMessage("저장하지 못했습니다. 수정 내용은 유지됩니다. 다시 시도해 주세요.")}
  finally{setSaving(false)}
 }
 const setField=(key:keyof SiteContent,value:unknown)=>setDraft(d=>({...d,[key]:value}));
 const editClass=(i:number,p:Partial<ClassInfo>)=>setDraft(d=>({...d,classes:d.classes.map((x,n)=>n===i?{...x,...p}:x)}));
 const editTeacher=(i:number,p:Partial<Teacher>)=>setDraft(d=>({...d,teachers:d.teachers.map((x,n)=>n===i?{...x,...p}:x)}));
 const editProgram=(i:number,p:Partial<Program>)=>setDraft(d=>({...d,programs:d.programs.map((x,n)=>n===i?{...x,...p}:x)}));
 const pageText=(key:string)=>current.pageText?.[key]||"";
 function textField(key:string,label:string,multiline=false){
  return <Field label={label} value={pageText(key)} multiline={multiline} onChange={v=>setDraft(d=>({...d,pageText:{...d.pageText,[key]:v}}))}/>;
 }
 async function uploadPhoto(i:number,file?:File){
  if(!file)return;setUploading(true);setMessage("");
  try{const form=new FormData();form.append("file",file);const r=await fetch("/api/upload",{method:"POST",body:form});const data=await r.json() as {error?:string;url?:string};
   if(!r.ok||!data.url)throw new Error(data.error||"사진을 올리지 못했습니다.");
   editTeacher(i,{photo:data.url});setMessage("사진을 올렸습니다. 모두 저장을 눌러 반영해 주세요.");
  }catch(error){setMessage(error instanceof Error?error.message:"사진을 올리지 못했습니다.")}
  finally{setUploading(false)}
 }
 return {content,draft,setDraft,admin,showLogin,setShowLogin,password,setPassword,message,setMessage,saving,uploading,current,dirty,login,logout,save,setField,editClass,editTeacher,editProgram,pageText,textField,uploadPhoto};
}

export type SiteEditor=ReturnType<typeof useSiteEditor>;
