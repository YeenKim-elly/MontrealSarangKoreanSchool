"use client";
import {ArrowRight} from "lucide-react";
import {SiteLink} from "@/lib/site-paths";
import registration from "@/config/registration.json";

export function RegistrationButton({label,className}:{label:string;className?:string}){
 return <SiteLink className={className} href={registration.url} target="_blank" rel="noopener noreferrer">{label}<ArrowRight size={18}/></SiteLink>;
}
