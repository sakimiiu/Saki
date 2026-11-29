/* today app: 游戏时钟 / 日程 / 比赛页 */
const GAME_SPEED=60;
function gameMs(){const c=S.clock;if(!c||!c.g){S.clock={g:Date.now(),r:Date.now()};return Date.now()}return c.g+(Date.now()-c.r)*GAME_SPEED}
function gameDate(){return new Date(gameMs())}
function clockMat(){const c=S.clock;if(!c||!c.g)return;const n=gameMs();c.g=n;c.r=Date.now()}
function gTxt(d){d=d||gameDate();const p=x=>String(x).padStart(2,"0");return p(d.getHours())+":"+p(d.getMinutes())}
function gDayTxt(d){d=d||gameDate();return (d.getMonth()+1)+"月"+d.getDate()+"日 周"+"日一二三四五六"[d.getDay()]}
function clockJump(ms){S.clock={g:gameMs()+ms,r:Date.now()};save();render()}
function todayEvents(){
 const d=gameDate(),wd=d.getDay(),d0=new Date(d);d0.setHours(0,0,0,0);
 const out=[],teams=castData().teams;
 teams.forEach((tm,i)=>{
  out.push({unit:tm,kind:"train",title:tm.name+" 训练",st:14*60,en:17*60});
  if((wd+i)%3===0)out.push({unit:tm,kind:"match",title:tm.name+" 比赛",st:19*60,en:21*60+30});
  if(i%2===0)out.push({unit:tm,kind:"live",title:tm.name+" 直播",st:20*60,en:23*60});
 });
 return out.sort((a,b)=>a.st-b.st)
}
function evState(ev){const d=gameDate(),m=d.getHours()*60+d.getMinutes();return m<ev.st?"soon":m<=ev.en?"live":"done"}
function jumpNext(){
 const d=gameDate(),m=d.getHours()*60+d.getMinutes();
 const ev=todayEvents().find(e=>e.st>m+1);
 if(ev)return clockJump((ev.st-m)*60*1000);
 const nd=new Date(d);nd.setHours(9,0,0,0);nd.setDate(nd.getDate()+1);
 clockJump(nd.getTime()-d.getTime())
}
function jumpSleep(){const d=gameDate();const nd=new Date(d);nd.setHours(8,0,0,0);nd.setDate(nd.getDate()+1);clockJump(nd.getTime()-d.getTime());toast("睡到第二天早上")}
function vToday(){
 const d=gameDate(),evs=todayEvents(),m=d.getHours()*60+d.getMinutes();
 const rows=evs.map(e=>{const st=evState(e),t1=String(Math.floor(e.st/60)).padStart(2,"0")+":"+String(e.st%60).padStart(2,"0"),t2=String(Math.floor(e.en/60)).padStart(2,"0")+":"+String(e.en%60).padStart(2,"0");
  const tag=st==="live"?'<span style="color:#34c759">进行中</span>':st==="done"?'<span style="color:#8a8f98">已结束</span>':'<span style="color:var(--blue)">未开始</span>';
  return `<div class="row" onclick="go('event',{id:'${e.unit.id}',kind:'${e.kind}'})"><div class="t"><b>${t1}–${t2} ${esc(e.title)}</b><span>${e.kind==="match"?"比赛":e.kind==="live"?"直播":"训练"} · ${tag}</span></div></div>`}).join("");
 return nav("","今天","","")+`<div class="body set"><div class="pcard"><div style="display:flex;justify-content:space-between;align-items:flex-end"><div><div style="font-size:34px;font-weight:700;letter-spacing:1px" id="gclock">${gTxt(d)}</div><div style="color:var(--tx2);font-size:13px">${gDayTxt(d)}</div></div><div style="text-align:right;color:var(--tx2);font-size:12px">1 现实分钟<br>= 1 游戏小时</div></div></div><div class="grp"><div class="row" onclick="jumpNext()"><b style="font-weight:400;color:var(--blue)">⏩ 快进到下一个事件</b></div><div class="row" onclick="jumpSleep()"><b style="font-weight:400;color:var(--blue)">🌙 睡觉（跳到明天 08:00）</b></div></div><div class="gh">今天</div><div class="grp">${rows||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">今天没有安排</span></div>'}</div><div style="height:40px"></div></div>`
}

