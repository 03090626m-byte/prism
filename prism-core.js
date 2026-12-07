(function(){
const D=window.PRISM_DATA||{};
const CORE_CSS=`*{box-sizing:border-box;-webkit-font-smoothing:antialiased;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
:root{--p-bg:#0D0C12;--p-card:#171520;--p-inp:#221F2E;--p-txt:#F4F2F8;--p-sub:#9A94AD;--p-acc:#B993FF;--p-acct:#120E1A;--p-line:rgba(255,255,255,.09);--p-gold:#F3D078}
body.prism-light{--p-bg:#F6F5FA;--p-card:#FFFFFF;--p-inp:#EFEcf6;--p-txt:#1B1824;--p-sub:#6E6682;--p-acc:#6D4AFF;--p-acct:#FFFFFF;--p-line:rgba(27,24,36,.09)}
html,body{width:100%;height:100vh;background:var(--p-bg);color:var(--p-txt);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Apple SD Gothic Neo",sans-serif;display:flex;flex-direction:column;overflow:hidden}
.p-env-bar{width:100%;padding:5px 12px;background:#09080D;color:#E8DFF8;font-size:10px;font-weight:700;display:flex;justify-content:space-between;align-items:center;gap:6px;border-bottom:.5px solid rgba(255,255,255,.1);z-index:210;flex-shrink:0;white-space:nowrap;overflow-x:auto}
.p-env-bar span{display:inline-flex;align-items:center;gap:4px}
#prism-stage{flex:1;width:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;position:relative;padding-bottom:16px}
.p-toast{position:fixed;top:36px;left:50%;transform:translateX(-50%) translateY(-8px);z-index:999;background:rgba(18,15,28,.94);color:#F3D078;padding:7px 14px;border-radius:18px;font-size:11px;font-weight:800;border:1px solid rgba(243,208,120,.4);box-shadow:0 6px 18px rgba(0,0,0,.38);opacity:0;transition:.22s;pointer-events:none!important;max-width:88%;text-align:center}
.p-toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
#p-particles{position:fixed;inset:0;z-index:990;pointer-events:none!important;overflow:hidden}
.p-pt{position:absolute;font-size:19px;pointer-events:none!important;will-change:transform,opacity}
@keyframes ptRise{0%{transform:translateY(0) scale(.7) rotate(0deg);opacity:1}100%{transform:translateY(-82vh) scale(1.25) rotate(24deg);opacity:0}}
@keyframes ptFall{0%{transform:translateY(-10vh) scale(.8) rotate(0deg);opacity:1}100%{transform:translateY(92vh) scale(1.2) rotate(-25deg);opacity:0}}
.sync-bar{width:100%;background:#110F18;border-top:.5px solid rgba(255,255,255,.12);padding:6px 10px 9px;display:flex;align-items:center;justify-content:space-between;gap:8px;z-index:205;flex-shrink:0}
.sb-left{font-size:10.5px;color:#CFC8E2;font-weight:700;display:flex;align-items:center;gap:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.sb-cnt{background:var(--p-acc);color:var(--p-acct);padding:1px 6px;border-radius:10px;font-size:9.5px;font-weight:900}
.sb-btns{display:flex;gap:6px;flex-shrink:0}
.sb-btn{border:none;border-radius:9px;padding:6px 10px;font-size:10.5px;font-weight:800;cursor:pointer;transition:.18s}
.sb-btn.fast{background:linear-gradient(135deg,#C6A6FF,#8F6BFF);color:#120E1A}
.sb-btn.fast.ok{background:#1ED760;color:#0B1F12}
.sb-btn.prev{background:#262235;color:#EAE4F8;border:.5px solid rgba(255,255,255,.15)}
.p-drawer-mask{display:none;position:fixed;inset:0;z-index:500;background:rgba(0,0,0,.68);backdrop-filter:blur(5px);align-items:flex-end;justify-content:center}
.p-drawer-mask.open{display:flex}
.p-drawer{width:100%;max-width:480px;background:#181522;color:#F4F2F8;border-radius:20px 20px 0 0;padding:14px 15px 22px;border-top:1px solid rgba(255,255,255,.14);max-height:84vh;overflow-y:auto}
.pd-modes{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}
.pd-m{padding:6px 4px;border-radius:8px;background:#242033;color:#ADA6C4;font-size:10px;font-weight:800;text-align:center;cursor:pointer;border:1px solid transparent}
.pd-m.on{background:rgba(185,147,255,.18);color:#E5D7FF;border-color:#B993FF}
.pd-chips{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}
.pd-chip{padding:4px 8px;border-radius:8px;background:#242033;color:#CFC8E2;font-size:10px;font-weight:700;cursor:pointer;border:.5px solid rgba(255,255,255,.1)}
.pd-chip.on{background:#B993FF;color:#120E1A;font-weight:800}
.pd-ta{width:100%;height:105px;background:#0F0D16;color:#F4F2F8;border:1px solid rgba(255,255,255,.16);border-radius:10px;padding:8px 10px;font-size:11px;line-height:1.45;outline:none;resize:none;-webkit-user-select:text!important;user-select:text!important;margin-top:6px}
.ava-cfg{display:none;background:#211D2E;padding:8px;border-radius:10px;margin-top:7px;gap:5px;flex-direction:column}
.ava-cfg.open{display:flex}
.ava-cfg input{background:#120F1A;border:.5px solid rgba(255,255,255,.15);color:#FFF;padding:5px 8px;border-radius:6px;font-size:10px;outline:none;width:100%}`;

const stEl=document.createElement("style");stEl.textContent=CORE_CSS;document.head.appendChild(stEl);
const [envC,envU]=D.env||["📍 对方实时坐标 · 00:00","📍 你的实时坐标 · 00:00"];

document.body.insertAdjacentHTML("beforeend",`
<div class="p-env-bar"><span id="pe-l">${envC}</span><span id="pe-r">${envU}</span></div>
<div id="prism-stage"></div>
<div id="p-particles"></div>
<div class="p-toast" id="p-toast"></div>
<div class="sync-bar">
  <div class="sb-left"><span>✦ ${D.appName||"PrismOS 终端"}</span><span class="sb-cnt" id="sb-cnt">0</span></div>
  <div class="sb-btns">
    <button class="sb-btn fast" id="sb-fast" onclick="PrismOS.fastCopy()">⚡ 一键秒拷回执</button>
    <button class="sb-btn prev" onclick="PrismOS.openDrawer()">📝 编辑/预览</button>
  </div>
</div>
<div class="p-drawer-mask" id="p-drawer-mask" onclick="PrismOS.closeDrawer()">
  <div class="p-drawer" onclick="event.stopPropagation()">
    <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:13px">
      <span>📝 PrismOS 全息交互回执中心</span>
      <div style="display:flex;gap:8px;align-items:center">
        <span style="font-size:10px;color:#B993FF;cursor:pointer" onclick="document.getElementById('p-ava-cfg').classList.toggle('open')">🖼️全局头像</span>
        <span style="cursor:pointer;font-size:15px;padding:0 4px" onclick="PrismOS.closeDrawer()">✕</span>
      </div>
    </div>
    <div class="ava-cfg" id="p-ava-cfg">
      <div style="font-size:9.5px;color:#CFC8E2">设置一次，全系 38+N 终端自动同步真图头像（留空则用高定文字/剪影）：</div>
      <input id="pa-char" placeholder="填入对方(char)头像图片直链...">
      <input id="pa-user" placeholder="填入我的(user)头像图片直链...">
      <button class="sb-btn fast" onclick="PrismOS.saveGlobalAvas()">💾 保存全局双人头像</button>
    </div>
    <div class="pd-modes">
      <div class="pd-m on" id="pm-0" onclick="PrismOS.setMode(0)">📜 完整沉浸版</div>
      <div class="pd-m" id="pm-1" onclick="PrismOS.setMode(1)">⚡ 极简一句话</div>
      <div class="pd-m" id="pm-2" onclick="PrismOS.setMode(2)">🎬 续写指令版</div>
    </div>
    <div style="font-size:10px;color:#9A94AD;margin-top:2px">👇 点击勾选贴合你当下的即时反应胶囊：</div>
    <div class="pd-chips" id="pd-chips"></div>
    <textarea class="pd-ta" id="pd-ta"></textarea>
    <div style="display:flex;gap:7px;margin-top:9px">
      <button class="sb-btn fast" style="flex:1;padding:8px 0;font-size:11.5px" id="pd-cp" onclick="PrismOS.copyFromDrawer()">📋 复制回执发回剧情</button>
      <button class="sb-btn prev" onclick="PrismOS.clearLogs()">🗑️ 清空</button>
    </div>
  </div>
</div>`);

const $=id=>document.getElementById(id),$$=s=>document.querySelectorAll(s);
let LOGS=[],SEL_CHIPS={},R_MODE=0,tstTimer=null,actCtx=null,loopTimer=null;
let STATE={charAva:"",userAva:"",theme:0,extra:{}};
try{
  const sv=(window.top&&window.top.__PRISM_V1)||JSON.parse(localStorage.getItem("__PRISM_V1")||"null");
  if(sv)STATE=Object.assign(STATE,sv);
}catch(e){}
if(D.charAva)STATE.charAva=D.charAva;
if(D.userAva)STATE.userAva=D.userAva;

function saveState(){
  try{if(window.top)window.top.__PRISM_V1=STATE;localStorage.setItem("__PRISM_V1",JSON.stringify(STATE))}catch(e){}
}

function buildReceipt(){
  const appTit=D.appName||`PrismOS #${D.appId||"终端"}`;
  const chipArr=Object.keys(SEL_CHIPS).filter(k=>SEL_CHIPS[k]).map(k=>D.chips[k][1]||D.chips[k][0]);
  const allActs=[...LOGS,...chipArr];
  if(!allActs.length)return`【${appTit} · 实时交互回执】（已浏览界面，暂无新增点击操作）`;
  if(R_MODE===1)return`【${appTit}回执】：`+allActs.join("；")+"。";
  if(R_MODE===2)return`【系统续写指令｜承接玩家在「${appTit}」内的真实操作】\n玩家刚刚完成了以下交互：\n`+allActs.map((x,i)=>`${i+1}. ${x}`).join("\n")+`\n请{{char}}在接下来的正文中100%真实感知上述操作细节，并紧接剧情做出贴合人设的即时反应！`;
  return`╭─── ✦ ${appTit} · 沉浸交互回执 ✦ ───╮\n`+allActs.map((x,i)=>`  ${i+1}. ${x}`).join("\n")+`\n╰─── 请承接以上终端操作继续推进剧情 ───╯`;
}

function refreshSyncUI(){
  $("sb-cnt").textContent=LOGS.length+Object.keys(SEL_CHIPS).filter(k=>SEL_CHIPS[k]).length;
  const ta=$("pd-ta");if(ta)ta.value=buildReceipt();
}

function renderDrawerChips(){
  const chips=D.chips||[];
  $("pd-chips").innerHTML=chips.map((c,i)=>{
    const lbl=Array.isArray(c)?c[0]:c;
    return`<span class="pd-chip ${SEL_CHIPS[i]?'on':''}" onclick="PrismOS.toggleChip(${i})">${lbl}</span>`;
  }).join("");
}

/* 三重穿透复制引擎 + 自动释放焦点保障秒关 */
function tripleCopy(text,onDone){
  let ok=false;
  try{
    const t=document.createElement("textarea");
    t.value=text;t.style.cssText="position:fixed;top:-999px;left:-999px;opacity:0;-webkit-user-select:text!important;user-select:text!important";
    document.body.appendChild(t);t.focus();t.select();t.setSelectionRange(0,text.length);
    ok=document.execCommand("copy");t.blur();document.body.removeChild(t);
  }catch(e){}
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text)}catch(e){}
  try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();if(window.getSelection)window.getSelection().removeAllRanges()}catch(e){}
  if(!ok&&$("p-drawer-mask").classList.contains("open")){
    const ta=$("pd-ta");if(ta){ta.focus();ta.select();setTimeout(()=>{try{ta.blur();window.getSelection().removeAllRanges()}catch(e){}},350)}
  }
  if(onDone)onDone();
}

