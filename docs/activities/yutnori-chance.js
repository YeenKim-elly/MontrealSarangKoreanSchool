/* Spelling chance economy and shared toss timing. */
(function(root){
 "use strict";
 const turnsPerChance=5,capacity=3,speed=.9;
 const timing=Object.freeze({speed,animationMs:640/speed,staggerMs:40/speed,settleMs:Math.round(800/speed)});
 const initial=1;
 function create(){return {remaining:{P1:initial,P2:initial},progress:{P1:0,P2:0}};}
 function finishTurn(bank,team){
  if(bank.remaining[team]>=capacity){bank.progress[team]=0;return false;}
  bank.progress[team]++;
  if(bank.progress[team]<turnsPerChance)return false;
  bank.progress[team]=0;
  bank.remaining[team]++;
  return true;
 }
 function spend(bank,team){
  if(bank.remaining[team]<=0)return false;
  bank.remaining[team]--;
  return true;
 }
 root.YutChance=Object.freeze({turnsPerChance,capacity,initial,timing,create,finishTurn,spend});
})(globalThis);
