import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import '../public/activities/yutnori-rules.js';
const R=globalThis.YutChance;
const advanceN=(state,n)=>{for(let i=0;i<n;i++)state=R.advance(state.held,state.progress);return state;};
test('one initial credit, one more after exactly five completed turns',()=>{
 assert.equal(R.INITIAL,1);
 let s=advanceN({held:R.INITIAL,progress:0},4);
 assert.deepEqual(s,{held:1,progress:4,earned:false});
 assert.equal(R.untilNext(s.held,s.progress),1);
 assert.deepEqual(advanceN(s,1),{held:2,progress:0,earned:true});
});
test('cap at three, no banked turns, restart after spending',()=>{
 let s=advanceN({held:R.INITIAL,progress:0},10);
 assert.deepEqual(s,{held:3,progress:0,earned:true});
 s=advanceN(s,25);assert.deepEqual(s,{held:3,progress:0,earned:false});
 assert.equal(R.untilNext(s.held,s.progress),null);
 s=R.spend(s.held,s.progress);assert.deepEqual(s,{held:2,progress:0,spent:true});
 assert.equal(advanceN(s,4).held,2);
 assert.equal(advanceN(s,5).held,3);
});
test('spending retains partial recharge; zero cannot be overdrawn',()=>{
 assert.deepEqual(R.spend(1,3),{held:0,progress:3,spent:true});
 assert.deepEqual(R.spend(0,3),{held:0,progress:3,spent:false});
 assert.equal(advanceN({held:0,progress:3},2).held,1);
});
test('throw is played at 90 percent speed and all four sticks land before resolution',()=>{
 assert.equal(R.SPEED,.9);
 assert.ok(Math.abs(R.ROLL_MS-640/.9)<1e-8);
 assert.equal(R.RESOLVE_MS,889);
 assert.ok(R.ROLL_MS+3*R.STAGGER_MS<R.RESOLVE_MS);
});
test('actual turn transition charges only the outgoing team; extra throws and queued moves do not charge',()=>{
 const html=readFileSync(new URL('../public/activities/yutnori.html',import.meta.url),'utf8');
 const start=html.indexOf('    function finishPieceStep(');
 const end=html.indexOf('    // 맞춤법 찬스 버튼 클릭',start);
 assert.ok(start>=0&&end>start);
 const noop=()=>{};
 const state={mode:'pvp',currentTurn:'P1',canToss:true,pendingMoves:[],selectedMoveIndex:0,chanceRemaining:{P1:1,P2:1},chanceTurns:{P1:0,P2:0},turnEpoch:0,turnEnding:false,isGameOver:false};
 const ctx=vm.createContext({GameState:state,ChanceRules:R,DOM:{tossResultText:{}},renderPieces:noop,renderPendingMoves:noop,highlightPossibleMoves:noop,updateControlUI:noop,checkValidMovesAvailable:noop,addLog:noop,showToast:noop,speakText:noop});
 vm.runInContext(html.slice(start,end),ctx);
 ctx.finishPieceStep(true);assert.equal(state.chanceTurns.P1,0);
 state.canToss=false;state.pendingMoves=[{}];ctx.finishPieceStep(false);assert.equal(state.chanceTurns.P1,0);
 state.pendingMoves=[];ctx.finishPieceStep(false);
 assert.equal(state.currentTurn,'P2');assert.equal(state.chanceTurns.P1,1);assert.equal(state.chanceTurns.P2,0);
 for(let i=0;i<8;i++){state.canToss=false;ctx.endTurnAndSwitch();}
 assert.deepEqual(state.chanceRemaining,{P1:2,P2:1});
 assert.deepEqual(state.chanceTurns,{P1:0,P2:4});
 state.canToss=false;ctx.endTurnAndSwitch();
 assert.deepEqual(state.chanceRemaining,{P1:2,P2:2});
});
