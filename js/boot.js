/* ===== BOOT ===== */
storeBoot().then(()=>{try{render()}catch(e){}});
try{
 ensureCast();migratePrompt();seedTester();
 if(!S.lang)S.lang="zh";document.documentElement.lang=(S.lang==="zh"?"zh-CN":S.lang);
 gwNorm();applyUI();normalizeApps();tidyHome();ensureAppIcons();render();
 initKeyboard();
 setInterval(()=>{const el=document.getElementById("gclock");if(el)el.textContent=gTxt();},1000);
 setInterval(tickProact,6e4);
 setInterval(tickX,6e4);setTimeout(tickX,4e3);
 setInterval(igTick,6e4);
 setTimeout(()=>{try{const r=document.getElementById("phone");if(r&&typeof I18MO!=="undefined"){I18MO.observe(r,{childList:true,subtree:true,characterData:true})}}catch(e){}},1200);
 try{gwHydrate().then(()=>{if(V.n==="home")render()})}catch(e){}
 try{let _rsc=0,_rkey="";const _nk=()=>String(V.n)+"|"+String(V.id||"")+"|"+String(V.k||"")+"|"+String(V.tab||"");
  document.addEventListener("scroll",function(e){const el=e.target;if(el&&el.classList&&el.classList.contains("body"))_rsc=el.scrollTop},true);
  new MutationObserver(function(){const b=document.querySelector("#app .body");if(!b)return;const k=_nk();if(k!==_rkey){_rkey=k;_rsc=0;b.scrollTop=0}else{b.scrollTop=_rsc}}).observe(document.getElementById("app"),{childList:true})}catch(e){}
}catch(e){try{document.getElementById("app").innerHTML="<div style=\"padding:40px 20px;color:#b00;font-size:13px;white-space:pre-wrap\">启动失败：\n"+(e&&e.message||e)+"</div>"}catch(_){}}
