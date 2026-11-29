/* ===== 存储 / 备份 / 离线 / 更新 ===== */
const IDB_NAME='miniphone-store', IDB_STORE='kv';
let __idb=null, __idbReady=false, __saveTimer=0;
function idbOpen(){return new Promise((res,rej)=>{try{const r=indexedDB.open(IDB_NAME,1);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains(IDB_STORE))db.createObjectStore(IDB_STORE)};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
function idbGet(k){return idbOpen().then(db=>new Promise((res,rej)=>{const tx=db.transaction(IDB_STORE,'readonly'),s=tx.objectStore(IDB_STORE),q=s.get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}))}
function idbSet(k,v){return idbOpen().then(db=>new Promise((res,rej)=>{const tx=db.transaction(IDB_STORE,'readwrite'),s=tx.objectStore(IDB_STORE),q=s.put(v,k);q.onsuccess=()=>res(true);q.onerror=()=>rej(q.error)}))}
async function storeBoot(){
 try{
  const raw=localStorage.getItem(KEY);
  let legacy=null, stub=false;
  if(raw){try{const o=JSON.parse(raw);if(o&&o.__idb){stub=true}else{legacy=o}}catch(e){}}
  const saved=await idbGet('S');
  if(legacy&&typeof legacy==='object'){
   S=mergeDef(DEF,legacy);await idbSet('S',S);__idbReady=true;
   localStorage.setItem(KEY,JSON.stringify({__idb:true,at:Date.now()}));
   if(V&&V.n)render();
  }else if(saved&&typeof saved==='object'){
   S=mergeDef(DEF,saved);__idbReady=true;
   if(V&&V.n)render();
  }else{await idbSet('S',S);__idbReady=true}
 }catch(e){__idbReady=false;try{console.warn('idb boot failed',e)}catch(_){}}
}
let __lastSaveErr=0;
function storeFlush(){if(!__idbReady)return;const snap=JSON.stringify(S);clearTimeout(__saveTimer);__saveTimer=setTimeout(()=>{try{idbSet('S',JSON.parse(snap)).catch(err=>{if(Date.now()-__lastSaveErr>60000){__lastSaveErr=Date.now();try{toast('保存失败：'+String(err&&err.message||err).slice(0,40))}catch(_){}}})}catch(e){}},250)}

/* ---- 极简 ZIP（store 模式，无压缩） ---- */
const __crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function __crc32(u){let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=__crcT[(c^u[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function __utf8(s){return new TextEncoder().encode(s)}
function zipStore(files){
  // files: [{name, data:Uint8Array}]
  const chunks=[], cd=[]; let off=0;
  const u16=n=>[n&255,(n>>8)&255];
  const u32=n=>[n&255,(n>>8)&255,(n>>16)&255,(n>>24)&255];
  for(const f of files){
    const name=__utf8(f.name), data=f.data, crc=__crc32(data), n=data.length, m=name.length;
    const local=[...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(n),...u32(n),...u16(m),...u16(0)];
    chunks.push(new Uint8Array(local),name,data);
    const cdRec=[...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(n),...u32(n),...u16(m),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)];
    cd.push(new Uint8Array(cdRec),name);
    off+=local.length+m+n;
  }
  let cdSize=0;cd.forEach(u=>cdSize+=u.length);
  const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(cdSize),...u32(off),...u16(0)]);
  const all=[...chunks,...cd,end];
  let total=0;all.forEach(u=>total+=u.length);
  const out=new Uint8Array(total);let p=0;all.forEach(u=>{out.set(u,p);p+=u.length});
  return out;
}
function unzipStore(u8){
  const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength);
  const out=[];let p=0;
  while(p+4<=u8.length&&dv.getUint32(p,true)===0x04034b50){
    const crc=dv.getUint32(p+14,true), size=dv.getUint32(p+18,true), nl=dv.getUint16(p+26,true), el=dv.getUint16(p+28,true);
    const name=new TextDecoder().decode(u8.subarray(p+30,p+30+nl));
    const start=p+30+nl+el;
    out.push({name,data:u8.subarray(start,start+size)});
    p=start+size;
  }
  return out;
}
/* ---- 备份 ---- */
function __clone(o){return JSON.parse(JSON.stringify(o))}
function __stripKeys(){
  const c=__clone(S);
  if(c.ai)delete c.ai.key;
  if(c.img)delete c.img.key;
  if(c.tts)delete c.tts.key;
  return c;
}
function __download(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function exportAll(){
  const data={app:'mini-phone',v:2,at:new Date().toISOString(),noKeys:true,s:__stripKeys()};
  __download(new Blob([JSON.stringify(data)],{type:'application/json'}),'miniphone-backup-'+new Date().toISOString().slice(0,10)+'.json');
  toast('已导出（不含 API Key）');
}
function exportText(){
  const c=__stripKeys();
  const walk=o=>{if(Array.isArray(o))return o.forEach(walk);if(!o||typeof o!=='object')return;
    for(const k in o){const v=o[k];if(typeof v==='string'&&v.startsWith('data:'))o[k]=null;else if(v&&typeof v==='object')walk(v)}};
  walk(c);
  const data={app:'mini-phone-text',v:2,at:new Date().toISOString(),s:c};
  __download(new Blob([JSON.stringify(data)],{type:'application/json'}),'miniphone-text-'+new Date().toISOString().slice(0,10)+'.json');
  toast('已导出仅文字备份');
}
function exportZip(){
  const c=__stripKeys(), media=[], map={};
  const walk=o=>{if(Array.isArray(o))return o.forEach(walk);if(!o||typeof o!=='object')return;
    for(const k in o){const v=o[k];
      if(typeof v==='string'&&v.startsWith('data:')){
        if(!map[v]){const m=/^data:([^;]+);base64,(.*)$/.exec(v);if(!m)continue;
          const ext=(m[1].split('/')[1]||'png').replace(/[^a-z0-9]/gi,'');
          const nm='media/'+Object.keys(map).length+'.'+ext;
          map[v]=nm;media.push({name:nm,data:Uint8Array.from(atob(m[2]),ch=>ch.charCodeAt(0))})}
        o[k]='media://'+map[v].replace('media/','');
      } else if(v&&typeof v==='object')walk(v);
    }};
  walk(c);
  const files=[{name:'data.json',data:__utf8(JSON.stringify({app:'mini-phone-zip',v:1,at:new Date().toISOString(),s:c}))},...media];
  const bytes=zipStore(files);
  __download(new Blob([bytes],{type:'application/zip'}),'miniphone-full-'+new Date().toISOString().slice(0,10)+'.zip');
  toast('已导出整合包（'+media.length+' 张图片）');
}
function exportMedia(){
  const c=__stripKeys(), media=[], map={};
  const walk=o=>{if(Array.isArray(o))return o.forEach(walk);if(!o||typeof o!=='object')return;
    for(const k in o){const v=o[k];
      if(typeof v==='string'&&v.startsWith('data:')){
        if(!map[v]){const m=/^data:([^;]+);base64,(.*)$/.exec(v);if(!m)continue;
          const ext=(m[1].split('/')[1]||'png').replace(/[^a-z0-9]/gi,'');
          const nm='media/'+Object.keys(map).length+'.'+ext;
          map[v]=nm;media.push({name:nm,data:Uint8Array.from(atob(m[2]),ch=>ch.charCodeAt(0))})}
        o[k]='media://'+map[v].replace('media/','');
      } else if(v&&typeof v==='object')walk(v);
    }};
  walk(c);
  if(!media.length)return toast('没有可导出的图片');
  const bytes=zipStore([{name:'manifest.json',data:__utf8(JSON.stringify({app:'mini-phone-media',v:1,at:new Date().toISOString(),count:media.length}))},...media]);
  __download(new Blob([bytes],{type:'application/zip'}),'miniphone-media-'+new Date().toISOString().slice(0,10)+'.zip');
  toast('已导出媒体包（'+media.length+' 张）');
}
function importAll(inp){
  const f=inp.files&&inp.files[0];if(!f)return;
  const done=(s)=>{
    if(!s||typeof s!=='object'||(!s.chars&&!s.user))return toast('不是有效的备份文件');
    askOk('导入会覆盖当前全部数据，确定继续？',()=>{
      Object.keys(S).forEach(k=>{try{delete S[k]}catch(e){}});
      Object.assign(S,s);
      try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
      try{idbSet('S',S)}catch(e){}
      toast('已恢复，正在重启…');setTimeout(()=>location.reload(),600);
    });
  };
  if(/\.zip$/i.test(f.name)){
    const r=new FileReader();
    r.onload=()=>{
      try{
        const entries=unzipStore(new Uint8Array(r.result));
        const dj=entries.find(e=>e.name==='data.json');if(!dj)throw new Error('缺少 data.json');
        const pack=JSON.parse(new TextDecoder().decode(dj.data));
        const s=pack.s||pack;
        const restore=o=>{if(Array.isArray(o))return o.forEach(restore);if(!o||typeof o!=='object')return;
          for(const k in o){const v=o[k];
            if(typeof v==='string'&&v.startsWith('media://')){const nm=v.slice(8);const e=entries.find(x=>x.name==='media/'+nm);
              if(e){let bin='';const u=e.data;for(let i=0;i<u.length;i++)bin+=String.fromCharCode(u[i]);
                const ext=(nm.split('.').pop()||'png').toLowerCase();
                const mime=ext==='jpg'||ext==='jpeg'?'image/jpeg':ext==='webp'?'image/webp':ext==='gif'?'image/gif':'image/png';
                o[k]='data:'+mime+';base64,'+btoa(bin)}
            } else if(v&&typeof v==='object')restore(v);
          }};
        restore(s);done(s);
      }catch(e){toast('压缩包解析失败：'+String(e.message||e).slice(0,30))}
    };
    r.readAsArrayBuffer(f);
  }else{
    const r=new FileReader();
    r.onload=()=>{let d;try{d=JSON.parse(String(r.result))}catch(e){return toast('文件解析失败')};const s=d&&(d.s||d);done(s)};
    r.readAsText(f);
  }
}
/* ---- 正史规则 ---- */
function canonOn(app){const c=S.canon||{};return c[app]!==false}
/* ---- 离线 / 更新 ---- */
function __offlineUI(){
  let el=document.getElementById('offbar');
  if(!navigator.onLine){if(!el){el=document.createElement('div');el.id='offbar';
    el.textContent='离线中：AI 相关功能不可用，聊天记录仍可查看';document.body.appendChild(el)}}
  else if(el)el.remove();
}
window.addEventListener('online',__offlineUI);
window.addEventListener('offline',__offlineUI);
function __swRegister(){
  if(!('serviceWorker' in navigator))return;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{
    reg.addEventListener('updatefound',()=>{const nw=reg.installing;if(!nw)return;
      nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller){
        const bar=document.createElement('div');bar.id='updbar';bar.innerHTML='有新版本可用，<b>点此刷新</b>';
        bar.onclick=()=>{try{nw.postMessage('skip-waiting')}catch(e){}location.reload()};
        document.body.appendChild(bar)}})});
  }).catch(()=>{});
  setInterval(()=>{try{navigator.serviceWorker.getRegistration().then(r=>r&&r.update())}catch(e){}},60*60*1000);
  setTimeout(()=>{try{navigator.serviceWorker.getRegistration().then(r=>r&&r.update())}catch(e){}},3000);
}
