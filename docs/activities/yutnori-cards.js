/* Twenty bounded chance-card effects. Card-specific movement cannot collide with other pieces. */
(function(root){
 "use strict";
 const categories=Object.freeze({good:"행운",bad:"작은 벌칙",mixed:"상황·모험"});
 function createCards(state,{calculateDestination,declareVictory,capacity=3,rng=Math.random,now=Date.now}){
  const team=()=>state.currentTurn,opponent=()=>team()==="P1"?"P2":"P1";
  const live=t=>state.pieces[t].filter(p=>!p.finished);
  const single=p=>(p.carrying?.length||1)===1;
  const occupied=(node,except)=>Object.values(state.pieces).flat().some(p=>p!==except&&!p.finished&&p.nodeId===node);
  let moveId=0;
  const grant=(...steps)=>{steps.forEach(n=>state.pendingMoves.push({id:"chance-"+now()+"-"+(++moveId),name:n===1?"보너스도":n===2?"보너스개":n===3?"보너스걸":n===4?"보너스윷":"보너스모",steps:n}));return steps.map(n=>"+"+n+"칸").join(" · ")+" 패 획득!";};
  function back(t){
   const candidates=live(t).filter(p=>single(p)&&p.route==="outer"&&p.nodeId>=2&&p.nodeId<=19&&!occupied(p.nodeId-1,p));
   if(!candidates.length)return false;
   const p=candidates[Math.floor(rng()*candidates.length)];p.nodeId--;
   p.route=p.nodeId===5?"corner5":p.nodeId===10?"corner10":"outer";return true;
  }
  function loseCredit(){if(state.chances.remaining[team()]<=0)return "추가 찬스가 없어 손해 없이 지나갑니다.";state.chances.remaining[team()]--;return "보유 찬스 1개 감소.";}
  function loseProgress(){if(state.chances.progress[team()]<=0)return "충전 진행도가 0이라 손해 없이 지나갑니다.";state.chances.progress[team()]--;return "충전 진행도 1턴 감소.";}
  const card=(id,icon,title,category,desc,effect)=>({id,icon,title,category,desc,effect});
  return [
   card("king_stride","🚀","세종대왕 축지법","good","+5칸 모 패를 획득합니다.",()=>grant(5)),
   card("center_warp","🌪️","방아간 워프권","good","중앙이 비어 있고 앞쪽 경로에 혼자 있는 말이 있으면 그 말 하나를 중앙으로 이동합니다. 불가능하면 +3칸 패를 받습니다.",()=>{
    const p=live(team()).find(p=>single(p)&&[1,2,3,4,5,6,7,8,9,20,21,25,26].includes(p.nodeId));
    if(!p||occupied(22,p))return grant(3);p.nodeId=22;p.route="center";return "내 말 하나가 빈 중앙으로 이동했습니다!";
   }),
   card("opp_backdo","🦀","상대방 문워크","good","상대의 바깥길 말 하나를 빈 뒷칸으로 후진시킵니다. 불가능하면 +2칸 패를 받습니다.",()=>back(opponent())?"상대 말 하나가 1칸 후진했습니다!":grant(2)),
   card("double_dog","🐶","쌍개 폭격 패키지","good","+2칸 이동 패 두 개를 받습니다.",()=>grant(2,2)),
   card("early_leave","🎓","집현전 조기 퇴근 도장","good","완주까지 2칸 이하인 업히지 않은 말 하나만 즉시 완주합니다. 해당 말이 없으면 +2칸 패를 받습니다.",()=>{
    const p=live(team()).find(p=>single(p)&&p.nodeId!==null&&calculateDestination(p,2)?.isGoal);
    if(!p)return grant(2);p.finished=true;p.nodeId=null;state.scores[team()]++;if(state.scores[team()]>=4)declareVictory(team());return "말 한 마리만 조기 완주했습니다!";
   }),
   card("extra_toss","🎲","집현전 리필권","good","+3칸 걸 패와 추가 투척 기회를 받습니다.",()=>{state.canToss=true;return grant(3)+" 추가 투척 가능!";}),
   card("pair_walk","👣","도개 짝꿍","good","+1칸과 +2칸 이동 패를 받습니다.",()=>grant(1,2)),
   card("royal_yut","📜","임금님의 윷","good","+4칸 윷 패를 받습니다.",()=>grant(4)),
   card("bonus_chance","💡","훈민정음 충전권","good","찬스 1개를 충전합니다. 이미 최대 보유 중이면 +2칸 패를 받습니다.",()=>{
    const b=state.chances;if(b.remaining[team()]>=capacity)return grant(2);b.remaining[team()]++;if(b.remaining[team()]===capacity)b.progress[team()]=0;return "맞춤법 찬스 +1!";
   }),
   card("two_do","🐾","두 발자국","good","+1칸 도 패 두 개를 받습니다.",()=>grant(1,1)),
   card("toss_again","🔁","다시 던지기","good","추가 투척이 가능해집니다. 이미 던질 수 있으면 +1칸 패를 받습니다.",()=>{if(state.canToss)return grant(1);state.canToss=true;return "윷을 한 번 더 던질 수 있습니다!";}),
   card("bonus_geol","🍬","엿 장수의 걸","good","+3칸 걸 패를 받습니다.",()=>grant(3)),
   card("ink_stain","🖋️","먹물 얼룩","bad","내 바깥길 말 하나가 빈 뒷칸으로 1칸 후진합니다. 불가능하면 손해가 없습니다.",()=>back(team())?"내 말 하나가 1칸 후진했습니다.":"후진 가능한 말이 없어 손해 없이 지나갑니다."),
   card("lost_credit","🫙","빈 찬스 주머니","bad","보유한 추가 찬스가 있으면 1개 잃습니다.",loseCredit),
   card("lost_small_move","🍃","바람에 날린 패","bad","보유한 도·개 이동 패 중 가장 작은 패 하나를 잃습니다. 해당 패가 없으면 손해가 없습니다.",()=>{
    const i=state.pendingMoves.reduce((best,m,j)=>m.steps>0&&m.steps<=2&&(best<0||m.steps<state.pendingMoves[best].steps)?j:best,-1);
    if(i<0)return "잃을 도·개 패가 없어 손해 없이 지나갑니다.";const [m]=state.pendingMoves.splice(i,1);return "+"+m.steps+"칸 패 하나를 잃었습니다.";
   }),
   card("lost_progress","⌛","먹물 마르는 시간","bad","다음 찬스 충전 진행도가 1턴 줄어듭니다. 진행도가 0이면 변화가 없습니다.",loseProgress),
   card("coin_fate","🪙","동전의 운명","mixed","50% 확률로 +3칸 패, 50% 확률로 내 말 하나의 안전한 1칸 후진(불가능하면 변화 없음).",()=>rng()<.5?grant(3):back(team())?"내 말 하나가 1칸 후진했습니다.":"후진할 말이 없어 변화가 없습니다."),
   card("trade_move","⚖️","엿 장수의 거래","mixed","3칸 이상인 가장 큰 이동 패를 개 두 개로 교환합니다. 해당 패가 없으면 +1칸 패를 받습니다.",()=>{
    const i=state.pendingMoves.reduce((best,m,j)=>m.steps>=3&&(best<0||m.steps>state.pendingMoves[best].steps)?j:best,-1);
    if(i<0)return grant(1);const [m]=state.pendingMoves.splice(i,1);return "+"+m.steps+"칸 패 교환 → "+grant(2,2);
   }),
   card("score_scale","⚖️","집현전의 저울","mixed","완주 수가 상대보다 적으면 +3칸 패, 그렇지 않으면 충전 진행도 1턴 감소.",()=>state.scores[team()]<state.scores[opponent()]?grant(3):loseProgress()),
   card("credit_trade","🎁","비밀 교환권","mixed","추가 찬스가 있으면 1개와 +4칸 패를 교환합니다. 없다면 +1칸 패를 받습니다.",()=>{
    if(state.chances.remaining[team()]<=0)return grant(1);state.chances.remaining[team()]--;return "찬스 1개 교환 → "+grant(4);
   })
  ];
 }
 root.YutCards=Object.freeze({createCards,categories});
})(globalThis);
