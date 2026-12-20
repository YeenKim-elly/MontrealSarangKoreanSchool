import type {Language,ui} from "@/lib/site-language";
import type {SiteEditor} from "@/hooks/use-site-editor";

export type SiteCopy=(typeof ui)[Language];
export type ViewProps={editor:SiteEditor;copy:SiteCopy;language:Language};
