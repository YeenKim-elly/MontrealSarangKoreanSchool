import type {ClassInfo, SiteContent} from "../../lib/site-content";

type ClassCopy = Required<Omit<ClassInfo, "id">>;
export type Translation = Omit<SiteContent, "classes"|"teachers"|"programs"|"gallery"> & {
 classes: Record<string, ClassCopy>;
 programmes: Record<string, [name: string, description: string]>;
 roles: Record<string, string>;
 bios: Record<string, string>;
 photos: Record<string, [alt: string, caption: string]>;
};
