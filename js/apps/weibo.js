/* weibo app: 关注 / 评论 / 微博 */
/* ===== 关注 / 评论互动 ===== */
function followedPeople(){return Object.values(S.people||{}).filter(p=>p.relStage>0)}
const L1POST=["今天训练到十一点，教练还在骂。","新鼠标到了，手感不错。","食堂的饭真的越来越难吃。","排位五连败，别问了。","明天比赛，有点紧张。","看了会儿番，睡了。","队里新来的小孩挺猛。"];
const REPLY_POOL={1:["谢谢支持～","嗯，会加油的。","哈哈，谢谢。"],2:["下次来看比赛啊。","你也在啊。","我记得你，总来评论。"]};
function followGen(){
 const fs2=followedPeople();if(!fs2.length)return;
 const d=wbData(),today=new Date().toDateString();
 fs2.forEach(p=>{
  if(d.posts.some(x=>x.who==="p:"+p.id&&new Date(x.ts).toDateString()===today))return;
  if(Math.random()<0.5)return;
  d.posts.unshift({id:"wb"+Date.now()+p.id,who:"p:"+p.id,text:L1POST[Math.floor(Math.random()*L1POST.length)],ts:Date.now()-Math.floor(Math.random()*3e6),likes:Math.floor(Math.random()*80)+5,reps:2,cmts:0,comments:[]})
 });
 d.posts=d.posts.slice(0,60);save()
}
function wbComment(pid){
 const d=wbData(),p=d.posts.find(x=>x.id===pid);if(!p)return;
 askText("评论","说点什么…",v=>{const tx=String(v||"").trim();if(!tx)return;
  p.comments=p.comments||[];p.comments.push({who:"user",text:tx,ts:Date.now()});p.cmts=(p.cmts||0)+1;wbLog(p.who,"comment","用户评论了这条微博："+tx);save();render();
  wbReplyMaybe(p)})
}
function wbReplyMaybe(p){
 if(String(p.who).indexOf("p:")!==0)return;
 const person=personOf(String(p.who).slice(2));if(!person)return;
 const lv=person.relStage||0;if(lv<1)return;
 const chance=lv>=2?0.6:0.35;
 if(Math.random()>chance)return;
 person.replies=(person.replies||0)+1;
 const pool=REPLY_POOL[lv>=2?2:1];
 const txt=pool[Math.floor(Math.random()*pool.length)];
 setTimeout(()=>{p.comments.push({who:p.who,text:txt,ts:Date.now()});wbLog(p.who,"reply","TA 回复了评论："+txt);save();if(V.n==="wb")render();
  const need=lv>=2?10:3;
  if(person.replies>=need&&person.relStage<2)person.relStage=2;
  if(person.replies>=10&&person.relStage<3){person.relStage=3;setTimeout(()=>toast("他记住你了，可以去圈子加好友"),600)}
  save()},1800+Math.random()*2500)
}
/* 微博事件写入角色卡记忆 */
function wbCharOf(who){const cd=(typeof wbCardOf==="function")?wbCardOf(who):null;if(!cd)return null;return (S.chars||[]).find(ch=>ch.cardId===cd.id)||null}
function wbLog(who,kind,text){try{const ch=wbCharOf(who);if(ch&&typeof logEv==="function")logEv("wb",kind,text,[ch.id])}catch(e){}}
/* ===== 微博 ===== */
let WBB=false,XHSB=false;
function wbData(){S.wb=S.wb||{};S.wb.posts=S.wb.posts||[];return S.wb}
function xhsData(){S.xhs=S.xhs||{};S.xhs.notes=S.xhs.notes||[];return S.xhs}
function socialChars(){const seen={},out=[];(S.chars||[]).forEach(c=>{if(c.line===false)return;const k=memOf(c);if(seen[k])return;seen[k]=1;out.push(c)});return out}
function wbName(p){
 if(p.who==="user")return S.user.name||"我";
 const cd=(typeof wbCardOf==="function")?wbCardOf(p.who):null;
 if(cd)return cd.pubName||cd.name||"?";
 if(String(p.who).indexOf("p:")===0){const q=personOf(String(p.who).slice(2));return q?q.stage:"?"}
 const c=(S.chars||[]).find(x=>"c:"+x.id===p.who||x.id===p.who);return c?c.name:"?";
}
function wbAv(p){
 if(p.who==="user")return av(S.user,40);
 const cd=(typeof wbCardOf==="function")?wbCardOf(p.who):null;
 if(cd)return av({name:(cd.pubName||cd.name||"?"),emoji:"",img:cd.avatar||""},40);
 if(String(p.who).indexOf("p:")===0){const q=personOf(String(p.who).slice(2));return av({name:q?q.stage:"?",emoji:"🎮"},40)}
 const c=(S.chars||[]).find(x=>"c:"+x.id===p.who||x.id===p.who);
 return av(c||{name:"?",emoji:"👤"},40);
}
async function wbGen(force){
 if(WBB)return;if(!textReady()){if(force)toast("请先配置文本 API");return}
 WBB=true;if(force)toast("正在生成微博…");
 try{
  const cs=socialChars().slice(0,4);if(!cs.length)throw new Error("没有角色");
  const lines=cs.map(c=>"- "+c.name+"｜"+String((cardFor(c)||{}).core||c.persona||"").slice(0,140)+"\n"+xBrief(c)).join("\n\n");
  const sys="你在模拟中文微博的首页时间线。现在 "+evNow()+"。\n出现的账号：\n"+lines+"\n规则：每条 20-120 字，中文，像真人发博：日常、吐槽、心情、热点，可用 #话题#；不要广告腔、不要解释。\n只输出 JSON 数组：[{\"who\":\"名字\",\"text\":\"正文\"}]";
  const r=await callAI(sys,[{role:"user",content:"生成 3 条微博。"}],"微博",undefined,memKey(cs[0]));
  const d=wbData();
  parseArr(r||"").forEach((x,i)=>{const c=cs.find(y=>y.name===x.who)||cs[0];const tx=String(x.text||"").trim();if(!tx)return;
   try{logEv("wb","post",tx,[c.id])}catch(e){}
   d.posts.unshift({id:"wb"+Date.now()+i,who:"c:"+c.id,text:tx,ts:Date.now()-i*60000,likes:Math.floor(Math.random()*260)+3,reps:Math.floor(Math.random()*40),cmts:Math.floor(Math.random()*20)})});
  d.posts=d.posts.slice(0,60);save()
 }catch(e){if(force)toast("生成失败："+String(e&&e.message||e).slice(0,40))}
 WBB=false;if(V.n==="wb")render()
}
function wbCompose(){askText("发微博","说点什么…",v=>{const tx=String(v||"").trim();if(!tx)return;const d=wbData();d.posts.unshift({id:"wb"+Date.now(),who:"user",text:tx,ts:Date.now(),likes:0,reps:0,cmts:0});save();render();toast("已发布")})}
function wbLike(id){const p=wbData().posts.find(x=>x.id===id);if(!p)return;p.liked=!p.liked;p.likes=(p.likes||0)+(p.liked?1:-1);save();render()}
function vWB(){
 try{followGen()}catch(e){}
 const d=wbData();
 const rows=d.posts.map(p=>`<div class="wbc"><div class="wbh">${wbAv(p)}<div class="t"><b>${esc(wbName(p))}</b><span>${new Date(p.ts).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}</span></div></div><div class="wbt">${esc(p.text)}</div><div class="wba"><span onclick="wbLike('${p.id}')" class="${p.liked?"on":""}">♡ ${p.likes||0}</span><span onclick="wbComment('${p.id}')">💬 ${(p.comments||[]).length||p.cmts||0}</span><span>↻ ${p.reps||0}</span></div>${(p.comments||[]).length?`<div class="wbc2">${p.comments.slice(-3).map(c=>`<div class="wbc2i"><b>${esc(c.who==="user"?(S.user.name||"我"):wbName({who:c.who}))}</b>：${esc(c.text)}</div>`).join("")}</div>`:""}</div>`).join("")||`<div class="wbc"><div class="wbt" style="color:var(--tx2)">还没有微博，点右上角「发博」或刷新生成</div></div>`;
 return nav("","微博","发博","","wbCompose()")+`<div class="body" style="background:#f2f2f2"><div class="wbacts"><button class="pill" onclick="wbGen(true)">刷新生成</button><button class="pill" onclick="wbGen(true)">换一批</button></div>${rows}<div style="height:30px"></div></div>`
}
function vWBD(){const p=wbData().posts.find(x=>x.id===V.id);if(!p)return go("wb");
 return nav(I.back+" 微博",esc(wbName(p)),"","go('wb')")+`<div class="body" style="background:#f2f2f2"><div class="wbc"><div class="wbh">${wbAv(p)}<div class="t"><b>${esc(wbName(p))}</b><span>${new Date(p.ts).toLocaleString("zh-CN")}</span></div></div><div class="wbt">${esc(p.text)}</div><div class="wba"><span onclick="wbLike('${p.id}')" class="${p.liked?"on":""}">♡ ${p.likes||0}</span><span onclick="wbComment('${p.id}')">💬 ${(p.comments||[]).length||p.cmts||0}</span><span>↻ ${p.reps||0}</span></div>${(p.comments||[]).length?`<div class="wbc2">${p.comments.slice(-3).map(c=>`<div class="wbc2i"><b>${esc(c.who==="user"?(S.user.name||"我"):wbName({who:c.who}))}</b>：${esc(c.text)}</div>`).join("")}</div>`:""}</div><div style="height:20px"></div></div>`
}