/* ===== 比赛 / 直播事件页 ===== */
function teamById(id){return castData().teams.find(x=>x.id===id)}
function rosterOf(tm){return (tm.members||[]).map(pid=>personOf(pid)).filter(Boolean)}
function simMatch(tm,key){
 const h=hash(key+tm.id),players=rosterOf(tm),a=h%3,b=(h>>3)%3,s1=a,s2=b;
 if(s1===s2){if(h%2)s1++;else s2++}
 const win=s1>s2,fed=[];
 const P=n=>players[n%players.length];
 const mins=[12,19,26,34,41,52,63,71,84,95,110,125];
 mins.forEach((m,i)=>{const p=P(i*3+h);fed.push({m:m,who:p?p.stage:"?",t:(i%4===0?"一血由 ":i%4===1?"小龙被 ":i%4===2?"团战 ":"推塔 ")+(p?p.stage:"?")+(i%4===0?" 拿下":i%4===1?" 控下":i%4===2?" 赢下":" 完成")})});
 return {key:key,s1:s1,s2:s2,win:win,fed:fed,star:P(h+2),players:players}
}
const DAN_POOL=["这波不亏","下路在送","打团啊！","主播别装了","这打野真敢开","寄了","翻了翻了","上单好顶","这波视野太差","稳住别浪","教练在干嘛","这波可以","我的天","笑死","打得好啊","拿下！"];
function danmaku(n){const out=[];for(let i=0;i<n;i++)out.push(DAN_POOL[(hash(String(i)+Math.floor(Date.now()/6e4))+i*7)%DAN_POOL.length]);return out}
function vEvent(){
 const tm=teamById(V.id);if(!tm)return go("today");
 const kind=V.kind||"match";
 const d=gameDate(),dayKey=(d.getMonth()+1)+"-"+d.getDate();
 if(kind==="match"){
  const sim=simMatch(tm,dayKey);
  const st=19*60,en=21*60+30,now=d.getHours()*60+d.getMinutes();
  const prog=Math.max(0,Math.min(1,(now-st)/(en-st)));
  const shown=sim.fed.filter(f=>f.m<=Math.round(prog*140));
  const done=now>=en;
  const sc=done?sim.s1+":"+sim.s2:Math.min(sim.s1,Math.floor(prog*3))+":"+Math.min(sim.s2,Math.floor(prog*3));
  const feed=shown.map(f=>`<div class="evf"><b>${String(Math.floor(f.m/60)+19).padStart(2,"0")}:${String(f.m%60).padStart(2,"0")}</b><span>${esc(f.t)}</span></div>`).join("");
  const dm=danmaku(8).map(x=>`<span class="dm">${esc(x)}</span>`).join("");
  return nav(I.back+" 今天",esc(tm.name)+" 比赛","","go('today')")+`<div class="body"><div class="evsc"><div class="evteam">${esc(tm.name)}</div><div class="evnum">${sc}</div><div class="evteam">对手</div></div><div class="evmeta">${done?"已结束":(now<st?"19:00 开赛":"进行中")} · 第 ${Math.min(3,Math.floor(prog*3))} 局</div><div class="evdms">${dm}</div><div class="evfeed">${feed||'<div class="evf"><span style="color:var(--tx2)">比赛还没开始</span></div>'}</div>${done?`<div class="grp"><div class="row" onclick="matchPost('${tm.id}','${dayKey}')"><b style="font-weight:400;color:var(--blue)">看赛后微博 / 发帖</b></div></div>`:""}<div style="height:30px"></div></div>`
 }
 const rows=rosterOf(tm).slice(0,4).map(p=>`<div class="row" style="cursor:default"><div class="t"><b>${esc(p.stage)}</b><span>${esc(p.role)} · ${esc(p.oneLiner||"")}</span></div></div>`).join("");
 return nav(I.back+" 今天",esc(tm.name)+" 直播","","go('today')")+`<div class="body"><div class="pcard"><h3>${esc(tm.name)} 直播中</h3><p class="hint">今晚 20:00–23:00，队内几个人在直播。</p>${rows}</div><div style="height:30px"></div></div>`
}
function matchPost(tid,dayKey){
 const tm=teamById(tid);if(!tm)return;
 const sim=simMatch(tm,dayKey);
 const star=sim.star||rosterOf(tm)[0];if(!star)return;
 const d=wbData();
 if(d.posts.some(p=>p.evKey===dayKey+tid))return toast("已经发过了");
 const txt=sim.win?("赢了。"+(sim.s1+":"+sim.s2)+"，但下路还是太菜。"):("输了。"+(sim.s1+":"+sim.s2)+"，我的问题。");
 d.posts.unshift({id:"wb"+Date.now(),who:"p:"+star.id,text:txt,ts:Date.now(),likes:Math.floor(Math.random()*300)+20,reps:12,cmts:8,evKey:dayKey+tid});
 save();toast("已发到微博");go("wb")
}