/* Web Audio 原生 9 轨零版权声学合成器 + iOS 55Hz 物理共振补偿 */
function ensureAudio(){
  if(!actCtx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)actCtx=new AC()}
  if(actCtx&&actCtx.state==="suspended")actCtx.resume();
  return actCtx;
}
function stopAudio(){if(loopTimer){clearInterval(loopTimer);loopTimer=null}}
function playTone(freq,type,dur,vol,slideTo){
  const ctx=ensureAudio();if(!ctx)return;
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type||"sine";o.frequency.setValueAtTime(freq,ctx.currentTime);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,ctx.currentTime+dur);
  g.gain.setValueAtTime(vol||0.12,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0008,ctx.currentTime+dur);
  o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+dur);
}
function playNoise(dur,filterFreq,vol,qVal){
  const ctx=ensureAudio();if(!ctx)return;
  const buf=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate),dt=buf.getChannelData(0);
  for(let i=0;i<dt.length;i++)dt[i]=Math.random()*2-1;
  const src=ctx.createBufferSource();src.buffer=buf;
  const flt=ctx.createBiquadFilter();flt.type="bandpass";flt.frequency.value=filterFreq||800;flt.Q.value=qVal||1.2;
  const g=ctx.createGain();g.gain.setValueAtTime(vol||0.08,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
  src.connect(flt);flt.connect(g);g.connect(ctx.destination);src.start();
}
function playTrack(kind,customFreq){
  stopAudio();const ctx=ensureAudio();if(!ctx)return;
  if(kind==="synth"){playTone(customFreq||440,"triangle",0.65,0.16);return}
  if(kind==="clink"){playTone(2480,"sine",0.45,0.14);setTimeout(()=>playTone(3120,"sine",0.55,0.1),45);return}
  if(kind==="heartbeat"){const beat=()=>{playTone(58,"sine",0.14,0.28,38);setTimeout(()=>playTone(48,"sine",0.18,0.2,34),160)};beat();loopTimer=setInterval(beat,920);return}
  if(kind==="breath"){playNoise(1.4,420,0.11,1.8);return}
  if(kind==="static"){playNoise(0.45,2400,0.18,0.5);return}
  if(kind==="crack"){playNoise(0.07,1800,0.26,3.2);playTone(140,"sawtooth",0.08,0.18,55);return}
  if(kind==="vinyl"){const notes=[261.6,329.6,392,493.9,392,329.6];let idx=0;const step=()=>{playTone(notes[idx%notes.length],"triangle",0.7,0.08);playNoise(0.15,3000,0.015,0.8);idx++};step();loopTimer=setInterval(step,680);return}
  if(kind==="organ"){const ch=[146.8,174.6,220,293.7];ch.forEach(f=>playTone(f,"sawtooth",2.4,0.045));loopTimer=setInterval(()=>ch.forEach(f=>playTone(f,"sawtooth",2.4,0.04)),2500);return}
  if(kind==="musicbox"){const mb=[370,440,554.4,548,493.9,370];let idx=0;const step=()=>{playTone(mb[idx%mb.length],"sine",0.85,0.1);playTone(43,"sine",0.2,0.15);idx++};step();loopTimer=setInterval(step,620);return}
}

