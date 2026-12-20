import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const src=readFileSync(new URL('../public/activities/yutnori-chance.js',import.meta.url),'utf8');
const context={};runInNewContext(src,context);
const C=context.YutChance;
test('independent five-completed-turn charge, one initial credit',()=>{
 const b=C.create();
 assert.equal(b.remaining.P1,1);assert.equal(b.remaining.P2,1);
 for(let i=0;i<4;i++){assert.equal(C.finishTurn(b,'P1'),false);C.finishTurn(b,'P2');}
 assert.equal(b.progress.P1,4);assert.equal(b.progress.P2,4);
 assert.equal(C.finishTurn(b,'P1'),true);assert.equal(b.remaining.P1,2);assert.equal(b.remaining.P2,1);
 assert.equal(C.finishTurn(b,'P2'),true);assert.equal(b.remaining.P2,2);
});
test('three-chance cap; no hidden credit above cap; spend and recharge',()=>{
 const b=C.create();assert.equal(C.spend(b,'P1'),true);assert.equal(C.spend(b,'P1'),false);
 for(let i=0;i<40;i++)C.finishTurn(b,'P1');
 assert.equal(b.remaining.P1,3);assert.equal(b.progress.P1,0);
 assert.equal(C.spend(b,'P1'),true);assert.equal(b.remaining.P1,2);
 for(let i=0;i<4;i++)assert.equal(C.finishTurn(b,'P1'),false);
 assert.equal(C.finishTurn(b,'P1'),true);assert.equal(b.remaining.P1,3);
 assert.equal(C.create().remaining.P1,1);
});
test('0.9x toss speed and animation ends before settle',()=>{
 assert.equal(C.timing.speed,.9);assert.equal(C.timing.settleMs,889);
 assert.ok(Math.abs(C.timing.animationMs-640/.9)<.001);
 assert.ok(C.timing.animationMs+3*C.timing.staggerMs<C.timing.settleMs);
});
test('game wiring: completion-only recharge, paid button, free board trigger, reset, synchronized toss',()=>{
 const html=readFileSync(new URL('../public/activities/yutnori.html',import.meta.url),'utf8');
 assert.equal((html.match(/Chance\.finishTurn\(/g)||[]).length,1);
 assert.ok(/function endTurnAndSwitch\(\)[\s\S]*?Chance\.finishTurn/.test(html));
 assert.ok(/if \(!isBoardTrigger\) \{[\s\S]*?Chance\.spend/.test(html));
 assert.ok(/function resetGame\(\)[\s\S]*?Chance\.create\(\)/.test(html));
 assert.ok(html.includes('Chance.timing.animationMs')&&html.includes('Chance.timing.staggerMs')&&html.includes('Chance.timing.settleMs'));
 assert.ok(!html.includes('chanceRemaining'));
});

test('using a credit preserves the current partial charge',()=>{
 const b=C.create();
 for(let i=0;i<3;i++)C.finishTurn(b,'P1');
 assert.equal(C.spend(b,'P1'),true);assert.equal(b.progress.P1,3);
 assert.equal(C.finishTurn(b,'P1'),false);assert.equal(b.remaining.P1,0);
 assert.equal(C.finishTurn(b,'P1'),true);assert.equal(b.remaining.P1,1);
});
