"use client";
import {ArrowRight} from "lucide-react";
import {SiteLink} from "@/lib/site-paths";
import schoolLocation from "@/lib/school-location.json";
export function LocationLink({label}:{label:string}){
 return <SiteLink className="school-map-link" href={schoolLocation.mapsUrl} target="_blank" rel="noopener noreferrer"><span className="school-street-address">{schoolLocation.displayAddress}</span><span className="school-map-action">{label}<ArrowRight size={14} aria-hidden="true"/></span></SiteLink>;
}
