(function(){
'use strict';
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const arr=v=>Array.isArray(v)?v:[];
const ch1=s=>String(s||'友').trim().charAt(0)||'友';
const uid=()=>'p1b_'+Math.random().toString(36).slice(2,8);
let storyTimer=null;

function injectCSS(){
  if(document.getElementById('prism-pod1b-css'))return;
  const st=document.createElement('style');
  st.id='prism-pod1b-css';
  st.textContent=[
    '.p1b-root{--bg:#fafafa;--card:#ffffff;--txt:#161823;--sub:#737782;--line:rgba(0,0,0,.08);--acc:#e1306c;--acc2:#833ab4;--soft:#f3f4f6;position:relative;min-height:490px;background:var(--bg);color:var(--txt);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","SF Pro Text",sans-serif;border-radius:18px;overflow:hidden;padding-bottom:24px;transition:background .25s,color .25s}',
    '.p1b-root[data-skin="insday"]{--bg:#fafafa;--card:#ffffff;--txt:#121212;--sub:#737373;--line:#efefef;--acc:#e1306c;--acc2:#1ed760;--soft:#f4f5f7}',
    '.p1b-root[data-skin="insnight"]{--bg:#000000;--card:#121212;--txt:#f5f5f5;--sub:#a8a8a8;--line:#262626;--acc:#ff3040;--acc2:#1ed760;--soft:#1c1c1e}',
    '.p1b-root[data-skin="insrose"]{--bg:#fff8fa;--card:#ffffff;--txt:#2b1820;--sub:#947480;--line:#f8e1ea;--acc:#db2777;--acc2:#f472b6;--soft:#fdf2f8}',
    '.p1b-root[data-skin="bbslight"]{--bg:#f5f7fa;--card:#ffffff;--txt:#1e293b;--sub:#64748b;--line:#e2e8f0;--acc:#6366f1;--acc2:#ec4899;--soft:#eef2ff}',
    '.p1b-root[data-skin="bbsdark"]{--bg:#0b0d14;--card:#151926;--txt:#e2e8f0;--sub:#94a3b8;--line:rgba(255,255,255,.09);--acc:#f43f5e;--acc2:#a855f7;--soft:rgba(255,255,255,.06)}',
    '.p1b-root[data-skin="mint"]{--bg:#f2fbf9;--card:#ffffff;--txt:#132a26;--sub:#5f7d77;--line:rgba(16,185,129,.15);--acc:#00c896;--acc2:#38bdf8;--soft:#e6f9f3}',
    '.p1b-root[data-skin="peach"]{--bg:#fff7f9;--card:#ffffff;--txt:#2d161e;--sub:#8f6876;--line:rgba(244,114,182,.18);--acc:#ff5c8a;--acc2:#fb923c;--soft:#ffeef3}',
    '.p1b-root[data-skin="star"]{--bg:#0f0b1e;--card:#1a1433;--txt:#f3e8ff;--sub:#a78bfa;--line:rgba(167,139,250,.2);--acc:#a855f7;--acc2:#ec4899;--soft:rgba(168,85,247,.12)}',
    '.p1b-top{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:10px 12px;background:var(--card);border-bottom:1px solid var(--line);flex-wrap:wrap}',
    '.p1b-pills{display:flex;gap:6px;flex-wrap:wrap;align-items:center}',
    '.p1b-pill{border:1px solid var(--line);background:var(--soft);color:var(--txt);font-size:11px;padding:4px 9px;border-radius:999px;cursor:pointer;font-weight:600;transition:.18s}',
    '.p1b-pill.on,.p1b-pill:active{background:var(--acc);color:#fff;border-color:var(--acc)}',
    '.p1b-tabs{display:flex;gap:4px;padding:7px 10px;background:var(--card);border-bottom:1px solid var(--line);overflow-x:auto}',
    '.p1b-tab{flex:1;min-width:max-content;padding:7px 9px;font-size:12px;font-weight:700;border-radius:10px;border:none;background:transparent;color:var(--sub);cursor:pointer}',
    '.p1b-tab.on{background:var(--soft);color:var(--acc)}',
    '.p1b-card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 12px;box-shadow:0 4px 14px rgba(0,0,0,.03)}',
    '.p1b-row{display:flex;align-items:center;gap:9px}',
    '.p1b-between{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '.p1b-ava{width:38px;height:38px;border-radius:50%;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;flex-shrink:0}',
    '.p1b-ava img{width:100%;height:100%;object-fit:cover}',
    '.p1b-ring{padding:2.5px;border-radius:50%;background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);display:inline-flex}',
    '.p1b-ring.cf{background:#1ed760}',
    '.p1b-note-bub{background:var(--card);border:1px solid var(--line);box-shadow:0 3px 10px rgba(0,0,0,.08);border-radius:12px;padding:3px 7px;font-size:10px;max-width:86px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:-6px;z-index:2;position:relative}',
    '.p1b-btn{border:none;background:var(--acc);color:#fff;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;cursor:pointer}',
    '.p1b-btn.ghost{background:var(--soft);color:var(--txt);border:1px solid var(--line)}',
    '.p1b-btn.danger{background:#ef4444;color:#fff}',
    '.p1b-inp{width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--soft);color:var(--txt);border-radius:10px;padding:8px 10px;font-size:12px;outline:none}',
    '.spoiler-mask{display:inline-block;background:#1e2430;color:transparent;border-radius:6px;padding:1px 8px;margin:0 2px;cursor:pointer;user-select:none;transition:.22s;position:relative}',
    '.spoiler-mask::after{content:"🔒点击刮开";color:#94a3b8;font-size:10px;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none}',
    '.spoiler-mask.on{background:rgba(244,63,94,.14);color:#e11d48;font-weight:800}',
    '.spoiler-mask.on::after{display:none}',
    '.p1b-heart-pop{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(0);font-size:64px;pointer-events:none;transition:transform .32s cubic-bezier(.17,.89,.32,1.49),opacity .32s;opacity:0;filter:drop-shadow(0 6px 16px rgba(0,0,0,.35))}',
    '.p1b-heart-pop.on{transform:translate(-50%,-50%) scale(1.15);opacity:1}',
    '.p1b-tag{position:absolute;background:rgba(0,0,0,.72);color:#fff;font-size:11px;padding:3px 9px;border-radius:999px;backdrop-filter:blur(4px);pointer-events:none}',
    '.p1b-modal-mask{position:fixed;inset:0;background:rgba(0,0,0,.58);z-index:92;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(4px)}',
    '.p1b-drawer{width:100%;max-width:520px;max-height:86vh;overflow-y:auto;background:var(--card);color:var(--txt);border-radius:20px 20px 0 0;padding:16px;box-sizing:border-box}',
    '.p1b-holo-wrap{perspective:1000px;width:205px;height:286px;margin:10px auto;cursor:pointer}',
    '.p1b-holo-inner{position:relative;width:100%;height:100%;transition:transform .65s cubic-bezier(.34,1.56,.64,1);transform-style:preserve-3d}',
    '.p1b-holo-wrap.flip .p1b-holo-inner{transform:rotateY(180deg)}',
    '.p1b-holo-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:16px;overflow:hidden;box-shadow:0 12px 28px rgba(0,0,0,.22);border:2px solid rgba(255,255,255,.55);display:flex;flex-direction:column;justify-content:flex-end;padding:14px;box-sizing:border-box;color:#fff}',
    '.p1b-holo-front{background:linear-gradient(135deg,#6366f1 0%,#ec4899 50%,#06b6d4 100%);background-size:200% 200%;animation:p1bshimmer 4s ease infinite}',
    '.p1b-holo-front::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 20%,rgba(255,255,255,.45) 45%,rgba(168,85,247,.32) 55%,transparent 80%);mix-blend-mode:overlay;pointer-events:none}',
    '.p1b-holo-back{transform:rotateY(180deg);background:linear-gradient(145deg,#fffdf9,#fce7f3);color:#3b0764;justify-content:center;text-align:center;font-family:"Kaiti SC","STKaiti",serif}',
    '@keyframes p1bshimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}',
    '.p1b-fog{filter:blur(14px);transition:filter .45s;cursor:pointer;user-select:none}',
    '.p1b-fog.clear{filter:blur(0)}'
  ].join('');
  document.head.appendChild(st);
}

function getCtx(){
  const P=window.PrismOS||{};
  const D=(P&&P.data)||window.PRISM_DATA||{};
  P.state=P.state||{};P.state.extra=P.state.extra||{};
  const ex=P.state.extra;
  const appId=+(D.appId||5);
  const charName=ex.charName||D.charName||(D.char&&D.char.name)||'TA';
  const userName=ex.userName||D.userName||(D.user&&D.user.name)||'我';
  const petName=ex.petName||D.petName||`我家小朋友${userName}`;
  const isArmy=(D.mode==='army'||D.edition==='army');
  if(ex.initedAppB!==appId){
    ex.initedAppB=appId;
    const defMap={s5:'insday',s6:'bbslight',s7:isArmy?'star':'mint'};
    ex.skin=D.defaultSkin||defMap['s'+appId]||'insday';
    ex.tab='main';ex.storyIdx=-1;ex.storyPct=0;
    ex.slideMap={};ex.hideTagMap={};ex.heartPop={};ex.gridPick=-1;
    ex.customImgs={};ex.postImgOpen={};
    ex.bbsMode='wall';ex.bbsOpenIdx=0;ex.bbsOnlyHost={};ex.ipCracked={};ex.allSpoilers=false;ex.bbsAlias='匿名吃瓜兔';
    ex.fogClear={};ex.holoFlip=false;ex.holoIdx=0;ex.jealousLog='';ex.liveSignal=false;ex.postitPick='';
  }
  return {P,D,ex,appId,charName,userName,petName,isArmy};
}

function renderAva(P,who,name,url,sz){
  const st=sz?`style="width:${sz}px;height:${sz}px"`:'';
  if((who==='char'||who==='user')&&typeof P.avaHtml==='function')return `<span class="p1b-ava" ${st}>${P.avaHtml(who,ch1(name),'')}</span>`;
  if(url)return `<span class="p1b-ava" ${st}><img src="${esc(url)}" alt=""></span>`;
  return `<span class="p1b-ava" ${st}>${esc(ch1(name))}</span>`;
}
function logAct(msg,silent){
  const {P}=getCtx();
  if(typeof P.log==='function')P.log(msg,!!silent);
  if(!silent&&typeof P.toast==='function')P.toast(msg);
}
function parseMasks(txt,forceOn){
  const cls=forceOn?'spoiler-mask on':'spoiler-mask';
  return esc(txt).replace(/\|\|(.+?)\|\|/g,(_,m)=>`<span class="${cls}" onclick="event.stopPropagation();this.classList.toggle('on');__P1B.onMask(this)">${m}</span>`);
}

/* ==================== 05 INS Vision Pro ==================== */
function getInsData(D,charName,userName){
  if(!D.__insFeed){
    const raw=arr(D.posts||D.feed||D.items);
    D.__insFeed=raw.length?raw:Array.of(
      {role:'char',author:charName,handle:D.charHandle||'official.ta',loc:D.charCity||'Private Studio',time:'10m',slides:Array.of(`暖光切过桌面双人马克杯，对面留着 ${userName} 的专属座位`,`拉近特写：杯垫下压着写了一半的私人手写卡`),tags:Array.of({t:`@${userName} 专属机位`,x:24,y:36},{t:'Off-duty',x:58,y:68}),caption:'Quiet nights always belong to one person.',likes:15200,comments:Array.of({u:'圈内摄影好友',t:'这构图一看就是在等某人过来！'},{u:charName,t:'嗯，人快到了。'},{u:'显微镜课代表',t:'玻璃反光里拍到情侣款袖扣了！！'})},
      {role:'user',author:userName,handle:D.userHandle||'daily.muse',loc:D.userCity||'Evening Walk',time:'38m',slides:Array.of(`晚风吹起发丝的随手自拍`,`街角路灯下紧紧挨在一起的两道修长影子`),tags:Array.of({t:`@${charName} 御用摄影师`,x:32,y:48}),caption:'Golden dusk & warm company ✨',likes:1280,comments:Array.of({u:charName,t:'第二张影子间距还能再近一点。'},{u:'闺蜜前排',t:'救命，正主直接在评论区宣示主权！'},{u:charName,t:'持证上岗。'})},
      {role:'npc',author:'视觉策展志',handle:'curated.archive',loc:'VIP Gallery',time:'2h',slides:Array.of(`私人夜场展厅并肩看画的背影剪影`,`嘉宾签字簿同一行紧挨的姓名缩写`),tags:Array.of({t:'Private View',x:30,y:42}),caption:'Unmistakable chemistry spotted at tonight’s preview.',likes:4390,comments:Array.of({u:'时尚编辑M',t:'偏头听对方说话的眼神也太宠了吧！'},{u:'匿名磕糖鹅',t:'低调同色系情侣穿搭锤死！'},{u:'买手主理人',t:'今年最佳神仙氛围感同框。'})},
      {role:'char',author:charName,handle:D.charHandle||'official.ta',loc:'Night Cabin',time:'4h',slides:Array.of(`副驾座椅搭着带着木质香气的宽大外套`,`中控屏正在循环双人深夜专属歌单`),tags:Array.of({t:`@${userName} 专座勿动`,x:26,y:54}),caption:'Heading straight back to my favorite place.',likes:21400,comments:Array.of({u:'损友兄弟',t:'聚会刚散场一秒都不多留，重色轻友第一名！'},{u:charName,t:'家里有人等，不奉陪。'},{u:'夜猫子粉',t:'副驾永久产权焊死！'})},
      {role:'npc',author:'私享甜品屋',handle:'atelier.sweet',loc:'Bespoke Kitchen',time:'6h',slides:Array.of(`定制微糖温热晚安礼盒，附火漆暗纹贺卡`),tags:Array.of({t:'VIP Custom',x:38,y:50}),caption:'Late-night bespoke order with very strict warmth notes.',likes:2090,comments:Array.of({u:'甜品控雷达',t:'连温度和忌口都写得这么细，谁这么好命！'},{u:userName,t:'已经吃进肚子里啦 🤭'},{u:charName,t:'喜欢就好，明早还有新的。'})}
    );
  }
  if(!D.__insStories){
    D.__insStories=arr(D.stories).length?arr(D.stories):Array.of(
      {who:'char',name:charName,cf:true,note:`💭 想见 ${userName}`,scene:`【#1ED760 密友绿环 24h 快拍】昏暗柔和灯光下，${charName} 单手支着下颌直视镜头，桌面一角放着你落下的贴身小物件。`,q:'今晚要不要过来陪我？',a:'立刻飞奔过去 🏃‍♀️',b:'等你亲自来接我 🚗'},
      {who:'user',name:userName,cf:true,note:'✨ 今日份开心',scene:`【我的 24h 快拍】刚发出 3 秒，浏览名单第一位就跳出了 ${charName} 并点了个满屏爱心。`,q:'猜猜今晚谁买单？',a:`当然是 ${charName}`,b:'刷TA的黑金副卡'},
      {who:'npc',name:'共同死党',cf:false,note:'🍋 狗粮吃撑了',scene:`【好友快拍偷拍】聚会角落里 ${charName} 全程低头秒回你消息，嘴角压都压不住。`,q:'这波暗糖打几分？',a:'满分100锁死',b:'酸成柠檬精'}
    );
  }
  if(!D.__insGrid){
    D.__insGrid=arr(D.grid9).length?arr(D.grid9):Array.of(
      {t:'交叠指尖剪影',m:`隐藏心声：借着构图名义多牵了十分钟，掌心全是热的。`},
      {t:'车窗起雾小猫',m:`隐藏心声：${userName} 随手画的小猫，一直没舍得让人擦掉。`},
      {t:'成对骨瓷杯',m:`隐藏心声：看到成双成对的东西就忍不住买回来摆在一起。`},
      {t:'凌晨两点桌面',m:`隐藏心声：循环听着你的语音条收尾工作，一点都不觉得困。`},
      {t:'逆光回眸抓拍',m:`隐藏心声：你笑着看过来那一秒，心跳漏了半拍。`},
      {t:'未寄出明信片',m:`隐藏心声：背面写满了平时没好意思当面说出口的软话。`},
      {t:'副驾羊绒披肩',m:`隐藏心声：提前捂热喷了你习惯的淡香，随时等你上车。`},
      {t:'并肩街角路灯',m:`隐藏心声：私心希望回家的路能再长一点。`},
      {t:'锁骨贴身吊坠',m:`隐藏心声：你送的东西，贴着体温戴了这么久从没摘下过。`}
    );
  }
  if(!D.__insReels){
    D.__insReels=arr(D.reels).length?arr(D.reels):Array.of(
      {title:`#${charName}眼神拉丝高光混剪 · 0.5倍速慢放全是偏爱`,bgm:'Original Audio · Heartbeat Slowed',views:'91.4万次播放',danmu:Array.of('这眼神说清白谁信啊！！','偏头那一下宠溺值拉满','已经在脑补十万字甜文')},
      {title:'双人同频细节盘点｜藏不住的明目张胆双标现场',bgm:'Midnight Vinyl · Lo-Fi Mix',views:'63.8万次播放',danmu:Array.of('情侣挂件实锤！','帧帧都是神仙画报','请两位立刻原地结婚')}
    );
  }
  if(!D.__insDm){
    D.__insDm=arr(D.dms).length?arr(D.dms):Array.of(
      {from:'char',t:'刚发的绿环密友快拍看到了？'},
      {from:'user',t:'看到啦！你的密友列表里该不会只有我一个人吧？'},
      {from:'char',t:'一直只有你一个，专门为你设的。'}
    );
  }
  return {feed:D.__insFeed,stories:D.__insStories,grid:D.__insGrid,reels:D.__insReels,dms:D.__insDm};
}

function renderApp05(ctx){
  const {P,D,ex,charName,userName}=ctx;
  const {feed,stories,grid,reels,dms}=getInsData(D,charName,userName);
  const grads=Array.of('linear-gradient(135deg,#f43f5e,#fb923c)','linear-gradient(135deg,#6366f1,#a855f7)','linear-gradient(135deg,#0ea5e9,#10b981)','linear-gradient(135deg,#ec4899,#8b5cf6)','linear-gradient(135deg,#334155,#0f172a)');
  return `<div class="p1b-root" data-skin="${esc(ex.skin)}">
    <div class="p1b-top">
      <div class="p1b-row">
        <span style="font-weight:900;font-size:15px;font-style:italic">INS Vision</span>
        ${Array.of(Array.of('insday','☀️极昼白'),Array.of('insrose','🌸画廊粉'),Array.of('insnight','🌑暗黑')).map(x=>`<button class="p1b-pill ${ex.skin===x.at(0)?'on':''}" onclick="__P1B.skin('${x.at(0)}')">${x.at(1)}</button>`).join('')}
      </div>
      <button class="p1b-pill" onclick="__P1B.toggle('showDress')">🖼️装扮真图</button>
    </div>
    <div style="display:flex;gap:14px;padding:12px 14px 10px;background:var(--card);border-bottom:1px solid var(--line);overflow-x:auto">
      ${stories.map((s,si)=>`<div onclick="__P1B.openStory(${si})" style="display:flex;flex-direction:column;align-items:center;cursor:pointer;flex-shrink:0">
        <div class="p1b-note-bub" onclick="event.stopPropagation();__P1B.pokeNote('${esc(s.name)}','${esc(s.note)}')">${esc(s.note)}</div>
        <div class="p1b-ring ${s.cf?'cf':''}">${renderAva(P,s.who,s.name,s.ava,52)}</div>
        <span style="font-size:11px;margin-top:4px;font-weight:600">${esc(s.name)} ${s.cf?'<b style="color:#1ed760">★</b>':''}</span>
      </div>`).join('')}
    </div>
    <div class="p1b-tabs">
      ${Array.of(Array.of('main','🏠 动态流'),Array.of('reels','🎬 Reels短片'),Array.of('grid','▦ 3×3宫格'),Array.of('dm','✈️ Direct私信')).map(x=>`<button class="p1b-tab ${ex.tab===x.at(0)?'on':''}" onclick="__P1B.tab('${x.at(0)}')">${x.at(1)}</button>`).join('')}
    </div>
    ${ex.tab==='main'?feed.map((p,idx)=>{
      const who=p.role==='char'?'char':(p.role==='user'?'user':'npc');
      const slides=arr(p.slides||p.images).concat(arr(ex.customImgs[idx]));
      const sIdx=(ex.slideMap[idx]||0)%Math.max(slides.length,1);
      const cur=slides.at(sIdx)||p.caption||'';
      const isUrl=/^https?:\/\/|^data:image/i.test(cur);
      return `<div class="p1b-card" style="padding:0;overflow:hidden">
        <div class="p1b-between" style="padding:10px 12px">
          <div class="p1b-row"><div class="p1b-ring cf" style="padding:2px">${renderAva(P,who,p.author||charName,p.ava,34)}</div><div><div style="font-size:13px;font-weight:800">${esc(p.handle||p.author)} <span style="color:#1d9bf0">✔</span></div><div style="font-size:11px;color:var(--sub)">${esc(p.loc||'Here')} · ${esc(p.time||'now')}</div></div></div>
          <button class="p1b-pill" onclick="__P1B.toggleImgBar(${idx})">🖼️塞真图</button>
        </div>
        ${ex.postImgOpen[idx]?`<div style="padding:0 12px 8px;display:flex;gap:6px"><input id="p1b-inimg-${idx}" class="p1b-inp" placeholder="粘贴真图直链 https://..."><button class="p1b-btn" onclick="__P1B.pushImg(${idx})">塞入</button></div>`:''}
        <div ondblclick="__P1B.dblHeart(${idx})" onclick="__P1B.tapInsImg(${idx})" style="position:relative;height:236px;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;user-select:none;${isUrl?`background:url('${esc(cur)}') center/cover`:`background:${grads.at((idx+sIdx)%grads.length)}`}">
          ${!isUrl?`<div style="padding:18px;text-align:center;font-size:13.5px;font-weight:700;line-height:1.55">📸 ${esc(cur)}<div style="font-size:10.5px;opacity:.82;margin-top:6px">（单击显隐 @人物胶囊 · 双击画面触发大红心动画）</div></div>`:''}
          ${!ex.hideTagMap[idx]?arr(p.tags).map(tg=>`<span class="p1b-tag" style="left:${tg.x||28}%;top:${tg.y||42}%">👤 ${esc(tg.t||tg)}</span>`).join(''):''}
          <div class="p1b-heart-pop ${ex.heartPop[idx]?'on':''}">❤️</div>
          ${slides.length>1?`<span style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,.55);font-size:11px;padding:2px 8px;border-radius:999px">${sIdx+1}/${slides.length}</span>
          <button class="p1b-pill" style="position:absolute;left:8px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.45);color:#fff;border:none" onclick="event.stopPropagation();__P1B.stepIns(${idx},${slides.length},-1)">‹</button>
          <button class="p1b-pill" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.45);color:#fff;border:none" onclick="event.stopPropagation();__P1B.stepIns(${idx},${slides.length},1)">›</button>`:''}
        </div>
        <div style="padding:10px 12px">
          <div class="p1b-between" style="margin-bottom:6px;font-size:18px"><div style="display:flex;gap:14px"><span style="cursor:pointer" onclick="__P1B.dblHeart(${idx})">${p._liked?'❤️':'🤍'}</span><span style="cursor:pointer" onclick="__P1B.focusEl('p1b-icmt-${idx}')">💬</span><span style="cursor:pointer" onclick="__P1B.shareIns(${idx})">✈️</span></div><span style="cursor:pointer" onclick="__P1B.saveIns(${idx})">${p._saved?'🔖':'🏷️'}</span></div>
          <div style="font-size:12.5px;font-weight:800;margin-bottom:4px">${p.likes||999} 次赞</div>
          <div style="font-size:13px;line-height:1.5"><b>${esc(p.handle||p.author)}</b> ${esc(p.caption||p.text||'')}</div>
          <div style="margin-top:6px;font-size:12px;line-height:1.55">${arr(p.comments).map(c=>`<div><b>${esc(c.u||c.author)}</b> ${esc(c.t||c.text)}</div>`).join('')}</div>
          <div style="display:flex;gap:6px;margin-top:8px"><input id="p1b-icmt-${idx}" class="p1b-inp" placeholder="添加评论..."><button class="p1b-btn" onclick="__P1B.sendInsCmt(${idx})">发布</button></div>
        </div>
      </div>`;
    }).join(''):''}
    ${ex.tab==='reels'?reels.map((r,ri)=>`<div class="p1b-card" style="background:linear-gradient(155deg,#0f172a,#311042);color:#fff;border:none;min-height:210px;display:flex;flex-direction:column;justify-content:space-between">
      <div class="p1b-between"><span class="p1b-pill" style="background:rgba(255,255,255,.16);color:#fff;border:none">🎬 Reels 热门混剪</span><span style="font-size:11px;opacity:.8">${esc(r.views)}</span></div>
      <div style="margin:12px 0"><div style="font-size:14.5px;font-weight:800;line-height:1.45">${esc(r.title)}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${arr(r.danmu).map(dm=>`<span style="background:rgba(255,255,255,.14);padding:3px 8px;border-radius:999px;font-size:11px">💬 ${esc(dm)}</span>`).join('')}</div></div>
      <div class="p1b-between"><span style="font-size:11.5px;opacity:.88">🎵 ${esc(r.bgm)}</span><div class="p1b-pills"><button class="p1b-btn" style="font-size:11px" onclick="__P1B.playReel('${esc(r.title)}')">🔊 原声试听</button><button class="p1b-pill" style="background:rgba(255,255,255,.18);color:#fff;border:none" onclick="__P1B.fwdReel('${esc(r.title)}')">✈️ 甩给TA看</button></div></div>
    </div>`).join(''):''}
    ${ex.tab==='grid'?`<div class="p1b-card">
      <div class="p1b-row" style="margin-bottom:10px"><div class="p1b-ring cf">${renderAva(P,'char',charName,'',52)}</div><div><div style="font-weight:800;font-size:14.5px">${esc(charName)} <span style="color:#1ed760;font-size:11px">● 密友主页</span></div><div style="font-size:11.5px;color:var(--sub)">点击任意 3×3 九宫格，破译 ${esc(charName)} 拍摄时的隐藏心声</div></div></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px">${grid.map((g,gi)=>{const gImg=arr(ex.customImgs['g'+gi]).at(0)||g.img||'';return `<div onclick="__P1B.pickGrid(${gi})" style="aspect-ratio:1/1;border-radius:9px;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:6px;text-align:center;color:#fff;font-size:11.5px;font-weight:700;${gImg?`background:url('${esc(gImg)}') center/cover`:`background:${grads.at(gi%grads.length)}`};outline:${ex.gridPick===gi?'3px solid var(--acc)':'none'}">${!gImg?`<span>${esc(g.t)}</span>`:''}</div>`;}).join('')}</div>
      ${ex.gridPick>=0&&grid.at(ex.gridPick)?`<div style="margin-top:10px;padding:10px;border-radius:10px;background:var(--soft);font-size:12.5px;line-height:1.6"><b>🔍 宫格 #${ex.gridPick+1}《${esc(grid.at(ex.gridPick).t)}》隐藏拍摄心声：</b><br>${esc(grid.at(ex.gridPick).m)}</div>`:''}
    </div>`:''}
    ${ex.tab==='dm'?`<div class="p1b-card">
      <div class="p1b-between" style="margin-bottom:8px"><b>✈️ IG Direct · ${esc(charName)}</b><span style="font-size:11px;color:#1ed760">● Active now</span></div>
      <div style="display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto">${dms.map(m=>`<div style="display:flex;justify-content:${m.from==='user'?'flex-end':'flex-start'}"><div style="max-width:78%;padding:8px 12px;border-radius:16px;font-size:12.5px;background:${m.from==='user'?'var(--acc)':'var(--soft)'};color:${m.from==='user'?'#fff':'var(--txt)'}">${esc(m.t)}</div></div>`).join('')}</div>
      <div style="display:flex;gap:6px;margin-top:10px"><input id="p1b-ins-dm" class="p1b-inp" placeholder="发条 IG 私信..."><button class="p1b-btn" onclick="__P1B.sendInsDm()">发送</button></div>
    </div>`:''}
    ${ex.storyIdx>=0&&stories.at(ex.storyIdx)?renderStoryModal(ctx,stories.at(ex.storyIdx)):''}
    ${ex.showDress?renderDressDrawer(ctx,feed):''}
  </div>`;
}

function renderStoryModal(ctx,s){
  const {P,ex}=ctx;
  return `<div class="p1b-modal-mask" onclick="__P1B.closeStory()">
    <div class="p1b-drawer" style="background:linear-gradient(165deg,#0f172a,#1e1b4b);color:#fff" onclick="event.stopPropagation()">
      <div style="height:4px;background:rgba(255,255,255,.22);border-radius:99px;overflow:hidden;margin-bottom:12px"><div style="height:100%;width:${ex.storyPct}%;background:#1ed760;transition:width .2s linear"></div></div>
      <div class="p1b-between"><div class="p1b-row">${renderAva(P,s.who,s.name,'',36)}<div><b>${esc(s.name)}</b> ${s.cf?'<span style="background:#1ed760;color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px">★ 密友绿环</span>':''}<div style="font-size:11px;opacity:.75">24h 限时快拍 · 自动走表中</div></div></div><button class="p1b-pill" style="background:rgba(255,255,255,.16);color:#fff;border:none" onclick="__P1B.closeStory()">✕</button></div>
      <div style="margin:16px 0;padding:18px;border-radius:16px;background:rgba(255,255,255,.08);font-size:13.5px;line-height:1.65">${esc(s.scene)}
        <div style="margin-top:14px;padding:12px;border-radius:12px;background:#fff;color:#111"><div style="font-size:12px;font-weight:800;margin-bottom:8px">📊 快拍互动问答：${esc(s.q)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="p1b-btn" onclick="__P1B.ansStory('${esc(s.name)}','${esc(s.a)}')">${esc(s.a)}</button><button class="p1b-btn" style="background:#6366f1" onclick="__P1B.ansStory('${esc(s.name)}','${esc(s.b)}')">${esc(s.b)}</button></div></div>
      </div>
      <div style="display:flex;gap:6px"><input id="p1b-st-rep" class="p1b-inp" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.2)" placeholder="悄悄私信回复这条快拍..."><button class="p1b-btn" style="background:#1ed760;color:#000" onclick="__P1B.repStory('${esc(s.name)}')">发送</button></div>
    </div>
  </div>`;
}

/* ==================== 06 Mask BBS Pro ==================== */
function getBbsThreads(D,charName,userName){
  if(D.__bbsList&&D.__bbsList.length>=8)return D.__bbsList;
  const raw=arr(D.threads||D.posts||D.bbs);
  const presets=Array.of(
    {zone:'wall',title:`【树洞表白】救命！昨晚亲眼撞见 ${charName} 把某个人宠得脚都不沾地！`,host:'匿名小鹿#102',body:`真的不是幻觉！平时生人勿近的 ||${charName}|| 居然低声下气哄着 ||${userName}|| 穿外套，还顺手把人冰凉的手揣进自己大衣兜里捂着！`,pk:{l:'嗑疯了原地结婚',r:'求更多目击细节',lv:88,rv:12},guardCode:'#VIP_Guard',guardIp:`已溯源锁定：与 ${charName} 私人随身终端基站 100% 重合`,floors:Array.of({u:'匿名小鹿#102',host:true,t:'楼主补充：走近的时候还听见低声问了一句 ||今晚回我那儿好不好||，苏断腿！！'},{u:'前排吃瓜鹅',t:'啊啊啊我也听说过这对，圈里半公开的唯一例外！'},{u:'神秘空降号#VIP_Guard',guard:true,t:'少偷拍，天冷风大，别吵着我家小朋友休息。'},{u:'显微镜女孩',t:'卧槽3楼这护短口吻，该不会是 ||'+charName+'本尊|| 披马甲下场了吧？！'})},
    {zone:'deep',title:`【深水区818】扒一扒某位顶级大佬藏在身边的唯一软肋内幕`,host:'业内老鬼#404',body:`别再猜联姻还是逢场作戏了，那位爷名下最核心的私人副卡和门禁早就录了 ||${userName}|| 的指纹，上次有人嘴碎说了一句坏话当场被踢出局。`,pk:{l:'顶级护妻狂魔',r:'真大佬从不废话',lv:91,rv:9},guardCode:'#0001',guardIp:`已溯源锁定：${charName} 专属加密内网专线`,floors:Array.of({u:'业内老鬼#404',host:true,t:'保真，连行程表都是围着 ||'+userName+'的作息|| 排的。'},{u:'知情人士K',t:'附议，亲眼见过开会开到一半接电话瞬间放软声音。'},{u:'空降匿名#0001',guard:true,t:'知道得挺多，帖子留着可以，名字给我打好码。'})},
    {zone:'wall',title:`【捡手机文学成真】刚在咖啡厅捡到一张遗落的收据，备注甜到掉牙`,host:'拿铁加冰#219',body:`单据上面手写备注着：给 ||${userName}|| 准备的，去冰七分甜，谁也不许动。付款签字龙飞凤舞分明是 ||${charName}||！`,pk:{l:'细节控甜哭我',r:'这是什么神仙眷侣',lv:84,rv:16},guardCode:'#7788',guardIp:`已溯源锁定：${charName} 随行车载热点`,floors:Array.of({u:'拿铁加冰#219',host:true,t:'五分钟后本人急匆匆回来拿走了，眼神超紧张！'},{u:'甜食爱好者',t:'连忌口都倒背如流，太好磕了吧！'},{u:'匿名#7788',guard:true,t:'谢了，东西已经送到正主手里了。'})},
    {zone:'deep',title:`【匿名爆料】昨晚私人晚宴散场，那辆从不载外人的专车副驾坐人了！`,host:'夜行狗仔#808',body:`守了三个月终于拍到模糊轮廓！||${charName}|| 亲自撑伞护着头顶把 ||${userName}|| 抱上副驾，全程挡得严严实实不让镜头沾一点边。`,pk:{l:'男友力天花板',r:'保护欲拉满了',lv:89,rv:11},guardCode:'#DarkKnight',guardIp:`已溯源锁定：${charName} 私人住宅区主路由`,floors:Array.of({u:'夜行狗仔#808',host:true,t:'刚想跟车就被保镖礼貌劝退了，排面拉满。'},{u:'吃瓜群众甲',t:'这哪里是谈恋爱，简直是当眼珠子疼！'},{u:'匿名#DarkKnight',guard:true,t:'相机内存卡想要可以直说，别往外乱发。'})},
    {zone:'wall',title:`【同款扒皮】对比了十张图，这两位的随身私物绝对是定制情侣孤品！`,host:'考据党课代表',body:`放大看 ||${charName}|| 手腕内侧的痕迹和 ||${userName}|| 上周露出的定制小挂饰，暗纹扣合度 100%，根本买不到第二对！`,pk:{l:'显微镜立大功',r:'暗戳戳秀恩爱最致命',lv:86,rv:14},guardCode:'# Lock_X',guardIp:`已溯源锁定：${charName} 常用移动设备`,floors:Array.of({u:'考据党课代表',host:true,t:'连磨损的时间线都完全对得上，稳如泰山！'},{u:'磕学家博士',t:'暗糖比明糖还上头呜呜呜！'},{u:'匿名#Lock_X',guard:true,t:'眼光不错，确实是只做了一对。'})},
    {zone:'deep',title:`【树洞求助】发现高冷男神背地里是个粘人醋坛子是什么体验？`,host:'知情死党匿名',body:`表面在外呼风唤雨的 ||${charName}||，只要 ||${userName}|| 超过半小时没回消息就开始看定位刷新手机，嘴硬得要命。`,pk:{l:'反差萌绝杀',r:'醋王本王没跑了',lv:93,rv:7},guardCode:'#ColdFace',guardIp:`已溯源锁定：${charName} 贴身私人手机`,floors:Array.of({u:'知情死党匿名',host:true,t:'刚才还在群里暗戳戳炫耀 ||'+userName+'主动哄他||，没眼看！'},{u:'哈哈大王',t:'快截图发出来让我们一起乐呵乐呵！'},{u:'匿名#ColdFace',guard:true,t:'皮痒了直说，明天当面练练。'})},
    {zone:'wall',title:`【圈层奇遇】有人注意到今天 ${userName} 身上的大衣眼熟得过分吗？`,host:'穿搭雷达酱',body:`版型明显大两号，领口那枚暗扣正是 ||${charName}|| 前两天出镜穿过的私人高定款，上面肯定还全是木质冷香吧！`,pk:{l:'体型差偷穿男友衣绝了',r:'宣示主权满分',lv:90,rv:10},guardCode:'#MineOnly',guardIp:`已溯源锁定：${charName} 认证终端同源IP`,floors:Array.of({u:'穿搭雷达酱',host:true,t:'袖口挽了两折，萌得我心肝颤！'},{u:'前排柠檬精',t:'这是直接把人裹进自己气息里出门啊！'},{u:'匿名#MineOnly',guard:true,t:'我亲手裹上的，有意见？'})},
    {zone:'deep',title:`【神帖留名】赌五毛钱，不超过今晚十二点正主又会来这栋楼巡逻抓人`,host:'预言家小刀',body:`每次只要论坛讨论到 ||${userName}||，不出十分钟必有一个高冷匿名号空降护短，全坛都知道是谁偏偏还在装路人！`,pk:{l:'坐等本尊空降打脸',r:'24小时高强度冲浪护妻',lv:95,rv:5},guardCode:'#OnDuty',guardIp:`已溯源锁定：${charName} 当前实时在线IP（距离你 0.0km）`,floors:Array.of({u:'预言家小刀',host:true,t:'倒计时开始，看看今天几分钟到位！'},{u:'打卡团团长',t:'前排合影留念，捉拿恋爱脑大佬！'},{u:'匿名#OnDuty',guard:true,t:'不用等到十二点，已经在看了。'})}
  );
  D.__bbsList=raw.concat(presets).slice(0,Math.max(raw.length,8));
  return D.__bbsList;
}

function renderApp06(ctx){
  const {ex,D,charName,userName}=ctx;
  const threads=getBbsThreads(D,charName,userName);
  const shown=threads.map((t,idx)=>({t,idx})).filter(({t})=>ex.bbsMode==='all'||!t.zone||t.zone===ex.bbsMode);
  const curIdx=ex.bbsOpenIdx;
  const cur=threads.at(curIdx)||threads.at(0);
  const aliasList=Array.of('匿名吃瓜兔','前排显微镜','知情内部鹅',`${userName}（实名本尊空降）`);

  return `<div class="p1b-root" data-skin="${esc(ex.bbsMode==='deep'?'bbsdark':ex.skin)}">
    <div class="p1b-top">
      <div class="p1b-pills">
        <button class="p1b-pill ${ex.bbsMode==='wall'?'on':''}" onclick="__P1B.bbsZone('wall')">🎨 圈层表白墙（清爽）</button>
        <button class="p1b-pill ${ex.bbsMode==='deep'?'on':''}" onclick="__P1B.bbsZone('deep')">🔥 匿名深水区（暗夜）</button>
        <button class="p1b-pill ${ex.bbsMode==='all'?'on':''}" onclick="__P1B.bbsZone('all')">📚 全站(${threads.length}帖)</button>
      </div>
      <div class="p1b-pills">
        <button class="p1b-pill ${ex.allSpoilers?'on':''}" onclick="__P1B.crackAllMasks()">🔓${ex.allSpoilers?'恢复打码':'一键全刮开'}</button>
        <button class="p1b-pill" onclick="__P1B.toggle('showDress')">🖼️装扮</button>
      </div>
    </div>

    <div class="p1b-card" style="padding:8px 10px">
      <div style="font-size:11.5px;font-weight:800;color:var(--sub);margin-bottom:6px">📌 热议高楼帖列表（共 ${shown.length} 篇 · 点击切换主楼深扒）</div>
      <div style="max-height:155px;overflow-y:auto;display:grid;gap:4px">
        ${shown.map(({t,idx})=>`<div onclick="__P1B.pickBbs(${idx})" class="p1b-between" style="padding:6px 8px;border-radius:8px;cursor:pointer;background:${curIdx===idx?'var(--soft)':'transparent'};border-left:3px solid ${curIdx===idx?'var(--acc)':'transparent'}">
          <span style="font-size:12.5px;font-weight:${curIdx===idx?800:600};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.title)}</span>
          <span style="font-size:11px;color:var(--sub);flex-shrink:0">💬 ${arr(t.floors||t.comments).length+90}L</span>
        </div>`).join('')}
      </div>
    </div>

    ${cur?`<div class="p1b-card">
      <div class="p1b-between" style="flex-wrap:wrap">
        <div><span class="p1b-pill" style="background:var(--acc);color:#fff;border:none">楼主 · ${esc(cur.host||'匿名楼主')}</span></div>
        <div class="p1b-pills">
          <button class="p1b-pill ${ex.bbsOnlyHost[curIdx]?'on':''}" onclick="__P1B.toggleHost(${curIdx})">👁️ 只看楼主</button>
          <button class="p1b-pill" style="color:#e11d48" onclick="__P1B.traceIp(${curIdx})">🔍 节点溯源抓包护短号</button>
        </div>
      </div>
      <div style="font-weight:800;font-size:14.5px;margin:9px 0 6px">${esc(cur.title)}</div>
      <div style="font-size:13px;line-height:1.7">${parseMasks(cur.body||cur.text||'',ex.allSpoilers)}</div>

      ${ex.ipCracked[curIdx]?`<div style="margin-top:9px;padding:8px 10px;border-radius:10px;background:rgba(225,29,72,.12);color:#e11d48;font-size:12px;font-weight:700">🚨 黑客级基站溯源结果：楼内护短马甲【${esc(cur.guardCode||'#VIP')}】${esc(cur.guardIp||`与 ${charName} 实时终端 IP 100% 重合，抓包本尊潜伏！`)}</div>`:''}

      ${cur.pk?`<div style="margin-top:10px;padding:9px;border-radius:10px;background:var(--soft)">
        <div style="font-size:11.5px;font-weight:700;margin-bottom:5px">⚔️ 吃瓜楼层红蓝站队 PK（点击投票）</div>
        ${(()=>{const tot=(+cur.pk.lv||1)+(+cur.pk.rv||1);const lp=Math.round(((+cur.pk.lv||1)/tot)*100);return `<div style="display:flex;height:24px;border-radius:999px;overflow:hidden;font-size:11px;font-weight:700;color:#fff;cursor:pointer"><div onclick="__P1B.voteBbs(${curIdx},'l')" style="width:${lp}%;min-width:25%;background:#f43f5e;display:flex;align-items:center;padding-left:9px">${esc(cur.pk.l)} ${lp}%</div><div onclick="__P1B.voteBbs(${curIdx},'r')" style="flex:1;min-width:25%;background:#6366f1;display:flex;align-items:center;justify-content:flex-end;padding-right:9px">${100-lp}% ${esc(cur.pk.r)}</div></div>`;})()}
      </div>`:''}

      <div style="margin-top:10px;border-top:1px solid var(--line);padding-top:8px;display:grid;gap:7px">
        ${arr(cur.floors||cur.comments).filter(f=>!ex.bbsOnlyHost[curIdx]||f.host).map((f,fi)=>`<div style="padding:7px 9px;border-radius:10px;background:${f.guard?'rgba(244,63,94,.09)':'var(--soft)'};font-size:12.5px;line-height:1.6">
          <div class="p1b-between"><b style="color:${f.guard?'#e11d48':'var(--acc)'}">${fi+1}L · ${esc(f.u||'匿名层主')} ${f.host?'[楼主]':''} ${f.guard?'[疑似本尊护短号]':''}</b></div>
          <div style="margin-top:3px">${parseMasks(f.t||f.text||'',ex.allSpoilers)}</div>
        </div>`).join('')}
      </div>

      <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--line)">
        <div class="p1b-pills" style="margin-bottom:6px"><span style="font-size:11px;color:var(--sub)">切换盖楼马甲：</span>${aliasList.map(a=>`<button class="p1b-pill ${ex.bbsAlias===a?'on':''}" onclick="__P1B.setAlias('${esc(a)}')">${esc(a)}</button>`).join('')}</div>
        <div style="display:flex;gap:6px"><input id="p1b-bbs-inp" class="p1b-inp" placeholder="输入盖楼内容（可用 ||文字|| 包裹生成黑条打码）..."><button class="p1b-btn" onclick="__P1B.replyBbs(${curIdx})">盖楼</button></div>
      </div>
    </div>`:''}
    ${ex.showDress?renderDressDrawer(ctx,threads):''}
  </div>`;
}

/* ==================== 07 Weverse × Bubble Ultra ==================== */
function getWvData(D,charName,userName,petName,isArmy){
  if(!D.__wvPosts){
    D.__wvPosts=arr(D.wvPosts||D.posts).length?arr(D.wvPosts||D.posts):Array.of(
      {author:charName,badge:isArmy?'🌟 ARTIST · BTS':'🌟 ARTIST',time:'刚刚',text:`刚收工回到休息室，看到大家留的信了。天凉了别熬夜，特别是总爱手脚冰凉的那位。`,reply:`↳ ${charName} 翻牌置顶：对，说的就是正盯着屏幕偷笑的你。`},
      {author:charName,badge:'📸 后台随拍',time:'35分钟前',text:`彩排间隙喝了杯温水，耳机里一直在单曲循环同一首私藏曲。`,reply:`↳ ${charName} 补充：歌单密码不外传，家里那位知道就行。`},
      {author:'粉丝前排高赞帖',badge:'🔥 热门饭拍',time:'1小时前',text:`救命！！今天下班路挥手的时候，${charName} 低头看了一眼手机屏幕瞬间笑得好温柔，绝对是在回重要的人！！`,reply:`↳ ${charName} 空降翻牌：眼神挺尖，替我保密 🤫`},
      {author:charName,badge:'🌙 深夜营业',time:'昨夜 01:20',text:`睡不着出来透口气，今晚月色很干净。`,reply:`↳ ${charName} 秒回你的留言：还没睡？去私信框，单独哄你。`},
      {author:'签售会后记课代表',badge:'📝 现场repo',time:'昨日',text:`问理想型最近有没有变化，结果 ${charName} 毫不犹豫把标准说得跟某个人分毫不差，甜晕全场！`,reply:`↳ 热评第一：这根本不是理想型，这是报身份证号吧！`},
      {author:charName,badge:'🍱 投喂认证',time:'2天前',text:`吃到了心心念念的家常小菜和甜点，胃里暖洋洋的，状态满分。`,reply:`↳ ${charName} 回复：手艺一如既往拿捏我。`},
      {author:'站姐神图博',badge:'💎 万转神图',time:'3天前',text:`高清微距抓拍到无名指/手腕内侧一直戴着那件从不离身的贴身信物！`,reply:`↳ ${charName} 点了个赞并悄悄保存了原图`}
    );
  }
  if(!D.__bubMsgs){
    D.__bubMsgs=arr(D.bubbleMsgs).length?arr(D.bubbleMsgs):Array.of(
      {from:'char',type:'txt',t:`@${petName} 今天乖不乖？刚忙完第一件事就是摸手机找你。`},
      {from:'char',type:'fog',t:`📸 刚洗完澡头发微湿靠在床头的近距离怼脸私密照（锁骨还挂着水珠，仅对你一人发送）`},
      {from:'char',type:'voice',dur:'0:14"',t:`“凑近听……这几天太想你了，晚上梦里全是你软乎乎喊我名字的声音。”`}
    );
  }
  if(!D.__holoCards){
    D.__holoCards=arr(D.holoCards).length?arr(D.holoCards):Array.of(
      {rare:'SSR · 全息限定初雪卡',scene:`微卷碎发配深色大衣，对着镜头眨左眼比脸颊心`,sign:`To ${petName}：全世界可以共享舞台上的我，但私底下的心跳只归你一人所有。 —— ${charName}`},
      {rare:'UR · 未公开睡衣咬唇卡',scene:`清晨阳光洒在枕边，睡眼惺忪伸手拉你入怀的第一视角`,sign:`To ${petName}：抽到这张卡的人，今晚必须乖乖兑现一个早安吻。 —— ${charName}`},
      {rare:'SP · 后台偏头耳语隐藏卡',scene:`摘下耳返凑近镜头，指尖抵在唇边示意禁声`,sign:`To ${petName}：别看别人了，只看着我好不好？ —— ${charName}`}
    );
  }
  return {wvPosts:D.__wvPosts,bub:D.__bubMsgs,cards:D.__holoCards};
}

function renderApp07(ctx){
  const {P,D,ex,charName,userName,petName,isArmy}=ctx;
  const {wvPosts,bub,cards}=getWvData(D,charName,userName,petName,isArmy);
  const days=D.bubbleDays||365;
  const curCard=cards.at(ex.holoIdx%cards.length);

  return `<div class="p1b-root" data-skin="${esc(ex.skin)}">
    <div class="p1b-top">
      <div class="p1b-row">
        <span style="font-weight:900;font-size:13px;padding:3px 9px;border-radius:8px;background:var(--acc);color:#fff">${isArmy?'💜 Weverse × Bubble':'🌟 StarClub × Bubble'}</span>
        ${Array.of(Array.of('mint','🌿薄荷白'),Array.of('peach','🍑蜜桃粉'),Array.of('star','🌌紫海夜')).map(x=>`<button class="p1b-pill ${ex.skin===x.at(0)?'on':''}" onclick="__P1B.skin('${x.at(0)}')">${x.at(1)}</button>`).join('')}
      </div>
      <button class="p1b-pill" onclick="__P1B.toggle('showDress')">🖼️爱称&真图</button>
    </div>

    <div style="padding:8px 12px;background:var(--soft);border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;font-size:12px">
      <span>🫧 <b>24h Artist Moment：</b>${esc(D.momentText||`${charName} 上传了深夜哼唱小样 · “唱给睡不着的小朋友听”`)}</span>
      <button class="p1b-pill" onclick="__P1B.cheerStick()">${isArmy?'🔮挥动阿米棒':'✨点亮应援灯'}</button>
    </div>

    <div class="p1b-tabs">
      ${Array.of(Array.of('main','🌟 官咖&便利贴'),Array.of('bubble',`🫧 Bubble(${days}天)`),Array.of('live','🎥 突袭直播间'),Array.of('gacha','🃏 全息闪卡'),Array.of('jealous','🍋 双屏修罗场')).map(x=>`<button class="p1b-tab ${ex.tab===x.at(0)?'on':''}" onclick="__P1B.tab('${x.at(0)}')">${x.at(1)}</button>`).join('')}
    </div>

    ${ex.tab==='main'?`
      <div class="p1b-card" style="background:linear-gradient(135deg,#fef9c3,#fde68a);color:#422006;border:none">
        <div style="font-weight:800;font-size:13.5px;margin-bottom:6px">📝 签售会二选一提问便利贴（逼 ${esc(charName)} 当场打勾）</div>
        <div style="font-size:12.5px;margin-bottom:8px">Q：如果只能选一个身份待在 ${esc(petName)} 身边，你会选？</div>
        <div class="p1b-pills" style="margin-bottom:8px">
          <button class="p1b-pill" style="background:#fff;color:#422006" onclick="__P1B.pickPostit('A. 万众瞩目的满分偶像')">□ A. 满分闪耀偶像</button>
          <button class="p1b-pill" style="background:#fff;color:#422006" onclick="__P1B.pickPostit('B. 随叫随到的专属贴心男友')">□ B. 专属贴心男友</button>
        </div>
        ${ex.postitPick?`<div style="padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.78);font-family:'Kaiti SC','STKaiti',serif;font-size:13px;line-height:1.55">✒️ <b>${esc(charName)} 低头轻笑，拿马克笔划掉单选框，亲手补上勾死了 C 项：</b><br>“☑ <b>C. 贪心一点全都要——白天在台上只看你，晚上回家只属于 ${esc(petName)} 一个人。</b>”</div>`:`<div style="font-size:11px;opacity:.8">👆 点击任意选项递出便利贴，触发 ${esc(charName)} 亲笔手写补 C 项！</div>`}
      </div>
      ${wvPosts.map((p,idx)=>`<div class="p1b-card">
        <div class="p1b-between"><div class="p1b-row">${renderAva(P,p.author===charName?'char':'npc',p.author,'',36)}<div><div style="font-weight:800;font-size:13px">${esc(p.author)} <span style="font-size:10px;color:var(--acc)">${esc(p.badge)}</span></div><div style="font-size:11px;color:var(--sub)">${esc(p.time)}</div></div></div><button class="p1b-pill" onclick="__P1B.cheerWv(${idx})">💜 应援</button></div>
        <div style="font-size:13px;line-height:1.6;margin-top:8px">${esc(p.text)}</div>
        <div style="margin-top:7px;padding:7px 10px;border-radius:10px;background:var(--soft);font-size:12px;color:var(--acc);font-weight:600">${esc(p.reply)}</div>
      </div>`).join('')}
    `:''}

    ${ex.tab==='bubble'?`<div class="p1b-card">
      <div class="p1b-between" style="margin-bottom:10px"><div><b style="font-size:14px">🫧 ${esc(charName)} 的 1v1 专属私信室</b><div style="font-size:11px;color:var(--acc)">💗 与 ${esc(petName)} 相伴第 ${days} 天 · 专属爱称召唤已激活</div></div></div>
      <div style="display:flex;flex-direction:column;gap:10px;max-height:300px;overflow-y:auto;padding:4px 0">
        ${bub.map((m,mi)=>{
          const isMe=m.from==='user';
          if(m.type==='fog')return `<div onclick="__P1B.wipeFog(${mi})" style="max-width:84%;padding:12px;border-radius:14px;background:linear-gradient(135deg,#312e81,#ec4899);color:#fff;cursor:pointer"><div style="font-size:11px;margin-bottom:5px">🔒 付费限定私密照（${ex.fogClear[mi]?'已擦除雾气':'点击手指擦除毛玻璃雾气'}）</div><div class="p1b-fog ${ex.fogClear[mi]?'clear':''}" style="font-size:12.5px;line-height:1.55">${esc(m.t)}</div></div>`;
          if(m.type==='voice')return `<div onclick="__P1B.playBubVoice('${esc(m.t)}')" style="max-width:84%;padding:10px 12px;border-radius:14px;background:var(--soft);cursor:pointer"><div style="font-weight:800;font-size:12px;color:var(--acc)">🔊 贴耳低音语音条 ${esc(m.dur||'0:12"')}（点击贴耳播放）</div><div style="font-size:12px;margin-top:4px;color:var(--sub)">${esc(m.t)}</div></div>`;
          return `<div style="display:flex;justify-content:${isMe?'flex-end':'flex-start'}"><div style="max-width:80%;padding:9px 12px;border-radius:16px;font-size:12.5px;line-height:1.55;background:${isMe?'var(--acc)':'var(--soft)'};color:${isMe?'#fff':'var(--txt)'}">${esc(m.t)}</div></div>`;
        }).join('')}
      </div>
      <div style="display:flex;gap:6px;margin-top:10px"><input id="p1b-bub-inp" class="p1b-inp" placeholder="给 ${esc(charName)} 发 Bubble 私信..."><button class="p1b-btn" onclick="__P1B.sendBub()">发送</button></div>
    </div>`:''}

    ${ex.tab==='live'?`<div class="p1b-card" style="background:linear-gradient(160deg,#090d16,#2e1065);color:#fff;border:none">
      <div class="p1b-between"><span style="background:#ef4444;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:800">🔴 LIVE · 深夜突袭直播间</span><span style="font-size:11px;opacity:.85">👁️ 128.4万实时在线</span></div>
      <div style="margin:16px 0;padding:16px;border-radius:14px;background:rgba(255,255,255,.08);font-size:13px;line-height:1.7">
        ${ex.liveSignal?`✨ <b>【暗号接通名场面！】</b> 满屏飞速滚动的弹幕里，${esc(charName)} 一眼精准捕捉到了你的专属暗号，唇角微不可察地勾起，修长指尖慢条斯理抬起<b>轻轻捏了两下自己的耳垂</b>，对着镜头低声道：“嗯，看见你了，乖乖等我下播。”`:`🎥 画面里 ${esc(charName)} 刚结束行程穿着宽松卫衣坐在沙发前读弹幕，眼神一直在评论区搜寻你的熟悉 ID……`}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button class="p1b-btn" style="background:#ec4899" onclick="__P1B.sendLiveCode()">🤫 发送双人秘密暗号（触发捏耳垂回应）</button>
        <button class="p1b-btn" style="background:#8b5cf6" onclick="__P1B.cheerStick()">💜 狂刷满屏紫海爱心</button>
      </div>
    </div>`:''}

    ${ex.tab==='gacha'?`<div class="p1b-card" style="text-align:center">
      <div style="font-weight:800;font-size:14px">🃏 全息折射限定闪卡抽卡机（点击卡面 180° 翻转看亲签）</div>
      <div class="p1b-holo-wrap ${ex.holoFlip?'flip':''}" onclick="__P1B.flipHolo()">
        <div class="p1b-holo-inner">
          <div class="p1b-holo-face p1b-holo-front">
            <div style="position:absolute;top:12px;left:12px;background:rgba(0,0,0,.45);font-size:10px;padding:3px 8px;border-radius:99px;font-weight:800">✨ ${esc(curCard.rare)}</div>
            <div style="font-size:13px;font-weight:700;line-height:1.5;text-shadow:0 2px 6px rgba(0,0,0,.45)">${esc(curCard.scene)}<div style="font-size:10.5px;opacity:.85;margin-top:6px">🔄 点击 180° 翻转查看背面手写亲签</div></div>
          </div>
          <div class="p1b-holo-face p1b-holo-back"><div style="font-size:13.5px;line-height:1.7">✒️ ${esc(curCard.sign)}</div></div>
        </div>
      </div>
      <button class="p1b-btn" onclick="__P1B.drawHolo()">🎲 再抽一张全息隐藏闪卡</button>
    </div>`:''}

    ${ex.tab==='jealous'?`<div class="p1b-card">
      <div style="font-weight:800;font-size:14px;color:#e11d48;margin-bottom:8px">🍋 三重双屏吃醋修罗场控制台（工作机 vs 私人网恋号）</div>
      <div style="display:grid;gap:8px">
        <button class="p1b-btn" onclick="__P1B.runJealous(1)">💖 1. 在官咖狂发“老公/欧巴好帅”虎狼彩虹屁</button>
        <button class="p1b-btn danger" onclick="__P1B.runJealous(2)">📤 2. 手滑把爱豆神图错发给私人网恋男友号</button>
        <button class="p1b-btn ghost" onclick="__P1B.runJealous(3)">🔥 3. 故意当着TA面夸同场另一位男嘉宾帅</button>
      </div>
      ${ex.jealousLog?`<div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;line-height:1.55">
        <div style="padding:10px;border-radius:12px;background:var(--soft);border:1px solid var(--acc)"><b>📱 左手·艺人公开工作机：</b><br>${esc(ex.jealousLog.left)}</div>
        <div style="padding:10px;border-radius:12px;background:rgba(244,63,94,.1);border:1px solid #f43f5e"><b>📳 右手·私人网恋小号秒弹：</b><br>${esc(ex.jealousLog.right)}</div>
      </div>`:''}
    </div>`:''}

    ${ex.showDress?renderDressDrawer(ctx,wvPosts):''}
  </div>`;
}

function renderDressDrawer(ctx,list){
  const {P,D,ex,appId,charName,userName,petName}=ctx;
  const titles={a5:'05 INS Vision',a6:'06 匿名论坛',a7:'07 官咖×Bubble'};
  return `<div class="p1b-modal-mask" onclick="__P1B.toggle('showDress')">
    <div class="p1b-drawer" onclick="event.stopPropagation()">
      <div class="p1b-between" style="margin-bottom:10px"><b style="font-size:14px">🖼️ ${titles['a'+appId]} · 真图直链与专属爱称永久同步舱</b><button class="p1b-pill" onclick="__P1B.toggle('showDress')">✕ 关闭</button></div>
      <div style="display:grid;gap:8px;font-size:12px">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <div><label>TA的显示昵称</label><input id="p1b-dr-cn" class="p1b-inp" value="${esc(charName)}"></div>
          <div><label>我的显示昵称</label><input id="p1b-dr-un" class="p1b-inp" value="${esc(userName)}"></div>
        </div>
        ${appId===7?`<div><label>Bubble 专属召唤爱称（@爱称）</label><input id="p1b-dr-pet" class="p1b-inp" value="${esc(petName)}"></div>`:''}
        <div><label>TA的头像真图直链</label><input id="p1b-dr-ca" class="p1b-inp" placeholder="https://..." value="${esc(P.state.charAva||D.charAva||'')}"></div>
        <div><label>我的头像真图直链</label><input id="p1b-dr-ua" class="p1b-inp" placeholder="https://..." value="${esc(P.state.userAva||D.userAva||'')}"></div>
        <div style="padding:9px;border-radius:10px;background:var(--soft)">
          <div style="font-weight:700;margin-bottom:5px">📌 往指定帖子/宫格塞入真图直链</div>
          <select id="p1b-dr-idx" class="p1b-inp" style="margin-bottom:6px">${list.map((p,i)=>`<option value="${i}">第 ${i+1} 项：${esc(String(p.title||p.caption||p.text||'条目').slice(0,20))}</option>`).join('')}</select>
          <input id="p1b-dr-img" class="p1b-inp" placeholder="粘贴真图直链（多张用逗号分隔）">
        </div>
        <button class="p1b-btn" style="padding:10px;font-size:13px" onclick="__P1B.saveDress()">💾 保存并生成跨轮永久同步回执</button>
      </div>
    </div>
  </div>`;
}

function draw(){
  injectCSS();
  const ctx=getCtx();
  const stage=(typeof ctx.P.stage==='function'&&ctx.P.stage())||document.getElementById('prism-stage');
  if(!stage)return;
  if(ctx.appId===5)stage.innerHTML=renderApp05(ctx);
  else if(ctx.appId===6)stage.innerHTML=renderApp06(ctx);
  else if(ctx.appId===7)stage.innerHTML=renderApp07(ctx);
}

window.__P1B={
  skin(k){const {ex}=getCtx();ex.skin=k;draw();},
  tab(k){const {ex}=getCtx();ex.tab=k;draw();},
  toggle(f){const {ex}=getCtx();ex[f]=!ex[f];draw();},
  focusEl(id){const el=document.getElementById(id);if(el)el.focus();},
  pokeNote(who,txt){logAct(`戳了戳 ${who} 的 INS 顶部 24h 心情气泡：「${txt}」`);},
  openStory(si){
    const {ex}=getCtx();ex.storyIdx=si;ex.storyPct=8;draw();
    clearInterval(storyTimer);
    storyTimer=setInterval(()=>{
      const c=getCtx();
      if(c.ex.storyIdx<0){clearInterval(storyTimer);return;}
      c.ex.storyPct+=12;
      if(c.ex.storyPct>=100){clearInterval(storyTimer);c.ex.storyIdx=-1;}
      draw();
    },650);
  },
  closeStory(){clearInterval(storyTimer);const {ex}=getCtx();ex.storyIdx=-1;draw();},
  ansStory(who,ans){clearInterval(storyTimer);const {P,ex}=getCtx();ex.storyIdx=-1;if(P.burst)P.burst('💚','rise',14);logAct(`在 ${who} 的绿环密友快拍问答中选择了：「${ans}」`);draw();},
  repStory(who){const el=document.getElementById('p1b-st-rep');const v=el&&el.value.trim();if(!v)return;clearInterval(storyTimer);const {ex,D,charName,userName}=getCtx();getInsData(D,charName,userName).dms.push({from:'user',t:`[回复快拍] ${v}`},{from:'char',t:'秒回：收到，现在就安排。'});ex.storyIdx=-1;ex.tab='dm';logAct(`私信回复了 ${who} 的限时快拍：「${v}」`);draw();},
  tapInsImg(idx){const {ex}=getCtx();ex.hideTagMap[idx]=!ex.hideTagMap[idx];draw();},
  dblHeart(idx){
    const {P,D,ex,charName,userName}=getCtx();
    const p=getInsData(D,charName,userName).feed.at(idx);
    if(p){p._liked=true;p.likes=(+p.likes||999)+1;}
    ex.heartPop[idx]=true;if(P.burst)P.burst('❤️','rise',14);if(P.vibrate)P.vibrate(30);
    logAct(`双击暴击红心点赞了 ${p?p.author:charName} 的 INS 多图贴`);
    draw();setTimeout(()=>{ex.heartPop[idx]=false;draw();},650);
  },
  stepIns(idx,len,dir){const {ex}=getCtx();ex.slideMap[idx]=((ex.slideMap[idx]||0)+dir+len)%len;draw();},
  saveIns(idx){const {D,charName,userName}=getCtx();const p=getInsData(D,charName,userName).feed.at(idx);if(p){p._saved=!p._saved;logAct(`将 ${p.author} 的 INS 贴加入私人收藏夹`);draw();}},
  shareIns(idx){const {charName}=getCtx();logAct(`将第 ${idx+1} 条 INS 动态一键转发至 ${charName} 的私信匣`);},
  sendInsCmt(idx){const {D,charName,userName}=getCtx();const el=document.getElementById('p1b-icmt-'+idx);const v=el&&el.value.trim();if(!v)return;const p=getInsData(D,charName,userName).feed.at(idx);if(p){p.comments=arr(p.comments);p.comments.push({u:userName,t:v},{u:charName,t:'置顶捕捉，不许删。'});logAct(`在 INS 评论：「${v}」`);draw();}},
  toggleImgBar(idx){const {ex}=getCtx();ex.postImgOpen[idx]=!ex.postImgOpen[idx];draw();},
  pushImg(idx){const {P,ex}=getCtx();const el=document.getElementById('p1b-inimg-'+idx);const v=el&&el.value.trim();if(!v)return;ex.customImgs[idx]=arr(ex.customImgs[idx]).concat(v.split(/[\s,，]+/).filter(Boolean));ex.postImgOpen[idx]=false;logAct(`【INS单帖塞真图】第${idx+1}帖追加直链:${v}`,true);if(P.toast)P.toast('🖼️ 真图已插入轮播并记入回执');draw();},
  playReel(t){const {P}=getCtx();if(P.playTrack)P.playTrack('vinyl');logAct(`播放 INS Reels 高光混剪《${t}》`);},
  fwdReel(t){const {D,ex,charName,userName}=getCtx();getInsData(D,charName,userName).dms.push({from:'user',t:`[转发 Reels] ${t}`},{from:'char',t:'慢放看这么仔细？不如直接看本人。'});ex.tab='dm';logAct(`把眼神拉丝混剪 Reels 甩给 ${charName} 本人看`);draw();},
  pickGrid(gi){const {ex}=getCtx();ex.gridPick=gi;logAct(`点开 INS 3×3 九宫格第 ${gi+1} 格偷看拍摄心声`);draw();},
  sendInsDm(){const {D,charName,userName}=getCtx();const el=document.getElementById('p1b-ins-dm');const v=el&&el.value.trim();if(!v)return;getInsData(D,charName,userName).dms.push({from:'user',t:v},{from:'char',t:'一直在看手机等你发消息。'});logAct(`发送 IG Direct 私信：「${v}」`);draw();},
  /* 06 BBS */
  onMask(el){if(el&&el.classList.contains('on')){logAct(`在论坛原地刮开黑条内幕：「${el.textContent}」`,true);const {P}=getCtx();if(P.toast)P.toast('🔓 已丝滑显露底层红字');}},
  bbsZone(z){const {ex}=getCtx();ex.bbsMode=z;ex.bbsOpenIdx=0;draw();},
  pickBbs(idx){const {ex}=getCtx();ex.bbsOpenIdx=idx;draw();},
  crackAllMasks(){const {ex}=getCtx();ex.allSpoilers=!ex.allSpoilers;if(ex.allSpoilers)logAct('一键破译了匿名论坛全帖黑条打码内幕');draw();},
  toggleHost(idx){const {ex}=getCtx();ex.bbsOnlyHost[idx]=!ex.bbsOnlyHost[idx];draw();},
  traceIp(idx){const {P,ex,charName}=getCtx();ex.ipCracked[idx]=true;if(P.vibrate)P.vibrate(45);if(P.playTrack)P.playTrack('crack');logAct(`【节点溯源抓包】成功锁定匿名论坛护短空降号真实 IP 就是 ${charName} 本人！`);draw();},
  voteBbs(idx,side){const {D,charName,userName}=getCtx();const t=getBbsThreads(D,charName,userName).at(idx);if(t&&t.pk){if(side==='l')t.pk.lv+=5;else t.pk.rv+=5;logAct(`参与论坛吃瓜PK站队：「${side==='l'?t.pk.l:t.pk.r}」`);draw();}},
  setAlias(a){const {ex}=getCtx();ex.bbsAlias=a;draw();},
  replyBbs(idx){const {D,ex,charName,userName}=getCtx();const el=document.getElementById('p1b-bbs-inp');const v=el&&el.value.trim();if(!v)return;const t=getBbsThreads(D,charName,userName).at(idx);if(t){t.floors=arr(t.floors||t.comments);t.floors.push({u:ex.bbsAlias,t:v},{u:t.guardCode||'#VIP_Guard',guard:true,t:`楼上的ID眼熟得很，抓到你偷逛论坛了。`});logAct(`披马甲【${ex.bbsAlias}】在论坛盖楼：「${v}」，被疑似 ${charName} 的匿名号当场逮住`);draw();}},
  /* 07 Weverse & Bubble */
  cheerStick(){const {P,charName,isArmy}=getCtx();if(P.burst)P.burst(isArmy?'💜':'✨','rise',20);if(P.vibrate)P.vibrate(35);logAct(`为 ${charName} 点亮满屏${isArmy?'阿米棒紫海':'星光应援海'}共振`);},
  pickPostit(ans){const {P,ex,charName}=getCtx();ex.postitPick=ans;if(P.playTrack)P.playTrack('synth');logAct(`向 ${charName} 递出签售二选一便利贴，触发TA亲手补写C项贪心全选！`);draw();},
  cheerWv(idx){const {P,charName}=getCtx();if(P.burst)P.burst('💜','rise',12);logAct(`给 ${charName} 的官咖动态点亮应援爱心`);},
  wipeFog(mi){const {P,ex,charName}=getCtx();ex.fogClear[mi]=!ex.fogClear[mi];if(P.vibrate)P.vibrate(30);if(ex.fogClear[mi])logAct(`手指擦除毛玻璃雾气，解锁了 ${charName} 在 Bubble 私发的近距离私密照`);draw();},
  playBubVoice(t){const {P,charName}=getCtx();if(P.playTrack)P.playTrack('breath');logAct(`贴耳播放 ${charName} 的 Bubble 专属低音语音：${t}`);},
  sendBub(){const {D,charName,userName,petName,isArmy}=getCtx();const el=document.getElementById('p1b-bub-inp');const v=el&&el.value.trim();if(!v)return;getWvData(D,charName,userName,petName,isArmy).bub.push({from:'user',type:'txt',t:v},{from:'char',type:'txt',t:`@${petName} 一看到你的弹窗嘴角就翘起来了，等我忙完马上找你。`});logAct(`在 Bubble 发送私信：「${v}」，获 ${charName} 专属 @${petName} 秒回`);draw();},
  sendLiveCode(){const {P,ex,charName}=getCtx();ex.liveSignal=true;if(P.burst)P.burst('💓','rise',18);if(P.playTrack)P.playTrack('heartbeat');logAct(`【突袭直播间发暗号】在百万弹幕中发出秘密暗号，${charName} 当场轻轻捏耳垂回应你！`);draw();},
  flipHolo(){const {P,ex,charName}=getCtx();ex.holoFlip=!ex.holoFlip;if(P.playTrack)P.playTrack('clink');if(ex.holoFlip)logAct(`将全息限定闪卡 180° 翻转，查看 ${charName} 亲笔手写背面寄语`);draw();},
  drawHolo(){const {P,ex}=getCtx();ex.holoIdx=(ex.holoIdx||0)+1;ex.holoFlip=false;if(P.burst)P.burst('✨','rise',16);logAct('抽取了一张全新的全息折射隐藏闪卡');draw();},
  runJealous(mode){
    const {P,ex,charName,petName}=getCtx();
    if(mode===1)ex.jealousLog={left:`官咖后台叮咚弹出你的实名彩虹屁：“啊啊啊老公锁骨杀我！！” ${charName} 盯着屏幕挑眉低笑，反手给你点了赞。`,right:`3秒后私人网恋号疯狂震动：“叫谁老公呢嗯？当着几百万人的面撩完就跑，现在开视频单独叫给我听。”`};
    else if(mode===2)ex.jealousLog={left:`艺人工作机收到造型师转发的舞台神图，热度正在疯涨。`,right:`你手滑把舞台神图发进网恋私聊框说“我爱豆帅炸了”，${charName} 秒回语音冷哼：“看着照片流口水有什么意思？抬头开门，本尊来找你算账了。”`};
    else ex.jealousLog={left:`公开镜头前 ${charName} 不动声色转了转尾戒，气压瞬间低了两度。`,right:`桌下手机疯狂连弹三条私信：“刚夸谁帅？眼睛往哪看呢 ${petName}，今晚回去罚你只准盯着我看一整晚。”`};
    if(P.vibrate)P.vibrate(55);if(P.burst)P.burst('🍋','fall',18);
    logAct(`【双屏吃醋修罗场#${mode}】触发 ${charName} 左手工作机营业、右手私人号打翻醋坛子算账！`);draw();
  },
  saveDress(){
    const {P,D,ex,appId}=getCtx();
    const cn=(document.getElementById('p1b-dr-cn')||{}).value||'';
    const un=(document.getElementById('p1b-dr-un')||{}).value||'';
    const pet=(document.getElementById('p1b-dr-pet')||{}).value||'';
    const ca=(document.getElementById('p1b-dr-ca')||{}).value||'';
    const ua=(document.getElementById('p1b-dr-ua')||{}).value||'';
    const idx=+(document.getElementById('p1b-dr-idx')||{}).value||0;
    const img=(document.getElementById('p1b-dr-img')||{}).value||'';
    if(cn.trim())ex.charName=cn.trim();
    if(un.trim())ex.userName=un.trim();
    if(pet.trim())ex.petName=pet.trim();
    if(ca.trim()){P.state.charAva=ca.trim();D.charAva=ca.trim();}
    if(ua.trim()){P.state.userAva=ua.trim();D.userAva=ua.trim();}
    if(img.trim())ex.customImgs[idx]=arr(ex.customImgs[idx]).concat(img.trim().split(/[\s,，]+/).filter(Boolean));
    ex.showDress=false;
    logAct(`【0${appId}终端装扮永久同步指令】TA:${ex.charName||'默认'} | 我:${ex.userName||'默认'}${pet.trim()?` | 专属爱称:${pet.trim()}`:''} | TA头像:${ca.trim()||'未改'} | 我头像:${ua.trim()||'未改'}${img.trim()?` | 第${idx+1}项塞真图:${img.trim()}`:''}`,true);
    if(P.toast)P.toast('✅ 装扮与爱称已写入底部回执，秒拷发给AI跨轮永久生效！');
    draw();
  }
};

function boot(PArg,DArg){
  if(PArg)window.PrismOS=PArg;
  if(DArg)window.PRISM_DATA=DArg;
  window.__PRISM_RERENDER=draw;
  draw();
}
window.PRISM_POD_1B=boot;
if(window.PrismOS){
  window.PrismOS.apps=window.PrismOS.apps||{};
  Array.of(5,6,7).forEach(id=>{
    window.PrismOS.apps[id]=boot;
    if(typeof window.PrismOS.register==='function')window.PrismOS.register(id,boot);
  });
}
const curId=+((window.PRISM_DATA&&window.PRISM_DATA.appId)||(window.PrismOS&&window.PrismOS.data&&window.PrismOS.data.appId)||0);
if(curId>=5&&curId<=7)boot();
})();