/* 公开全局 API 供所有分舱及 39+N 终端直接调用 */
window.PrismOS={
  $,$$,data:D,state:STATE,
  stage:()=>$("prism-stage"),
  toast(msg){const el=$("p-toast");if(!el)return;el.textContent=msg;el.classList.add("on");clearTimeout(tstTimer);tstTimer=setTimeout(()=>el.classList.remove("on"),2300)},
  log(act,silent){LOGS.push(act);refreshSyncUI();if(!silent)this.toast("✦ 已记录："+act.slice(0,22))},
  burst(emoji="❤️",mode="rise",count=18){
    const box=$("p-particles");if(!box)return;
    for(let i=0;i<count;i++){
      const s=document.createElement("span");s.className="p-pt";s.textContent=emoji;
      s.style.left=(Math.random()*92+4)+"%";
      s.style.top=(mode==="fall"?-6:92)+"vh";
      const dur=(1.4+Math.random()*1.2).toFixed(2);
      s.style.animation=`${mode==="fall"?"ptFall":"ptRise"} ${dur}s ease-out forwards`;
      box.appendChild(s);setTimeout(()=>s.remove(),2800);
    }
  },
  vibrate(ms=45){
    try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}
    playTone(55,"sine",Math.min(0.25,(Array.isArray(ms)?80:ms)/1000),0.22,40);
  },
  enableShake(onShakeCb){
    const bind=()=>{
      let last=0,lx=0,ly=0,lz=0;
      window.addEventListener("devicemotion",e=>{
        const a=e.accelerationIncludingGravity;if(!a)return;
        const d=Math.abs(a.x-lx)+Math.abs(a.y-ly)+Math.abs(a.z-lz);
        lx=a.x;ly=a.y;lz=a.z;
        if(d>23&&Date.now()-last>900){last=Date.now();this.vibrate([50,40,70]);onShakeCb()}
      });
    };
    if(typeof DeviceMotionEvent!=="undefined"&&typeof DeviceMotionEvent.requestPermission==="function"){
      DeviceMotionEvent.requestPermission().then(r=>{if(r==="granted"){bind();this.toast("📳 真机摇晃传感已开启！")}else this.toast("⚠️ 未获陀螺仪权限，可点击屏幕摇晃按钮")}).catch(()=>bind());
    }else bind();
  },
  avaHtml(who,fallbackTxt,cls=""){
    const url=who==="char"?STATE.charAva:who==="user"?STATE.userAva:"";
    return url?`<img src="${url}" class="${cls}" style="width:100%;height:100%;object-fit:cover;display:block">`:`<span>${fallbackTxt||(who==="char"?"TA":"ME")}</span>`;
  },
  saveGlobalAvas(){
    STATE.charAva=$("pa-char").value.trim();STATE.userAva=$("pa-user").value.trim();
    saveState();this.toast("✅ 全局双人头像已保存，刷新或下轮即生效");
    if(typeof window.__PRISM_RERENDER==="function")window.__PRISM_RERENDER();
  },
  playTrack,stopAudio,playTone,
  setMode(m){R_MODE=m;[0,1,2].forEach(i=>$("pm-"+i).classList.toggle("on",i===m));refreshSyncUI()},
  toggleChip(i){SEL_CHIPS[i]=!SEL_CHIPS[i];renderDrawerChips();refreshSyncUI()},
  openDrawer(){$("pa-char").value=STATE.charAva||"";$("pa-user").value=STATE.userAva||"";renderDrawerChips();refreshSyncUI();$("p-drawer-mask").classList.add("open")},
  closeDrawer(){try{if(document.activeElement)document.activeElement.blur();if(window.getSelection)window.getSelection().removeAllRanges()}catch(e){}$("p-drawer-mask").classList.remove("open")},
  fastCopy(){const txt=buildReceipt(),b=$("sb-fast");tripleCopy(txt,()=>{b.classList.add("ok");b.textContent="✅ 已秒拷回执";this.toast("✅ 已秒拷回执，快去聊天框粘贴吧！");setTimeout(()=>{b.classList.remove("ok");b.textContent="⚡ 一键秒拷回执"},1800)})},
  copyFromDrawer(){const txt=$("pd-ta").value,b=$("pd-cp");tripleCopy(txt,()=>{b.textContent="✅ 复制成功！";this.toast("✅ 已复制回执");setTimeout(()=>b.textContent="📋 复制回执发回剧情",1600)})},
  clearLogs(){LOGS=[];SEL_CHIPS={};refreshSyncUI();renderDrawerChips();this.toast("🗑️ 已清空操作记录")},
  /* 39+N 万能高定衍生终端渲染器 */
  renderInfinite(cfg){
    const tabs=cfg.tabs||[{title:"核心视界",items:cfg.items||[]}];let curT=0;
    const draw=()=>{
      const t=tabs[curT]||{items:[]};
      $("prism-stage").innerHTML=`<div style="max-width:480px;margin:0 auto;padding:12px">
        <div style="background:linear-gradient(135deg,#251E3A,#151221);padding:14px;border-radius:16px;border:1px solid rgba(185,147,255,.28);margin-bottom:10px">
          <div style="font-size:16px;font-weight:900;color:#F3D078">${cfg.title||D.appName||"PrismOS 衍生终端"}</div>
          <div style="font-size:11px;color:#CFC8E2;margin-top:4px">${cfg.subtitle||""}</div>
        </div>
        <div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:10px">${tabs.map((x,i)=>`<button onclick="window.__piTab(${i})" style="padding:6px 12px;border-radius:12px;border:none;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${i===curT?'#B993FF':'#221F2E'};color:${i===curT?'#120E1A':'#CFC8E2'}">${x.title}</button>`).join("")}</div>
        <div style="display:flex;flex-direction:column;gap:9px">${(t.items||[]).map((it,idx)=>`
          <div style="background:var(--p-card);padding:12px;border-radius:14px;border:.5px solid var(--p-line)">
            <div style="display:flex;justify-content:space-between;font-weight:800;font-size:13px"><span>${it.name||""}</span><span style="color:#F3D078;font-size:11px">${it.tag||""}</span></div>
            <div style="font-size:11.5px;color:var(--p-sub);margin-top:5px;line-height:1.5">${it.desc||""}</div>
            ${it.secret?`<div onclick="this.style.filter='none';PrismOS.log('破译隐藏信息：'+${JSON.stringify(it.name||'')})" style="margin-top:7px;padding:6px 9px;background:#241F34;border-radius:8px;font-size:11px;color:#F3D078;filter:blur(5px);cursor:pointer;transition:.25s">🔒 ${it.secret}</div>`:""}
            ${it.act?`<button onclick="PrismOS.vibrate(35);PrismOS.burst('${it.emoji||'✨'}');PrismOS.log(${JSON.stringify(it.log||it.act)})" style="margin-top:8px;width:100%;padding:7px;border-radius:9px;border:none;background:#2A243D;color:#E5D7FF;font-size:11px;font-weight:800;cursor:pointer">${it.act}</button>`:""}
          </div>`).join("")}</div></div>`;
    };
    window.__piTab=i=>{curT=i;draw()};draw();
  }
};

