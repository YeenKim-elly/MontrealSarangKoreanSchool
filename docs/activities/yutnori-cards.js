/* Twenty normal chance cards and one match-limited legendary reward. */
(function(root){
 "use strict";
 const categories=Object.freeze({good:"행운",bad:"작은 벌칙",mixed:"상황·모험",legendary:"전설"});
 const createPowers=()=>({P1:{shield:false,capturePass:false},P2:{shield:false,capturePass:false}});
 function resolveCapture(state,attacker,defender){
  if(state.cardPowers[defender].shield){
   state.cardPowers[defender].shield=false;
   return "shield";
  }
  if(state.cardPowers[attacker].capturePass){
   state.cardPowers[attacker].capturePass=false;
   return "pass";
  }
  return "normal";
 }
 // A captured stack returns every remaining member, not just its visible leader.
 function releaseCapturedPieces(state,opps){
  const released=new Set();
  for(const p of opps){
   for(const id of p.carrying||[p.id]){
    const key=p.owner+":"+id;
    if(released.has(key))continue;
    const member=state.pieces[p.owner].find(x=>x.id===id);
    if(!member)continue;
    member.finished=false;member.nodeId=null;member.route="outer";member.carrying=[id];
    released.add(key);
   }
  }
  return released.size;
 }
 function createCards(state,{calculateDestination,declareVictory,capacity=3,rng=Math.random,now=Date.now}){
  const team=()=>state.currentTurn,opponent=()=>team()==="P1"?"P2":"P1";
  const live=t=>state.pieces[t].filter(p=>!p.finished);
  const single=p=>(p.carrying?.length||1)===1;
  const occupied=(node,except)=>Object.values(state.pieces).flat().some(p=>p!==except&&!p.finished&&p.nodeId===node);
  let moveId=0;
  function power(name,label){
   const p=state.cardPowers[team()];
   if(p[name])return grant(2);
   p[name]=true;return label+" 획득! 다음 해당 상황에서 자동 사용합니다.";
  }
  function retireOne(){
   if(state.royalRetirementUsed)return "이 판의 전설 카드는 이미 사용되었습니다.";
   const all=live(team());
   // Prefer a waiting piece, then a single active piece, then one member of a stack.
   const p=all.find(p=>p.nodeId===null&&single(p))||all.find(single)||all[0];
   if(!p)return "퇴근할 말이 없습니다.";
   if(!single(p)){
    const memberId=p.carrying.find(id=>id!==p.id);
    const member=state.pieces[team()].find(x=>x.id===memberId);
    if(!member)return "퇴근할 말이 없습니다.";
    p.carrying=p.carrying.filter(id=>id!==memberId);
    member.finished=true;member.nodeId=null;member.route="finished";member.carrying=[memberId];
   }else{
    p.finished=true;p.nodeId=null;p.route="finished";p.carrying=[p.id];
   }
   state.royalRetirementUsed=true;
   state.scores[team()]++;
   if(state.scores[team()]>=4)declareVictory(team());
   return "세종대왕의 어명이오! 말 한 마리 즉시 퇴근!";
  }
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
  const normal=[
   card("king_stride","🚀","세종대왕 축지법","good","+5칸 모 패를 획득합니다.",()=>grant(5)),
   card("center_warp","🌪️","방아간 워프권","good","중앙이 비어 있고 앞쪽 경로에 혼자 있는 말이 있으면 그 말 하나를 중앙으로 이동합니다. 불가능하면 +3칸 패를 받습니다.",()=>{
    const p=live(team()).find(p=>single(p)&&[1,2,3,4,5,6,7,8,9,20,21,25,26].includes(p.nodeId));
    if(!p||occupied(22,p))return grant(3);p.nodeId=22;p.route="center";return "내 말 하나가 빈 중앙으로 이동했습니다!";
   }),
   card("opp_backdo","🦀","상대방 문워크","good","상대의 바깥길 말 하나를 빈 뒷칸으로 후진시킵니다. 불가능하면 +2칸 패를 받습니다.",()=>back(opponent())?"상대 말 하나가 1칸 후진했습니다!":grant(2)),
   card("double_dog","🐶","쌍개 폭격 패키지","good","+2칸 이동 패 두 개를 받습니다.",()=>grant(2,2)),
   card("royal_shield","🛡️","세종대왕의 호위령","good","상대가 내 말을 잡으려 할 때 1회 방어합니다. 상대의 해당 이동은 취소되고 패는 소모됩니다. 이미 방어권이 있으면 +2칸 패를 받습니다.",()=>power("shield","포획 방어권")),
   card("extra_toss","🎲","집현전 리필권","good","+3칸 걸 패와 추가 투척 기회를 받습니다.",()=>{state.canToss=true;return grant(3)+" 추가 투척 가능!";}),
   card("capture_pass","⚔️","집현전 포획 통행패","good","다음 상대 말 포획 시험을 1회 면제받습니다. 상대 방어권이 발동하면 통행패는 유지됩니다. 이미 보유 중이면 +2칸 패를 받습니다.",()=>power("capturePass","포획 시험 면제권")),
   card("royal_yut","📜","임금님의 윷","good","+4칸 윷 패를 받습니다.",()=>grant(4)),
   card("bonus_chance","💡","훈민정음 충전권","good","찬스 1개를 충전합니다. 이미 최대 보유 중이면 +2칸 패를 받습니다.",()=>{
    const b=state.chances;if(b.remaining[team()]>=capacity)return grant(2);b.remaining[team()]++;if(b.remaining[team()]===capacity)b.progress[team()]=0;return "맞춤법 찬스 +1!";
   }),
   card("waiting_relay","🤝","집현전 동료 소환","good","대기실 말 하나를 판 위의 단독 아군 말에 업힙니다. 가능한 조합이 없으면 +2칸 패를 받습니다.",()=>{
    const rider=live(team()).find(p=>single(p)&&p.nodeId===null);
    const host=live(team()).find(p=>single(p)&&p.nodeId!==null);
    if(!rider||!host)return grant(2);
    host.carrying=[host.id,rider.id];rider.finished=true;rider.nodeId=null;rider.route="carried";
    return "대기 중인 동료 한 마리가 아군 말에 업혔습니다!";
   }),
   card("toss_again","🔁","다시 던지기","good","추가 투척이 가능해집니다. 이미 던질 수 있으면 +1칸 패를 받습니다.",()=>{if(state.canToss)return grant(1);state.canToss=true;return "윷을 한 번 더 던질 수 있습니다!";}),
   card("express_departure","🐎","파발마 특급 출근","good","대기실 말 하나를 빈 걸자리(3칸 지점)에 즉시 출발시킵니다. 불가능하면 +2칸 패를 받습니다.",()=>{
    const p=live(team()).find(p=>single(p)&&p.nodeId===null);
    if(!p||occupied(3,p))return grant(2);
    p.nodeId=3;p.route="outer";return "대기실 말 하나가 걸자리로 출발했습니다!";
   }),
   card("ink_stain","🖋️","먹물 얼룩","bad","내 바깥길 말 하나가 빈 뒷칸으로 1칸 후진합니다. 불가능하면 손해가 없습니다.",()=>back(team())?"내 말 하나가 1칸 후진했습니다.":"후진 가능한 말이 없어 손해 없이 지나갑니다."),
   card("lost_credit","🫙","빈 찬스 주머니","bad","보유한 추가 찬스가 있으면 1개 잃습니다.",loseCredit),
   card("lost_small_move","🍃","바람에 날린 패","bad","보유한 도·개 이동 패 중 가장 작은 패 하나를 잃습니다. 해당 패가 없으면 손해가 없습니다.",()=>{
    const i=state.pendingMoves.reduce((best,m,j)=>m.steps>0&&m.steps<=2&&(best<0||m.steps<state.pendingMoves[best].steps)?j:best,-1);
    if(i<0)return "잃을 도·개 패가 없어 손해 없이 지나갑니다.";const [m]=state.pendingMoves.splice(i,1);return "+"+m.steps+"칸 패 하나를 잃었습니다.";
   }),
   card("lost_progress","⌛","먹물 마르는 시간","bad","다음 찬스 충전 진행도가 1턴 줄어듭니다. 진행도가 0이면 변화가 없습니다.",loseProgress),
   card("coin_fate","🪙","동전의 운명","mixed","50% 확률로 +3칸 패, 50% 확률로 내 말 하나의 안전한 1칸 후진(불가능하면 변화 없음).",()=>rng()<.5?grant(3):back(team())?"내 말 하나가 1칸 후진했습니다.":"후진할 말이 없어 변화가 없습니다."),
   card("position_swap","🔄","훈민정음 자리 바꾸기","mixed","서로 다른 바깥길에 있는 단독 말 한 마리씩 무작위로 위치와 경로를 맞바꿉니다. 불가능하면 +1칸 패를 받습니다.",()=>{
    const safe=t=>live(t).filter(p=>single(p)&&p.nodeId>=1&&p.nodeId<=19&&["outer","corner5","corner10"].includes(p.route)&&!occupied(p.nodeId,p));
    const mine=safe(team()),theirs=safe(opponent());
    if(!mine.length||!theirs.length)return grant(1);
    const a=mine[Math.floor(rng()*mine.length)],b=theirs[Math.floor(rng()*theirs.length)];
    if(a.nodeId===b.nodeId)return grant(1);
    [a.nodeId,b.nodeId]=[b.nodeId,a.nodeId];[a.route,b.route]=[b.route,a.route];
    return "청·홍팀 단독 말 한 마리씩 자리를 맞바꿨습니다!";
   }),
   card("score_scale","⚖️","집현전의 저울","mixed","완주 수가 상대보다 적으면 +3칸 패, 그렇지 않으면 충전 진행도 1턴 감소.",()=>state.scores[team()]<state.scores[opponent()]?grant(3):loseProgress()),
   card("credit_trade","🎁","비밀 교환권","mixed","추가 찬스가 있으면 1개와 +4칸 패를 교환합니다. 없다면 +1칸 패를 받습니다.",()=>{
    if(state.chances.remaining[team()]<=0)return grant(1);state.chances.remaining[team()]--;return "찬스 1개 교환 → "+grant(4);
   })
  ];
  if(!state.royalRetirementUsed)normal.push(card("royal_retirement","👑","세종대왕 특별 사직서 결재","legendary","한 판에서 두 팀을 통틀어 단 한 번 당첨되는 최고 등급 카드! 위치와 관계없이 내 말 한 마리를 즉시 완주시킵니다. 대기실의 말을 우선 퇴근시키며, 모두 업혀 있다면 업힌 말 중 딱 한 마리만 퇴근합니다.",retireOne));
  return normal;
 }
 root.YutCards=Object.freeze({createCards,categories,createPowers,resolveCapture,releaseCapturedPieces});
})(globalThis);
