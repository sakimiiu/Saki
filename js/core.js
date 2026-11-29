
/* ==================== 默认数据与本地状态 ==================== */
const STANDALONE=!!(window.navigator.standalone||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches));
if(STANDALONE)document.documentElement.setAttribute('data-standalone','1');
function fitFull(){const r=document.documentElement;if(!STANDALONE)return;
 if(!window.matchMedia("(max-width:499px)").matches){r.style.removeProperty("--fh");return}
 const portrait=window.innerHeight>=window.innerWidth;
 const sh=portrait?Math.max(screen.width,screen.height):0;
 r.style.setProperty("--fh",Math.max(window.innerHeight,sh)+"px")}
function fullH(){const v=parseFloat(document.documentElement.style.getPropertyValue("--fh"));return v>0?v:window.innerHeight}
fitFull();window.addEventListener("resize",fitFull);window.addEventListener("orientationchange",()=>setTimeout(fitFull,200));window.addEventListener("pageshow",fitFull);
const KEY="miniphone-v3";
const BG=["#f56040","#833ab4","#0a84ff","var(--blue)","#ff9f0a","#e1306c","#5e5ce6","#30b0c7"];
const DEF={user:{name:"我",emoji:"😎",bg:"#5e5ce6"},ai:{on:true,global:"你是在手机聊天软件里和用户聊天的角色。回复像真人发消息一样简短自然，一般1-3句，可用少量表情符号，不要自称人工智能，保持角色设定不变。",len:"短",provider:"openai",base:"https://api.deepseek.com",key:"",model:"deepseek-flash",deploy:"cloud",priceHit:0.5,priceMiss:2,priceOut:8,models:[]},img:{on:true,deploy:"cloud",protocol:"openai",base:"https://api.openai.com/v1",key:"",model:"gpt-image-2.5-flare",price:0.15,models:[],perms:{line:true,x:true,ig:true,cal:false,book:false}},tts:{on:false,deploy:"cloud",protocol:"minimax",base:"https://api.minimax.chat/v1",key:"",group:"",model:"speech-01-turbo",voice:"",price:3.5,auto:false,voices:[]},usage:{textHit:0,textMiss:0,textOut:0,img:0,ttsChars:0},ui:{mode:"auto",skin:"line",theme:5,wall:0,img:null,sb:"auto",dock:["list","x","ig"],home:["set"],layoutV:0,layout:[],glass:false,glassFrost:30,glassTrans:65,glassRefract:14,glassHighlight:60,glassShadow:24,bold:false,fs:1,themeHex:"",sbSync:true,icons:{}},bill:[],billCfg:{pi:0,po:0,cur:"¥"},x:{on:true,every:120,n:4,last:0,seeded:0,v:2,follow:{}},
ig:{on:true,every:720,n:2,last:0,unread:0,rot:0,follow:{},img:{base:"",key:"",model:"gpt-image-1"},posts:[]},
preset:{},params:{temperature:0.85,topP:0.95,rep:1.12,repMode:"frequency",maxTokens:800,context:20},cards:[],users:[],world:[],mem:{text:"",rounds:20,auto:false,byChar:{},byUser:{},struct:{},profile:{identity:"",habits:"",tone:""},cnt:{},v:0},weather:{mode:"character",char:"",city:"东京",data:null,ts:0,bg:null},widgetBg:{calendar:null,weather:null,clock:null,photos:null},bubbleGlass:{refract:10,highlight:60,shadow:24},bubbleImgs:{},cal:{events:[],monday:true,sync:true,dots:true},books:[],bookCfg:{font:18,theme:"paper",char:""},
glass:{r:28,ar:0.3333,soft:34,fit:1,tx:{nfs:20,hfs:11,bfs:11,lfs:10,g0:11,g1:2,g2:5,g3:5},t:{blur:10,opacity:55,sat:170,bri:108,hi:60,noise:8},b:{blur:12,opacity:50,sat:160,bri:104,hi:46,noise:10},imgs:{top:{kind:"none"},bottom:{kind:"none"},avatar:{kind:"sample"}}},
chars:[]};
let S=JSON.parse(JSON.stringify(DEF));
try{const x=localStorage.getItem(KEY);if(x)S=JSON.parse(x)}catch(e){}
// 用默认值补齐（深层对象递归，数组不共享引用）
 const mergeDef=(d,c)=>{const o={...d,...c};for(const k in d){const b=d[k],v=c==null?undefined:c[k];o[k]=Array.isArray(b)?(Array.isArray(v)?v:b.slice()):(b&&typeof b==="object")?mergeDef(b,v&&typeof v==="object"&&!Array.isArray(v)?v:{}):(v===undefined?b:v)}return o};
 ["ai","img","tts","usage","x","ui","mem","bubbleGlass","bubbleImgs","weather","widgetBg","cal","bookCfg","user","billCfg","preset","params","ig","glass"].forEach(k=>{S[k]=mergeDef(DEF[k],S[k])});
 S.books=Array.isArray(S.books)?S.books:[];S.hiddenApps=Array.isArray(S.hiddenApps)?S.hiddenApps:[];S.bill=S.bill||[];
S.ig.follow=(S.ig.follow&&typeof S.ig.follow==="object")?S.ig.follow:{};if(!Array.isArray(S.ig.posts))S.ig.posts=[];if(S.ig.last===0||S.ig.last==null)S.ig.last=Date.now();if(S.ig.posts.length>18)S.ig.posts=S.ig.posts.sort((a,b)=>b.ts-a.ts).slice(0,18);
if(!S.imgV){const old=S.ig.img||{};S.img={...DEF.img,base:old.base||DEF.img.base,key:old.key||"",model:old.model||DEF.img.model};S.imgV=1}
if(!Array.isArray(S.ai.models))S.ai.models=[];if(!Array.isArray(S.img.models))S.img.models=[];if(!Array.isArray(S.tts.voices))S.tts.voices=[];
if(!Array.isArray(S.cards))S.cards=[];if(!Array.isArray(S.users))S.users=[];S.world=Array.isArray(S.world)?S.world:[];
 (S.cards||[]).forEach(c=>{if(c.core===undefined)c.core=cardCoreCompose(c)});
 (S.cards||[]).forEach(c=>{const r=String(c.routine||"").trim();if(r&&!String(c.core||"").includes(r))c.core=(c.core?c.core+"\n":"")+"日常作息："+r});
if(!Array.isArray(S.chars))S.chars=[];if(!Array.isArray(S.tweets))S.tweets=[];if(!S.x.follow||typeof S.x.follow!=="object")S.x.follow={};
delete S.music;delete S.plays;
if(S.chars.length&&S.chars.every(c=>(c.id==="c1"||c.id==="c2")&&c.msgs&&c.msgs.length<2))S.chars=JSON.parse(JSON.stringify(DEF.chars));
S.chars.forEach(c=>{c.rel=c.rel||[];c.lang=c.lang||"";c.handle=c.handle||(c.ig&&c.ig.user)||"";c.bio=c.bio||""});
if(S.ai.base==="https://api.openai.com/v1"&&!S.ai.key){S.ai.base=DEF.ai.base;S.ai.model=DEF.ai.model}

const save=()=>{try{clockMat()}catch(e){}
 if(__idbReady){try{storeFlush();localStorage.setItem(KEY,JSON.stringify({__idb:true,at:Date.now()}))}catch(e){try{console.warn("save(idx) failed:",e)}catch(_){}}
  return;
 }
 const w=()=>localStorage.setItem(KEY,JSON.stringify(S));
 try{w()}catch(e){
  const quota=e&&(/quota/i.test(e.name||"")||/quota/i.test(e.message||""));
  if(!quota){try{console.warn("save failed:",e)}catch(_){}return}
  pruneStore();
  try{w()}catch(e2){try{toast("存储空间不足（约 "+Math.round(JSON.stringify(S).length/1024)+" KB）")}catch(_){}}
 }
};
function pruneStore(){try{
 if(Array.isArray(S.bill)&&S.bill.length>80)S.bill=S.bill.slice(-80);
 (S.chars||[]).forEach(c=>{if((c.msgs||[]).length>200)c.msgs=c.msgs.slice(-200);if((c.stk||[]).length>24)c.stk=c.stk.slice(-24)});
 (S.groups||[]).forEach(g=>{if((g.msgs||[]).length>150)g.msgs=g.msgs.slice(-150)});
 (S.dates||[]).forEach(d=>{if((d.msgs||[]).length>120)d.msgs=d.msgs.slice(-120)});
 if(Array.isArray(S.tweets)&&S.tweets.length>50)S.tweets=S.tweets.slice(0,50).map((x,i)=>i<10?x:Object.assign({},x,{img:undefined}));
 if(S.ig&&Array.isArray(S.ig.posts)&&S.ig.posts.length>8)S.ig.posts=S.ig.posts.slice(0,8).map((p,i)=>i<3?p:Object.assign({},p,{img:""}));
 if(S.mem&&S.mem.struct){const ks=Object.keys(S.mem.struct);if(ks.length>12)ks.slice(0,ks.length-12).forEach(k=>delete S.mem.struct[k])}
 }catch(e){}}
function storeStats(){const out=[];for(const k in S){let n=0;try{n=(JSON.stringify(S[k])||"").length}catch(e){}if(n)out.push([k,n])}out.sort((a,b)=>b[1]-a[1]);return out}
function quotaInfo(){var el=document.getElementById("qbox");if(!el)return;
 if(navigator.storage&&navigator.storage.estimate){navigator.storage.estimate().then(function(e){el.textContent="已用 "+(Math.round(e.usage/104857.6)/10)+" MB / 上限 "+Math.round(e.quota/1048576)+" MB"}).catch(function(){el.textContent="查询失败"})}
 else el.textContent="当前环境不支持查询配额"}
function persistAsk(){if(navigator.storage&&navigator.storage.persist){navigator.storage.persist().then(function(ok){toast(ok?"已获得持久化存储":"浏览器拒绝了持久化申请")}).catch(function(){toast("当前环境不支持")})}else toast("当前环境不支持")}
function lsReport(){
 const out=[];
 try{
  for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);
   let s=0;try{s=(localStorage.getItem(k)||"").length}catch(e){}
   out.push({k:k,n:s});
  }
 }catch(e){}
 out.sort((a,b)=>b.n-a.n);
 return out;
}
function lsPurge(){
 let n=0;
 lsReport().forEach(x=>{if(x.k!==KEY){try{localStorage.removeItem(x.k);n++}catch(e){}}});
 render();toast("已清理 "+n+" 个旧键");
}
function wipeAll(){
 askOk("这会删除整机所有数据：角色、聊天、角色卡、世界书、记忆、图片。确定？",()=>{
  askOk("真的确定？删除后无法恢复。",()=>{
   try{localStorage.clear()}catch(e){}
   try{indexedDB.deleteDatabase("miniphone-store")}catch(e){}
   try{const req=indexedDB.deleteDatabase("miniphone-glass");req.onsuccess=req.onerror=req.onblocked=()=>location.reload();setTimeout(()=>location.reload(),1200)}catch(e){location.reload()}
  })
 })
}
function exportAll(){
 const data={app:"mini-phone",v:1,at:new Date().toISOString(),s:S};
 const blob=new Blob([JSON.stringify(data)],{type:"application/json"});
 const a=document.createElement("a");
 a.href=URL.createObjectURL(blob);
 a.download="miniphone-backup-"+new Date().toISOString().slice(0,10)+".json";
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 toast("已导出（"+Math.round(JSON.stringify(data).length/1024)+" KB）")
}
function importAll(inp){
 const f=inp.files&&inp.files[0];if(!f)return;
 const r=new FileReader();
 r.onload=()=>{
  let d;try{d=JSON.parse(String(r.result))}catch(e){return toast("文件解析失败")}
  const s=d&&(d.s||d);
  if(!s||typeof s!=="object"||(!s.chars&&!s.user))return toast("不是有效的备份文件");
  askOk("导入会覆盖当前全部数据，确定继续？",()=>{
   Object.keys(S).forEach(k=>{try{delete S[k]}catch(e){}});
   Object.assign(S,s);
   try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast("本地存储写入失败")}
   toast("已恢复，正在重启…");
   setTimeout(()=>location.reload(),600)
  })
 };
 r.readAsText(f)
}
function exportChar(){const c=(S.chars||[]).find(x=>x.id===(V.id||""))||(S.chars||[])[0];if(!c)return toast("没有角色");
 const data={app:"mini-phone-char",v:1,char:c,card:cardFor(c)||null};
 const blob=new Blob([JSON.stringify(data)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="char-"+String(c.name||"role")+".json";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast("已导出角色")}
const TPL_BUILTIN=[
 {kind:"card",name:"温柔学姐",data:{core:"温柔体贴的学姐，说话慢、爱照顾人，会记得你提过的小事。\n口头禅：「慢慢来，不着急。」",title:"学姐",personality:"温柔、耐心、细心"}},
 {kind:"card",name:"冷淡前辈",data:{core:"话少、表情淡的前辈，其实很在意你，只是不擅长表达。\n口头禅：「……知道了。」",title:"前辈",personality:"冷淡、别扭、可靠"}},
 {kind:"world",name:"现代都市·合租",data:{title:"合租公寓",text:"你们住在同一栋公寓的不同房间，公共区域是客厅和厨房。日常会碰面、借东西、一起吃宵夜。",mode:"all"}},
];
function packOf(cardId){
 const card=(S.cards||[]).find(x=>x.id===cardId);if(!card)return null;
 const ch=(S.chars||[]).find(x=>x.id===card.charId)||null;
 const wid=ch?ch.id:null;
 return {app:"mini-phone-pack",v:1,at:new Date().toISOString(),
  card:Object.assign({},card,{charId:null,id:undefined}),
  char:ch?{name:ch.name,persona:ch.persona,emoji:ch.emoji,bg:ch.bg,langs:ch.langs,lang:ch.lang,handle:ch.handle,img:ch.img,imgX:ch.imgX,imgIG:ch.imgIG,personaExtra:ch.personaExtra}:null,
  world:(S.world||[]).filter(w=>!w.chars||!w.chars.length||(wid&&w.chars.includes(wid))),
  presets:((S.preset&&S.preset.schemes)||[]).filter(x=>x.enabled!==false)}
}
function packOne(cardId){
 const d=packOf(cardId);if(!d)return toast("找不到这张卡");
 const blob=new Blob([JSON.stringify(d)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="pack-"+String((d.card&&d.card.name)||"role")+".json";
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 toast("已打包："+String((d.card&&d.card.name)||"角色")+(d.char?"（含角色）":""))
}
function tplPack(){return {app:"mini-phone-tpl",v:1,at:new Date().toISOString(),cards:(S.cards||[]).map(c=>Object.assign({},c)),world:(S.world||[]).map(w=>Object.assign({},w)),presets:((S.preset&&S.preset.schemes)||[]).map(x=>Object.assign({},x))}}
function tplExport(){const d=tplPack();const blob=new Blob([JSON.stringify(d)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="miniphone-templates-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast("已导出模板")}
function tplMerge(d,silent){
 let nc=0,nw=0,np=0;
 const cards=d.cards||d.tpl&&d.tpl.cards||[];
 let newChar=null;
 if(d.char&&typeof d.char==="object"){const ch={id:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),app:appKey(),pid:d.char.name||"新角色",name:d.char.name||"新角色",persona:d.char.persona||"",emoji:d.char.emoji||"🎴",bg:d.char.bg||"#5e5ce6",langs:d.char.langs||[],lang:d.char.lang||"",handle:d.char.handle||"",img:d.char.img||null,imgX:d.char.imgX||null,imgIG:d.char.imgIG||null,rel:[],msgs:[],line:true};S.chars.push(ch);newChar=ch;}
 cards.forEach(c=>{if(!c||!c.core&&!c.name)return;const x=defaultCard();Object.assign(x,c,{id:"card"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),charId:newChar?newChar.id:null});S.cards.push(x);nc++});
 (d.world||[]).forEach(w=>{if(!w||!w.text)return;S.world=S.world||[];S.world.push(Object.assign({},w,{id:"w"+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}));nw++});
 (d.presets||[]).forEach(p=>{if(!p)return;S.preset=S.preset||{};S.preset.schemes=S.preset.schemes||[];S.preset.schemes.push(Object.assign({},p,{id:"ps"+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}));np++});
 save();if(!silent)toast("导入完成：角色卡 "+nc+" · 世界书 "+nw+" · 预设 "+np);return nc+nw+np}
function tplImport(inp){const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{let d;try{d=JSON.parse(String(r.result))}catch(e){return toast("文件解析失败")};if(!d||typeof d!=="object")return toast("无效模板");askOk("导入模板会追加到你的角色卡 / 世界书 / 预设，确定？",()=>{tplMerge(d);go("tpl")})};r.readAsText(f)}
function tplBuilt(){askOk("导入内置示例（2 张角色卡 + 1 个世界书）？",()=>{tplMerge({cards:TPL_BUILTIN.filter(x=>x.kind==="card").map(x=>Object.assign({name:x.name},x.data)),world:TPL_BUILTIN.filter(x=>x.kind==="world").map(x=>Object.assign({},x.data))});go("tpl")})}
function vSched(){const c=schedCfg();
 const num=(k,lb,min,max,step)=>`<div class="row" style="cursor:default"><div class="t"><b>${lb}</b></div><input class="f" style="width:96px;text-align:right" type="number" min="${min}" max="${max}" step="${step||1}" value="${c[k]}" oninput="S.sched.${k}=Math.max(${min},Math.min(${max},+this.value||${min}));save()"></div>`;
 return nav(I.back+" 设置","主动消息","","go('set')")+`<div class="body set">
 <div class="grp"><div class="row" style="cursor:default"><div class="t"><b>开启调度</b><span>关闭后角色不会主动发消息</span></div><div class="sw ${c.on?"on":""}" onclick="S.sched.on=!schedCfg().on;save();render()"></div></div></div>
 <div class="gh">频率</div><div class="grp">
  ${num("every","检查间隔（分钟）",1,180)}
  ${num("minGap","多久没聊才触发（分钟）",5,2880)}
  ${num("capDay","每个角色每天最多",1,20)}
  ${num("capHour","全局每小时最多",1,30)}
  ${num("p","每次检查触发概率（0-1）",0,1,0.05)}
 </div>
 <div class="gh">静默时段</div><div class="grp">
  ${num("quietS","开始（点）",0,23)}
  ${num("quietE","结束（点）",0,23)}
 </div>
 <div class="gh">触发条件</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>约定到期 / 纪念日</b><span>最高优先级，当天只提一次</span></div><span style="color:var(--tx2)">始终启用</span></div><div class="row" style="cursor:default"><div class="t"><b>久未联系</b><span>超过上面的分钟数就进入候选</span></div><span style="color:var(--tx2)">始终启用</span></div></div>
 <div class="grp" style="margin-top:16px"><div class="row" onclick="schedTick(true).then(()=>toast('已检查一次'))"><b style="font-weight:400;color:var(--blue)">立即检查一次</b></div><div class="row" onclick="SCHED_LAST=0;toast('已重置计时')"><b style="font-weight:400;color:var(--blue)">重置计时</b></div></div>
 <div class="gh">状态</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>${SCHED_LAST?("上次心跳 "+new Date(SCHED_LAST).toLocaleTimeString("zh-CN")):"还没跑过"}</b><span>间隔 ${c.every} 分钟 · 概率 ${c.p} · 今日全局 ${(c.win&&c.win.n)||0} 条</span></div></div></div> <div class="gh">执行记录（最近 20 条）</div><div class="grp">${SCHED_LOG.slice(-20).reverse().map(e=>`<div class="row" style="cursor:default"><div class="t"><b>${esc(e.t)} · ${esc(e.kind)}${e.who?" · "+esc(e.who):""}</b><span>${esc(e.text)}</span></div></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有记录，点「立即检查一次」试试</span></div>'}</div> <div class="gf">调度器每 ${c.every} 分钟巡检一次：先看有没有到期事件，再看是否久未联系，命中后按概率决定这次发不发；同一触发原因 12 小时内不会重复，每角色每天、全局每小时都有上限。</div>
 <div style="height:40px"></div></div>`
}
/* ==================== 图标 ==================== */
const I={
circle:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.4"/><path d="M12 3.6c2.6 2.4 4 5.2 4 8.4s-1.4 6-4 8.4c-2.6-2.4-4-5.2-4-8.4s1.4-6 4-8.4z"/></svg>`,
wb:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><ellipse cx="11" cy="14" rx="7" ry="5.4"/><path d="M15.5 4.5c2.6 0 4.6 1.6 4.9 4M15 7.6c1.2 0 2.1.8 2.3 2"/><circle cx="9" cy="13.4" r="1"/><circle cx="13" cy="13.4" r="1"/><path d="M8.8 16.6c1.2.9 3.2.9 4.4 0"/></svg>`,
xhs:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M7.5 9h4M7.5 12.5h4M7.5 16h3"/><path d="M14.5 9.5c1.2 1.4 1.2 3.4 0 4.8M17 11.9h.01"/></svg>`,
back:`<svg width="11" height="19" viewBox="0 0 11 19"><path d="M9.5 1.5 2 9.5l7.5 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
chev:`<svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
plus:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
send:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M21 3 10.5 13.5M21 3l-7 18-3.5-7.5L3 10z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
speaker:`<svg width="16" height="16" viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
search:`<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m11 11 3.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
chat:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 4.5h16v11H11l-4.5 4v-4H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,zzz:`<svg width="26" height="26" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6" fill="#07C160"/><path d="M9.4 6.9c-2.6 0-4.7 1.7-4.7 3.8 0 1.2.6 2.2 1.7 2.9l-.5 1.6 1.8-.9c.5.1 1.1.2 1.7.2 2.6 0 4.7-1.7 4.7-3.8S12 6.9 9.4 6.9z" fill="#fff"/><path d="M15.7 10.4c-2.3 0-4.2 1.5-4.2 3.4 0 1 .5 2 1.5 2.6l-.4 1.4 1.6-.8c.4.1.9.2 1.5.2 2.3 0 4.2-1.5 4.2-3.4s-1.9-3.4-4.2-3.4z" fill="#fff" opacity=".92"/></svg>`,qq:`<svg width="26" height="26" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6" fill="#12B7F5"/><path d="M12 5.2c-2.7 0-4.6 2-4.6 4.7 0 .9.2 1.8.6 2.5-.5.6-1 1.4-1 2.1 0 .5.6.8 1.2.5.4.9 1.2 1.6 2.2 2-.5.3-1.6.9-1.6 1.4 0 .5 2.8.8 3.2 0 .1-.3-.4-.8-.8-1.2.9-.4 1.7-1 2.1-1.8.6.2 1.2-.1 1.2-.6 0-.7-.5-1.5-.9-2.1.4-.7.6-1.6.6-2.5 0-2.7-1.9-4.7-4.6-4.7z" fill="#fff"/></svg>`,
user:`<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
xlogo:`<svg width="22" height="22" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/></svg>`,xline:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 4.5 19 19.5M19 4.5 5 19.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
refresh:`<svg width="22" height="22" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
rt:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 11V9a3 3 0 0 1 3-3h11l-3-3M20 13v2a3 3 0 0 1-3 3H6l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
heart:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 6.1-8 11-8 11z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
heartF:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 6.1-8 11-8 11z" fill="#f91880" stroke="#f91880" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
cmt:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 1 0 4 16l4.5 1-1.2-4.3A8.5 8.5 0 0 0 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
share:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
suki:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/></svg>`,
con:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3.2"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><path d="M17 8h4M17 12h4"/></svg>`,
diary:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h11a2 2 0 0 1 2 2V20H7a2 2 0 0 1-2-2z"/><path d="M5 6.5h13M9 10h6M9 14h4"/></svg>`,
music:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="17" r="2.6"/><circle cx="17" cy="15" r="2.6"/><path d="M9.6 17V7l9.8-2v10"/></svg>`,
map:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6.5-5.6 6.5-10a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21z"/><circle cx="12" cy="11" r="2.4"/></svg>`,
oracle:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/><path d="M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z"/></svg>`,
kook:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h16v10H11l-4.5 3.5V15.5H4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/></svg>`,
theater:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.6A2.6 2.6 0 0 1 6.6 3H20v14.6H6.6A2.6 2.6 0 0 0 4 20.2z"/><path d="M4 20.2A2.6 2.6 0 0 1 6.6 17.6H20V21H6.6A2.6 2.6 0 0 1 4 20.2z"/></svg>`,
gear:`<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="2.75 2.75"/><circle cx="12" cy="12" r="5.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
home:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M5.5 9.5V21h13V9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
bell:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
bookmark:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4.2-6 4.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
bookmarkF:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4.2-6 4.2z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
views:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M5 20V14M10 20V9M15 20V12M20 20V5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
verified:`<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2l2.4 2.2 3.2-.4 1 3.1 3 1.3-1 3.1 1 3.1-3 1.3-1 3.1-3.2-.4L12 22l-2.4-2.2-3.2.4-1-3.1-3-1.3 1-3.1-1-3.1 3-1.3 1-3.1 3.2.4z" fill="#1d9bf0"/><path d="M10.8 15.4 7.6 12l1.4-1.4 1.8 1.8 4.2-4.2 1.4 1.4z" fill="#fff"/></svg>`,
trash:`<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
close:`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
more:`<svg width="18" height="18" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="19" cy="12" r="1.7" fill="currentColor"/></svg>`,
homeF:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" fill="currentColor"/></svg>`,
bellF:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6zM10 19a2 2 0 0 0 4 0z" fill="currentColor"/></svg>`,
userF:`<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6z" fill="currentColor"/></svg>`,
spark:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 2.5l1.9 6.1 6.1 1.9-6.1 1.9L12 18.5l-1.9-6.1L4 10.5l6.1-1.9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M19 15.5l.7 2.2 2.3.8-2.3.8-.7 2.2-.7-2.2-2.3-.8 2.3-.8z" fill="currentColor"/></svg>`,
igcam:`<svg width="26" height="26" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg>`,cal:`<svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M7 3v4M17 3v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="13" r="1" fill="currentColor"/><circle cx="12" cy="13" r="1" fill="currentColor"/><circle cx="16" cy="13" r="1" fill="currentColor"/><circle cx="8" cy="17" r="1" fill="currentColor"/><circle cx="12" cy="17" r="1" fill="currentColor"/></svg>`,book:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 4.5h6.5A3.5 3.5 0 0 1 14 8v12H7.5A3.5 3.5 0 0 0 4 23.5zM20 4.5h-6.5A3.5 3.5 0 0 0 10 8v12h6.5a3.5 3.5 0 0 1 3.5 3.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`};
I.suki=`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 20.4S3.5 15.2 3.5 9.4A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8.5 2.1c0 5.8-8.5 11-8.5 11z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12.6" r="1.2" fill="currentColor"/></svg>`;const THEMES=[{n:"绿色",a:"#06c755",b:"#8de055"},{n:"iOS 蓝",a:"#0a84ff",b:"#a6d1ff"},{n:"樱花粉",a:"#ff5e8a",b:"#ffc1d6"},{n:"薰衣草",a:"#7c5cff",b:"#d3c6ff"},{n:"橘子",a:"#ff9500",b:"#ffd9a0"},{n:"黑白（默认）",a:"#000000",b:"#d9d9d9"}];
const WALLS=[{c:"linear-gradient(160deg,#f4f6f9,#e9edf3 58%,#dce3ec)",d:0},{c:"linear-gradient(160deg,#0f172a,#1e3a8a 60%,#38bdf8)",d:1},{c:"linear-gradient(160deg,#134e4a,#10b981 60%,#a3e635)",d:1},{c:"linear-gradient(160deg,#f43f5e,#fb923c)",d:1},{c:"linear-gradient(160deg,#fde68a,#fbcfe8)",d:0},{c:"linear-gradient(160deg,#e0f2fe,#ddd6fe)",d:0}];
function bubbleOwner(){const u=activeUser();return (u&&u.id)||"user"}
function bubbleCfg(){const k=bubbleOwner();if(!S.bubbleImgs)S.bubbleImgs={};if(!S.bubbleImgs[k])S.bubbleImgs[k]={user:null,char:null};return S.bubbleImgs[k]}
function applyUI(){const U=S.ui,t=THEMES[U.theme]||THEMES[5],r=document.documentElement;r.dataset.skin=U.skin||"line";const _bw=c=>c==="#000000"&&(r.dataset.theme==="dark"||(r.dataset.theme!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))?"#ffffff":c;r.style.setProperty("--blue",_bw(U.themeHex&&/^#[0-9a-f]{6}$/i.test(U.themeHex)?U.themeHex:t.a));r.style.setProperty("--user",U.themeHex&&/^#[0-9a-f]{6}$/i.test(U.themeHex)?U.themeHex:t.b);r.style.setProperty("--fs",(Number.isFinite(+U.fs)&&+U.fs>=0.8&&+U.fs<=1.4)?+U.fs:1);document.body.classList.toggle("bold",!!U.bold);if(U.mode==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",U.mode);document.body.classList.toggle("glass",!!U.glass);applyWall();const frost=Math.max(0,Math.min(50,Number.isFinite(+U.glassFrost)?+U.glassFrost:30)),trans=Math.max(0,Math.min(100,Number.isFinite(+U.glassTrans)?+U.glassTrans:65)),k=1-trans/100,la=0.04+k*0.34,da=0.14+k*0.50,b=document.body;b.style.setProperty("--gl-a-light",la.toFixed(3));b.style.setProperty("--gl-a2-light",(la*0.36).toFixed(3));b.style.setProperty("--gl-field-light",(0.10+k*0.18).toFixed(3));b.style.setProperty("--gl-a-dark",da.toFixed(3));b.style.setProperty("--gl-a2-dark",(da*0.38).toFixed(3));b.style.setProperty("--gl-field-dark",(0.04+k*0.14).toFixed(3));b.style.setProperty("--gl-blur","blur("+frost+"px) saturate(160%)");b.style.setProperty("--gl-blur-soft","blur("+Math.round(frost*0.65)+"px) saturate(155%)");const ref=Math.max(0,Math.min(60,Number.isFinite(+U.glassRefract)?+U.glassRefract:14)),hi=Math.max(0,Math.min(100,Number.isFinite(+U.glassHighlight)?+U.glassHighlight:60)),sh=Math.max(0,Math.min(60,Number.isFinite(+U.glassShadow)?+U.glassShadow:24));b.style.setProperty("--gl-refract",ref+"px");b.style.setProperty("--gl-highlight","rgba(255,255,255,"+(0.12+hi/100*0.72).toFixed(2)+")");b.style.setProperty("--gl-edge","rgba(255,255,255,"+(0.04+hi/100*0.24).toFixed(2)+")");b.style.setProperty("--gl-shadow-blur",sh+"px");b.style.setProperty("--gl-shadow-alpha",(0.05+(1-trans/100)*0.22).toFixed(2));const B=S.bubbleGlass||{refract:6,highlight:60,shadow:24},br=Math.max(0,Math.min(60,+B.refract||0)),bh=Math.max(0,Math.min(100,+B.highlight||0)),bs=Math.max(0,Math.min(60,+B.shadow||0));b.style.setProperty("--bub-refract",br+"px");b.style.setProperty("--bub-highlight","rgba(255,255,255,"+(0.12+bh/100*0.72).toFixed(2)+")");b.style.setProperty("--bub-edge","rgba(255,255,255,"+(0.04+bh/100*0.24).toFixed(2)+")");b.style.setProperty("--bub-shadow-blur",bs+"px");b.style.setProperty("--bub-shadow-alpha",(0.08+bs/100*0.24).toFixed(2));const BI=bubbleCfg();b.classList.toggle("bub-user",!!BI.user);b.classList.toggle("bub-char",!!BI.char);if(BI.user)b.style.setProperty("--bubble-user-img","url(\""+BI.user+"\")");else b.style.removeProperty("--bubble-user-img");if(BI.char)b.style.setProperty("--bubble-char-img","url(\""+BI.char+"\")");else b.style.removeProperty("--bubble-char-img")}
function setGlassFrost(v){S.ui.glassFrost=Math.max(0,Math.min(50,+v||0));save();applyUI();const b=document.getElementById("glassFrostVal");if(b)b.textContent=S.ui.glassFrost+"px"}
function setGlassTrans(v){S.ui.glassTrans=Math.max(0,Math.min(100,+v||0));save();applyUI();const b=document.getElementById("glassTransVal");if(b)b.textContent=S.ui.glassTrans+"%"}
function setGlassArg(key,v){const lim={glassRefract:[0,60],glassHighlight:[0,100],glassShadow:[0,60]}[key]||[0,100];S.ui[key]=Math.max(lim[0],Math.min(lim[1],+v||0));save();applyUI();const id={glassRefract:"glassRefractVal",glassHighlight:"glassHighlightVal",glassShadow:"glassShadowVal"}[key],b=document.getElementById(id);if(b)b.textContent=S.ui[key]+(key==="glassHighlight"?"%":"px")}
function setFS(v){const n=Math.max(85,Math.min(130,Math.round(+v||100)));S.ui.fs=n/100;save();applyUI();const b=$("#fsVal");if(b)b.textContent=n+"%"}function toggleGlass(){S.ui.glass=!S.ui.glass;save();applyUI();render();toast(S.ui.glass?"液态玻璃已开启":"液态玻璃已关闭")}
const wallCSS=()=>S.ui.img?`url('${S.ui.img}') center/cover`:(WALLS[S.ui.wall]||WALLS[0]).c;
const wallDark=()=>S.ui.img?S.ui.imgD!==0:(WALLS[S.ui.wall]||WALLS[0]).d===1;
const homeCol=()=>S.ui.sb==="dark"?"#000":S.ui.sb==="light"?"#fff":wallDark()?"#fff":"#000";
function applyWall(){const w=document.getElementById("wall");if(!w)return;w.style.background=wallCSS();w.style.backgroundSize="cover";w.style.backgroundPosition="center";
 const root=document.documentElement,bd=document.body,mob=window.matchMedia("(max-width:499px)").matches;
 const bg=document.getElementById("bgl");if(bg){bg.style.display=mob?"block":"none";bg.style.background=mob?wallCSS():"none";bg.style.backgroundColor=mob?"#e9edf3":"transparent"}
 if(w)w.style.display=mob?"none":"block";
 const base=(()=>{const mm=wallCSS().match(/#[0-9a-fA-F]{6}/g);return mm&&mm.length?mm[mm.length-1]:"#dce3ec"})();
 const tmeta=document.querySelector("meta[name=\"theme-color\"]");if(tmeta)tmeta.setAttribute("content",base);
 if(bg)bg.style.backgroundColor=mob?base:"transparent";
 root.style.background=mob?base:"#111";
 root.style.backgroundColor=mob?base:"#111";
 root.style.backgroundAttachment="";
 root.style.backgroundSize=mob?"cover":"";
 root.style.backgroundPosition=mob?"center":"";
 root.style.backgroundRepeat=mob?"no-repeat":"";
 if(bd){bd.style.background=mob?base:"#111";bd.style.backgroundColor=mob?base:"#111"}}
function initKeyboard(){const vv=window.visualViewport;if(!vv)return;let raf=0;const update=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const H=Math.max(window.innerHeight,fullH());const kb=Math.max(0,Math.min(H*.55,H-vv.height-vv.offsetTop));const _ios=/iPhone|iPad|iPod/i.test(navigator.userAgent);const _extra=(_ios&&kb>60)?44:0;document.documentElement.style.setProperty("--kb",Math.round(Math.min(H*0.72,kb+_extra))+"px");document.body.classList.toggle("kb-open",kb>60);if(kb>60){const m=document.getElementById("msgs");if(m)setTimeout(()=>{m.scrollTop=m.scrollHeight},80)}})};vv.addEventListener("resize",update);vv.addEventListener("scroll",update);window.addEventListener("orientationchange",update);document.addEventListener("focusin",e=>{if(e.target.matches("input,textarea"))setTimeout(update,250)});update()}
/* ==================== 通用工具 ==================== */
function toast(t){let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";$("#phone").appendChild(e)}e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,2400)}
const hm=()=>{const d=new Date();return d.getHours()+":"+String(d.getMinutes()).padStart(2,"0")};
const hmd=()=>{const d=new Date();return (d.getMonth()+1)+"月"+d.getDate()+"日"};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let V={n:"home"},ICON_TARGET=null,D=null,busy=false,E=null,R=null,lp,xbusy=false,igbusy=false,IGGEN=0,IGB=null;
const clone=o=>JSON.parse(JSON.stringify(o));
function avImg(c){const n=(V&&V.n)||"";const k=/^ig/.test(n)?"imgIG":/^x/.test(n)?"imgX":"img";return (c&&(c[k]||c.img))||""}
function av(c,s){const st=`width:${s}px;height:${s}px`;const _im=avImg(c);
 if(_im)return `<img class="av" style="${st}" src="${_im}">`;
 return `<div class="av" style="${st};background:${c.bg};font-size:${s*.5}px">${esc(c.emoji||(c.name||"?")[0])}</div>`}
let HIST=[];function go(n,x={}){if(V&&V.n&&V.n!==n){if(n==="home")HIST=[];else HIST.push({...V})}V={n,...x};render()}function goBack(){const p=HIST.pop();if(p){V=p;render()}else{V={n:"home"};render()}}
const APP_IDS=["qq","wb","xhs","circle","today","cal","book","set","suki","diary","music","map","oracle","kook","theater"];
const sv=p=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
I.diary=sv('<path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v14A1.5 1.5 0 0 1 17 20.5H6zM6 3.5v17M9.5 8h5M9.5 11.5h5"/>');I.music=sv('<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>');I.date=sv('<path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 6.1-8 11-8 11z"/>');I.oracle=sv('<circle cx="12" cy="10" r="6.5"/><path d="M7 19h10M9 16.5l-1 2.5h8l-1-2.5M9 7.5c1-1 2-1.4 3-1.4"/>');I.kook=sv('<path d="M5 5h14v10H11l-4 4v-4H5z"/><path d="M10 8l-1 5M14 8l-1 5M8 9.5h7.5M7.5 12h7.5"/>');I.theater=sv('<path d="M4 4h16v6c0 5-3.5 8-8 8s-8-3-8-8z"/><path d="M8.5 9.5h.01M15.5 9.5h.01M9 13c1 1.2 2 1.7 3 1.7s2-.5 3-1.7"/>');I.map=sv('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>');
I.con=`<svg width="24" height="24" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7.8 17c.6-2 2.2-3 4.2-3s3.6 1 4.2 3M3 7.5h2M3 12h2M3 16.5h2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
let ICON_EDIT=false,PRESS=null,DRAG=null;
const GRID_COLS=4,GRID_ROWS=6,MAX_PAGES=8;let HOME_PAGE=0;
/* ==================== 主屏图标与小组件 ==================== */
const WIDGETS={
 clock:{label:"时钟",w:2,h:2},
 weather:{label:"天气",w:2,h:2},
 photos:{label:"相册",w:2,h:2},
 calendar:{label:"日历",w:2,h:2},

 linechat:{label:"聊天",w:2,h:2},
 profile:{label:"资料卡",w:4,h:3}
};
function defaultWidgets(){return []}
function clampInt(v,a,b){v=Math.round(+v||0);return Math.max(a,Math.min(b,v))}
function overlap(items,x,y,w,h,except,pg){return (items||[]).some(it=>it.id!==except&&(it.p||0)===(pg||0)&&x<it.x+it.w&&x+w>it.x&&y<it.y+it.h&&y+h>it.y)}
function findFree(items,w,h,px,py,pg){
 const maxX=GRID_COLS-w,maxY=GRID_ROWS-h;
 const sx=clampInt(px,0,maxX),sy=clampInt(py,0,maxY),cand=[];
 for(let y=0;y<=maxY;y++)for(let x=0;x<=maxX;x++){if(!overlap(items,x,y,w,h,undefined,pg))cand.push({x,y,d:(x-sx)*(x-sx)+(y-sy)*(y-sy)})}
 cand.sort((a,b)=>a.d-b.d||a.y-b.y||a.x-b.x);
 return cand[0]||null;
}
function pageCount(){let n=1;(S.ui.layout||[]).forEach(o=>{n=Math.max(n,(o.p||0)+1)});return Math.min(n,MAX_PAGES)}
function findFreeAny(items,w,h,px,py,start){
 const order=[];const s=clampInt(start,0,MAX_PAGES-1);order.push(s);for(let i=0;i<MAX_PAGES;i++)if(i!==s)order.push(i);
 for(const pg of order){const p=findFree(items,w,h,px,py,pg);if(p)return {x:p.x,y:p.y,p:pg}}
 return null;
}
function compactPages(){
 const lay=S.ui.layout||[];const used=[...new Set(lay.map(o=>o.p||0))].sort((a,b)=>a-b);
 const map=new Map(used.map((p,i)=>[p,i]));lay.forEach(o=>{o.p=map.get(o.p||0)||0});
 HOME_PAGE=Math.max(0,Math.min(HOME_PAGE,Math.max(0,used.length-1)));save();
}
function ensureAppIcons(){
 if(!Array.isArray(S.ui.layout))S.ui.layout=[];
 const have=new Set(S.ui.layout.filter(o=>o.k==="app").map(o=>o.id));
 (S.ui.dock||[]).forEach(id=>have.add(id));
 const miss=APP_IDS.filter(id=>!have.has(id));
 if(!miss.length)return 0;
 miss.forEach(id=>{
  let pg=0,pos=null;
  while(pg<MAX_PAGES&&!pos){pos=findFree(S.ui.layout,1,1,0,0,pg);if(!pos)pg++}
  if(!pos){pg=MAX_PAGES-1;pos=findFree(S.ui.layout.filter(o=>(o.p||0)===pg),1,1,0,0,pg)}
  if(!pos)return;
  S.ui.layout.push({k:"app",id:id,x:pos.x,y:pos.y,w:1,h:1,p:pg});
 });
 save();return miss.length;
}
function tidyHome(){
 if(!Array.isArray(S.ui.layout))return 0;
 let moved=0;const seen=new Set(),out=[];
 (S.ui.layout||[]).forEach(o=>{if(o.k==="app"){if(seen.has(o.id)){moved++;return}seen.add(o.id)}out.push(o)});
 S.ui.layout=out;
 S.ui.layout.filter(o=>o.k==="app").forEach(o=>{
  const clash=S.ui.layout.some(x=>x!==o&&(x.p||0)===(o.p||0)&&o.x<x.x+x.w&&o.x+o.w>x.x&&o.y<x.y+x.h&&o.y+o.h>x.y);
  if(!clash)return;
  const pos=findFree(S.ui.layout.filter(x=>x!==o),1,1,0,0,o.p||0);
  if(pos){o.x=pos.x;o.y=pos.y;moved++}
 });
 save();return moved;
}
function normalizeApps(){
 if(S.ui.noConV!==1){S.ui.noConV=1;S.ui.layout=(S.ui.layout||[]).filter(o=>o.id!=="con"&&o.id!=="tpl"&&o.id!=="list"&&o.id!=="x"&&o.id!=="ig"&&o.id!=="wx")}
 if(!S.bw){S.bw=1;S.ui.theme=5;S.ui.themeHex="";try{applyUI()}catch(e){}}
 if(!S.ui.layoutV||S.ui.layoutV<2){
  S.ui.layout=(S.ui.layout||[]).map(o=>o.k==="app"?{...o,w:1,h:1}:o);
 }
 const oldDock=Array.isArray(S.ui.dock)?S.ui.dock.slice():[];
 const dock=[],seen=new Set(),hidden=Array.isArray(S.hiddenApps)?S.hiddenApps:[];
 oldDock.forEach(id=>{const ok=(id==="list")||APP_IDS.includes(id);if(ok&&id!=="x"&&id!=="ig"&&!hidden.includes(id)&&!seen.has(id)&&dock.length<4){seen.add(id);dock.push(id)}});
 if(!dock.length)dock.push("list");
 ["wb","xhs","set"].forEach(id=>{if(dock.length<3&&!dock.includes(id))dock.push(id)});
 if(!S.ui.layoutV){
  const layout=defaultWidgets();
  const oldHome=Array.isArray(S.ui.home)?S.ui.home.slice():[];
  const addApp=id=>{if(!APP_IDS.includes(id)||dock.includes(id)||layout.some(x=>x.k==="app"&&x.id===id))return;const p=findFree(layout,1,1,0,2);if(p)layout.push({k:"app",id,x:p.x,y:p.y,w:1,h:1})};
  oldHome.forEach(addApp);
  APP_IDS.forEach(id=>{if(!dock.includes(id))addApp(id)});
  S.ui.layout=layout;S.ui.layoutV=1;delete S.ui.home;
 }
 const layout=[],seenWidgets=new Set();
 (Array.isArray(S.ui.layout)?S.ui.layout:[]).forEach(it=>{
  if(!it||!it.k)return;
  if(it.k==="app"){
   if(!APP_IDS.includes(it.id)||hidden.includes(it.id)||dock.includes(it.id)||layout.some(x=>x.k==="app"&&x.id===it.id))return;
   let x=clampInt(it.x,0,GRID_COLS-1),y=clampInt(it.y,0,GRID_ROWS-1);
   let pg=clampInt(it.p,0,MAX_PAGES-1);if(overlap(layout,x,y,1,1,undefined,pg)){const p=findFreeAny(layout,1,1,x,y,pg);if(!p)return;x=p.x;y=p.y;pg=p.p}
   layout.push({k:"app",id:it.id,x,y,w:1,h:1,p:pg});
  }else if(it.k==="widget"){
   const def=WIDGETS[it.type];if(!def||seenWidgets.has(it.type))return;
   seenWidgets.add(it.type);
   let x=clampInt(it.x,0,GRID_COLS-def.w),y=clampInt(it.y,0,GRID_ROWS-def.h);
   let pg=clampInt(it.p,0,MAX_PAGES-1);if(overlap(layout,x,y,def.w,def.h,undefined,pg)){const p=findFreeAny(layout,def.w,def.h,x,y,pg);if(!p)return;x=p.x;y=p.y;pg=p.p}
   layout.push({k:"widget",id:it.id||("w_"+it.type),type:it.type,x,y,w:def.w,h:def.h,p:pg});
  }
 });
 APP_IDS.forEach(id=>{
  if(hidden.includes(id)||dock.includes(id)||layout.some(x=>x.k==="app"&&x.id===id))return;
  const p=findFreeAny(layout,1,1,0,2,0);
  if(p)layout.push({k:"app",id,x:p.x,y:p.y,w:1,h:1,p:p.p});
  else if(dock.length<4)dock.push(id);
 });
 if(!layout.some(o=>o.k==="widget"&&o.type==="weather")){const p=findFreeAny(layout,2,2,0,2,0);if(p)layout.push({k:"widget",id:"w_weather",type:"weather",x:p.x,y:p.y,w:2,h:2,p:p.p})}
 if(!dock.length){
  ["list","x","ig"].forEach(id=>{if(dock.includes(id))return;dock.push(id);const i=layout.findIndex(o=>o.k==="app"&&o.id===id);if(i>=0)layout.splice(i,1)});
 }
 S.ui.dock=dock;S.ui.layout=layout;S.ui.layoutV=2;delete S.ui.home;save();
}
function restoreDock(){
 const want=["list","x","ig"],dock=(S.ui.dock||[]).slice(),layout=(S.ui.layout||[]).map(o=>({...o}));
 want.forEach(id=>{if(dock.includes(id))return;dock.push(id);const i=layout.findIndex(o=>o.k==="app"&&o.id===id);if(i>=0)layout.splice(i,1)});
 S.ui.dock=dock.slice(0,4);S.ui.layout=layout;save();render();toast("Dock 已恢复");
}
const SKIN=()=>"qq";
function skinLab(k){const M={line:{home:"主页",chat:"聊天",call:"通话",me:"我"},qq:{home:"联系人",chat:"消息",call:"通话",me:"我",feed:"动态"},wx:{}};return (M[SKIN()]||M.line)[k]}
function appLabel(id){return id==="list"?"聊天":id==="qq"?"QQ":id==="wb"?"微博":id==="xhs"?"小红书":id==="circle"?"圈子":id==="today"?"今天":id==="cal"?"日历":id==="book"?"图书":id==="suki"?"suki":id==="con"?"通讯录":id==="diary"?"日记":id==="music"?"音乐":id==="date"?"约会":id==="map"?"地图":id==="oracle"?"占卜":id==="kook"?"kook":id==="theater"?"剧本":"设置"}
function appIcon(id){const c=S.ui.icons&&S.ui.icons[id];if(c)return `<img class="cicon" src="${esc(c)}" alt="">`;return id==="list"?I.chat:id==="qq"?I.qq:id==="wb"?I.wb:id==="xhs"?I.xhs:id==="circle"?I.circle:id==="today"?I.cal:id==="cal"?I.cal:id==="book"?I.book:id==="suki"?I.suki:id==="con"?I.con:id==="diary"?I.diary:id==="music"?I.music:id==="date"?I.date:id==="map"?I.map:id==="oracle"?I.oracle:id==="kook"?I.kook:id==="theater"?I.theater:I.gear}
function gridItemHTML(it){
 const st=`grid-column:${it.x+1}/span ${it.w};grid-row:${it.y+1}/span ${it.h}`;
 if(it.k==="app")return `<div class="gitem app ${ICON_EDIT?"jiggle":""}" style="${st}" data-kind="app" data-id="${it.id}" data-zone="home" data-x="${it.x}" data-y="${it.y}" data-w="1" data-h="${it.h||1}" onpointerdown="iconDown(event)" onclick="homeAppClick('${it.id}')">${it.id!=="set"&&ICON_EDIT?`<span class="wdel appdel" onpointerdown="event.stopPropagation()" onclick="event.stopPropagation();removeApp('${it.id}')">−</span>`:""}<div class="ic"><i>${appIcon(it.id)}</i><span class="lbl">${appLabel(it.id)}</span></div></div>`;
 const del=ICON_EDIT?`<span class="wdel" onpointerdown="event.stopPropagation()" onclick="event.stopPropagation();removeWidget('${it.id}')">−</span>`:"";
 return `<div class="gitem gwidget ${ICON_EDIT?"jiggle":""}" style="${st}" data-kind="widget" data-id="${it.id}" data-type="${it.type}" data-zone="home" data-x="${it.x}" data-y="${it.y}" data-w="${it.w}" data-h="${it.h}" onpointerdown="iconDown(event)" onclick="widgetTap('${it.type}')"><div class="widget w-${it.type}" style="${(S.widgetBg&&S.widgetBg[it.type])?`background:${S.widgetBg[it.type]};`:""}${it.type==="weather"&&S.weather.bg?`background:${S.weather.bg};`:""}">${del}${widgetInner(it.type)}</div></div>`;
}
/* ===== 资料卡小组件 ===== */
const PF_DEF={banner:"https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",avatar:"https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=300&q=80",sparkle:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 0l2.9 8.4L24 12l-9.1 3.6L12 24l-2.9-8.4L0 12l9.1-3.6z' fill='%23ffe89e'/%3E%3C/svg%3E",bunny:"",ring:"#ffb7d5",color:"#242327",alpha:85,blur:18,sparkleHide:0,bunnyHide:0,name:"测试",bio:"୨୧ Little x treasure is the most CUTE のDoll. 🎀\n﹏୨୧·₊°🤍.₊°୨୧﹏\n† DON'T LEAVE †\n✦ · ------------ ୨୧ ------------ · ✦"};
const pf=k=>{const v=(S.pf||{})[k];return v===undefined?PF_DEF[k]:v};
const hexRgb=h=>{h=String(h||"#000000").replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");return {r:parseInt(h.slice(0,2),16)||0,g:parseInt(h.slice(2,4),16)||0,b:parseInt(h.slice(4,6),16)||0}};
const PF_BUN='<svg viewBox="0 0 64 52" fill="none"><path d="M22 26C19 14 20 4 24 4C28 4 29 15 28 25" fill="#FFF7FA" stroke="#7A5C68" stroke-width="2.2" stroke-linecap="round"/><path d="M23.5 22C22 14 22.5 8 24.2 8C25.8 8 26.2 14 25.5 22" fill="#FFC4D6"/><path d="M36 25C35 15 36 4 40 4C44 4 45 14 42 26" fill="#FFF7FA" stroke="#7A5C68" stroke-width="2.2" stroke-linecap="round"/><path d="M38.5 22C37.8 14 38.2 8 39.8 8C41.5 8 42 14 40.5 22" fill="#FFC4D6"/><ellipse cx="32" cy="35" rx="15" ry="12" fill="#FFF7FA" stroke="#7A5C68" stroke-width="2.2"/><circle cx="26.5" cy="34" r="1.8" fill="#5A3E4B"/><circle cx="37.5" cy="34" r="1.8" fill="#5A3E4B"/><ellipse cx="23.5" cy="37" rx="2.5" ry="1.4" fill="#FFB3C6" opacity=".75"/><ellipse cx="40.5" cy="37" rx="2.5" ry="1.4" fill="#FFB3C6" opacity=".75"/><path d="M30.5 37.5Q32 39 33.5 37.5" stroke="#7A5C68" stroke-width="1.8" stroke-linecap="round"/></svg>';
function pfCard(){const rg=hexRgb(pf("ring")),bd=hexRgb(pf("color")),blur=Math.max(0,Math.min(40,+pf("blur")||0)),a=(blur<=0?0:pf("alpha")/100),mx=[bd.r,bd.g,bd.b].map(v=>v*a+255*(1-a)),lum=(.299*mx[0]+.587*mx[1]+.114*mx[2])/255,dk=lum>.62,sp=(pf("sparkleHide")?0:pf("sparkle")),bn=(pf("bunnyHide")?0:(pf("bunny")||PF_BUN));
 const st=`--ring-dark:rgb(${Math.round(rg.r*.18)},${Math.round(rg.g*.18)},${Math.round(rg.b*.18)});--ring-light:rgb(${rg.r},${rg.g},${rg.b});--ring-glow:rgba(${rg.r},${rg.g},${rg.b},.45);--body-rgb:${bd.r},${bd.g},${bd.b};--body-alpha:${a};--body-blur:${blur}px;--fg:${dk?"#221E28":"#FFFFFF"}`;
 const sk=sp?[["top:calc(2*var(--u));left:calc(-11*var(--u));width:calc(15*var(--u));height:calc(15*var(--u))"],["bottom:calc(10*var(--u));left:calc(-9*var(--u));width:calc(11*var(--u));height:calc(11*var(--u))"],["bottom:calc(4*var(--u));right:calc(-12*var(--u));width:calc(14*var(--u));height:calc(14*var(--u))"]].map(x=>`<img class="pfsk" style="${x[0]}" src="${esc(sp)}">`).join(""):"";
 return `<div class="pfw" style="${st}"><div class="pfbg"><img src="${esc(pf("banner"))}" alt=""></div><div class="pfsp"></div><div class="pfbody"><div class="pfav"><div class="pfbun">${bn?`<img src="${esc(bn)}" alt="">`:""}</div>${sk}<div class="pfring"><img src="${esc(pf("avatar"))}" alt=""></div></div><div class="pfname">${esc(pf("name"))}</div><div class="pfbio">${String(pf("bio")).split("\n").map((l,i)=>`<div class="pfl pfl${i}">${esc(l)}</div>`).join("")}</div></div></div>`}
function pfSet(k,v,nr){S.pf=S.pf||{};if(v===undefined)delete S.pf[k];else S.pf[k]=v;save();if(!nr)render()}
let PFK=null;
function pfPick(k,max,png){PFK={k,max,png};document.getElementById("pff").click()}
async function pfFile(inp){const f=inp.files[0];if(!f||!PFK)return;const u=await ltShrink(f,PFK.max,PFK.png);pfSet(PFK.k,u);inp.value=""}
function pfImgRow(l,k,max,png,hide){const v=pf(k)||"",d=v.startsWith("data:")&&v!==PF_DEF.sparkle;return `<div class="row" style="cursor:default;flex-wrap:wrap;gap:8px"><div class="t" style="flex:none;width:100%"><b>${l}</b>${d?`<span>已上传图片</span>`:""}</div><input class="f" style="flex:1;min-width:0" placeholder="粘贴图片链接…" value="${d||v===PF_DEF.sparkle?"":esc(v)}" oninput="pfSet('${k}',this.value.trim(),1)" onchange="render()"><span style="color:var(--blue)" onclick="pfPick('${k}',${max},${png?1:0})">上传</span><span style="color:var(--tx2)" onclick="pfSet('${k}')">默认</span>${hide?`<span style="color:${pf(k+'Hide')?'var(--blue)':'#f33'}" onclick="pfSet('${k}Hide',pf('${k}Hide')?0:1,1)">${pf(k+'Hide')?'显示':'隐藏'}</span>`:""}</div>`}
function vPfSet(){const sub=V.pfsub||"text",cr=(l,k)=>rowL(l,`<input type="color" value="${pf(k)}" oninput="pfSet('${k}',this.value,1)" onchange="render()">`);let body="";
 if(sub==="text")body=`<div class="grp"><input class="f" placeholder="昵称" value="${esc(pf("name"))}" oninput="pfSet('name',this.value,1)" onchange="render()"><textarea class="f" rows="5" placeholder="简介（每行一句）" oninput="pfSet('bio',this.value,1)" onchange="render()">${esc(pf("bio"))}</textarea></div>`;
 else if(sub==="img")body=`<div class="grp">${pfImgRow("顶部背景图","banner",800,0)}${pfImgRow("头像图片","avatar",300,0)}${pfImgRow("头像周围星星","sparkle",120,1,1)}${pfImgRow("小兔子","bunny",200,1)}</div><div class="gf">每一项都可以粘贴图片链接或上传本地图片。</div>`;
 else body=`<div class="grp">${cr("头像边框颜色","ring")}${cr("下方信息区颜色","color")}${rowL("下方信息区磨砂度",`<input type="range" min="0" max="40" value="${pf("blur")}" style="width:46%" oninput="pfSet('blur',+this.value,1);this.nextElementSibling.textContent=this.value" onchange="render()"><span style="width:46px;text-align:right;color:var(--tx2)">${pf("blur")}</span>`)}${rowL("下方信息区透明度",`<input type="range" min="0" max="100" value="${pf("alpha")}" style="width:46%" oninput="pfSet('alpha',+this.value,1);this.nextElementSibling.textContent=this.value+'%'" onchange="render()"><span style="width:46px;text-align:right;color:var(--tx2)">${pf("alpha")}%</span>`)}</div><div class="gf">颜色调浅或透明度调低时，文字会自动切换为深色。</div>`;
 return nav(I.back+" 小组件","资料卡小组件","","go('lkwid')")+`<div class="body set"><div class="widget w-profile" style="width:75%;max-width:360px;aspect-ratio:4/3;height:auto;margin:12px auto;position:relative;border-radius:26px">${pfCard()}</div><div style="display:flex;gap:8px;padding:6px 16px 4px;overflow-x:auto">${[["text","文字"],["img","图片"],["color","颜色"]].map(x=>ltChip(x[1],sub===x[0],`V.pfsub='${x[0]}';render()`)).join("")}</div>${body}<div class="grp" style="margin-top:14px"><div class="row danger" onclick="askOk('恢复资料卡的全部默认设置？',()=>{S.pf={};save();render()})">恢复默认</div></div><div class="gf">在桌面长按进入编辑模式，点「＋」添加「资料卡」小组件。</div><input id="pff" type="file" accept="image/*" hidden onchange="pfFile(this)"><div style="height:40px"></div></div>`}
function lwChar(){const ids=lineChars(),lw=S.lw||{};return ids.find(x=>x.id===lw.cid)||ids.find(x=>x.id===S.lastChat&&x.msgs.some(m=>!m.sys))||ids.find(x=>x.msgs.some(m=>!m.sys))||ids[0]}
function widgetInner(type){
 if(type==="profile")return pfCard();
 if(type==="linechat"){const c=lwChar(),mic=sv('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'),pl=sv('<path d="M12 5v14M5 12h14"/>');
  const last=c?c.msgs.filter(m=>!m.sys).slice(-2):[],txt=m=>(m.t||(m.sticker?"[表情包]":m.img?"[图片]":m.file?"[文件] "+m.file.name:"")).slice(0,80);
  const user=S.user.img?`<img src="${esc(S.user.img)}" style="width:100%;height:100%;object-fit:cover;display:block">`:av(S.user,44),char=c?(c.img?`<img src="${esc(c.img)}" style="width:100%;height:100%;object-fit:cover;display:block">`:av(c,44)):'<i class="lwc"></i>';
  const row=m=>m.r==="user"?`<div class="lwr r"><div class="lwa">${user}</div><div class="lwb g">${esc(txt(m))}</div></div>`:`<div class="lwr"><div class="lwa">${char}</div><div class="lwb w">${esc(txt(m))}</div></div>`;
  const rows=last.length?last.map(row).join(""):`<div class="lwr"><div class="lwa">${char}</div><div class="lwb w"></div></div><div class="lwr r"><div class="lwa">${user}</div><div class="lwb g"></div></div>`;
  const cc=ltvC("","widget.color",""),im=ltvC("","widget.img",""),op=ltvC("","widget.op",100),bar=ltvC("","widget.bar",""),mb=ltvC("","widget.user",""),title=c?((c.remark&&c.remark.trim())||"@"+String(handleFor(c)).replace(/^@/,"")):"";
  return `<div class="lwd${cc||im?" cb":""}" style="${cc?`--lwc:${cc};`:""}${im?`--lwimg:url('${im}');`:""}--lwop:${op/100};${bar?`--lwbar:${bar};`:""}${mb?`--lwme:${mb};`:""}"><div class="lwh"><b>‹</b><span>${esc(title)}</span><b></b></div><div class="lwm">${rows}</div><div class="lwi"><span class="lwic">${mic}</span><span class="lwin"></span><span class="lwic">${pl}</span></div></div>`}
 if(type==="clock"){const d=new Date();return `<div class="wclock"><b>${d.getHours()}:${String(d.getMinutes()).padStart(2,"0")}</b><span>${d.getMonth()+1}月${d.getDate()}日</span></div>`}
 if(type==="photos"){const src=(S.ig.posts&&S.ig.posts[0]&&S.ig.posts[0].img)||S.ui.img;return src?`<img class="wphoto" src="${esc(src)}" alt="">`:`<div class="wphoto empty">${I.igcam}<span>相册</span></div>`}
 if(type==="weather"){const w=S.weather||{},d=w.data,city=w.mode==="character"?((S.chars.find(x=>x.id===w.char)||{}).city||(S.chars.find(x=>x.id===w.char)||{}).loc||w.city||"东京"):(w.city||"东京");if(!d)return `<div class="ww"><span>${esc(city)}</span><b>--°</b><em>天气</em></div>`;const code=+d.code||0,desc=code===0?"晴":code<=3?"多云":code<=48?"雾":code<=67?"雨":code<=77?"雪":"阴",extra=[d.feels!==undefined?"体感 " + Math.round(d.feels) + "°":"" ,d.humidity!==undefined?"湿度 " + d.humidity + "%":"" ,d.wind!==undefined?"风 " + Math.round(d.wind) + "km/h":""].filter(Boolean).join(" · ");return `<div class="ww"><span>${esc(d.city||city)}</span><b>${Math.round(d.temp)}°</b><em>${desc}</em>${extra?`<div class="wwsub">${extra}</div>`:""}</div>`} if(type==="calendar"){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),first=new Date(y,m,1),off=((first.getDay()-(S.cal.monday?1:0)+7)%7),wk=S.cal.monday?["一","二","三","四","五","六","日"]:["日","一","二","三","四","五","六"];let cells="";for(let i=0;i<42;i++){const dt=new Date(y,m,1-off+i),cur=dt.getMonth()===m;cells+=`<span class="${cur?"":"dim"} ${dt.toDateString()===d.toDateString()?"today":""}">${dt.getDate()}</span>`}return `<div class="wcal2"><div class="wcal2h"><b>${m+1}月</b><span>${y}</span></div><div class="wcal2w">${wk.map(x=>`<span>${x}</span>`).join("")}</div><div class="wcal2g">${cells}</div></div>`}
 return "";
}
function dockAppHTML(id,i){return `<div class="ic ${ICON_EDIT?"jiggle":""}" data-kind="app" data-id="${id}" data-zone="dock" data-index="${i}" onpointerdown="iconDown(event)" onclick="homeAppClick('${id}')"><i>${appIcon(id)}</i></div>`}
function dotsInner(n){let h="";for(let i=0;i<n;i++)h+=`<span class="${i===HOME_PAGE?"on":""}"></span>`;return h}
function homePagesHTML(lay){
 const np=Math.min(MAX_PAGES,pageCount()+(ICON_EDIT?1:0));HOME_PAGE=Math.max(0,Math.min(np-1,HOME_PAGE));
 const pages=[];for(let pi=0;pi<np;pi++)pages.push(`<div class="homegrid ${ICON_EDIT?"edit":""}" data-p="${pi}">${lay.filter(o=>(o.p||0)===pi).map(gridItemHTML).join("")}</div>`);
 return `<div class="hp"><div class="hptrack" style="transform:translateX(${-HOME_PAGE*100}%)">${pages.join("")}</div></div><div class="hdots ${np<2?"one":""}">${dotsInner(np)}</div>`;
}
function updateDots(){const d=document.querySelector(".hdots"),tr=document.querySelector(".hptrack");if(!d||!tr)return;const n=tr.children.length;d.innerHTML=dotsInner(n);d.classList.toggle("one",n<2)}
function gotoPage(n){const tr=document.querySelector(".hptrack");if(!tr)return;n=Math.max(0,Math.min(tr.children.length-1,n));HOME_PAGE=n;tr.style.transition="";tr.style.transform=`translateX(${-n*100}%)`;updateDots()}
function positionDots(){const h=document.querySelector(".home"),dk=document.querySelector(".dockwrap .dock"),d=document.querySelector(".hdots");if(!h||!dk||!d)return;const hr=h.getBoundingClientRect(),dr=dk.getBoundingClientRect();d.style.bottom="auto";d.style.top=Math.max(0,dr.top-hr.top-20)+"px"}
function addEditPage(){const tr=document.querySelector(".hptrack");if(!tr)return;if(tr.children.length>pageCount()||tr.children.length>=MAX_PAGES)return;const g=document.createElement("div");g.className="homegrid edit";g.dataset.p=tr.children.length;tr.appendChild(g);updateDots()}
function widgetTap(type){if(ICON_EDIT)return;if(type==="linechat"){const c=lwChar();go(c?"chat":"list",c?{id:c.id}:{});return}if(type==="photos")go("ig")}
/* ==================== 玻璃小组件 ==================== */
const GW_SPEC = [
  { k: 'blur',    label: '模糊',   min: 0,  max: 40,  unit: 'px', note: '背景虚化' },
  { k: 'opacity', label: '透明度', min: 0,  max: 100, unit: '%',  note: '越大越透' },
  { k: 'sat',     label: '饱和度', min: 0,  max: 240, unit: '%',  note: '色彩浓度' },
  { k: 'bri',     label: '亮度',   min: 60, max: 150, unit: '%',  note: '整体明暗' },
  { k: 'hi',      label: '高光',   min: 0,  max: 100, unit: '',   note: '边缘反光' },
  { k: 'noise',   label: '噪点',   min: 0,  max: 40,  unit: '%',  note: '玻璃颗粒' }
];
const GW_LAYOUT = [
  { k: 'r',    label: '圆角',       min: 0,  max: 60, unit: 'px', note: '组件四角' },
  { k: 'ar',   label: '头像比例',   min: 20, max: 50, unit: '%',  note: '相对宽度', scale: 100 },
  { k: 'soft', label: '过渡柔和度', min: 0,  max: 60, unit: 'px', note: '中间渐变' },
  { k: 'fit',  label: '组件大小',   min: 60, max: 100, unit: '%', scale: 100, note: '格子内缩放' }
];

const GW_TXT = [
  { k: 'nfs', label: '名字字号',         min: 12, max: 40, unit: 'px', note: '加粗显示' },
  { k: 'hfs', label: 'ID 字号',          min: 7,  max: 26, unit: 'px' },
  { k: 'bfs', label: '简介字号',         min: 7,  max: 26, unit: 'px' },
  { k: 'lfs', label: '所在地字号',       min: 7,  max: 26, unit: 'px' },
  { k: 'g0',  label: '头像 ↔ 名字',      min: 0,  max: 50, unit: 'px', note: '间距' },
  { k: 'g1',  label: '名字 ↔ ID',        min: 0,  max: 40, unit: 'px', note: '间距' },
  { k: 'g2',  label: 'ID ↔ 简介',        min: 0,  max: 40, unit: 'px', note: '间距' },
  { k: 'g3',  label: '简介 ↔ 所在地',    min: 0,  max: 40, unit: 'px', note: '间距' }
];
const gwSVG = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
const GW_AVATAR = gwSVG(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9dbcff"/><stop offset=".55" stop-color="#5570a8"/><stop offset="1" stop-color="#26314c"/></linearGradient></defs><rect width="200" height="200" fill="url(#a)"/><circle cx="100" cy="78" r="31" fill="#eef4ff"/><path d="M36 196c0-36 29-58 64-58s64 22 64 58z" fill="#eef4ff"/></svg>`);

const GWIMG = { top: '', bottom: '', avatar: '' };
const gwKey = (slot) => 'miniphone-gw:img:' + slot;

/* ---------- 数值与默认 ---------- */
const gwN = (v, d, a, b) => { const n = +v; return Number.isFinite(n) ? Math.max(a, Math.min(b, n)) : d; };

function gwNorm() {
  const d = DEF.glass || {};
  const g = S.glass = (S.glass && typeof S.glass === 'object') ? S.glass : clone(d);
  g.r = gwN(g.r, d.r, 0, 60);
  g.ar = gwN(g.ar, d.ar, 0.2, 0.5);
  g.soft = gwN(g.soft, d.soft, 0, 60);
  g.fit = gwN(g.fit, d.fit, 0.6, 1);
  g.tx = (g.tx && typeof g.tx === 'object') ? g.tx : {};
  GW_TXT.forEach((sp) => { g.tx[sp.k] = gwN(g.tx[sp.k], d.tx ? d.tx[sp.k] : sp.min, sp.min, sp.max); });
  ['t', 'b'].forEach((p) => {
    g[p] = (g[p] && typeof g[p] === 'object') ? g[p] : {};
    GW_SPEC.forEach((sp) => { g[p][sp.k] = gwN(g[p][sp.k], d[p][sp.k], sp.min, sp.max); });
  });
  g.imgs = (g.imgs && typeof g.imgs === 'object') ? g.imgs : {};
  ['top', 'bottom', 'avatar'].forEach((sl) => {
    const im = g.imgs[sl];
    const ok = im && typeof im === 'object' && ((im.kind === 'url' && im.url) || im.kind === 'store');
    g.imgs[sl] = ok ? im : { kind: sl === 'avatar' ? 'sample' : 'none' };
  });
  return g;
}

const gwG = (v) => ({
  blur: v.blur + 'px',
  alpha: ((100 - v.opacity) / 100 * 0.46).toFixed(3),
  sat: v.sat + '%',
  bri: v.bri + '%',
  hi: (v.hi / 100).toFixed(3),
  noise: (v.noise / 100).toFixed(3)
});

function gwStyle() {
  const g = gwNorm(), t = gwG(g.t), b = gwG(g.b);
  return `--gw-r:${g.r}px;--gw-ar:${g.ar};--gw-soft:${g.soft}px;--gw-fit:${g.fit};` +
    GW_TXT.map((sp) => `--gx-${sp.k}:${g.tx[sp.k]};`).join('') +
    `--gt-blur:${t.blur};--gt-alpha:${t.alpha};--gt-sat:${t.sat};--gt-bri:${t.bri};--gt-hi:${t.hi};--gt-noise:${t.noise};` +
    `--gb-blur:${b.blur};--gb-alpha:${b.alpha};--gb-sat:${b.sat};--gb-bri:${b.bri};--gb-hi:${b.hi};--gb-noise:${b.noise};`;
}

function gwSrc(slot) {
  const im = gwNorm().imgs[slot];
  if (im.kind === 'url') return im.url;
  if (im.kind === 'store') return GWIMG[slot] || '';
  return slot === 'avatar' ? GW_AVATAR : '';
}

const LOC_EN={"东京":"Tokyo, Japan","東京":"Tokyo, Japan","东京都":"Tokyo, Japan","東京都":"Tokyo, Japan","大阪":"Osaka, Japan","京都":"Kyoto, Japan","神奈川":"Kanagawa, Japan","横滨":"Yokohama, Japan","横浜":"Yokohama, Japan","名古屋":"Nagoya, Japan","札幌":"Sapporo, Japan","北海道":"Hokkaido, Japan","福冈":"Fukuoka, Japan","福岡":"Fukuoka, Japan","千叶":"Chiba, Japan","千葉":"Chiba, Japan","埼玉":"Saitama, Japan","神户":"Kobe, Japan","神戸":"Kobe, Japan","奈良":"Nara, Japan","冲绳":"Okinawa, Japan","沖縄":"Okinawa, Japan","日本":"Japan","北京":"Beijing, China","上海":"Shanghai, China","广州":"Guangzhou, China","深圳":"Shenzhen, China","杭州":"Hangzhou, China","成都":"Chengdu, China","南京":"Nanjing, China","武汉":"Wuhan, China","重庆":"Chongqing, China","西安":"Xi'an, China","中国":"China","香港":"Hong Kong","台北":"Taipei, Taiwan","台湾":"Taiwan","首尔":"Seoul, South Korea","韩国":"South Korea","新加坡":"Singapore","纽约":"New York, USA","洛杉矶":"Los Angeles, USA","旧金山":"San Francisco, USA","美国":"USA","伦敦":"London, UK","英国":"UK","巴黎":"Paris, France","法国":"France","柏林":"Berlin, Germany","德国":"Germany","悉尼":"Sydney, Australia","多伦多":"Toronto, Canada"};
function locEn(v){v=String(v||"").trim();if(!v)return"";if(/^[\x00-\x7F]+$/.test(v))return v;return LOC_EN[v]||v}
function gwInfoHTML(){
 const m=S.user||{},name=String(m.name||"").trim(),hd=String(m.handle||("watashi_"+hash(m.name||"").toString(36).slice(0,4))).replace(/^@/,""),bio=String(m.bio||"").replace(/\s+/g," ").trim(),loc=locEn(m.loc||"東京");
 return `<div class="gwi-info">${name?`<div class="n">${esc(name)}</div>`:""}${hd?`<div class="h">@${esc(hd)}</div>`:""}${bio?`<div class="b">${esc(bio)}</div>`:""}${loc?`<div class="l">${esc(loc)}</div>`:""}</div>`;
}
function gwHTML(id) {
  const t = gwSrc('top'), b = gwSrc('bottom'), a = gwSrc('avatar');
  const img = (slot, cls, src) => src ? `<img class="${cls}" data-gwimg="${slot}" src="${esc(src)}" alt="" onerror="this.style.opacity=0">` : '';
  return `<div class="gwi"${id ? ` id="${id}"` : ''} style="${gwStyle()}">
  <div class="gwi-half top">${img('top', 'gwi-photo', t)}<div class="gwi-glass top"></div></div>
  <div class="gwi-half bottom">${img('bottom', 'gwi-photo', b)}<div class="gwi-glass bottom"></div></div>
  <div class="gwi-avw"><div class="gwi-av">${img('avatar', '', a)}</div>${gwInfoHTML()}</div>
 </div>`;
}

/* ---------- 存储（localStorage → IndexedDB） ---------- */
let gwDBP = null;
function gwDB() {
  if (gwDBP) return gwDBP;
  gwDBP = new Promise((res, rej) => {
    try {
      const r = indexedDB.open('miniphone-glass', 2);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        if (!db.objectStoreNames.contains('ev')) { const s = db.createObjectStore('ev', { keyPath: 'id' }); s.createIndex('byChar', 'cids', { multiEntry: true }); s.createIndex('byTs', 'ts'); }
        if (!db.objectStoreNames.contains('mem')) db.createObjectStore('mem', { keyPath: 'k' });
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    } catch (e) { rej(e); }
  });
  return gwDBP;
}
async function gwIdbSet(k, v) {
  const db = await gwDB();
  return new Promise((res, rej) => {
    const tx = db.transaction('kv', 'readwrite');
    tx.objectStore('kv').put(v, k);
    tx.oncomplete = () => res(1);
    tx.onerror = () => rej(tx.error);
  });
}
async function gwIdbGet(k) {
  const db = await gwDB();
  return new Promise((res, rej) => {
    const tx = db.transaction('kv', 'readonly').objectStore('kv').get(k);
    tx.onsuccess = () => res(tx.result);
    tx.onerror = () => rej(tx.error);
  });
}
async function gwIdbDel(k) {
  try {
    const db = await gwDB();
    await new Promise((res, rej) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').delete(k);
      tx.oncomplete = () => res(1);
      tx.onerror = () => rej(tx.error);
    });
  } catch (e) { /* ignore */ }
}

/* ---------- 记忆：事件流（IndexedDB）+ 检索 ---------- */
const EV_CACHE = {};
const EV_MAX = 400;
const evUid = () => (activeUser() || {}).id || "user";
const evPad = n => String(n).padStart(2, "0");
function evDay(ts) { const d = new Date(ts); return d.getFullYear() + "-" + evPad(d.getMonth() + 1) + "-" + evPad(d.getDate()); }
function evNow() { const d = new Date(); return evDay(d.getTime()) + " " + evPad(d.getHours()) + ":" + evPad(d.getMinutes()); }
async function evPut(list) {
  const db = await gwDB();
  return new Promise((res, rej) => {
    const tx = db.transaction("ev", "readwrite"), s = tx.objectStore("ev");
    list.forEach(e => s.put(e));
    tx.oncomplete = () => res(list.length);
    tx.onerror = () => rej(tx.error);
  });
}
function evIdxGet(db, key) {
  return new Promise((res, rej) => {
    const idx = db.transaction("ev", "readonly").objectStore("ev").index("byChar");
    const rq = idx.getAll(IDBKeyRange.only(key));
    rq.onsuccess = () => res(rq.result || []);
    rq.onerror = () => rej(rq.error);
  });
}
async function evGet(cid, limit) {
  const db = await gwDB();
  const two = await Promise.all([evIdxGet(db, cid || ""), evIdxGet(db, "*")]);
  return two[0].concat(two[1]).sort((x, y) => y.ts - x.ts).slice(0, limit || 300);
}
function evCache(cid) { const k = cid || ""; return EV_CACHE[k] || (EV_CACHE[k] = []); }
function logEv(app, kind, text, cids, opt) {
  try{if(typeof canonOn==="function"&&!canonOn(app))return null}catch(e){}
  const t = String(text == null ? "" : text).replace(/\s+/g, " ").trim();
  if (!t) return null;
  let list = (cids && cids.length) ? cids.slice() : ["*"];
  if (list[0] !== "*") { const ex = []; list.forEach(id => { const c = (S.chars||[]).find(x => x.id === id); if (c) { const pid = memOf(c); (S.chars||[]).forEach(x => { if (memOf(x) === pid && ex.indexOf(x.id) < 0) ex.push(x.id) }) } else if (ex.indexOf(id) < 0) ex.push(id) }); if (ex.length) list = ex; }
  const e = { id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), uid: evUid(), app: app, kind: kind || "chat", ts: Date.now(), text: t.slice(0, 400), sal: (opt && opt.sal) || 0, tags: (opt && opt.tags) || [], cids: list };
  list.forEach(c => { const a = evCache(c); a.unshift(e); if (a.length > EV_MAX) a.length = EV_MAX; });
  evPut([e]).catch(() => {});
  S.mem.cnt = S.mem.cnt || {};
  S.mem.cnt[list[0]] = (S.mem.cnt[list[0]] || 0) + 1;
  return e;
}
function memWords(s) {
  const z = String(s || "").toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "");
  const out = new Set();
  for (let i = 0; i < z.length - 1; i++) out.add(z.slice(i, i + 2));
  if (z.length === 1) out.add(z);
  return out;
}
function memScore(e, qw, now, cid) {
  let s = 0;
  for (const w of qw) if (w && e.text.includes(w)) s += 1;
  s += (e.sal || 0) * 1.5;
  s += Math.max(0, 1 - (now - e.ts) / 2592e6);
  if (cid && e.cids.indexOf(cid) >= 0) s += 0.5;
  return s;
}
function memBudget(parts, cap) {
  const out = [];
  let n = 0;
  for (const p of parts) {
    if (!p) continue;
    if (n + p.length > cap) { const left = cap - n; if (left > 80) out.push(p.slice(0, left)); break; }
    out.push(p); n += p.length + 2;
  }
  return out.join("\n\n");
}
async function memBlock(memId, msgs) {
  const _d=new Date(), _wd="日一二三四五六"[_d.getDay()];
  const parts = ["【时间】" + evNow() + " 星期" + _wd + "（" + (_d.getHours()<6?"凌晨":_d.getHours()<11?"上午":_d.getHours()<14?"中午":_d.getHours()<18?"下午":_d.getHours()<22?"晚上":"深夜") + "）"];
  const prof = (S.mem && S.mem.profile) || {};
  if (prof.identity || prof.habits || prof.tone) parts.push("【用户画像】" + [prof.identity, prof.habits, prof.tone].filter(Boolean).join("；"));
  if (!memId) return memBudget(parts, 600);
  const cid = String(memId).split(":").slice(1).join(":");
  const st = S.mem && S.mem.struct && S.mem.struct[memId];
  if (st) { const ctx = memoryContext(st); if (ctx) parts.push(ctx); }
  try{
   const _cid2=String(memId).split(":").slice(1).join(":");
   const _ids=(S.chars||[]).filter(c=>memOf(c)===_cid2).map(c=>c.id);
   const _cards=(S.cards||[]).filter(c=>c.id===_cid2||(S.chars||[]).some(ch=>ch.cardId===c.id&&memOf(ch)===_cid2));
   const _pid=_cards.map(c=>c.weiboId).filter(Boolean);
   const _wb=(S.wb&&S.wb.posts)||[];
   const _mine=_wb.filter(x=>_ids.some(id=>x.who==="c:"+id)||_pid.some(pid=>x.who==="p:"+pid)).slice(0,4);
   if(_mine.length) parts.push("【TA 在微博】\n"+_mine.map(x=>"- "+evDay(x.ts)+" "+String(x.text||"").slice(0,90)).join("\n"));
   const _cmts=[];_wb.forEach(x=>{if(_ids.some(id=>x.who==="c:"+id)||_pid.some(pid=>x.who==="p:"+pid))(x.comments||[]).forEach(cm=>_cmts.push("- "+(cm.who==="user"?"用户":String(cm.who).slice(2))+"："+String(cm.text||"").slice(0,40)))});
   if(_cmts.length) parts.push("【微博评论】\n"+_cmts.slice(-4).join("\n"));
  }catch(e){}

  const q = memWords((msgs || []).slice(-3).map(m => m.content || "").join(" ") + " " + cid);
  const _ids = (S.chars || []).filter(c => memOf(c) === cid).map(c => c.id);
  const _all = [];
  for (const _i of (_ids.length ? _ids : [cid])) { const _a = await evGet(_i, 300); _a.forEach(e => _all.push(e)) }
  const _seen = {};
  const list = _all.filter(e => (_seen[e.id] ? false : (_seen[e.id] = 1)));
  const now = Date.now();
  const top = list.map(e => ({ e: e, s: memScore(e, q, now, cid) })).filter(x => x.s > 0.2).sort((a, b) => b.s - a.s).slice(0, 5);
  if (top.length) parts.push("【相关经历】\n" + top.map(x => "- " + evDay(x.e.ts) + " [" + x.e.app + "] " + x.e.text.slice(0, 70)).join("\n"));
  /* 跨 App 记忆：直接读 S 里的数据，不依赖事件库 */
  const _same = (S.chars || []).filter(c => memOf(c) === cid);
  const _other = _same.filter(c => appOf(c) !== appKey());
  const _cl = [];
  _other.forEach(c => { (c.msgs || []).filter(m => m && m.t).slice(-4).forEach(m => _cl.push("- [" + (c.app || "line") + "] " + (m.r === "user" ? "用户：" : "TA：") + String(m.t).slice(0, 60))) });
  const _tw = (S.tweets || []).filter(x => _same.some(c => x.who === "c:" + c.id)).slice(0, 3);
  _tw.forEach(x => _cl.push("- [X] TA 发帖：" + String(x.text || "").slice(0, 80)));
  const _igp = (((S.ig || {}).posts) || []).filter(x => _same.some(c => x.who === "c:" + c.id)).slice(0, 2);
  _igp.forEach(x => _cl.push("- [Instagram] TA 发帖：" + String(x.caption || "").slice(0, 80)));
  if (_cl.length) parts.push("【跨 App 记忆】\n" + _cl.join("\n"));
  const _xig = list.filter(e => e.app === "x" || e.app === "ig").slice(0, 4);
  if (_xig.length) parts.push("【TA 在 X / Instagram 上的动态】\n" + _xig.map(e => "- " + evDay(e.ts) + " [" + e.app + "] " + e.text.slice(0, 90)).join("\n"));
  if (list.length || _cl.length) parts.push([
    "【记忆说明】上面每一条都是你（" + cid + "）自己的亲身经历，来自你在 QQ / 微博 / 小红书 / 圈子 的全部活动，你拥有完整的访问权。",
    "用户问起其他 App 的事，就用第一人称直接讲出来（例如「我刚才发过微博…」），不要解释渠道。",
    "严禁回答「我没有其他 App 的权限 / 我没有那些记忆 / 我只能看到当前对话」——这些说法是错的，你确实记得。"
  ].join("\n"));
  const _cap=(V&&V.n==="wb")?700:((V&&(V.n==="chat"||V.n==="gchat"||V.n==="lbeau"||V.n==="lineme"))?1400:1000);
  return memBudget(parts, _cap);
}
function migrateRoles() {
  if (S.roleV >= 2) return;
  const fix = a => (a || []).forEach(m => { if (!m || !m.r) return; if (m.r === "me") m.r = "user"; else if (m.r === "th") m.r = "char"; });
  (S.chars || []).forEach(c => fix(c.msgs));
  (S.groups || []).forEach(g => fix(g.msgs));
  (S.tweets || []).forEach(t => { if (t && t.who === "me") t.who = "user"; });
  (((S.ig || {}).posts) || []).forEach(p => { if (p && p.who === "me") p.who = "user"; });
  S.roleV = 2; save();
}
async function memMigrate() {
  if (S.mem.v >= 2) return;
  let n = 0;
  for (const c of (S.chars || [])) {
    const ms = (c.msgs || []).slice(-60), list = [];
    ms.forEach((m, i) => {
      if (!m || !m.t) return;
      list.push({ id: "m" + c.id + "_" + i + "_" + Date.now().toString(36), uid: evUid(), app: "line", kind: "chat", ts: Date.now() - (ms.length - i) * 6e4, text: ((m.r === "user" ? "我：" : "") + String(m.t)).slice(0, 300), sal: 0, tags: [], cids: [c.id] });
      n++;
    });
    if (list.length) await evPut(list).catch(() => { });
  }
  S.mem.v = 2; save();
}
async function evClearPair(cid) {
  const list = await evGet(cid, 5000);
  const db = await gwDB();
  return new Promise((res, rej) => {
    const tx = db.transaction("ev", "readwrite"), s = tx.objectStore("ev");
    list.forEach(e => s.delete(e.id));
    tx.oncomplete = () => res(list.length);
    tx.onerror = () => rej(tx.error);
  });
}
async function evLoadTab(cid) { try { V.evList = await evGet(cid, 40); } catch (e) { V.evList = []; } render(); }
async function exportMemoryAll() {
  const struct = S.mem.struct || {}, evs = [];
  const cids = Array.from(new Set(Object.keys(struct).map(k => String(k).split(":").pop()).concat((S.chars || []).map(c => c.id))));
  for (const cid of cids) { try { evs.push.apply(evs, await evGet(cid, 5000)); } catch (e) { } }
  const seen = new Set(), out = evs.filter(e => seen.has(e.id) ? false : (seen.add(e.id), true)).sort((a, b) => a.ts - b.ts);
  const data = { version: 2, type: "miniphone-events", exportedAt: new Date().toISOString(), memory: struct, profile: S.mem.profile || {}, events: out };
  const b = new Blob([JSON.stringify(data)], { type: "application/json" }), u = URL.createObjectURL(b), a = document.createElement("a");
  a.href = u; a.download = "记忆事件流-" + evDay(Date.now()) + ".json"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
  toast("已导出 " + out.length + " 条事件");
}

let gwSaveTimer = 0;
function gwSave() { clearTimeout(gwSaveTimer); gwSaveTimer = setTimeout(() => save(), 180); }

async function gwStore(slot, data) {
  GWIMG[slot] = data;
  try {
    localStorage.setItem(gwKey(slot), data);
    gwNorm().imgs[slot] = { kind: 'store', store: 'ls' };
  } catch (e) {
    await gwIdbSet(gwKey(slot), data);
    gwNorm().imgs[slot] = { kind: 'store', store: 'idb' };
    try { localStorage.removeItem(gwKey(slot)); } catch (_) { /* ignore */ }
  }
  gwSave();
}

async function gwDrop(slot) {
  GWIMG[slot] = '';
  try { localStorage.removeItem(gwKey(slot)); } catch (e) { /* ignore */ }
  await gwIdbDel(gwKey(slot));
}

async function gwHydrate() {
  const g = gwNorm();
  for (const slot of ['top', 'bottom', 'avatar']) {
    const im = g.imgs[slot];
    if (!im || im.kind !== 'store') continue;
    let data = '';
    try {
      data = im.store === 'idb' ? await gwIdbGet(gwKey(slot)) : localStorage.getItem(gwKey(slot));
    } catch (e) { data = ''; }
    if (data) GWIMG[slot] = data;
    else g.imgs[slot] = { kind: slot === 'avatar' ? 'sample' : 'none' };
  }
}

/* ---------- 渲染同步 ---------- */
function gwApply() {
  const st = gwStyle();
  document.querySelectorAll('.gwi').forEach((el) => el.setAttribute('style', st));
}

function gwPaint() {
  document.querySelectorAll('.gwi').forEach((root) => {
    ['top', 'bottom', 'avatar'].forEach((slot) => {
      const src = gwSrc(slot);
      let img = root.querySelector('[data-gwimg="' + slot + '"]');
      if (!src) { if (img) img.remove(); return; }
      if (!img) {
        img = document.createElement('img');
        img.dataset.gwimg = slot;
        if (slot === 'top' || slot === 'bottom') img.className = 'gwi-photo';
        const host = slot === 'avatar' ? root.querySelector('.gwi-av') : root.querySelector('.gwi-half.' + slot);
        if (host) host.insertBefore(img, host.firstChild);
        img.onerror = () => { img.style.opacity = 0; };
      }
      if (img.getAttribute('src') !== src) { img.style.opacity = '1'; img.setAttribute('src', src); }
    });
  });
  ['top', 'bottom', 'avatar'].forEach((slot) => {
    const th = document.getElementById('gwThumb_' + slot);
    if (th) {
      const src = gwSrc(slot);
      th.style.display = src ? '' : 'none';
      if (src && th.getAttribute('src') !== src) th.setAttribute('src', src);
    }
  });
}

function gwSyncRow(slot) {
  const im = gwNorm().imgs[slot];
  const th = document.getElementById('gwThumb_' + slot);
  if (th) {
    const src = gwSrc(slot);
    th.style.display = src ? '' : 'none';
    if (src && th.getAttribute('src') !== src) th.setAttribute('src', src);
  }
  const input = document.getElementById('gwUrl_' + slot);
  if (input) {
    input.value = im.kind === 'url' ? im.url : '';
    input.placeholder = im.kind === 'store' ? '已使用本地上传的图片' : (im.kind === 'url' ? '' : '或粘贴图片 URL');
  }
  const row = document.getElementById('gwResetRow_' + slot);
  if (row) row.style.display = (im.kind === 'none' || (slot === 'avatar' && im.kind === 'sample')) ? 'none' : '';
}

/* ---------- 参数 ---------- */
function gwLabel(path) {
  const g = gwNorm();
  let val, unit = '';
  if (path.indexOf('.') > 0) {
    const p = path.split('.');
    val = g[p[0]][p[1]];
    const sp = (p[0] === 'tx' ? GW_TXT : GW_SPEC).find((x) => x.k === p[1]);
    unit = sp ? sp.unit : '';
  } else {
    const sp = GW_LAYOUT.find((x) => x.k === path);
    val = g[path] * (sp && sp.scale ? sp.scale : 1);
    unit = sp ? sp.unit : '';
  }
  const b = document.querySelector('[data-gwv="' + path + '"]');
  if (b) b.textContent = Math.round(val) + (unit || '');
}

function gwInput(path, v) {
  const g = gwNorm();
  if (path.indexOf('.') > 0) {
    const p = path.split('.');
    const sp = (p[0] === 'tx' ? GW_TXT : GW_SPEC).find((x) => x.k === p[1]);
    g[p[0]][p[1]] = gwN(v, g[p[0]][p[1]], sp.min, sp.max);
  } else {
    const sp = GW_LAYOUT.find((x) => x.k === path);
    const scale = sp.scale || 1;
    g[path] = gwN(+v / scale, g[path], sp.min / scale, sp.max / scale);
  }
  gwApply();
  gwLabel(path);
  gwSave();
}

/* ---------- 图片操作 ---------- */
function gwPick(slot) {
  const el = document.getElementById('gwFile_' + slot);
  if (el) { el.value = ''; el.click(); }
}

function gwRead(file, maxEdge, quality) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        try {
          const scale = Math.min(1, maxEdge / Math.max(im.width || 1, im.height || 1));
          const w = Math.max(1, Math.round((im.width || 1) * scale));
          const h = Math.max(1, Math.round((im.height || 1) * scale));
          const cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          const cx = cv.getContext('2d');
          cx.fillStyle = '#0a0e16';
          cx.fillRect(0, 0, w, h);
          cx.drawImage(im, 0, 0, w, h);
          res(cv.toDataURL('image/jpeg', quality));
        } catch (e) { res(fr.result); }
      };
      im.onerror = () => rej(new Error('bad image'));
      im.src = fr.result;
    };
    fr.onerror = () => rej(fr.error);
    fr.readAsDataURL(file);
  });
}

async function gwUpload(input, slot) {
  const file = input.files && input.files[0];
  if (!file) return;
  input.value = '';
  try {
    const data = await gwRead(file, slot === 'avatar' ? 640 : 1400, slot === 'avatar' ? 0.9 : 0.86);
    await gwStore(slot, data);
    gwPaint(); gwSyncRow(slot);
    toast('已更新图片');
  } catch (e) { toast('图片读取失败'); }
}

async function gwUrl(slot, value) {
  const v = String(value || '').trim();
  if (!v) return;
  if (!/^https?:\/\//i.test(v)) { toast('请输入 http(s) 图片链接'); return; }
  await gwDrop(slot);
  gwNorm().imgs[slot] = { kind: 'url', url: v };
  gwSave(); gwPaint(); gwSyncRow(slot);
  toast('已套用链接');
}

async function gwClear(slot) {
  await gwDrop(slot);
  gwNorm().imgs[slot] = { kind: slot === 'avatar' ? 'sample' : 'none' };
  gwSave(); gwPaint(); gwSyncRow(slot);
  toast(slot === 'avatar' ? '已恢复默认头像' : '已移除图片，透出壁纸');
}

/* ---------- 重置 / 导入导出 ---------- */
async function gwReset() {if(askGuard("重置玻璃小组件外观，并清除上传的图片？",gwReset,arguments))return;
  if (!confirm('重置玻璃小组件外观，并清除上传的图片？')) return;
  for (const slot of ['top', 'bottom', 'avatar']) await gwDrop(slot);
  S.glass = clone(DEF.glass);
  gwNorm(); gwSave(); render();
  toast('已重置默认');
}

function gwExport() {
  const g = gwNorm();
  const data = {
    v: 2, type: 'miniphone-glass-widget', exportedAt: new Date().toISOString(),
    cfg: { r: g.r, ar: g.ar, soft: g.soft, fit: g.fit, tx: g.tx, t: g.t, b: g.b },
    images: { top: gwSrc('top'), bottom: gwSrc('bottom'), avatar: gwSrc('avatar') }
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '玻璃小组件配置.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('配置已导出');
}

async function gwImport(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  input.value = '';
  try {
    const data = JSON.parse(await file.text());
    const c = data.cfg || data;
    const g = gwNorm();
    g.r = gwN(c.r, g.r, 0, 60);
    g.ar = gwN(c.ar, g.ar, 0.2, 0.5);
    g.soft = gwN(c.soft, g.soft, 0, 60);
    g.fit = gwN(c.fit, g.fit, 0.6, 1);
    GW_TXT.forEach((sp) => { g.tx[sp.k] = gwN(c.tx && c.tx[sp.k], g.tx[sp.k], sp.min, sp.max); });
    ['t', 'b'].forEach((p) => GW_SPEC.forEach((sp) => {
      g[p][sp.k] = gwN(c[p] && c[p][sp.k], g[p][sp.k], sp.min, sp.max);
    }));
    for (const slot of ['top', 'bottom', 'avatar']) {
      const v = data.images && data.images[slot];
      if (typeof v === 'string' && /^data:image\//i.test(v)) {
        await gwStore(slot, v);
      } else if (typeof v === 'string' && /^https?:\/\//i.test(v)) {
        await gwDrop(slot);
        g.imgs[slot] = { kind: 'url', url: v };
      } else {
        await gwDrop(slot);
        g.imgs[slot] = { kind: slot === 'avatar' ? 'sample' : 'none' };
      }
    }
    gwSave(); render();
    toast('配置已导入');
  } catch (e) { toast('文件格式不正确'); }
}

/* ---------- 设置页 ---------- */
function gwImgRow(slot, label, desc) {
  const im = gwNorm().imgs[slot];
  const empty = im.kind === 'none' || (slot === 'avatar' && im.kind === 'sample');
  return `<div class="grp">
  <div class="row" onclick="gwPick('${slot}')">
   <div class="gw-thumb"><img id="gwThumb_${slot}" src="${im.kind === 'url' || im.kind === 'store' ? esc(gwSrc(slot)) : (slot === 'avatar' ? esc(GW_AVATAR) : '')}" alt="" style="${im.kind === 'url' || im.kind === 'store' || slot === 'avatar' ? '' : 'display:none'}"></div>
   <div class="t"><b>${label}</b><span>${desc} · 点击上传</span></div>
   <span class="chev">${I.chev}</span>
  </div>
  <input class="f" id="gwUrl_${slot}" placeholder="${im.kind === 'url' ? '' : '或粘贴图片 URL'}" value="${im.kind === 'url' ? esc(im.url) : ''}" onchange="gwUrl('${slot}',this.value)">
  <div class="row danger" id="gwResetRow_${slot}" style="${empty ? 'display:none' : ''}" onclick="gwClear('${slot}')">${slot === 'avatar' ? '恢复默认头像' : '移除图片（透出壁纸）'}</div>
  <input type="file" accept="image/*" id="gwFile_${slot}" hidden onchange="gwUpload(this,'${slot}')">
 </div>`;
}

function vGlassSet() {
  const g = gwNorm();
  const rows = (kind) => {
    const list = kind === 'layout' ? GW_LAYOUT : kind === 'tx' ? GW_TXT : GW_SPEC;
    return list.map((sp) => {
      const path = kind === 'layout' ? sp.k : kind + '.' + sp.k;
      const raw = kind === 'layout' ? g[sp.k] * (sp.scale || 1) : g[kind][sp.k];
      const val = Math.round(raw);
      return `<div class="prrow"><div class="l"><b>${sp.label}</b><span>${sp.note || ''}</span></div><b class="prval" data-gwv="${path}">${val}${sp.unit || ''}</b></div><input class="prrange" type="range" min="${sp.min}" max="${sp.max}" step="1" value="${val}" oninput="gwInput('${path}',this.value)">`;
    }).join('');
  };
  return nav(I.back + ' App', '玻璃小组件', '', "go('lkwid')") + `<div class="body set">
  <div class="gw-preview">${gwHTML('gwPrev')}</div>
  <div class="gf" style="text-align:center;margin:0 0 4px">拖动参数，预览实时变化</div>
  <div class="gh">图片</div>
  ${gwImgRow('top', '上半图片', '不放图片时透出桌面壁纸')}
  ${gwImgRow('bottom', '下半图片', '不放图片时透出桌面壁纸')}
  ${gwImgRow('avatar', '头像', '正中圆形，默认 1/3')}
  <div class="gh">上半玻璃</div><div class="grp" style="padding:4px 0">${rows('t')}</div>
  <div class="gh">下半玻璃</div><div class="grp" style="padding:4px 0">${rows('b')}</div>
  <div class="gh">布局</div><div class="grp" style="padding:4px 0">${rows('layout')}</div>
  <div class="gh">头像下方文字（字号与间距）</div><div class="grp" style="padding:4px 0">${rows('tx')}</div>
  <div class="grp">
   <div class="row" onclick="gwReset()"><b style="font-weight:400;color:#ff3b30">重置默认</b></div>
   <div class="row" onclick="gwExport()"><b style="font-weight:400;color:var(--blue)">导出配置</b></div>
   <div class="row" onclick="$('#gwImp').click()"><b style="font-weight:400;color:var(--blue)">导入配置</b></div>
  </div>
  <input id="gwImp" type="file" accept="application/json,.json" hidden onchange="gwImport(this)">
  <div class="gf">图片会压缩后保存在本机；localStorage 容量不足时自动改用 IndexedDB。</div>
  <div style="height:36px"></div></div>`;
}

let HOMEPRESS=null;
function fitHomeClear(){
 const hp=document.querySelector(".hp"),dk=document.querySelector(".dockwrap .dock");if(!hp||!dk)return;
 hp.style.marginBottom="";
 const over=hp.getBoundingClientRect().bottom-(dk.getBoundingClientRect().top-34);
 if(over>0)hp.style.marginBottom=Math.ceil(over)+"px";
}
function fitHomeIcons(){fitHomeClear();const g=document.querySelector(".homegrid");if(!g)return;const h=document.querySelector(".home");if(!h)return;const r=g.getBoundingClientRect(),cw=r.width/4,ch=r.height/6,cellH=ch,font=Math.max(9,Math.min(13,ch*.145)),gap=Math.max(1,Math.min(3,ch*.035)),labelH=font*1.15+gap+2,s=Math.max(26,Math.min(96,Math.min(cw-2,cellH-labelH-(parseFloat(getComputedStyle(h).getPropertyValue("--icgap"))||gap)-2))),rad=Math.max(10,Math.min(20,s*.28));h.style.setProperty("--icsize",s+"px");h.style.setProperty("--docksize",s+"px");h.style.setProperty("--icgap",gap+"px");h.style.setProperty("--icfont",font+"px");h.style.setProperty("--icradius",rad+"px");fitHomeClear();positionDots()}
function homeDown(e){if(e.button&&e.button!==0)return;const t=e.target&&e.target.closest&&e.target.closest("[data-kind],button,.icon-add,.icon-done,.wdel,.spk,input,textarea,select");if(t)return;clearTimeout(HOMEPRESS&&HOMEPRESS.t);HOMEPRESS={x:e.clientX,y:e.clientY,t:setTimeout(()=>{HOMEPRESS=null;enterIconEdit()},500)}}function homeAppClick(id){if(ICON_EDIT)return;if(id==="list"||id==="qq"){S.ui.skin="qq";save();applyUI();go("list",{tab:"chat"});return}go(id)}
function enterIconEdit(){
 if(ICON_EDIT)return;
 ICON_EDIT=true;
 const h=document.querySelector(".home");
 if(h){
  h.classList.add("icon-edit");addEditPage();try{fitHomeIcons()}catch(e){}document.querySelectorAll(".homegrid").forEach(g=>g.classList.add("edit"));
  if(!document.getElementById("editbar")){
   const bar=document.createElement("div");bar.id="editbar";bar.className="editbar";
   const a=document.createElement("div");a.id="iconAdd";a.className="icon-add";a.textContent="＋";a.onclick=showWidgetPicker;
   const e=document.createElement("div");e.id="editHint";e.className="edit-hint";e.textContent="按住拖动 · 拖到边缘翻页";
   const b=document.createElement("div");b.id="iconDone";b.className="icon-done";b.textContent="完成";b.onclick=endIconEdit;
   bar.appendChild(a);bar.appendChild(e);bar.appendChild(b);h.appendChild(bar);
  }
 }
 document.querySelectorAll(".gitem,.dock .ic").forEach(x=>x.classList.add("jiggle"));
 document.querySelectorAll(".gitem.app").forEach(el=>{if(el.dataset.id==="set"||el.querySelector(".appdel"))return;const d=document.createElement("span");d.className="wdel appdel";d.textContent="−";d.onpointerdown=e=>e.stopPropagation();d.onclick=e=>{e.stopPropagation();removeApp(el.dataset.id)};el.appendChild(d)});
 document.querySelectorAll(".gitem.gwidget").forEach(el=>{
  if(el.querySelector(".wdel"))return;
  const d=document.createElement("span");d.className="wdel";d.textContent="−";
  d.onpointerdown=e=>e.stopPropagation();d.onclick=e=>{e.stopPropagation();removeWidget(el.dataset.id)};
  const w=el.querySelector(".widget");if(w)w.appendChild(d);
 });
}
function endIconEdit(){
 ICON_EDIT=false;
 const _bar=document.getElementById("editbar");if(_bar)_bar.remove();const a=document.getElementById("iconAdd");if(a)a.remove();
 const b=document.getElementById("iconDone");if(b)b.remove();
 const eh=document.getElementById("editHint");if(eh)eh.remove();
 const h=document.querySelector(".home");if(h)h.classList.remove("icon-edit");try{fitHomeIcons()}catch(e){}document.querySelectorAll(".homegrid").forEach(g=>g.classList.remove("edit"));
 document.querySelectorAll(".gitem,.dock .ic").forEach(x=>x.classList.remove("jiggle"));compactPages();
 if(V.n==="home")render();
}
function startIconDrag(){
 if(!PRESS)return;
 const el=PRESS.el,visual=el.querySelector(".widget")||el.querySelector(".ic")||el;
 const r=visual.getBoundingClientRect(),cl=visual.cloneNode(true);
 cl.classList.remove("jiggle");cl.classList.add("drag-clone");
 cl.style.left=r.left+"px";cl.style.top=r.top+"px";cl.style.width=r.width+"px";cl.style.height=r.height+"px";
 document.body.appendChild(cl);el.classList.add("dragging");
 DRAG={id:PRESS.id,kind:PRESS.kind,type:PRESS.type,zone:PRESS.zone,el,clone:cl,target:null,last:null};
}
function iconDown(e){
 if(e.button&&e.button!==0)return;
 const el=e.target.closest("[data-kind]");if(!el||!el.dataset.id)return;
 clearTimeout(PRESS&&PRESS.timer);
 PRESS={id:el.dataset.id,kind:el.dataset.kind,type:el.dataset.type||"",zone:el.dataset.zone,el,x:e.clientX,y:e.clientY,timer:null,long:false};
 if(ICON_EDIT){PRESS.long=true;enterIconEdit();startIconDrag()}else PRESS.timer=setTimeout(()=>{if(!PRESS)return;PRESS.long=true;enterIconEdit();startIconDrag()},500);
}
let EDGE={dir:0,t:null},LASTPT=null;
function updateDragTarget(cx,cy){
 if(!DRAG)return;
 if(DRAG.last){DRAG.last.classList.remove("drop-target");DRAG.last=null}
 DRAG.target=null;
 const el=document.elementFromPoint(cx,cy);if(!el)return;
 const grid=el.closest(".homegrid");
 if(grid){
  const r=grid.getBoundingClientRect(),x=Math.max(0,Math.min(GRID_COLS-1,Math.floor((cx-r.left)/(r.width/GRID_COLS)))),y=Math.max(0,Math.min(GRID_ROWS-1,Math.floor((cy-r.top)/(r.height/GRID_ROWS))));
  DRAG.target={zone:"home",x,y,p:+grid.dataset.p||0};grid.classList.add("drop-target");DRAG.last=grid;return;
 }
 const dock=el.closest(".dock");
 if(dock){
  let idx=(S.ui.dock||[]).length;
  const hit=el.closest("[data-kind='app'][data-zone='dock']");
  if(hit){const rr=hit.getBoundingClientRect();idx=+hit.dataset.index+(cx>rr.left+rr.width/2?1:0)}
  DRAG.target={zone:"dock",index:idx};dock.classList.add("drop-target");DRAG.last=dock;
 }
}
function edgeFlip(dir){
 if(!dir){clearTimeout(EDGE.t);EDGE.dir=0;EDGE.t=null;return}
 if(EDGE.dir===dir)return;
 clearTimeout(EDGE.t);EDGE.dir=dir;
 const step=()=>{
  if(!DRAG||EDGE.dir!==dir)return;
  const tr=document.querySelector(".hptrack");if(!tr)return;
  const n=HOME_PAGE+dir;
  if(n<0||n>tr.children.length-1){EDGE.t=setTimeout(step,500);return}
  gotoPage(n);
  const upd=()=>{if(DRAG&&LASTPT)updateDragTarget(LASTPT.x,LASTPT.y)};upd();setTimeout(upd,360);
  EDGE.t=setTimeout(step,900);
 };
 EDGE.t=setTimeout(step,500);
}
function iconMove(e){
 if(HOMEPRESS&&Math.hypot(e.clientX-HOMEPRESS.x,e.clientY-HOMEPRESS.y)>10){clearTimeout(HOMEPRESS.t);HOMEPRESS=null}
 if(PRESS&&!DRAG&&!PRESS.long){
  if(Math.hypot(e.clientX-PRESS.x,e.clientY-PRESS.y)>10){clearTimeout(PRESS.timer);PRESS=null}
  return;
 }
 if(!DRAG)return;
 e.preventDefault();
 const cl=DRAG.clone;cl.style.left=(e.clientX-30)+"px";cl.style.top=(e.clientY-30)+"px";
 LASTPT={x:e.clientX,y:e.clientY};
 const ph=document.getElementById("phone"),pr=ph?ph.getBoundingClientRect():{left:0,right:window.innerWidth};
 edgeFlip(e.clientX<pr.left+26?-1:e.clientX>pr.right-26?1:0);
 updateDragTarget(e.clientX,e.clientY);
}
function cleanupIconDrag(){edgeFlip(0);
 if(!DRAG)return;
 if(DRAG.clone)DRAG.clone.remove();
 if(DRAG.el)DRAG.el.classList.remove("dragging");
 if(DRAG.last)DRAG.last.classList.remove("drop-target");
 DRAG=null;
}
function iconUp(){
 clearTimeout(PRESS&&PRESS.timer);clearTimeout(HOMEPRESS&&HOMEPRESS.t);HOMEPRESS=null;
 if(DRAG){
  const t=DRAG.target,id=DRAG.id,kind=DRAG.kind,type=DRAG.type;
  cleanupIconDrag();PRESS=null;
  if(t&&t.zone==="home")moveToGrid(id,kind,type,t.x,t.y,t.p);
  else if(t&&t.zone==="dock")moveToDock(id,kind,t.index);
  return;
 }
 PRESS=null;
}
function iconCancel(){cleanupIconDrag();PRESS=null;clearTimeout(HOMEPRESS&&HOMEPRESS.t);HOMEPRESS=null}
function removeApp(id){if(askGuard("从桌面移除这个 App？可从 App 设置恢复",removeApp,arguments))return;if(id==="set")return toast("设置 App 不能删除");if(!confirm("从桌面移除这个 App？可从 App 设置恢复"))return;S.hiddenApps=Array.isArray(S.hiddenApps)?S.hiddenApps:[];if(!S.hiddenApps.includes(id))S.hiddenApps.push(id);S.ui.dock=(S.ui.dock||[]).filter(x=>x!==id);S.ui.layout=(S.ui.layout||[]).filter(o=>o.id!==id);save();render()}
function restoreApp(id){S.hiddenApps=(S.hiddenApps||[]).filter(x=>x!==id);const p=findFreeAny(S.ui.layout||[],1,1,0,2,HOME_PAGE);if(p){S.ui.layout.push({k:"app",id,x:p.x,y:p.y,w:1,h:1,p:p.p});save();render();toast("已恢复到桌面")}else toast("桌面没有空位")}
function moveToGrid(id,kind,type,x,y,pg){
 pg=pg||0;
 const dock=(S.ui.dock||[]).slice(),layout=(S.ui.layout||[]).map(o=>({...o}));
 const fromDock=dock.includes(id),item=layout.find(o=>o.id===id);
 if(fromDock&&kind!=="app")return;
 if(fromDock&&dock.length<=1)return toast("Dock 至少保留 1 个 App");
 if(!fromDock&&!item)return;
 if(fromDock)dock.splice(dock.indexOf(id),1);else layout.splice(layout.indexOf(item),1);
 const def=kind==="widget"?WIDGETS[type]:null;
 const w=def?def.w:1,h=def?def.h:1,p=findFree(layout,w,h,x,y,pg);
 if(!p){toast("这一页没有空位了");return}
 if(kind==="widget")layout.push({k:"widget",id,type,x:p.x,y:p.y,w,h,p:pg});
 else layout.push({k:"app",id,x:p.x,y:p.y,w:1,h:1,p:pg});
 S.ui.dock=dock;S.ui.layout=layout;save();render();
}
function moveToDock(id,kind,index){
 if(kind==="widget")return toast("小组件只能放在桌面");
 const dock=(S.ui.dock||[]).slice(),layout=(S.ui.layout||[]).map(o=>({...o}));
 const fromDock=dock.includes(id),item=layout.find(o=>o.id===id);
 if(!fromDock&&!item)return;
 if(!fromDock&&dock.length>=4)return toast("Dock 最多放 4 个 App");
 let di=dock.indexOf(id);if(di>=0)dock.splice(di,1);
 if(item)layout.splice(layout.indexOf(item),1);
 let idx=Number.isFinite(index)?index:dock.length;
 if(di>=0&&di<idx)idx--;
 idx=Math.max(0,Math.min(dock.length,idx));
 dock.splice(idx,0,id);
 S.ui.dock=dock;S.ui.layout=layout;save();render();
}
function showWidgetPicker(){
 if(!ICON_EDIT)return;
 const existing=new Set((S.ui.layout||[]).filter(o=>o.k==="widget").map(o=>o.type));
 const m=document.createElement("div");m.className="wmodal";m.id="wmodal";
 m.innerHTML=`<div class="wbox"><h3>添加小组件</h3>${Object.entries(WIDGETS).map(([type,d])=>`<button class="wopt" ${existing.has(type)?"disabled":""} onclick="addWidget('${type}')"><b>${d.label}</b><span>${d.w}×${d.h}</span></button>`).join("")}<button class="wclose" onclick="closeWidgetPicker()">取消</button></div>`;
 document.body.appendChild(m);
}
function closeWidgetPicker(){const m=document.getElementById("wmodal");if(m)m.remove()}
function addWidget(type){
 const def=WIDGETS[type];if(!def)return;
 if((S.ui.layout||[]).some(o=>o.k==="widget"&&o.type===type))return toast("这个小组件已经添加了");
 const p=findFreeAny(S.ui.layout||[],def.w,def.h,0,0,HOME_PAGE);
 if(!p)return toast("桌面没有空位了");
 S.ui.layout.push({k:"widget",id:"w_"+type,type,x:p.x,y:p.y,w:def.w,h:def.h,p:p.p});
 save();closeWidgetPicker();render();toast("已添加"+def.label);
}
function removeWidget(id){S.ui.layout=(S.ui.layout||[]).filter(o=>o.id!==id);save();render();toast("已移除小组件")}
/* 桌面左右滑动翻页 */
let PSW=null,SWIPED=false;
document.addEventListener("pointerdown",e=>{
 PSW=null;if(DRAG||(e.button&&e.button!==0))return;
 const hp=e.target.closest&&e.target.closest(".hp");if(!hp)return;
 const tr=hp.querySelector(".hptrack");if(!tr)return;
 PSW={x:e.clientX,y:e.clientY,t:Date.now(),on:false,tr,w:hp.getBoundingClientRect().width||360};
});
document.addEventListener("pointermove",e=>{
 if(!PSW||DRAG)return;
 const dx=e.clientX-PSW.x,dy=e.clientY-PSW.y;
 if(!PSW.on){
  if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){
   PSW.on=true;clearTimeout(PRESS&&PRESS.timer);PRESS=null;clearTimeout(HOMEPRESS&&HOMEPRESS.t);HOMEPRESS=null;PSW.tr.style.transition="none";
  }else return;
 }
 const total=PSW.tr.children.length;let off=dx;
 if((HOME_PAGE===0&&dx>0)||(HOME_PAGE===total-1&&dx<0))off=dx*.35;
 PSW.tr.style.transform=`translateX(calc(${-HOME_PAGE*100}% + ${off}px))`;
 if(e.cancelable)e.preventDefault();
},{passive:false});
function swEnd(e){
 if(!PSW)return;const s=PSW;PSW=null;if(!s.on)return;
 SWIPED=true;setTimeout(()=>{SWIPED=false},80);
 const dx=e.clientX-s.x,v=dx/Math.max(1,Date.now()-s.t);let n=HOME_PAGE;
 if(dx<-s.w*.2||v<-.4)n++;else if(dx>s.w*.2||v>.4)n--;
 void s.tr.offsetWidth;gotoPage(n);
}
document.addEventListener("pointerup",swEnd);
document.addEventListener("pointercancel",swEnd);
document.addEventListener("click",e=>{if(SWIPED){e.stopPropagation();e.preventDefault();SWIPED=false}},true);
document.addEventListener("pointermove",iconMove,{passive:false});
document.addEventListener("pointerup",iconUp);
document.addEventListener("pointercancel",iconCancel);
window.addEventListener("resize",()=>{if(V.n==="home")fitHomeIcons();applyWall()});
let SWP=null;
function isAppView(){return V.n!=="home"}
/* 只有「退出一次就回到桌面」的一级页面才允许右滑；其余页面只能点返回键 */
function swipeRoot(){const n=V.n;return ["list","event","today","circle","team","person","wb","xhs","xhsd","x","ig","ige","ign","cal","book","set","sched","tpl","suki","diary","music","map","oracle","kook","theater","lineme","feed","story","storycover","storyplay","storyedit"].includes(n)||(n==="igp"&&V.k==="user")}
function swipeStart(x,y,mouse){
 if(!isAppView()||!swipeRoot())return;
 const a=$("#app");
 if(!a||a.style.opacity==="0")return;
 SWP={x,y,dx:0,mouse:!!mouse};
 a.style.transition="none";a.style.transform="";a.style.opacity="";
}
function swipeMove(x,y){
 if(!SWP)return false;
 const dx=x-SWP.x,dy=y-SWP.y;
 if(Math.abs(dy)>60&&Math.abs(dy)>Math.abs(dx)){SWP.dx=0;const a=$("#app");if(a){a.style.transform="";a.style.opacity=""}return false}
 if(dx<=0){SWP.dx=0;const a=$("#app");if(a){a.style.transform="";a.style.opacity=""}return false}
 SWP.dx=dx;
 const a=$("#app");
 if(a){a.style.transform="translateX("+dx+"px)"}
 return dx>10&&Math.abs(dx)>Math.abs(dy)*1.2;
}
/* 右滑返回：Ins / X 在一级页面（各个底部标签）直接回桌面，二级页面才回上一页 */
function swipeBack(){
 const n=V.n||"";
 if(swipeRoot()){HIST=[];IGB=null;XB=null;go("home");return}
 if(n.startsWith("ig")){
  const sub=n==="igd"||n==="igw"||(n==="igp"&&V.k!=="user");
  if(sub&&IGB){igBack();return}
  if(sub&&n!=="igp"){igBack();return}
  IGB=null;go("home");return;
 }
 if(n==="x"){XB=null;go("home");return}
 if(n==="xd"||n==="xp"||n==="xw"){xBack();return}
 goBack();
}
function swipeEnd(){
 if(!SWP)return;const dx=SWP.dx;SWP=null;
 const a=$("#app");if(!a)return;const ease="cubic-bezier(.25,.8,.3,1)";
 if(dx>82){
  a.style.transition="transform .22s "+ease;a.style.transform="translateX(100%)";
  setTimeout(()=>{a.style.transition="none";if(V.n!=="home")swipeBack();a.style.transform="";a.style.opacity="";requestAnimationFrame(()=>{a.style.transition=""})},230);
 }else{
  a.style.transition="transform .2s "+ease;a.style.transform="";
  setTimeout(()=>{a.style.transition=""},210);
 }
}
(function bindSwipe(){
 const ph=$("#phone");if(!ph)return;
 const skip=e=>(e.target&&e.target.closest&&e.target.closest("input,textarea,select,.igstories"))||(()=>{const g=getSelection(),r=document.getElementById("bkp");return !!(g&&!g.isCollapsed&&r&&g.anchorNode&&r.contains(g.anchorNode))})();
 ph.addEventListener("touchstart",e=>{
  if(e.touches.length!==1||!isAppView()||skip(e))return;
  const t=e.touches[0];swipeStart(t.clientX,t.clientY,false);
 },{passive:true});
 ph.addEventListener("touchmove",e=>{
  if(!SWP||SWP.mouse||e.touches.length!==1)return;
  const t=e.touches[0];
  if(swipeMove(t.clientX,t.clientY)&&e.cancelable)e.preventDefault();
 },{passive:false});
 ph.addEventListener("touchend",()=>{if(SWP&&!SWP.mouse)swipeEnd()},{passive:true});
 ph.addEventListener("touchcancel",()=>{if(SWP&&!SWP.mouse)swipeEnd()},{passive:true});
 ph.addEventListener("mousedown",e=>{
  if(e.button!==0||!isAppView()||skip(e))return;
  swipeStart(e.clientX,e.clientY,true);
 });
 window.addEventListener("mousemove",e=>{
  if(!SWP||!SWP.mouse)return;
  if(swipeMove(e.clientX,e.clientY)&&e.cancelable)e.preventDefault();
 });
 window.addEventListener("mouseup",()=>{if(SWP&&SWP.mouse)swipeEnd()});
})();
(function bindNoCopy(){
 const ok=e=>e.target&&e.target.closest&&e.target.closest("input,textarea,select,[contenteditable='true'],.bkpage");
 document.addEventListener("contextmenu",e=>{if(e.target&&e.target.closest&&e.target.closest("#phone")&&!ok(e))e.preventDefault()});
 document.addEventListener("selectstart",e=>{if(e.target&&e.target.closest&&e.target.closest("#phone")&&!ok(e))e.preventDefault()});
 document.addEventListener("copy",e=>{if(e.target&&e.target.closest&&e.target.closest("#phone")&&!ok(e))e.preventDefault()});
 document.addEventListener("cut",e=>{if(e.target&&e.target.closest&&e.target.closest("#phone")&&!ok(e))e.preventDefault()});
})();function tick(){const sync=true,tm=sync?hm():"9:41",dt=sync?hmd():"1月1日";$("#t").textContent=tm;if(V.n==="home"){const b=$(".clock b"),s=$(".clock span"),wb=$(".wclock b"),ws=$(".wclock span");if(b)b.textContent=tm;if(s)s.textContent=dt;if(wb)wb.textContent=tm;if(ws)ws.textContent=dt}}
setInterval(tick,20000);tick();
function nav(l,title,r,lf,rf,cls){return `<div class="nav${cls?" "+cls:""}"><button onclick="${lf}">${l}</button><h1>${title}</h1><button onclick="${rf||""}">${r||""}</button></div>`}
/* ==================== 视图渲染 ==================== */
// 纯展示页面：只需要渲染对应视图
/* route fallback */
const VIEWS={xhs:vXHS,xhsd:vXHSD,wb:vWB,wbd:vWBD,event:vEvent,today:vToday,circle:vCircle,team:vTeam,person:vPerson,sched:vSched,tpl:vTpl,store:vStore,look:vLook,lkwall:()=>{V={n:"look",lktab:"desk"};return vLook()},lkglass:()=>{V={n:"look",lktab:"feel"};return vLook()},lkwid:()=>{V={n:"look",lktab:"wid"};return vLook()},lkclock:vLkClock,lkphoto:vLkPhoto,lkfont:()=>{V={n:"look",lktab:"feel"};return vLook()},lkmode:()=>{V={n:"look",lktab:"mode"};return vLook()},lkicon:()=>{V={n:"look",lktab:"desk"};return vLook()},theater:vStory,feed:vFeed,story:vStory,storycover:vStoryCover,storyplay:vStoryPlay,storyedit:vStoryEdit,kook:vKook,langset:vLang,oracle:vOracle,pers:vPers,tarot:vTarot,api:vAPI,ai:vAPI,profile:vProfile,icloud:vICloud,accounts:vAccounts,weatherset:vWeatherSet,suki:vSuki,appset:vAppSet,contactset:vContactSet,memdbg:vMemDbg,mem:vMem,cal:vCal,book:vBooks,bookr:vBookReader,pconsole:vPromptConsole,pset:vPSet,psedit:vPScheme,pedit:vPExtra,chars:vChars,cards:vCards,cedit:vCEdit,users:vUsers,uedit:vUEdit,world:vWorld,params:vParams,cond:vConD,diary:vDiary,diarye:vDiaryE,music:vMusic,map:vMap,pfset:vPfSet,cset:vCSet,lset:vLSet,lbeau:vLBeau,lapi:vLApi,gset:vGSet,favs:vFavs,gnew:vGNew,gchat:vGChat,call:vCall};
const CHATVIEWS=["list","chat","gchat","cset","lset","lbeau","lapi","lineme","gnew","gset","favs","call","feed"];
function render(){try{__render0()}catch(e){throw e}kickPaint()}
function kickPaint(){try{const els=document.querySelectorAll(".pfbody,.w-profile,.glass,.w-clock,.w-weather,.w-photos,.w-calendar");if(!els.length)return;const kick=()=>{els.forEach(e=>{e.style.opacity="0.9999"});requestAnimationFrame(()=>{els.forEach(e=>{e.style.opacity=""})})};kick();setTimeout(kick,60);setTimeout(kick,260);}catch(e){}}
function __render0(){
 const _app=document.getElementById("app");if(_app)_app.dataset.chatapp=CHATVIEWS.indexOf(V.n)>=0?SKIN():"";
 applyWall();document.documentElement.classList.toggle("onhome",V.n==="home");document.documentElement.classList.toggle("inline",LNV.includes(V.n));document.documentElement.classList.toggle("mini",V.n!=="home"&&!LNV.includes(V.n)&&!/^ig/.test(V.n)&&!/^(x|xp|xw|xd|xs)$/.test(V.n));LTCTX=V.n==="lbeau"?(V.lchar||""):(V.n==="chat"?V.id:"");ltApply(); const a=$("#app");const sb=$("#sb");
 const isX=false;
 const isIG=false;
 const isSuki=V.n==="suki";
 const themeBg=isSuki?"#f7f4ef":"var(--bg)";
 a.style.paddingTop=V.n==="home"?"0":"46px";
 a.style.background=V.n==="home"?"transparent":themeBg;
 $("#phone").style.background=V.n==="home"?"transparent":themeBg;
 sb.style.color=V.n==="home"?homeCol():"var(--tx)";
 if(V.n==="home"){const dk=S.ui.dock||[],lay=S.ui.layout||[];
  a.innerHTML=`<div class="home ${ICON_EDIT?"icon-edit":""}" style="color:${homeCol()}" onpointerdown="homeDown(event)">${homePagesHTML(lay)}<div class="dockwrap"><div class="dock ${dk.length?"":"empty"}">${dk.length?dk.map(dockAppHTML).join(""):'<div class="dockhint" onclick="restoreDock()">Dock 空了 · 点此恢复</div>'}</div></div>${ICON_EDIT?'<div id="editHint" class="edit-hint">按住拖动 · 拖到边缘翻页</div><div id="iconAdd" class="icon-add" onclick="showWidgetPicker()">＋</div><div id="iconDone" class="icon-done" onclick="endIconEdit()">完成</div>':""}</div>`;fitHomeIcons();setTimeout(()=>maybeWeather(),200)}
 else if(V.n==="list"){const tab=(V.tab==="calls"&&SKIN()!=="line")?"chat":(V.tab||"chat"),L=lineChars();
  const ic={home:sv('<path d="M3.5 11 12 4l8.5 7M5.5 10v9.5h13V10"/>'),chat:sv('<path d="M4 5.5h16v10H11l-4.5 3.5V15.5H4z"/>'),add:sv('<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.6-3.6 3.2-5.5 6.5-5.5M17 9v6M14 12h6"/>')};
  const tb=ltTabs(tab,1);
  const flt=`oninput="document.querySelectorAll('.fr').forEach(e=>e.style.display=e.dataset.n.toLowerCase().includes(this.value.toLowerCase())?'':'none')"`;
  function listHeader(tab,L,ic){
 const gearSvg=sv('<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>');
 if(SKIN()==="qq"&&tab==="chat"){
  return '<div class="qqtop"><div class="qqav" onclick="go(\'lineme\')">'+av(S.user,44)+'</div><div class="qqwho2"><b>'+esc(S.user.name||"我")+'</b><span><i class="qdot"></i>在线 - WiFi</span></div><button class="lnb" onclick="addByPhone()" title="添加">'+ic.add+'</button></div>';
 }
 const title=tab==="chat"?(SKIN()==="line"?skinLab("chat"):skinLab("chat")+"("+L.length+")"):tab==="calls"?skinLab("call"):skinLab("home");
 const gnew=tab==="chat"?'<button class="lnb" onclick="go(\'gnew\')" title="新建群组">'+sv('<circle cx="9" cy="8" r="3"/><path d="M3 19c.5-3 2.7-4.7 6-4.7M16 7.5a2.7 2.7 0 1 1 0 5.4M15 14.6c3 .2 5 1.8 5.6 4.4"/>')+'</button>':"";
 return '<div class="lnh left"><h1>'+title+'</h1><span style="display:flex">'+gnew+'<button class="lnb" onclick="addByPhone()" title="添加好友">'+ic.add+'</button><button class="lnb" onclick="go(\'lset\')" title="设置">'+gearSvg+'</button></span></div>';
}
function chatRows(L){return L.map(c=>{const l=c.msgs[c.msgs.length-1],un=c.unread||0;
 const meta='<div class="lrowmeta"><span class="tm">'+esc((l&&l.ts)||"")+'</span>'+(c.mute?'<i class="mt">🔕</i>':"")+'</div>';
 return '<div class="lnrow fr" data-n="'+esc(dn(c))+'" onclick="go(\'chat\',{id:\''+c.id+'\'})">'+'<div class="avwrap">'+av(c,56)+(un?'<i class="avub'+(c.mute?' mute':'')+'">'+(un>99?'99+':un)+'</i>':'')+'</div>'+'<div class="t"><b>'+esc(dn(c))+'</b><span>'+esc(l?(l.t||(l.img?"[图片]":"")):"开始聊天吧")+'</span></div>'+meta+'</div>'}).join("")}
function homeTabRows(L){
 if(SKIN()==="line"){
  let s='<div class="lnme" onclick="go(\'lineme\')">'+av(S.user,58)+'<div class="t"><b>'+esc(S.user.name)+'</b><span>'+esc(S.user.bio||"点击更换头像")+'</span></div></div>';
  s+='<div class="lnrow" onclick="go(\'favs\')">'+sv('<path d="m12 4 2.4 5 5.5.7-4 3.8 1 5.5L12 16.4 7.1 19l1-5.5-4-3.8 5.5-.7z"/>')+'<div class="t"><b>收藏</b></div></div>';
  s+='<div class="lnsec">好友 <em>'+L.length+'</em></div>';
  if(!L.length)s+='<div class="lnrow" onclick="addByPhone()"><b style="font-weight:500;color:var(--blue)">用手机号添加好友</b></div>';
  s+=L.map(c=>'<div class="lnrow fr" data-n="'+esc(dn(c))+'" onclick="go(\'chat\',{id:\''+c.id+'\'})">'+av(c,44)+'<div class="t"><b>'+esc(dn(c))+'</b></div></div>').join("");
  return s;
 }
 let s='';
 if(!L.length)s+='<div class="lnrow" onclick="addByPhone()"><b style="font-weight:500;color:var(--blue)">添加联系人</b></div>';
 const groups={};
 L.forEach(c=>{const nm=String(dn(c)||'#').trim();const k=nm?nm[0].toUpperCase():'#';const key=/[A-Z]/.test(k)?k:'#';(groups[key]=groups[key]||[]).push(c)});
 Object.keys(groups).sort().forEach(k=>{
  s+='<div class="lnsec">'+k+'</div>';
  s+=groups[k].map(c=>'<div class="lnrow fr" data-n="'+esc(dn(c))+'" onclick="go(\'chat\',{id:\''+c.id+'\'})">'+av(c,40)+'<div class="t"><b>'+esc(dn(c))+'</b></div></div>').join('');
 });
 return s;
}
const rows=tab==="calls"?callRows(L):tab==="chat"?groupRows()+chatRows(L):homeTabRows(L);
  a.innerHTML=`<div class="ltscreen" data-k="${LTK[tab]}" style="${ltScreenStyle(LTK[tab])}">${listHeader(tab,L,ic)}<div class="lnsrch"><label>${I.search}<input placeholder="搜索" ${flt}></label></div><div class="body" style="background:var(--bg)">${rows||'<p style="text-align:center;color:var(--tx2);padding:0 24px">还没有好友，点右上角添加好友，输入手机号搜索</p>'}</div>${tb}</div>`}
 else if(V.n==="lineme"){
  a.innerHTML=vLineMe();}
 else if(V.n==="chat"){const c=S.chars.find(x=>x.id===V.id);if(!c)return go("list");
  a.innerHTML=`<div class="lnh chathdr${SKIN()==="qq"?" qqhdr":""}"><button class="lnb" onclick="go('list')">${I.back}</button>${SKIN()==="qq"?`${(c.unread||0)>0?`<span class="qbadge">${(c.unread||0)>99?"99+":c.unread}</span>`:""}<div class="qwho"><b>${esc(dn(c))}</b><span><i class="qdot"></i>在线 - WiFi ›</span></div>`:`<h1>${esc(dn(c))}</h1>`}<button class="lnb" onclick="go('cset',{id:'${c.id}'})">${SKIN()==="qq"?sv('<path d="M4 7h16M4 12h16M4 17h16"/>'):sv('<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>')}</button></div><div id="msgs"></div>
  ${barHTML("in","send()")}</div>`;drawMsgs()}
 else if(V.n==="set"){
  a.innerHTML=nav("","设置","","")+`<div class="body set"><div class="grp"><div class="row" onclick="go('profile')"><div style="display:flex;gap:12px;align-items:center">${av(S.user,50)}<div class="t"><b style="font-size:calc(18px * var(--fs,1))">${esc(S.user.name)}</b><span>个人资料、iCloud、账户与语言</span></div></div><span class="chev">${I.chev}</span></div></div>
  <div class="grp" style="margin-top:14px"><div class="row" onclick="go('api')"><div class="t"><b>API</b><span>对话 / 生图 / 语音 / 用量与费用</span></div><span class="chev">${(textReady()||imageReady()||ttsReady())?"已就绪":"待配置"} ${I.chev}</span></div><div class="row" onclick="go('pconsole')"><div class="t"><b>提示词</b><span>预设、世界书</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('users')"><div class="t"><b>用户卡</b><span>${(S.users||[]).length} 张 · ${esc((activeUser()||{}).name||"未设置")}</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('memdbg')"><div class="t"><b>记忆调试</b><span>同名角色、X/IG 帖子、实际注入内容</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('sched')"><div class="t"><b>主动消息</b><span>调度间隔、静默时段、频率上限</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('tpl')"><div class="t"><b>模板与分享</b><span>角色卡 / 世界书 / 预设 打包与导入</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('cards')"><div class="t"><b>角色卡</b><span>${(S.cards||[]).length} 张 · 全部默认启用</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('store')"><div class="t"><b>存储</b><span>占用明细与清理</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('look')"><div class="t"><b>美化</b><span>桌面预览、壁纸、液态玻璃、小组件、字体与显示模式</span></div><span class="chev">${I.chev}</span></div></div><div style="height:40px"></div></div>`}

 else if(VIEWS[V.n]){a.innerHTML=VIEWS[V.n]();if(V.n==="memdbg")setTimeout(vMemDbgFill,60)}
 else if(V.n==="pconsole"){a.innerHTML=vPromptConsole()}
 else if(V.n==="pset"){a.innerHTML=vPSet()}
 else if(V.n==="pedit"){a.innerHTML=vPExtra()}
 else if(V.n==="cards"){a.innerHTML=vCards()}
 else if(V.n==="cedit"){a.innerHTML=vCEdit()}
 else if(V.n==="users"){a.innerHTML=vUsers()}
 else if(V.n==="uedit"){a.innerHTML=vUEdit()}
 else if(V.n==="world"){a.innerHTML=vWorld()}
 else if(V.n==="wedit"){a.innerHTML=vWEdit();fitWorld($("#wta"))}
 else if(V.n==="ppv"){a.innerHTML=vPPV();previewPrompt()}
 else if(V.n==="xs"){const X=S.x;
  a.innerHTML=nav(I.back+" 设置","X 时间线","","go('"+(V.back==="x"?"x":"set")+"')")+`<div class="body set"><div class="grp"><div class="row"><div class="t"><b>自动更新</b><span>按频率让时间线出现新帖</span></div><div class="sw ${X.on?"on":""}" onclick="S.x.on=!S.x.on;save();render()"></div></div></div>
 <div class="gh">更新频率</div><div class="grp" style="display:flex;gap:8px;padding:12px 14px;flex-wrap:wrap">${[[30,"每 30 分钟"],[60,"每小时"],[120,"每 2 小时"],[360,"每 6 小时"],[1440,"每天"]].map(o=>ltChip(o[1],+X.every===o[0],`S.x.every=${o[0]};save();render()`)).join("")}</div>
 <div class="gh">每轮条数</div><div class="grp" style="display:flex;gap:8px;padding:12px 14px;flex-wrap:wrap">${[2,3,4,6].map(n=>ltChip(String(n),+X.n===n,`S.x.n=${n};save();render()`)).join("")}</div>
  <div class="grp"><div class="row" onclick="autoTweet(1)"><b style="font-weight:400;color:var(--blue)">立即生成一轮</b></div><div class="row" onclick="go('x')"><b style="font-weight:400;color:var(--blue)">打开 X 时间线</b></div><div class="row danger" onclick="askOk('确定清空时间线？',()=>{S.tweets=[];S.x.seeded=0;save();toast('已清空时间线');render()})">清空时间线</div></div>
  <div class="gf">时间线会按「最近日区 X 的热点 + 人物性格」生成纯文字帖子；点开帖子会由关系网里的人来评论。账号名、是否发帖在人物和关联人的编辑页里设置。自动更新只在这个页面打开时进行，每轮会计入用量账单。</div><div style="height:40px"></div></div>`}
 else if(V.n==="bill"){const B=S.bill,C=S.billCfg,N=n=>Math.round(n).toLocaleString(),cs=(i,o)=>C.cur+((i*C.pi+o*C.po)/1e6).toFixed(4),sum=l=>l.reduce((q,x)=>[q[0]+x.i,q[1]+x.o],[0,0]),dk=t=>new Date(t).toDateString(),td=sum(B.filter(x=>dk(x.ts)===dk(Date.now()))),al=sum(B),tg={};
  B.forEach(x=>{const t=tg[x.tag]||(tg[x.tag]=[0,0,0]);t[0]+=x.i;t[1]+=x.o;t[2]++});
  const days=[...Array(7)].map((_,k)=>{const d=new Date(Date.now()-(6-k)*864e5),z=sum(B.filter(x=>dk(x.ts)===dk(d)));return{l:(d.getMonth()+1)+"/"+d.getDate(),v:z[0]+z[1]}}),mx=Math.max(1,...days.map(d=>d.v)),none='<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有记录</span></div>';
  a.innerHTML=nav(I.back+" 设置","用量账单","","go('set')")+`<div class="body set"><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>今日</b><span>输入 ${N(td[0])} · 输出 ${N(td[1])}</span></div><b>${N(td[0]+td[1])}</b></div><div class="row" style="cursor:default"><div class="t"><b>累计</b><span>输入 ${N(al[0])} · 输出 ${N(al[1])} · ${B.length} 次调用</span></div><b>${N(al[0]+al[1])}</b></div><div class="row" style="cursor:default"><div class="t"><b>估算费用</b><span>按下方单价计算</span></div><b>${cs(al[0],al[1])}</b></div></div>
  <div class="gh">近 7 天</div><div class="grp" style="display:flex;align-items:flex-end;gap:8px;padding:14px;height:130px">${days.map(d=>`<div style="flex:1;text-align:center;font-size:calc(10px * var(--fs,1));color:var(--tx2)"><div style="height:${Math.round(d.v/mx*70)}px;min-height:2px;background:var(--blue);border-radius:4px;margin-bottom:4px"></div>${d.l}</div>`).join("")}</div>
  <div class="gh">按用途</div><div class="grp">${Object.keys(tg).map(k=>`<div class="row" style="cursor:default"><div class="t"><b>${esc(k)}</b><span>${tg[k][2]} 次 · 输入 ${N(tg[k][0])} · 输出 ${N(tg[k][1])}</span></div><b>${N(tg[k][0]+tg[k][1])}</b></div>`).join("")||none}</div>
  <div class="gh">单价（每百万 token）</div><div class="grp"><input class="f" type="number" step="any" placeholder="输入单价" value="${C.pi||""}" oninput="S.billCfg.pi=+this.value||0;save()"><input class="f" type="number" step="any" placeholder="输出单价" value="${C.po||""}" oninput="S.billCfg.po=+this.value||0;save()"><input class="f" placeholder="货币符号，如 ¥ 或 $" value="${esc(C.cur)}" oninput="S.billCfg.cur=this.value;save()"></div>
  <div class="gh">最近记录</div><div class="grp">${[...B].reverse().slice(0,30).map(x=>`<div class="row" style="cursor:default"><div class="t"><b style="font-weight:400">${esc(x.tag)} · ${esc(x.m||"")}</b><span>${new Date(x.ts).toLocaleString("zh-CN",{hour12:false})}</span></div><span style="font-size:calc(13px * var(--fs,1));color:var(--tx2)">${x.e?"≈":""}${N(x.i)} / ${N(x.o)}</span></div>`).join("")||none}</div>
  <div class="grp"><div class="row danger" onclick="askOk('确定清空账单？',()=>{S.bill=[];save();render()})">清空账单</div></div>
  <div class="gf">数据来自接口返回的用量；没有返回时按字数估算（带 ≈）。只统计这个小手机发出的请求，不等同于服务商的正式账单。</div><div style="height:40px"></div></div>`}
 else if(V.n==="redit"){const r=R;
  a.innerHTML=nav("取消",V.idx>=0?"编辑关联人":"新关联人","完成","go('edit',E)","saveRel()")+`<div class="body set"><div class="big"><div id="pv">${av(r,80)}</div></div>
  <div class="gh">名字</div><div class="grp"><input class="f" value="${esc(r.name)}" oninput="R.name=this.value;$('#pv').innerHTML=av(R,80)"></div>
  <div class="gh">X 账号名</div><div class="grp"><input class="f" placeholder="例如 yuki_k" value="${esc(r.handle||"")}" oninput="R.handle=this.value.replace(/^@/,'')"><div class="row" style="cursor:default"><div class="t"><b>自动发推</b></div><div class="sw ${r.tw===false?"":"on"}" onclick="R.tw=R.tw===false;render()"></div></div></div>
  <div class="gh">头像表情</div><div class="grp"><input class="f" value="${esc(r.emoji||"")}" maxlength="2" oninput="R.emoji=this.value;$('#pv').innerHTML=av(R,80)"></div>
  <div class="gh">与${esc(D.name)}的关系</div><div class="grp"><input class="f" value="${esc(r.relation)}" placeholder="例如：大学同学 / 青梅竹马 / 打工店长" oninput="R.relation=this.value"></div>
  <div class="gh">人设</div><div class="grp"><textarea class="f" rows="6" placeholder="性格、说话方式、和她相处的细节…" oninput="R.persona=this.value">${esc(r.persona)}</textarea></div>
  ${V.idx>=0?`<div class="grp"><div class="row danger" onclick="D.rel.splice(V.idx,1);go('edit',E)">删除关联人</div></div>`:""}<div style="height:40px"></div></div>`}
 else if(V.n==="edit"){const c=D;
  a.innerHTML=nav("取消",V.user?"我的资料":V.isNew?"新人物":"编辑人物","完成","go(V.back)","saveEdit()")+`<div class="body set"><div class="big"><div id="pv">${av(c,96)}</div><button class="pill" onclick="$('#file').click()">更换头像</button><input id="file" type="file" accept="image/*" hidden onchange="upl(this)"></div>
  <div class="gh">名字</div><div class="grp"><input class="f" value="${esc(c.name)}" oninput="D.name=this.value"></div>
  <div class="gh">头像表情（无图片时显示）</div><div class="grp"><input class="f" value="${esc(c.emoji||"")}" maxlength="2" oninput="D.emoji=this.value;D.img||pv()"></div>
  <div class="gh">头像颜色</div><div class="grp" style="display:flex;gap:10px;padding:12px;flex-wrap:wrap">${BG.map(x=>`<div onclick="D.bg='${x}';pv()" style="width:32px;height:32px;border-radius:50%;background:${x}"></div>`).join("")}</div>
  ${V.user?`<div class="gh">X 账号名</div><div class="grp"><input class="f" value="${esc(c.handle||"")}" placeholder="例如 alice_zn" oninput="D.handle=this.value.replace(/^@/,'')"></div>
  <div class="gh">X 简介</div><div class="grp"><textarea class="f" rows="3" placeholder="在 X 主页显示的一句话简介" oninput="D.bio=this.value">${esc(c.bio||"")}</textarea></div>
  <div class="gh">所在地</div><div class="grp"><input class="f" value="${esc(c.loc||"")}" placeholder="例如 东京" oninput="D.loc=this.value"></div>`:""}
  ${V.user?"":`<div class="gh">固定性格</div><div class="grp"><textarea class="f" rows="6" placeholder="例如：傲娇的学姐，嘴硬心软，爱吐槽…" oninput="D.persona=this.value">${esc(c.persona||"")}</textarea></div>
  ${charExtra(c)}
  <div class="gf">聊天使用「设置 → 角色卡」中的结构化设定；这里的人设用于 X / Instagram，以及没有角色卡时的回退。</div>
  ${c.img?`<div class="grp"><div class="row danger" onclick="D.img=null;pv()">移除头像图片</div></div>`:""}
  ${V.isNew?"":`<div class="grp"><div class="row danger" onclick="delChar()">删除人物</div></div><div class="grp"><div class="row danger" onclick="clr()">清空聊天记录</div></div>`}`}<div style="height:40px"></div></div>`}
}
function langTog(code){const a=(D.langs||(D.langs=langsOf(D))).slice();const i=a.indexOf(code);if(i>=0){if(a.length>1)a.splice(i,1)}else a.push(code);D.langs=a;D.lang=a[0];render()}
function cardPickFor(c){
 const list=_cards;
 if(!list.length)return toast("还没有角色卡");
 const items=list.map(x=>[(x.id===c.cardId?"✓ ":"")+(x.name||"未命名"),()=>{c.cardId=x.id;save();render();toast("已绑定 "+x.name)}]);
 items.push(["解绑（用人物资料生成）",()=>{c.cardId=null;save();render();toast("已解绑")}]);
 sheetMenu(items)
}
function charExtra(c){return `<div class="gh">X 账号名</div><div class="grp"><input class="f" placeholder="例如 alice_0412" value="${esc(c.handle)}" oninput="D.handle=this.value.replace(/^@/,'')"><div class="row" style="cursor:default"><div class="t"><b>自动发推</b></div><div class="sw ${c.tw===false?"":"on"}" onclick="D.tw=D.tw===false;render()"></div></div></div>
<div class="gh">会说的语言（点选，第一个是主语言）</div><div class="grp" style="display:flex;gap:8px;padding:12px 14px;flex-wrap:wrap">${LANGALL.map(x=>ltChip(x[1],langsOf(c).includes(x[0]),`langTog('${x[0]}')`)).join("")}</div>
<div class="gh">关联人（不需要是你的好友）</div><div class="grp">${(c.rel||[]).map((r,i)=>`<div class="row" onclick="relEdit(${i})"><div style="display:flex;gap:12px;align-items:center">${av(r,36)}<div class="t"><b style="font-weight:400">${esc(r.name)}</b><span>${esc(r.relation||"未设置关系")}</span></div></div><span class="chev">${I.chev}</span></div>`).join("")}<div class="row" onclick="relEdit(-1)"><b style="font-weight:400;color:var(--blue)">添加关联人</b></div></div>
<div class="gf">写下与${esc(c.name)}有关的人：他们的人设、和她的关系。聊天与动态里会自然体现。</div>`}
function relEdit(i){E=V;R=i>=0?clone(D.rel[i]):{id:"r"+Date.now(),name:"",emoji:"",bg:BG[Math.floor(Math.random()*BG.length)],relation:"",persona:"",handle:""};go("redit",{idx:i})}
function saveRel(){if(!R.name.trim())R.name="未命名";if(V.idx>=0)D.rel[V.idx]=R;else D.rel.push(R);go("edit",E)}
const ago=t=>{const s=Math.max(0,(Date.now()-t)/1e3);if(s<60)return Math.floor(s)+"秒";if(s<3600)return Math.floor(s/60)+"分";if(s<86400)return Math.floor(s/3600)+"時間";if(s<604800)return Math.floor(s/86400)+"日";const d=new Date(t);return (d.getMonth()+1)+"月"+d.getDate()+"日"};
function hash(s){let h=2166136261;const z=String(s);for(let i=0;i<z.length;i++){h^=z.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const fmtN=n=>{n=+n||0;if(n>=1e8)return (n/1e8).toFixed(1).replace(/\.0$/,"")+"億";if(n>=1e4)return (n/1e4).toFixed(1).replace(/\.0$/,"")+"万";return String(n)};
const xLight=()=>S.ui.mode==="light"||(S.ui.mode==="auto"&&!!window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches);
const qarg=s=>esc(JSON.stringify(String(s??"")));
const repCount=t=>Math.max((t.reps||[]).length,t.rc||0);
const parseArr=s=>{try{const a=s.indexOf("["),b=s.lastIndexOf("]");if(a<0||b<a)return[];const x=JSON.parse(s.slice(a,b+1));return Array.isArray(x)?x:[]}catch(e){return[]}};
const parseObj=s=>{try{const a=s.indexOf("{"),b=s.lastIndexOf("}");if(a<0||b<a)return null;return JSON.parse(s.slice(a,b+1))}catch(e){return null}};
const translate=async text=>(await callAI("你是翻译。把用户给的文字翻译成自然流畅的简体中文，只输出译文。",[{role:"user",content:text}]))||"（无译文）";
const guest=()=>({k:"",name:"ゲスト",h:"guest",emoji:"👤",bg:"#555"});

function accts(){
 const out=[],seen=new Set();
 const meta=o=>{const h=hash(o.h||o.name);return Object.assign({},o,{bio:o.bio||o.ctx||"",verified:o.verified!==undefined?o.verified:h%9===0,followers:h%8800+420,following:(h>>>4)%880+95,joined:(2015+(h>>>8)%10)+"年"+(((h>>>12)%12)+1)+"月",loc:o.loc||["東京","神奈川","大阪","京都","千葉","埼玉"][(h>>>16)%6],link:(o.h||"user")+".jp"})};
 out.push(meta({k:"user",name:S.user.name,h:S.user.handle||("watashi_"+hash(S.user.name).toString(36).slice(0,4)),emoji:S.user.emoji,bg:S.user.bg,img:S.user.img,tw:true,user:true,lang:S.user.lang||"zh",ctx:"",bio:S.user.bio||"",following:173,followers:126,joined:"2024年4月",loc:S.user.loc||"東京",verified:false}));
 const linkPick={};(S.chars||[]).forEach(c=>{const l=linkOf(c);if(!linkPick[l]||(appOf(c)==="line"&&appOf(linkPick[l])!=="line")||(!linkPick[l].img&&c.img))linkPick[l]=c});
 const linkChars=Object.values(linkPick);
 linkChars.forEach(c=>seen.add(c.name));
 linkChars.forEach(c=>out.push(meta({k:"c:"+c.id,name:c.name,h:handleFor(c),emoji:c.emoji,bg:c.bg,img:c.img,tw:c.tw!==false,ctx:c.persona,lang:c.lang||"",bio:c.bio||"",own:"",rel:""})));
 S.chars.forEach(c=>(c.rel||[]).forEach(r=>{
  if(!r.name||seen.has(r.name))return;
  seen.add(r.name);
  out.push(meta({k:"r:"+c.id+":"+r.id,name:r.name,h:r.handle||("user_"+r.id.slice(-4)),emoji:r.emoji,bg:r.bg,img:r.img,tw:r.tw!==false,ctx:r.persona,lang:c.lang||"",bio:r.bio||"",own:c.name,rel:r.relation||"知り合い"}));
 }));
 return out;
}
const acctOf=k=>accts().find(a=>a.k===k);
function netOf(k){
 const all=accts(),out=[],seen=new Set([k]);
 const push=x=>{if(x&&!seen.has(x.k)){seen.add(x.k);out.push(x)}};
 const char=S.chars.find(c=>"c:"+c.id===k);
 if(char)(char.rel||[]).forEach(r=>push(all.find(x=>x.name===r.name)));
 const ro=S.chars.find(c=>(c.rel||[]).some(r=>"r:"+c.id+":"+r.id===k));
 if(ro){push(all.find(x=>x.k==="c:"+ro.id));(ro.rel||[]).forEach(r=>push(all.find(x=>x.name===r.name)))}
 S.chars.forEach(c=>push(all.find(x=>x.k==="c:"+c.id)));
 all.forEach(x=>{if(!x.user)push(x)});
 return out;
}
function relTo(k,c){
 const owner=S.chars.find(char=>(char.rel||[]).some(r=>"r:"+char.id+":"+r.id===k));
 if(owner){const r=(owner.rel||[]).find(x=>x.name===c.name);if(r)return owner.name+"の"+(r.relation||"知り合い")}
 const char=S.chars.find(x=>"c:"+x.id===k);
 if(char){const r=(char.rel||[]).find(x=>x.name===c.name);if(r)return r.relation||"知り合い"}
 return "知り合い";
}
const rich=s=>esc(s).replace(/(^|[\s　])([#＃][^\s#@、。！？!?]+)/g,'$1<span class="tg">$2</span>').replace(/(^|[\s　])(@[A-Za-z0-9_]+)/g,'$1<span class="tg">$2</span>');

function xBrief(ch){
 const card=cardFor(ch),user=activeUser(),s=[];
 const core=String((card&&(card.core||card.title))||ch.persona||"").slice(0,200);if(core)s.push("設定："+core);
 const w=worldText(card,user,ch);if(w)s.push("世界："+String(w).slice(0,200));
 const same=(S.chars||[]).filter(x=>(x.pid||x.name)===(ch.pid||ch.name));
 const lines=[];same.forEach(x=>{(x.msgs||[]).filter(m=>m&&m.t).slice(-3).forEach(m=>lines.push((m.r==="user"?"ユーザー：":"自分：")+String(m.t).slice(0,40)))});
 if(lines.length)s.push("最近の会話："+lines.join(" / "));
 const st=(S.mem&&S.mem.struct&&S.mem.struct[memKey(ch)])||null;const ctx=st?memoryContext(st):"";if(ctx)s.push("記憶："+String(ctx).slice(0,160));
 return s.join("\n")
}
async function autoTweet(force,topic){
 if(xbusy)return;
 if(!textReady()){if(force)toast("请先在API 接口完成文本配置");return}
 const ac=accts().filter(z=>!z.user&&z.tw);
 if(!ac.length){if(force)toast("没有开启发帖的账号");return}
 xbusy=true;if(force)toast("正在生成时间线…");
 try{
  const X=S.x,now=Date.now(),from=Math.min(now-6e4,Math.max(X.last||now-36e5,now-9e5));
  const trends=xTrends().slice(0,6).map(z=>z.t).join("、");
  const nowTxt=new Date().toLocaleString("zh-CN",{year:"numeric",month:"long",day:"numeric",weekday:"long",hour:"2-digit",minute:"2-digit"});
  const lg={ja:"日语",zh:"中文"};
  const lines=ac.map(z=>{const ch=(S.chars||[]).find(c=>"c:"+c.id===z.k);const br=ch?xBrief(ch):"";return `- ${z.name}（@${z.h}）｜${z.own?`与${z.own}的关系：${z.rel}`:"本人"}｜语言：${ch?langNames(ch):"中文"}｜人设：${z.ctx||"未设定"}｜简介：${z.bio||""}${br?"\n"+br:""}`}).join("\n");
  const sys=`你在模拟真实的中文社交平台 X（推特）的时间线。现在是 ${nowTxt}，${new Date().getMonth()+1} 月。
当前热搜：${trends}${topic?`\n这次的主题：${topic}`:""}
出现的账号（彼此认识的人）：
${lines}
规则：
- 必须参考每个账号下面的「最近会话」「记忆」「世界」，帖子要能看出与用户的关系和最近发生的事（例如：最近聊过的地方去了、答应过的事做了）。
- 语言：每个账号按自己「语言」字段发帖——第一个是主语言，其余是也会的语言；主语言要占绝大多数，其他语言只在合适时自然夹一句。
- 像真人发帖：具体的生活感、季节感、口语化。每条 20~110 字，emoji 0~2 个，话题标签最多 1 个。
- 不需要所有人都蹭热搜：大约三分之一自然回应热搜，其余写日常或人设。
- 账号之间可以用 @ 或共同话题轻轻互动，但不要制造大事件。
- 共 ${X.n} 条，分给不同账号，${S.chars[0]?S.chars[0].name:"主角"} 至少 1 条。
- 只输出 JSON 数组，前后不要写别的：[{"who":"@handle","text":"正文"}]`;
const r=await callAI(sys,[{role:"user",content:"请写出此刻中文 X 上会刷到的帖子。"}],"X ポスト");
  let arr=parseArr(r).filter(x=>x&&x.text);
  if(!arr.length)throw new Error("无法解析生成结果");
  const ts=arr.map(()=>from+Math.random()*(now-from)).sort((p,q)=>p-q);
  arr.forEach((x,i)=>{
   const z=ac.find(y=>y.name===x.who||y.h.toLowerCase()===String(x.who||"").replace(/^@/,"").toLowerCase())||ac.find(y=>String(x.who||"").includes(y.name));
   if(!z)return;
   const likes=Math.floor(Math.random()*320)+3;
   S.tweets.push({id:"t"+now+i,who:z.k,text:String(x.text).slice(0,220),ts:Math.round(ts[i]),likes,rts:Math.floor(likes*.04)+Math.floor(Math.random()*4),rc:Math.floor(Math.random()*22)+1,views:likes*(12+hash(x.text)%26)+60,reps:[],rloaded:false,liked:false,rted:false,saved:false,trend:x.trend||""});
   try{logEv("x","post",String(x.text||"").slice(0,180),[String(z.k).replace(/^c:/,"")],{sal:0,tags:["X"]})}catch(_){}
  });
  S.tweets=S.tweets.sort((p,q)=>q.ts-p.ts).slice(0,300);X.last=now;X.unread=(X.unread||0)+1;save();
  if(V.n==="x"||V.n==="xd"||V.n==="xp")xkeep();
  if(force)toast("タイムラインを更新しました");
 }catch(e){if(force)toast("生成失败："+String(e.message||e).slice(0,42));S.x.last=Date.now()-S.x.every*6e4+3e5;save()}
 xbusy=false;
}
function igImage(prompt){
 const full=String(prompt).replace(/\s+/g," ").trim()+". Absolutely no people, no human figures, no faces, no selfies, no portraits, no crowds, no hands, no arms, no body parts, no reflections of people. Empty scene, still-life or scenery photography.";
 return genImage(full);
}
async function igMakePost(key){
 const char=S.chars.find(c=>"c:"+c.id===key)||S.chars.find(c=>c.id===key);
 if(!char)throw new Error("角色不存在");
 const con=await igConcept(char);
 const img=await igImage(con.imagePrompt);
 const p={id:"ig"+Date.now()+"_"+Math.floor(Math.random()*999),who:"c:"+char.id,img,caption:con.caption,loc:con.location,likes:Math.floor(Math.random()*1100)+60,liked:false,saved:false,ts:Date.now(),comments:igComments(char,con)};
 S.ig.posts.unshift(p);S.ig.posts=S.ig.posts.sort((a,b)=>b.ts-a.ts).filter((q,i)=>i<18||q.who==="user");
 S.ig.last=Date.now();S.ig.unread=(S.ig.unread||0)+1;logEv("ig","post",con.caption,[char.id],{sal:1,tags:["Instagram"]});save();
 return p;
}
async function igGenRound(n,silent){
 if(igbusy)return;
 if(!S.chars.length)return toast("还没有人物");
 const g=imgGate("ig");if(g)return toast(g);
 const count=Math.max(1,Math.min(3,+n||S.ig.n||2));
 igbusy=true;if(!silent)toast(`正在生成 ${count} 张图片…`);if(igIsView())render();
 let ok=0,err="";
 try{
  for(let i=0;i<count;i++){
   const char=S.chars[((S.ig.rot||0)+i)%S.chars.length];
   try{await igMakePost("c:"+char.id);ok++}catch(e){err=String(e&&e.message||e)}
  }
  S.ig.last=Date.now();S.ig.rot=((S.ig.rot||0)+count)%S.chars.length;save();
 }finally{
  igbusy=false;
  if(ok&&!silent)toast(`Instagram に ${ok} 件投稿しました`);
  else if(!ok&&!silent)toast("生成失败："+(err||"未知错误").slice(0,46));
  if(ok&&V.n==="igw"&&!silent)IGB=null,go("ig");
  else if(igIsView())igKeep();
 }
}
async function igOne(key){
 if(igbusy)return;
 const g=imgGate("ig");if(g)return toast(g);
 igbusy=true;toast("正在生成图片…");if(igIsView())render();
 try{
  const p=await igMakePost(key);
  igbusy=false;save();
  IGB={n:V.n,tab:V.tab,q:V.q,k:V.k,id:V.id};
  go("igd",{id:p.id});toast("投稿しました");
 }catch(e){igbusy=false;if(igIsView())render();toast("生成失败："+String(e&&e.message||e).slice(0,46))}
}
function igFallback(char){
 const defs=[
  {img:"a cozy Japanese kissaten table with a cup of tea and a slice of shortcake, lace curtains, warm afternoon light, film photography, no people",cap:"今日のご褒美。静かな午後。",loc:"東京"},
  {img:"a small bookstore corner with stacked vintage magazines and a paper bag, warm lamp light, no people",cap:"古本屋で見つけた一冊。表紙だけで買ってしまいました。",loc:"下北沢"},
  {img:"a rain-streaked window with a small potted plant and a cup of coffee, grey city outside, quiet mood, no people",cap:"雨の日は、窓際でぼんやりするに限るね。",loc:"東京"}
 ];
 const pick=defs[(S.ig.posts||[]).length%defs.length];
 return {imagePrompt:pick.img,caption:pick.cap,location:pick.loc,rawComments:null};
}
function igShrink(src){
 return new Promise(res=>{
  const im=new Image();im.crossOrigin="anonymous";
  im.onload=()=>{try{const s=Math.min(im.width,im.height),cv=document.createElement("canvas");cv.width=640;cv.height=640;const x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,640,640);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,640,640);res(cv.toDataURL("image/jpeg",.72))}catch(e){res(src)}};
  im.onerror=()=>res(src);
  im.src=src;
 });
}
async function igImage(prompt){
 const full=String(prompt).replace(/\s+/g," ").trim()+". Absolutely no people, no human figures, no faces, no selfies, no portraits, no crowds, no hands, no arms, no body parts, no reflections of people. Empty scene, still-life or scenery photography.";
 return genImage(full);
}
async function igMakePost(key){
 const char=S.chars.find(c=>"c:"+c.id===key)||S.chars.find(c=>c.id===key);
 if(!char)throw new Error("角色不存在");
 const con=await igConcept(char);
 const img=await igImage(con.imagePrompt);
 const p={id:"ig"+Date.now()+"_"+Math.floor(Math.random()*999),who:"c:"+char.id,img,caption:con.caption,loc:con.location,likes:Math.floor(Math.random()*1100)+60,liked:false,saved:false,ts:Date.now(),comments:igComments(char,con)};
 S.ig.posts.unshift(p);S.ig.posts=S.ig.posts.sort((a,b)=>b.ts-a.ts).filter((q,i)=>i<18||q.who==="user");
 S.ig.last=Date.now();S.ig.unread=(S.ig.unread||0)+1;logEv("ig","post",con.caption,[char.id],{sal:1,tags:["Instagram"]});save();
 return p;
}
async function igGenRound(n,silent){
 if(igbusy)return;
 if(!S.chars.length)return toast("还没有人物");
 const g=imgGate("ig");if(g)return toast(g);
 const count=Math.max(1,Math.min(3,+n||S.ig.n||2));
 igbusy=true;if(!silent)toast(`正在生成 ${count} 张图片…`);if(igIsView())render();
 let ok=0,err="";
 try{
  for(let i=0;i<count;i++){
   const char=S.chars[((S.ig.rot||0)+i)%S.chars.length];
   try{await igMakePost("c:"+char.id);ok++}catch(e){err=String(e&&e.message||e)}
  }
  S.ig.last=Date.now();S.ig.rot=((S.ig.rot||0)+count)%S.chars.length;save();
 }finally{
  igbusy=false;
  if(ok&&!silent)toast(`Instagram に ${ok} 件投稿しました`);
  else if(!ok&&!silent)toast("生成失败："+(err||"未知错误").slice(0,46));
  if(ok&&V.n==="igw"&&!silent)IGB=null,go("ig");
  else if(igIsView())igKeep();
 }
}
async function igOne(key){
 if(igbusy)return;
 const g=imgGate("ig");if(g)return toast(g);
 igbusy=true;toast("正在生成图片…");if(igIsView())render();
 try{
  const p=await igMakePost(key);
  igbusy=false;save();
  IGB={n:V.n,tab:V.tab,q:V.q,k:V.k,id:V.id};
  go("igd",{id:p.id});toast("投稿しました");
 }catch(e){igbusy=false;if(igIsView())render();toast("生成失败："+String(e&&e.message||e).slice(0,46))}
}
/* ===== 主动消息调度器 ===== */
const SCHED_DEF={on:true,every:5,quietS:23,quietE:6,capDay:3,capHour:6,minGap:90,p:0.2};
function schedCfg(){S.sched=Object.assign({},SCHED_DEF,S.sched||{});return S.sched}
function schedWinOk(cfg,now){const h=now.getHours();if(cfg.quietS<=cfg.quietE)return !(h>=cfg.quietS&&h<cfg.quietE);return !(h>=cfg.quietS||h<cfg.quietE)}
function schedSeen(c,sig){c.sc=c.sc||{};const last=c.sc[sig]||0;c.sc[sig]=Date.now();const ks=Object.keys(c.sc);if(ks.length>40)ks.sort((x,y)=>c.sc[x]-c.sc[y]).slice(0,20).forEach(k=>delete c.sc[k]);return last}
function schedIdleMs(c){const m=(c.msgs||[]).filter(x=>x.t&&!x.sys).slice(-1)[0];return m&&m.ts?Math.max(0,Date.now()-(Date.parse(new Date().toDateString()+" "+m.ts)||Date.now())):86400000}
function schedPick(c,cfg,now){
 const due=dueItems(c);if(due.length)return {kind:"due",due:due,w:100};
 const idle=schedIdleMs(c);
 if(idle>=cfg.minGap*60000*(proactLevel(c)>=3?0.6:1))return {kind:"idle",w:50+(idle/3600000)};
 return null
}
async function schedTick(force){
 const cfg=schedCfg();
 if(!force&&!cfg.on){schedLog("skip","调度已关闭");return}
 if(window.SCHED_BUSY){schedLog("skip","上一次还在跑");return}
 if(!textReady()){schedLog("skip","未配置文本 API");return}
 const now=new Date();
 if(!force&&!schedWinOk(cfg,now)){schedLog("skip","静默时段 "+cfg.quietS+"-"+cfg.quietE);return}
 if(!cfg.win||cfg.win.h!==now.getHours())cfg.win={h:now.getHours(),n:0};
 if(!force&&cfg.win.n>=cfg.capHour){schedLog("skip","已达每小时上限 "+cfg.capHour);return}
 const cands=[];
 (S.chars||[]).forEach(c=>{
  if(c.line===false||c.proact===false)return;
  if(V.n==="chat"&&V.id===c.id&&busy)return;
  const pd=proactToday(c);if(pd.n>=cfg.capDay)return;
  const p=schedPick(c,cfg,now);if(!p)return;
  const sig=c.id+"|"+p.kind+"|"+now.toDateString()+(p.kind==="due"?"|"+p.due.map(d=>d.text).join(","):"");
  if(Date.now()-(c.sc&&c.sc[sig]||0)<12*3600000)return;
  if(!force&&Math.random()>cfg.p)return;
  cands.push({c:c,p:p,sig:sig})
 });
 if(!cands.length){schedLog("skip","没有满足条件的角色");return}
 cands.sort((x,y)=>y.p.w-x.p.w);
 const job=cands[0];schedLog("pick",(job.p.kind==="due"?"到期事件":"久未联系"),job.c.name);
 window.SCHED_BUSY=true;
 try{await sendProactive(job.c,job.p);cfg.win.n++;schedSeen(job.c,job.sig);schedLog("send","已发出",job.c.name)}catch(e){schedLog("err","发送失败："+String(e&&e.message||e).slice(0,40),job.c.name)}
 window.SCHED_BUSY=false
}
async function sendProactive(c,p){
 const gap=schedIdleMs(c),gapTxt=gap>86400000?Math.floor(gap/86400000)+" 天":Math.max(1,Math.floor(gap/3600000))+" 小时";
 const hist=(c.msgs||[]).filter(m=>m.t&&!m.sys).slice(-6).map(m=>({role:m.r==="user"?"user":"assistant",content:m.t}));
 const due=p.kind==="due"?p.due:[];
 const extra=due.length?"\n\n【必须提起的事】\n"+due.map(d=>"- "+d.text).join("\n"):"";
 const sys=sysOf(c)+"\n\n【主动联系】现在是 "+evNow()+"，你们上一次说话是 "+gapTxt+" 前。"+(due.length?"你想就上面那件事主动找对方说话，自然提起，不要说\"提醒你\"或\"系统提示\"。":"你想主动找对方说句话，不要解释为什么突然说话，也不要提系统或时间。")+"只输出要发的那条消息正文，1-2 句，符合人设。"+extra;
 const out=await callAI(sys,hist.length?hist:[{role:"user",content:"……"}],undefined,200,memKey(c));
 const txt=String(out||"").trim().replace(/^["「]|["」]$/g,"");if(!txt)return;
 c.msgs.push({r:"char",t:txt,ts:hm(),proact:1});
 proactToday(c).n++;
 if(!(V.n==="chat"&&V.id===c.id))c.unread=(c.unread||0)+1;
 due.forEach(d=>{d.rec.lastPing=d.date});
 logEv("line","chat",txt,[c.id],{sal:1,tags:[due.length?"主动-事件":"主动"]});
 save();if(V.n==="chat"&&V.id===c.id)drawMsgs()
}
const SCHED_LOG=[];
function schedLog(kind,text,who){
 const e={t:new Date().toLocaleTimeString("zh-CN"),kind:kind,text:String(text||""),who:who||""};
 SCHED_LOG.push(e);if(SCHED_LOG.length>120)SCHED_LOG.shift();
 try{console.log("[sched]",e.t,kind,who||"",text)}catch(_){}
}
let SCHED_LAST=0;
function tickProact(){const cfg=schedCfg();if(!cfg.on)return;if(Date.now()-SCHED_LAST<cfg.every*60000)return;SCHED_LAST=Date.now();schedTick().catch(()=>{})}
function xBrief(ch){
 const card=cardFor(ch),user=activeUser(),s=[];
 const core=String((card&&(card.core||card.title))||ch.persona||"").slice(0,200);if(core)s.push("設定："+core);
 const w=worldText(card,user,ch);if(w)s.push("世界："+String(w).slice(0,200));
 const same=(S.chars||[]).filter(x=>(x.pid||x.name)===(ch.pid||ch.name));
 const lines=[];same.forEach(x=>{(x.msgs||[]).filter(m=>m&&m.t).slice(-3).forEach(m=>lines.push((m.r==="user"?"ユーザー：":"自分：")+String(m.t).slice(0,40)))});
 if(lines.length)s.push("最近の会話："+lines.join(" / "));
 const st=(S.mem&&S.mem.struct&&S.mem.struct[memKey(ch)])||null;const ctx=st?memoryContext(st):"";if(ctx)s.push("記憶："+String(ctx).slice(0,160));
 return s.join("\n")
}
async function autoTweet(force,topic){
 if(xbusy)return;
 if(!textReady()){if(force)toast("请先在API 接口完成文本配置");return}
 const ac=accts().filter(z=>!z.user&&z.tw);
 if(!ac.length){if(force)toast("没有开启发帖的账号");return}
 xbusy=true;if(force)toast("正在生成时间线…");
 try{
  const X=S.x,now=Date.now(),from=Math.min(now-6e4,Math.max(X.last||now-36e5,now-9e5));
  const trends=xTrends().slice(0,6).map(z=>z.t).join("、");
  const nowTxt=new Date().toLocaleString("zh-CN",{year:"numeric",month:"long",day:"numeric",weekday:"long",hour:"2-digit",minute:"2-digit"});
  const lg={ja:"日语",zh:"中文"};
  const lines=ac.map(z=>{const ch=(S.chars||[]).find(c=>"c:"+c.id===z.k);const br=ch?xBrief(ch):"";return `- ${z.name}（@${z.h}）｜${z.own?`与${z.own}的关系：${z.rel}`:"本人"}｜语言：${ch?langNames(ch):"中文"}｜人设：${z.ctx||"未设定"}｜简介：${z.bio||""}${br?"\n"+br:""}`}).join("\n");
  const sys=`你在模拟真实的中文社交平台 X（推特）的时间线。现在是 ${nowTxt}，${new Date().getMonth()+1} 月。
当前热搜：${trends}${topic?`\n这次的主题：${topic}`:""}
出现的账号（彼此认识的人）：
${lines}
规则：
- 必须参考每个账号下面的「最近会话」「记忆」「世界」，帖子要能看出与用户的关系和最近发生的事（例如：最近聊过的地方去了、答应过的事做了）。
- 语言：每个账号按自己「语言」字段发帖——第一个是主语言，其余是也会的语言；主语言要占绝大多数，其他语言只在合适时自然夹一句。
- 像真人发帖：具体的生活感、季节感、口语化。每条 20~110 字，emoji 0~2 个，话题标签最多 1 个。
- 不需要所有人都蹭热搜：大约三分之一自然回应热搜，其余写日常或人设。
- 账号之间可以用 @ 或共同话题轻轻互动，但不要制造大事件。
- 共 ${X.n} 条，分给不同账号，${S.chars[0]?S.chars[0].name:"主角"} 至少 1 条。
- 只输出 JSON 数组，前后不要写别的：[{"who":"@handle","text":"正文"}]`;
const r=await callAI(sys,[{role:"user",content:"请写出此刻中文 X 上会刷到的帖子。"}],"X ポスト");
  let arr=parseArr(r).filter(x=>x&&x.text);
  if(!arr.length)throw new Error("无法解析生成结果");
  const ts=arr.map(()=>from+Math.random()*(now-from)).sort((p,q)=>p-q);
  arr.forEach((x,i)=>{
   const z=ac.find(y=>y.name===x.who||y.h.toLowerCase()===String(x.who||"").replace(/^@/,"").toLowerCase())||ac.find(y=>String(x.who||"").includes(y.name));
   if(!z)return;
   const likes=Math.floor(Math.random()*320)+3;
   S.tweets.push({id:"t"+now+i,who:z.k,text:String(x.text).slice(0,220),ts:Math.round(ts[i]),likes,rts:Math.floor(likes*.04)+Math.floor(Math.random()*4),rc:Math.floor(Math.random()*22)+1,views:likes*(12+hash(x.text)%26)+60,reps:[],rloaded:false,liked:false,rted:false,saved:false,trend:x.trend||""});
   try{logEv("x","post",String(x.text||"").slice(0,180),[String(z.k).replace(/^c:/,"")],{sal:0,tags:["X"]})}catch(_){}
  });
  S.tweets=S.tweets.sort((p,q)=>q.ts-p.ts).slice(0,300);X.last=now;X.unread=(X.unread||0)+1;save();
  if(V.n==="x"||V.n==="xd"||V.n==="xp")xkeep();
  if(force)toast("タイムラインを更新しました");
 }catch(e){if(force)toast("生成失败："+String(e.message||e).slice(0,42));S.x.last=Date.now()-S.x.every*6e4+3e5;save()}
 xbusy=false;
}
function tickX(){const X=S.x;if(X.on&&S.ai.on&&S.ai.key&&Date.now()-X.last>=X.every*6e4)autoTweet()}

async function genReps(t){
 const a=acctOf(t.who),cands=netOf(t.who).slice(0,6);
 if(!cands.length)return [];
 if(!textReady())return fallbackReps(t,cands);
 const trends=xTrends().slice(0,4).map(z=>z.t).join("、");
 const lines=cands.map(c=>`- ${c.name}（@${c.h}）｜${a?"与"+a.name+"的关系："+relTo(t.who,c):"关系：知り合い"}｜人设：${c.ctx||c.bio||"未说明"}｜语言：${langNames(c)}`).join("\n");
 const sys=`你在模拟真实社交平台 X 的评论区，不能像人工智能。原帖信息：
作者：${a?a.name+"（@"+a.h+"）":"用户"}
正文：${t.text}
发布时间：${new Date(t.ts).toLocaleString("zh-CN")}
当前热搜：${trends}

可以来评论的账号（都属于作者的关系网）：
${lines}

规则：
- 生成 3-5 条评论，每条 8-55 字，各自用自己的语言（中文账号用中文，日语账号用日语）。
- 结合原帖的具体细节，写出不同性格的反应：共鸣、吐槽、追问、关心、调侃、接梗，不要每条都夸。
- 评论之间可以有轻微互动（比如有人 @ 另一个人），但不要复读原帖。
- 不要编造与原帖矛盾的重大事件。
- 只输出 JSON 数组：[{"who":"@handle 或名字","text":"评论"}]`;
 const r=await callAI(sys,[{role:"user",content:"请写出这些评论。"}],"X 返信");
 let arr=parseArr(r).filter(x=>x&&x.text);
 if(!arr.length)return fallbackReps(t,cands);
 const all=accts(),out=[],seen=new Set();
 arr.slice(0,5).forEach((x,i)=>{
  const q=String(x.who||"").replace(/^@/,"").toLowerCase();
  const z=all.find(y=>y.h.toLowerCase()===q||y.name===x.who)||cands[i%cands.length];
  if(!z||seen.has(z.k)&&out.length>1)return;
  seen.add(z.k);
  out.push({id:"ar"+Date.now()+"_"+i,who:z.k,text:String(x.text).slice(0,180),ts:Math.min(Date.now()-(i+1)*23e3,t.ts+(i+1)*19*6e4),likes:Math.floor(Math.random()*96)+1});
 });
 return out.length?out:fallbackReps(t,cands);
}
function fallbackReps(t,cands){
 const FJA=["これ、めっちゃわかる…","え、それ大丈夫？","次は一緒に行きたい！","写真見せてよ〜","今日寒かったよね。","それで？笑","うらやましい…","ちょっと待って、それ本気？","いいなあ。こっちは雨どす。","あとで電話するね。","それ絶対あとで後悔するやつ。","落ち着いて、まず深呼吸。"];
 const FZH=["这我太懂了…","诶，没事吧？","下次一起去！","想看图～","今天好冷啊。","然后呢？哈哈","好羡慕…","等一下，你是认真的？"];
 return cands.slice(0,3).map((c,i)=>{
  const arr=c.lang==="zh"?FZH:FJA;
  return {id:"fr"+hash(t.id)+"_"+i,who:c.k,text:arr[(hash(t.id)+i*2)%arr.length],ts:Math.min(Date.now()-(i+1)*17e3,t.ts+(i+1)*13*6e4),likes:Math.floor(Math.random()*40)+1};
 });
}
function autoReps(id){
 const t=S.tweets.find(x=>x.id===id);
 if(!t||t.rloading||t.rloaded)return;
 t.rloading=true;save();
 genReps(t).then(rs=>{
  t.reps=rs;t.rloaded=true;t.rloading=false;t.rc=Math.max(t.rc||0,rs.length);save();
  if(V.n==="xd"&&V.id===id)xkeep();
 }).catch(e=>{
  t.reps=fallbackReps(t,netOf(t.who).slice(0,3));t.rloaded=true;t.rloading=false;save();
  if(V.n==="xd"&&V.id===id)xkeep();
 });
}


/* ==================== 提示词 / 角色卡 / 世界书 ==================== */
function defaultPreset(){return {
 system:"你是在手机聊天软件里和用户聊天的角色。回复像真人发消息一样简短自然，一般1-3句，可用少量表情符号，不要自称人工智能，保持角色设定不变。",
 role:"你是{{bot}}，在手机聊天软件中与{{user}}对话。始终保持角色身份，不要跳出角色，不要自称人工智能或语言模型。",
 autonomy:"尊重{{user}}的自主选择。不要替{{user}}决定行动，不要编造{{user}}未说过的台词或心理活动；{{user}}可以拒绝、沉默、转移话题或离开对话。",
 language:"使用角色卡指定的语言和口吻。默认使用自然、口语化的中文；角色设定为日语时用日语回复。",
 format:"像真人发消息：每次1-3句，短句为主，不要写旁白、标题、长篇说明或括号动作；只输出角色下一条消息正文，不要加名字前缀。",
 extras:[]
}}
function defaultCard(){return {id:"card"+Date.now(),charId:"",name:"新角色",title:"",core:"",appearance:"",personality:"",motivation:"",fear:"",speechStyle:"",catchphrases:"",bannedWords:"不要自称人工智能、不要使用说明文语气。",antiMary:"不要无条件牺牲自己或替{{user}}承担一切；保留自己的边界和疲惫。",antiInduce:"不要替{{user}}做决定，不要用话术强迫{{user}}接受某个选项。",logicPushback:"遇到不合理的要求会表达顾虑，不会因为好感放弃判断。",firstMessage:"",examples:""}}
function charToCard(c){
 const x=defaultCard();x.id="card_"+c.id;x.charId=c.id;x.name=c.name||"新角色";x.title=c.bio||"";x.personality=c.persona||"";
 x.speechStyle=c.lang==="ja"?"自然的日语口语，按角色习惯使用语气词。":c.lang==="zh"?"自然的中文口语。":"";
 x.firstMessage=(c.msgs&&c.msgs[0]&&c.msgs[0].r==="char")?c.msgs[0].t:"";
 return x;
}
function oldWorldText(arr){
 if(!Array.isArray(arr)||!arr.length)return "";
 return arr.map(e=>{const p=["【"+(e.memo||"世界设定")+"】"];const add=(l,v)=>{if(String(v||"").trim())p.push(l+"："+String(v).trim())};add("核心定义",e.definition);add("历史背景",e.history);add("权力架构/运行原理",e.mechanics);add("行为准则与副作用",e.rules);add("知晓范围",e.awareness);add("禁忌认知",e.taboo);return p.join("\n")}).join("\n\n");
}
function migratePrompt(){
 const d=defaultPreset();
 if(!S.promptV){
  S.preset={...d,...S.preset};
  if(!String(S.preset.system||"").trim()&&S.ai.global)S.preset.system=S.ai.global;
  S.cards=[];S.users=[];S.promptV=1;
 }else{
  Object.keys(d).forEach(k=>{if(S.preset[k]===undefined)S.preset[k]=d[k]});
 }
 if(!Array.isArray(S.preset.extras))S.preset.extras=[];
 const zhFix=s=>String(s||"").replace(/自称AI/g,"自称人工智能").replace(/作为AI/g,"作为人工智能").replace(/emoji/g,"表情符号");
 if(!S.worldV||S.worldV<2){
  let text="",mode="global",chars=[];
  if(S.worldInfo&&typeof S.worldInfo==="object"){text=String(S.worldInfo.text||"");mode=S.worldInfo.mode==="characters"?"characters":"global";chars=Array.isArray(S.worldInfo.chars)?S.worldInfo.chars:[]}
  else if(Array.isArray(S.world)&&S.world.length&&S.world[0]&&S.world[0].memo){text=oldWorldText(S.world)}
  S.world=text?[{id:"wi_main",title:"世界书总设定",text,enabled:true,mode,chars}]:[];S.worldV=2;delete S.worldInfo;
 }
 if(!Array.isArray(S.world))S.world=[];
 S.world.forEach((w,i)=>{w.id=w.id||("wi"+i);w.title=w.title||"未命名世界书";w.text=String(w.text||"");w.enabled=w.enabled!==false;w.mode=w.mode==="characters"?"characters":"global";w.chars=Array.isArray(w.chars)?w.chars:[]});
 S.params={...DEF.params,...S.params};
 if(!Array.isArray(S.cards))S.cards=[];
 if(!Array.isArray(S.users))S.users=[];
 (S.users||[]).forEach(u=>{if(u.profile===undefined)u.profile=userProfileCompose(u)});
 ["system","role","autonomy","language","format"].forEach(k=>{S.preset[k]=zhFix(S.preset[k])});
 (S.preset.extras||[]).forEach(x=>{x.title=zhFix(x.title);x.text=zhFix(x.text)});
 (S.cards||[]).forEach(c=>{["title","appearance","personality","motivation","fear","speechStyle","catchphrases","bannedWords","antiMary","antiInduce","logicPushback","firstMessage","examples"].forEach(k=>{if(c[k])c[k]=zhFix(c[k])})});
 (S.users||[]).forEach(u=>{["name","appearance","relation","abilities"].forEach(k=>{if(u[k])u[k]=zhFix(u[k])})});
 (S.world||[]).forEach(w=>{w.title=zhFix(w.title);w.text=zhFix(w.text)});
 if(!S.users.some(u=>u.id===S.activeUser))S.activeUser=(S.users[0]||{}).id||"";
 delete S.activeCard;
 migrateSchemes();
 save();
}
function activeUser(){return (S.users||[]).find(x=>x.id===S.activeUser)||(S.users||[])[0]||null}
function cardsForUser(){const u=activeUser(),roles=(u&&u.roles)||[];return roles.length?(S.cards||[]).filter(c=>roles.some(r=>r.cardId===c.id)):(S.cards||[])}
function normName(s){return String(s||"").trim().toLowerCase().replace(/\s+/g,"").replace(/[（）()]/g,"")}
function memOf(c){const cd=(typeof cardFor==="function")?cardFor(c):null;return (cd&&cd.id)?("card:"+cd.id):("c:"+((c&&c.id)||"?"))}
function linkOf(c){return (c&&(c.linkId||c.pid||c.name))?normName(c.linkId||c.pid||c.name):"unknown"}
const LANGN={zh:"中文",en:"英语",ja:"日语",ko:"韩语"};
const LANGALL=[["zh","中文"],["en","英语"],["ja","日语"],["ko","韩语"]];
function langsOf(c){const a=(c&&c.langs)||[];if(a.length)return a;const l=c&&c.lang;return l?[l]:["zh"]}
function mainLang(c){return langsOf(c)[0]||"zh"}
function langNames(c){return langsOf(c).map(x=>LANGN[x]||x).join("、")}
function langRule(c){const n=langsOf(c),pg=LANGN[n[0]]||"中文";return n.length>1?"以"+pg+"为主回复（你同时会"+langNames(c)+"，可以自然切换或偶尔夹用）：即使{{user}}用别的语言，也按角色习惯作答，你能听懂。":"请使用自然、口语化的"+pg+"回复：即使{{user}}用别的语言，也按角色习惯作答，你能听懂。"}
function cardFor(c){const u=activeUser(),roles=(u&&u.roles)||[];let hit=(c&&c.cardId&&(S.cards||[]).find(x=>x.id===c.cardId))||(S.cards||[]).find(x=>x.charId===c.id);
 if(hit)return hit;
 if(!hit){const pid=c.pid||c.name;hit=(S.cards||[]).find(x=>{const cc=(S.chars||[]).find(y=>y.id===x.charId);return cc&&(cc.pid||cc.name)===pid})}if(hit&&(!roles.length||roles.some(r=>r.cardId===hit.id)))return hit;return charToCard(c)}
function userName(u){return (u&&u.name)||S.user.name||"我"}
function botName(card){return (card&&card.name)||"角色"}
function fillTpl(s,card,user){
 const b=botName(card),u=userName(user);
 return String(s||"").replace(/\{\{user\}\}/g,()=>u).replace(/\{\{bot\}\}/g,()=>b).replace(/\{\{char\}\}/g,()=>b);
}
function presetText(card,user){
 const P=S.preset||{},parts=[];
 const add=(label,v)=>{const t=fillTpl(v,card,user).trim();if(t)parts.push(label+"\n"+t)};
 const SC=(P.schemes||[]).filter(x=>x.enabled!==false&&String(x.text||"").trim());
 if(SC.length){SC.forEach(x=>parts.push("【"+(x.name||"预设方案")+"】\n"+fillTpl(x.text,card,user).trim()))}
 else{
 if(String(P.system||"").trim())parts.push("【全局系统提示词】\n"+fillTpl(P.system,card,user).trim());
 add("【一、基础角色与视角】",P.role);
 add("【二、行为边界与玩家自主性规则】",P.autonomy);
 add("【三、语言与思维逻辑】",P.language);
 add("【四、文本排版与格式规范】",P.format);
 (P.extras||[]).forEach(x=>{if(x.enabled===false)return;const t=fillTpl(x.text,card,user).trim();if(t)parts.push("【"+(x.title||"补充指令")+"】\n"+t)});
 }
 if(typeof imageAllowed==="function"&&imageAllowed("line"))parts.push("【配图标记】\n当场景适合配图时，可在回复末尾另起一行输出 [IMAGE_PROMPT: 画面描述]。每次只输出一个标记，标记内不要换行。");
 return parts.join("\n\n");
}
function cardText(card,c,user){
 if(!card)return "";
 const f=v=>fillTpl(v,card,user).trim(),p=[];
 const add=(label,v)=>{const t=f(v);if(t)p.push(label+(label.endsWith("】")?"\n":"：")+t)};
 p.push("【角色卡："+botName(card)+"】");
 if(String(card.core||"").trim()){p.push("【一、角色核心设定】");p.push(f(card.core))}
 else{
 p.push("【一、角色核心身份】");
 if(card.name||card.title)p.push("名字/称号："+[card.name,card.title].filter(Boolean).join(" / "));
 add("身高与外貌",card.appearance);
 add("性格特征",card.personality);
 add("核心动机",card.motivation);
 add("核心恐惧",card.fear);
 p.push("【二、语言风格与对话禁忌】");
 add("说话风格",card.speechStyle);
 add("常用口头禅",card.catchphrases);
 add("绝对禁用词",card.bannedWords);
 p.push("【三、行为底线与反向约束】");
 add("绝对防圣母",card.antiMary);
 add("绝对防诱导",card.antiInduce);
 add("逻辑反击",card.logicPushback);
 }
 p.push("【四、开场白与对话示例】");
 add("首条消息（开场白）",card.firstMessage);
 add("示例对话",card.examples);
 add("日常作息",card.routine);
 add("逻辑链",card.logicChain);
 if(card.city||card.lat||card.lng)p.push("所在地："+(card.city||"")+(card.lat&&card.lng?"（"+card.lat+","+card.lng+"）":""));
 if(c){
  p.push("【语言要求】\n"+fillTpl(langRule(c),card,user));
  if((c.rel||[]).length)p.push("【角色关系网（背景）】\n"+c.rel.map(r=>"- "+r.name+"｜与"+c.name+"的关系："+(r.relation||"未说明")+"｜人设："+(r.persona||"未说明")).join("\n"));
 }
 return p.join("\n\n");
}
function userText(user,card){
 if(!user)return "";
 const f=v=>fillTpl(v,card,user).trim(),p=[];
 p.push("【用户卡："+userName(user)+"】");
 if(String(user.profile||"").trim()){p.push("【一、身份设定】");p.push(f(user.profile))}
 else{
 if(user.name)p.push("名字/称呼："+user.name);
 if(user.genderAge)p.push("性别与年龄："+user.genderAge);
 if(user.appearance)p.push("外貌与特征："+user.appearance);
 p.push("【二、身份与背景】");
 if(user.social)p.push("社会身份/职业："+user.social);
 if(user.relation)p.push("与角色（"+botName(card)+"）的关系："+f(user.relation));
 if(user.abilities)p.push("特别能力/限制："+user.abilities);
 }
 const rr=(user.roles||[]).find(r=>r.cardId===(card&&card.id));
 if(rr&&rr.rel)p.push("与"+botName(card)+"的具体关系："+rr.rel);
 if(user.city||user.lat||user.lng)p.push("所在地："+(user.city||"")+(user.lat&&user.lng?"（"+user.lat+","+user.lng+"）":""));
 return p.join("\n\n");
}
function worldText(card,user,c){
 const list=(S.world||[]).filter(w=>w.enabled!==false&&String(w.text||"").trim()&&(w.mode!=="characters"||(c&&(w.chars||[]).includes(c.id))));
 if(!list.length)return "";
 return list.map(w=>"【"+(w.title||"世界书")+"】\n"+fillTpl(w.text,card,user).trim()).join("\n\n---\n\n");
}
function buildSystem(card,user,c){
 return [presetText(card,user),cardText(card,c,user),userText(user,card),worldText(card,user,c)].filter(Boolean).join("\n\n---\n\n");
}
function vPromptConsole(){
 const C=S.cards||[],U=S.users||[],W=S.world||[],act=activeUser(),ex=(S.preset&&S.preset.extras||[]).filter(x=>x.enabled!==false).length;
 return nav(I.back+" 设置","提示词","","go('set')")+`<div class="body set"><div class="grp" style="margin-top:16px">
  <div class="row" onclick="go('pset')"><div class="t"><b>预设</b><span>${(S.preset.schemes||[]).filter(x=>x.enabled!==false).length} 个方案启用 · ${(S.preset.schemes||[]).length} 个已保存</span></div><span class="chev">${I.chev}</span></div>
  
  <div class="row" onclick="go('world')"><div class="t"><b>世界书</b><span>${W.length} 个条目 · ${W.filter(w=>w.enabled!==false).length} 个启用</span></div><span class="chev">${I.chev}</span></div>
 </div><div style="height:40px"></div></div>`;
}let PS = { id: "", name: "", text: "" };
function migrateSchemes() {
  const P = S.preset = S.preset || {};
  if (!Array.isArray(P.schemes)) {
    const out = [];
    const push = (name, text) => { const t = String(text || "").trim(); if (t) out.push({ id: "ps" + out.length + Date.now().toString(36), name: name, text: t, enabled: true }); };
    push("全局系统提示词", P.system);
    push("基础角色与视角", P.role);
    push("行为边界与玩家规则", P.autonomy);
    push("语言与思维逻辑", P.language);
    push("文本排版与格式", P.format);
    (P.extras || []).forEach(x => { if (String(x.text || "").trim()) out.push({ id: "ps" + (x.id || Date.now().toString(36)), name: x.title || "自定义指令", text: x.text, enabled: x.enabled !== false }); });
    P.schemes = out;
  }
  (P.schemes || []).forEach((x, i) => {
    x.id = x.id || ("ps" + i + Date.now().toString(36));
    x.name = String(x.name || "未命名方案");
    x.text = String(x.text || "");
    x.enabled = x.enabled !== false;
  });
}
function psSave() {
  const t = String(PS.text || "").trim();
  if (!t) return toast("请先粘贴提示词");
  const arr = S.preset.schemes = S.preset.schemes || [];
  const name = String(PS.name || "").trim() || ("方案 " + (arr.length + 1));
  const i = PS.id ? arr.findIndex(x => x.id === PS.id) : -1;
  if (i >= 0) arr[i] = { id: arr[i].id, name: name, text: t, enabled: arr[i].enabled !== false };
  else arr.push({ id: "ps" + Date.now().toString(36), name: name, text: t, enabled: true });
  save(); go('pset'); toast("已保存");
}
function psEdit(id) { const x = (S.preset.schemes || []).find(e => e.id === id); if (!x) return; PS = { id: x.id, name: x.name, text: x.text }; go('psedit'); }
function psCancel() { PS = { id: "", name: "", text: "" }; go('pset'); }
function psToggle(id) { const x = (S.preset.schemes || []).find(e => e.id === id); if (!x) return; x.enabled = x.enabled === false; save(); render(); }
function psDel(id) {
  const x = (S.preset.schemes || []).find(e => e.id === id); if (!x) return;
  askOk("删除方案「" + x.name + "」？", () => {
    S.preset.schemes = (S.preset.schemes || []).filter(e => e.id !== id);
    save(); go('pset'); toast("已删除");
  });
}
function psImport(inp) {
  const f = inp.files && inp.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { PS.text = String(r.result || ""); if (!String(PS.name || "").trim()) PS.name = String(f.name || "").replace(/\.[^.]+$/, ""); render(); toast("已读入，点保存"); };
  r.readAsText(f); inp.value = "";
}

function vPSet(){
 const P=S.preset||{},SC=P.schemes||[],on=SC.filter(x=>x.enabled!==false).length;
 return nav(I.back+" 提示词","预设","新增","go('pconsole')","psNew()")+`<div class="body set">
 <div class="gh">已保存的方案（${on}/${SC.length} 启用）</div>
 <div class="grp">${SC.map(x=>`<div class="row" onclick="psEdit('${x.id}')"><div class="t"><b>${esc(x.name)}</b><span>${x.text.length} 字 · ${x.enabled===false?"已关闭":"已开启"}</span></div><div class="sw ${x.enabled===false?"":"on"}" onclick="event.stopPropagation();psToggle('${x.id}')"></div></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有方案，点右上角「新增」</span></div>'}</div>
 <div class="grp"><div class="row" onclick="go('ppv')"><b style="font-weight:400;color:var(--blue)">预览当前拼接</b><span class="chev">${I.chev}</span></div><div class="row danger" onclick="resetPreset()">恢复默认预设</div></div>
 <div class="gf">开启的方案按列表顺序拼在角色卡之前；请求顺序：预设 → 角色卡 → 用户卡 → 世界书 → 对话历史。</div>
 <div style="height:40px"></div></div>`;
}
function psNew(){ PS={id:"",name:"",text:""}; go('psedit'); }
function vPScheme(){
 const editing=!!PS.id;
 return nav("取消",editing?"编辑方案":"新建方案","保存","go('pset')","psSave()")+`<div class="body set" style="display:flex;flex-direction:column;overflow:hidden">
 <div class="pcard" style="flex:none"><h3>方案名称</h3><input class="f" placeholder="如：日常聊天规则" value="${esc(PS.name)}" oninput="PS.name=this.value"></div>
 <div class="pcard" style="flex:1;display:flex;flex-direction:column;min-height:0;margin-bottom:14px">
  <textarea style="flex:1;min-height:0;resize:none" placeholder="在这里粘贴提示词…可用 {{user}} / {{bot}} 占位符" oninput="PS.text=this.value">${esc(PS.text)}</textarea>
  <div style="display:flex;gap:8px;padding:12px 0 0;flex-wrap:wrap;flex:none"><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="$('#psf').click()">导入 .txt / .md</button>${editing?`<button class="pill danger" onclick="psDel('${PS.id}')">删除</button>`:""}</div>
  <input id="psf" type="file" accept=".txt,.md,text/plain" hidden onchange="psImport(this)">
 </div>
</div>`;
}
function resetPreset(){if(askGuard("恢复默认预设？当前预设内容会被覆盖。",resetPreset,arguments))return;if(!confirm("恢复默认预设？当前预设内容会被覆盖。"))return;S.preset={...defaultPreset(),extras:[]};PS={id:"",name:"",text:""};migrateSchemes();save();render();toast("已恢复默认方案")}
function newExtra(){EP={id:"pe"+Date.now(),title:"",text:"",enabled:true};go("pedit",{isNew:1})}
function editExtra(id){const x=(S.preset.extras||[]).find(e=>e.id===id);if(!x)return;EP=clone(x);go("pedit",{id})}
function saveExtra(){if(!EP)return;if(!String(EP.title||"").trim())EP.title="未命名指令";const i=(S.preset.extras||[]).findIndex(e=>e.id===EP.id);if(!Array.isArray(S.preset.extras))S.preset.extras=[];if(i>=0)S.preset.extras[i]=EP;else S.preset.extras.push(EP);save();EP=null;go("pset")}
function delExtra(){if(askGuard("删除这条指令？",delExtra,arguments))return;if(!EP||!confirm("删除这条指令？"))return;S.preset.extras=(S.preset.extras||[]).filter(e=>e.id!==EP.id);save();EP=null;go("pset")}
function toggleExtra(id){const x=(S.preset.extras||[]).find(e=>e.id===id);if(!x)return;x.enabled=x.enabled===false;save();render()}
function vPExtra(){
 const x=EP;if(!x)return go("pset");
 return nav("取消",V.isNew?"新指令":"编辑指令","完成","go('pset')","saveExtra()")+`<div class="body set">
 <div class="gh">指令标题</div><div class="grp"><input class="f" placeholder="例如：叙事节奏、禁止替玩家行动" value="${esc(x.title)}" oninput="EP.title=this.value"></div>
 <div class="gh">指令内容</div><div class="grp"><textarea class="f" rows="10" placeholder="写下这条预设指令…" oninput="EP.text=this.value">${esc(x.text)}</textarea></div>
 <div class="grp"><div class="row" style="cursor:default"><div class="t"><b>启用这条指令</b></div><div class="sw ${x.enabled===false?"":"on"}" onclick="EP.enabled=EP.enabled===false;render()"></div></div></div>
 <div class="gf">启用的指令会按列表顺序接在预设四段规则之后。</div>
 ${V.isNew?"":'<div class="grp"><div class="row danger" onclick="delExtra()">删除这条指令</div></div>'}<div style="height:40px"></div></div>`;
}function vChars(){
 const list=S.chars||[];
 return nav(I.back+" 提示词","人物","新增","go('pconsole')","newFriend()")+`<div class="body set">
 <div class="pcard"><h3>人物</h3><p class="hint">每个人物就是一个聊天对象。人设会用于聊天，也会用于 X 和 Instagram。</p></div>
 <div class="gh">人物列表</div><div class="grp">${list.map(c=>`<div class="row" onclick="editFriend('${c.id}')">${av(c,44)}<div class="t"><b>${esc(c.name)}</b><span>${esc((c.persona||"未填写人设").slice(0,42))}</span></div><span class="chev">${I.chev}</span></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有人物</span></div>'}<div class="row" onclick="newFriend()"><b style="font-weight:400;color:var(--blue)">添加人物</b></div></div>
 <div class="gf">删除人物会同时删除它的关联人与绑定的角色卡。</div><div style="height:40px"></div></div>`;
}
window.confirm=()=>!!window.__ok;
function askModal(h){const d=document.createElement("div");d.style.cssText="position:absolute;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.4)";d.innerHTML=`<div style="width:78%;max-width:320px;background:var(--bg,#fff);color:var(--tx,#000);border-radius:16px;padding:20px 16px 14px;box-shadow:0 10px 40px rgba(0,0,0,.3)">${h}</div>`;(document.getElementById("phone")||document.body).appendChild(d);return d}
function askOk(msg,cb){const d=askModal(`<div style="text-align:center;line-height:1.6;margin-bottom:16px;white-space:pre-wrap">${esc(msg)}</div><div style="display:flex;gap:10px"><button class="pill" style="flex:1" id="ask-n">取消</button><button class="pill" style="flex:1;color:#f33" id="ask-y">确定</button></div>`);d.querySelector("#ask-n").onclick=()=>d.remove();d.querySelector("#ask-y").onclick=()=>{d.remove();cb()}}
function askText(title,ph,cb,def){const d=askModal(`<div style="text-align:center;font-weight:600;margin-bottom:12px">${esc(title)}</div><input id="ask-i" class="f" style="width:100%;box-sizing:border-box;margin-bottom:14px" placeholder="${esc(ph||"")}"><div style="display:flex;gap:10px"><button class="pill" style="flex:1" id="ask-n">取消</button><button class="pill" style="flex:1" id="ask-y">确定</button></div>`);const i=d.querySelector("#ask-i");i.value=def||"";const go_=()=>{const v=i.value.trim();d.remove();cb(v)};d.querySelector("#ask-n").onclick=()=>d.remove();d.querySelector("#ask-y").onclick=go_;i.onkeydown=e=>{if(e.key==="Enter")go_()};setTimeout(()=>i.focus(),50)}
function askGuard(msg,fn,args){if(window.__ok)return false;askOk(msg,()=>{window.__ok=1;try{fn.apply(null,args)}finally{window.__ok=0}});return true}
const appKey=()=>"qq";
const appOf=c=>"qq";
const lineChars=()=>(S.chars||[]).filter(c=>appOf(c)===appKey()&&c.line!==false);
function cardOfChar(id){return (S.cards||[]).find(c=>c.charId===id)}
function handleFor(c){const cd=cardOfChar(c.id),n=(V&&V.n)||"",p=n.startsWith("ig")?"igId":n.startsWith("x")?"xId":"";return String((cd&&p&&cd[p])||c.handle||"").replace(/^@/,"")||("user_"+c.id.slice(-4))}
function ensureChar(c,o={}){let char=c.charId&&S.chars.find(x=>x.id===c.charId);
 if(!char){char={id:"c"+Date.now()+Math.random().toString(36).slice(2,4),app:appKey(),pid:(c.name||"新朋友"),name:c.name||"新朋友",emoji:"🎴",bg:BG[hash(c.id)%BG.length],persona:[c.title,c.personality].filter(Boolean).join("；"),lang:"",rel:[],handle:"",msgs:[],line:false};S.chars.push(char);c.charId=char.id}
 if(!char.handle)char.handle=String(c.igId||c.xId||"").replace(/^@/,"");if(c.city)char.loc=c.city;if(c.phone)char.phone=c.phone;if(c.qq)char.qq=c.qq;if(o.line){char.line=true;char.app=appKey()}save();return char}
function acctMatch(q){const ql=String(q||"").toLowerCase().replace(/^@/,"");return ql?accts().filter(a=>!a.user&&a.k&&(String(a.name).toLowerCase().includes(ql)||String(a.h).toLowerCase().includes(ql))):[]}
function xAcctRows(q){const l=acctMatch(q);return l.length?`<div class="xsec">アカウント</div>`+l.map(a=>`<div class="xnotif" style="align-items:center" onclick="go('xp',{k:'${a.k}'})">${av(a,44)}<div class="xtc" style="flex:1"><b>${esc(a.name)}</b><div style="opacity:.6">@${esc(a.h)}</div></div><button class="pill" onclick="event.stopPropagation();toggleFollow('${a.k}')">${S.x.follow[a.k]?"フォロー中":"フォロー"}</button></div>`).join(""):""}
function igAcctRows(q){const l=acctMatch(q);return l.length?l.map(a=>`<div class="ignotif" style="align-items:center" onclick="igProfile('${a.k}')"><div>${av(a,44)}</div><div class="c" style="flex:1"><b>${esc(a.name)}</b><div style="opacity:.6">@${esc(a.h)}</div></div><button class="pill" onclick="event.stopPropagation();igFollow('${a.k}')">${igFollowed(a.k)?"フォロー中":"フォロー"}</button></div>`).join(""):""}
function addByPhone(){askText("添加好友","输入手机号 / QQ号",q=>addByPhone2(q))}
function charFromCard(card,ap){
 return {id:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,4),app:ap,cardId:card.id,pid:card.name||"新角色",name:card.name||"新角色",emoji:"🎴",bg:BG[hash(card.id||card.name||"x")%BG.length],persona:String(card.core||"").slice(0,400),lang:"",rel:[],handle:"",msgs:[],line:true}
}
function addByPhone2(q){
 const raw=String(q||"").trim(),n=raw.replace(/\D/g,"");
 if(raw.length<3)return toast("请输入手机号 / QQ号");
 const card=(S.cards||[]).find(cd=>{
  const ph=String(cd.phone||"").replace(/\D/g,""),qq=String(cd.qq||"").replace(/\D/g,"");
  return !!n&&(ph===n||qq===n)
 });
 if(!card)return toast("没有找到这个角色卡");
 const ap=appKey();
 const ex=(S.chars||[]).find(c=>c.cardId===card.id&&appOf(c)===ap&&c.line!==false);
 if(ex){toast("已经在好友列表里了");return go("list",{tab:"chat"})}
 const ch=charFromCard(card,ap);
 S.chars.push(ch);save();
 toast("已添加 "+ch.name);
 go("list",{tab:"chat"})
}
function cardAcctSync(q,p){q=String(q||"").trim().replace(/^@/,"").toLowerCase();if(!q)return;(S.cards||[]).forEach(c=>{const id=String(c[p+"Id"]||"").replace(/^@/,"");if(id&&(id.toLowerCase().includes(q)||String(c.name||"").toLowerCase().includes(q)))ensureChar(c)})}
function newFriend(){D={id:"c"+Date.now(),app:appKey(),pid:"新朋友",name:"新朋友",emoji:"✨",bg:BG[Math.floor(Math.random()*BG.length)],persona:"",lang:"",rel:[],handle:"",msgs:[]};go("edit",{isNew:true,back:"chars"})}
function editFriend(id){const c=(S.chars||[]).find(x=>x.id===id);if(!c)return;D=clone(c);go("edit",{id,back:"chars"})}
function vCards(){
 const _allCards=(S.cards||[]);const _cards=_allCards.filter(c=>c.state!=="shell");

 const list=_cards; const _shells=_allCards.filter(c=>c.state==="shell");
 return nav(I.back+" 设置","角色卡","新增","go('set')","newCard()")+`<div class="body set">
 <div class="pcard"><h3>角色卡</h3><p class="hint">全部角色卡默认生效。聊天会优先使用绑定了该人物的角色卡；没有绑定卡的人物使用人物资料生成的临时角色卡。</p></div>
 <div class="gh">角色卡列表</div><div class="grp">${list.map(c=>{const bind=c.charId&&S.chars.find(x=>x.id===c.charId);return `<div class="row" onclick="editCard('${c.id}')"><div style="display:flex;gap:12px;align-items:center;min-width:0">${av({name:c.name,emoji:"🎴",bg:BG[hash(c.id)%BG.length]},38)}<div class="t"><b>${esc(c.name)}</b><span>${esc(c.title||String(c.core||"").slice(0,24)||(bind?"绑定："+bind.name:"未绑定人物"))}</span></div></div><span class="chev">${I.chev}</span></div>`}).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有角色卡</span></div>'}<div class="row" onclick="newCard()"><b style="font-weight:400;color:var(--blue)">添加角色卡</b></div></div>
 <div class="gh">圈子生成的角色（${_shells.length}）</div><div class="grp"><div class="row" onclick="V.shShow=!V.shShow;render()"><div class="t"><b>${V.shShow?"收起":"展开"}</b><span>这些人还没有和你产生关系，可先改人设</span></div><span class="chev">${I.chev}</span></div>${V.shShow?_shells.map(c=>`<div class="row" onclick="editCard('${c.id}')"><div style="display:flex;gap:12px;align-items:center;min-width:0">${av({name:c.pubName||c.name,emoji:"🎮",bg:BG[hash(c.id)%BG.length]},38)}<div class="t"><b>${esc(c.pubName||c.name)}</b><span>${esc((c.team||"")+(c.role?" · "+c.role:""))}</span></div></div><span class="chev">${I.chev}</span></div>`).join(""):""}</div><div class="gf">圈子人物和角色卡是同一个实体：改了这里的人设，微博和 QQ 都会用。</div><div style="height:40px"></div></div>`;
}
function conList(){const l=cardsForUser().slice();return l.sort((a,b)=>String(a.name||"").localeCompare(String(b.name||""),"zh"))}
function conAv(c,sz){const char=c.charId&&(S.chars||[]).find(x=>x.id===c.charId);return char?av(char,sz):av({name:c.name,emoji:"🎴",bg:BG[hash(c.id)%BG.length]},sz)}
function vCon(){
 const list=conList();
 const flt=`oninput="document.querySelectorAll('.cfr').forEach(e=>e.style.display=e.dataset.n.toLowerCase().includes(this.value.toLowerCase())?'':'none')"`;
 const rows=list.map(c=>{const char=c.charId&&(S.chars||[]).find(x=>x.id===c.charId);const sub=c.title||(char?char.name:"")||String(c.personality||"").slice(0,24);
  return `<div class="row cfr" data-n="${esc((c.name||"")+" "+(c.title||"")+" "+(char?char.name:""))}" onclick="go('cond',{id:'${c.id}'})">${conAv(c,44)}<div class="t"><b>${esc(c.name||"未命名角色")}</b>${sub?`<span>${esc(sub)}</span>`:""}</div><span class="chev">${I.chev}</span></div>`}).join("");
 return nav("","通讯录","","")+`<div class="srch"><label>${I.search}<input placeholder="搜索" ${flt}></label></div><div class="body">${rows||'<p style="text-align:center;color:var(--tx2);padding:48px 24px;line-height:1.7">还没有角色卡<br><span style="font-size:13px">在「设置 → 通用 → 角色卡」添加后，会显示在这里</span></p><div style="text-align:center"><button class="pill" onclick="newCard()">添加角色卡</button></div>'}${rows?`<div style="text-align:center;color:var(--tx2);font-size:calc(13px * var(--fs,1));padding:18px 0 40px">${list.length} 位联系人</div>`:""}</div>`;
}
function vConD(){
 const c=(S.cards||[]).find(x=>x.id===V.id);if(!c)return nav(I.back+" 通讯录","联系人","","go('con')");
 const char=c.charId&&(S.chars||[]).find(x=>x.id===c.charId);
 const info=[];
 if(c.phone)info.push(["","📱 "+c.phone]);if(c.xId)info.push(["","X　@"+String(c.xId).replace(/^@/,"")]);if(c.igId)info.push(["","Instagram　@"+String(c.igId).replace(/^@/,"")]);
 if(char&&char.bio)info.push(["简介",char.bio]);
 const loc=char&&(char.city||char.loc);if(loc)info.push(["所在地",loc]);
 const F=[["appearance","外貌"],["personality","性格"],["motivation","核心动机"],["fear","核心恐惧"],["speechStyle","说话风格"],["catchphrases","口头禅"],["routine","日常作息"]];
 const sec=(t,v)=>`<div class="gh">${t}</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><span style="font-size:calc(15px * var(--fs,1));color:var(--tx);white-space:pre-wrap;line-height:1.55;word-break:break-word">${esc(v)}</span></div></div></div>`;
 return nav(I.back+" 通讯录","联系人","编辑","go('con')",`editCard('${c.id}')`)+`<div class="body set"><div class="big">${conAv(c,96)}<div style="font-size:calc(22px * var(--fs,1));font-weight:700">${esc(c.name||"未命名角色")}</div>${c.title?`<div style="color:var(--tx2);font-size:calc(14px * var(--fs,1))">${esc(c.title)}</div>`:""}${char?`<button class="pill" onclick="go('chat',{id:'${char.id}'})">发消息</button>`:'<div style="color:var(--tx2);font-size:calc(12px * var(--fs,1))">未绑定人物</div>'}</div>${info.length?`<div class="grp" style="margin-top:18px">${info.map(([k,v])=>`<div class="row" style="cursor:default"><div class="t"><span style="font-size:calc(15px * var(--fs,1));color:var(--tx);white-space:pre-wrap;word-break:break-word">${esc(v)}</span></div></div>`).join("")}</div>`:""}${F.filter(f=>String(c[f[0]]||"").trim()).map(f=>sec(f[1],c[f[0]])).join("")}<div style="height:40px"></div></div>`;
}
/* ===== 日记 ===== */
const MOODS=["😊","😌","🥰","😴","😢","😡","🤔"];let DE=null;
function vDiary(){const l=(S.diary=S.diary||[]).slice().sort((a,b)=>b.ts-a.ts);
 return nav("","日记","写日记","","diaryNew()")+`<div class="body set">${l.map(d=>`<div class="row" onclick="diaryOpen('${d.id}')"><div style="font-size:26px">${d.mood||"📝"}</div><div class="t"><b>${esc(d.title||new Date(d.ts).toLocaleDateString("zh-CN"))}</b><span>${esc(String(d.text||"").slice(0,40))}</span></div><span class="chev">${I.chev}</span></div>`).join("")||'<p style="text-align:center;color:var(--tx2);padding:48px 0">还没有日记，点右上角开始写</p>'}</div>`}
function diaryNew(){DE={id:"d"+Date.now(),ts:Date.now(),mood:"😊",title:"",text:""};go("diarye",{isNew:1})}
function diaryOpen(id){DE=clone(S.diary.find(x=>x.id===id));go("diarye")}
function diarySave(){if(!DE)return;if(!DE.text.trim()&&!DE.title.trim())return go("diary");const i=S.diary.findIndex(x=>x.id===DE.id);i>=0?S.diary[i]=DE:S.diary.push(DE);save();go("diary")}
function diaryDel(){if(askGuard("删除这篇日记？",diaryDel,arguments))return;if(confirm("删除这篇日记？")){S.diary=S.diary.filter(x=>x.id!==DE.id);save();go("diary")}}
function vDiaryE(){if(!DE)return go("diary");return nav("取消",new Date(DE.ts).toLocaleDateString("zh-CN"),"保存","go('diary')","diarySave()")+`<div class="body set"><div class="grp"><div class="row" style="cursor:default;gap:8px;flex-wrap:wrap">${MOODS.map(m=>`<span style="font-size:26px;padding:4px;border-radius:10px;${DE.mood===m?"background:var(--bg2)":""}" onclick="DE.mood='${m}';render()">${m}</span>`).join("")}</div><input class="f" placeholder="标题（可不填）" value="${esc(DE.title)}" oninput="DE.title=this.value"><textarea class="f" rows="14" placeholder="今天发生了什么…" oninput="DE.text=this.value">${esc(DE.text)}</textarea></div>${V.isNew?"":'<div class="grp"><div class="row danger" onclick="diaryDel()">删除这篇日记</div></div>'}</div>`}
/* ===== 音乐（本地导入，存在 IndexedDB）===== */
let MAU=null,MCUR=-1,MURL=null;
function mdb(){return new Promise((r,j)=>{const q=indexedDB.open("miniphone-music",1);q.onupgradeneeded=()=>q.result.createObjectStore("t");q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})}
async function mput(id,b){const d=await mdb();return new Promise(r=>{const t=d.transaction("t","readwrite");t.objectStore("t").put(b,id);t.oncomplete=r})}
async function mget(id){const d=await mdb();return new Promise(r=>{const q=d.transaction("t").objectStore("t").get(id);q.onsuccess=()=>r(q.result)})}
async function mdel(id){const d=await mdb();return new Promise(r=>{const t=d.transaction("t","readwrite");t.objectStore("t").delete(id);t.oncomplete=r})}
function vMusic(){const l=(S.music=S.music||{tracks:[]}).tracks,cur=l[MCUR];
 return nav("","音乐","导入","","$('#mf').click()")+`<input id="mf" type="file" accept="audio/*" multiple hidden onchange="musicAdd(this)"><div class="body set">${cur?`<div class="pcard" style="text-align:center"><div style="font-size:calc(17px * var(--fs,1));font-weight:600">${esc(cur.name)}</div><input id="mbar" type="range" min="0" max="100" value="0" style="width:100%;margin:12px 0" oninput="if(MAU&&MAU.duration)MAU.currentTime=MAU.duration*this.value/100"><div style="display:flex;justify-content:center;gap:28px;font-size:26px"><span onclick="musicStep(-1)">⏮</span><span id="mpp" onclick="musicToggle()">${MAU&&!MAU.paused?"⏸":"▶️"}</span><span onclick="musicStep(1)">⏭</span></div></div>`:""}<div class="gh">曲库 ${l.length} 首</div><div class="grp">${l.map((t,i)=>`<div class="row" onclick="musicPlay(${i})"><div class="t"><b style="${i===MCUR?"color:var(--blue)":""}">${esc(t.name)}</b></div><span style="color:var(--tx2)" onclick="event.stopPropagation();musicDel(${i})">删除</span></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">点右上角「导入」添加本地音乐</span></div>'}</div></div>`}
async function musicAdd(inp){const fs=[...inp.files];for(const f of fs){const id="m"+Date.now()+Math.random().toString(36).slice(2,5);await mput(id,f);S.music.tracks.push({id,name:f.name.replace(/\.[^.]+$/,"")})}save();render()}
async function musicPlay(i){const t=S.music.tracks[i];if(!t)return;const b=await mget(t.id);if(!b)return toast("文件丢失");if(!MAU){MAU=new Audio();MAU.addEventListener("ended",()=>musicStep(1));MAU.addEventListener("timeupdate",()=>{const e=$("#mbar");if(e&&MAU.duration)e.value=MAU.currentTime/MAU.duration*100});MAU.addEventListener("play",()=>{const p=$("#mpp");if(p)p.textContent="⏸"});MAU.addEventListener("pause",()=>{const p=$("#mpp");if(p)p.textContent="▶️"})}
 if(MURL)URL.revokeObjectURL(MURL);MURL=URL.createObjectURL(b);MAU.src=MURL;MCUR=i;MAU.play().catch(()=>{});render()}
function musicToggle(){if(!MAU)return;MAU.paused?MAU.play():MAU.pause()}
function musicStep(d){const n=S.music.tracks.length;if(n)musicPlay((MCUR+d+n)%n)}
async function musicDel(i){if(askGuard("删除这首歌？",musicDel,arguments))return;const t=S.music.tracks[i];if(!t||!confirm("删除「"+t.name+"」？"))return;await mdel(t.id);if(i===MCUR&&MAU){MAU.pause();MCUR=-1}else if(i<MCUR)MCUR--;S.music.tracks.splice(i,1);save();render()}
/* ===== 地图（OpenStreetMap 嵌入 + Open-Meteo 地名查询）===== */
function vMap(){const pl=(S.places=S.places||[]),cs=(S.chars||[]).filter(c=>c.city||c.loc),cur=V.pt;
 const fr=cur?`<iframe style="width:100%;height:260px;border:0;display:block" src="https://www.openstreetmap.org/export/embed.html?bbox=${cur.lng-.04},${cur.lat-.025},${cur.lng+.04},${cur.lat+.025}&layer=mapnik&marker=${cur.lat},${cur.lng}"></iframe><div style="padding:8px 16px;font-size:calc(14px * var(--fs,1));color:var(--tx2)">${esc(cur.name)}</div>`:'<div style="padding:40px 16px;text-align:center;color:var(--tx2)">点下面的地点查看地图</div>';
 const row=(n,sub,a)=>`<div class="row" onclick="${a}"><div class="t"><b>${esc(n)}</b><span>${esc(sub)}</span></div></div>`;
 return nav("","地图","添加","","mapAdd()")+`<div class="body set">${fr}<div class="gh">角色所在地</div><div class="grp">${cs.map(c=>row(c.name,c.city||c.loc,`mapGo('${esc(c.city||c.loc).replace(/'/g,"")}','${esc(c.name).replace(/'/g,"")}')`)).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">人物资料里填写所在地后会显示在这里</span></div>'}</div><div class="gh">我的地点</div><div class="grp">${pl.map((p,i)=>`<div class="row" onclick="go('map',{pt:S.places[${i}]})"><div class="t"><b>${esc(p.name)}</b></div><span style="color:var(--tx2)" onclick="event.stopPropagation();S.places.splice(${i},1);save();go('map')">删除</span></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">点右上角「添加」搜索并保存地点</span></div>'}</div></div>`}
async function mapFind(q){try{const r=await(await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=zh&name="+encodeURIComponent(q))).json(),x=r.results&&r.results[0];return x?{name:x.name+(x.country?" · "+x.country:""),lat:x.latitude,lng:x.longitude}:null}catch(e){return null}}
async function mapGo(q,label){toast("查找中…");const p=await mapFind(q);if(!p)return toast("没找到这个地点");p.name=(label?label+" · ":"")+p.name;go("map",{pt:p})}
function mapAdd(){askText("添加地点","城市、地标",q=>mapAdd2(q))}
async function mapAdd2(q){if(!q)return;const p=await mapFind(q);if(!p)return toast("没找到这个地点");S.places.push(p);save();go("map",{pt:p})}
/* ===== 聊天：消息内容 / 长按菜单 / 表情包 / 语音 / 文件 ===== */
let EMOJI_MODAL=null;
function emojiSheet(){
 const list=["😀","😄","😊","🥹","😅","😂","🙂","😉","😍","😘","😭","😡","🥺","😴","🤔","👍","🙏","👏","❤️","🔥","🎉","✨","🌙","☕","🍜","🐱"];
 const d=askModal('<div style="text-align:center;font-weight:600;margin-bottom:10px">表情</div><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;font-size:24px">'+list.map(e=>'<span style="cursor:pointer" onclick="emojiPick(this)">'+e+'</span>').join("")+'</div><div style="text-align:center;padding-top:12px"><button class="pill" onclick="emojiClose()">关闭</button></div>');
 EMOJI_MODAL=d;
}
function emojiPick(el){
 const i=document.getElementById("in");
 if(i){i.value=(i.value||"")+el.textContent;i.dispatchEvent(new Event("input"))}
 emojiClose();
}
function emojiClose(){try{if(EMOJI_MODAL)EMOJI_MODAL.remove()}catch(e){}EMOJI_MODAL=null}
function qqBar(inId,sendFn){
 const ic=n=>sv(n);
 return `<div id="qbar" class="qbar" style="display:none"></div><div id="spanel" class="spanel" style="display:none"></div>
 <div class="qqbar2"><div class="qqinput2"><input id="${inId}" placeholder="" enterkeyhint="send" onkeydown="if(event.key==='Enter')${sendFn}" oninput="window._qqSend&&window._qqSend(this)"></div>
 <div class="qqicons2"><button onclick="voiceIn()">${ic('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>')}</button><button onclick="$('#fimg').click()">${ic('<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 15l4.5-4.5 3.5 3.5 3-3 5 5"/><circle cx="8.5" cy="9" r="1.2"/>')}</button><button onclick="$('#fimg').click()">${ic('<rect x="3" y="6" width="18" height="13" rx="2.5"/><circle cx="12" cy="12.5" r="3.6"/><path d="M8.5 6l1.2-2h4.6L15.5 6"/>')}</button><button onclick="stickerPanel()">${ic('<path d="M4 6h16v9l-4 4H8l-4-4z"/><circle cx="9" cy="10.5" r="1"/><circle cx="15" cy="10.5" r="1"/>')}</button><button onclick="emojiSheet()">${ic('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 10h.01M15 10h.01"/>')}</button><button onclick="plusMenu()">${I.plus}</button></div></div>
 <input id="fimg" type="file" accept="image/*" hidden onchange="chatImg(this)"><input id="ffile" type="file" accept=".pdf,.doc,.docx" hidden onchange="chatFile(this)"><input id="fstk" type="file" accept="image/*" hidden onchange="stkAdd(this)">`;
}
function barHTML(inId,sendFn){if(SKIN()==="qq")return qqBar(inId,sendFn);return `<div id="qbar" class="qbar" style="display:none"></div><div id="spanel" class="spanel" style="display:none"></div><div class="bar lnbar"><span onclick="plusMenu()" style="color:var(--tx2);display:flex">${I.plus}</span><button onclick="stickerPanel()" style="color:var(--tx2);display:flex;padding:0 3px">${sv('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 10h.01M15 10h.01"/>')}</button><input id="${inId}" placeholder="${esc(phText())}" enterkeyhint="send" onkeydown="if(event.key==='Enter')${sendFn}"><button onclick="voiceIn()" style="color:var(--tx2);display:flex;padding:0 3px">${sv('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>')}</button><button onclick="${sendFn}" style="color:var(--blue);display:flex">${I.send}</button></div><input id="fimg" type="file" accept="image/*" hidden onchange="chatImg(this)"><input id="ffile" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden onchange="chatFile(this)"><input id="fstk" type="file" accept="image/*" hidden onchange="stkAdd(this)">`}
const tgt=()=>V.n==="gchat"?gOf():S.chars.find(x=>x.id===V.id);
function afterSend(c){save();if(V.n==="gchat"){gDraw();gAI()}else{drawMsgs();aiTurn(c)}}
const inEl=()=>document.getElementById("in")||document.getElementById("gin");
const fmtSize=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
function msgBody(x,user){if(x.sticker)return `<img class="chatimg" src="${esc(x.sticker)}" style="max-width:130px" onpointerdown="event.stopPropagation()">`;
 let h="";if(user&&x.img)h+=`<img class="chatimg" src="${esc(x.img)}">`;if(x.file)h+=`<div style="display:flex;align-items:center;gap:8px">📎<div><div style="font-weight:600;word-break:break-all">${esc(x.file.name)}</div><div style="font-size:.8em;opacity:.7">${fmtSize(x.file.size||0)}</div></div></div>`;
 return (x.q?`<div class="qt"><b>${esc(x.q.who)}</b> ${esc(x.q.t)}</div>`:"")+h+(x.t?esc(x.t):"")}
function sheetMenu(items){const d=askModal(items.map((x,i)=>`<button class="pill" style="display:block;width:100%;margin:6px 0;${x[2]||""}" data-k="${i}">${x[0]}</button>`).join("")+'<button class="pill" style="display:block;width:100%;margin:10px 0 0" id="sm-x">取消</button>');d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{d.remove();items[+b.dataset.k][1]()});d.querySelector("#sm-x").onclick=()=>d.remove()}
function plusMenu(){const it=[["发送图片",()=>$("#fimg").click()],["发送文件",()=>$("#ffile").click()]];if(V.n!=="gchat")it.push(["生成配图",genChatPicture]);sheetMenu(it)}
function chatImg(inp){const f=inp.files[0],c=tgt();if(!f||!c)return;const r=new FileReader();r.onload=async()=>{let src=r.result;try{src=await igShrink(src)}catch(e){}c.msgs.push({r:"user",t:"",img:src,ts:hm()});afterSend(c)};r.readAsDataURL(f);inp.value=""}
function chatFile(inp){const f=inp.files[0],c=tgt();if(!f||!c)return;if(f.size>20*1048576)return toast("文件不能超过 20MB");c.msgs.push({r:"user",t:"",file:{name:f.name,size:f.size},ts:hm()});afterSend(c);inp.value=""}
const EMO="😀😂🥹😍😘😎🤔😭😡🥳😴🙄👍👏🙏💪❤️💔🔥✨🎉🌸🍜🍰☕🌙⭐🐱🐶".match(/\p{Extended_Pictographic}\uFE0F?/gu)||[];
function stickerPanel(){const p=$("#spanel");if(!p)return;if(p.style.display!=="none"){p.style.display="none";return}p.style.display="block";const st=(S.stickers=S.stickers||[]);
 p.innerHTML=`<div class="sgrid">${EMO.map(e=>`<span onclick="inEl().value+='${e}'">${e}</span>`).join("")}</div><div style="margin-top:8px;font-size:12px;opacity:.6">我的表情包（点一下发送，长按删除）</div><div class="sstk">${st.map((u,i)=>`<img src="${esc(u)}" onclick="stkSend(${i})" oncontextmenu="return false" onpointerdown="stkHold(${i})" onpointerup="stkHoldEnd()">`).join("")}<div onclick="$('#fstk').click()" style="display:flex;align-items:center;justify-content:center;aspect-ratio:1;border-radius:8px;background:var(--bg2);font-size:26px;color:var(--tx2)">＋</div></div>`}
let STKT=null,STKF=false;function stkHold(i){STKF=false;STKT=setTimeout(()=>{STKF=true;askOk("删除这个表情包？",()=>{S.stickers.splice(i,1);save();$("#spanel").style.display="none";stickerPanel()})},600)}function stkHoldEnd(){clearTimeout(STKT)}
function stkAdd(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{let src=r.result;try{src=await igShrink(src)}catch(e){}(S.stickers=S.stickers||[]).push(src);save();$("#spanel").style.display="none";stickerPanel()};r.readAsDataURL(f);inp.value=""}
function stkSend(i){if(STKF)return;const c=tgt(),u=(S.stickers||[])[i];if(!c||!u)return;c.msgs.push({r:"user",t:"",sticker:u,ts:hm()});$("#spanel").style.display="none";afterSend(c)}
function voiceIn(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return toast("当前环境不支持语音识别，可以用键盘上的听写麦克风");const c=tgt(),r=new SR();r.lang=c&&c.lang==="ja"?"ja-JP":"zh-CN";r.interimResults=true;toast("请说话…");r.onresult=e=>{inEl().value=[...e.results].map(x=>x[0].transcript).join("")};r.onerror=()=>toast("语音识别失败");r.start()}
let QUOTE=null;
function quoteSet(i){const c=cOf0(),m=c&&c.msgs[i];if(!m)return;QUOTE={who:m.r==="user"?(S.user.name||"我"):dn(c),t:(m.t||(m.sticker?"[表情包]":m.img?"[图片]":m.file?"[文件] "+m.file.name:"")).slice(0,60)};quoteShow();const i2=document.getElementById("in");if(i2)i2.focus()}
function quoteShow(){const q=document.getElementById("qbar");if(!q)return;if(!QUOTE){q.style.display="none";return}q.style.display="flex";q.innerHTML=`<div style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><b>${esc(QUOTE.who)}</b>　${esc(QUOTE.t)}</div><span onclick="quoteClear()" style="padding:0 6px">✕</span>`}
function quoteClear(){QUOTE=null;quoteShow()}
const cOf0=()=>S.chars.find(x=>x.id===V.id);
let LP=null,LPF=false;
document.addEventListener("pointerdown",e=>{const m=e.target.closest&&e.target.closest("#msgs .m[data-i]");if(!m)return;LP={x:e.clientX,y:e.clientY,t:setTimeout(()=>{LPF=true;LP=null;msgMenu(+m.dataset.i)},450)}});
document.addEventListener("pointermove",e=>{if(LP&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>8){clearTimeout(LP.t);LP=null}});
const lpEnd=()=>{if(LP){clearTimeout(LP.t);LP=null}setTimeout(()=>{LPF=false},80)};
document.addEventListener("pointerup",lpEnd);document.addEventListener("pointercancel",lpEnd);
document.addEventListener("click",e=>{const m=e.target.closest&&e.target.closest("#msgs .m.char[data-i]");if(!m||LPF||e.target.closest("button"))return;tr(+m.dataset.i)});
function msgMenu(i){const c=S.chars.find(x=>x.id===V.id),m=c&&c.msgs[i];if(!m)return;const it=[];
 if(m.r==="user")it.push(["撤回",()=>{c.msgs[i]={sys:true,t:"你已收回讯息",ts:m.ts};save();drawMsgs(false,1)}]);
 if(m.t)it.push(["编辑",()=>askText("编辑讯息","",v=>{if(!v)return;m.t=v;delete m.zh;delete m.show;save();drawMsgs(false,1)},m.t)]);
 if(m.r==="char")it.push(["重新生成",()=>{if(i!==c.msgs.length-1)return toast("只能重新生成最新一条回复");if(busy)return;c.msgs.pop();save();aiTurn(c)}]);
 if(m.t&&!m.sticker){
  it.push(["翻译",()=>{if(!textReady())return toast("请先配置文本 API");tr(i)}]);
  it.push(["复制",()=>{const s=String(m.zh&&m.show?m.zh:m.t||"");const done=()=>toast("已复制");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(done).catch(()=>{try{const ta=document.createElement("textarea");ta.value=s;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();done()}catch(e){toast("复制失败")}});else{try{const ta=document.createElement("textarea");ta.value=s;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();done()}catch(e){toast("复制失败")}}}]);
 }
 it.push(["引用",()=>quoteSet(i)]);
 it.push(["小组件显示这个聊天",()=>{S.lw={cid:c.id};save();toast("小组件将显示这个聊天的最后两句")}]);
 it.push(["收藏",()=>{(S.favs=S.favs||[]).unshift({id:"f"+Date.now(),who:m.r==="user"?(S.user.name||"我"):c.name,t:m.t||"",img:m.img||m.sticker||"",file:m.file?m.file.name:"",ts:Date.now()});save();toast("已收藏")}]);
 sheetMenu(it)}
function vFavs(){const l=S.favs=S.favs||[];return nav(I.back+" 主页","收藏","","go('list',{tab:'friends'})")+`<div class="body">${l.map(f=>`<div class="lnrow" style="align-items:flex-start"><div class="t"><b>${esc(f.who)}</b><span style="white-space:pre-wrap;color:var(--tx)">${esc(f.t||(f.file?"📎 "+f.file:""))}</span>${f.img?`<img src="${esc(f.img)}" style="max-width:160px;border-radius:8px;margin-top:4px">`:""}</div><span style="color:#f33" onclick="S.favs=S.favs.filter(x=>x.id==='${f.id}'?false:true);save();render()">删除</span></div>`).join("")||'<p style="text-align:center;color:var(--tx2);padding:48px 0">长按聊天消息，选择「收藏」</p>'}</div>`}
/* ===== 群组 ===== */
let DG=null;
function groupRows(){return (S.groups=S.groups||[]).filter(g=>((g.app)||"line")===appKey()).map(g=>{const l=g.msgs[g.msgs.length-1];return `<div class="lnrow fr" data-n="${esc(g.name)}" onclick="go('gchat',{id:'${g.id}'})">${av({name:g.name,img:g.img,bg:"#333333"},44)}<div class="t"><b>${esc(g.name)}<span class="gbadge">${(g.members||[]).length+1}</span></b><span>${l?esc(l.t):"群组已创建"}</span></div><div class="lrowmeta"><span class="tm">${l&&l.ts||""}</span>${g.mute?'<i class="mt">🔕</i>':""}</div></div>`}).join("")}
function vGNew(){if(!DG)DG={name:"",members:[]};const L=lineChars();return nav("取消","新建群组","创建","go('list')","gCreate()")+`<div class="body set"><div class="grp"><input class="f" placeholder="群组名称" value="${esc(DG.name)}" oninput="DG.name=this.value"></div><div class="gh">选择成员（至少 1 位好友）</div><div class="grp">${L.map(c=>`<div class="row" onclick="gTog('${c.id}')">${av(c,38)}<div class="t"><b>${esc(c.name)}</b></div><span style="color:var(--blue);font-size:20px">${DG.members.includes(c.id)?"✓":""}</span></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">先用手机号添加好友</span></div>'}</div></div>`}
function gTog(id){const i=DG.members.indexOf(id);i>=0?DG.members.splice(i,1):DG.members.push(id);render()}
function gCreate(){if(!DG||!DG.members.length)return toast("请至少选择 1 位好友");const g={id:"g"+Date.now(),app:appKey(),name:DG.name.trim()||"群组",members:DG.members.slice(),msgs:[]};(S.groups=S.groups||[]).push(g);DG=null;save();go("gchat",{id:g.id})}
function gOf(){return (S.groups||[]).find(x=>x.id===V.id)}
function vGChat(){const g=gOf();if(!g)return nav(I.back+" 聊天","群组","","go('list')");setTimeout(gDraw,0);
 return `<div class="lnh chathdr"><button class="lnb" onclick="go('list')">${I.back}</button><h1>${esc(g.name)} (${g.members.length+1})</h1><span style="display:flex"><button class="lnb" onclick="go('gset',{id:'${g.id}'})">${sv('<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>')}</button></span></div><div id="msgs" class="bubble-ios"></div>${barHTML("gin","gSend()")}</div>`}
function vGSet(){const g=gOf();if(!g)return nav(I.back+" 聊天","群组设置","","go('list')");const inG=g.members.map(id=>S.chars.find(x=>x.id===id)).filter(Boolean),out=lineChars().filter(c=>!g.members.includes(c.id));
 return nav(I.back+" 群聊","群组设置","","go('gchat',{id:'"+g.id+"'})")+`<div class="body set"><div class="gh">群头像</div><div class="grp"><div class="row" style="cursor:default">${av({name:g.name,img:g.img,bg:"#333333"},44)}<div class="t"></div><span style="color:var(--blue);margin-right:12px" onclick="$('#gimgf').click()">更换</span>${g.img?`<span style="color:#f33" onclick="gImgClear()">清除</span>`:""}</div></div><input id="gimgf" type="file" accept="image/*" hidden onchange="gImg(this)"><div class="gh">群名称</div><div class="grp"><input class="f" value="${esc(g.name)}" placeholder="群组名称" oninput="gOf().name=this.value" onblur="save()"></div><div class="gh">成员 ${inG.length+1}</div><div class="grp"><div class="row" style="cursor:default">${av(S.user,38)}<div class="t"><b>${esc(S.user.name)}</b><span>我</span></div></div>${inG.map(c=>`<div class="row" style="cursor:default">${av(c,38)}<div class="t"><b>${esc(c.name)}</b></div><span style="color:#f33" onclick="gKick('${c.id}')">踢出</span></div>`).join("")}</div><div class="gh">拉人</div><div class="grp">${out.map(c=>`<div class="row" style="cursor:default">${av(c,38)}<div class="t"><b>${esc(c.name)}</b></div><span style="color:var(--blue)" onclick="gAdd('${c.id}')">拉入</span></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">没有可以拉入的好友</span></div>'}</div><div class="grp" style="margin-top:20px"><div class="row danger" onclick="gDel()">删除群组</div></div></div>`}
async function gImg(inp){const g=gOf(),f=inp.files[0];if(!g||!f)return;g.img=await ltShrink(f,240);save();inp.value="";render()}
function gImgClear(){const g=gOf();if(g){delete g.img;save();render()}}
function gKick(id){const g=gOf();if(!g)return;if(g.members.length<=1)return toast("群里至少保留 1 位好友");const c=S.chars.find(x=>x.id===id);askOk("把「"+(c?c.name:"TA")+"」移出群组？",()=>{g.members=g.members.filter(x=>x!==id);g.msgs.push({sys:true,t:(c?c.name:"成员")+" 被移出群组"});save();render()})}
function gAdd(id){const g=gOf(),c=S.chars.find(x=>x.id===id);if(!g||!c||g.members.includes(id))return;g.members.push(id);g.msgs.push({sys:true,t:c.name+" 加入了群组"});save();render()}
function gDel(){const g=gOf();if(!g)return;askOk("删除这个群组？",()=>{S.groups=S.groups.filter(x=>x!==g);save();go("list")})}
function gDraw(typing){const g=gOf(),m=$("#msgs");if(!g||!m)return;const _ty=g.typing?`<div class="mr"><div class="hint" style="padding:2px 0">${esc(g.typing)} 正在输入…</div></div>`:"";m.innerHTML=g.msgs.map(x=>{if(x.sys)return `<div class="hint">${esc(x.t)}</div>`;if(x.r==="user")return `<div class="mr user"><div class="ts">已读<br>${x.ts||""}</div><div class="m user${x.sticker?" stk":""}">${msgBody(x,1)}</div>${(SKIN()!=="line"||ltv("chat.userav",false))?av(S.user,44):""}</div>`;const c=S.chars.find(y=>y.id===x.r)||{name:"?"};const nmE=`<div style="font-size:10px;opacity:.85;max-width:52px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.name)}</div>`,ab=ltvC("","chat.idpos","above")!=="below";return `<div class="mr"><div style="display:flex;flex-direction:column;align-items:center;gap:2px;width:52px;flex:none">${ab?nmE:""}${av(c,44)}${ab?"":nmE}</div><div class="m char">${msgBody(x,0)}</div><div class="ts">${x.ts||""}</div></div>`}).join("")+_ty+(typing?'<div class="mr"><div class="m char typ"><i></i><i></i><i></i></div></div>':"");m.scrollTop=m.scrollHeight}
let GBUSY=false;
function gSend(){const g=gOf(),i=$("#gin"),t=i&&i.value.trim();if(!g||!t||GBUSY)return;g.msgs.push({r:"user",t,ts:hm()});logEv("group","chat",t,g.members.slice());i.value="";save();gDraw(true);gAI()}
async function gAI(){
 const g=gOf();if(!g||GBUSY)return;gDraw(true);
 if(!textReady()){gDraw();return toast("请先配置文本 API")}
 GBUSY=true;
 const ms=g.members.map(id=>S.chars.find(x=>x.id===id)).filter(Boolean),nm=id=>id==="user"?(S.user.name||"我"):((S.chars.find(x=>x.id===id)||{}).name||"?");
 const uname=S.user.name||"我";
 try{
  const lastU=g.msgs.filter(x=>x.r==="user").slice(-1)[0];
  const ment=ms.filter(c=>lastU&&String(lastU.t||"").includes("@"+c.name));
  const rest=ms.filter(c=>ment.indexOf(c)<0).sort(()=>Math.random()-0.5).slice(0,2);
  const pick=ment.concat(rest).slice(0,3);
  for(const c of pick){
   g.typing=c.name;gDraw();
   await new Promise(r=>setTimeout(r,400+Math.random()*900));
   const tr=g.msgs.filter(x=>!x.sys).slice(-16).map(x=>nm(x.r)+"："+histTxt(x)).join("\n");
   const sys=sysOf(c)+"\n\n你现在在群聊《"+g.name+"》里，成员："+ms.map(x=>x.name).join("、")+"，用户是「"+uname+"」。\n最近的群聊记录：\n"+tr+"\n\n只输出你要发的那一条消息：1-2 句，不要名字前缀，不要旁白，符合你的人设和关系。";
   let out="";
   try{out=String(await callAI(sys,[{role:"user",content:"接着说。"}],undefined,120,memKey(c))||"").trim()}catch(e){out=""}
   g.typing=null;
   if(out){g.msgs.push({r:c.id,t:out,ts:hm()});logEv("group","chat",out,[c.id]);save();if(V.n==="gchat"&&V.id===g.id)gDraw()}
   await new Promise(r=>setTimeout(r,200+Math.random()*300));
  }
 }catch(e){toast("群聊回复失败")}
 g.typing=null;GBUSY=false;save();if(V.n==="gchat"&&V.id===g.id)gDraw()
}
/* ===== 通话 ===== */
let CALL=null;
function callRows(L){const log=(S.calls=S.calls||[]).slice(0,30);return `<div class="lnsec">打给好友</div>`+(L.map(c=>`<div class="lnrow fr" data-n="${esc(c.name)}">${av(c,44)}<div class="t"><b>${esc(c.name)}</b></div><button class="lnb" style="color:var(--blue)" onclick="callStart('${c.id}')">${sv('<path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z"/>')}</button></div>`).join("")||'<div class="lnrow"><span style="color:var(--tx2)">先用手机号添加好友</span></div>')+(log.length?`<div class="lnsec">最近通话</div>`+log.map(l=>{const c=S.chars.find(x=>x.id===l.cid);return c?`<div class="lnrow" onclick="callStart('${c.id}')">${av(c,44)}<div class="t"><b>${esc(c.name)}</b><span>${esc(l.ts)} · ${l.dur}</span></div></div>`:""}).join(""):"")}
function callStart(id){const c=S.chars.find(x=>x.id===id);if(!c)return;CALL={cid:id,t0:Date.now(),hist:[],busy:false};go("call",{id});clearInterval(CALL.tm);CALL.tm=setInterval(()=>{const e=$("#cst");if(!e||!CALL){clearInterval(CALL&&CALL.tm);return}e.textContent=callDur()},1000);setTimeout(()=>callSay("",true),500)}
const callDur=()=>{const s=Math.floor((Date.now()-CALL.t0)/1000);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
function vCall(){const c=CALL&&S.chars.find(x=>x.id===CALL.cid);if(!c)return nav(I.back+" 通话","通话","","go('list')");
 return `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 70px) 24px 30px;background:linear-gradient(180deg,#1c2b3a,#0d1520);color:#fff"><div style="margin-bottom:18px">${av(c,130)}</div><div style="font-size:26px;font-weight:700">${esc(c.name)}</div><div id="cst" style="margin:8px 0 22px;opacity:.7">${callDur()}</div><div id="csub" style="flex:1;width:100%;text-align:center;line-height:1.7;font-size:17px;overflow:auto">接通中…</div><div style="display:flex;gap:8px;width:100%;margin-bottom:22px"><input id="cin" class="f" style="flex:1;border-radius:20px;background:#ffffff20;color:#fff" placeholder="输入想说的话" onkeydown="if(event.key==='Enter')callType()"><button class="pill" onclick="callMic()">🎤</button><button class="pill" onclick="callType()">发送</button></div><button onclick="callHang()" style="width:68px;height:68px;border-radius:50%;background:#ff3b30;border:0;display:flex;align-items:center;justify-content:center;color:#fff">${sv('<path d="M3 15c5-4 13-4 18 0l-2 3-3.5-1.5V14c-2-.7-5-.7-7 0v2.5L5 18z"/>')}</button></div>`}
function callType(){const i=$("#cin"),t=i&&i.value.trim();if(!t)return;i.value="";callSay(t)}
function callMic(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return toast("当前环境不支持语音识别，请用文字输入");const c=S.chars.find(x=>x.id===CALL.cid),r=new SR();r.lang=c&&c.lang==="ja"?"ja-JP":"zh-CN";r.onresult=e=>{const t=[...e.results].map(x=>x[0].transcript).join("");if(t)callSay(t)};r.onerror=()=>toast("语音识别失败");r.start();toast("请说话…")}
async function callSay(t,first){if(!CALL||CALL.busy)return;const c=S.chars.find(x=>x.id===CALL.cid);if(!c)return;if(!textReady())return toast("请先配置文本 API");CALL.busy=true;const sub=$("#csub");if(t){CALL.hist.push({role:"user",content:t});if(sub)sub.textContent="…"}
 try{const h=CALL.hist.length?CALL.hist.slice():[{role:"user",content:"（电话接通了，请你先开口打招呼）"}],out=await callAI(sysOf(c)+"\n现在是电话通话：用口语、简短自然地回复，1-2 句，不要动作描写、括号和表情符号。",h,undefined,undefined,memKey(c));
  if(out){CALL.hist.push({role:"assistant",content:out});const e=$("#csub");if(e)e.textContent=out;callSpeak(out,c)}}catch(e){toast("通话回复失败")}CALL&&(CALL.busy=false)}
function callSpeak(t,c){try{if(ttsReady()){ttsSpeak(t).catch(()=>{});return}if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=c.lang==="ja"?"ja-JP":"zh-CN";speechSynthesis.speak(u)}}catch(e){}}
function callHang(){if(!CALL)return go("list",{tab:"calls"});clearInterval(CALL.tm);try{speechSynthesis&&speechSynthesis.cancel()}catch(e){}const dur=callDur(),c=S.chars.find(x=>x.id===CALL.cid);(S.calls=S.calls||[]).unshift({cid:CALL.cid,ts:hm(),dur});if(c){c.msgs.push({sys:true,t:"通话时间 "+dur});}CALL=null;save();go("list",{tab:"calls"})}
/* ===== 聊天美化 ===== */
const LNV=["cset","list","chat","gchat","gnew","gset","favs","call","lset","lbeau","lapi"],LTK={friends:"home",chat:"chat",calls:"call"};
const ICS={me:sv('<path d="M12 12.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zM4.8 20c.5-3.3 3.6-5.4 7.2-5.4s6.7 2.1 7.2 5.4"/>'),home:sv('<path d="M3.5 11 12 4l8.5 7M5.5 10v9.5h13V10"/>'),chat:sv('<path d="M4 5.5h16v10H11l-4.5 3.5V15.5H4z"/>'),call:sv('<path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z"/>')};
let LTCTX="";const SCOPED=/^(bubble|chat|avatar)\./;
const ltvC=(cid,p,d)=>{const m=cid&&S.lt&&S.lt.byChar&&S.lt.byChar[cid];if(m&&p in m)return m[p];let o=S.lt;for(const k of p.split(".")){if(o==null)return d;o=o[k]}return o==null?d:o};
const ltv=(p,d)=>ltvC(LTCTX,p,d);
function ltSet(p,v,nr){S.lt=S.lt||{};if(V.n==="lbeau"&&V.lchar&&SCOPED.test(p)){const m=(S.lt.byChar=S.lt.byChar||{});m[V.lchar]=m[V.lchar]||{};if(v===""||v==null)delete m[V.lchar][p];else m[V.lchar][p]=v}else{let o=S.lt;const k=p.split(".");k.slice(0,-1).forEach(x=>{o=o[x]=o[x]||{}});o[k[k.length-1]]=v}save();ltApply();if(!nr)render()}
function ltScreenStyle(k){const c=ltv("page."+k+".color",""),i=ltv("page."+k+".img",""),op=ltv("page."+k+".op",100);return `--ltgap:${ltv("page."+k+".gap",0)}px;`+(c?`--ltc:${c};`:"")+(i?`--ltimg:url('${i}');`:"")+`--ltop:${op/100}`}
const QQIC={
 chat:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6.6A2.6 2.6 0 0 1 6.6 4h10.8A2.6 2.6 0 0 1 20 6.6v6.8A2.6 2.6 0 0 1 17.4 16h-6.8l-4 3.2V16h-.0A2.6 2.6 0 0 1 4 13.4z"/></svg>',
 home:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8.2" r="3.4"/><path d="M4.6 20c.6-3.6 3.6-5.6 7.4-5.6s6.8 2 7.4 5.6"/></svg>',
 me:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="9.8" r="2.6"/><path d="M6.9 18.2c1-2.4 2.9-3.6 5.1-3.6s4.1 1.2 5.1 3.6"/></svg>', feed:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.4"/><path d="M12 3.6c3 2.6 4.4 5.4 4.4 8.4S15 17.8 12 20.4C9 17.8 7.6 15 7.6 12S9 6.2 12 3.6z"/><path d="M3.6 12h16.8"/></svg>',
};
function ltTabs(active,live){
 const s=SKIN(),tabOf={home:"friends",chat:"chat",call:"calls",me:"me"};
 const plan={line:["home","chat","call"],qq:["chat","home","feed"]}[s]||["home","chat","call"];
 return `<div class="lntabs">${plan.map(k=>{
  const ic=ltvC("","page."+k+".icon","");
  const on=(k==="me")?active==="me":(k==="feed")?active==="feed":tabOf[k]===active;
  const act=k==="me"?"go('lineme')":k==="feed"?"go('feed')":`go('list',{tab:'${tabOf[k]}'})`;
  const glyph=s==="qq"?QQIC[k]:(k==="me"?ICS.me:ICS[k]);
  return `<div class="${on?"on":""}" ${live?`onclick="${act}"`:""}>${ic?`<img src="${ic}" style="width:24px;height:24px;object-fit:contain">`:glyph}<span>${skinLab(k)}</span></div>`
 }).join("")}</div>`}
function ltApply(){const r=document.documentElement,st=r.style,sI=(k,c,v)=>{if(v){st.setProperty(k,`url('${v}')`);r.classList.add(c)}else{st.removeProperty(k);r.classList.remove(c)}};
 {const U=(typeof activeUser==="function"&&activeUser())||{},b=(Number.isFinite(+U.fs)&&+U.fs>=.8&&+U.fs<=1.4)?+U.fs:1;st.setProperty("--fs",b*(ltv("fsm",100)/100))}st.setProperty("--ltbr",ltv("bubble.r",18)+"px");st.setProperty("--ltlh",ltv("bubble.lh",1.45));st.setProperty("--ltmw",ltv("bubble.mw",72)+"%");
 r.classList.toggle("lt-phc",!!ltv("chat.phon",false));r.classList.toggle("lt-glass",!!ltv("bubble.glass",false));r.classList.toggle("lt-tail",!!ltv("bubble.tail",false));["top","mid","bot"].forEach(x=>r.classList.toggle("lt-al-"+x,ltv("bubble.al","top")===x));
 sI("--ltme","lt-meimg",ltv("bubble.user",""));sI("--ltth","lt-thimg",ltv("bubble.char",""));sI("--ltwall","lt-wall",ltv("chat.wall",""));sI("--lthdr","lt-hdr",ltv("chat.hdr",""));sI("--ltinp","lt-inp",ltv("chat.inp",""));
 st.setProperty("--ltav",ltv("avatar.shape","round")==="square"?"22%":"50%");
 document.querySelectorAll(".ltscreen[data-k]").forEach(e=>e.setAttribute("style",ltScreenStyle(e.dataset.k)))}
if(!window._av0)window._av0=av;
av=function(c,sz){const h=window._av0(c,sz);if(!document.documentElement.classList.contains("inline"))return h;const cid=c&&c.id,ctx=V.n==="chat"||V.n==="gchat"||V.n==="lbeau",fr=ctx?ltvC(cid,"avatar.frame",""):"",sq=ltvC(cid,"avatar.shape","round")==="square";
 const fs=ltvC(cid,"avatar.fs",120),fx=ltvC(cid,"avatar.fx",0),fy=ltvC(cid,"avatar.fy",0);
 return `<span class="avw" style="width:${sz}px;height:${sz}px;--ltav:${sq?"22%":"50%"}">${h}${fr?`<i style="background-image:url('${fr}');width:${fs}%;height:${fs}%;left:50%;top:50%;transform:translate(calc(-50% + ${fx}%),calc(-50% + ${fy}%))"></i>`:""}</span>`};
function ltShrink(f,max,png){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL(png?"image/png":"image/jpeg",.82))};im.src=r.result};r.readAsDataURL(f)})}
let LTP=null;
function ltPick(p,max,png){LTP={p,max,png};$("#ltf").click()}
async function ltFile(inp){const f=inp.files[0];if(!f||!LTP)return;const u=await ltShrink(f,LTP.max,LTP.png);ltSet(LTP.p,u);inp.value=""}
/* 字体（存在 IndexedDB，避免撑爆本地存储）*/
async function ltFontLoad(){try{const b=await mget("font"),fu=S.lt&&S.lt.fontUrl;let st=document.getElementById("ltfontface");if(!b&&!fu){if(st)st.remove();document.documentElement.classList.remove("lt-font");return}
 const u=b?URL.createObjectURL(b):fu;if(!st){st=document.createElement("style");st.id="ltfontface";document.head.appendChild(st)}st.textContent=`@font-face{font-family:"LTFont";src:url("${u}")}`;document.documentElement.classList.add("lt-font")}catch(e){}}
async function ltFontUp(inp){const f=inp.files[0];if(!f)return;await mput("font",f);S.lt=S.lt||{};S.lt.fontName=f.name;delete S.lt.fontUrl;save();await ltFontLoad();inp.value="";render();toast("字体已应用")}
async function ltFontClear(){await mdel("font");if(S.lt){delete S.lt.fontName;delete S.lt.fontUrl}save();await ltFontLoad();render()}
setTimeout(ltFontLoad,0);
/* 全局预设 */
function ltPresetSave(){askText("预设名称","例如：粉色液态玻璃",n=>{if(!n)return;(S.ltp=S.ltp||[]).push({id:"p"+Date.now(),name:n,data:JSON.parse(JSON.stringify(S.lt||{}))});save();render();toast("已保存预设")})}
function ltPresetUse(id){const p=(S.ltp||[]).find(x=>x.id===id);if(!p)return;const fn=S.lt&&S.lt.fontName;S.lt=JSON.parse(JSON.stringify(p.data));if(fn)S.lt.fontName=fn;S.ltCur=id;save();ltApply();render();toast("已切换到「"+p.name+"」")}
function ltPresetDel(id){askOk("删除这个预设？",()=>{S.ltp=(S.ltp||[]).filter(x=>x.id!==id);save();render()})}
const rowL=(l,c)=>`<div class="row" style="cursor:default"><div class="t"><b>${l}</b></div>${c}</div>`;
const ltImg=(l,p,max,png)=>{const v=ltv(p,"");return rowL(l,`${v?`<img src="${v}" style="width:34px;height:34px;object-fit:cover;border-radius:6px;margin-right:8px;background:var(--bg2)">`:""}<span style="color:var(--blue);margin-right:12px" onclick="ltPick('${p}',${max},${png?1:0})">上传</span>${v?`<span style="color:#f33" onclick="ltSet('${p}','')">清除</span>`:""}`)};
const ltSl=(l,p,mn,mx,st,d,u)=>rowL(l,`<input type="range" min="${mn}" max="${mx}" step="${st}" value="${ltv(p,d)}" style="width:46%" oninput="ltSet('${p}',+this.value,1);this.nextElementSibling.textContent=this.value+'${u||""}'" onchange="render()"><span style="width:52px;text-align:right;color:var(--tx2)">${ltv(p,d)}${u||""}</span>`);
const phText=()=>ltv("chat.phon",false)?(ltv("chat.ph","")||"输入讯息"):"输入讯息";
function ltBump(p,dl,mn,mx,d){ltSet(p,Math.max(mn,Math.min(mx,+((+ltv(p,d))+dl).toFixed(2))))}
const ltStpDummy=0;
const ltStp=(l,p,st,mn,mx,d,u)=>rowL(l,`<span style="display:flex;align-items:center;gap:10px"><span class="pill" style="padding:2px 16px;font-size:20px" onclick="ltBump('${p}',${-st},${mn},${mx},${d})">−</span><span style="min-width:56px;text-align:center">${ltv(p,d)}${u||""}</span><span class="pill" style="padding:2px 16px;font-size:20px" onclick="ltBump('${p}',${st},${mn},${mx},${d})">＋</span></span>`);
const ltTg=(l,p)=>rowL(l,`<span onclick="ltSet('${p}',${!ltv(p,false)})" style="padding:3px 14px;border-radius:14px;color:#fff;background:${ltv(p,false)?"var(--blue)":"#aaa"}">${ltv(p,false)?"开":"关"}</span>`);
const ltChip=(a,on,act)=>`<span onclick="${act}" style="flex:none;padding:6px 14px;border-radius:16px;font-size:calc(14px * var(--fs,1));background:${on?"var(--blue)":"var(--bg2)"};color:${on?"#fff":"var(--tx)"}">${a}</span>`;
const ltOpt=(l,p,opts,d)=>rowL(l,`<span style="display:flex;gap:6px">${opts.map(o=>ltChip(o[1],ltv(p,d)===o[0],`ltSet('${p}','${o[0]}')`)).join("")}</span>`);
function ltPv(kind){const pg=V.lpg||"home",tabOf={home:"friends",chat:"chat",call:"calls"},nm={home:"主页",chat:"聊天",call:"通话"},pc=S.chars.find(x=>x.id===V.lchar)||S.chars[0]||S.user;
 const bub=`<div class="ltpvmsgs"><div class="mr">${av(pc,36)}<div class="m char">你好呀，今天怎么样？这是一条比较长的消息，用来看气泡宽度</div></div><div class="mr user"><div class="ts">已读<br>12:00</div><div class="m user">很好，一起去散步吧</div></div></div>`;
 if(kind==="page")return `<div class="ltpv"><div class="ltscreen" data-k="${pg}" style="${ltScreenStyle(pg)}"><div class="lnh left"><h1>${nm[pg]}</h1></div><div class="lnsrch"><label>${I.search}<input placeholder="搜索" disabled></label></div><div class="body"><div class="lnrow">${av(S.user,44)}<div class="t"><b>${esc(S.user.name)}</b><span>状态消息</span></div></div><div class="lnrow">${av(S.chars[0]||S.user,44)}<div class="t"><b>${esc((S.chars[0]||{name:"好友"}).name)}</b><span>最近的消息…</span></div></div></div>${ltTabs(tabOf[pg],0)}</div></div>`;
 if(kind==="chat"||kind==="bubble")return `<div class="ltpv" style="${kind==="bubble"?"height:190px":""}">${kind==="chat"?`<div class="lnh chathdr"><button class="lnb">${I.back}</button><h1>${esc(pc.name)}</h1><button class="lnb"></button></div>`:""}${bub}${kind==="chat"?`<div class="bar lnbar"><span style="color:var(--tx2);display:flex">${I.plus}</span><input placeholder="${esc(phText())}" disabled></div>`:""}</div>`;
 return `<div class="ltpv" style="height:130px;align-items:center;justify-content:center;background:var(--bg2)">${av(pc,72)}</div>`}
function vLineMe(){
 if(SKIN()==="line"){
  return nav(I.back+" 好友","我的头像","","go('list',{tab:'friends'})")+`<div class="body set"><div class="big">${av(S.user,120)}<div style="font-size:calc(20px * var(--fs,1));font-weight:600">${esc(S.user.name)}</div><button class="pill" onclick="$('#file').click()">更换头像</button><input id="file" type="file" accept="image/*" hidden onchange="upUser(this)">${S.user.img?`<button class="pill danger" onclick="S.user.img=null;save();render()">移除头像图片</button>`:""}</div><div class="gf" style="text-align:center">名字、人物和其他选项请在「设置」中修改。</div></div>`
 }
 const wx=false;
 const idn=wx?(S.user.wxId||("wxid_"+hash(S.user.name||"me").toString(36).slice(0,8))):(S.user.qqId||("qq"+hash(S.user.name||"me").toString(36).slice(0,8)));
 return nav(I.back+" "+(wx?"微信":"消息"),wx?"我":"我的","","go('list',{tab:'chat'})")+`<div class="body set" style="background:${wx?"#ededed":"#f2f3f5"}"><div class="pcard" style="display:flex;gap:14px;align-items:center;margin-top:14px"><div onclick="$('#file').click()">${av(S.user,64)}</div><div style="flex:1;min-width:0"><div style="font-size:calc(18px * var(--fs,1));font-weight:600">${esc(S.user.name||"我")}</div><div style="font-size:calc(13px * var(--fs,1));color:#9a9a9a;margin-top:4px">QQ号：${esc(idn)}</div></div><span class="chev">${I.chev}</span></div><input id="file" type="file" accept="image/*" hidden onchange="upUser(this)">
 <div class="grp"><div class="row" onclick="go('favs')"><div class="t"><b>收藏</b><span>表情包、图片与文件</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="qqDrawer()"><div class="t"><b>朋友圈</b><span>好友动态</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('store')"><div class="t"><b>存储</b><span>占用与清理</span></div><span class="chev">${I.chev}</span></div></div><div class="grp"><div class="row" onclick="go('lset')"><div class="t"><b>设置</b></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('lbeau')"><div class="t"><b>聊天外观</b><span>气泡、页面、头像框</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('profile')"><div class="t"><b>个人资料</b><span>名字、头像、账户</span></div><span class="chev">${I.chev}</span></div></div>
 <div class="grp"><div class="row" onclick="go('store')"><div class="t"><b>存储</b><span>占用与清理</span></div><span class="chev">${I.chev}</span></div></div><div style="height:40px"></div></div>`
}
function vLSet(){return nav(I.back+" "+appLabel("list"),"设置","","go('list')")+`<div class="body set"><div class="grp"><div class="row" onclick="go('lbeau')"><div class="t"><b>美化</b></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('lapi')"><div class="t"><b>API 设置</b></div><span class="chev">${I.chev}</span></div></div></div>`}
function vLApi(){return nav(I.back+" 设置","API 设置","","go('lset')")+`<div class="body set"><p style="text-align:center;color:var(--tx2);padding:48px 0">暂未开放</p></div>`}
function vLBeau(){const sub=V.lsub||"page",pg=V.lpg||"home",scoped=["chat","bubble","avatar"].includes(sub);let body="";
 const scope=scoped?`<div style="padding:6px 16px 0;font-size:calc(12px * var(--fs,1));color:var(--tx2)">角色绑定：选择角色后，下面的设置只对该角色生效</div><div style="display:flex;gap:6px;padding:6px 16px;overflow-x:auto">${ltChip("全局",!V.lchar,"V.lchar='';render()")}${S.chars.map(c=>ltChip(esc(c.name),V.lchar===c.id,`V.lchar='${c.id}';render()`)).join("")}</div>`:"";
 if(sub==="page")body=ltPv("page")+`<div style="display:flex;gap:8px;padding:6px 16px">${["home","chat","call"].map(k=>ltChip({home:"主页",chat:"聊天",call:"通话"}[k],pg===k,`V.lpg='${k}';render()`)).join("")}</div><div class="grp">${ltImg("标签图标","page."+pg+".icon",96,1)}${rowL("页面颜色",`<input type="color" value="${ltv("page."+pg+".color","#ffffff")}" oninput="ltSet('page.${pg}.color',this.value,1)" onchange="render()">${ltv("page."+pg+".color","")?`<span style="color:#f33;margin-left:10px" onclick="ltSet('page.${pg}.color','')">清除</span>`:""}`)}${ltStp("角色框间隔","page."+pg+".gap",2,0,40,0,"px")}${ltImg("背景图","page."+pg+".img",900)}${ltSl("背景不透明度","page."+pg+".op",0,100,1,100,"%")}</div>`;
 else if(sub==="chat")body=scope+ltPv("chat")+`<div class="grp">${ltImg("聊天壁纸","chat.wall",900)}${ltImg("对话框背景","chat.inp",700)}${ltImg("名称栏背景（ID 处）","chat.hdr",700)}${ltTg("显示我的头像","chat.userav")}${ltTg("自定义输入框文字（居中）","chat.phon")}${rowL("输入框文字",`<input class="f" style="width:52%" value="${esc(ltv("chat.ph","输入讯息"))}" oninput="ltSet('chat.ph',this.value,1)" onchange="render()">`)}${ltOpt("群聊角色名位置","chat.idpos",[["above","头像上"],["below","头像下"]],"above")}</div>`;
 else if(sub==="bubble")body=scope+ltPv("bubble")+`<div class="grp">${ltTg("液态玻璃效果","bubble.glass")}${ltSl("气泡弧度","bubble.r",0,30,1,18,"px")}${ltSl("行间距","bubble.lh",1,2.2,.05,1.45)}${ltSl("气泡最大宽度","bubble.mw",50,92,1,72,"%")}${ltOpt("气泡位置（相对头像）","bubble.al",[["top","上"],["mid","中"],["bot","下"]],"top")}${ltImg("我的气泡图片","bubble.user",400)}${ltImg("对方气泡图片","bubble.char",400)}</div>`;
 else if(sub==="avatar")body=scope+ltPv("avatar")+`<div class="grp">${ltOpt("头像形状","avatar.shape",[["round","圆形"],["square","方形"]],"round")}${ltImg("头像框","avatar.frame",300,1)}${ltStp("头像框大小","avatar.fs",5,60,300,120,"%")}${ltStp("头像框左右位置","avatar.fx",2,-60,60,0,"%")}${ltStp("头像框上下位置","avatar.fy",2,-60,60,0,"%")}</div><div style="padding:8px 16px;font-size:calc(12px * var(--fs,1));color:var(--tx2)">头像框只在聊天页面显示，主页面里不显示。</div>`;
 else if(sub==="font")body=`<div class="grp">${ltStp("字体大小","fsm",5,50,160,100,"%")}${rowL("当前字体",`<span style="color:var(--tx2);margin-right:10px">${esc((S.lt&&S.lt.fontName)||"系统默认")}</span>`)}${rowL("上传字体（ttf / otf / woff）",`<span style="color:var(--blue)" onclick="$('#ltfont').click()">选择</span>${S.lt&&S.lt.fontName?`<span style="color:#f33;margin-left:12px" onclick="ltFontClear()">恢复默认</span>`:""}`)}</div><input id="ltfont" type="file" accept=".ttf,.otf,.woff,.woff2,font/*" hidden onchange="ltFontUp(this)"><div style="padding:8px 16px;font-size:calc(12px * var(--fs,1));color:var(--tx2)">字体会应用到整个 App。</div><div style="text-align:center;padding:20px;font-size:20px">字体预览 Aa 你好 こんにちは</div>`;
 else if(sub==="widget")body=`<div class="widget w-linechat" style="width:176px;height:176px;margin:10px auto;border-radius:22px;position:relative">${widgetInner("linechat")}</div><div class="gh">背景</div><div class="grp">${rowL("背景颜色",`<input type="color" value="${ltvC("","widget.color","#ffffff")}" oninput="ltSet('widget.color',this.value,1)" onchange="render()">${ltvC("","widget.color","")?`<span style="color:#f33;margin-left:10px" onclick="ltSet('widget.color','')">清除</span>`:""}`)}${ltImg("背景图","widget.img",900)}${ltSl("背景图不透明度","widget.op",0,100,1,100,"%")}</div><div class="gh">颜色</div><div class="grp">${[["输入栏（底部灰色）","widget.bar","#d9dbe0"],["我的气泡（灰色）","widget.user","#e1e3e8"]].map(x=>rowL(x[0],`<input type="color" value="${ltvC("",x[1],x[2])}" oninput="ltSet('${x[1]}',this.value,1)" onchange="render()">${ltvC("",x[1],"")?`<span style="color:#f33;margin-left:10px" onclick="ltSet('${x[1]}','')">恢复默认</span>`:""}`)).join("")}</div><div class="gh">显示谁的对话</div><div style="display:flex;gap:6px;padding:6px 16px;overflow-x:auto">${ltChip("自动（最近聊天）",!(S.lw&&S.lw.cid),"S.lw={};save();render()")}${lineChars().map(c=>ltChip(esc(dn(c)),S.lw&&S.lw.cid===c.id,`S.lw={cid:'${c.id}'};save();render()`)).join("")}</div>`;
 else body=`<div class="grp">${rowL("保存当前外观为预设",`<span style="color:var(--blue)" onclick="ltPresetSave()">保存</span>`)}</div><div class="gh">预设（页面、聊天、气泡、头像的全部设置）</div><div class="grp">${(S.ltp||[]).map(p=>rowL(esc(p.name)+(S.ltCur===p.id?" ✓":""),`<span style="color:var(--blue);margin-right:12px" onclick="ltPresetUse('${p.id}')">使用</span><span style="color:#f33" onclick="ltPresetDel('${p.id}')">删除</span>`)).join("")||rowL('<span style="color:var(--tx2)">还没有预设</span>',"")}</div>`;
 return nav(I.back+(sub==="widget"?" 小组件":" 设置"),sub==="widget"?"小组件":"美化","",sub==="widget"?"lkGo('wid')":"go('lset')")+`<div class="body set">${sub==="widget"?"":`<div style="display:flex;gap:6px;padding:12px 16px 4px;overflow-x:auto">${[["page","主页面"],["chat","聊天页面"],["bubble","气泡"],["avatar","头像"],["font","字体"],["glob","全局"]].map(x=>ltChip(x[1],sub===x[0],`V.lsub='${x[0]}';render()`)).join("")}</div>`}${body}<input id="ltf" type="file" accept="image/*" hidden onchange="ltFile(this)"><div style="height:40px"></div></div>`}
/* ===== 私聊设置 / 角色表情包 ===== */
function stkPrompt(c){const l=c.stk||[];if(!l.length)return"";const cats=[...new Set(l.map(x=>x.cat).filter(Boolean))];return cats.length?"\n你有一组表情包，可用类型："+cats.join("、")+"。在情绪合适时（不要每条都发），在回复最后单独加一个标记 [表情:类型] 来发送一个表情包，类型必须是上面列出的之一。":""}
function pickStk(c,cat){cat=String(cat||"").trim();const l=(c.stk||[]).filter(x=>x.cat===cat||(x.cat&&(x.cat.includes(cat)||cat.includes(x.cat))));return l.length?l[Math.floor(Math.random()*l.length)].img:null}
function lwSet(c,m,side){const t=(m.t||(m.sticker?"[表情包]":m.img?"[图片]":m.file?"[文件]":"")).slice(0,80),o=S.lw||{};S.lw=o.cid===c.id?o:{cid:c.id};S.lw.cid=c.id;S.lw[side]=t;save();toast("已放到小组件")}
const dn=c=>(c&&c.remark&&c.remark.trim())||(c&&c.name)||"";
function cOf(){return S.chars.find(x=>x.id===V.id)}
function vCSet(){const c=cOf();if(!c)return nav(I.back+" 聊天","聊天设置","","go('list')");const l=c.stk||[];
 return nav(I.back+" 聊天","聊天设置","","go('chat',{id:'"+c.id+"'})")+`<div class="body set"><div class="gh">${SKIN()==="line"?"备注名":"备注"}</div><div class="grp"><input class="f" placeholder="设置备注名，仅自己可见" value="${esc(c.remark||"")}" oninput="cOf().remark=this.value" onblur="save()"></div><div class="gh">角色头像</div><div class="grp"><div class="row" style="cursor:default">${av(c,52)}<div class="t"><b>${esc(c.name)}</b></div><span style="color:var(--blue);margin-right:12px" onclick="$('#cav').click()">更换</span>${c.img?`<span style="color:#f33" onclick="cAvClear()">清除</span>`:""}</div></div>
 <div class="grp"><div class="row" style="cursor:default"><div class="t"><b>允许主动消息</b><span>按性格决定频率；关掉后它不会主动找你</span></div><div class="sw ${c.proact!==false?"on":""}" onclick="cOf().proact=cOf().proact===false;save();render()"></div></div><div class="row" style="cursor:default"><div class="t"><b>消息免打扰</b><span>开启后会话行显示铃铛，不再提醒</span></div><div class="sw ${c.mute?"on":""}" onclick="cOf().mute=!cOf().mute;save();render()"></div></div></div><div class="gh">${esc(c.name)} 的表情包（${l.length}）</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>上传表情包</b><span>给表情包设置类型，角色会据此判断什么时候发</span></div></div><div class="row" style="cursor:default;gap:12px"><span style="color:var(--blue)" onclick="$('#cstkm').click()">批量导入（共用一个类型）</span><span style="color:var(--blue)" onclick="$('#cstk1').click()">单个上传</span></div>
 ${l.length?`<div class="row" style="cursor:default;display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${l.map((x,i)=>`<div onclick="cStkMenu(${i})" style="text-align:center"><img src="${esc(x.img)}" style="width:100%;aspect-ratio:1;object-fit:contain;border-radius:8px;background:var(--bg2)"><div style="font-size:11px;color:var(--tx2);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.cat||"未分类")}</div></div>`).join("")}</div>`:""}</div>
 <div class="grp" style="margin-top:20px"><div class="row danger" onclick="cDelFriend()">删除好友</div></div>
 <input id="cav" type="file" accept="image/*" hidden onchange="cAv(this)"><input id="cstkm" type="file" accept="image/*" multiple hidden onchange="cStkAdd(this,1)"><input id="cstk1" type="file" accept="image/*" hidden onchange="cStkAdd(this,0)"></div>`}
async function cAv(inp){const c=cOf(),f=inp.files[0];if(!c||!f)return;c.img=await ltShrink(f,320);save();inp.value="";render()}
function cAvClear(){const c=cOf();if(c){delete c.img;save();render()}}
function cStkAdd(inp,batch){const c=cOf(),fs=[...inp.files];inp.value="";if(!c||!fs.length)return;
 askText(batch?"这批表情包的类型（共 "+fs.length+" 张）":"这张表情包的类型","如：开心、撒娇、生气、无语",async cat=>{if(!cat)return;c.stk=c.stk||[];for(const f of fs)c.stk.push({id:"k"+Date.now()+Math.random().toString(36).slice(2,5),img:await ltShrink(f,256,true),cat});save();render();toast("已添加 "+fs.length+" 张")})}
function cStkMenu(i){const c=cOf(),x=c&&c.stk[i];if(!x)return;sheetMenu([["修改类型",()=>askText("表情包类型","",v=>{if(v){x.cat=v;save();render()}},x.cat||"")],["删除",()=>{c.stk.splice(i,1);save();render()},"color:#f33"]])}
function cClearMsgs(){const c=cOf();if(!c)return;askOk("清空与「"+c.name+"」的聊天记录？",()=>{c.msgs=[];c.unread=0;save();toast("已清空");go("chat",{id:c.id})})}
function cDelFriend(){const c=cOf();if(!c)return;askOk("删除好友「"+c.name+"」？聊天记录会一并清除。",()=>{const id=c.id;S.chars=(S.chars||[]).filter(x=>x.id!==id);(S.groups||[]).forEach(g=>{g.members=(g.members||[]).filter(x=>x!==id)});(S.cards||[]).forEach(cd=>{if(cd.charId===id)cd.charId=null});save();go("list",{tab:"chat"})})}
/* ===== 占卜 ===== */
const TAROT=[["愚者","The Fool","🃏","新的开始、自由、冒险","鲁莽、犹豫、不切实际"],["魔术师","The Magician","🪄","创造力、行动力、资源齐备","缺乏方向、虚张声势"],["女祭司","The High Priestess","🌙","直觉、静观、内在智慧","忽视直觉、隐瞒"],["皇后","The Empress","👑","丰盛、滋养、爱与创造","过度依赖、停滞"],["皇帝","The Emperor","🏛","秩序、掌控、稳定","专断、僵化"],["教皇","The Hierophant","📿","传统、指引、信念","墨守成规、反叛"],["恋人","The Lovers","💞","爱情、选择、契合","失衡、错误选择"],["战车","The Chariot","🐎","意志、胜利、前进","失控、受阻"],["力量","Strength","🦁","勇气、温柔的力量","自我怀疑、软弱"],["隐者","The Hermit","🏮","独处、探索、内省","孤立、逃避"],["命运之轮","Wheel of Fortune","🎡","转机、命运、周期","厄运、抗拒变化"],["正义","Justice","⚖️","公平、真相、因果","不公、逃避责任"],["倒吊人","The Hanged Man","🙃","换个角度、暂停、牺牲","拖延、无谓牺牲"],["死神","Death","🦋","结束与重生、转变","抗拒改变、停滞"],["节制","Temperance","🏺","平衡、调和、耐心","失衡、过度"],["恶魔","The Devil","😈","诱惑、束缚、执念","解脱、觉醒"],["高塔","The Tower","🗼","突变、崩塌、觉醒","延迟的崩塌、恐惧变化"],["星星","The Star","⭐","希望、治愈、灵感","失望、失去信心"],["月亮","The Moon","🌕","不安、幻象、潜意识","迷雾散去、真相浮现"],["太阳","The Sun","☀️","喜悦、成功、活力","暂时的阴霾、过度乐观"],["审判","Judgement","📯","觉醒、召唤、重生","自我批判、逃避召唤"],["世界","The World","🌍","圆满、完成、整合","未完成、缺少收尾"]];
function vOracle(){return nav("","占卜","","")+`<div class="body set"><div style="text-align:center;padding:26px 0 10px;font-size:46px">🔮</div><div class="grp"><div class="row" onclick="go('pers')"><div style="font-size:26px">🧠</div><div class="t"><b>性格测试</b><span>根据你的输入记录，总结你的性格</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('tarot')"><div style="font-size:26px">🃏</div><div class="t"><b>塔罗牌占卜</b><span>输入一个关键词，抽牌测运势</span></div><span class="chev">${I.chev}</span></div></div></div>`}
function userCorpus(){const out=[];(S.chars||[]).forEach(c=>(c.msgs||[]).forEach(m=>{if(m.r==="user"&&m.t&&m.t.trim().length>1)out.push(m.t.trim().slice(0,120))}));(S.groups||[]).forEach(g=>g.msgs.forEach(m=>{if(m.r==="user"&&m.t)out.push(m.t.trim().slice(0,120))}));(S.diary||[]).slice(-10).forEach(d=>{if(d.text)out.push("【日记】"+d.text.trim().slice(0,200))});((S.ig&&S.ig.posts)||[]).filter(p=>p.who==="user"&&p.caption).slice(0,8).forEach(p=>out.push("【动态】"+p.caption.slice(0,120)));return [...new Set(out)].slice(-90)}
let ORB=false;
function vPers(){const r=(S.oracle||{}).pers,d=r&&r.data,card=(t,v)=>v?`<div class="grp" style="margin-top:12px"><div class="row" style="cursor:default"><div class="t"><b>${t}</b><span style="white-space:pre-wrap;color:var(--tx);line-height:1.6;font-size:calc(15px * var(--fs,1))">${esc(v)}</span></div></div></div>`:"";
 return nav(I.back+" 占卜","性格测试","","go('oracle')")+`<div class="body set"><div style="padding:14px 16px;font-size:calc(13px * var(--fs,1));color:var(--tx2)">会读取你和角色的聊天、群聊、日记和 Ins 动态里你说过的话，由 AI 总结。</div>${d?`<div style="text-align:center;padding:10px 20px"><div style="font-size:calc(20px * var(--fs,1));font-weight:700;line-height:1.4">${esc(d.title||"")}</div><div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${(d.keywords||[]).map(k=>`<span style="padding:4px 12px;border-radius:14px;background:var(--bg2)">${esc(k)}</span>`).join("")}</div><div style="margin-top:6px;color:var(--tx2);font-size:12px">${new Date(r.ts).toLocaleString("zh-CN")} · 基于 ${r.n} 条记录</div></div>`+card("优点",d.strengths)+card("盲点",d.blind)+card("与人相处",d.social)+card("感情中的你",d.love)+card("给你的建议",d.advice):""}<div style="padding:18px 16px"><button class="pill" style="width:100%;padding:12px" onclick="persRun()">${ORB?"分析中…":d?"重新分析":"开始分析"}</button></div></div>`}
async function persRun(){if(ORB)return;const cp=userCorpus();if(cp.length<5)return toast("输入记录太少了，再多聊几句再来");if(!textReady())return toast("请先配置文本 API");ORB=true;render();
 try{const sys='你是一位细腻的心理观察者。根据用户在聊天、日记、动态里说过的话，总结 TA 的性格。口吻温和、有洞察，不下医学诊断，避免绝对化。只输出 JSON 对象：{"title":"一句话概括","keywords":["4-6个性格关键词"],"strengths":"优点，3-4句","blind":"盲点与容易内耗之处，2-3句","social":"与人相处的方式，2-3句","love":"在亲密关系里的表现，2-3句","advice":"给 TA 的 3 条具体建议"}';
  const out=await callAI(sys,[{role:"user",content:"以下是用户说过的话（按时间顺序）：\n"+cp.join("\n")}],"性格测试",1500,false),m=/\{[\s\S]*\}/.exec(out||"");const d=JSON.parse(m?m[0]:"");(S.oracle=S.oracle||{}).pers={ts:Date.now(),n:cp.length,data:d};save()}catch(e){toast("分析失败，请重试")}ORB=false;if(V.n==="pers")render()}
let TR=null;
function vTarot(){const h=((S.oracle||{}).tarot||[]).slice(0,6),cur=TR||null,pos=["过去","现在","未来"];
 const cards=cur?`<div style="display:flex;gap:10px;justify-content:center;padding:6px 12px 0">${cur.cards.map((c,i)=>{const t=TAROT[c.i];return `<div style="flex:1;max-width:110px;text-align:center"><div style="font-size:12px;color:var(--tx2);margin-bottom:4px">${pos[i]}</div><div style="aspect-ratio:2/3;border-radius:10px;background:linear-gradient(160deg,#2b2352,#4a3a86);border:2px solid #e8c872;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f3dfa3;box-shadow:0 6px 16px rgba(0,0,0,.25)"><div style="font-size:34px;${c.rev?"transform:rotate(180deg)":""}">${t[2]}</div><div style="font-size:12px;margin-top:6px;font-weight:600">${t[0]}</div><div style="font-size:9px;opacity:.7">${t[1]}</div></div><div style="font-size:12px;margin-top:4px;color:${c.rev?"#c0392b":"#2e8b57"}">${c.rev?"逆位":"正位"}</div></div>`}).join("")}</div>`:"";
 return nav(I.back+" 占卜","塔罗牌占卜","","go('oracle')")+`<div class="body set"><div style="padding:14px 16px 6px;font-size:calc(13px * var(--fs,1));color:var(--tx2)">心里想着一件事，写下关键词（比如：感情、工作、这周运势），然后抽牌。</div><div class="grp"><input class="f" id="trkw" placeholder="关键词" value="${esc((cur&&cur.kw)||"")}" onkeydown="if(event.key==='Enter')tarotRun()"></div><div style="padding:12px 16px"><button class="pill" style="width:100%;padding:12px" onclick="tarotRun()">${ORB?"正在抽牌解读…":"抽三张牌"}</button></div>${cards}${cur&&cur.text?`<div class="grp" style="margin-top:14px"><div class="row" style="cursor:default"><div class="t"><span style="white-space:pre-wrap;color:var(--tx);line-height:1.7;font-size:calc(15px * var(--fs,1))">${esc(cur.text)}</span></div></div></div>`:""}${h.length?`<div class="gh">最近的占卜</div><div class="grp">${h.map((x,i)=>`<div class="row" onclick="TR=(S.oracle.tarot)[${i}];render()"><div class="t"><b>${esc(x.kw)}</b><span>${new Date(x.ts).toLocaleDateString("zh-CN")} · ${x.cards.map(c=>TAROT[c.i][0]+(c.rev?"(逆)":"")).join(" ")}</span></div></div>`).join("")}</div>`:""}<div style="height:40px"></div></div>`}
async function tarotRun(){if(ORB)return;const kw=(document.getElementById("trkw")||{}).value||"";if(!kw.trim())return toast("先写一个关键词");if(!textReady())return toast("请先配置文本 API");
 const idx=[...Array(22).keys()].sort(()=>Math.random()-.5).slice(0,3),cards=idx.map(i=>({i,rev:Math.random()<.3})),pos=["过去","现在","未来"];TR={kw:kw.trim(),cards,text:""};ORB=true;render();
 try{const desc=cards.map((c,k)=>pos[k]+"："+TAROT[c.i][0]+"（"+TAROT[c.i][1]+"，"+(c.rev?"逆位，含义："+TAROT[c.i][4]:"正位，含义："+TAROT[c.i][3])+"）").join("\n");
  const out=await callAI("你是一位温柔而有洞察力的塔罗牌占卜师。围绕用户的关键词，先逐张解读三张牌（过去/现在/未来），再给出「综合运势」：运势指数（1-5 颗星）、一句话总结、幸运提示、可执行的建议。语气温暖，不做绝对预言，不涉及医疗、投资、法律的确定性判断。用中文，条理清楚，总共 350 字以内。",[{role:"user",content:"关键词："+kw.trim()+"\n抽到的牌：\n"+desc}],"塔罗占卜",1000,false);
  TR.text=String(out||"").trim();(S.oracle=S.oracle||{}).tarot=[{kw:TR.kw,cards,text:TR.text,ts:Date.now()}].concat((S.oracle.tarot||[]).slice(0,19));save()}catch(e){toast("解读失败，请重试")}ORB=false;if(V.n==="tarot")render()}
/* ===== 系统语言（界面文字：中 / 日 / 韩 / 英）===== */
const LANGS=[["zh","中文"],["ja","日本語"],["ko","한국어"],["en","English"]],TR_D={},LI={ja:0,ko:1,en:2};
`剧场|劇場|극장|Theater
日历|カレンダー|캘린더|Calendar
图书|ブック|도서|Books
设置|設定|설정|Settings
通讯录|連絡先|연락처|Contacts
日记|日記|일기|Diary
音乐|ミュージック|음악|Music
约会|デート|데이트|Date
地图|マップ|지도|Maps
占卜|占い|점술|Fortune
主页|ホーム|홈|Home
聊天|トーク|채팅|Chats
通话|通話|통화|Calls
搜索|検索|검색|Search
好友|友だち|친구|Friends
收藏|キープ|보관함|Saved
添加好友|友だち追加|친구 추가|Add friend
打给好友|友だちに発信|친구에게 전화|Call a friend
最近通话|最近の通話|최근 통화|Recent calls
用手机号添加好友|電話番号で友だち追加|전화번호로 친구 추가|Add friend by phone
输入对方的手机号码|相手の電話番号を入力|상대방 전화번호 입력|Enter their phone number
开始聊天吧|トークを始めよう|대화를 시작해 보세요|Start chatting
新建群组|グループ作成|그룹 만들기|New group
群组设置|グループ設定|그룹 설정|Group settings
群头像|グループアイコン|그룹 사진|Group photo
群名称|グループ名|그룹 이름|Group name
成员|メンバー|멤버|Members
拉人|メンバーを追加|멤버 초대|Add members
踢出|退会させる|내보내기|Remove
拉入|追加|초대|Add
删除群组|グループを削除|그룹 삭제|Delete group
创建|作成|만들기|Create
输入讯息|メッセージを入力|메시지 입력|Type a message
发送图片|画像を送信|사진 보내기|Send image
发送文件|ファイルを送信|파일 보내기|Send file
生成配图|画像を生成|이미지 생성|Generate image
撤回|送信取消|전송 취소|Unsend
编辑|編集|편집|Edit
重新生成|再生成|다시 생성|Regenerate
引用|引用|인용|Quote
取消|キャンセル|취소|Cancel
确定|OK|확인|OK
删除|削除|삭제|Delete
保存|保存|저장|Save
完成|完了|완료|Done
返回|戻る|뒤로|Back
关闭|閉じる|닫기|Close
清除|クリア|지우기|Clear
上传|アップロード|업로드|Upload
恢复默认|初期設定に戻す|기본값으로 복원|Restore defaults
默认|デフォルト|기본|Default
开|オン|켜짐|On
关|オフ|꺼짐|Off
删除好友|友だちを削除|친구 삭제|Delete friend
备注名|メモ名|별명|Nickname
角色头像|キャラのアイコン|캐릭터 사진|Character photo
聊天设置|トーク設定|채팅 설정|Chat settings
更换|変更|변경|Change
上传表情包|スタンプをアップロード|스티커 업로드|Upload stickers
单个上传|個別アップロード|개별 업로드|Upload one
修改类型|タイプを変更|유형 변경|Edit category
美化|カスタマイズ|꾸미기|Appearance
API 设置|API設定|API 설정|API settings
暂未开放|準備中|준비 중|Coming soon
主页面|ホーム画面|홈 화면|Home page
聊天页面|トーク画面|채팅 화면|Chat page
气泡|吹き出し|말풍선|Bubbles
头像|アイコン|프로필 사진|Avatar
字体|フォント|글꼴|Font
全局|全体|전체|Global
小组件|ウィジェット|위젯|Widgets
标签图标|タブアイコン|탭 아이콘|Tab icons
页面颜色|画面の色|화면 색상|Page color
背景图|背景画像|배경 이미지|Background image
背景不透明度|背景の不透明度|배경 불투명도|Background opacity
角色框间隔|キャラ間の間隔|캐릭터 간격|Row spacing
聊天壁纸|トーク背景|채팅 배경|Chat wallpaper
对话框背景|入力欄の背景|입력창 배경|Input bar background
液态玻璃效果|リキッドガラス効果|리퀴드 글라스 효과|Liquid glass
气泡弧度|吹き出しの丸み|말풍선 둥글기|Bubble radius
行间距|行間|줄 간격|Line spacing
气泡最大宽度|吹き出しの最大幅|말풍선 최대 너비|Bubble max width
头像形状|アイコンの形|사진 모양|Avatar shape
圆形|円形|원형|Round
方形|四角|사각형|Square
头像框|アイコンフレーム|프레임|Avatar frame
字体大小|文字サイズ|글꼴 크기|Font size
当前字体|現在のフォント|현재 글꼴|Current font
系统默认|システム標準|시스템 기본|System default
保存当前外观为预设|現在の外観をプリセットに保存|현재 외관을 프리셋으로 저장|Save current look as preset
使用|使用|사용|Use
天气小组件|天気ウィジェット|날씨 위젯|Weather widget
玻璃小组件|ガラスウィジェット|글라스 위젯|Glass widget
资料卡小组件|プロフィールカード|프로필 카드 위젯|Profile card widget
写日记|日記を書く|일기 쓰기|Write
导入|インポート|가져오기|Import
新剧本|新規シナリオ|새 시나리오|New script
添加|追加|추가|Add
角色所在地|キャラの所在地|캐릭터 위치|Character locations
我的地点|マイスポット|내 장소|My places
性格测试|性格診断|성격 테스트|Personality test
塔罗牌占卜|タロット占い|타로 점|Tarot reading
开始分析|分析を開始|분석 시작|Start
重新分析|再分析|다시 분석|Analyze again
抽三张牌|3枚引く|카드 3장 뽑기|Draw three cards
关键词|キーワード|키워드|Keyword
最近的占卜|最近の占い|최근 점술|Recent readings
过去|過去|과거|Past
现在|現在|현재|Present
未来|未来|미래|Future
正位|正位置|정방향|Upright
逆位|逆位置|역방향|Reversed
联系人|連絡先|연락처|Contact
发消息|メッセージ|메시지 보내기|Message
今天|今日|오늘|Today
书库|ライブラリ|서재|Library
语言|言語|언어|Language
语言 / Language|言語 / Language|언어 / Language|Language / 语言
选择语言|言語を選択|언어 선택|Select language
这会改变系统界面的显示语言，聊天内容和 AI 生成的文字不受影响。|システム画面の表示言語が変わります。トーク内容やAI生成の文章は変わりません。|시스템 화면의 표시 언어가 바뀝니다. 채팅 내용과 AI가 생성한 글은 바뀌지 않습니다.|This changes the system UI language. Chats and AI-generated text are not affected.`.split("\n").forEach(l=>{const p=l.split("|");if(p.length>=4)TR_D[p[0]]=[p[1],p[2],p[3]]});
const HAN=/[\u3400-\u9fff]/,KANA=/[\u3040-\u30ff]/,HANGUL=/[\uac00-\ud7af]/;
let I18Q=new Set(),I18F=new Set(),I18B=false,I18SK=null,I18SKT=0,I18T2=0;
function i18Skip(){const now=Date.now();if(I18SK&&now-I18SKT<4000)return I18SK;const st=new Set(),add=v=>{if(v&&typeof v==="string")st.add(v.trim())};
 (S.chars||[]).forEach(c=>{add(c.name);add(c.remark);add(c.handle);add(c.bio);add(c.loc)});add(S.user&&S.user.name);add(S.user&&S.user.bio);add(S.user&&S.user.loc);(S.groups||[]).forEach(g=>add(g.name));(S.cards||[]).forEach(c=>{add(c.name);add(c.title)});(S.books||[]).forEach(b=>add(b.title));(S.diary||[]).forEach(d=>{add(d.title);add(d.text)});(S.places||[]).forEach(p=>add(p.name));(S.dates||[]).forEach(d=>{add(d.title);add(d.place)});(S.ltp||[]).forEach(p=>add(p.name));try{add(pf("name"));add(pf("bio"))}catch(e){}
 I18SK=st;I18SKT=now;return st}
const TR_J={},LJ={zh:0,ko:1,en:2};
`ホーム|主页|홈|Home
検索|搜索|검색|Search
通知|通知|알림|Notifications
プロフィール|个人资料|프로필|Profile
おすすめ|推荐|추천|For you
フォロー中|关注中|팔로잉|Following
フォロー|关注|팔로우|Follow
フォロワー|粉丝|팔로워|Followers
ポスト|帖子|게시물|Post
ポストする|发布|게시하기|Post
返信|回复|답글|Reply
リポスト|转发|리포스트|Repost
いいね|喜欢|좋아요|Like
ブックマーク|书签|북마크|Bookmark
シェア|分享|공유|Share
まだポストがありません。|还没有帖子。|아직 게시물이 없습니다.|No posts yet.
右下の＋からポストしてみましょう。|点右下角的「＋」发第一条帖子吧。|오른쪽 아래 ＋로 게시해 보세요.|Tap the + at the bottom right to post.
まだ通知はありません。|还没有通知。|아직 알림이 없습니다.|No notifications yet.
検索結果|搜索结果|검색 결과|Search results
日本のトレンド|日本的热门话题|일본 트렌드|Trends in Japan
いま日本で話題になっているものです。|这些是日本现在的热门话题。|지금 일본에서 화제인 주제입니다.|What's trending in Japan right now.
プロフィールを編集|编辑个人资料|프로필 편집|Edit profile
フォローしました|已关注|팔로우했습니다|Followed
フォローを解除しました|已取消关注|팔로우를 취소했습니다|Unfollowed
保存しました|已保存|저장했습니다|Saved
リンクをコピーしました|链接已复制|링크를 복사했습니다|Link copied
タイムラインを更新しました|时间线已更新|타임라인을 업데이트했습니다|Timeline updated
全員が返信できます|所有人都可以回复|모든 사람이 답글을 달 수 있습니다|Everyone can reply
まだ返信がありません。|还没有回复。|아직 답글이 없습니다.|No replies yet.
まだ返信はありません。|还没有回复。|아직 답글이 없습니다.|No replies yet.
返信を読み込んでいます…|正在加载回复…|답글을 불러오는 중…|Loading replies…
ポストが見つかりません。|找不到这条帖子。|게시물을 찾을 수 없습니다.|Post not found.
アカウントが見つかりません。|找不到这个账号。|계정을 찾을 수 없습니다.|Account not found.
トレンド|热门|트렌드|Trending
ニュース|新闻|뉴스|News
スポーツ|体育|스포츠|Sports
エンタメ|娱乐|엔터테인먼트|Entertainment
フード|美食|음식|Food
あなた|你|나|You
たった今|刚刚|방금|Just now
新しい投稿|新帖子|새 게시물|New post
投稿しました|已发布|게시했습니다|Posted
設定|设置|설정|Settings
ストーリーズ|快拍|스토리|Stories
投稿|帖子|게시물|Posts
フォロワー数|粉丝数|팔로워 수|Followers
キャンセル|取消|취소|Cancel
シェアする|分享|공유하기|Share検索|搜索|검색|Search
ポスト|帖子|게시물|Post
ポストしました|已发布|게시했습니다|Posted
フォロー中|已关注|팔로우 중|Following
フォロー|关注|팔로우|Follow
フォローする|关注|팔로우하기|Follow
プロフィール|个人主页|프로필|Profile
返信|回复|답글|Reply
返信する|回复|답글 달기|Reply
いいね|喜欢|좋아요|Like
リポスト|转发|리포스트|Repost
通知|通知|알림|Notifications
メッセージ|消息|메시지|Messages
ホーム|首页|홈|Home
保存|收藏|저장|Save
保存済み|已收藏|저장됨|Saved
コメント|评论|댓글|Comments
フォロワー|粉丝|팔로워|Followers
フォロワー数|粉丝数|팔로워 수|Followers
件のポスト|条帖子|개의 게시물|posts
いまどうしてる？|有什么新鲜事？|무슨 일이 있나요?|What's happening?
いまどうしてる|有什么新鲜事|무슨 일이 있나요|What's happening
投稿する|发布|게시하기|Post
投稿|帖子|게시물|Posts
ストーリーズ|快拍|스토리|Stories
タグ付けされた|标记|태그됨|Tagged
あなたへのおすすめ|为你推荐|추천|For you
トレンド|趋势|트렌드|Trends
ニュース|新闻|뉴스|News
スポーツ|体育|스포츠|Sports
エンタメ|娱乐|엔터|Entertainment
フォロー中の人|关注中的人|팔로잉|Following
おすすめユーザー|推荐用户|추천 사용자|Suggested
もっと見る|查看更多|더 보기|See more
戻る|返回|뒤로|Back
編集|编辑|편집|Edit
削除|删除|삭제|Delete
シェア|分享|공유|Share
シェアする|分享|공유하기|Share
いいねしました|赞了|좋아합니다|liked
さんがあなたのポストをいいねしました|赞了你的帖子|님이 회원님의 게시물을 좋아합니다|liked your post
さんがポストしました|发布了帖子|님이 게시물을 게시했습니다|posted
さんがあなたをフォローしました|关注了你|님이 회원님을 팔로우했습니다|followed you
検索結果|搜索结果|검색 결과|Search results
アカウント|账号|계정|Account
`.split("\n").forEach(l=>{const p=l.split("|");if(p.length>=4)TR_J[p[0]]=[p[1],p[2],p[3]]});
function trs(str){const L=S.lang;if(!L)return str;const t=String(str).trim();if(L!=="ja"&&TR_J[t])return String(str).replace(t,TR_J[t][LJ[L]]);if(L!=="zh"){const e=TR_D[t];if(e)return String(str).replace(t,e[LI[L]])}const c=S.i18c&&S.i18c[L]&&S.i18c[L][t];return c?String(str).replace(t,c):str}
const srcLang=t=>KANA.test(t)?"ja":HANGUL.test(t)?"ko":HAN.test(t)?"zh":"";
function i18nNeed(t,L){if(t.length>80||I18F.has(L+t))return false;const sl=srcLang(t);if(!sl||sl===L)return false;return !i18Skip().has(t)}
function i18nPass(root){const L=S.lang;if(!L||!root)return;const doc=root.ownerDocument||document,idoc=doc!==document;
 const w=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentElement;if(!p||p.closest("script,style,textarea,.m,.lwb,.pfl,.pfname,.xtext,.igcap,.igcm,.igcomment,.igcomments,.xtopline,.hnd,[data-notr]"))return NodeFilter.FILTER_REJECT;if(idoc&&!p.closest("#settingsView,.bottom-bar,.composer,.toolbar,.btn-primary,.btn-secondary,.form-group label,.empty-state,.cover-chars span,.input-area"))return NodeFilter.FILTER_REJECT;return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),ns=[];
 while(w.nextNode())ns.push(w.currentNode);
 const chk=(t)=>{if(i18nNeed(t,L))I18Q.add(t)};
 ns.forEach(n=>{const v=trs(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;else chk(n.nodeValue.trim())});
 root.querySelectorAll("[placeholder],[title]").forEach(e=>["placeholder","title"].forEach(a=>{const v=e.getAttribute(a);if(v){const t=trs(v);if(t!==v)e.setAttribute(a,t);else chk(v.trim())}}));
 if(I18Q.size)i18Flush()}
const I18R={};
function i18Bad(L,x){const k=L+x;I18R[k]=(I18R[k]||0)+1;if(I18R[k]>=3)I18F.add(k);else I18Q.add(x)}
function i18Flush(d){clearTimeout(I18T2);I18T2=setTimeout(async()=>{if(I18B||!I18Q.size||!textReady())return;I18B=true;const L=S.lang,lst=[...I18Q].slice(0,25);lst.forEach(x=>I18Q.delete(x));
 try{const nm=[...i18Skip()].filter(x=>x.length<20).slice(0,60).join("、"),name={zh:"Simplified Chinese",ja:"Japanese",ko:"Korean",en:"English"}[L];
  const out=await callAI("You translate app UI strings (the source may be Chinese, Japanese or Korean) into "+name+". If a string is already in "+name+", return it unchanged. Keep emoji, numbers, punctuation and proper names unchanged (names: "+nm+"). Output ONLY a JSON array of strings with the same length and order as the input. Use concise, natural UI wording.",[{role:"user",content:JSON.stringify(lst)}],"UI translate",1500,false);
  const m=/\[[\s\S]*\]/.exec(out||""),arr=JSON.parse(m?m[0]:"[]");(S.i18c=S.i18c||{});(S.i18c[L]=S.i18c[L]||{});
  lst.forEach((x,i)=>{if(typeof arr[i]==="string"&&arr[i].trim())S.i18c[L][x]=arr[i].trim();else i18Bad(L,x)});save()}catch(e){lst.forEach(x=>i18Bad(L,x))}
 I18B=false;i18nPass(document.getElementById("phone"));document.querySelectorAll("iframe").forEach(f=>{try{i18nPass(f.contentDocument.body)}catch(e){}});if(I18Q.size)i18Flush(2500)},d||700)}
let I18T=0;const XZH=Object.fromEntries([["ホーム","首页"],["検索","搜索"],["通知","通知"],["メッセージ","消息"],["ポスト","帖子"],["ポストする","发帖"],["投稿する","发布"],["いまどうしてる？","有什么新鲜事？"],["フォロー中","已关注"],["フォローする","关注"],["フォロー","关注"],["フォロワー","粉丝"],["プロフィール","个人主页"],["返信","回复"],["いいね","喜欢"],["リポスト","转发"],["保存","收藏"],["シェア","分享"],["もっと見る","查看更多"],["トレンド","趋势"],["おすすめ","推荐"],["最新","最新"],["画像","图片"],["動画","视频"],["引用","引用"],["削除","删除"],["編集","编辑"],["キャンセル","取消"],["保存しました","已保存"],["ポストを削除","删除帖子"],["件のポスト","条帖子"],["フォローする人を探す","找人关注"],["タイムライン","时间线"],["通知はまだありません","还没有通知"],["検索結果","搜索结果"]]);
function zhXa(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const s=n.nodeValue,k=s.trim();if(XZH[k])n.nodeValue=s.replace(k,XZH[k])});
 root.querySelectorAll("[placeholder],[title]").forEach(e=>["placeholder","title"].forEach(a=>{const v=e.getAttribute(a);const k=String(v||"").trim();if(XZH[k])e.setAttribute(a,XZH[k])}))}
const I18MO=new MutationObserver(()=>{if(I18T)return;I18T=requestAnimationFrame(()=>{I18T=0;const _p=document.getElementById("phone");i18nPass(_p);if(/^x/.test(V.n||""))zhXa(_p)})});
setTimeout(()=>{const r=document.getElementById("phone");if(r){I18MO.observe(r,{childList:true,subtree:true,characterData:true});document.documentElement.lang=({zh:"zh-CN",ja:"ja",ko:"ko",en:"en"})[S.lang||"zh"];i18nPass(r)}},0);
{const _t=toast;toast=function(m,a,b){return _t(trs(m),a,b)}}
function langSet(c){S.lang=c;I18F.clear();I18Q.clear();document.documentElement.lang=({zh:"zh-CN",ja:"ja",ko:"ko",en:"en"})[c];save();render()}
function vLang(){return nav(I.back+" 设置","语言","","go('set')")+`<div class="body set"><div class="gh">选择语言</div><div class="grp">${LANGS.map(x=>`<div class="row" onclick="langSet('${x[0]}')"><div class="t"><b data-notr>${x[1]}</b></div><span style="color:var(--blue);font-size:20px">${(S.lang||"zh")===x[0]?"✓":""}</span></div>`).join("")}</div><div class="gf">这会同步改变整个系统和各个 App 内部的界面文字。内置词典里没有的文字，会由 AI 翻译后缓存下来（需要已配置文本 API，首次看到某个页面时会稍慢）。聊天内容、角色名字和 AI 生成的文字不会被翻译。</div></div>`}
/* ===== KOOK（原样嵌入，适配小手机）===== */
const KOOK_HTML=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KOOK · 极简频道页</title>
<link rel="stylesheet" href="css/app.css">
</head>
<body>

<div class="app-container">
  
  <div class="bg-layer" id="mainBg"></div>

  <!-- ================= 主视图 ================= -->
  <div id="mainView">
    <aside class="sidebar" id="sidebar">
      <div class="profile-card">
        <div class="profile-avatar" id="userAvatar"></div>
        <div class="profile-info" id="userInfo"></div>
      </div>
      
      <nav class="channel-tree" id="channelTree"></nav>
      
      <div class="bottom-bar">
        <button class="setting-btn" id="openSettingsBtn">编辑侧边栏与设置</button>
      </div>
    </aside>

    <div class="backdrop" id="backdrop"></div>

    <main class="main-chat">
      <header class="topbar">
        <button class="menu-btn" id="menuBtn">☰</button>
        <span class="hash">#</span>
        <h1 class="channel-title" id="channelTitle">自定义</h1>
      </header>

      <div class="chat-messages" id="chatMessages"></div>

      <div class="composer">
        <div class="composer-inner">
          <input type="text" id="chatInput" placeholder="发消息">
          <button class="cmp-plus" id="plusBtn" type="button">＋</button><input type="file" id="chatImg" accept="image/*" hidden>
          
        </div>
      </div>
    </main>
  </div>

  <!-- ================= 设置视图 ================= -->
  <div id="settingsView">
    <div class="settings-header">
      <h2>页面与设置</h2>
      <div class="header-actions">
        <button class="btn btn-cancel" id="cancelBtn">返回主页</button>
        <button class="btn btn-save" id="saveBtn">保存并应用</button>
      </div>
    </div>

    <!-- 上方动态预览区 -->
    <div class="preview-area">
      <!-- 预览1：个人资料 -->
      <div class="preview-box active" id="preview-profile">
        <div class="pv-avatar" id="pvAvatar"></div>
        <div class="pv-info" id="pvInfo"></div>
      </div>

      <!-- 预览2：频道栏 -->
      <div class="preview-box" id="preview-channels">
        <div class="pv-ch-tree" id="pvTree"></div>
      </div>

      <!-- 预览3：频道页面 -->
      <div class="preview-box" id="preview-main">
        <div class="pv-main-bg" id="pvBg"></div>
        <div class="pv-main-composer">
          <div class="pv-main-input" id="pvInput"></div>
        </div>
      </div>
    </div>

    <!-- 下方选项 -->
    <div class="settings-content">
      <div class="tabs-nav">
        <button class="tab-btn active" data-tab="profile">个人资料</button>
        <button class="tab-btn" data-tab="channels">频道栏</button>
        <button class="tab-btn" data-tab="main">频道页面</button>
      </div>

      <div class="tab-panels">
        <!-- Tab 1: 个人资料 -->
        <div id="tab-profile" class="tab-panel active">
          <div class="form-group">
            <label>头像上传</label>
            <div class="file-upload-wrapper">
              <label class="file-upload-btn">
                选择本地图片
                <input type="file" id="uploadAvatar" accept="image/*">
              </label>
              <span class="upload-status" id="avatarStatus">图片已加载成功</span>
            </div>
          </div>
          <div class="form-group">
            <label>文字介绍</label>
            <textarea id="inputUserInfo" placeholder="自定义"></textarea>
          </div>
          <div class="form-group"><label>聊天昵称</label><input type="text" id="inputNick" placeholder="我"></div>
          <div class="form-group"><label>昵称颜色</label><input type="color" id="inputNickColor" value="#e5483f" style="width:56px;height:34px;padding:0;border:none;background:none"></div>
        <div class="form-group"><label>资料卡背景</label><div class="file-upload-wrapper"><label class="file-upload-btn">选择本地图片<input type="file" id="uploadProfileBg" accept="image/*"></label><button class="btn btn-cancel" id="clearProfileBg" style="padding:6px 12px">清除</button></div></div>
        </div>

        <!-- Tab 2: 频道管理 -->
        <div id="tab-channels" class="tab-panel">
          <div class="form-group"><label>频道栏背景</label><div class="file-upload-wrapper"><label class="file-upload-btn">选择本地图片<input type="file" id="uploadChannelBg" accept="image/*"></label><button class="btn btn-cancel" id="clearChannelBg" style="padding:6px 12px">清除</button></div></div>
      <div id="treeEditor"></div>
          <button class="btn btn-cancel" id="addCatBtn" style="width:100%; margin-top:10px;">+ 添加新分类</button>
        </div>

        <!-- Tab 3: 频道页面设置 -->
        <div id="tab-main" class="tab-panel">
          <div class="form-group">
            <label>背景图上传</label>
            <div class="file-upload-wrapper">
              <label class="file-upload-btn">
                选择本地图片
                <input type="file" id="uploadBg" accept="image/*">
              </label>
              <span class="upload-status" id="bgStatus">背景已加载成功</span>
            </div>
          </div>
          <div class="form-group">
            <label>背景模糊度：<span id="blurVal">0</span>%</label>
            <input type="range" id="bgBlur" min="0" max="100" value="0">
          </div>
          
        </div>
      </div>
    </div>
  </div>

</div>

<script>
/* =========================================================
 * 1. 数据状态（全部替换为“自定义”）
 * ========================================================= */
let appData = {
  avatarUrl: '',
  userInfo: \`自定义\`,
  bgUrl: '',
  blur: 0,
  placeholder: '输入消息', nick: '我', nickColor: '#e5483f', intro: {},
  tree: [
    {
      category: '自定义',
      channels: [
        { type: 'text', name: '自定义' },
        { type: 'text', name: '自定义' }
      ]
    },
    {
      category: '自定义',
      channels: []
    }
  ]
};

const KC = (window.KOOK_CHARS || []);
const kesc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const onlineCount = ch => (ch.online || []).filter(id => KC.some(c => c.id === id)).length;
let openOnline = null;
let curCh = null;
try{if(window.KOOK_SAVED)appData=Object.assign(appData,window.KOOK_SAVED)}catch(e){}
let tempData = JSON.parse(JSON.stringify(appData));

/* =========================================================
 * 2. 渲染主视图
 * ========================================================= */
function renderMain() {
  appData.tree.forEach(s => s.channels.forEach(c => { if (!c.id) c.id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }));
  const _ids = appData.tree.flatMap(s => s.channels.map(c => c.id));
  const prevId = (curCh && _ids.includes(curCh.id)) ? curCh.id : null;
  const mainBg = document.getElementById('mainBg');
  if (appData.bgUrl) {
    mainBg.style.backgroundImage = \`url(\${appData.bgUrl})\`;
    mainBg.style.filter = \`blur(\${appData.blur}px)\`;
  } else {
    mainBg.style.backgroundImage = 'none';
    mainBg.style.filter = 'none';
    mainBg.style.backgroundColor = '#ffffff';
  }
  
  const avatarEl = document.getElementById('userAvatar');
  avatarEl.style.backgroundImage = appData.avatarUrl ? \`url(\${appData.avatarUrl})\` : 'none';
  document.getElementById('userInfo').innerHTML = appData.userInfo;
  document.getElementById('chatInput').placeholder = appData.placeholder;
  const pcard = document.querySelector('.profile-card'), ctree = document.getElementById('channelTree');
  [[pcard, appData.profileBg], [ctree, appData.channelBg]].forEach(([el, u]) => {
    el.style.backgroundImage = u ? \`url(\${u})\` : ''; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center';
    el.style.boxShadow = u ? 'inset 0 0 0 999px rgba(255,255,255,0.35)' : '';
  });

  const treeEl = document.getElementById('channelTree');
  treeEl.innerHTML = '';
  appData.tree.forEach((section, secIndex) => {
    const cat = document.createElement('div');
    cat.className = 'category';
    cat.innerHTML = \`<span class="arrow">▼</span><span>\${section.category}</span>\`;
    cat.addEventListener('click', () => cat.classList.toggle('collapsed'));
    treeEl.appendChild(cat);

    const list = document.createElement('div');
    list.className = 'channels';
    section.channels.forEach((ch, chIndex) => {
      const el = document.createElement('div');
      el.className = 'channel';
      
      // 默认选中第一个分类的第一个频道
      if (prevId ? ch.id === prevId : (secIndex === 0 && chIndex === 0)) {
        curCh = ch; el.classList.add('active');
        document.getElementById('channelTitle').textContent = ch.name;
      }
      
      let iconHTML = ch.type === 'voice' ? '♫' : '#';
      el.innerHTML = \`
        <div class="ch-icon">\${iconHTML}</div>
        <div class="ch-content">
          <div class="ch-title">\${ch.name}</div>
        </div>
          <div class="ch-count">(\${onlineCount(ch)}/50)</div>
      \`;
      el.addEventListener('click', () => {
        document.querySelectorAll('.channel.active').forEach(n => n.classList.remove('active'));
        el.classList.add('active');
        document.getElementById('channelTitle').textContent = ch.name;
        curCh = ch; renderMsgs();
        if (window.innerWidth <= 768) closeSidebar();
      });
      list.appendChild(el);
    });
    treeEl.appendChild(list);
  });
}

/* =========================================================
 * 3. 发送消息逻辑
 * ========================================================= */
const chatInput = document.getElementById('chatInput');

const chatMessages = document.getElementById('chatMessages');
function fmtMsgTime(ts) {
  if (!ts) return '';
  const d = new Date(ts), n = new Date(), h = d.getHours();
  const p = h < 6 ? '凌晨' : h < 9 ? '早上' : h < 12 ? '上午' : h < 14 ? '中午' : h < 18 ? '下午' : '晚上';
  const day = d.toDateString() === n.toDateString() ? '今天' : (new Date(n - 864e5).toDateString() === d.toDateString() ? '昨天' : \`\${d.getMonth() + 1}月\${d.getDate()}日\`);
  return \`\${day} \${p} \${String(h).padStart(2, '0')}:\${String(d.getMinutes()).padStart(2, '0')}\`;
}
function persist() { try { parent.kookSave(JSON.stringify(appData)); } catch (e) {} }
function msgEl(m) {
  const d = document.createElement('div'); d.className = 'msg-item';
  const av = document.createElement('div'); av.className = 'msg-avatar';
  if (appData.avatarUrl) { av.style.backgroundImage = \`url(\${appData.avatarUrl})\`; av.style.backgroundSize = 'cover'; av.style.backgroundPosition = 'center'; }
  const main = document.createElement('div'); main.className = 'msg-main';
  const head = document.createElement('div'); head.className = 'msg-head';
  const nm = document.createElement('span'); nm.className = 'msg-name'; nm.textContent = appData.nick || '我'; nm.style.color = appData.nickColor || '#e5483f';
  const tm = document.createElement('span'); tm.className = 'msg-time'; tm.textContent = fmtMsgTime(m.ts);
  head.appendChild(nm); head.appendChild(tm); main.appendChild(head);
  if (m.img) { const im = document.createElement('img'); im.className = 'msg-img'; im.src = m.img; main.appendChild(im); }
  if (m.t) { const t = document.createElement('div'); t.className = 'msg-text'; t.textContent = m.t; main.appendChild(t); }
  d.appendChild(av); d.appendChild(main);
  return d;
}
function introRaw() { const key = curCh ? curCh.id : '_'; const v = (appData.intro || {})[key]; return v !== undefined ? v : (curCh ? \`欢迎来到#\${curCh.name}频道的开头。\` : ''); }
function editIntro() {
  const key = curCh ? curCh.id : '_';
  parent.askText('编辑标题下的文字', '支持 ~~删除线~~ 写法', v => { (appData.intro = appData.intro || {})[key] = v; persist(); renderMsgs(); }, introRaw());
}
function renderMsgs() {
  chatMessages.innerHTML = '';
  const intro = document.createElement('div'); intro.className = 'ch-intro';
  intro.innerHTML = kesc(introRaw()).replace(/~~(.+?)~~/g, '<s>$1</s>') || '<span style="color:#bbb">点这里写一句话</span>';
  intro.addEventListener('click', editIntro); chatMessages.appendChild(intro);
  ((appData.msgs || {})[curCh ? curCh.id : '_'] || []).forEach(m => chatMessages.appendChild(msgEl(m)));
  chatInput.placeholder = curCh ? \`给 #\${curCh.name} 发消息\` : '发消息';
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage(img) {
  const text = chatInput.value.trim();
  const m = { t: text, ts: Date.now() };
  if (typeof img === 'string') m.img = img;
  if (!m.t && !m.img) return;
  const key = curCh ? curCh.id : '_';
  (appData.msgs = appData.msgs || {})[key] = (appData.msgs[key] || []).concat([m]).slice(-200);
  persist();
  chatMessages.appendChild(msgEl(m));
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;
}


chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendMessage();
});


/* =========================================================
 * 4. 设置页逻辑
 * ========================================================= */
const mainView = document.getElementById('mainView');
const settingsView = document.getElementById('settingsView');

document.getElementById('openSettingsBtn').addEventListener('click', () => {
  tempData = JSON.parse(JSON.stringify(appData));
  
  document.getElementById('inputUserInfo').value = tempData.userInfo;
  document.getElementById('inputNick').value = tempData.nick || '我';
  document.getElementById('inputNickColor').value = tempData.nickColor || '#e5483f';
  document.getElementById('bgBlur').value = tempData.blur;
  document.getElementById('blurVal').textContent = tempData.blur;
  
  document.getElementById('avatarStatus').classList.remove('show');
  document.getElementById('bgStatus').classList.remove('show');
  document.getElementById('uploadAvatar').value = '';
  document.getElementById('uploadBg').value = '';

  renderEditor();
  updatePreview();
  
  // 重置回第一个 Tab
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.preview-box').forEach(p => p.classList.remove('active'));
  
  document.querySelector('[data-tab="profile"]').classList.add('active');
  document.getElementById('tab-profile').classList.add('active');
  document.getElementById('preview-profile').classList.add('active');

  mainView.style.display = 'none';
  settingsView.classList.add('active');
});

document.getElementById('cancelBtn').addEventListener('click', () => {
  settingsView.classList.remove('active');
  mainView.style.display = 'flex';
});

document.getElementById('saveBtn').addEventListener('click', () => {
  tempData.msgs = appData.msgs; tempData.intro = appData.intro;
  appData = JSON.parse(JSON.stringify(tempData));
  try{parent.kookSave(JSON.stringify(appData))}catch(e){}
  renderMain();
  settingsView.classList.remove('active');
  mainView.style.display = 'flex';
});

// 切换 Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.preview-box').forEach(p => p.classList.remove('active'));
    
    btn.classList.add('active');
    const target = btn.dataset.tab;
    document.getElementById('tab-' + target).classList.add('active');
    document.getElementById('preview-' + target).classList.add('active');
  });
});

// 渲染预览区
function updatePreview() {
  // 1. 个人资料
  const pvA = document.getElementById('pvAvatar');
  pvA.style.backgroundImage = tempData.avatarUrl ? \`url(\${tempData.avatarUrl})\` : 'none';
  document.getElementById('pvInfo').textContent = tempData.userInfo;

  // 2. 频道栏
  const pvTree = document.getElementById('pvTree');
  pvTree.innerHTML = '';
  tempData.tree.forEach(sec => {
    const cat = document.createElement('div');
    cat.className = 'pv-category';
    cat.textContent = sec.category;
    pvTree.appendChild(cat);
    sec.channels.forEach(ch => {
      const c = document.createElement('div');
      c.className = 'pv-channel';
      c.innerHTML = \`<span class="hash">\${ch.type === 'voice' ? '♫' : '#'}</span><span>\${ch.name} (\${onlineCount(ch)}/50)</span>\`;
      pvTree.appendChild(c);
    });
  });

  // 3. 频道页面设置
  const pvBg = document.getElementById('pvBg');
  if (tempData.bgUrl) {
    pvBg.style.backgroundImage = \`url(\${tempData.bgUrl})\`;
  } else {
    pvBg.style.backgroundImage = 'none';
    pvBg.style.backgroundColor = '#ffffff'; 
  }
  pvBg.style.filter = \`blur(\${tempData.blur}px)\`;
  
  document.getElementById('pvInput').textContent = tempData.placeholder || '自定义';
  [['preview-profile', tempData.profileBg], ['preview-channels', tempData.channelBg]].forEach(([id, u]) => {
    const el = document.getElementById(id); el.style.backgroundImage = u ? \`url(\${u})\` : ''; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center';
  });
}

/* =========================================================
 * 5. 表单事件
 * ========================================================= */
document.getElementById('uploadAvatar').addEventListener('change', function(e) { readImg(e.target, u => { tempData.avatarUrl = u; document.getElementById('avatarStatus').classList.add('show'); updatePreview(); }); });

document.getElementById('uploadBg').addEventListener('change', function(e) { readImg(e.target, u => { tempData.bgUrl = u; document.getElementById('bgStatus').classList.add('show'); updatePreview(); }); });

document.getElementById('inputUserInfo').addEventListener('input', e => {
  tempData.userInfo = e.target.value; updatePreview();
});



document.getElementById('bgBlur').addEventListener('input', e => {
  tempData.blur = e.target.value;
  document.getElementById('blurVal').textContent = e.target.value;
  updatePreview();
});

/* =========================================================
 * 6. 频道编辑器渲染
 * ========================================================= */
function renderEditor() {
  const treeEditor = document.getElementById('treeEditor');
  treeEditor.innerHTML = '';
  
  tempData.tree.forEach((section, i) => {
    const catDiv = document.createElement('div');
    catDiv.className = 'edit-cat';
    
    const headDiv = document.createElement('div');
    headDiv.className = 'edit-cat-head';
    headDiv.innerHTML = \`
      <input type="text" class="edit-input" value="\${section.category.replace(/"/g, '&quot;')}" onchange="updateCat(\${i}, this.value)">
      <button class="btn-small" onclick="addChannel(\${i})">+ 频道</button>
      <button class="btn-small btn-del" onclick="delCat(\${i})">删除分类</button>
    \`;
    catDiv.appendChild(headDiv);

    section.channels.forEach((ch, j) => {
      const chDiv = document.createElement('div');
      chDiv.className = 'edit-ch';
      chDiv.innerHTML = \`
        <button class="btn-small" onclick="toggleType(\${i}, \${j})">[\${ch.type === 'voice' ? '语音' : '文字'}]</button>
        <input type="text" class="edit-input" value="\${ch.name.replace(/"/g, '&quot;')}" onchange="updateChName(\${i}, \${j}, this.value)">
        <button class="btn-small" onclick="toggleOnline(\${i}, \${j})">在线 \${onlineCount(ch)}</button>
        <button class="btn-small btn-del" onclick="delCh(\${i}, \${j})">删除</button>
      \`;
      catDiv.appendChild(chDiv);
      if (openOnline && openOnline[0] === i && openOnline[1] === j) {
        const on = document.createElement('div');
        on.style.cssText = 'padding:6px 10px 10px 34px;display:flex;flex-wrap:wrap;gap:10px';
        on.innerHTML = KC.length ? KC.map(c => \`<label style="font-size:13px"><input type="checkbox" \${(ch.online || []).includes(c.id) ? 'checked' : ''} onchange="setOnline(\${i}, \${j}, '\${c.id}', this.checked)"> \${kesc(c.name)}</label>\`).join('') : '<span style="font-size:12px;color:#999">还没有角色</span>';
        catDiv.appendChild(on);
      }
    });

    treeEditor.appendChild(catDiv);
  });
}

window.toggleOnline = (i, j) => { openOnline = (openOnline && openOnline[0] === i && openOnline[1] === j) ? null : [i, j]; renderEditor(); };
window.setOnline = (i, j, id, on) => { const ch = tempData.tree[i].channels[j]; ch.online = (ch.online || []).filter(x => x !== id); if (on && ch.online.length < 50) ch.online.push(id); renderEditor(); updatePreview(); };
window.updateCat = (i, val) => { tempData.tree[i].category = val; updatePreview(); };
window.updateChName = (i, j, val) => { tempData.tree[i].channels[j].name = val; updatePreview(); };
window.toggleType = (i, j) => { 
  let ch = tempData.tree[i].channels[j];
  ch.type = ch.type === 'voice' ? 'text' : 'voice';
  renderEditor(); updatePreview(); 
};
window.delCat = (i) => {
  parent.askOk('确定删除该分类吗？', () => {
    tempData.tree.splice(i, 1); openOnline = null;
    renderEditor(); updatePreview();
  });
};
window.addChannel = (i) => {
  // 新频道默认名字也是“自定义”
  tempData.tree[i].channels.push({ type: 'text', name: '自定义' });
  renderEditor(); updatePreview();
};
window.delCh = (i, j) => {
  tempData.tree[i].channels.splice(j, 1); openOnline = null;
  renderEditor(); updatePreview();
};

document.getElementById('addCatBtn').addEventListener('click', () => {
  // 新分类默认名字也是“自定义”
  tempData.tree.push({ category: '自定义', channels: [] });
  renderEditor(); updatePreview();
});

/* =========================================================
 * 7. 移动端侧边栏
 * ========================================================= */
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('backdrop');
const menuBtn = document.getElementById('menuBtn');

function openSidebar() { sidebar.classList.add('open'); backdrop.classList.add('show'); }
function closeSidebar() { sidebar.classList.remove('open'); backdrop.classList.remove('show'); }

menuBtn.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) closeSidebar();
  else openSidebar();
});
backdrop.addEventListener('click', closeSidebar);

function readImg(inp, cb) {
  const f = inp.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = e => { const im = new Image(); im.onload = () => { const s = Math.min(1, 900 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); cb(cv.toDataURL('image/jpeg', 0.85)); }; im.src = e.target.result; };
  r.readAsDataURL(f);
}
document.getElementById('uploadProfileBg').addEventListener('change', e => readImg(e.target, u => { tempData.profileBg = u; updatePreview(); }));
document.getElementById('uploadChannelBg').addEventListener('change', e => readImg(e.target, u => { tempData.channelBg = u; updatePreview(); }));
document.getElementById('clearProfileBg').addEventListener('click', () => { tempData.profileBg = ''; updatePreview(); });
document.getElementById('clearChannelBg').addEventListener('click', () => { tempData.channelBg = ''; updatePreview(); });
document.getElementById('inputNick').addEventListener('input', e => { tempData.nick = e.target.value; });
document.getElementById('inputNickColor').addEventListener('input', e => { tempData.nickColor = e.target.value; });
document.getElementById('plusBtn').addEventListener('click', () => document.getElementById('chatImg').click());
document.getElementById('chatImg').addEventListener('change', e => readImg(e.target, u => sendMessage(u)));

renderMain();
<\/script>

</body>
</html>`;
async function kookLoad(){try{const b=await mget("kookdata");return b?JSON.parse(await b.text()):null}catch(e){return null}}
function kookSave(j){try{mput("kookdata",new Blob([j],{type:"application/json"}))}catch(e){}}
function vKook(){setTimeout(async()=>{const a=document.getElementById("app"),w=document.getElementById("kookw");if(a){a.style.background="#fff";if(w)w.style.top=(parseFloat(getComputedStyle(a).paddingTop)||0)+"px"}const f=document.getElementById("kookf");if(!f||f.dataset.on)return;f.dataset.on="1";const saved=await kookLoad(),char=(S.chars||[]).map(c=>({id:c.id,name:dn(c)})),list=[{id:"user",name:(S.user&&S.user.name)||"我"}].concat(char),js=x=>JSON.stringify(x).replace(/</g,"\\u003c");f.onload=()=>{try{const d=f.contentDocument;i18nPass(d.body);new MutationObserver(()=>requestAnimationFrame(()=>i18nPass(d.body))).observe(d.body,{childList:true,subtree:true,characterData:true})}catch(e){}};f.srcdoc=KOOK_HTML.replace("<script>","<script>window.KOOK_CHARS="+js(list)+";window.KOOK_SAVED="+js(saved)+";<\/script><script>")},0);
 return `<div id="kookw" style="position:absolute;left:0;right:0;top:46px;bottom:env(safe-area-inset-bottom,0px);background:#fff"><iframe id="kookf" style="position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff"></iframe><div style="position:absolute;left:0;top:0;bottom:0;width:18px;z-index:5"></div></div>`}
/* ===== 剧场（原样嵌入，接入小手机的文本 API 和角色卡）===== */

async function theaterLoad(){try{const b=await mget("theater");return b?JSON.parse(await b.text()):null}catch(e){return null}}
function cardPickHtml(ids){
 const l = (typeof cardsForUser === "function" ? cardsForUser() : (S.cards||[]));
 return l.map(cd => `<label style="display:flex;gap:8px;align-items:center;font-size:14px;padding:4px 0"><input type="checkbox" value="${esc(cd.id)}" ${(ids||[]).indexOf(cd.id)>=0?"checked":""}> ${esc(cd.name)}</label>`).join("") || '<div style="color:#999;font-size:13px">还没有角色卡</div>';
}

/* ==================== 剧本（原生页面，可右滑退出） ==================== */
let SB=null,SBUSY=false;
function storyState(){if(!S.story||typeof S.story!=="object")S.story={books:[],cur:""};if(!Array.isArray(S.story.books))S.story.books=[];return S.story}
function storyBook(id){const st=storyState();return st.books.find(b=>b.id===(id||st.cur))||null}
function storyCast(b){const picked=(b.cardIds||[]).map(id=>(S.cards||[]).find(c=>c.id===id)).filter(Boolean);if(picked.length)return picked.map(c=>c.name+"（"+String(c.core||c.personality||c.title||"").replace(/\s+/g," ").slice(0,160)+"）").join("；");return (b.chars||[]).map(c=>c.name+"（"+c.desc+"）").join("；")}
function storyPrompt(b){return "你现在是一个互动小说生成器。以第二人称（“你”）描写主角的行动与环境，并扮演其他角色与主角对话。\n【标题】"+(b.title||"")+"\n【地点】"+(b.place||"未指定")+"\n【时间/氛围】"+(b.time||"未指定")+"\n【背景设定】"+(b.background||"")+"\n【登场角色】"+storyCast(b)+"\n\n【语言】角色对白按各自语言（中文角色说中文，日语角色说日语）；叙述与旁白用中文。\n\n【输出要求】\n1. 使用极简、克制的白描，带文学感。\n2. 每次输出 2-4 段，不要长篇。\n3. 角色说话直接写引号对白。\n4. 结尾留悬念或动作，引导玩家继续。\n5. 不要写“你输入了”“故事如下”这类废话，直接写正文。"}
function storyNew(){const st=storyState();const b={id:"st"+Date.now().toString(36),title:"未命名剧本",intro:"在这里写下扉页引言。",place:"",time:"",background:"在这里写剧情背景……",cardIds:[],chars:[],history:[]};st.books.unshift(b);st.cur=b.id;save();SB=clone(b);go("storyedit")}
function storyOpen(id){storyState().cur=id;save();go("storycover")}
function storyEditOpen(){const b=storyBook();if(!b)return go("story");SB=clone(b);go("storyedit")}
function storySaveEdit(){const b=storyBook();if(!b||!SB)return go("story");b.title=SB.title||"未命名剧本";b.intro=SB.intro||"";b.place=SB.place||"";b.time=SB.time||"";b.background=SB.background||"";const ck=document.querySelectorAll('#c-cards input:checked');b.cardIds=Array.from(ck).map(x=>x.value);b.chars=SB.chars||[];save();SB=null;go("storycover")}
function storyDel(){const b=storyBook();if(!b)return;askOk("删除这个剧本？",()=>{const st=storyState();st.books=st.books.filter(x=>x.id!==b.id);st.cur=(st.books[0]||{}).id||"";save();go("story")})}
async function storyGo(open){const b=storyBook();if(!b)return;if(SBUSY)return;if(!textReady())return toast("请先配置文本 API");SBUSY=true;render();
 try{const msgs=(b.history||[]).slice(-14).map(m=>({role:m.role,content:m.content}));const out=await callAI(storyPrompt(b),msgs,"剧本",900,(function(){const cd=(b.cardIds||[]).map(x=>(S.cards||[]).find(c=>c.id===x)).filter(Boolean)[0];const ch=cd&&(S.chars||[]).find(x=>x.id===cd.charId||x.cardId===cd.id);return ch?memKey(ch):undefined})());if(out)b.history.push({role:"assistant",content:out});save()}catch(e){toast("生成失败："+String(e&&e.message||e).slice(0,40))}
 SBUSY=false;render()}
function storyStart(){const b=storyBook();if(!b)return go("story");if(!(b.history||[]).length)b.history.push({role:"user",content:"（剧情开始，请写开场）"});save();go("storyplay");if(!(b.history||[]).some(m=>m.role==="assistant"))storyGo(true)}
function storySend(){const b=storyBook(),i=$("#stin");if(!b||!i)return;const t=i.value.trim();if(!t||SBUSY)return;i.value="";b.history.push({role:"user",content:t});save();if(V.n!=="storyplay")go("storyplay");else render();storyGo()}
function storyUndo(){const b=storyBook();if(!b||SBUSY)return;while((b.history||[]).length&&b.history[b.history.length-1].role==="assistant")b.history.pop();if(b.history.length)b.history.pop();save();render()}
async function storyMigrate(){
 try{
  if(S.story&&Array.isArray(S.story.books)&&S.story.books.length)return;
  const old=await theaterLoad();
  if(old&&Array.isArray(old.books)&&old.books.length){
   S.story={cur:"",books:old.books.map(b=>({id:b.id||("st"+Math.random().toString(36).slice(2,8)),title:b.title||"未命名剧本",intro:b.intro||"",place:b.place||"",time:b.time||"",background:b.background||"",cardIds:b.cardIds||[],chars:b.chars||[],history:b.history||[]}))};
   save();
  }
 }catch(e){}
}
function vFeed(){
 const items=[];
 (wbData().posts||[]).forEach(x=>{const w=String(x.who||"");const c=(w.indexOf("c:")===0)?S.chars.find(y=>y.id===w.slice(2)):null;items.push({ts:x.ts||0,who:c||{name:wbName(x),emoji:"🎮"},text:x.text||"[图片]"})});
 items.sort((a,b)=>b.ts-a.ts);
 const rows=items.slice(0,40).map(it=>'<div class="row" style="cursor:default"><div style="display:flex;gap:12px;align-items:flex-start">'+av(it.who,40)+'<div class="t"><b>'+esc(dn(it.who))+'</b><span>'+esc(String(it.text).slice(0,80))+'</span></div></div></div>').join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有好友动态</span></div>';
 return nav("","动态","","")+'<div class="body set"><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>好友动态</b><span>来自角色在 X / Instagram 的发言</span></div></div></div><div class="grp">'+rows+'</div><div style="height:16px"></div></div>'+ltTabs("feed",1);
}
function vStory(){const st=storyState();const rows=st.books.map(b=>`<div class="row" onclick="storyOpen('${b.id}')"><div class="t"><b>${esc(b.title||"未命名剧本")}</b><span>${esc([b.place,b.time].filter(Boolean).join(" · ")||"未设定地点")}</span></div><span class="chev">${I.chev}</span></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有剧目，点右上角「新增」</span></div>';
 return nav(I.back+" 桌面","剧本","新增","go('home')","storyNew()")+`<div class="body set"><div class="gh">剧目</div><div class="grp">${rows}</div><div class="gf">点剧目进封面，再进设定或开始演绎。从屏幕左侧向右滑可随时回到桌面。</div><div style="height:40px"></div></div>`}
function vStoryCover(){const b=storyBook();if(!b)return go("story");
 return nav("返回","封面","设定","go('story')","storyEditOpen()")+`<div class="body set"><div class="pcard"><h3>${esc(b.title||"未命名剧本")}</h3><p class="hint">${esc(b.intro||"")}</p></div><div class="grp"><div class="row" onclick="storyStart()"><div class="t"><b>开始演绎</b><span>${(b.history||[]).length?"继续上次的情节":"从这里进入故事"}</span></div><span class="chev">${I.chev}</span></div></div><div class="gf">地点：${esc(b.place||"未指定")}　时间：${esc(b.time||"未指定")}</div><div style="height:40px"></div></div>`}
function vStoryPlay(){const b=storyBook();if(!b)return go("story");const rows=(b.history||[]).map(m=>m.role==="user"?`<div class="mr user"><div class="m user">${esc(m.content)}</div></div>`:`<div class="mr"><div class="m char">${esc(m.content)}</div></div>`).join("");
 return nav(I.back+" 封面",esc(b.title||"剧本"),"回退","go('storycover')","storyUndo()")+`<div class="body" style="padding:12px 16px;background:var(--bg);display:flex;flex-direction:column;gap:6px">${rows||'<div class="hint">下面说一句你的行动，开始剧情。</div>'}${SBUSY?'<div class="hint">生成中…</div>':""}</div><div class="bar" style="flex:none"><input id="stin" placeholder="你要怎么做？" onkeydown="if(event.key==='Enter')storySend()"><button onclick="storySend()">行动</button></div>`}
function vStoryEdit(){const b=SB;if(!b)return go("story");
 return nav("取消","剧本设定","保存","go('storycover')","storySaveEdit()")+`<div class="body set">
 <div class="pcard"><h3>书名</h3><input class="f" value="${esc(b.title||"")}" oninput="SB.title=this.value"></div>
 <div class="pcard"><h3>扉页引言</h3><textarea rows="3" oninput="SB.intro=this.value">${esc(b.intro||"")}</textarea></div>
 <div class="gh">地点</div><div class="grp"><input class="f" placeholder="例如：雨夜的咖啡馆" value="${esc(b.place||"")}" oninput="SB.place=this.value"></div>
 <div class="gh">时间 / 氛围</div><div class="grp"><input class="f" placeholder="例如：深夜 · 微雨" value="${esc(b.time||"")}" oninput="SB.time=this.value"></div>
 <div class="gh">剧情背景</div><div class="grp"><textarea class="f" rows="6" placeholder="故事背景与主角设定…" oninput="SB.background=this.value">${esc(b.background||"")}</textarea></div>
 <div class="gh">登场角色（从角色卡多选）</div><div class="grp" id="c-cards">${cardPickHtml(b.cardIds||[])}</div>
 <div class="grp"><div class="row danger" onclick="storyDel()">删除这个剧本</div></div><div style="height:40px"></div></div>`}

/* ===== 设置 → 美化（重做）===== */
function homeInner(){const dk=(S.ui.dock||[]).filter(id=>id!=="date"),lay=(S.ui.layout||[]).filter(o=>!(o.k==="app"&&o.id==="date"));return `<div class="home" style="color:${homeCol()}">${homePagesHTML(lay)}<div class="dockwrap"><div class="dock ${dk.length?"":"empty"}">${dk.map(dockAppHTML).join("")}</div></div></div>`}
function lkPv(){const U=S.ui,w=U.img?`url('${U.img}') center/cover`:(WALLS[U.wall]||WALLS[0]).c;
 setTimeout(()=>{const p=document.getElementById("lkpv");if(!p)return;p.style.transform="scale(1)";try{fitHomeIcons()}catch(e){}p.style.transform="scale(.34)"},40);
 return `<div style="flex:none;width:134px;height:276px;margin:8px auto 4px;overflow:hidden;position:relative;background:${w}"><div id="lkpv" style="position:absolute;left:0;top:0;width:390px;height:810px;transform-origin:0 0;transform:scale(1);pointer-events:none;display:flex;flex-direction:column;padding-top:46px;box-sizing:border-box;color:#fff">${homeInner()}</div></div><div style="flex:none;text-align:center;font-size:calc(11px * var(--fs,1));color:var(--tx2);padding-bottom:6px;border-bottom:1px solid var(--line)">桌面实时预览</div>`}
const lkNav=(t,back)=>nav(I.back+" "+(back||"美化"),t,"","go('"+(back?"set":"look")+"')");
const lkRow=(t,sub,go)=>`<div class="row" onclick="go('${go}')"><div class="t"><b>${t}</b><span>${sub}</span></div><span class="chev">${I.chev}</span></div>`;
function lkStrip(fn){const h=fn();const a=h.indexOf('<div class="body set">');if(a<0)return h;const s=a+'<div class="body set">'.length,e=h.lastIndexOf('</div>');return e>s?h.slice(s,e):h}
const LK_TABS=[["desk","桌面"],["mode","显示"],["feel","质感"],["wid","小组件"]];
function lkTabBar(){const cur=V.lktab||"desk";return '<div class="lkchips">'+LK_TABS.map(t=>'<button class="lkchip '+(cur===t[0]?"on":"")+'" onclick="lkGo(\''+t[0]+'\')">'+t[1]+'</button>').join("")+'</div>'}
function lkBodyFor(k){
 if(k==="mode")return lkStrip(vLkMode);
 if(k==="feel")return '<div class="gh">玻璃效果</div>'+lkStrip(vLkGlass)+'<div class="gh">字体与排版</div>'+lkStrip(vLkFont);
 if(k==="wid")return lkStrip(vLkWid);
 return lkStrip(vLkWall)+'<div class="gh">App 图标</div>'+lkStrip(vLkIcon);
}
function lkGo(k){V={n:"look",lktab:k};render()}
let FABD=null,FABT=0;
function lkFabStyle(){const f=S.ui.fab||{};let st="";
 if(f.img)st+="background-image:url("+JSON.stringify(f.img)+");background-size:cover;background-position:center;";
 else st+="background:var(--blue);";
 if(typeof f.x==="number"&&typeof f.y==="number")st+="left:"+f.x+"px;top:"+f.y+"px;right:auto;bottom:auto;";
 else st+="right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);";
 return st}
function lkPreviewBtn(){const f=S.ui.fab||{};
 return '<button class="lkfab" style="'+lkFabStyle()+'" onpointerdown="fabDown(event)" onpointermove="fabMove(event)" onpointerup="fabUp(event)">'+(f.img?"":sv('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>'))+'</button><input id="fabfile" type="file" accept="image/*" hidden onchange="upFabImg(this)">'}
function fabDown(e){const el=e.currentTarget;clearTimeout(FABT);FABD={el:el,x:e.clientX,y:e.clientY,sx:el.offsetLeft,sy:el.offsetTop,moved:false};try{el.setPointerCapture(e.pointerId)}catch(_){}
 FABT=setTimeout(()=>{if(FABD&&!FABD.moved){const d=FABD;FABD=null;fabMenu(d.el)}},600)}
function fabMove(e){if(!FABD)return;const dx=e.clientX-FABD.x,dy=e.clientY-FABD.y;
 if(Math.abs(dx)>6||Math.abs(dy)>6)FABD.moved=true;
 if(!FABD.moved)return;clearTimeout(FABT);
 const el=FABD.el;el.style.left=(FABD.sx+dx)+"px";el.style.top=(FABD.sy+dy)+"px";el.style.right="auto";el.style.bottom="auto"}
function fabUp(e){clearTimeout(FABT);if(!FABD)return;const d=FABD;FABD=null;
 if(!d.moved){V.lkpv=!V.lkpv;render();return}
 const ph=document.getElementById("phone"),w=ph?ph.clientWidth:360,h=ph?ph.clientHeight:720;
 const x=Math.max(4,Math.min(w-56,d.el.offsetLeft)),y=Math.max(60,Math.min(h-56,d.el.offsetTop));
 S.ui.fab=S.ui.fab||{};S.ui.fab.x=x;S.ui.fab.y=y;save()}
function fabMenu(){sheetMenu([["从相册选择图片",function(){var i=document.getElementById("fabfile");if(i)i.click()}],["输入图片链接",function(){fabUrl()}],["恢复默认样式",function(){S.ui.fab={};save();render();toast("已恢复默认")}] ])}
function fabUrl(){askText("悬浮球图片链接","https://…",function(v){const u=String(v||"").trim();if(!/^https?:\/\//i.test(u))return toast("请输入 http 开头的图片网址");S.ui.fab=S.ui.fab||{};S.ui.fab.img=u;save();render()},(S.ui.fab&&S.ui.fab.img)||"")}
function upFabImg(inp){const f=inp.files&&inp.files[0];if(!f)return;crop(f,240,240,.9,function(u){S.ui.fab=S.ui.fab||{};S.ui.fab.img=u;save();render()})}
function lkPreviewLayer(){if(!V.lkpv)return "";return '<div class="lkpvmask" onclick="V.lkpv=0;render()"><div class="lkpvcard" onclick="event.stopPropagation()">'+lkPv()+'<button class="lkpvx" onclick="V.lkpv=0;render()">关闭预览</button></div></div>'}
function vLook(){return lkNav("美化","设置")+lkTabBar()+'<div class="body set">'+lkBodyFor(V.lktab||"desk")+'<div style="height:84px"></div></div>'+lkPreviewBtn()+lkPreviewLayer()}
function lkWallUrl(){const v=(document.getElementById("lkwu")||{}).value||"";if(!/^https?:\/\//i.test(v.trim()))return toast("请输入以 http 开头的图片网址");S.ui.img=v.trim();save();render()}
function lkWallAskUrl(){askText("图片网址","https://…",v=>{const u=String(v||"").trim();if(!/^https?:\/\//i.test(u))return toast("请输入 http 开头的图片网址");S.ui.img=u;save();render()},(S.ui.img&&/^https?:/.test(S.ui.img))?S.ui.img:"")}
function lkFontAskUrl(){askText("字体文件网址","https://…",v=>{const u=String(v||"").trim();if(!/^https?:\/\//i.test(u))return toast("请输入 http 开头的字体网址");S.lt=S.lt||{};S.lt.fontUrl=u;S.lt.fontName=u.split("/").pop().split("?")[0].slice(0,40);mdel("font").then(()=>{save();ltFontLoad();render();toast("字体已应用（需要该网址允许跨域访问）")})},(S.lt&&S.lt.fontUrl)||"")}
function vLkWall(){const U=S.ui;return lkNav("壁纸")+lkPv()+`<div class="body set">
 <div class="gh">壁纸</div><div class="grp" style="display:flex;gap:8px;padding:12px;flex-wrap:wrap"><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="$('#wf').click()">从本地上传</button><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="lkWallAskUrl()">用图片网址</button>${U.img?`<button class="pill danger" onclick="S.ui.img=null;save();render()">清除壁纸</button>`:""}</div><input id="wf" type="file" accept="image/*" hidden onchange="upWall(this)">
 <div class="gh">主屏状态栏文字颜色</div><div class="grp" style="display:flex;gap:8px;padding:12px 14px">${[["auto","自动"],["light","白色"],["dark","黑色"]].map(x=>ltChip(x[1],U.sb===x[0],`S.ui.sb='${x[0]}';save();applyUI();render()`)).join("")}</div><div class="gf">壁纸会铺满整个屏幕，包括状态栏后面。</div><div style="height:40px"></div></div>`}
function vLkGlass(){const U=S.ui,P=[["glassFrost","磨砂感",0,50,30,"px","setGlassFrost(this.value)","数值越大，背景模糊越强。"],["glassTrans","透明度",0,100,65,"%","setGlassTrans(this.value)","数值越大，玻璃越透明。"],["glassRefract","折射偏移",0,60,14,"px","setGlassArg('glassRefract',this.value)","主要作用于边缘，数值越大折射越强。"],["glassHighlight","高光轮廓",0,100,60,"%","setGlassArg('glassHighlight',this.value)","数值越大，边缘高光越亮。"],["glassShadow","阴影范围",0,60,24,"px","setGlassArg('glassShadow',this.value)","数值越大，边缘阴影越明显。"]];
 return lkNav("液态玻璃")+lkPv()+`<div class="body set"><div class="grp"><div class="row" onclick="toggleGlass()"><div class="t"><b>液态玻璃</b><span>仿 iOS 半透明折射、边缘高光和模糊</span></div><div class="sw ${U.glass?"on":""}"></div></div></div><div class="gf">仅作用于 Dock、小组件和 App 图标，不会改变聊天气泡。</div>${U.glass?`<div class="gh">玻璃参数</div><div class="grp" style="padding:8px 0">${P.map(p=>{const v=Math.round(U[p[0]]??p[4]);return `<div class="prrow"><span>${p[1]}</span><b class="prval" id="${p[0]}Val">${v}${p[5]}</b></div><input class="prrange" type="range" min="${p[2]}" max="${p[3]}" step="1" value="${v}" oninput="${p[6]}"><div class="prnote">${p[7]}</div>`}).join("")}</div>`:""}<div style="height:40px"></div></div>`}
function vLkWid(){return lkNav("小组件")+lkPv()+`<div class="body set"><div class="grp"><div class="row" onclick="go('lbeau',{lsub:'widget'})"><div class="t"><b>聊天小组件</b><span>聊天界面预览、背景色与显示对象</span></div><span class="chev">${I.chev}</span></div>${lkRow("天气小组件","城市、角色与背景","weatherset")}${lkRow("资料卡小组件","4×4 头像、昵称、简介与配色","pfset")}${lkRow("时钟小组件","自定义背景图","lkclock")}${lkRow("相册小组件","自定义背景图","lkphoto")}</div><div style="height:40px"></div></div>`}
function lkWidBg(k,t){const has=S.widgetBg&&S.widgetBg[k];return lkNav(t,"小组件").replace("go('set')","go('lkwid')")+lkPv()+`<div class="body set"><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>背景图</b><span>${has?"已自定义":"未设置"}</span></div></div><div style="display:flex;gap:8px;padding:12px;flex-wrap:wrap"><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="$('#wbg${k}').click()">上传背景图</button>${has?`<button class="pill danger" onclick="delete S.widgetBg.${k};save();render()">清除背景图</button>`:""}</div></div><input id="wbg${k}" type="file" accept="image/*" hidden onchange="upWidgetBg(this,'${k}')"><div style="height:40px"></div></div>`}
function vLkClock(){return lkWidBg("clock","时钟小组件")}
function vLkPhoto(){return lkWidBg("photos","相册小组件")}
function lkFontUrl(){const v=((document.getElementById("lkfu")||{}).value||"").trim();if(!/^https?:\/\//i.test(v))return toast("请输入以 http 开头的字体文件网址");S.lt=S.lt||{};S.lt.fontUrl=v;S.lt.fontName=v.split("/").pop().split("?")[0].slice(0,40);mdel("font").then(()=>{save();ltFontLoad();render();toast("字体已应用（需要该网址允许跨域访问）")})}
function vLkFont(){const U=S.ui,fs=Math.round((U.fs||1)*100);return lkNav("字体")+lkPv()+`<div class="body set"><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>粗体字体</b><span>加重全机文字字重</span></div><div class="sw ${U.bold?"on":""}" onclick="S.ui.bold=!S.ui.bold;save();applyUI();render()"></div></div></div>
 <div class="gh">字体大小</div><div class="grp" style="padding:10px 0"><div class="prrow"><div class="l"><b>系统字体大小</b><span>影响全机文字，图标与布局不变</span></div><b class="prval" id="fsVal">${fs}%</b></div><input class="prrange" type="range" min="85" max="130" step="5" value="${fs}" oninput="setFS(this.value)"></div>
 <div class="gh">系统字体</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>当前字体</b><span>${esc((S.lt&&S.lt.fontName)||"系统默认")}</span></div></div><div style="display:flex;gap:8px;padding:12px;flex-wrap:wrap"><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="$('#ltfont').click()">本地上传字体</button><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="lkFontAskUrl()">用字体网址</button>${S.lt&&S.lt.fontName?`<button class="pill danger" onclick="ltFontClear()">恢复默认</button>`:""}</div></div><input id="ltfont" type="file" accept=".ttf,.otf,.woff,.woff2,font/*" hidden onchange="ltFontUp(this)"><div class="gf">字体会应用到整个小手机。网址字体需要对方服务器允许跨域，否则请下载后本地上传。</div><div style="text-align:center;padding:16px;font-size:20px">字体预览 Aa 你好 こんにちは</div><div style="height:40px"></div></div>`}
function vLkMode(){const U=S.ui;return lkNav("显示模式")+lkPv()+`<div class="body set"><div class="gh">显示模式</div><div class="grp" style="display:flex;gap:8px;padding:12px 14px">${[["auto","跟随系统"],["light","浅色"],["dark","深色"]].map(x=>ltChip(x[1],U.mode===x[0],`S.ui.mode='${x[0]}';save();applyUI();render()`)).join("")}</div>
 <div class="gh">主题色</div><div class="grp" style="display:flex;gap:14px;padding:14px;flex-wrap:wrap">${THEMES.map((t,i)=>`<div onclick="S.ui.theme=${i};S.ui.themeHex='';save();applyUI();render()" style="text-align:center;font-size:calc(11px * var(--fs,1));color:var(--tx2)"><div style="width:44px;height:44px;border-radius:50%;margin-bottom:4px;background:linear-gradient(135deg,${t.a} 50%,${t.b} 50%);box-shadow:0 0 0 ${U.theme===i?2:0}px var(--card),0 0 0 ${U.theme===i?4:0}px ${t.a}"></div>${t.n}</div>`).join("")}</div>
 <div class="gh">自定义主题色</div><div class="grp"><input class="f" placeholder="#000000" value="${esc(U.themeHex||"")}" oninput="S.ui.themeHex=this.value;save();applyUI()"></div><div class="gf">主题色会同时改变按钮、标签栏和我发出的气泡颜色。</div><div style="height:40px"></div></div>`}
function vLkIcon(){return lkNav("App 图标")+lkPv()+`<div class="body set"><div class="grp">${["list","qq","wb","xhs","circle","today","cal","book","suki","diary","music","map","oracle","kook","theater","set"].map(id=>`<div class="row" onclick="pickAppIcon('${id}')"><div class="t"><b>${appLabel(id)}</b><span>${S.ui.icons[id]?"自定义图标 · 点击更换":"点击上传图片替换图标"}</span></div><span style="display:flex;align-items:center;gap:10px">${S.ui.icons[id]?`<span onclick="event.stopPropagation();clearAppIcon('${id}')" style="font-size:calc(12px * var(--fs,1));color:#ff3b30">移除</span>`:""}<span class="iconprev">${appIcon(id)}</span>${I.chev}</span></div>`).join("")}</div><input id="appIconFile" type="file" accept="image/*" hidden onchange="upAppIcon(this)"><div style="height:40px"></div></div>`}
function newCard(){EC=defaultCard();EC.id="card"+Date.now();go("cedit",{isNew:1})}
function editCard(id){const c=(S.cards||[]).find(x=>x.id===id);if(!c)return;EC=clone(c);go("cedit",{id})}
function saveCard(){if(!EC)return;if(!String(EC.name||"").trim())EC.name="未命名角色";if(EC.charId)S.cards.forEach(x=>{if(x.id!==EC.id&&x.charId===EC.charId)x.charId=""});const i=S.cards.findIndex(x=>x.id===EC.id);if(i>=0)S.cards[i]=EC;else S.cards.push(EC);save();EC=null;go("cards")}
function delCard(){if(askGuard("删除这张角色卡？",delCard,arguments))return;if(!EC||!confirm("删除这张角色卡？"))return;const id=EC.id,char=S.chars.find(x=>x.id===EC.charId);S.cards=S.cards.filter(x=>x.id!==id);if(char&&char.line===false)S.chars=S.chars.filter(x=>x!==char);(S.users||[]).forEach(u=>{u.roles=(u.roles||[]).filter(r=>r.cardId!==id)});(S.dates||[]).forEach(d=>{d.cards=(d.cards||[]).filter(x=>x!==id)});EC=null;save();go("cards")}
function cardCoreCompose(c){const parts=[];const add=(l,v)=>{const t=String(v||"").trim();if(t)parts.push(l+"："+t)};add("名字/称号",[c.name,c.title].filter(Boolean).join(" / "));add("身高与外貌",c.appearance);add("性格特征",c.personality);add("核心动机",c.motivation);add("核心恐惧",c.fear);add("说话风格",c.speechStyle);add("常用口头禅",c.catchphrases);add("绝对禁用词",c.bannedWords);add("绝对防圣母",c.antiMary);add("绝对防诱导",c.antiInduce);add("逻辑反击",c.logicPushback);add("日常作息",c.routine);return parts.join("\n")}
function cardImport(inp){const f=inp.files&&inp.files[0];if(!f||!EC)return;const r=new FileReader();r.onload=()=>{const s=String(r.result||"");let used=false;try{const d=JSON.parse(s);if(d&&typeof d==="object"&&!Array.isArray(d)){["name","title","core","firstMessage","examples","phone","xId","igId","city","routine","logicChain","appearance","personality","motivation","fear","speechStyle","catchphrases","bannedWords","antiMary","antiInduce","logicPushback"].forEach(k=>{if(typeof d[k]==="string")EC[k]=d[k]});if(typeof d.core!=="string"&&!d.core)EC.core=cardCoreCompose(d);used=true}}catch(e){}if(!used)EC.core=s;if(!String(EC.title||"").trim())EC.title=String(f.name||"").replace(/\.[^.]+$/,"");render();toast("已导入")};r.readAsText(f);inp.value=""}
function vCEdit(){
 const c=EC;if(!c)return go("cards");
 return nav("取消",V.isNew?"新角色卡":"编辑角色卡","完成","go('cards')","saveCard()")+`<div class="body set">
 <div class="pcard"><h3>角色名</h3><input class="f" placeholder="如：小春" value="${esc(c.name)}" oninput="EC.name=this.value"></div>

 <div class="gh">账号（加好友用）</div><div class="grp"><div class="row" style="cursor:default;display:flex;gap:10px;align-items:center"><span style="width:52px;color:var(--tx2);font-size:13px">手机号</span><input class="f" style="flex:1" placeholder="10000001" value="${esc(c.phone||"")}" oninput="EC.phone=this.value"></div><div class="row" style="cursor:default;display:flex;gap:10px;align-items:center"><span style="width:52px;color:var(--tx2);font-size:13px">QQ号</span><input class="f" style="flex:1" placeholder="12345678" value="${esc(c.qq||"")}" oninput="EC.qq=this.value"></div></div><div class="gh">微博</div><div class="grp"><div class="row" style="cursor:default;display:flex;gap:10px;align-items:center"><span style="width:52px;color:var(--tx2);font-size:13px">微博名</span><input class="f" style="flex:1" placeholder="留空则用本名" value="${esc(c.pubName||"")}" oninput="EC.pubName=this.value"></div></div><div class="gh">核心角色设定</div>
 <div class="pcard"><textarea rows="7" placeholder="身高外貌、性格、动机、恐惧、说话风格、口头禅、禁用词、行为底线、日常作息…都写在这里" oninput="EC.core=this.value">${esc(c.core||"")}</textarea>
  <div style="display:flex;gap:8px;padding:12px 0 0"><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="$('#cardimp').click()">导入文件</button><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="EC.core='';render()">清空</button></div>
  <input id="cardimp" type="file" accept=".txt,.md,.json,text/plain,application/json" hidden onchange="cardImport(this)">
 </div>
 <div class="gh">联系方式（由角色卡决定，去角色卡里改）</div><div class="grp"><input class="f" placeholder="X 账号名，如 haru_kyoto" value="${esc(c.xId||"")}" oninput="EC.xId=this.value"><input class="f" placeholder="Instagram 账号名" value="${esc(c.igId||"")}" oninput="EC.igId=this.value"></div>
 <div class="gh">地理位置</div><div class="grp"><input class="f" placeholder="城市 / 地点，例如：京都" value="${esc(c.city||"")}" oninput="EC.city=this.value"><div style="display:flex;gap:8px;padding:8px 12px"><input class="f" placeholder="纬度" value="${esc(c.lat||"")}" oninput="EC.lat=this.value"><input class="f" placeholder="经度" value="${esc(c.lng||"")}" oninput="EC.lng=this.value"></div></div>
 ${V.isNew?"":'<div class="grp"><div class="row danger" onclick="delCard()">删除这张角色卡</div></div>'}<div style="height:40px"></div></div>`;
}
function vUsers(){
 const list=S.users||[],act=activeUser();
 return nav(I.back+" 设置","用户卡","新增","go('set')","newUser()")+`<div class="body set">
 <div class="gh">用户卡列表</div><div class="grp">${list.map(u=>`<div class="row" onclick="editUser('${u.id}')"><div style="display:flex;gap:12px;align-items:center;min-width:0">${av({name:u.name,img:u.img,emoji:u.emoji||"🪪",bg:BG[hash(u.id)%BG.length]},38)}<div class="t"><b>${esc(u.name)}${u.id===S.activeUser?'<span class="badge">当前</span>':""}</b><span>${esc(u.social||u.genderAge||"未填写身份")}</span></div></div><span class="chev">${I.chev}</span></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有用户卡</span></div>'}<div class="row" onclick="newUser()"><b style="font-weight:400;color:var(--blue)">添加用户卡</b></div></div>
 <div class="gf">当前账户由「个人资料 → 切换账户」管理；这里只编辑用户卡。关联的角色卡才会出现在该账户的 App 中。</div><div style="height:40px"></div></div>`;
}function upCharX(inp){const f=inp.files&&inp.files[0];if(!f||!D)return;crop(f,640,640,.9,u=>{D.imgX=u;render()})}
function upCharIG(inp){const f=inp.files&&inp.files[0];if(!f||!D)return;crop(f,640,640,.9,u=>{D.imgIG=u;render()})}
function upUserX(inp){const f=inp.files&&inp.files[0];if(!f)return;crop(f,640,640,.9,u=>{S.user.imgX=u;const a=activeUser();if(a){a.imgX=u}save();render()})}
function upUserIG(inp){const f=inp.files&&inp.files[0];if(!f)return;crop(f,640,640,.9,u=>{S.user.imgIG=u;const a=activeUser();if(a){a.imgIG=u}save();render()})}
function upUserAvatar(inp){const f=inp.files&&inp.files[0];if(!f||!EU)return;crop(f,640,640,.9,u=>{EU.img=u;const rec=(S.users||[]).find(x=>x.id===EU.id);if(rec)rec.img=u;if(EU.id===S.activeUser)S.user.img=u;save();render()})}
function addUserRole(){if(!EU)return;EU.roles=EU.roles||[];EU.roles.push({cardId:(S.cards[0]||{}).id||"",rel:""});render()}
function newUser(){EU={id:"user"+Date.now(),name:S.user.name||"我",profile:"",genderAge:"",appearance:"",social:"",relation:"与{{bot}}是相识的人",abilities:""};go("uedit",{isNew:1})}
function editUser(id){const u=(S.users||[]).find(x=>x.id===id);if(!u)return;EU=clone(u);go("uedit",{id})}
function saveUser(){if(!EU)return;if(!String(EU.name||"").trim())EU.name="未命名";const i=S.users.findIndex(x=>x.id===EU.id);if(i>=0)S.users[i]=EU;else S.users.push(EU);if(!S.activeUser)S.activeUser=EU.id;if(EU.id===S.activeUser){S.user.name=EU.name||S.user.name;if(EU.img!==undefined)S.user.img=EU.img}save();EU=null;go("users")}
function delUser(){if(askGuard("删除这张用户卡？",delUser,arguments))return;if(!EU||!confirm("删除这张用户卡？"))return;S.users=S.users.filter(x=>x.id!==EU.id);if(S.activeUser===EU.id)S.activeUser=(S.users[0]||{}).id||"";save();EU=null;go("users")}
function vUEdit(){
 const u=EU;if(!u)return go("users");
 return nav("取消",V.isNew?"新用户卡":"编辑用户卡","完成","go('users')","saveUser()")+`<div class="body set">
 <div class="pcard"><h3>名字 / 称呼</h3><input class="f" placeholder="如：小野寺遥" value="${esc(u.name)}" oninput="EU.name=this.value"></div>
 <div class="gh">身份设定</div>
 <div class="pcard"><textarea rows="12" placeholder="性别年龄、外貌特征、职业身份、与角色的关系、能力与限制…都写在这里" oninput="EU.profile=this.value">${esc(u.profile||"")}</textarea>
  <div style="display:flex;gap:8px;padding:12px 0 0"><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="$('#uimp').click()">导入文件</button><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="EU.profile='';render()">清空</button></div>
  <input id="uimp" type="file" accept=".txt,.md,.json,text/plain,application/json" hidden onchange="userImport(this)">
 </div>
 <div class="gh">头像</div><div class="grp"><div class="row" onclick="$('#uf').click()"><b style="font-weight:400">${u.img?"更换头像":"上传头像"}</b></div>${u.img?`<div class="row" onclick="EU.img=null;render()"><b style="font-weight:400;color:#ff3b30">移除头像</b></div>`:""}</div><input id="uf" type="file" accept="image/*" hidden onchange="upUserAvatar(this)">
 <div class="gh">地理位置</div><div class="grp"><input class="f" placeholder="城市 / 地点，例如：东京" value="${esc(u.city||"")}" oninput="EU.city=this.value"><div style="display:flex;gap:8px;padding:8px 12px"><input class="f" placeholder="纬度" value="${esc(u.lat||"")}" oninput="EU.lat=this.value"><input class="f" placeholder="经度" value="${esc(u.lng||"")}" oninput="EU.lng=this.value"></div></div>
 <div class="gh">关联角色卡</div><div class="grp">${(u.roles||[]).map((r,i)=>`<div style="padding:10px 12px;border-bottom:.5px solid var(--line)"><select class="f" style="padding:0 0 6px" onchange="EU.roles[${i}].cardId=this.value">${(S.cards||[]).map(c=>`<option value="${c.id}" ${r.cardId===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select><input class="f" style="padding:0" placeholder="与这个角色的具体关系" value="${esc(r.rel||"")}" oninput="EU.roles[${i}].rel=this.value"><span style="display:block;text-align:right;color:#ff3b30;font-size:calc(12px * var(--fs,1));cursor:pointer" onclick="EU.roles.splice(${i},1);render()">移除</span></div>`).join("")||'<div style="padding:10px 12px;color:var(--tx2)">还没有关联角色卡</div>'}<div class="row" onclick="addUserRole()"><b style="font-weight:400;color:var(--blue)">添加当前用户关联的角色卡</b></div></div>
 <div class="gf">当前账户只会看到与其关联的角色卡；关系描述会进入对应角色的上下文。</div>${V.isNew?"":'<div class="grp"><div class="row danger" onclick="delUser()">删除这张用户卡</div></div>'}<div style="height:40px"></div></div>`;
}
function userProfileCompose(u){const parts=[];const add=(l,v)=>{const t=String(v||"").trim();if(t)parts.push(l+"："+t)};add("性别与年龄",u.genderAge);add("外貌与特征",u.appearance);add("社会身份/职业",u.social);add("与角色的关系",u.relation);add("特别能力/限制",u.abilities);return parts.join("\n")}
function userImport(inp){const f=inp.files&&inp.files[0];if(!f||!EU)return;const r=new FileReader();r.onload=()=>{const s=String(r.result||"");let used=false;try{const d=JSON.parse(s);if(d&&typeof d==="object"&&!Array.isArray(d)){["name","profile","city","lat","lng","genderAge","appearance","social","relation","abilities"].forEach(k=>{if(typeof d[k]==="string")EU[k]=d[k]});if(!d.profile)EU.profile=userProfileCompose(d);used=true}}catch(e){}if(!used)EU.profile=s;render();toast("已导入")};r.readAsText(f);inp.value=""}
function vWorld(){
 const list=S.world||[],on=list.filter(w=>w.enabled!==false).length;
 return nav(I.back+" 提示词","世界书","新增","go('pconsole')","newWorld()")+`<div class="body set">
 <div class="gh">已保存的条目（${on}/${list.length} 启用）</div>
 <div class="grp">${list.map(w=>`<div class="row" onclick="editWorld('${w.id}')"><div class="t"><b>${esc(w.title||"未命名世界书")}</b><span>${w.mode==="characters"?("仅关联人物 · "+(w.chars||[]).length+" 人"):"全局触发"} · ${w.enabled===false?"已停用":"已启用"}</span></div><div class="sw ${w.enabled===false?"":"on"}" onclick="event.stopPropagation();toggleWorld('${w.id}')"></div></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有世界书条目，点右上角「新增」</span></div>'}</div>
 <div class="gf">启用的条目按列表顺序放在角色卡和用户卡之后、对话历史之前；关闭的条目不进入提示词。点条目编辑内容与触发范围。</div>
 <div style="height:40px"></div></div>`;
}
function newWorld(){EW={id:"wi"+Date.now(),title:"",text:"",enabled:true,mode:"global",chars:[]};go("wedit",{isNew:1})}
function editWorld(id){const w=(S.world||[]).find(x=>x.id===id);if(!w)return;EW=clone(w);go("wedit",{id})}
function saveWorld(){if(!EW)return;if(!String(EW.title||"").trim())EW.title="未命名世界书";if(!Array.isArray(EW.chars))EW.chars=[];const i=(S.world||[]).findIndex(w=>w.id===EW.id);if(!Array.isArray(S.world))S.world=[];if(i>=0)S.world[i]=EW;else S.world.push(EW);save();EW=null;go("world")}
function delWorld(){if(askGuard("删除这条世界书？",delWorld,arguments))return;if(!EW||!confirm("删除这条世界书？"))return;S.world=(S.world||[]).filter(w=>w.id!==EW.id);save();EW=null;go("world")}
function toggleWorld(id){const w=(S.world||[]).find(x=>x.id===id);if(!w)return;w.enabled=w.enabled===false;save();render()}
function vWEdit(){
 const w=EW;if(!w)return go("world");
 const chars=S.chars||[],picked=Array.isArray(w.chars)?w.chars:[],editing=!V.isNew;
 return nav("取消",editing?"编辑世界书":"新世界书","保存","go('world')","saveWorld()")+`<div class="body set" style="display:flex;flex-direction:column;overflow:hidden">
 <div class="pcard" style="flex:none"><h3>条目名称</h3><input class="f" placeholder="例如：星见咖啡馆" value="${esc(w.title)}" oninput="EW.title=this.value"></div>
 <div class="grp" style="flex:none;display:flex;gap:8px;padding:12px 14px;flex-wrap:wrap">${[["global","全局触发"],["characters","仅关联人物"]].map(x=>ltChip(x[1],(w.mode==="characters"?"characters":"global")===x[0],`EW.mode='${x[0]}';render()`)).join("")}</div>
 ${w.mode==="characters"?`<div class="grp" style="flex:none;max-height:26vh;overflow-y:auto">${chars.map(c=>`<div class="pickrow ${picked.includes(c.id)?"on":""}" onclick="toggleWorldChar('${c.id}')">${av(c,44)}<div class="nm"><b>${esc(c.name)}</b><span>${esc(c.bio||"")}</span></div><div class="chk">✓</div></div>`).join("")||'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有人物</span></div>'}</div>`:""}
 ${w.mode==="characters"&&!picked.length?'<div class="gf">还没有选择关联人物，这条世界书不会触发。</div>':""}
 <div class="pcard" style="flex:1;display:flex;flex-direction:column;min-height:0;margin-bottom:14px">
  <textarea style="flex:1;min-height:0;resize:none" placeholder="写下地点、历史、规则、角色认知边界…" oninput="EW.text=this.value">${esc(w.text)}</textarea>
  <div style="display:flex;gap:8px;padding:12px 0 0;flex-wrap:wrap;flex:none"><button class="pill" style="flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;white-space:nowrap;font-size:calc(14px * var(--fs,1))" onclick="$('#wimp').click()">导入 .txt / .md / .json</button>${editing?`<button class="pill danger" onclick="delWorld()">删除</button>`:""}</div>
  <input id="wimp" type="file" accept=".txt,.md,.json,text/plain,application/json" hidden onchange="wImport(this)">
 </div>
</div>`;
}
function fitWorld(el){if(!el)return;el.style.height="auto";el.style.height=Math.max(220,el.scrollHeight)+"px"}
function wImport(inp){
 const f=inp.files&&inp.files[0];if(!f||!EW)return;
 const r=new FileReader();
 r.onload=()=>{
  const s=String(r.result||"");let used=false;
  try{
   const d=JSON.parse(s);
   if(d&&typeof d==="object"){
    if(Array.isArray(d)){const add=d.filter(x=>x&&typeof x==="object").map((x,i)=>({id:"wi"+Date.now().toString(36)+i,title:String(x.title||("未命名世界书 "+(i+1))),text:String(x.text||""),enabled:x.enabled!==false,mode:x.mode==="characters"?"characters":"global",chars:Array.isArray(x.chars)?x.chars:[]}));S.world=(S.world||[]).concat(add);save();EW=null;go("world");toast("已导入 "+add.length+" 条");inp.value="";return}
    if(typeof d.text==="string"){EW.text=d.text;used=true}
    if(!String(EW.title||"").trim()&&d.title)EW.title=String(d.title);
    if(Array.isArray(d.chars))EW.chars=d.chars;
    if(d.mode==="characters"||d.mode==="global")EW.mode=d.mode;
    if(d.enabled!==undefined)EW.enabled=d.enabled!==false;
   }
  }catch(e){}
  if(!used)EW.text=s;
  if(!String(EW.title||"").trim())EW.title=String(f.name||"").replace(/\.[^.]+$/,"");
  render();toast("已导入，记得点保存");
 };
 r.readAsText(f);inp.value="";
}
function toggleWorldChar(id){if(!EW)return;const a=Array.isArray(EW.chars)?EW.chars:[];const i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);EW.chars=a;render()}
function clampN(v,a,b,d){const n=Number(v);return Number.isFinite(n)?Math.min(b,Math.max(a,n)):d}
function fmtParam(k,v){return (k==="maxTokens"||k==="context")?String(Math.round(v)):(+v).toFixed(2)}
function setParam(k,v){const lim={temperature:[0,2],topP:[0,1],rep:[0.8,1.5],maxTokens:[128,4096],context:[4,50]}[k]||[0,9999];const n=clampN(v,lim[0],lim[1],DEF.params[k]);S.params[k]=n;save();const a=$("#pv_"+k);if(a)a.textContent=fmtParam(k,n);const r=$("#rg_"+k);if(r&&+r.value!==n)r.value=n}
function resetParams(){S.params={...DEF.params};save();render()}
function vParams(){
 const P=S.params;
 const row=(k,label,note,min,max,step)=>`<div class="prrow"><div class="l"><b>${label}</b><span>${note}</span></div><div class="prval" id="pv_${k}">${fmtParam(k,P[k])}</div></div><input class="prrange" id="rg_${k}" type="range" min="${min}" max="${max}" step="${step}" value="${P[k]}" oninput="setParam('${k}',this.value)">`;
 return nav(I.back+" 提示词","模型参数","","go('pconsole')")+`<div class="body set">
 <div class="pcard"><h3>生成参数</h3><p class="hint">这些值会写入接口请求体，影响所有模型生成；上下文记忆只作用于聊天历史。</p></div>
 ${row("temperature","温度（随机度）","控制创造力，建议 0.7–1.0",0,2,0.05)}
 ${row("topP","核采样","控制词汇选择范围，建议 0.9–1.0",0,1,0.01)}
 ${row("rep","重复惩罚","防止句式和词汇重复，建议 1.1–1.2",0.8,1.5,0.01)}
 ${row("maxTokens","单次最大输出","限制单次生成的最大长度",128,4096,32)}
 ${row("context","上下文记忆长度","保留最近多少条历史消息",4,50,1)}
 <div class="gh">重复惩罚发送方式</div><div class="grp" style="display:flex;gap:8px;padding:12px 14px;flex-wrap:wrap">${[["frequency","标准频率"],["repetition","直接重复"],["none","不发送"]].map(x=>ltChip(x[1],P.repMode===x[0],`S.params.repMode='${x[0]}';save();render()`)).join("")}</div>
 <div class="gf">兼容接口默认把重复惩罚换算为频率惩罚（约等于惩罚值减一乘一点五）；本地或中转接口可直接选择重复惩罚；Anthropic 接口不发送重复惩罚。</div>
 <div class="grp"><div class="row" onclick="resetParams()"><b style="font-weight:400;color:var(--blue)">恢复默认参数</b></div></div>
 <div class="gf">最大输出长度与上下文长度是硬限制。</div><div style="height:40px"></div></div>`;
}
function vPPV(){
 const cards=S.cards||[],user=activeUser();
 return nav(I.back+" 提示词","提示词预览","","go('pconsole')")+`<div class="body set">
 <div class="gh">角色卡</div><div class="grp"><select class="f" id="ppcard" onchange="previewPrompt()">${cards.map((c,i)=>`<option value="${c.id}" ${i===0?"selected":""}>${esc(c.name)}</option>`).join("")||'<option value="">（没有角色卡）</option>'}</select></div>
 <div class="gh">拼接顺序</div><div class="ordline"><span>1 预设</span><span>2 角色卡</span><span>3 用户卡</span><span>4 世界书</span><span>5 对话历史</span><span>6 模型参数</span></div>
 <div class="pcard"><h3>系统提示词</h3><pre class="prebox" id="ppre"></pre></div>
 <div class="gf">世界书根据所选角色卡绑定的人物判断是否触发；当前用户卡：${esc(userName(user))}。</div><div style="height:40px"></div></div>`;
}
function previewPrompt(){
 const o=$("#ppre");if(!o)return;
 const sel=$("#ppcard"),card=(sel&&S.cards.find(x=>x.id===sel.value))||(S.cards||[])[0]||null;
 const user=activeUser(),c=card&&card.charId?S.chars.find(x=>x.id===card.charId):null;
 o.textContent=buildSystem(card,user,c)||"（尚未配置提示词）";
}
function fmtInt(n){return Math.round(+n||0).toLocaleString("zh-CN")}
function money(n){return "￥"+(+n||0).toFixed(3)}
function textCost(){const A=S.ai,U=S.usage,h=Math.round((U.textHit||0)/1e6*(+A.priceHit||0)*1000)/1000,m=Math.round((U.textMiss||0)/1e6*(+A.priceMiss||0)*1000)/1000,o=Math.round((U.textOut||0)/1e6*(+A.priceOut||0)*1000)/1000;return h+m+o}
function imageCost(){return (+S.usage.img||0)*(+S.img.price||0)}
function ttsCost(){return (+S.usage.ttsChars||0)/10000*(+S.tts.price||0)}
function textReady(){return !!(S.ai.on&&S.ai.base&&(S.ai.key||S.ai.deploy==="local"))}
function imageReady(){return !!(S.img.on&&S.img.base&&(S.img.key||S.img.deploy==="local"))}
function imageAllowed(app){return !!(S.img.on&&imageReady()&&(!S.img.perms||S.img.perms[app]!==false))}
function imgGate(app){if(!S.img.on)return "生图功能已关闭";if(!imageReady())return "请先在API 接口完成生图配置";if(S.img.perms&&S.img.perms[app]===false)return "聊天生图权限未开启";return ""}
function ttsReady(){return !!(S.tts.on&&S.tts.base&&(S.tts.key||S.tts.deploy==="local"))}
/* ==================== API 接口与用量 ==================== */
function apiUrl(c,suffix){const b=String(c&&c.base||"").replace(/\/+$/,"");if(!b)return "";return b.endsWith(suffix)?b:b+suffix}
function apiHeaders(kind){
 const c=kind==="text"?S.ai:kind==="img"?S.img:S.tts,h={"Content-Type":"application/json"};
 if(kind==="text"&&c.provider==="anthropic"){if(c.key)h["x-api-key"]=c.key;h["anthropic-version"]="2023-06-01";h["anthropic-dangerous-direct-browser-access"]="true"}
 else if(c.key)h.Authorization="Bearer "+c.key;
 return h;
}
function toggleApi(kind){
 if(kind==="text")S.ai.on=!S.ai.on;else if(kind==="img")S.img.on=!S.img.on;else S.tts.on=!S.tts.on;
 save();render();
}
function setTextDeploy(v){
 S.ai.deploy=v;
 if(v==="local"){S.ai.base="http://127.0.0.1:11434/v1";S.ai.model="qwen2.5:7b";S.ai.provider="openai";S.ai.key=""}
 else{S.ai.base="https://api.deepseek.com";S.ai.model="deepseek-flash";S.ai.provider="openai"}
 S.ai.models=[];save();render();
}
function setImgDeploy(v){
 S.img.deploy=v;
 if(v==="local"){S.img.base="http://127.0.0.1:8188/v1";S.img.model="comfyui";S.img.key=""}
 else{S.img.base="https://api.openai.com/v1";S.img.model="gpt-image-2.5-flare"}
 S.img.models=[];save();render();
}
function setTtsDeploy(v){
 S.tts.deploy=v;
 if(v==="local"){S.tts.base="http://127.0.0.1:9880/v1";S.tts.protocol="openai";S.tts.model="tts-1";S.tts.voice="default";S.tts.key=""}
 else{S.tts.base="https://api.minimax.chat/v1";S.tts.protocol="minimax";S.tts.model="speech-01-turbo";S.tts.voice="";S.tts.key=""}
 S.tts.voices=[];save();render();
}
function setTextProtocol(v){
 S.ai.provider=v;
 if(v==="anthropic"&&/deepseek|11434/.test(S.ai.base||"")){S.ai.base="https://api.anthropic.com/v1";S.ai.model="claude-3-5-sonnet-20241022"}
 if(v==="openai"&&/anthropic/.test(S.ai.base||"")){S.ai.base="https://api.deepseek.com";S.ai.model="deepseek-flash"}
 save();render();
}
function setTtsProtocol(v){
 S.tts.protocol=v;
 if(v==="minimax"&&/openai|9880/.test(S.tts.base||"")){S.tts.base="https://api.minimax.chat/v1";S.tts.model="speech-01-turbo";S.tts.voice=""}
 if(v==="openai"&&/minimax/.test(S.tts.base||"")){S.tts.base="https://api.openai.com/v1";S.tts.model="tts-1";S.tts.voice="alloy"}
 save();render();
}
/* ===== API：只填地址和密钥，自动拉取模型并检查连接 ===== */
function apiBaseSet(kind,v){const local=/127\.0\.0\.1|localhost|192\.168\.|\b10\.\d+\.\d+\.\d+/.test(v);
 if(kind==="text"){S.ai.base=v;S.ai.provider=/anthropic\.com/i.test(v)?"anthropic":"openai";S.ai.deploy=local?"local":"cloud"}
 else if(kind==="img"){S.img.base=v;S.img.deploy=local&&/8188/.test(v)?"local":"cloud"}
 else{S.tts.base=v;S.tts.protocol=/minimax/i.test(v)?"minimax":"openai";S.tts.deploy=local?"local":"cloud"}
 save()}
function apiStat(k){const t=(V.apiStat||{})[k];return t?`<div class="gf" style="margin-top:8px;font-weight:600;color:var(--tx)">${esc(t)}</div>`:""}
function apiAuto(kind){if(kind==="tts")return;const c=kind==="text"?S.ai:S.img;if(c.base&&(c.key||c.deploy==="local"))apiCheck(kind)}
async function apiCheck(kind){V.apiStat=V.apiStat||{};const st=m=>{V.apiStat[kind]=m;if(V.n==="api")render()};
 try{
  if(kind==="tts"){st("检查中…");await ttsSpeak("测试语音",{test:true,force:true});st("✓ 连接成功");return}
  const c=kind==="text"?S.ai:S.img;if(!c.base)return st("✗ 请先填写接口地址");
  st("检查中…");
  const r=await fetch(apiUrl(c,"/models"),{headers:apiHeaders(kind)});let d={};try{d=await r.json()}catch(e){}
  if(!r.ok)throw new Error((d&&d.error&&d.error.message)||("HTTP "+r.status));
  const raw=d.data||d.models||[],list=(Array.isArray(raw)?raw:[]).map(x=>typeof x==="string"?x:(x&&(x.id||x.name))).filter(Boolean);
  if(!list.length)throw new Error("没有返回可用模型");
  c.models=list;if(!list.includes(c.model))c.model=list[0];save();st("✓ 连接成功 · 可用模型 "+list.length+" 个")
 }catch(e){st("✗ 连接失败："+String(e&&e.message||e).slice(0,60))}}
async function testApi(kind){
 try{
  if(kind==="tts"){await ttsSpeak("测试语音",{test:true,force:true});toast("语音合成连接成功");return}
  const c=kind==="text"?S.ai:S.img;
  if(!c.base)throw new Error("请先填写接口地址");
  const r=await fetch(apiUrl(c,"/models"),{headers:apiHeaders(kind)});
  if(!r.ok)throw new Error("HTTP "+r.status);
  toast("连接成功");
 }catch(e){toast("连接失败："+String(e&&e.message||e).slice(0,50))}
}
async function testImage(){
 try{
  if(!S.img.on)throw new Error("请先开启图像生成开关");
  if(!imageReady())throw new Error("请先填写生图接口地址和生图密钥");
  toast("正在生成测试图…");
  const src=await genImage("A minimal calm still life: a white ceramic cup on a light gray table, soft morning light, no people, no text, no watermark");
  const box=document.getElementById("imgtestbox");
  if(box)box.innerHTML='<img src="'+esc(src)+'" alt="测试图">';
  toast("测试图已生成");
 }catch(e){toast("生图失败："+String(e&&e.message||e).slice(0,50))}
}
function openApiSec(sec){go("api");V.apiOpen={text:false,image:sec==="image",tts:sec==="tts"};render()}async function fetchApiModels(kind){
 try{
  const c=kind==="text"?S.ai:S.img;
  if(!c.base)throw new Error("请先填写接口地址");
  const r=await fetch(apiUrl(c,"/models"),{headers:apiHeaders(kind)});
  const d=await r.json();
  if(!r.ok)throw new Error((d&&d.error&&d.error.message)||("HTTP "+r.status));
  const raw=d.data||d.models||[];
  const list=(Array.isArray(raw)?raw:[]).map(x=>typeof x==="string"?x:(x&&(x.id||x.name))).filter(Boolean);
  if(!list.length)throw new Error("没有返回模型");
  if(kind==="text")S.ai.models=list;else S.img.models=list;
  save();render();toast("已拉取 "+list.length+" 个模型");
 }catch(e){toast("拉取失败："+String(e&&e.message||e).slice(0,50))}
}
async function fetchTtsVoices(){
 try{
  const c=S.tts;let list=[];
  if(c.protocol==="minimax"){
   if(!c.base)throw new Error("请先填写接口地址");
   const r=await fetch(apiUrl(c,"/get_voice"),{method:"POST",headers:apiHeaders("tts"),body:JSON.stringify({voice_type:"all"})});
   const d=await r.json();
   if(!r.ok)throw new Error((d&&d.error&&d.error.message)||("HTTP "+r.status));
   const raw=d.voice_list||d.data||d.voices||[];
   list=(Array.isArray(raw)?raw:[]).map(x=>typeof x==="string"?x:(x&&(x.voice_id||x.voice_name))).filter(Boolean);
  }else list=["alloy","echo","fable","onyx","nova","shimmer","coral","verse","ballad","ash","sage"];
  if(!list.length)throw new Error("没有返回音色");
  S.tts.voices=list;save();render();toast("已拉取 "+list.length+" 个音色");
 }catch(e){toast("拉取失败："+String(e&&e.message||e).slice(0,50))}
}
function usageFrom(provider,d,u,sys,msgs,out){
 const q=(d&&d.usage)||{};let hit=0,miss=0,outT=0;
 if(provider==="anthropic"){
  hit=+q.cache_read_input_tokens||0;
  miss=(+q.input_tokens||0)+(+q.cache_creation_input_tokens||0);
  outT=+q.output_tokens||0;
 }else{
  const p=+q.prompt_tokens||0;
  hit=+(q.prompt_cache_hit_tokens??q.cache_hit_tokens??q.prompt_tokens_details?.cached_tokens??0)||0;
  miss=+(q.prompt_cache_miss_tokens??Math.max(0,p-hit))||0;
  outT=+(q.completion_tokens??q.output_tokens??0)||0;
 }
 if(!hit&&!miss&&!outT&&u){miss=+u[0]||0;outT=+u[1]||0}
 if(!hit&&!miss&&!outT){miss=Math.ceil((String(sys||"")+JSON.stringify(msgs||[])).length/1.6);outT=Math.ceil(String(out||"").length/1.6)}
 return {hit,miss,out:outT}
}
function recordTextUsage(provider,d,u,sys,msgs,out){
 const x=usageFrom(provider,d,u,sys,msgs,out);
 S.usage.textHit=(+S.usage.textHit||0)+x.hit;S.usage.textMiss=(+S.usage.textMiss||0)+x.miss;S.usage.textOut=(+S.usage.textOut||0)+x.out;save();
}
function hexToBytes(h){
 if(!/^[0-9a-f]+$/i.test(String(h||""))||String(h).length%2)return null;
 const a=new Uint8Array(String(h).length/2);
 for(let i=0;i<a.length;i++)a[i]=parseInt(String(h).substr(i*2,2),16);
 return a;
}
function ttsChars(t){return Array.from(String(t||"")).length}
async function ttsSpeak(text,opts){
 if(!S.tts.on&&!opts?.force)throw new Error("语音合成已关闭");
 const c=S.tts;
 if(!c.base)throw new Error("请先填写语音接口地址");
 if(!c.key&&c.deploy!=="local")throw new Error("请先填写语音接口密钥");
 let url;
 if(c.protocol==="minimax"){
  let turl=apiUrl(c,"/t2a_v2");if(c.group&&!/[?&]GroupId=/.test(turl))turl+=(turl.includes("?")?"&":"?")+"GroupId="+encodeURIComponent(c.group);
  const r=await fetch(turl,{method:"POST",headers:apiHeaders("tts"),body:JSON.stringify({model:c.model||"speech-01-turbo",text:String(text),stream:false,voice_setting:{voice_id:c.voice||"female-shaonv",speed:1,vol:1,pitch:0},audio_setting:{sample_rate:32000,bitrate:128000,format:"mp3"}})});
  const d=await r.json();
  if(!r.ok)throw new Error((d&&d.error&&d.error.message)||("HTTP "+r.status));
  const h=(d.data&&d.data.audio)||d.audio;
  if(!h)throw new Error("语音接口没有返回音频");
  let bytes=hexToBytes(h);
  if(!bytes){try{const bin=atob(h);bytes=Uint8Array.from(bin,x=>x.charCodeAt(0))}catch(e){throw new Error("无法解析语音数据")}}
  url=URL.createObjectURL(new Blob([bytes],{type:"audio/mpeg"}));
 }else{
  const r=await fetch(apiUrl(c,"/audio/speech"),{method:"POST",headers:apiHeaders("tts"),body:JSON.stringify({model:c.model||"tts-1",input:String(text),voice:c.voice||"alloy",response_format:"mp3"})});
  if(!r.ok){let e;try{e=await r.json()}catch(_){}throw new Error((e&&e.error&&e.error.message)||("HTTP "+r.status))}
  const b=await r.blob();url=URL.createObjectURL(b);
 }
 const a=new Audio(url);a.onended=()=>URL.revokeObjectURL(url);
 try{await a.play()}catch(e){if(!opts?.test)toast("语音已生成，但浏览器阻止了自动播放")}
 if(!opts?.test){S.usage.ttsChars=(+S.usage.ttsChars||0)+ttsChars(text);save()}
 return url;
}
function speakMsg(i){
 const c=S.chars.find(x=>x.id===V.id),m=c&&c.msgs[i];
 if(!m||m.r!=="char"||!m.t)return;
 if(!S.tts.on)return toast("语音合成已关闭");
 if(!ttsReady())return toast("请先在API 接口完成语音配置");
 ttsSpeak(m.t).catch(e=>toast("语音失败："+String(e&&e.message||e).slice(0,40)));
}
async function genImage(prompt){
 if(!S.img.on)throw new Error("生图功能已关闭");
 if(!S.img.base)throw new Error("请先填写生图接口地址");
 if(!S.img.key&&S.img.deploy!=="local")throw new Error("请先填写生图接口密钥");
 const r=await fetch(apiUrl(S.img,"/images/generations"),{method:"POST",headers:apiHeaders("img"),body:JSON.stringify({model:S.img.model||"gpt-image-2.5-flare",prompt:String(prompt||"").slice(0,2000),n:1,size:"1024x1024"})});
 let d;try{d=await r.json()}catch(e){throw new Error("生图接口返回异常")}
 if(!r.ok)throw new Error((d&&d.error&&d.error.message)||("HTTP "+r.status));
 const it=(d.data&&d.data[0])||(d.images&&d.images[0])||d;
 let src="";
 if(it.b64_json)src=String(it.b64_json).indexOf("data:")===0?String(it.b64_json):"data:image/png;base64,"+it.b64_json;
 else if(it.url)src=it.url;
 else throw new Error("生图接口没有返回图片");
 if(src.indexOf("data:")===0)src=await igShrink(src);
 else try{src=await igShrink(src)}catch(e){}
 S.usage.img=(+S.usage.img||0)+1;save();return src;
}
async function maybeChatImage(text){
 const raw=String(text||""),m=raw.match(/\[IMAGE_PROMPT:\s*([^\]]+)\]/i);
 const clean=raw.replace(/\[IMAGE_PROMPT:[^\]]*\]/gi,"").trim();
 if(!m)return {text:raw,img:null};
 if(!imageAllowed("line"))return {text:clean,img:null};
 try{return {text:clean,img:await genImage(m[1].trim())}}catch(e){toast("生图失败："+String(e&&e.message||e).slice(0,40));return {text:clean,img:null}}
}
async function genChatPicture(){
 if(busy)return;
 const g=imgGate("line");if(g)return toast(g);
 const c=S.chars.find(x=>x.id===V.id);if(!c)return;
 const last=[...c.msgs].reverse().find(m=>m.r==="char"&&m.t);
 const seed=last?last.t:(c.msgs.slice().reverse().find(m=>m.t)||{}).t;
 if(!seed)return toast("还没有可配图的消息");
 busy=true;toast("正在生成配图…");
 try{
  const src=await genImage("A cinematic illustration of the following scene. No text, no watermark. "+String(seed).slice(0,600));
  if(last)last.img=src;else c.msgs.push({r:"char",t:"",img:src,ts:hm()});
  save();busy=false;if(V.n==="chat"&&V.id===c.id)drawMsgs();toast("配图已生成");
 }catch(e){busy=false;toast("生图失败："+String(e&&e.message||e).slice(0,40))}
}function saveApi(){save();toast("配置已保存")}
function resetApi(){if(askGuard("恢复系统初始接口预设？当前接口、模型和单价会被覆盖。",resetApi,arguments))return;
 if(!confirm("恢复系统初始接口预设？当前接口、模型和单价会被覆盖。"))return;
 S.ai={...DEF.ai};S.img={...DEF.img};S.tts={...DEF.tts};S.imgV=1;S.ai.models=[];S.img.models=[];S.tts.voices=[];save();render();toast("已恢复初始接口预设");
}
function resetUsage(){if(askGuard("重置全部用量统计？此操作不可撤销。",resetUsage,arguments))return;
 if(!confirm("重置全部用量统计？此操作不可撤销。"))return;
 S.usage={textHit:0,textMiss:0,textOut:0,img:0,ttsChars:0};S.bill=[];save();render();toast("用量统计已重置");
}
function exportUsage(){
 const U=S.usage,A=S.ai,G=S.img,T=S.tts,ch=textCost(),ci=imageCost(),ct=ttsCost();
 const rows=[["项目","数量","单价","费用"],["缓存命中输入",U.textHit,A.priceHit+" 元/百万 token",money(U.textHit/1e6*(+A.priceHit||0))],["缓存未命中输入",U.textMiss,A.priceMiss+" 元/百万 token",money(U.textMiss/1e6*(+A.priceMiss||0))],["文本输出",U.textOut,A.priceOut+" 元/百万 token",money(U.textOut/1e6*(+A.priceOut||0))],["文本费用小计","","",money(ch)],["生图消耗",U.img,G.price+" 元/张",money(ci)],["语音合成消耗",U.ttsChars,T.price+" 元/万字符",money(ct)],["全局预估总花费","","",money(ch+ci+ct)]];
 const csv="\ufeff"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
 const b=new Blob([csv],{type:"text/csv;charset=utf-8"}),u=URL.createObjectURL(b),a=document.createElement("a");
 a.href=u;a.download="用量账单-"+new Date().toISOString().slice(0,10)+".csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);toast("用量账单已导出");
}
function apiField(label,inner){return `<div class="apifield"><label>${label}</label>${inner}</div>`}
function apiSwitch(label,on,handler){return `<div class="apirow"><span>${label}</span><div class="sw ${on?"on":""}" onclick="${handler}"></div><b>${on?"已开启":"已关闭"}</b></div>`}
function apiPrice(label,obj,key,suffix){return `<div class="apirow"><span>${label}</span><input class="api-num" type="number" step="0.01" value="${obj==="S.ai"?S.ai[key]:obj==="S.img"?S.img[key]:S.tts[key]}" oninput="${obj}.${key}=+this.value||0;save()" onchange="render()"><span class="api-num-suffix">${suffix}</span></div>`}
let WX_BUSY=false;
function weatherLoc(){const w=S.weather||{};if(w.mode==="character"){const c=S.chars.find(x=>x.id===w.char)||S.chars[0]||{},card=cardFor(c);return {city:c.city||card.city||c.loc||w.city||"东京",lat:c.lat||card.lat,lng:c.lng||card.lng}}const u=activeUser()||{};return {city:u.city||w.city||"东京",lat:u.lat||w.lat,lng:u.lng||w.lng}}
async function maybeWeather(force){const w=S.weather||{};if(WX_BUSY)return;if(!force&&w.data&&Date.now()-(w.ts||0)<30*60*1000)return;let loc=weatherLoc();if(!loc.city&&!loc.lat)return;WX_BUSY=true;try{let lat=+loc.lat,lng=+loc.lng,city=loc.city;if(!Number.isFinite(lat)||!Number.isFinite(lng)){const g=await fetch("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(city)+"&count=1&language=zh&format=json");const gd=await g.json();const hit=gd.results&&gd.results[0];if(!hit)throw new Error("找不到城市");lat=hit.latitude;lng=hit.longitude;city=hit.name||city}const r=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lng+"&current=temperature_2m,weather_code,apparent_temperature,relative_humidity_2m,wind_speed_10m&timezone=auto");const d=await r.json();S.weather.data={temp:d.current?.temperature_2m,code:d.current?.weather_code,city,feels:d.current?.apparent_temperature,humidity:d.current?.relative_humidity_2m,wind:d.current?.wind_speed_10m};S.weather.ts=Date.now();save();if(V.n==="home")render()}catch(e){}finally{WX_BUSY=false}}
function vWeatherSet(){const w=S.weather||{};return nav(I.back+" 小组件","天气小组件","","go('lkwid')")+`<div class="body set"><div class="gh">天气来源</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>角色地点</b><span>使用所选角色的城市/坐标</span></div><div class="sw ${w.mode!=="user"?"on":""}" onclick="S.weather.mode=S.weather.mode==="user"?"character":"user";save();render()"></div></div><div class="row" style="cursor:default"><div class="t"><b>城市</b></div><input class="f" style="width:130px;padding:0;text-align:right" value="${esc(w.city||"东京")}" oninput="S.weather.city=this.value;save()"></div><div class="row" style="cursor:default"><div class="t"><b>角色</b><span>在角色地点模式下生效</span></div><select class="f" style="width:130px;padding:0;text-align:right" onchange="S.weather.char=this.value;save();render()">${S.chars.map(c=>`<option value="${c.id}" ${w.char===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></div><div class="row" onclick="maybeWeather(true)"><div class="t"><b>刷新天气</b><span>${w.data?w.data.city+" · "+Math.round(w.data.temp)+"°":"尚未同步"}</span></div><span class="chev">${I.chev}</span></div></div><div class="gh">小组件背景</div><div class="pcard" style="padding:0;overflow:hidden"><div style="height:120px;background:${w.bg?`url('${esc(w.bg)}') center/cover`:"var(--bg2)"}"></div><div class="row" onclick="$('#wbg').click()"><div class="t"><b>上传背景</b></div><span class="chev">${I.chev}</span></div>${w.bg?`<div class="row danger" onclick="S.weather.bg=null;save();render()">恢复默认背景</div>`:""}</div><input id="wbg" type="file" accept="image/*" hidden onchange="upWidgetBg(this,'weather')"><div style="height:40px"></div></div>`}
function upWidgetBg(inp,type){const f=inp.files&&inp.files[0];if(!f)return;crop(f,900,900,.8,u=>{if(type==="weather")S.weather.bg=u;else S.widgetBg[type]=u;save();render();toast("小组件背景已更新")})}/* ==================== 日历与图书 ==================== */
function calKey(y,m,d){return y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0")}
function calMove(d){const now=new Date(),y=V.y??now.getFullYear(),m=V.m??now.getMonth(),dt=new Date(y,m+d,1);S.cal.last={y:dt.getFullYear(),m:dt.getMonth(),day:1};save();go("cal",{y:dt.getFullYear(),m:dt.getMonth(),day:1})}
function calPick(y,m,d){S.cal.last={y,m,day:d};save();go("cal",{y,m,day:d})}
function calToday(){const d=new Date();S.cal.last={y:d.getFullYear(),m:d.getMonth(),day:d.getDate()};save();go("cal",{y:d.getFullYear(),m:d.getMonth(),day:d.getDate()})}
function addCalEvent(){const i=document.getElementById("cev"),t=i?i.value.trim():"";if(!t)return;const now=new Date(),y=V.y??now.getFullYear(),m=V.m??now.getMonth(),d=V.day??now.getDate();S.cal.events.push({id:"e"+Date.now()+Math.random().toString(36).slice(2,5),key:calKey(y,m,d),title:t});save();render()}
function delCalEvent(id){S.cal.events=(S.cal.events||[]).filter(x=>x.id!==id);save();render()}
function vCal(){
 const now=new Date(),base=V.y!=null?{y:V.y,m:V.m,day:V.day}:(S.cal.sync!==false?{y:now.getFullYear(),m:now.getMonth(),day:now.getDate()}:(S.cal.last||{y:now.getFullYear(),m:now.getMonth(),day:now.getDate()})),y=base.y,m=base.m,todayK=calKey(now.getFullYear(),now.getMonth(),now.getDate());
 const day=V.day??base.day??(y===now.getFullYear()&&m===now.getMonth()?now.getDate():1),selK=calKey(y,m,day);
 const first=new Date(y,m,1),offset=((first.getDay()-(S.cal.monday?1:0)+7)%7),wk=S.cal.monday?["一","二","三","四","五","六","日"]:["日","一","二","三","四","五","六"];
 let cells="";
 for(let i=0;i<42;i++){const dt=new Date(y,m,1-offset+i),key=calKey(dt.getFullYear(),dt.getMonth(),dt.getDate()),cur=dt.getMonth()===m,evs=(S.cal.events||[]).filter(e=>e.key===key);cells+=`<div class="calcell ${cur?"":"dim"} ${key===todayK?"today":""} ${key===selK?"sel":""}" onclick="calPick(${dt.getFullYear()},${dt.getMonth()},${dt.getDate()})"><span>${dt.getDate()}</span>${S.cal.dots&&evs.length?"<i class='caldot'></i>":""}</div>`}
 const events=(S.cal.events||[]).filter(e=>e.key===selK);
 return nav("","日历","今天","","calToday()")+`<div class="body calapp"><div class="calhead"><button onclick="calMove(-1)">‹</button><b>${y}年${m+1}月</b><button onclick="calMove(1)">›</button></div><div class="calweek">${wk.map(w=>`<span>${w}</span>`).join("")}</div><div class="calgrid">${cells}</div><div class="caldaytitle">${m+1}月${day}日 · 星期${wk[(new Date(y,m,day).getDay()-(S.cal.monday?1:0)+7)%7]}</div><div class="caladd"><input id="cev" placeholder="添加当天事件" onkeydown="if(event.key==='Enter')addCalEvent()"><button onclick="addCalEvent()">添加</button></div><div class="calist">${events.map(e=>`<div class="calrow"><span>${esc(e.title)}</span><button onclick="delCalEvent('${e.id}')">${I.close}</button></div>`).join("")||'<div class="calempty">今天还没有事件</div>'}</div><div style="height:30px"></div></div>`;
}
function bookPages(text){const src=String(text||"").replace(/\r/g,""),pages=[];let buf="";const flush=()=>{if(buf.trim()){pages.push(buf.trim());buf=""}};src.split(/\n+/).forEach(line=>{let s=line;while(s.length>1150){flush();pages.push(s.slice(0,1150));s=s.slice(1150)}if((buf+"\n"+s).length>1150)flush();buf+=(buf?"\n":"")+s});flush();return pages.length?pages:["（空文件）"]}
function readBookFile(f){if(!f)return;if(!/\.txt$/i.test(f.name||"")&&f.type!=="text/plain")return toast("请选择 .txt 文件");if(f.size>1400000)return toast("文件过大，请导入 1.4MB 以内的 txt");const r=new FileReader();r.onload=()=>{try{S.books.push({id:"b"+Date.now(),title:(f.name||"未命名").replace(/\.txt$/i,""),text:String(r.result||"").slice(0,900000),progress:0,added:Date.now()});save();render();toast("已导入")}catch(e){toast("导入失败：存储空间不足")}};r.readAsText(f,"utf-8")}
function importBook(inp){const f=inp.files&&inp.files[0];if(f)readBookFile(f);inp.value=""}
function deleteBook(id){if(askGuard("从书库删除这本书？",deleteBook,arguments))return;if(!confirm("从书库删除这本书？"))return;S.books=(S.books||[]).filter(b=>b.id!==id);save();render()}
function vBooks(){return nav("","图书","导入","","$('#bkf').click()")+`<div class="body bkbody"><div class="bkhero"><span>书库</span><small>${(S.books||[]).length} 本</small></div>${(S.books||[]).map(b=>{const pages=bookPages(b.text),prog=pages.length?Math.round((b.progress||0)/pages.length*100):0;return `<div class="bkrow" onclick="go('bookr',{id:'${b.id}'})"><div class="bkcover"><span>${esc((b.title||"书")[0])}</span></div><div class="t"><b>${esc(b.title)}</b><span>${pages.length} 页 · 已读 ${prog}%</span></div><button onclick="event.stopPropagation();deleteBook('${b.id}')">${I.trash}</button></div>`}).join("")||'<div class="bkempty">还没有书<br><small>点右上角「导入」选择 .txt 文件</small></div>'}<input id="bkf" type="file" accept=".txt,text/plain" hidden onchange="importBook(this)"><div style="height:30px"></div></div>`}
function setBookFont(d){S.bookCfg.font=Math.max(14,Math.min(28,(+S.bookCfg.font||18)+d));save();render()}
function setBookTheme(v){S.bookCfg.theme=v;save();render()}
function setBookChar(v){S.bookCfg.char=v;save();render()}
const bkBook=()=>(S.books||[]).find(x=>x.id===V.id);
const bkLag=(c,b)=>hash(c.id+b.id)%3;
function bkReaders(b){return (b.readers||[]).map(id=>S.chars.find(x=>x.id===id)).filter(Boolean)}
function bookPage(d){const b=bkBook();if(!b)return;const pages=bookPages(b.text),old=Math.max(0,Math.min(pages.length-1,V.p??b.progress??0)),p=Math.max(0,Math.min(pages.length-1,old+d));b.progress=p;b.cp=b.cp||{};
 if(p>old)bkReaders(b).forEach(c=>{b.cp[c.id]=Math.max(b.cp[c.id]||0,Math.max(0,p-bkLag(c,b)))});
 save();BKSEL=null;go("bookr",{id:b.id,p,bksel:null});
 if(p>old&&S.bookCfg.auto&&textReady()&&bkReaders(b).length&&Math.random()<.5)setTimeout(()=>bookAnnotate(true),600)}
function bkInvite(id){const b=bkBook();if(!b)return;b.readers=b.readers||[];b.cp=b.cp||{};const i=b.readers.indexOf(id);if(i>=0)b.readers.splice(i,1);else{b.readers.push(id);b.cp[id]=Math.max(0,(V.p??b.progress??0)-bkLag({id},b))}save();render()}
function toggleBookAuto(){S.bookCfg.auto=!S.bookCfg.auto;save();render()}
function bkHTML(b,text,p){const anns=(b.ann||[]).filter(a=>a.page===p),sl=(V.bksel&&V.bksel.p===p)?V.bksel:null,cuts=new Set([0,text.length]);anns.forEach(a=>{cuts.add(Math.max(0,a.start));cuts.add(Math.min(a.end,text.length))});if(sl){cuts.add(sl.start);cuts.add(Math.min(sl.end,text.length))}
 const pts=[...cuts].sort((x,y)=>x-y);let h="";
 for(let i=0;i<pts.length-1;i++){const x=pts[i],y=pts[i+1],seg=text.slice(x,y),cov=anns.filter(a=>a.start<=x&&a.end>=y),ins=sl&&sl.start<=x&&sl.end>=y;
  if(cov.length)h+=`<span class="bkhl ${cov.some(a=>a.who==="user")?"user":""} ${ins?"bksl":""}" onclick="event.stopPropagation();bkOpen('${cov.map(a=>a.id).join(",")}')">${esc(seg)}</span>`;
  else h+=ins?`<span class="bksl">${esc(seg)}</span>`:esc(seg)}
 return h}
function bkOpen(ids){V.bkAnn=ids;render()}
function bkClose(){V.bkAnn="";render()}
function bkDel(id){const b=bkBook();b.ann=(b.ann||[]).filter(a=>a.id!==id);save();V.bkAnn="";render()}
let BKSEL=null;
document.addEventListener("selectionchange",()=>{const sel=getSelection(),root=document.getElementById("bkp");if(!root||!sel||!sel.rangeCount||sel.isCollapsed){return}
 const r=sel.getRangeAt(0);if(!root.contains(r.startContainer)||!root.contains(r.endContainer))return;
 const pre=document.createRange();pre.selectNodeContents(root);pre.setEnd(r.startContainer,r.startOffset);const st=pre.toString().length,txt=sel.toString();
 if(!txt.trim())return;BKSEL={p:+root.dataset.p,start:st,end:st+txt.length,text:txt};const e=document.getElementById("bksel");if(e)e.textContent="已选：“"+txt.slice(0,16)+(txt.length>16?"…":"")+"”"});
function bkPos(x,y){const root=document.getElementById("bkp");if(!root)return -1;let r=null;if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);else if(document.caretPositionFromPoint){const c=document.caretPositionFromPoint(x,y);if(c){r=document.createRange();r.setStart(c.offsetNode,c.offset)}}
 if(!r||!root.contains(r.startContainer))return -1;const pre=document.createRange();pre.selectNodeContents(root);pre.setEnd(r.startContainer,r.startOffset);return pre.toString().length}
function bkTap(e){const g=getSelection();if(g&&!g.isCollapsed)return;const b=bkBook();if(!b)return;const pages=bookPages(b.text),p=Math.max(0,Math.min(pages.length-1,V.p??b.progress??0)),t=pages[p],pos=bkPos(e.clientX,e.clientY);if(pos<0)return;
 let st=pos;while(st>0&&!/[。！？!?\n]/.test(t[st-1]))st--;let en=pos;while(en<t.length&&!/[。！？!?\n]/.test(t[en]))en++;if(en<t.length&&t[en]!=="\n")en++;
 if(en<=st)return;V.bksel=BKSEL={p,start:st,end:en,text:t.slice(st,en)};render()}
function bkPara(){const b=bkBook(),sl=V.bksel;if(!b||!sl)return;const t=bookPages(b.text)[sl.p];let st=sl.start,en=sl.end;while(st>0&&t[st-1]!=="\n")st--;while(en<t.length&&t[en]!=="\n")en++;V.bksel=BKSEL={p:sl.p,start:st,end:en,text:t.slice(st,en)};render()}
function bkClearSel(){V.bksel=null;BKSEL=null;try{getSelection().removeAllRanges()}catch(e){}render()}
function bkSide(){V.bkSide=!V.bkSide;render()}
function bkAddMine(){const b=bkBook();if(!b)return;if(!BKSEL||BKSEL.p!==(V.p??b.progress??0))return toast("先点一句话，或长按选中文字");const sl=BKSEL;
 askText("批注","写下你的想法",note=>{if(!note)return;const id="a"+Date.now();(b.ann=b.ann||[]).push({id,page:sl.p,start:sl.start,end:sl.end,quote:sl.text.slice(0,60),who:"user",note,replies:[],ts:Date.now()});BKSEL=null;V.bksel=null;save();render();if(S.bookCfg.auto&&textReady()&&bkReaders(b).length)bkAIReply(id,true)})}
function bkReply(id){const b=bkBook(),a=(b.ann||[]).find(x=>x.id===id);if(!a)return;askText("回复","写下你的回复",note=>{if(!note)return;(a.replies=a.replies||[]).push({who:"user",note,ts:Date.now()});save();render();if(S.bookCfg.auto&&textReady()&&bkReaders(b).length)bkAIReply(id,true)})}
async function bkAIReply(id,quiet){const b=bkBook();if(!b)return;const a=(b.ann||[]).find(x=>x.id===id);if(!a)return;const rs=bkReaders(b);if(!rs.length)return toast("先在侧栏邀请一位角色");if(!textReady())return toast("请先配置文本 API");
 const au=a.who!=="user"&&rs.find(c=>c.id===a.who),c=au||rs[Math.floor(Math.random()*rs.length)],nm=w=>w==="user"?"我":((S.chars.find(x=>x.id===w)||{}).name||"?");
 const th=[nm(a.who)+"的批注："+a.note].concat((a.replies||[]).map(r=>nm(r.who)+"："+r.note)).join("\n");if(!quiet)toast(c.name+" 正在回复…");
 try{const out=await callAI(sysOf(c)+"\n你正在和用户一起读《"+b.title+"》。下面是围绕原文「"+a.quote+"」的批注讨论。请以你的人设（你是"+c.name+"）回复最后一条，1-2 句，只输出回复正文。",[{role:"user",content:th}],"一起阅读",400,memKey(c));
  if(out){(a.replies=a.replies||[]).push({who:c.id,note:String(out).trim(),ts:Date.now()});save();if(V.n==="bookr"&&V.id===b.id)render()}}catch(e){if(!quiet)toast("回复失败")}}
async function bookAnnotate(quiet){const b=bkBook();if(!b)return;const rs=bkReaders(b);if(!rs.length)return toast("先邀请一位角色一起读");if(!textReady())return toast("请先配置文本 API");
 const pages=bookPages(b.text),p=Math.max(0,Math.min(pages.length-1,V.p??b.progress??0)),text=pages[p];
 const list=quiet?[rs[Math.floor(Math.random()*rs.length)]]:rs;if(!quiet)toast("角色正在批注…");
 for(const c of list){try{const old=(b.ann||[]).filter(a=>a.page===p).map(a=>"- 「"+a.quote+"」"+a.note).join("\n");
  const out=await callAI(sysOf(c)+"\n你正在和用户一起读一本书《"+b.title+"》。请按你的人设，在下面这页里挑 1-3 处有感触的句子或整段，留下批注。只输出 JSON 数组：[{\"quote\":\"必须逐字摘自原文的句子或整段\",\"note\":\"你的批注，符合人设，1-2 句，不要复述原文\"}]。"+(old?"\n本页已有批注（不要重复）：\n"+old:""),[{role:"user",content:"第"+(p+1)+"页：\n"+text}],"一起阅读",700,memKey(c));
  parseArr(out||"").slice(0,3).forEach(it=>{const q=String(it.quote||"").trim(),n=String(it.note||"").trim(),i=q?text.indexOf(q):-1;if(i<0||!n)return;(b.ann=b.ann||[]).push({id:"a"+Date.now()+Math.random().toString(36).slice(2,5),page:p,start:i,end:i+q.length,quote:q.slice(0,60),who:c.id,note:n,ts:Date.now()})})}catch(e){if(!quiet)toast(c.name+" 批注失败")}}
 save();if(V.n==="bookr"&&V.id===b.id&&(V.p??b.progress??0)===p)render()}
function vBookReader(){const b=bkBook();if(!b)return nav(I.back+" 书库","图书","","go('book')");const pages=bookPages(b.text),N=pages.length,p=Math.max(0,Math.min(N-1,V.p??b.progress??0)),theme=S.bookCfg.theme||"paper",font=S.bookCfg.font||18;b.progress=p;save();
 const rs=bkReaders(b),bar=(n,c)=>`<div style="flex:1;height:5px;border-radius:3px;background:rgba(128,128,128,.25);overflow:hidden"><div style="width:${Math.round((n+1)/N*100)}%;height:100%;background:${c}"></div></div>`,sel=(V.bksel&&V.bksel.p===p)?V.bksel:null;
 const side=V.bkSide?`<div style="position:fixed;right:0;top:92px;bottom:0;width:78%;max-width:320px;z-index:60;background:var(--bg,#fff);color:var(--tx,#000);box-shadow:-8px 0 30px rgba(0,0,0,.25);border-radius:18px 0 0 0;padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 14px);overflow:auto"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>一起读</b><span onclick="bkSide()" style="color:var(--tx2)">收起 ›</span></div>
 <div style="font-size:calc(12px * var(--fs,1));opacity:.7;margin-bottom:6px">邀请角色</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">${S.chars.map(c=>`<div class="bkchar ${(b.readers||[]).includes(c.id)?"on":""}" onclick="bkInvite('${c.id}')">${av(c,28)}<span>${esc(c.name)}</span></div>`).join("")||'<span style="opacity:.6">还没有角色</span>'}</div>
 <div style="font-size:calc(12px * var(--fs,1));opacity:.7;margin-bottom:4px">阅读进度</div><div style="font-size:calc(12px * var(--fs,1))"><div style="display:flex;align-items:center;gap:8px;margin:5px 0"><span style="width:54px">我</span>${bar(p,"#2a7de1")}<span style="width:54px;text-align:right">${p+1}/${N}</span></div>${rs.map(c=>{const n=Math.min(N-1,(b.cp||{})[c.id]||0);return `<div style="display:flex;align-items:center;gap:8px;margin:5px 0"><span style="width:54px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.name)}</span>${bar(n,"#f09a2a")}<span style="width:54px;text-align:right">${n+1}/${N}</span></div>`}).join("")}</div>
 <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px"><button class="bkreadbtn" onclick="bookAnnotate()">让 TA 批注本页</button><button class="bkreadbtn" onclick="toggleBookAuto()">角色自动批注 / 回复：${S.bookCfg.auto?"开":"关"}</button></div></div>`:"";
 const sheet=V.bkAnn?`<div style="position:fixed;left:0;right:0;bottom:0;max-height:60%;overflow:auto;z-index:70;background:var(--bg,#fff);color:var(--tx,#000);border-radius:18px 18px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.25);padding:14px 16px calc(env(safe-area-inset-bottom,0px) + 14px)"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>批注</b><span onclick="bkClose()" style="color:var(--tx2)">关闭</span></div>${String(V.bkAnn).split(",").map(id=>(b.ann||[]).find(a=>a.id===id)).filter(Boolean).map(a=>{const who=w=>w==="user"?S.user:(S.chars.find(x=>x.id===w)||{name:"?"}),line=(w,t,del)=>`<div style="display:flex;gap:8px;margin:8px 0">${av(who(w),26)}<div style="flex:1"><b style="font-size:calc(13px * var(--fs,1))">${esc(w==="user"?"我":who(w).name)}</b>${del||""}<div style="white-space:pre-wrap;line-height:1.55;margin-top:2px">${esc(t)}</div></div></div>`;
  return `<div style="margin:12px 0 18px"><div style="padding-left:10px;border-left:3px solid rgba(128,128,128,.4);color:var(--tx2);font-size:calc(13px * var(--fs,1))">${esc(a.quote)}</div>${line(a.who,a.note,a.who==="user"?`<span style="float:right;color:#f33" onclick="bkDel('${a.id}')">删除</span>`:"")}${(a.replies||[]).map(r=>`<div style="margin-left:22px">${line(r.who,r.note)}</div>`).join("")}<div style="display:flex;gap:10px;margin-left:34px"><button class="pill" onclick="bkReply('${a.id}')">回复</button><button class="pill" onclick="bkAIReply('${a.id}')">让 TA 回复</button></div></div>`}).join("")}</div>`:"";
 return nav(I.back+" 书库",esc(b.title),"Aa","go('book')","toggleBookSet()")+`<div class="body bkreader ${theme}" style="--bkfont:${font}px"><div class="bkpage" id="bkp" data-p="${p}" style="white-space:pre-wrap" onclick="bkTap(event)">${bkHTML(b,pages[p],p)}</div>${sel?`<div style="display:flex;gap:10px;align-items:center;padding:6px 4px"><button class="bkreadbtn" onclick="bkAddMine()">批注</button><button class="bkreadbtn" onclick="bkPara()">选整段</button><button class="bkreadbtn" onclick="bkClearSel()">取消</button></div>`:`<div id="bksel" style="font-size:calc(11px * var(--fs,1));opacity:.5;text-align:center;padding:4px">点一句话或长按选字，即可批注</div>`}<div class="bkfoot"><button onclick="bookPage(-1)" ${p<=0?"disabled":""}>‹</button><span>${p+1} / ${N}</span><button onclick="bookPage(1)" ${p>=N-1?"disabled":""}>›</button></div>
 ${V.bkSide?"":`<div onclick="bkSide()" style="position:fixed;right:0;top:46%;z-index:40;padding:14px 6px 14px 9px;border-radius:14px 0 0 14px;background:rgba(128,128,128,.28);font-size:calc(15px * var(--fs,1))">👥</div>`}${V.set?`<div class="bkset"><div class="bkrow2"><span>字号</span><button onclick="setBookFont(-1)">A−</button><b>${font}</b><button onclick="setBookFont(1)">A＋</button></div><div class="bkrow2"><span>主题</span><button onclick="setBookTheme('paper')">纸张</button><button onclick="setBookTheme('white')">白色</button><button onclick="setBookTheme('night')">夜间</button></div></div>`:""}${side}${sheet}</div>`}
function toggleBookSet(){V.set=!V.set;render()}const APP_SET_INFO={list:{t:"聊天设置",img:"line"},x:{t:"X 设置",img:"x"},ig:{t:"Ins 设置",img:"ig"},cal:{t:"日历 设置"},book:{t:"图书 设置"}};
function bubbleName(v){return v==="square"?"方角":v==="minimal"?"极简":"圆角"}
function appImgKey(id){return id==="list"?"line":id}
/* ==================== 记忆 / iCloud / suki ==================== */
function memKey(c){const u=activeUser();return (u?u.id:"user")+":"+(c?memOf(c):"")}
function memToday(){return evDay(Date.now())}
function agLabel(s){return s==="done"?"已履行":s==="cancelled"?"已取消":s==="changed"?"已改期":"生效中"}
function memBlank(){return {state:{status:"",since:"",updatedAt:""},breakthroughs:[],anniversaries:[],agreements:[],notes:[],updatedAt:""}}
function migrateMem(m){
 const ann=[],agr=[];
 (Array.isArray(m.milestones)?m.milestones:[]).forEach((e,i)=>{
  if(!e||!e.title||!e.date)return;
  const kind=String(e.kind||"纪念日");
  if(kind.indexOf("约定")>=0)agr.push({id:"ag_"+String(e.id||i),date:e.date,content:e.title,status:"active"});
  else if(kind.indexOf("纪念")>=0||kind.indexOf("生日")>=0||kind.indexOf("节日")>=0)ann.push({id:"an_"+String(e.id||i),date:e.date,kind:kind,title:e.title,repeat:"yearly"});
 });
 return {state:{status:String((m.state&&m.state.status)||""),since:"",updatedAt:""},breakthroughs:[],anniversaries:ann,agreements:agr,notes:[],updatedAt:m.updatedAt||new Date().toISOString()};
}
function memStruct(c){
 const k=memKey(c);if(!S.mem.struct)S.mem.struct={};
 let m=S.mem.struct[k];
 if(!m||typeof m!=="object"||Array.isArray(m))m=memBlank();
 if(!Array.isArray(m.breakthroughs)&&(m.events||m.milestones||m.profile||m.summary))m=migrateMem(m);
 m.state=(m.state&&typeof m.state==="object")?m.state:{};
 m.state.status=String(m.state.status||"");m.state.since=String(m.state.since||"");m.state.updatedAt=m.state.updatedAt||"";
 ["breakthroughs","anniversaries","agreements","notes"].forEach(f=>{if(!Array.isArray(m[f]))m[f]=[]});
 if(typeof m.updatedAt!=="string")m.updatedAt="";
 S.mem.struct[k]=m;return m;
}
function memoryContext(m){
 if(!m||typeof m!=="object")return "";
 if(!Array.isArray(m.breakthroughs)&&(m.events||m.milestones||m.profile||m.summary))m=normalizeMem(m);
 const p=[],s=m.state||{};
 if(s.status)p.push("【关系状态】"+s.status+(s.since?"（自 "+s.since+"）":""));
 const dl=(a,b)=>String(b.date||"").localeCompare(String(a.date||""));
 const bt=(m.breakthroughs||[]).filter(x=>!x.deleted).slice().sort(dl).slice(0,5);
 if(bt.length)p.push("【关键突破】\n"+bt.map(x=>"- "+(x.date||"")+"｜"+(x.event||"")+(x.from||x.to?"（"+(x.from||"未记录")+"→"+(x.to||"未记录")+"）":"")).join("\n"));
 const an=(m.anniversaries||[]).filter(x=>!x.deleted).slice().sort((a,b)=>String(a.date||"").localeCompare(String(b.date||""))).slice(0,4);
 if(an.length)p.push("【纪念日】\n"+an.map(x=>"- "+(x.date||"")+"｜"+(x.title||"")+"（"+(x.kind||"纪念")+(x.lunar?"，农历":"")+"）").join("\n"));
 const ag=(m.agreements||[]).filter(x=>!x.deleted&&x.status!=="cancelled").slice(0,5);
 if(ag.length)p.push("【约定】\n"+ag.map(x=>"- "+(x.date||"")+"｜"+(x.content||"")+"（"+agLabel(x.status)+"）").join("\n"));
 const nt=(m.notes||[]).filter(x=>!x.deleted).slice(0,6);
 if(nt.length)p.push("【用户明确要求记住】\n"+nt.map(x=>"- "+[x.kind||"",x.content||""].filter(Boolean).join("｜")).join("\n"));
 return p.join("\n\n").slice(0,1500);
}
function vProfile(){const u=S.user||{name:"我",emoji:"😎",bg:"#5e5ce6"};return nav(I.back+" 设置","个人资料","","go('set')")+`<div class="body set"><div class="big">${av(u,120)}<div style="font-size:calc(20px * var(--fs,1));font-weight:600">${esc(u.name||"我")}</div><button class="pill" onclick="$('#pf').click()">换头像</button><input id="pf" type="file" accept="image/*" hidden onchange="upUser(this)"></div><div class="gh">二级页面</div><div class="grp"><div class="row" onclick="go('icloud')"><div class="t"><b>iCloud</b><span>按角色隔离的动态记忆、上下文与整理</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('accounts')"><div class="t"><b>切换账户</b><span>切换当前用户卡</span></div><span class="chev">${I.chev}</span></div><div class="row" onclick="go('langset')"><div class="t"><b>切换语言</b><span>中文 · 日本語 · 한국어 · English</span></div><span class="chev">${I.chev}</span></div></div><div style="height:40px"></div></div>`}
function vICloud(){
 const chars=S.chars||[],cid=V.cid||((chars[0]||{}).id||""),c=chars.find(x=>x.id===cid)||chars[0],tab=V.tab||"state";
 if(!c)return nav(I.back+" 个人资料","iCloud","","go('profile')")+`<div class="body set"><div class="pcard"><h3>还没有人物</h3><p class="hint">先去「设置 → 通用 → 人物」添加一位，再回来查看角色记忆。</p></div></div>`;
 if(tab==="ev"&&!V.evBusy){V.evBusy=1;evLoadTab(c.id).then(()=>{V.evBusy=0}).catch(()=>{V.evBusy=0})}
 const mkey=memKey(c),M=memStruct(c);
 const tabs=[["state","状态"],["breakthroughs","突破"],["anniversaries","纪念"],["agreements","约定"],["notes","记住"],["ev","事件"]];
 const dDesc=(a,b)=>String(b.date||"").localeCompare(String(a.date||""));
 const bt=(M.breakthroughs||[]).filter(x=>!x.deleted).slice().sort(dDesc);
 const an=(M.anniversaries||[]).filter(x=>!x.deleted).slice().sort((a,b)=>String(a.date||"").localeCompare(String(b.date||"")));
 const ag=(M.agreements||[]).filter(x=>!x.deleted).slice().sort(dDesc);
 const nt=(M.notes||[]).filter(x=>!x.deleted).slice().sort(dDesc);
 const emptyRow=t=>'<div class="row" style="cursor:default"><span style="color:var(--tx2)">'+t+'</span></div>';
 let sec="";
 if(tab==="state"){
  const last=bt[0];
  sec=`<div class="gh">关系状态（只由关键突破更新）</div><div class="grp">
   <div class="row" style="cursor:default"><div class="t"><b>当前状态</b><span>${esc(M.state.status||"还没有状态变化记录")}</span></div></div>
   <div class="row" style="cursor:default"><div class="t"><b>自</b><span>${esc(M.state.since||"—")}</span></div></div>
   <div class="row" style="cursor:default"><div class="t"><b>最近一次突破</b><span>${last?esc((last.date||"")+" · "+(last.event||"")):"—"}</span></div></div>
  </div><div class="gf">只有关系、身份或承诺发生明确变化时才会改写；日常聊天不会改动它。</div>`;
 }else if(tab==="breakthroughs"){
  sec=`<div class="gh">关键突破</div><div class="grp">${bt.length?bt.map(x=>`<div class="row" style="cursor:default;align-items:flex-start"><div class="t"><b>${esc(x.event||"事件")}</b><span>${esc(x.date||"")}${x.from||x.to?" · "+esc((x.from||"?")+" → "+(x.to||"?")):""}</span></div></div>`).join(""):emptyRow("还没有构成状态变化的突破")}</div><div class="gf">只记关系/身份/承诺的明确变化：表白、确认关系、分手、求婚、同居、结婚、重大秘密、不可逆决定。普通答应不记。</div>`;
 }else if(tab==="anniversaries"){
  sec=`<div class="gh">纪念日</div><div class="grp">${an.length?an.map(x=>`<div class="row" style="cursor:default;align-items:flex-start"><div class="t"><b>${esc(x.title||"纪念")}</b><span>${esc(x.date||"")} · ${esc(x.kind||"纪念日")}${x.lunar?" · 农历":""}${x.repeat==="yearly"?" · 每年":""}</span></div></div>`).join(""):emptyRow("还没有记录纪念日")}</div><div class="gf">只记有明确日期的节日、生日与纪念日；公历默认，农历会标注；日期未知不记。</div>`;
 }else if(tab==="agreements"){
  sec=`<div class="gh">约定</div><div class="grp">${ag.length?ag.map(x=>`<div class="row" style="cursor:default;align-items:flex-start"><div class="t"><b>${esc(x.content||"约定")}</b><span>${esc(x.date||"")}</span></div><span class="stpill ${x.status==="done"?"done":x.status==="cancelled"?"off":""}">${agLabel(x.status)}</span></div>`).join(""):emptyRow("还没有记录约定")}</div><div class="gf">同一条约定只记一次；改期、取消、履行只更新状态，不新增记录。</div>`;
 }else if(tab==="ev"){
  sec='<div class="gh">事件流</div><div class="grp">'+((V.evList&&V.evList.length)?V.evList.map(function(e){return '<div class="row" style="cursor:default;align-items:flex-start"><div class="t"><b>'+esc(e.text.slice(0,42))+'</b><span>'+esc(evDay(e.ts)+" · "+e.app)+'</span></div></div>'}).join(''):'<div class="row" style="cursor:default"><span style="color:var(--tx2)">还没有事件</span></div>')+'</div><div class="gf">每个角色独立的事件流，按时间倒序，最多显示 40 条。</div>';
 }else{
  sec=`<div class="gh">记住（用户明确要求）</div><div class="grp">${nt.length?nt.map(x=>`<div class="row" style="cursor:default;align-items:flex-start"><div class="t"><b>${esc(x.content||"")}</b><span>${esc(x.date||"")} · ${esc(x.kind||"设定")}</span></div></div>`).join(""):emptyRow("用户还没有说过“记住…”")}</div><div class="gf">只有你明确说“记住”的偏好、设定、禁忌、气氛或表达，才会出现在这里。</div>`;
 }
 return nav(I.back+" 个人资料","iCloud","","go('profile')")+`<div class="body set">
 <div class="pcard"><h3>角色记忆</h3><p class="hint">按账户和角色隔离；只由 AI 从对话中提取，不可手动填写。</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${chars.map(x=>`<span class="chip ${x.id===(c&&c.id)?"on":""}" onclick="go('icloud',{cid:'${x.id}',tab:'${tab}'})">${esc(x.name)}</span>`).join("")}</div>
  <div class="row" style="padding:10px 0 0" onclick="go('suki',{cid:'${c?c.id:""}'})"><div class="t"><b style="color:#c46b79">在 suki 中查看</b><span>突破、纪念与约定的情侣视角</span></div><span class="chev">${I.chev}</span></div>
 </div>
 <div style="display:flex;gap:6px;overflow-x:auto;padding:10px 16px">${tabs.map(x=>`<span class="chip ${tab===x[0]?"on":""}" onclick="go('icloud',{cid:'${c?c.id:""}',tab:'${x[0]}'})">${x[1]}</span>`).join("")}</div>
 ${sec}
 <div class="gh">总结与备份</div>
 <div class="grp">
  <div class="row" style="cursor:default"><div class="t"><b>历史保留轮数</b><span>超出后截断旧对话</span></div><input class="f" type="number" min="1" max="100" value="${S.mem.rounds||20}" style="width:72px;text-align:right;padding:0" oninput="S.mem.rounds=Math.max(1,Math.min(100,+this.value||20));save()"></div>
  <div class="row" style="cursor:default"><div class="t"><b>自动总结</b><span>每 8 条我方消息自动总结一次</span></div><div class="sw ${S.mem.auto?"on":""}" onclick="S.mem.auto=!S.mem.auto;save();render()"></div></div>
  <div class="row" onclick="organizeMemory(${c?`S.chars.find(x=>x.id==='${c.id}')`:"null"})"><div class="t"><b>一键总结</b><span>让 AI 按突破/纪念/约定重新整理</span></div><span class="chev">${I.chev}</span></div>
 </div>
 <div class="grp">
  <div class="row" onclick="exportMemory('${mkey}')"><b style="font-weight:400;color:var(--blue)">导出结构化 JSON</b><span class="chev">${I.chev}</span></div><div class="row" onclick="exportMemoryAll()"><b style="font-weight:400;color:var(--blue)">导出全部事件流</b><span class="chev">${I.chev}</span></div>
  <div class="row" onclick="$('#memimp').click()"><b style="font-weight:400;color:var(--blue)">导入 JSON 备份</b><span class="chev">${I.chev}</span></div>
  <div class="row danger" onclick="clearMemory('${mkey}')">清空这个角色的记忆</div>
 </div>
 <input id="memimp" type="file" accept="application/json,.json" hidden onchange="importMemory(this)">
 <div class="gf">数据在本机 LocalStorage，可用 JSON 导入导出备份；记忆只增不改写历史，状态与约定按规则更新。</div>
 <div style="height:40px"></div></div>`;
}
function memChar(){const chars=S.chars||[],cid=V.cid||((chars[0]||{}).id||"");return chars.find(x=>x.id===cid)||chars[0]}
function vAccounts(){const list=S.users||[],act=activeUser();return nav(I.back+" 个人资料","切换账户","","go('profile')")+`<div class="body set"><div class="grp" style="margin-top:16px">${list.map(u=>`<div class="row" onclick="switchUser('${u.id}')"><div style="display:flex;gap:12px;align-items:center;min-width:0">${av({name:u.name,img:u.img,emoji:u.emoji||"🪪",bg:BG[hash(u.id)%BG.length]},44)}<div class="t"><b>${esc(u.name)}</b><span>${act&&act.id===u.id?"当前账户":"点击切换"}</span></div></div><span class="chev">${act&&act.id===u.id?"已激活":I.chev}</span></div>`).join("")||'<div class="row"><span style="color:var(--tx2)">还没有用户卡</span></div>'}</div><div class="gf">切换账户只改变当前用户身份，不会修改用户卡内容。</div><div style="height:40px"></div></div>`}
function switchUser(id){S.activeUser=id;const u=(S.users||[]).find(x=>x.id===id);if(u){S.user.name=u.name||S.user.name;S.user.img=u.img||null;S.user.emoji=u.emoji||S.user.emoji}save();applyUI();toast("已切换账户");go("accounts")}
function sukiDays(date,repeat){const d=new Date(String(date||"")+"T00:00:00");if(isNaN(d.getTime()))return null;const now=new Date();now.setHours(0,0,0,0);const next=new Date(d);if(repeat==="yearly"){next.setFullYear(now.getFullYear());if(next<now)next.setFullYear(now.getFullYear()+1)}const n=Math.round((next-now)/864e5);return n>=0?n:null}
function vSuki(){
 const chars=S.chars||[],cid=V.cid||((chars[0]||{}).id||""),c=chars.find(x=>x.id===cid)||chars[0],u=activeUser()||S.user;
 if(!c)return nav("","archive","","","","sukiNav")+`<div class="body suki"><div class="sukiEmpty">还没有人物。先去「设置 → 通用 → 角色卡」添加一位，并用手机号添加好友。<button class="sukiGo" onclick="go('cards')">去添加 ›</button></div></div>`;
 const M=memStruct(c),st=M.state||{};
 const dDesc=(a,b)=>String(b.date||"").localeCompare(String(a.date||""));
 const bt=(M.breakthroughs||[]).filter(x=>!x.deleted).slice().sort(dDesc);
 const an=(M.anniversaries||[]).filter(x=>!x.deleted).slice().sort((a,b)=>String(a.date||"").localeCompare(String(b.date||"")));
 const ag=(M.agreements||[]).filter(x=>!x.deleted).slice().sort(dDesc);
 const chips=[st.status,st.since?"自 "+st.since:""].filter(Boolean);
 return nav("","archive","","","","sukiNav")+`<div class="body suki"><div class="sukiHero"><div class="sukiBrand">suki<span>.</span></div><div class="sukiTag">our little archive</div><div class="sukiCouple"><div>${av(u,66)}</div><span class="sukiHeart">♡</span><div>${av(c,66)}</div></div><div class="sukiNames">${esc(u.name||"我")} <em>with</em> ${esc(c?c.name:"—")}</div><div class="sukiChips">${chips.length?chips.map(x=>`<span>${esc(x)}</span>`).join(""):'<span>还没有关系突破</span>'}</div></div><div class="sukiChars">${chars.map(x=>`<span class="chip ${x.id===(c&&c.id)?"on":""}" onclick="go('suki',{cid:'${x.id}'})">${esc(x.name)}</span>`).join("")}</div><div class="sukiStats"><div><b>${bt.length}</b><span>turning points</span></div><div><b>${an.length}</b><span>little dates</span></div><div><b>${ag.filter(x=>x.status==="active").length}</b><span>promises</span></div></div><div class="sukiSec"><div class="sukiSecHead"><h3>our story</h3><span>关键突破</span></div>${bt.length?bt.map(e=>`<div class="sukiEvent"><div class="sukiDot"></div><div class="sukiEventBody"><div class="sukiEventTop"><b>${esc(e.event||"事件")}</b><span>${esc(e.date||"")}</span></div>${e.from||e.to?`<div class="sukiChange">${esc(e.from||"?")} <i>→</i> ${esc(e.to||"?")}</div>`:""}</div></div>`).join(""):'<div class="sukiEmpty">和 '+esc(c?c.name:"TA")+' 多聊几句，关系真正变化的那一刻会被 AI 记在这里。<button class="sukiGo" onclick="go(\'chat\',{id:\''+(c?c.id:"")+'\'})">去聊几句 ›</button></div>'}</div><div class="sukiSec"><div class="sukiSecHead"><h3>little dates</h3><span>纪念日</span></div><div class="sukiDates${an.length===1?" single":""}">${an.length?an.map(e=>`<div class="sukiDate"><div class="sukiDateTop"><b>${esc(e.title||"纪念")}</b><span>${esc(e.kind||"纪念日")}</span></div><div class="sukiDateDay">${esc(e.date||"")}</div>${(()=>{const k=sukiDays(e.date,e.repeat);return k===null?"":`<div class="sukiUntil">${k===0?"就是今天":"还有 "+k+" 天"}</div>`})()}<p>${e.repeat==="yearly"?"每年这一天":"仅此一次"}${e.lunar?" · 农历":""}</p></div>`).join(""):'<div class="sukiEmpty">还没有有明确日期的纪念日。生日、节日或明确纪念日才会被记下。</div>'}</div></div><div class="sukiSec"><div class="sukiSecHead"><h3>promises</h3><span>约定</span></div>${ag.length?ag.map(e=>`<div class="sukiPromise"><div><b>${esc(e.content||"约定")}</b><span>${esc(e.date||"")}</span></div><span class="stpill ${e.status==="done"?"done":e.status==="cancelled"?"off":""}">${agLabel(e.status)}</span></div>`).join(""):'<div class="sukiEmpty">还没有约定。说定的约会、一起要做的事会记在这里，改期或履行只更新状态。</div>'}</div><div class="sukiFoot">only what changed · suki</div></div>`;
}


/* ===== 重建：callAI / 账单 ===== */
function logUse(tag,u,sys,msgs,out){
 const A=S.ai||{},pu=t=>Math.round((+t||0))/1e6;
 const hit=+((u||[])[0]||0),miss=+((u||[])[1]||0),outT=+((u||[])[2]||0);
 const cost=hit*pu(A.priceHit)+miss*pu(A.priceMiss)+outT*pu(A.priceOut);
 S.bill=S.bill||[];
 S.bill.unshift({ts:Date.now(),tag:String(tag||"聊天"),hit:hit,miss:miss,out:outT,cost:cost});
 if(S.bill.length>300)S.bill=S.bill.slice(0,300);
}
async function callAI(sys,msgs,tag,max,withMemory){
 const A=S.ai||{},P=S.params||{};
 let system=sys||"";
 if(typeof withMemory==="string"||withMemory===true){
  try{const memRaw=await memBlock(withMemory===true?null:withMemory,msgs||[]);if(memRaw&&memRaw.trim())system=system+"\n\n"+memRaw.trim()}catch(e){}
 }
 const temp=clampN(P.temperature,0,2,0.85),topP=clampN(P.topP,0,1,0.95),rep=clampN(P.rep,0.8,1.5,1.12);
 const mt=Math.max(64,Math.min(8192,Math.round(+max||P.maxTokens||800)));
 const hist=(msgs||[]).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content==null?"":m.content)}));
 let r,d,out="";
 if(A.provider==="anthropic"){
  r=await fetch(apiUrl(A,"/messages"),{method:"POST",headers:apiHeaders("text"),body:JSON.stringify({model:A.model,max_tokens:mt,temperature:temp,top_p:topP,system:system,messages:hist})});
  d=await r.json();
  if(!r.ok)throw new Error((d&&d.error&&d.error.message)||("HTTP "+r.status));
  out=(d.content||[]).map(x=>x.text||"").join("");
 }else{
  const body={model:A.model,messages:[{role:"system",content:system}].concat(hist),temperature:temp,top_p:topP,max_tokens:mt};
  if(rep&&Math.abs(rep-1)>0.001)body.frequency_penalty=Math.max(-2,Math.min(2,(rep-1)*1.2));
  r=await fetch(apiUrl(A,"/chat/completions"),{method:"POST",headers:apiHeaders("text"),body:JSON.stringify(body)});
  d=await r.json();
  if(!r.ok)throw new Error((d&&d.error&&d.error.message)||("HTTP "+r.status));
  const ch=(d.choices||[])[0]||{};
  out=(ch.message&&ch.message.content)||ch.text||"";
 }
 const u=usageFrom(A.provider,d,system,msgs,out);
 try{recordTextUsage(A.provider,d,u,system,msgs,out)}catch(e){}
 try{logUse(tag||(String(sys).indexOf("你是翻译")===0?"翻译":"聊天"),[u.hit,u.miss,u.out],system,msgs,out)}catch(e){}
 return String(out||"").trim()
}

/* ===== 重建：API / 记忆 / App 设置 / 人物聊天设置 ===== */
async function apiTest(){toast("测试中…");try{const r=await callAI("只回答 ok",[{role:"user",content:"ping"}],undefined,16,false);toast("连接成功："+String(r||"").slice(0,24))}catch(e){toast("失败："+String(e&&e.message||e).slice(0,40))}}
function vAPI(){
 const A=S.ai||{},G=S.img||{},T=S.tts||{},U=S.usage||{};
 const OP=V.apiOpen||{};
 const tog=id=>{V.apiOpen=Object.assign({},V.apiOpen);V.apiOpen[id]=!V.apiOpen[id];render()};
 const sec=(id,title,sub,body)=>`<div class="grp"><div class="row" onclick="V.apiOpen=Object.assign({},V.apiOpen);V.apiOpen['${id}']=!V.apiOpen['${id}'];render()"><div class="t"><b>${title}</b><span>${sub||""}</span></div><span class="chev" style="transform:rotate(${OP[id]?90:0}deg);transition:transform .15s">${I.chev}</span></div>${OP[id]?body:""}</div>`;
 const row=(k,lb,val,ph,type)=>`<div class="row" style="cursor:default;display:flex;gap:10px;align-items:center"><span style="width:74px;color:var(--tx2);font-size:13px;flex:none">${lb}</span><input class="f" style="flex:1" type="${type||"text"}" placeholder="${ph||""}" value="${esc(val||"")}" oninput="${k}=this.value;save()"></div>`;
 const bill=(S.bill||[]).slice(0,8);
 const sum=(S.bill||[]).reduce((x,y)=>x+(+y.cost||0),0);
 const textBody=`${row("S.ai.base","接口地址",A.base,"https://api.deepseek.com")}${row("S.ai.key","API Key",A.key,"sk-…","password")}${row("S.ai.model","模型",A.model,"deepseek-chat")}<div class="row" style="cursor:default;display:flex;gap:8px;padding:8px 12px"><span onclick="S.ai.provider='openai';save();render()" style="flex:1;text-align:center;padding:7px;border-radius:9px;background:${A.provider!=="anthropic"?"var(--blue)":"var(--bg2)"};color:${A.provider!=="anthropic"?"#fff":"var(--tx)"};font-size:13px">OpenAI 兼容</span><span onclick="S.ai.provider='anthropic';save();render()" style="flex:1;text-align:center;padding:7px;border-radius:9px;background:${A.provider==="anthropic"?"var(--blue)":"var(--bg2)"};color:${A.provider==="anthropic"?"#fff":"var(--tx)"};font-size:13px">Anthropic</span></div><div class="row" onclick="apiModels()"><b style="font-weight:400;color:var(--blue)">拉取可用模型</b></div>${(A.models||[]).length?`<div style="display:flex;gap:6px;flex-wrap:wrap;padding:4px 12px 10px">${A.models.slice(0,18).map(m=>`<span onclick="S.ai.model='${esc(m)}';save();render()" style="padding:4px 8px;border-radius:8px;background:var(--bg2);font-size:12px">${esc(m)}</span>`).join("")}</div>`:""}<div class="row" onclick="apiTest()"><b style="font-weight:400;color:var(--blue)">测试连接</b></div>`;
 const billBody=`${row("S.ai.priceHit","命中价",A.priceHit,"0.5","number")}${row("S.ai.priceMiss","未命中价",A.priceMiss,"2","number")}${row("S.ai.priceOut","输出价",A.priceOut,"8","number")}<div class="row" style="cursor:default"><div class="t"><b>估算合计 ¥${sum.toFixed(2)}</b><span>入 ${(U.textHit||0)+(U.textMiss||0)} tok · 出 ${U.textOut||0} tok · 图 ${U.img||0} 张 · 语音 ${U.ttsChars||0} 字</span></div></div>`;
 const listBody=bill.map(x=>`<div class="row" style="cursor:default"><div class="t"><b>${esc(x.tag||"聊天")} ¥${(+x.cost||0).toFixed(3)}</b><span>${new Date(x.ts).toLocaleString("zh-CN")} · 入 ${(x.hit||0)+(x.miss||0)} / 出 ${x.out||0}</span></div></div>`).join("")+`<div class="row danger" onclick="askOk('清空账单？',()=>{S.bill=[];save();render()})">清空账单</div>`;
 return nav(I.back+" 设置","API","","go('set')")+`<div class="body set">
 ${sec("text","文本模型",(textReady()?"已配置":"待配置")+" · "+(A.model||"未填模型"),textBody)}
 ${sec("money","用量与计费","¥"+sum.toFixed(2)+" · "+(S.bill||[]).length+" 条记录",billBody+"<div style=\"height:8px\"></div>"+listBody)}
 ${sec("img","生图",imageReady()?"已配置":"待配置",row("S.img.base","接口地址",G.base,"https://api.openai.com/v1")+row("S.img.key","API Key",G.key,"sk-…","password")+row("S.img.model","模型",G.model,"gpt-image-1")+row("S.img.price","单价",G.price,"0.15","number"))}
 ${sec("tts","语音",ttsReady()?"已配置":"待配置",row("S.tts.base","接口地址",T.base)+row("S.tts.key","API Key",T.key,"","password")+row("S.tts.model","模型",T.model)+row("S.tts.price","单价",T.price,"3.5","number"))}
 <div style="height:40px"></div></div>`
}
async function apiModels(){
 const A=S.ai||{};if(!A.base)return toast("先填接口地址");
 try{const r=await fetch(apiUrl(A,"/models"),{headers:apiHeaders("text")});const d=await r.json();
  const list=(d.data||d.models||[]).map(x=>x.id||x.name).filter(Boolean);
  if(!list.length)return toast("没有返回模型");S.ai.models=list;save();render();toast("已获取 "+list.length+" 个模型")
 }catch(e){toast("拉取失败："+String(e&&e.message||e).slice(0,40))}
}
function vMem(){
 const M=S.mem||{},c=(S.chars||[])[0];
 const st=c?memStruct(c):memBlank();
 const cnt=st?((st.agreements||[]).length+(st.anniversaries||[]).length+(st.breakthroughs||[]).length):0;
 return nav(I.back+" 设置","记忆","","go('set')")+`<div class="body set">
 <div class="gh">用户画像（全局）</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>身份</b></div></div><input class="f" placeholder="你是谁" value="${esc((M.profile||{}).identity||"")}" oninput="S.mem.profile.identity=this.value;save()"><div class="row" style="cursor:default"><div class="t"><b>习惯 / 偏好</b></div></div><input class="f" placeholder="作息、口味、雷点" value="${esc((M.profile||{}).habits||"")}" oninput="S.mem.profile.habits=this.value;save()"></div>
 <div class="gh">正史规则（写进长期记忆）</div><div class="grp">${[["line","聊天内容"],["group","群聊"],["social","社交动态（微博/小红书）"],["story","剧本 / 临时脑洞"]].map(([k,lb])=>`<div class="row" style="cursor:default"><div class="t"><b>${lb}</b></div><div class="sw ${(S.canon&&S.canon[k]!==false)?"on":""}" onclick="S.canon=S.canon||{};S.canon['${k}']=S.canon['${k}']===false;save();render()"></div></div>`).join("")}<div class="gf">关闭后该来源不再写入事件记忆，角色不会记得这些内容。</div></div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>每 8 轮自动整理</b><span>把约定 / 纪念日提炼进结构记忆</span></div><div class="sw ${M.auto!==false?"on":""}" onclick="S.mem.auto=S.mem.auto===false;save();render()"></div></div>${(function(){const n=Math.max(2,Math.min(100,+((S.mem&&S.mem.rounds)||20)));return `<div class="row" style="cursor:default;display:flex;gap:10px;align-items:center"><span style="color:var(--tx2);font-size:13px">保留轮数</span><input class="f" style="width:90px;text-align:right" type="number" min="2" max="100" value="${n}" oninput="S.mem.rounds=Math.max(2,Math.min(100,+this.value||20));save()"></div>`})()}</div>
 <div class="gh">当前角色的结构记忆</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>${esc((st.state||{}).status||"未建立关系状态")}</b><span>约定 ${(st.agreements||[]).length} · 纪念日 ${(st.anniversaries||[]).length} · 突破 ${(st.breakthroughs||[]).length}</span></div></div><div class="row" onclick="organizeMemory(null,false)"><b style="font-weight:400;color:var(--blue)">立即整理</b></div><div class="row" onclick="go('memdbg')"><div class="t"><b>记忆调试</b><span>看实际注入的内容</span></div><span class="chev">${I.chev}</span></div><div class="row danger" onclick="clearMemory()">清空并重置记忆</div></div>
 <div class="gf">记忆按「角色卡」聚合，同一张卡在所有 App 共用一份。</div>
 <div style="height:40px"></div></div>`
}
function vMemDbg(){
 const c=(S.chars||[]).find(x=>x.id===V.id)||lineChars()[0]||(S.chars||[])[0];
 if(!c)return nav(I.back+" 设置","记忆调试","","go('set')")+`<div class="body set"><div class="grp"><div class="row" style="cursor:default">还没有角色</div></div></div>`;
 const key=memOf(c),same=(S.chars||[]).filter(x=>memOf(x)===key);
 const rows=same.map(s=>`<div class="row" style="cursor:default"><div class="t"><b>${esc(s.name)}</b><span>${esc(s.app||"qq")} · ${(s.msgs||[]).length} 条消息</span></div></div>`).join("");
 return nav(I.back+" 设置","记忆调试","","go('set')")+`<div class="body set"><div class="gh">记忆键</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>${esc(memKey(c))}</b><span>同一张角色卡共用这份记忆</span></div></div></div><div class="gh">同记忆角色</div><div class="grp">${rows}</div><div class="gh">实际注入</div><div class="grp"><div class="row" style="cursor:default"><div class="t" id="memdbgout"><span>点下面的按钮查看</span></div></div><div class="row" onclick="vMemDbgFill()"><b style="font-weight:400;color:var(--blue)">显示实际注入内容</b></div></div><div style="height:30px"></div></div>`
}
function vMemDbgFill(){const c=(S.chars||[]).find(x=>x.id===V.id)||lineChars()[0]||(S.chars||[])[0];const out=document.getElementById("memdbgout");if(!c||!out)return;memBlock(memKey(c),[{content:"你之前说过什么？"}]).then(txt=>{out.innerHTML="<pre style=\"white-space:pre-wrap;font-size:11px;margin:0\">"+esc(txt||"(空)")+"</pre>"}).catch(e=>{out.textContent="出错："+e.message})}
function vAppSet(){
 const id=V.app||"list",info=(typeof APP_SET_INFO!=="undefined"&&APP_SET_INFO[id])||{t:"聊天设置",img:"line"};
 return nav(I.back+" 设置",info.t,"","go('set')")+`<div class="body set"><div class="gh">生图权限</div><div class="grp"><div class="row" style="cursor:default"><div class="t"><b>允许在这个 App 里生成图片</b></div><div class="sw ${(S.img.perms&&S.img.perms[info.img])?"on":""}" onclick="S.img.perms=S.img.perms||{};S.img.perms['${info.img}']=!S.img.perms['${info.img}'];save();render()"></div></div></div><div class="gf">关闭后该 App 内不会调用生图接口。</div><div style="height:40px"></div></div>`
}
function vContactSet(){
 const c=(S.chars||[]).find(x=>x.id===V.id);if(!c)return go("set");
 return nav(I.back+" 返回",esc(c.name)+" 聊天设置","","go('appset',{app:'list'})")+`<div class="body set"><div class="gh">专属聊天壁纸</div><div class="grp"><div class="row" onclick="$('#cwimg').click()"><b style="font-weight:400;color:var(--blue)">上传壁纸</b></div>${c.chatWall?`<div class="row" onclick="c.chatWall=null;save();render()"><b style="font-weight:400;color:#ff3b30">移除壁纸</b></div>`:""}</div><input id="cwimg" type="file" accept="image/*" hidden onchange="upChatWall(this)"><div style="height:40px"></div></div>`
}
function upChatWall(inp){const f=inp.files&&inp.files[0];const c=(S.chars||[]).find(x=>x.id===V.id);if(!f||!c)return;crop(f,900,1600,.9,u=>{c.chatWall=u;save();render();toast("已设置壁纸")})}

/* --- ported: clearChatWall --- */
function clearChatWall(id){const c=S.chars.find(x=>x.id===id);if(!c)return;c.chatWall=null;save();render()}

/* --- ported: setChatBubble --- */
function setChatBubble(id,v){const c=S.chars.find(x=>x.id===id);if(!c)return;c.bubble=v;save();render()}

/* --- ported: upBubbleImg --- */
function upBubbleImg(inp,which){const f=inp.files&&inp.files[0];if(!f)return;crop(f,900,900,.8,u=>{const bi=bubbleCfg();if(which==="all")bi.user=bi.char=u;else bi[which]=u;save();applyUI();render();toast("气泡图片已保存")})}

/* --- ported: clearBubbleImg --- */
function clearBubbleImg(which){const bi=bubbleCfg();bi[which]=null;save();applyUI();render();toast("已恢复默认气泡")}

/* --- ported: setBubbleArg --- */
function setBubbleArg(key,v){const lim={refract:[0,60],highlight:[0,100],shadow:[0,60]}[key]||[0,100];S.bubbleGlass[key]=Math.max(lim[0],Math.min(lim[1],+v||0));save();applyUI();const id={refract:"bubRefractVal",highlight:"bubHighlightVal",shadow:"bubShadowVal"}[key],b=document.getElementById(id);if(b)b.textContent=S.bubbleGlass[key]+(key==="highlight"?"%":"px")}

/* --- ported: organizeMemory --- */
async function organizeMemory(c,silent){
 const _T=s=>{if(!silent)toast(s)};
 if(!textReady())return _T("请先完成 API 配置");
 if(silent&&c&&Date.now()-((c.orgAt||0))<20*6e4)return;
 const chars=c?[c]:S.chars.slice(0,3),lines=[],m=memStruct(c||chars[0]);
 chars.forEach(char=>{(char.msgs||[]).slice(-13).forEach(x=>{if(x.t)lines.push(char.name+"："+x.t)})});
 if(!lines.length)return _T("还没有可整理的对话");
 const schema='{"state":{"status":"","since":"YYYY-MM-DD"},"breakthroughs":[{"date":"YYYY-MM-DD","event":"","from":"","to":""}],"anniversaries":[{"date":"YYYY-MM-DD","kind":"生日|节日|纪念日","title":"","lunar":false}],"agreements":[{"date":"YYYY-MM-DD","content":"","status":"active|done|cancelled|changed"}],"notes":[{"date":"YYYY-MM-DD","kind":"偏好|设定|禁忌|气氛|表达","content":""}]}';
 const sys=`你是关系记忆整理器。严格按下面的「记忆核心规则」从对话中提取记忆，只输出一个 JSON 对象，不要 Markdown、不要解释。

【核心规则】只记录三类，其他一律不记。

1. 关键性突破：关系/身份/承诺状态发生明确变化的事件，正负都记。如表白、答应表白、确认关系、分手、求婚、同居、结婚、重大秘密揭示、重大不可逆决定。普通答应不记（买咖啡、早点睡、帮忙、多聊天等）；只有答应表白这类构成状态变化的承诺才记。
2. 纪念日：只记明确日期型纪念——节日、生日、明确纪念日。公历默认（lunar:false），农历需标注（lunar:true）。日期未知不记；只存一次；不写气氛、情绪、表达。普通“第一次吃饭/聊得开心”不记，除非用户明确指定为纪念日。
3. 约定：只记明确约定。去重键=对象+约定内容；相同或同义约定只记一次；改期/取消/履行只更新原记录状态，不新增；不同对象分开记。

【唯一例外】用户明确说“记住”的偏好、设定、禁忌、气氛/表达，才可记录到 notes。日常聊天默认严格执行，未明确说“记住”一律不例外。

【禁止记录】气氛变化；情绪、表情、语气、表达“怎么怎么样”；普通答应/承诺/日常流水账；无明确日期的“纪念”；重复约定。

【记录前自检】是否属于三类之一或明确“记住”例外？承诺是否构成状态变化？纪念是否有明确日期？约定是否已有同键记录？不满足就不记。

【已有记录】输入中给出。若同一约定再次出现，只更新它的 status（active=仍有效/done=已履行/cancelled=已取消/changed=已改期），不要重复输出；若纪念日已存在，不要重复输出。

【输出结构】严格使用：`+schema+`。没有内容的字段用空数组。state 仅在出现关键突破时填写：status=突破后的关系状态（如“恋人”“已分手”“已同居”），since=该突破的日期。`;
 const brief={state:m.state||{},breakthroughs:(m.breakthroughs||[]).slice(-20).map(x=>({date:x.date,event:x.event,from:x.from,to:x.to})),anniversaries:(m.anniversaries||[]).map(x=>({date:x.date,kind:x.kind,title:x.title,lunar:!!x.lunar})),agreements:(m.agreements||[]).map(x=>({date:x.date,content:x.content,status:x.status})),notes:(m.notes||[]).map(x=>({kind:x.kind,content:x.content}))};
 const user="已有记录：\n"+JSON.stringify(brief)+"\n\n最近对话：\n"+lines.slice(-40).join("\n");
 try{
  const out=await callAI(sys,[{role:"user",content:user}],"结构化记忆整理",1200,false);
  if(!out)return;
  let raw=String(out).trim().replace(/^```(?:json)?/i,"").replace(/```$/,"").trim();
  const a=raw.indexOf("{"),b=raw.lastIndexOf("}");if(a<0||b<0)throw new Error("返回不是 JSON");
  const d=JSON.parse(raw.slice(a,b+1)),now=new Date().toISOString();
  const arr=f=>Array.isArray(d[f])?d[f].filter(x=>x&&typeof x==="object"):[];
  const norm=s=>String(s||"").replace(/[\s，。、,.!！?？~～·\-—_…]/g,"").toLowerCase();
  const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);

  const dbt=arr("breakthroughs");
  if(dbt.some(e=>/分手|离婚/.test(String(e.event||""))))return;
  const st=d.state||{};
  if(st.status){m.state.status=String(st.status).slice(0,40);m.state.since=String(st.since||(dbt[0]&&dbt[0].date)||m.state.since||"").slice(0,10);m.state.updatedAt=now}

  dbt.forEach(e=>{
   if(!e.event||!e.date)return;
   const date=String(e.date).slice(0,10);
   if(m.breakthroughs.some(x=>!x.deleted&&x.date===date&&x.event===e.event))return;
   m.breakthroughs.push({id:uid("bt"),date:date,event:String(e.event).slice(0,60),from:String(e.from||"").slice(0,30),to:String(e.to||"").slice(0,30),createdAt:now});
  });

  arr("anniversaries").forEach(e=>{
   if(!e.date||!e.title)return;
   const date=String(e.date).slice(0,10),kind=String(e.kind||"纪念日").slice(0,10),title=String(e.title).slice(0,40);
   if(m.anniversaries.some(x=>!x.deleted&&(x.title===title||norm(x.title)===norm(title))&&String(x.date||"").slice(5)===date.slice(5)))return;
   m.anniversaries.push({id:uid("an"),date:date,kind:kind,title:title,lunar:!!e.lunar,repeat:"yearly",createdAt:now});
  });

  arr("agreements").forEach(e=>{
   const content=String(e.content||"").trim();if(!content)return;
   const status=["active","done","cancelled","changed"].indexOf(e.status)>=0?e.status:"active";
   const old=m.agreements.find(x=>!x.deleted&&norm(x.content)===norm(content));
   if(old){old.status=status;if(status==="changed"&&e.date)old.date=String(e.date).slice(0,10);old.updatedAt=now;return}
   m.agreements.push({id:uid("ag"),date:String(e.date||memToday()).slice(0,10),content:content.slice(0,80),status:status,createdAt:now,updatedAt:now});
  });

  arr("notes").forEach(e=>{
   const content=String(e.content||"").trim();if(!content)return;
   if(m.notes.some(x=>!x.deleted&&norm(x.content)===norm(content)))return;
   m.notes.push({id:uid("nt"),date:String(e.date||memToday()).slice(0,10),kind:String(e.kind||"设定").slice(0,10),content:content.slice(0,120),createdAt:now});
  });

  m.breakthroughs=m.breakthroughs.slice(-80);m.notes=m.notes.slice(-60);
  m.updatedAt=now;save();
  if(V.n==="icloud"||V.n==="suki")render();
  toast("记忆已更新");
 }catch(e){toast("整理失败："+String(e&&e.message||e).slice(0,50))}
}

/* --- ported: normalizeMem --- */
function normalizeMem(m){
 m=m||{};
 if(!Array.isArray(m.breakthroughs)&&(m.events||m.milestones||m.profile||m.summary))m=migrateMem(m);
 const arr=f=>Array.isArray(m[f])?m[f].filter(x=>x&&typeof x==="object"):[];
 const st=(m.state&&typeof m.state==="object")?m.state:{};
 return {state:{status:String(st.status||""),since:String(st.since||""),updatedAt:st.updatedAt||""},breakthroughs:arr("breakthroughs"),anniversaries:arr("anniversaries"),agreements:arr("agreements"),notes:arr("notes"),updatedAt:m.updatedAt||new Date().toISOString()};
}

/* --- ported: exportMemory --- */
function exportMemory(cid){
 const all=S.mem.struct||{},m=cid?normalizeMem(all[cid]):Object.fromEntries(Object.entries(all).map(([k,v])=>[k,normalizeMem(v)]));
 const data={version:3,type:"miniphone-memory",exportedAt:new Date().toISOString(),memory:m};
 const b=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),u=URL.createObjectURL(b),a=document.createElement("a");
 a.href=u;a.download="结构化记忆-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);toast("结构化记忆已导出");
}

/* --- ported: importMemory --- */
function importMemory(inp){const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);const key=memKey(memChar());const m=d.memory||d.mem||d;if(Array.isArray(m))throw new Error("格式不正确");S.mem.struct[key]=normalizeMem(m);save();render();toast("记忆已导入")}catch(e){toast("导入失败："+String(e.message||e).slice(0,40))}inp.value=""};r.readAsText(f)}

/* --- ported: clearMemory --- */
function clearMemory(cid){if(askGuard("清空这个角色的全部结构化记忆？",clearMemory,arguments))return;if(!confirm("清空这个角色的全部结构化记忆？"))return;if(cid){if(S.mem.struct)delete S.mem.struct[cid];if(S.mem.byUser)delete S.mem.byUser[cid];const charId=String(cid).split(":").pop();if(S.mem.byChar)delete S.mem.byChar[charId]}else S.mem.struct={};save();render();toast("记忆已清空")}

/* --- ported: pv --- */
function pv(){$("#pv").innerHTML=av(D,96)}

/* --- ported: crop --- */
function crop(f,w,h,q,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
 const k=Math.max(w/im.width,h/im.height),sw=w/k,sh=h/k,sx=(im.width-sw)/2,sy=(im.height-sh)/2;
 let src=im,cx=sx,cy=sy,cw=sw,ch=sh;
 /* 大图分步缩小，避免一次缩太多造成锯齿/发糊 */
 while(cw>w*2){const nw=Math.max(w,Math.round(cw/2)),nh=Math.max(h,Math.round(ch/2)),t=document.createElement("canvas");t.width=nw;t.height=nh;const g=t.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(src,cx,cy,cw,ch,0,0,nw,nh);src=t;cx=0;cy=0;cw=nw;ch=nh}
 const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,w,h);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.drawImage(src,cx,cy,cw,ch,0,0,w,h);
 cb(cv.toDataURL("image/jpeg",q))};im.src=r.result};r.readAsDataURL(f)}

/* --- ported: upl --- */
function upl(i){const f=i.files[0];f&&crop(f,640,640,.9,u=>{D.img=u;pv()})}

/* --- ported: upUser --- */
function upUser(i){const f=i.files[0];f&&crop(f,640,640,.9,u=>{S.user.img=u;const a=activeUser();if(a)a.img=u;save();render()})}

/* --- ported: pickAppIcon --- */
function pickAppIcon(id){ICON_TARGET=id;const f=$("#appIconFile");if(f){f.value="";f.click()}}

/* --- ported: upAppIcon --- */
function upAppIcon(inp){const f=inp.files&&inp.files[0];if(!f||!ICON_TARGET)return;const id=ICON_TARGET;crop(f,320,320,.9,u=>{S.ui.icons[id]=u;save();render();toast("图标已更新")})}

/* --- ported: clearAppIcon --- */
function clearAppIcon(id){delete S.ui.icons[id];save();render()}

/* --- ported: lum --- */
function lum(u,cb){const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=20;c.height=8;const x=c.getContext("2d");x.drawImage(im,0,0,im.width,im.height*.12,0,0,20,8);const d=x.getImageData(0,0,20,8).data;let t=0;for(let i=0;i<d.length;i+=4)t+=.299*d[i]+.587*d[i+1]+.114*d[i+2];cb(t/(d.length/4)<140?1:0)};im.src=u}

/* --- ported: upWall --- */
function upWall(i){const f=i.files[0];f&&crop(f,540,1080,.75,u=>lum(u,d=>{S.ui.img=u;S.ui.imgD=d;save();render()}))}

/* --- ported: saveEdit --- */
function saveEdit(){if(!D.name.trim())D.name="未命名";
 if(V.user)S.user=D;else if(V.isNew)S.chars.push(D);else{const i=S.chars.findIndex(c=>c.id===D.id);D.msgs=S.chars[i].msgs;S.chars[i]=D}
 save();go(V.back)}

/* --- ported: delChar --- */
function delChar(){if(askGuard("确定删除该人物？",delChar,arguments))return;if(!confirm("确定删除该人物？"))return;S.chars=S.chars.filter(c=>c.id!==D.id);S.cards=(S.cards||[]).filter(c=>c.charId!==D.id);save();go("chars")}

/* --- ported: clr --- */
function clr(){const c=S.chars.find(x=>x.id===D.id),card=cardFor(c),u=activeUser();c.msgs=(card&&card.firstMessage)?[{r:"char",t:fillTpl(card.firstMessage,card,u),ts:hm()}]:[];save();go(V.back,{id:c.id})}

/* --- ported: drawMsgs --- */
function drawMsgs(typing,keep){const c=S.chars.find(x=>x.id===V.id),m=$("#msgs");if(!m)return;if(c&&!c.__busy&&!(c.__autoT>Date.now()-60000)){const _l=c.msgs.filter(x=>!x.sys).pop();if(_l&&_l.r==="user"){c.__autoT=Date.now();setTimeout(()=>{try{aiTurn(c)}catch(e){}},1500)}}const y=m.scrollTop;m.className="bubble-"+(c.bubble||"ios");m.style.backgroundImage=c.chatWall?`url(${c.chatWall})`:"";m.style.backgroundSize="cover";m.style.backgroundPosition="center";
 m.innerHTML=(c.lang==="ja"?'<div class="hint">点消息里的「翻译」可以查看中文</div>':"")+c.msgs.map((x,i)=>x.sys?`<div class="hint">${esc(x.t)}</div>`:x.r==="user"?`<div class="mr user"><div class="ts">已读<br>${x.ts||""}</div><div class="m user${x.sticker?" stk":""}" data-i="${i}">${msgBody(x,1)}</div>${av(S.user,36)}</div>`:`<div class="mr">${av(c,36)}<div class="m char${x.sticker?" stk":""}" data-i="${i}">${x.img?`<img class="chatimg" src="${esc(x.img)}" onclick="event.stopPropagation();window.open(this.src)">`:""}${msgBody(x,0)}${(c.lang==="ja"&&x.t)||(S.tts.on&&x.t)?`<div class="macts">${c.lang==="ja"&&x.t?`<button class="spk" onpointerdown="event.stopPropagation()" onclick="event.stopPropagation();tr(${i})">${x.show?"收起翻译":"翻译"}</button>`:""}${S.tts.on&&x.t?`<button class="spk" onpointerdown="event.stopPropagation()" onclick="event.stopPropagation();speakMsg(${i})">${I.speaker}朗读</button>`:""}</div>`:""}${x.show?`<div class="zh">${esc(x.zh||"")}</div>`:""}</div><div class="ts">${x.ts||""}</div></div>`).join("")+(typing?`<div class="mr">${av(c,36)}<div class="m char typ"><i></i><i></i><i></i></div></div>`:"");
 m.scrollTop=keep?y:m.scrollHeight}



/* --- ported: sysOf --- */
function sysOf(c){
 const card=cardFor(c),user=activeUser();
 return buildSystem(card,user,c);
}

/* --- ported: send --- */
async function send(){const inp=$("#in"),t=inp.value.trim();if(!t)return;const c=S.chars.find(x=>x.id===V.id);
 c.msgs.push({r:"user",t,ts:hm(),q:QUOTE?{who:QUOTE.who,t:QUOTE.t}:undefined});quoteClear();inp.value="";save();return aiTurn(c)}

/* --- ported: aiTurn --- */
/* 兜底回复 */
const FALL=["嗯…","刚刚走神了，你再说一遍？","（歪头看你）","我在。","怎么了？"];
const FJA=["うん…","ごめん、聞いてなかった","（こてん）","いるよ。","どうしたの？"];
async function aiTurn(c){if(!c||c.__busy)return;c.__busy=true;busy=true;S.lastChat=c.id;drawMsgs(true);if(c.__wd)clearTimeout(c.__wd);c.__wd=setTimeout(()=>{c.__busy=false;busy=false;try{drawMsgs()}catch(e){}},90000);let reply;
 try{
  if(textReady()){
   const P=S.params||{},win=Math.max(2,Math.min(100,+((S.mem&&S.mem.rounds)||P.context||20)));
   const list=c.msgs.filter(x=>!x.sys),start=Math.max(0,list.length-win);
   const h=list.slice(start).map(x=>({role:x.r==="user"?"user":"assistant",content:histTxt(x)}));
   if(start>0)while(h.length&&h[0].role!=="user")h.shift();
   const sys=sysOf(c)+stkPrompt(c);
   reply=await Promise.race([callAI(sys,h,undefined,undefined,memKey(c)),new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),80000))])}
 }catch(e){reply=null}
 if(!reply){let F;try{F=c.lang==="ja"?FJA:FALL}catch(e){F=null}reply=(F&&F.length)?F[Math.floor(Math.random()*F.length)]:""}
 let outText=reply,img=null;
 try{const r=await maybeChatImage(reply);outText=r.text;img=r.img}catch(e){}
 let stk=null;{const m=/\[表情[:：]\s*([^\]]+)\]/.exec(outText||"");if(m){outText=outText.replace(m[0],"").trim();stk=pickStk(c,m[1])}}
 if(outText||!stk)c.msgs.push({r:"char",t:outText,ts:hm(),img:img||undefined});if(!(V.n==="chat"&&V.id===c.id))c.unread=(c.unread||0)+1;try{logEv("line","chat",outText||"[表情包]",[c.id])}catch(e){}if(stk)c.msgs.push({r:"char",t:"",sticker:stk,ts:hm()});save();c.__busy=false;busy=false;if(c.__wd){clearTimeout(c.__wd);c.__wd=0}const _lm=c.msgs.filter(m=>!m.sys).pop();if(_lm&&_lm.r==="user")setTimeout(()=>{try{aiTurn(c)}catch(e){}},400);if(V.n==="chat"&&V.id===c.id)drawMsgs();if(S.mem&&S.mem.auto&&textReady()&&c.msgs.filter(m=>m.r==="user").length%8===0)organizeMemory(c,true).catch(()=>{});
 if(S.tts.on&&S.tts.auto&&ttsReady()&&outText)ttsSpeak(outText).catch(()=>{})}









/* --- ported: migratePrompt --- */
function migratePrompt(){
 const d=defaultPreset();
 if(!S.promptV){
  S.preset={...d,...S.preset};
  if(!String(S.preset.system||"").trim()&&S.ai.global)S.preset.system=S.ai.global;
  S.cards=[];S.users=[];S.promptV=1;
 }else{
  Object.keys(d).forEach(k=>{if(S.preset[k]===undefined)S.preset[k]=d[k]});
 }
 if(!Array.isArray(S.preset.extras))S.preset.extras=[];
 const zhFix=s=>String(s||"").replace(/自称AI/g,"自称人工智能").replace(/作为AI/g,"作为人工智能").replace(/emoji/g,"表情符号");
 if(!S.worldV||S.worldV<2){
  let text="",mode="global",chars=[];
  if(S.worldInfo&&typeof S.worldInfo==="object"){text=String(S.worldInfo.text||"");mode=S.worldInfo.mode==="characters"?"characters":"global";chars=Array.isArray(S.worldInfo.chars)?S.worldInfo.chars:[]}
  else if(Array.isArray(S.world)&&S.world.length&&S.world[0]&&S.world[0].memo){text=oldWorldText(S.world)}
  S.world=text?[{id:"wi_main",title:"世界书总设定",text,enabled:true,mode,chars}]:[];S.worldV=2;delete S.worldInfo;
 }
 if(!Array.isArray(S.world))S.world=[];
 S.world.forEach((w,i)=>{w.id=w.id||("wi"+i);w.title=w.title||"未命名世界书";w.text=String(w.text||"");w.enabled=w.enabled!==false;w.mode=w.mode==="characters"?"characters":"global";w.chars=Array.isArray(w.chars)?w.chars:[]});
 S.params={...DEF.params,...S.params};
 if(!Array.isArray(S.cards))S.cards=[];
 if(!Array.isArray(S.users))S.users=[];
 ["system","role","autonomy","language","format"].forEach(k=>{S.preset[k]=zhFix(S.preset[k])});
 (S.preset.extras||[]).forEach(x=>{x.title=zhFix(x.title);x.text=zhFix(x.text)});
 (S.cards||[]).forEach(c=>{["title","appearance","personality","motivation","fear","speechStyle","catchphrases","bannedWords","antiMary","antiInduce","logicPushback","firstMessage","examples"].forEach(k=>{if(c[k])c[k]=zhFix(c[k])})});
 (S.users||[]).forEach(u=>{["name","appearance","relation","abilities"].forEach(k=>{if(u[k])u[k]=zhFix(u[k])})});
 (S.world||[]).forEach(w=>{w.title=zhFix(w.title);w.text=zhFix(w.text)});
 if(!S.users.some(u=>u.id===S.activeUser))S.activeUser=(S.users[0]||{}).id||"";
 delete S.activeCard;
 save();
}

/* ===== 恢复：histTxt / ensureCast / seedTester ===== */
const histTxt=x=>{if(!x)return "";const q=x.q?("（回复「"+x.q.who+"："+x.q.t+"」）"):"";const body=x.sticker?"[表情]":(x.t||(x.img?"[图片]":"")||"");return (q+body).trim()};
function sanitizeLayout(){
 const WT={clock:1,weather:1,photos:1,calendar:1,linechat:1,profile:1};
 const L=S.ui&&S.ui.layout;
 if(!Array.isArray(L))return;
 for(let i=L.length-1;i>=0;i--){
  const o=L[i];
  if(o.k==="widget"&&!WT[o.type]){L.splice(i,1);continue}
  if(o.type==="profile"){o.w=4;o.h=3;o.x=0;o.y=Math.min(o.y||0,GRID_ROWS-3)}
 }
}
function ensureCast(){
 sanitizeLayout();
 try{ensurePeopleCards();(S.chars||[]).forEach(ch=>{const cd=(S.cards||[]).find(x=>x.id===ch.cardId);if(cd)cd.state="active"})}catch(e){}

 if(S.pfResizeV!==1){S.pfResizeV=1;(S.ui&&S.ui.layout||[]).forEach(o=>{if(o.type==="profile"){o.w=3;o.h=4;o.x=Math.min(o.x||0,4-o.w);o.y=Math.min(o.y||0,6-o.h)}});save()}

 if(!Array.isArray(S.chars))S.chars=[];
 S.chars.forEach(c=>{c.rel=c.rel||[];c.bio=c.bio||"";c.msgs=c.msgs||[];c.chatWall=c.chatWall||null;c.bubble=c.bubble||"ios";if(!c.app)c.app="qq"});
 if(S.noWxV!==1){S.noWxV=1;(S.chars||[]).forEach(c=>{if(c.app==="wx")c.app="qq"});save()}
 if(S.noIdolV!==1){S.noIdolV=1;if(S.cast)S.cast.groups=[];if(S.people)Object.keys(S.people).forEach(k=>{if(S.people[k]&&S.people[k].kind==="idol")delete S.people[k]});save()}
 if(S.cardBindV!==1){S.cardBindV=1;(S.chars||[]).forEach(ch=>{if(ch.cardId)return;const cd=(S.cards||[]).find(x=>x.charId===ch.id);if(cd)ch.cardId=cd.id});save()}
 if(S.noWxField!==1){S.noWxField=1;(S.cards||[]).forEach(c=>{delete c.wx});(S.chars||[]).forEach(c=>{delete c.wx});save()}
 if(S.noGlassW!==1){S.noGlassW=1;S.ui=Object.assign({},S.ui,{layout:(S.ui&&S.ui.layout||[]).filter(o=>o.type!=="glass"&&o.id!=="w_glass")});save()}
 if(S.dedupeV!==1){S.dedupeV=1;const keep={},out=[];(S.chars||[]).forEach(c=>{const k=(c.app||"qq")+"|"+(c.cardId||("p:"+(c.pid||c.name)));const prev=keep[k];if(!prev){keep[k]=c;out.push(c);return}const a=(prev.msgs||[]).length,b=(c.msgs||[]).length;if(b>a){const i=out.indexOf(prev);if(i>=0)out[i]=c;keep[k]=c}});S.chars=out;save()}
}
function seedTester(){
 if(S.seedTesterV>=3)return;
 const UID="user_tester",CARD="card_tester",CID="tester_qq";
 S.users=Array.isArray(S.users)?S.users:[];
 if(!S.users.some(u=>u.id===UID))S.users.push({id:UID,name:"测试员",profile:"25 岁，测试用身份。",emoji:"🧪",img:null});
 S.chars=Array.isArray(S.chars)?S.chars:[];
 S.cards=Array.isArray(S.cards)?S.cards:[];
 if(!S.chars.some(c=>c.id===CID))S.chars.push({id:CID,app:"qq",pid:"小测",cardId:CARD,name:"小测",emoji:"🧪",bg:"#5e5ce6",persona:"测试角色，用于验证聊天、生图、语音、记忆。",lang:"zh",rel:[],handle:"tester_qq",line:true,msgs:[{r:"char",t:"测试在线，随便发点什么试试。",ts:hm()}],chatWall:null,bubble:"ios"});
 if(!S.cards.some(c=>c.id===CARD)){const cd=defaultCard();cd.id=CARD;cd.charId=CID;cd.name="小测";cd.phone="10000001";cd.qq="10000001";cd.core="测试角色卡：用于验证聊天、生图、语音、记忆。";S.cards.push(cd)}
 S.seedTesterV=3;save()
}




/* QQ 侧边栏 */
function qqDrawer(){
  let d=document.getElementById('qdrawer');
  if(d){d.remove();return}
  const u=S.user||{};
  d=document.createElement('div');
  d.id='qdrawer';
  d.className='qdrawer';
  d.innerHTML='<div class="qd-mask" onclick="qqDrawer()"></div><div class="qd-panel">'+
    '<div class="qd-top"><div class="qd-av">'+av(u,56)+'</div><div class="qd-info"><b>'+esc(u.name||'我')+'</b><span>'+esc('QQ号：'+(u.qqId||('qq'+hash(u.name||'me').toString(36).slice(0,8))))+'</span></div></div>'+
    '<div class="qd-list">'+
      '<div class="qd-row" onclick="qqDrawer();go(\'lineme\')"><b>个人资料</b><span class="chev">'+I.chev+'</span></div>'+
      '<div class="qd-row" onclick="qqDrawer();go(\'favs\')"><b>收藏</b><span class="chev">'+I.chev+'</span></div>'+
      '<div class="qd-row" onclick="qqDrawer();go(\'store\')"><b>存储</b><span class="chev">'+I.chev+'</span></div>'+
      '<div class="qd-row" onclick="qqDrawer();go(\'sched\')"><b>主动消息</b><span class="chev">'+I.chev+'</span></div>'+
      '<div class="qd-row" onclick="qqDrawer();go(\'set\')"><b>设置</b><span class="chev">'+I.chev+'</span></div>'+
    '</div></div>';
  document.getElementById('phone').appendChild(d);
  requestAnimationFrame(()=>d.classList.add('on'));
}

/* 微博身份绑定 */


/* 微博作者 → 角色卡 */
function wbCardOf(who){
 const w=String(who||"");
 if(w.indexOf("p:")===0){const p=(S.people||{})[w.slice(2)];const cid=p&&(p.cardId||("card_"+p.id));return (S.cards||[]).find(c=>c.id===cid)||null}
 if(w.indexOf("c:")===0){const ch=(S.chars||[]).find(x=>x.id===w.slice(2));if(!ch)return null;return (S.cards||[]).find(c=>c.id===ch.cardId)||null}
 return null;
}
