"use client";
import {ArrowRight} from "lucide-react";
import {SiteLink} from "@/lib/site-paths";
import registration from "@/config/registration.json";

export function RegistrationButton({label,className,direct=false}:{label:string;className?:string;direct?:boolean}){
 return <SiteLink className={className} href={direct?registration.url:"/admissions"} target={direct?"_blank":undefined} rel={direct?"noopener noreferrer":undefined}>{label}<ArrowRight size={18}/></SiteLink>;
}
