/* circle app: 圈子 / 战队 / 人物 */
/* ===== 圈子：偶像 / 电竞世界 ===== */
const TEAM_POOL=[["WCG","Wolf Canyon Gaming","LPL"],["KZ","Kaiser Zone","LPL"],["NOVA","Nova Esports","LPL"],["RGE","Rogue Edge","LPL"],["TPL","Tempest","LCK"],["FLX","Flux","LCK"],["ORC","Orca","LEC"]];
const ROLE_POOL=["TOP","JUG","MID","ADC","SUP","SUB","SUB"];
const ID_POOL=["Kite","Frost","Echo","Rain","Mute","Nova","Ash","Blaze","Cyan","Drift","Ember","Flux","Ghost","Haze","Iris","Jade","Kai","Luna","Mist","Neon","Onyx","Pulse","Quartz","Rift","Sage","Tide","Umbra","Vex","Wave","Xen","Yuki","Zed"];
const CN_POOL=["沈亦","陈烬","林知遥","周野","许澈","江迟","顾南","陆星河","温言","唐歧","宋栖","叶澜","白榆","秦川","程野","夏决","祁默","林霁","苏灼","韩澈","裴云","许攸","罗盘","季白","闻笛","赵云舟","江野","顾时","谢临","段祺"];
const ONE_POOL=["赛场上的疯子，私下话很少。","嘴硬心软，输了会自己加练到凌晨。","队里最稳的人，从不失误也从不解释。","话痨，直播时没人管得住他。","天赋型选手，讨厌被拿来比较。","替补席上坐了两年，一直没放弃。","队霸，训练赛骂人，比赛替人挡刀。"];
function castData(){S.cast=S.cast||{teams:[],groups:[]};S.people=S.people||{};return S.cast}
function castGenLocal(){
 const d=castData();if(d.teams.length)return toast("世界已经生成过了");
 let ip=0,cp=0;
 TEAM_POOL.forEach((T,ti)=>{
  const team={id:"tm"+ti,name:T[0],full:T[1],region:T[2],color:["#1e6fff","#ff3b30","#34c759","#af52de","#ff9500","#5856d6","#00c7be"][ti],record:{wins:6+((ti*3)%9),losses:2+((ti*2)%6)},members:[]};
  ROLE_POOL.forEach((role,ri)=>{
   const id=ID_POOL[(ip++)%ID_POOL.length],nm=CN_POOL[(cp++)%CN_POOL.length];
   const pid="p_"+T[0].toLowerCase()+"_"+ri;
   S.people[pid]={id:pid,level:0,kind:"player",unitId:team.id,name:nm,stage:id,role:role,starter:role!=="SUB",oneLiner:ONE_POOL[(ti+ri)%ONE_POOL.length],relStage:0,persona:nm+"，"+team.name+" 的 "+role+"。"+ONE_POOL[(ti+ri)%ONE_POOL.length],cardId:"card_"+pid};
   {const cid="card_"+pid;if(!(S.cards||[]).some(x=>x.id===cid)){(S.cards=S.cards||[]).push({id:cid,name:nm,pubName:id,tag:id,weiboId:pid,state:"shell",team:team.name,role:role,avatar:"",core:nm+"，"+team.name+" 的 "+role+"。"+ONE_POOL[(ti+ri)%ONE_POOL.length],persona:""})}}
   team.members.push(pid)
  });
  d.teams.push(team)
 });
 S.castV=1;save();toast("已生成 "+d.teams.length+" 支战队");render()
}
function castReset(){askOk("重新生成会清空现有圈子数据，确定？",()=>{S.cast={teams:[],groups:[]};S.people={};save();render()})}
function personOf(pid){return (S.people||{})[pid]}
function vCircle(){
 const d=castData();
 const list=d.teams.map(tm=>`<div class="row" onclick="go('team',{id:'${tm.id}'})"><div style="display:flex;gap:12px;align-items:center;min-width:0"><div style="width:38px;height:38px;border-radius:10px;background:${tm.color};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px">${esc(tm.name)}</div><div class="t"><b>${esc(tm.name)}</b><span>${esc(tm.region)} · ${tm.members.length} 人 · ${tm.record.wins}胜${tm.record.losses}负</span></div></div><span class="chev">${I.chev}</span></div>`).join("");
 return nav("","圈子","","")+`<div class="body set"><div class="pcard"><h3>电竞 · ${d.teams.length} 支战队</h3><p class="hint">5 首发 + 2 替补。点进战队看名单，关注后才会出现在你的社交动态里。</p></div><div class="grp">${list||'<div class="row" onclick="castGenLocal()"><b style="font-weight:400;color:var(--blue)">生成世界（7 支战队）</b></div>'}</div>${d.teams.length?`<div class="grp"><div class="row" onclick="castReset()"><div class="t"><b style="color:#ff3b30">重置圈子</b></div></div></div>`:""}<div style="height:40px"></div></div>`
}
function vTeam(){const d=castData(),tm=d.teams.find(x=>x.id===V.id);if(!tm)return go('circle');
 const st=tm.members.map(pid=>personOf(pid)).filter(Boolean);
 const rows=st.map(p=>`<div class="row" onclick="go('person',{id:'${p.id}'})"><div style="display:flex;gap:12px;align-items:center;min-width:0"><div style="width:36px;height:36px;border-radius:50%;background:#3a3f47;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700">${esc(String(p.stage||"?").slice(0,2))}</div><div class="t"><b>${esc(p.stage)}${p.starter?"":" · 替补"}</b><span>${esc(p.role)} · ${esc(p.name)}</span></div></div><span class="chev">${I.chev}</span></div>`).join("");
 return nav(I.back+" 圈子",esc(tm.full),'',"go('circle')")+`<div class="body set"><div class="grp">${rows}</div><div class="gf">关注（L1）后才能看到动态和互动；深度关系（L2）才有私聊。</div><div style="height:40px"></div></div>`
}
function vPerson(){const p=personOf(V.id);if(!p)return go('circle');
 const followed=(p.relStage||0)>0;
 const _isG=(castData().groups||[]).some(g=>g.id===p.unitId);
 return nav(I.back+(_isG?" 团体":" 战队"),esc(p.stage||p.name),"","go('" + (_isG?"group":"team") + "',{id:'" + p.unitId + "'})")+`<div class="body set"><div class="pcard"><div style="display:flex;gap:14px;align-items:center"><div style="width:56px;height:56px;border-radius:50%;background:#3a3f47;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:20px">${esc(String(p.stage||"?").slice(0,2))}</div><div class="t"><b style="font-size:calc(18px * var(--fs,1))">${esc(p.stage)}</b><span>${esc(p.name)} · ${esc(p.role)}${p.starter?"":" · 替补"}</span></div></div><p class="hint" style="margin-top:12px">${esc(p.oneLiner||"")}</p></div><div class="grp"><div class="row" onclick="personFollow('${p.id}')"><div class="t"><b>${followed?"已关注":"关注 TA"}</b><span>关系阶段：${esc(relLabel(p))}</span></div></div>${(p.relStage||0)>=3?`<div class="row" onclick="promotePerson('${p.id}')"><b style="font-weight:400;color:var(--blue)">${p.charId?"打开聊天":"加为好友（私聊）"}</b></div>`:`<div class="row" style="cursor:default"><span style="color:var(--tx2);font-size:13px">被回复 10 次后可加为好友</span></div>`}</div><div class="gf">关注后可在微博/直播里看到 TA 的动态；关系推进靠事件。</div><div style="height:40px"></div></div>`
}
function relLabel(p){const s=p.relStage||0;return ["路人","关注","被记住","私下好友","亲密"][Math.min(4,s)]}
function promotePerson(pid){
 const p=personOf(pid);if(!p)return;
 if(p.charId&&(S.chars||[]).some(c=>c.id===p.charId)){const c=S.chars.find(x=>x.id===p.charId);toast("已经在好友列表里了");return go("chat",{id:c.id})}
 const cd=defaultCard();
 cd.id="card_"+pid;cd.name=p.stage||p.name;cd.phone=String(10000000+Math.floor(Math.random()*8999999));cd.qq=String(20000000+Math.floor(Math.random()*9999999));
 cd.core=(p.persona||p.oneLiner||"")+"\n身份："+(p.role||"")+(p.unitId?"\n所属："+(teamById(p.unitId)||{}).name:"")+(p.name?"\n真名："+p.name:"");
 S.cards=S.cards||[];S.cards.push(cd);
 const ch=charFromCard(cd,appKey());ch.id="c_"+pid;ch.pid=p.stage;
 S.chars.push(ch);p.charId=ch.id;p.relStage=Math.max(3,p.relStage||0);
 save();toast("已加为好友");go("chat",{id:ch.id})
}
function personFollow(pid){const p=personOf(pid);if(!p)return;p.relStage=(p.relStage||0)>0?0:1;
 const cid=p.cardId||("card_"+pid);const cd=(S.cards||[]).find(x=>x.id===cid);
 if(cd&&p.relStage>0){cd.state="active";if(!String(cd.core||"").trim())cd.core=(p.name||p.stage||"")+"，"+(p.teamName||"")+" 的 "+(p.role||"选手")+"。"+(p.oneLiner||"")}
 if(cd&&!p.relStage&&cd.state==="active"&&!(S.chars||[]).some(ch=>ch.cardId===cid))cd.state="shell";
 save();render();toast(p.relStage?"已关注 "+p.stage:"已取消关注")}

/* 旧数据：为已有 people 补壳卡 */
function ensurePeopleCards(){
 let n=0;
 Object.values(S.people||{}).forEach(p=>{
  if(!p||!p.id)return;
  const cid=p.cardId||("card_"+p.id);
  if(!(S.cards||[]).some(x=>x.id===cid)){
   (S.cards=S.cards||[]).push({id:cid,name:p.name||p.stage||"?",pubName:p.stage||p.name||"?",tag:p.stage||"",weiboId:p.id,state:"shell",team:"",role:p.role||"",avatar:"",core:"",persona:""});
   n++;
  }
  p.cardId=cid;
 });
 return n;
}
