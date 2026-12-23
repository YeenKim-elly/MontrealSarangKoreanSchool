import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
const dir=resolve(process.argv[2]||'docs');
const baseline=process.argv[3]?resolve(process.argv[3]):null;
const data=JSON.parse(await readFile(new URL('../static/content.json',import.meta.url),'utf8'));
const registration=JSON.parse(await readFile(new URL('../config/registration.json',import.meta.url),'utf8'));
const identity=JSON.parse(await readFile(new URL('../config/school-identity.json',import.meta.url),'utf8'));
const location=JSON.parse(await readFile(new URL('../lib/school-location.json',import.meta.url),'utf8'));
const afternoon=JSON.parse(await readFile(new URL('../config/afterschool-schedule.json',import.meta.url),'utf8'));
const languages=['ko','en','fr'];
const routes=['','about','teachers','gallery','schedule','classes','programs','resources','admissions','teachers/history','about/philosophy',...data.classes.map(c=>'classes/'+c.id)];
const expected=languages.flatMap(lang=>routes.map(route=>[lang==='ko'?'':lang,route,'index.html'].filter(Boolean).join('/'))).sort();
async function list(dir,prefix=''){
 const items=await readdir(join(dir,prefix),{withFileTypes:true});
 const paths=[];
 for(const item of items){
  const path=prefix?prefix+'/'+item.name:item.name;
  if(item.isDirectory())paths.push(...await list(dir,path));
  else if(item.name==='index.html')paths.push(path);
 }
 return paths.sort();
}
const actual=await list(dir);
assert.deepEqual(actual,expected,'Route set changed');
const read=(root,file)=>readFile(join(root,file),'utf8');
const origin='https://school.sarangchurch.ca';
const canon=path=>origin+'/'+path.replace(/index\.html$/,'');
const unescape=s=>s.replaceAll('&amp;','&');
function normalize(html){
 return html.replace(/<!--\s*-->/g,'')
   .replace(/radix-_R_[a-zA-Z0-9_-]+/g,'radix-REACT-ID')
   .replace(/\/assets\/[^"'\s<>]+\.(js|css)(?=["'])/g,'/assets/BUNDLE.$1');
}
for(const file of expected){
 const html=await read(dir,file),lang=file.startsWith('en/')?'en':file.startsWith('fr/')?'fr':'ko';
 assert.ok(html.includes('<html lang="'+lang+'"'),file+' lang');
 assert.ok(html.includes('<link rel="canonical" href="'+canon(file)+'">'),file+' canonical');
 assert.ok(html.includes('href="'+origin+'/favicon.png"'),file+' favicon');
 assert.ok(html.includes('name="description"'),file+' description');
 for(const language of [...languages,'x-default'])assert.ok(html.includes('hreflang="'+language+'"'),file+' alternate '+language);
 const raw=html.match(/<script type="application\/json" id="site-props">([\s\S]*?)<\/script>/);
 assert.ok(raw,file+' hydration props');
 const props=JSON.parse(raw[1]);
 assert.equal(props.language,lang,file+' props language');
 assert.equal(props.staticMode,true,file+' static mode');
 assert.ok(html.includes(location.displayAddress),file+' address');
 assert.ok(unescape(html).includes(location.mapsUrl),file+' map');
 assert.ok(html.includes('"@type":"PostalAddress"'),file+' structured address');
 assert.equal(props.initialContent.affiliation,identity[lang].affiliation,file+' correct school status');
 assert.equal(props.initialContent.aboutText,identity[lang].about,file+' school registration and government support');
 assert.ok(html.includes(identity[lang].summary),file+' visible school identity');
 assert.ok(html.includes(identity[lang].meta),file+' structured school description');
 assert.ok(!html.includes('"parentOrganization"'),file+' no unconfirmed parent organization');
 for(const old of ['몬트리올 사랑교회 소속','Part of Montréal Sarang Church','Rattachée à l’Église Sarang de Montréal'])assert.ok(!html.includes(old),file+' no misleading affiliation');
 const admissionsPath=(lang==='ko'?'':'/'+lang)+'/admissions/';
 assert.ok(html.includes('href="'+admissionsPath+'"'),file+' admissions navigation');
 if(props.page==='admissions'){
  assert.ok(html.includes('href="'+registration.url+'"'),file+' application form');
  assert.ok(html.includes('data-morning-fee="free"')&&html.includes('data-fee-reference="2026-fall"'),file+' confirmed free morning and dated reference fees');
  assert.ok(html.includes('class="admissions-faq"'),file+' admissions FAQ');
 }
 if(props.page==='resources'){
  assert.ok(html.includes('href="'+(lang==='ko'?'':'/'+lang)+'/about/philosophy/"'),file+' learning philosophy link');
  for(const id of ['yutnori','admiral-yi','hangeul-party','mock-trial'])assert.ok(html.includes('id="resource-'+id+'"'),file+' stable resource anchor '+id);
  for(const id of ['yutnori','admiral-yi','hangeul-party','mock-trial']){
   const card=html.match(new RegExp('data-resource="'+id+'"[\\s\\S]*?</article>'))?.[0]||'';
   for(const field of ['purpose','audience','method'])assert.ok(card.includes('data-learning-field="'+field+'"'),file+' '+id+' '+field);
  }
 }
 if(['home','about','schedule','programs','admissions'].includes(props.page)){
  const closureByLanguage={"ko":"학기 중 매월 첫째 주일에는 오후 방과후 수업만 휴강하며, 오전 정규 한글 수업은 정상적으로 진행됩니다.","en":"During the school term, only afternoon programmes are cancelled on the first Sunday of each month. Regular morning Korean classes continue as scheduled.","fr":"Pendant les sessions scolaires, seules les activités parascolaires de l’après-midi sont suspendues le premier dimanche de chaque mois. Les cours réguliers de coréen du matin ont lieu comme prévu."};
  assert.ok(html.includes('data-afterschool-closure="true"'),file+' explicit afternoon-only closure note');
  assert.ok(html.includes(closureByLanguage[lang]),file+' morning classes remain scheduled');
  assert.ok(!html.includes('매월 첫째 주일은 휴강입니다.'),file+' ambiguous closure note removed');
 }
 if(props.page==='home'){
  for(const id of ['levels','teacher-developed','interactive','afterschool'])assert.ok(html.includes('data-learning-highlight="'+id+'"'),file+' visible education highlight '+id);
  assert.ok(html.includes('href="'+(lang==='ko'?'':'/'+lang)+'/about/philosophy/"'),file+' philosophy link');
  const hours=html.match(/<div class="home-hours">([\s\S]*?)<\/div>/)?.[1]||'';
  for(const t of [afternoon.schoolDayStart,afternoon.periods[afternoon.periods.length-1].end])assert.ok(hours.includes('>'+t+'</time>'),file+' school operating time '+t);
 }
 if(props.page==='teachers'){
  assert.ok(html.includes('href="'+(lang==='ko'?'':'/'+lang)+'/teachers/history/"'),file+' history link');
  const links=[...html.matchAll(/<a class="teacher-linkedin" href="([^"]+)"/g)].map(m=>m[1]);
  const expectedLinks=data.teachers.filter(t=>t.linkedin).map(t=>t.linkedin).sort();
  assert.deepEqual(links.sort(),expectedLinks,file+' professional profile links');
  assert.ok(!html.includes('<span>LinkedIn</span>'),file+' icon-only LinkedIn links');
  for(const url of expectedLinks)assert.ok(url.startsWith('https://www.linkedin.com/in/'),file+' approved LinkedIn host');
 }
 if(props.page==='teacher-history'){
  assert.ok(html.includes('<meta name="robots" content="noindex,follow">'),file+' unfinished archive noindex');
  assert.ok(html.includes('id="staff-history-heading"'),file+' archive heading');
  for(const role of ['regular','assistant','afterschool'])assert.ok(html.includes('data-history-role="'+role+'"'),file+' archive group '+role);
  assert.equal((html.match(/class="staff-history-table"/g)||[]).length,3,file+' three empty tables');
  assert.equal((html.match(/class="history-empty"/g)||[]).length,3,file+' three empty states');
  assert.ok(!html.includes('data-history-record="true"'),file+' no roster records published');
  assert.ok(html.includes('href="'+(lang==='ko'?'':'/'+lang)+'/teachers/"'),file+' parent teachers link');
  for(const language of languages)assert.ok(html.includes('href="'+(language==='ko'?'':'/'+language)+'/teachers/history/"'),file+' language switching to nested archive '+language);
 }
 if(props.page==='philosophy'){
  assert.ok(html.includes('data-philosophy="hongik"')&&html.includes('弘益人間'),file+' Hongik Ingan');
  assert.ok(html.includes('data-historical-figure="sejong"')&&html.includes('data-historical-figure="yi"'),file+' historical figures');
  assert.ok(html.includes('1997')&&html.includes('2013'),file+' UNESCO documentary heritage');
  for(const id of ['yutnori','admiral-yi'])assert.ok(html.includes('href="'+(lang==='ko'?'':'/'+lang)+'/resources/#resource-'+id+'"'),file+' philosophy linked resource '+id);
  assert.ok(!html.includes('name="robots" content="noindex'),file+' philosophy indexable');
 }
 if(props.page==='class-detail'&&props.classId!=='class-0'){
  assert.ok(html.includes('data-linked-resource='),file+' class-related learning resources');
 }
 if(props.page==='about'){
  assert.ok(html.includes('href="'+(lang==='ko'?'':'/'+lang)+'/about/philosophy/"'),file+' philosophy subpage');
  assert.ok(html.includes('class="school-history"')||html.includes('section school-history'),file+' documented history');
  assert.ok(!html.includes('class="history-note"')&&!html.includes('class="history-source"')&&!html.includes('opengovca.com/charity/'),file+' no public history footnote or source link');
  assert.equal((html.match(/class="history-year"/g)||[]).length,2,file+' two school history milestones');
  assert.ok(html.includes('class="history-year">2000</div>'),file+' preserve 2000 educational history');
  assert.ok(!html.includes('class="history-year">2018</div>'),file+' remove 2018 milestone');
  const historyTitle={ko:'2000년부터 이어진 한국어 교육',en:'A Korean language education tradition since 2000',fr:'Une tradition d’enseignement du coréen depuis 2000'}[lang];
  assert.ok(html.includes(historyTitle),file+' school-owned history heading');
  assert.ok(html.includes('class="about-illustration"'),file+' illustration');
  assert.ok(html.includes('src="/images/sarang-learning-illustration.webp"'),file+' illustration image');
  assert.ok(!html.includes('class="about-mark"'),file+' old icon still present');
  await readFile(join(dir,'images/sarang-learning-illustration.webp'));
 }
 if(['schedule','about'].includes(props.page)){
  assert.ok(html.includes('data-school-registration="true"')&&html.includes(identity[lang].registrationAuthority),file+' registration authority');
  assert.ok(html.includes('data-school-support="true"')&&html.includes(identity[lang].supportAuthority),file+' operational support authority');
  const order=['affiliation','location','schedule','afterschool','yearStructure'];
  const indices=order.map(key=>html.indexOf('data-info="'+key+'"'));
  assert.ok(indices.every((v,i)=>v>=0&&(i===0||v>indices[i-1])),file+' school info order');
  assert.ok(html.includes('id="afterschool-schedule-heading"'),file+' afternoon timetable');
  for(const period of afternoon.periods){
   for(const t of [period.start,period.end])assert.ok(html.includes('<time dateTime="'+t+'">'+t+'</time>')||html.includes('<time datetime="'+t+'">'+t+'</time>'),file+' afternoon time '+t);
  }
 }
 for(const m of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)){
  await readFile(join(dir,m[1].slice(1)));
 }
 if(baseline){
  const old=await read(baseline,file);
  const a=normalize(old),b=normalize(html);
  if(a!==b){
   let i=0;while(i<Math.min(a.length,b.length)&&a[i]===b[i])i++;
   throw new Error(file+' SSR markup differs at '+i+'\nBEFORE: '+a.slice(Math.max(0,i-60),i+160)+'\nAFTER: '+b.slice(Math.max(0,i-60),i+160));
  }
 }
}
const yut=await read(dir,'activities/yutnori.html');
assert.ok(yut.includes('yutnori-content.js')&&yut.includes('yutnori-cards.js')&&yut.includes('Quiz.drawCards(chanceCards())'),'Yutnori expanded content wiring');
assert.ok(yut.includes('royalRetirementUsed')&&yut.includes('CardContent.resolveCapture')&&yut.includes('legendary-card'),'Yutnori strategic powers and legendary lifecycle');
assert.ok(yut.includes('id="quiz-difficulty"')&&!yut.includes('HANGUL_QUIZZES[Math.floor')&&!yut.includes('sort(() => Math.random() - 0.5)'),'Yutnori difficulty and unbiased shuffle');
for(const asset of ['yutnori-content.js','yutnori-cards.js'])assert.ok((await read(dir,'activities/'+asset)).length>1000,asset+' missing');
assert.ok(!yut.includes('cdn.tailwindcss.com'),'Yutnori still depends on CDN');
assert.ok(yut.includes('yutnori-utilities.css')&&yut.includes('yutnori-layout.css'),'Yutnori local CSS links');
assert.ok(yut.includes('class="board-slot"')&&yut.includes('id="game-log-dialog"'),'Yutnori responsive layout');
assert.ok(yut.indexOf('id="yut-sticks-stage"')>yut.indexOf('id="yut-board-svg"')&&yut.indexOf('id="yut-sticks-stage"')<yut.indexOf('<!-- /board-slot -->'),'Yutnori toss must be inside board');
assert.ok(yut.includes("tossStage.dataset.phase = 'rolling'")&&yut.includes('hideBoardToss'),'Yutnori toss lifecycle');
assert.ok(yut.includes('yutnori-chance.js')&&yut.includes('Chance.timing.settleMs')&&yut.includes('Chance.finishTurn'),'Yutnori chance charge and toss timing');
const chanceModule=await read(dir,'activities/yutnori-chance.js');
assert.ok(chanceModule.includes('turnsPerChance=5,capacity=3,speed=.9')&&chanceModule.includes('const initial=1;'),'Yutnori local chance module');
assert.ok((await read(dir,'activities/yutnori-utilities.css')).includes('.hidden'),'Yutnori CSS missing');
assert.ok((await read(dir,'activities/yutnori-layout.css')).includes('.game-layout'),'Yutnori layout CSS missing');
const files=['CNAME','robots.txt','sitemap.xml','google56cd4103f64c9f4b.html','logo.png','favicon.png'];
for(const file of files){
 const bytes=await readFile(join(dir,file));
 assert.ok(bytes.length>0,file+' missing');
 if(baseline)assert.deepEqual(bytes,await readFile(join(baseline,file)),file+' changed');
}
const sitemap=await read(dir,'sitemap.xml');
const sitemapExpected=expected.filter(path=>!path.endsWith('teachers/history/index.html'));
for(const path of sitemapExpected)assert.ok(sitemap.includes('<loc>'+canon(path)+'</loc>'),'Missing sitemap entry '+path);
for(const path of expected.filter(path=>path.endsWith('teachers/history/index.html')))assert.ok(!sitemap.includes('<loc>'+canon(path)+'</loc>'),'Unfinished archive must stay out of sitemap');
assert.equal((sitemap.match(/<loc>/g)||[]).length,sitemapExpected.length);
console.log('PASS: '+expected.length+' localized pages, SEO, registration, location, and assets'+(baseline?' — SSR equivalent to baseline':''));