renderDrawerChips();refreshSyncUI();

/* 支持聊天框直测钩子 PRISM_DEV，或自动按编号路由云端分舱 pod-1 ~ pod-7 */
if(typeof window.PRISM_DEV==="function"){
  window.PRISM_DEV(window.PrismOS,D);
}else{
  const id=+D.appId||0;
  if(id>=39||!id){window.PrismOS.renderInfinite(D);return}
  const podIdx=id<=7?1:id<=12?2:id<=17?3:id<=23?4:id<=29?5:id<=36?6:7;
  const bases=[
    `https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/pod-${podIdx}.js`,
    `https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/pod-${podIdx}.js`,
    `https://testingcf.jsdelivr.net/gh/03090626m-byte/prism@main/pod-${podIdx}.js`,
    `https://raw.githubusercontent.com/03090626m-byte/prism/main/pod-${podIdx}.js`
  ];
  (function loadPod(k){
    if(k>=bases.length){$("prism-stage").innerHTML=`<div style="padding:28px;text-align:center;color:#CFC8E2;font-size:12px">⏳ 分舱 <b>pod-${podIdx}.js</b> 尚未上传至 GitHub prism 仓库</div>`;return}
    const s=document.createElement("script");s.src=bases[k];s.onerror=()=>loadPod(k+1);document.body.appendChild(s);
  })(0);
}
})();
