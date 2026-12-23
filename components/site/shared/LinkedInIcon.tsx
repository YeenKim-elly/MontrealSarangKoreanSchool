export function linkedInProfile(value?:string):string|null{
 if(!value)return null;
 try{
  const url=new URL(value.trim());
  if(url.protocol!=="https:"||url.username||url.password||url.port||!["linkedin.com","www.linkedin.com"].includes(url.hostname)&&!/^[a-z]{2}\.linkedin\.com$/.test(url.hostname)||!/^\/in\/[A-Za-z0-9_-]+\/?$/.test(url.pathname))return null;
  return "https://www.linkedin.com"+url.pathname.replace(/\/$/,"");
 }catch{return null;}
}
export function LinkedInIcon(){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="23" height="23"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 18.5H5V9h3v9.5ZM6.5 7.6a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 18.5h-3v-5.2c0-1.3-.5-1.9-1.5-1.9-1.2 0-1.8.8-1.8 2.1v5H9.8V9h2.8v1.3A3.4 3.4 0 0 1 15.5 9c2.3 0 3.5 1.4 3.5 4v5.5Z"/></svg>;}
