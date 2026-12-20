"use client";
import {ImagePlus} from "lucide-react";
import type {ViewProps} from "../types";
import {SiteLink,SiteImage} from "@/lib/site-paths";

export function GalleryPage({editor,copy}:ViewProps){
 const {current,pageText}=editor;
 return <section className="section gallery-section">
    <div className="section-head left"><span className="kicker">{copy.gallery}</span><h1>{pageText("galleryTitle")}</h1><p>{pageText("galleryIntro")}</p></div>
    {current.gallery.length?<div className="gallery-grid">{current.gallery.map(photo=><figure className="gallery-card" key={photo.id}><SiteImage src={photo.src} alt={photo.alt} loading="lazy"/>{photo.caption&&<figcaption>{photo.caption}</figcaption>}</figure>)}</div>:<div className="gallery-empty"><ImagePlus/><h2>{copy.galleryPending}</h2><p>{copy.gallerySoon}</p></div>}
   </section>;
}
