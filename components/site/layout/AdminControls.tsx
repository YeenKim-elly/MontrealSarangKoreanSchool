"use client";
import {Save,LockKeyhole,X} from "lucide-react";
import {clone,type SiteEditor} from "@/hooks/use-site-editor";

export function EditBar({editor}:{editor:SiteEditor}){
 const {dirty,message,saving,uploading,setDraft,content,setMessage,save}=editor;
 return <div className="editbar"><span>{dirty?"저장하지 않은 변경사항이 있습니다.":"운영자 모드 · 이 페이지의 내용을 수정할 수 있습니다."}</span><span className="edit-actions"><em role="status">{message}</em><button className="secondary" disabled={saving||uploading} onClick={()=>{setDraft(clone(content));setMessage("")}}>되돌리기</button><button onClick={save} disabled={saving||uploading}><Save size={16}/>{saving?"저장 중…":uploading?"사진 업로드 중…":"모두 저장"}</button></span></div>;
}
export function LoginDialog({editor}:{editor:SiteEditor}){
 const {setShowLogin,login,password,setPassword,message}=editor;
 return <div className="modal-backdrop" onMouseDown={()=>setShowLogin(false)}><form className="login-card" role="dialog" aria-modal="true" aria-labelledby="login-title" onSubmit={login} onMouseDown={e=>e.stopPropagation()}><button type="button" className="close" aria-label="로그인 창 닫기" onClick={()=>setShowLogin(false)}><X/></button><div className="lock"><LockKeyhole/></div><h2 id="login-title">운영자 모드</h2><p>기존 운영자 비밀번호를 입력해 주세요.</p><label>비밀번호<input autoFocus autoComplete="current-password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/></label>{message&&<span className="error" role="alert">{message}</span>}<button type="submit">운영자 모드 시작</button></form></div>;
}
