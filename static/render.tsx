import React from "react";
import {renderToString} from "react-dom/server";
import SiteClient from "../app/site-client";
import {normalizeContent} from "../lib/site-content";
import {languagePath,locales,ui} from "../lib/site-language";
import {localizeContent} from "./localized-content";
import content from "./content.json";
import gallery from "./gallery.json";
export const data={...normalizeContent(content),gallery:gallery.photos};
export {languagePath,locales,ui,localizeContent};
export function render(props:any){return renderToString(<SiteClient {...props}/>)}
