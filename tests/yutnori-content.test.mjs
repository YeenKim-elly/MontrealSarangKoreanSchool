import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const context={};for(const file of ['yutnori-content.js','yutnori-cards.js','yutnori-chance.js'])runInNewContext(readFileSync(new URL('../public/activities/'+file,import.meta.url),'utf8'),context);
const Q=context.YutContent, Cards=context.YutCards, Chance=context.YutChance;
const plain=x=>JSON.parse(JSON.stringify(x));
test('150 unique, answer-keyed questions, 50 at each level',()=>{
 assert.equal(Q.questions.length,150);
 assert.equal(new Set(Q.questions.map(q=>q.id)).size,150);
 assert.equal(new Set(Q.questions.map(q=>q.q)).size,150);
 for(const l of ['beginner','intermediate','advanced'])assert.equal(Q.questions.filter(q=>q.level===l).length,50);
 for(const q of Q.questions){assert.equal(q.opt.length,2);assert.notEqual(q.opt[0],q.opt[1]);assert.ok(q.opt[q.ans]&&q.exp&&q.q.includes('□'));}
});
test('no repeats in selected deck, shuffled answers retain exact correct key',()=>{
 for(const [level,n] of [['mixed',150],['beginner',50],['intermediate',50],['advanced',50]]){
  const deck=Q.createDeck(level),seen=new Set(),positions=new Set();let last;
  for(let i=0;i<n;i++){const q=deck.next();assert.ok(!seen.has(q.id));seen.add(q.id);positions.add(q.ans);assert.ok(level==='mixed'||q.level===level);assert.equal(q.opt[q.ans],Q.questions.find(x=>x.id===q.id).opt[0]);last=q.id;}
  assert.equal(seen.size,n);assert.notEqual(deck.next().id,last);assert.equal(positions.size,2);
 }
});
function fixture(){return {currentTurn:'P1',cardPowers:Cards.createPowers(),royalRetirementUsed:false,pieces:{P1:[{id:0,nodeId:8,route:'outer',carrying:[0],finished:false},{id:1,nodeId:null,route:'outer',carrying:[1],finished:false}],P2:[{id:0,nodeId:12,route:'outer',carrying:[0],finished:false}]},scores:{P1:1,P2:2},pendingMoves:[{steps:1},{steps:5}],canToss:false,chances:Chance.create()};}
function cards(s,rng=()=>.1){return Cards.createCards(s,{calculateDestination:p=>({isGoal:p.nodeId===19}),declareVictory:()=>{},rng,now:()=>123});}
test('twenty-one distinct cards, exact 12/4/4/1 category split, four unique draws',()=>{
 const c=cards(fixture());assert.equal(c.length,21);assert.equal(new Set(c.map(x=>x.id)).size,21);
 for(const [category,n] of [['good',12],['bad',4],['mixed',4],['legendary',1]])assert.equal(c.filter(x=>x.category===category).length,n);
 for(let i=0;i<100;i++){const d=Q.drawCards(c);assert.equal(d.length,4);assert.equal(new Set(d.map(x=>x.id)).size,4);}
});
test('Fisher-Yates deterministic boundary cases and approximately balanced positions',()=>{
 assert.deepEqual(plain(Q.shuffle([0,1,2,3],()=>.9999)),[0,1,2,3]);
 assert.deepEqual(plain(Q.shuffle([0,1,2,3],()=>0)),[1,2,3,0]);
 let seed=7351;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const counts=Array.from({length:4},()=>Array(21).fill(0)),c=cards(fixture());
 for(let i=0;i<20000;i++)Q.drawCards(c,rng).forEach((card,p)=>counts[p][c.findIndex(x=>x.id===card.id)]++);
 for(const row of counts)for(const n of row)assert.ok(n>800&&n<1200,'biased position '+n);
});
test('all card effects execute; credit and scores stay bounded, valid movement queue',()=>{
 for(const id of cards(fixture()).map(c=>c.id))for(const rng of [()=>.1,()=>.9]){const s=fixture();const outcome=cards(s,rng).find(c=>c.id===id).effect();assert.equal(typeof outcome,'string');assert.ok(s.chances.remaining.P1>=0&&s.chances.remaining.P1<=3);assert.ok(s.chances.progress.P1>=0&&s.chances.progress.P1<5);assert.ok(s.scores.P1>=0&&s.scores.P1<=4);assert.ok(s.pendingMoves.every(m=>Number.isInteger(m.steps)&&m.steps>=1&&m.steps<=5));}
});
test('legendary retirement awards exactly one point, globally at most once',()=>{
 const s=fixture();const award=cards(s).find(c=>c.category==='legendary');
 assert.ok(award);award.effect();
 assert.equal(s.scores.P1,2);assert.equal(s.pieces.P1[1].finished,true);
 assert.equal(s.royalRetirementUsed,true);assert.equal(cards(s).length,20);
 s.currentTurn='P2';assert.ok(!cards(s).some(c=>c.category==='legendary'));
 award.effect();assert.equal(s.scores.P2,2);
 assert.equal(cards(fixture()).length,21);
});
test('legendary retirement removes exactly one passenger when only a stack remains',()=>{
 const s=fixture();s.pieces.P1[0].carrying=[0,1];s.pieces.P1[1].finished=true;s.pieces.P1[1].owner='P1';s.pieces.P1[0].owner='P1';
 cards(s).find(c=>c.category==='legendary').effect();
 assert.equal(s.scores.P1,2);assert.equal(s.pieces.P1[0].finished,false);assert.deepEqual(plain(s.pieces.P1[0].carrying),[0]);assert.equal(s.pieces.P1[1].route,'finished');
 assert.equal(Cards.releaseCapturedPieces(s,[s.pieces.P1[0]]),1);assert.equal(s.pieces.P1[1].finished,true);
});
test('shield precedes capture pass, each power consumed only once',()=>{
 const s=fixture();cards(s).find(c=>c.id==='capture_pass').effect();
 s.cardPowers.P2.shield=true;
 assert.equal(Cards.resolveCapture(s,'P1','P2'),'shield');assert.equal(s.cardPowers.P1.capturePass,true);
 assert.equal(Cards.resolveCapture(s,'P1','P2'),'pass');assert.equal(s.cardPowers.P1.capturePass,false);
 assert.equal(Cards.resolveCapture(s,'P1','P2'),'normal');
 cards(s).find(c=>c.id==='royal_shield').effect();
 assert.equal(s.cardPowers.P1.shield,true);
 assert.equal(Cards.resolveCapture(s,'P2','P1'),'shield');assert.equal(s.cardPowers.P1.shield,false);
});
test('relay builds valid stack and capture returns both members',()=>{
 const s=fixture();s.pieces.P1.forEach(p=>p.owner='P1');
 cards(s).find(c=>c.id==='waiting_relay').effect();
 assert.deepEqual(plain(s.pieces.P1[0].carrying),[0,1]);
 assert.equal(s.pieces.P1[1].finished,true);
 assert.equal(Cards.releaseCapturedPieces(s,[s.pieces.P1[0]]),2);
 assert.ok(s.pieces.P1.every(p=>!p.finished&&p.nodeId===null&&p.carrying.length===1));
});
test('safe swap exchanges routes, express departure starts one waiting piece',()=>{
 const s=fixture();cards(s).find(c=>c.id==='position_swap').effect();
 assert.equal(s.pieces.P1[0].nodeId,12);assert.equal(s.pieces.P2[0].nodeId,8);
 cards(s).find(c=>c.id==='express_departure').effect();assert.equal(s.pieces.P1[1].nodeId,3);
});
test('safe warp/backsteps never collide; max credits cannot bank extra progress',()=>{
 const s=fixture();s.pieces.P2[0].nodeId=22;
 cards(s).find(c=>c.id==='center_warp').effect();assert.equal(s.pieces.P1[0].nodeId,8);
 s.pieces.P2[0].nodeId=7;cards(s).find(c=>c.id==='ink_stain').effect();assert.equal(s.pieces.P1[0].nodeId,8);
 s.chances.remaining.P1=2;s.chances.progress.P1=4;cards(s).find(c=>c.id==='bonus_chance').effect();assert.equal(s.chances.remaining.P1,3);assert.equal(s.chances.progress.P1,0);
});
test('actual game wiring: shared deck for both quiz paths, shuffled cards, mandatory result and restart',()=>{
 const html=readFileSync(new URL('../public/activities/yutnori.html',import.meta.url),'utf8');
 assert.equal((html.match(/const q = drawQuiz\(\)/g)||[]).length,2);
 assert.ok(html.includes('Quiz.drawCards(chanceCards())'));
 assert.ok(html.includes("quizDeck = Quiz.createDeck(document.getElementById('quiz-difficulty').value)"));
 assert.ok(html.includes('if (applied) return;'));assert.ok(html.includes('CardContent.resolveCapture')&&html.includes('CardContent.releaseCapturedPieces'));assert.ok(html.includes('GameState.royalRetirementUsed = false'));assert.ok(!html.includes('sort(() => Math.random() - 0.5)'));
});
