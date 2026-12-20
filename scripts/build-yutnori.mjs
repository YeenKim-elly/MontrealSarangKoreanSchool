import {compile} from 'tailwindcss';
import {createRequire} from 'node:module';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const require=createRequire(import.meta.url);
export async function buildYutnori(root){
 const folder=resolve(root,'public/activities');
 const html=await readFile(resolve(folder,'yutnori.html'),'utf8');
 const theme=await readFile(require.resolve('tailwindcss/theme.css'),'utf8');
 const preflight=await readFile(require.resolve('tailwindcss/preflight.css'),'utf8');
 // Include utility names from the HTML AND dynamic classes in the inline game engine.
 const candidates=[...new Set(html.match(/[A-Za-z0-9_!@:%#./-]+(?:\[[^\]\r\n]+\])?/g)||[])].filter(s=>s.length<180);
 const compiler=await compile('@layer theme, base, components, utilities;\n@layer theme{'+theme+'}\n@layer base{'+preflight+'}\n@layer utilities{@tailwind utilities;}');
 const css=compiler.build(candidates);
 if(!css.includes('.hidden')||!css.includes('.opacity-85')||!css.includes('.shadow-\\[0_16px_0_\\#0f172a\\]'))throw Error('Incomplete Yutnori utilities');
 await writeFile(resolve(folder,'yutnori-utilities.css'),css);
 console.log('Built self-hosted Yutnori styles:',css.length,'characters');
}
