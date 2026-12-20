/* Turn-based chance credits and synchronized throw timing. */
(function(root){
  'use strict';
  const MAX=3, INITIAL=1, INTERVAL=5;
  const SPEED=0.9;
  const ROLL_MS=640/SPEED, STAGGER_MS=40/SPEED, RESOLVE_MS=Math.round(800/SPEED);
  function advance(held,progress){
    if(held>=MAX)return {held:MAX,progress:0,earned:false};
    const next=progress+1;
    if(next<INTERVAL)return {held,progress:next,earned:false};
    return {held:held+1,progress:0,earned:true};
  }
  function spend(held,progress){
    return held>0 ? {held:held-1,progress,spent:true} : {held:0,progress,spent:false};
  }
  function untilNext(held,progress){
    return held>=MAX ? null : INTERVAL-progress;
  }
  root.YutChance=Object.freeze({MAX,INITIAL,INTERVAL,SPEED,ROLL_MS,STAGGER_MS,RESOLVE_MS,advance,spend,untilNext});
})(globalThis);
