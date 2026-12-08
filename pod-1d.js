(function(){
const P=window.PrismOS,D=window.PRISM_DATA||{};
if(!P||+D.appId!==7)return;

D.charName=D.charName||"他 (私人伴侣号)";D.idolName=D.idolName||"他 (公开营业号)";
D.userName=D.userName||"头号站姐";D.petName=D.petName||"我家小朋友";
D.days=D.days||365;D.beans=D.beans||300;
D.moments=D.moments||[];D.wvPosts=D.wvPosts||[];D.bubbles=D.bubbles||[];
D.liveDanmaku=D.liveDanmaku||[{u:"前排粉丝",t:"刚下班就开突袭直播！！状态太绝了！！"}];
D.cardsPool=D.cardsPool&&D.cardsPool.length?D.cardsPool:[
  {lv:"UR · 典藏闪卡",em:"🖤",tit:"《后台领带微松对镜拍》",back:"✒️ 背面亲签：只拍给你一个人看的私藏角度，藏好不准外借。"},
  {lv:"SSR · 限定炫光",em:"❄️",tit:"《夜色车窗回眸温柔笑》",back:"✒️ 背面亲签：镜头外站着全世界我最想见的小朋友。"},
  {lv:"SSR · 隐藏款",em:"😴",tit:"《沙发裹毯微醺睡颜》",back:"✒️ 背面亲签：偷拍我的账还没算，下次换我拍回来。"},
  {lv:"SR · 甜宠款",em:"🍓",tit:"《冷脸托腮捏草莓奶糖》",back:"✒️ 背面亲签：糖很甜，但不如送糖的人甜。"}
];
D.myCards=D.myCards||[];
D.jealousLogs=D.jealousLogs||[
  {side:"left",app:"🌟 公开营业机 · 实时后台提示",txt:"监测到你的追星账号正在前排高强度冲浪互动中…"},
  {side:"right",app:"🖤 他的私人伴侣号 · 醋意雷达",txt:"实时盯梢状态：正眯着眼睛看你在评论区的一举一动。"}
];

const st=document.createElement("style");
st.textContent=`.w7{max-width:480px;margin:0 auto;min-height:100%;background:var(--bg);color:var(--tx);padding-bottom:26px;transition:.25s}
.w7-t0{--bg:#F3FAF8;--cd:#FFFFFF;--sub:#E6F6F2;--tx:#162420;--mt:#68827B;--ac:#00C795;--ac2:#8B5CF6;--bd:rgba(0,199,149,.14);--hd:rgba(255,255,255,.92)}
.w7-t1{--bg:#FFF5F8;--cd:#FFFFFF;--sub:#FFEBF1;--tx:#2B161E;--mt:#966B7B;--ac:#FF5C8D;--ac2:#FF8FAB;--bd:rgba(255,92,141,.15);--hd:rgba(255,255,255,.92)}
.w7-t2{--bg:#0D1017;--cd:#171B26;--sub:#222838;--tx:#EEF2FA;--mt:#8892A8;--ac:#00E5B0;--ac2:#B77BFF;--bd:rgba(255,255,255,.09);--hd:rgba(23,27,38,.92)}
.w7-hd{position:sticky;top:0;z-index:35;background:var(--hd);backdrop-filter:blur(12px);padding:10px 12px 0;border-bottom:1px solid var(--bd)}
.w7-top{display:flex;justify-content:space-between;align-items:center;gap:6px}
.w7-pill{padding:4px 9px;border-radius:14px;font-size:10px;font-weight:800;background:var(--sub);color:var(--tx);cursor:pointer;border:.5px solid var(--bd)}
.w7-nav{display:grid;grid-template-columns:repeat(5,1fr);margin-top:9px;text-align:center;font-size:11px;font-weight:800;color:var(--mt)}
.w7-nav div{padding:8px 2px;cursor:pointer;border-bottom:2.5px solid transparent;white-space:nowrap}
.w7-nav div.on{color:var(--ac);border-bottom-color:var(--ac);font-weight:900}
.w7-moms{display:flex;gap:10px;overflow-x:auto;padding:11px 12px;background:var(--cd);border-bottom:.5px solid var(--bd)}
.w7-mom{min-width:138px;padding:9px 10px;border-radius:14px;background:linear-gradient(135deg,var(--sub),var(--cd));border:1px solid var(--bd);cursor:pointer;flex-shrink:0}
.w7-card{margin:10px 12px;padding:14px;border-radius:18px;background:var(--cd);border:1px solid var(--bd);box-shadow:0 4px 16px rgba(0,0,0,.035)}
.w7-card.art{border:1.5px solid var(--ac);background:linear-gradient(180deg,rgba(0,199,149,.05),var(--cd))}
.w7-ava{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--ac),var(--ac2));color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;overflow:hidden;flex-shrink:0}
.w7-ava img{width:100%;height:100%;object-fit:cover}
.w7-bdg{font-size:8.5px;font-weight:900;padding:2px 6px;border-radius:8px;background:var(--ac);color:#FFF;margin-left:5px}
.w7-note{margin-top:9px;padding:11px;border-radius:12px;background:#FFF9DB;color:#3B2F14;border:1px dashed #F59F00;font-size:12px}
.w7-btn{padding:6px 12px;border-radius:14px;border:none;background:linear-gradient(135deg,var(--ac),#00A884);color:#FFF;font-size:11px;font-weight:800;cursor:pointer;box-shadow:0 2px 8px rgba(0,199,149,.22)}
.w7-btn.bub{background:linear-gradient(135deg,var(--ac2),#EC4899)}
.w7-inp{flex:1;padding:7px 12px;border-radius:16px;border:1px solid var(--bd);background:var(--sub);color:var(--tx);font-size:12px;outline:none}
.w7-blur{padding:18px 12px;border-radius:12px;background:linear-gradient(135deg,#2D1F3D,#1A1626);color:#F3D078;text-align:center;cursor:pointer;position:relative;overflow:hidden}
.w7-blur.mask span{filter:blur(7px);display:block;transition:.3s}
.w7-pcard{aspect-ratio:3/4;border-radius:16px;padding:14px;background:linear-gradient(145deg,#1E1B2E,#3B2654,#1B2838);color:#FFF;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;position:relative;overflow:hidden;border:1.5px solid rgba(243,208,120,.55);box-shadow:0 8px 20px rgba(0,0,0,.18)}
.w7-pcard::after{content:"";position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.26) 50%,transparent 60%);animation:w7Holo 3.2s infinite}
@keyframes w7Holo{0%{transform:translateX(-45%)}100%{transform:translateX(45%)}}`;
document.head.appendChild(st);

let th=0,tab=0,studioOpen=false,unblurred=false,playV=false,pickedOpt=null,liveHearts=14200,signalMsg="";
const thNames=["🌿薄荷白","🌸蜜桃粉","🌌星光夜"];
const fmtPet=s=>String(s||"").replace(/\{\{pet\}\}/g,D.petName);

function draw(){
  P.stage().innerHTML=`<div class="w7 w7-t${th}">
    <div class="w7-hd">
      <div class="w7-top">
        <div style="font-size:15.5px;font-weight:900;letter-spacing:-.3px"><span style="color:var(--ac)">Weverse</span> × <span style="color:var(--ac2)">bubble</span> <span style="font-size:10px;padding:1.5px 6px;border-radius:8px;background:var(--sub);color:var(--ac2)">♥ ${D.days}D</span></div>
        <div style="display:flex;gap:5px;align-items:center">
          <span class="w7-pill" onclick="W7.cycTh()">${thNames.at(th)}</span>
          <span class="w7-pill" onclick="W7.togStudio()">🖼️装扮</span>
        </div>
      </div>
      ${studioOpen?`<div style="margin:8px 0;padding:11px;border-radius:14px;background:var(--sub);border:1px solid var(--ac)">
        <div style="font-size:11.5px;font-weight:900;color:var(--ac);margin-bottom:6px">🖼️ 官咖/Bubble 爱称与营业真图抽屉（连通回执永久生效）</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px"><input class="w7-inp" style="background:var(--cd)" id="w7-in" value="${D.idolName}" placeholder="艺人营业号名称"><input class="w7-inp" style="background:var(--cd)" id="w7-pt" value="${D.petName}" placeholder="Bubble专属爱称(如:宝宝)"></div>
        <input class="w7-inp" style="background:var(--cd);width:100%;margin-bottom:5px" id="w7-ca" value="${P.state.charAva||''}" placeholder="艺人头像图片直链 URL...">
        <input class="w7-inp" style="background:var(--cd);width:100%;margin-bottom:6px" id="w7-pool" placeholder="📸 粘贴营业神图直链(逗号隔开)贴入官咖动态...">
        <button class="w7-btn" style="width:100%" onclick="W7.saveStudio()">💾 保存爱称与真图并写入AI回执</button>
      </div>`:""}
      <div class="w7-nav">
        <div class="${tab===0?'on':''}" onclick="W7.setT(0)">🌟官咖(${D.wvPosts.length})</div>
        <div class="${tab===1?'on':''}" onclick="W7.setT(1)">🫧Bubble</div>
        <div class="${tab===2?'on':''}" onclick="W7.setT(2)">🎥直播间</div>
        <div class="${tab===3?'on':''}" onclick="W7.setT(3)">🃏抽闪卡</div>
        <div class="${tab===4?'on':''}" onclick="W7.setT(4)">🍋修罗场</div>
      </div>
    </div>
    ${tab===0?`<div>
      ${D.moments.length?`<div class="w7-moms">${D.moments.map((m,mi)=>`<div class="w7-mom" onclick="W7.tapMom(${mi})"><div style="font-size:10px;font-weight:900;color:var(--ac)">⭕ 24h Moment · ${m.tag||"日常"}</div><div style="font-size:11px;margin-top:4px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${m.txt}</div></div>`).join("")}</div>`:""}
      ${D.wvPosts.map(p=>`<div class="w7-card ${p.isArtist?'art':''}">
        <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:9px;align-items:center"><div class="w7-ava">${p.isArtist?P.avaHtml("char","★"):(p.author||"粉").slice(0,1)}</div><div><div style="font-size:13px;font-weight:900">${p.isArtist?D.idolName:(p.author||"粉丝")}<span class="w7-bdg" style="background:${p.isArtist?'var(--ac)':'var(--ac2)'}">${p.badge||(p.isArtist?'ARTIST':'FAN')}</span></div><div style="font-size:10px;color:var(--mt)">${p.time||"刚刚"}</div></div></div><span style="font-size:11.5px;font-weight:800;color:var(--ac);cursor:pointer" onclick="W7.cheer(${p.id})">💚 ${(p.likes||0).toLocaleString()}</span></div>
        <div style="font-size:13px;line-height:1.62;margin-top:9px">${p.text||""}</div>
        ${(p.imgs&&p.imgs.length)?`<div style="margin-top:8px;display:grid;grid-template-columns:repeat(${Math.min(3,p.imgs.length)},1fr);gap:5px">${p.imgs.map(u=>`<img src="${u}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px">`).join("")}</div>`:""}
        ${p.postit?`<div class="w7-note"><div style="font-weight:900;margin-bottom:6px">📝 签售便利贴原件 · ${p.postit.q}</div>${(p.postit.opts||[]).map((op,oi)=>`<div onclick="W7.tickOpt(${oi})" style="padding:4px 0;cursor:pointer;opacity:.75">${pickedOpt===oi?'☑️':'⬜'} ${op}</div>`).join("")}<div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(0,0,0,.15);color:#C92A2A;font-weight:900">${p.postit.handwrite||""}</div></div>`:""}
        ${p.subNote?`<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:var(--sub);font-size:11.5px;line-height:1.45;color:var(--tx)">${p.subNote}</div>`:""}
        <div style="margin-top:10px;padding-top:8px;border-top:.5px solid var(--bd);font-size:11.5px">
          ${(p.cmts||[]).map(c=>`<div style="margin-bottom:4.5px;padding:${c.isRep?'6px 9px':'0'};background:${c.isRep?'var(--sub)':'transparent'};border-radius:8px"><b style="color:${c.isRep?'var(--ac)':'inherit'}">${c.isRep?D.idolName:c.u}：</b>${c.t}</div>`).join("")}
          <div style="display:flex;gap:6px;margin-top:7px"><input class="w7-inp" id="wc7-${p.id}" placeholder="发评论求翻牌..." onkeydown="if(event.key==='Enter')W7.cmt(${p.id})"><button class="w7-btn" onclick="W7.cmt(${p.id})">发送</button></div>
        </div>
      </div>`).join("")}
    </div>`:tab===1?`<div style="padding:10px 12px">
      <div style="padding:9px 12px;border-radius:14px;background:linear-gradient(135deg,rgba(139,92,246,.14),rgba(236,72,153,.12));display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span style="font-size:11.5px;font-weight:900;color:var(--ac2)">🫧 专属爱称召唤：@${D.petName} · ♥ ${D.days}D</span><span class="w7-pill" onclick="W7.togStudio()">✎改爱称</span></div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px">
        ${D.bubbles.map(b=>b.from==="me"?`<div style="align-self:flex-end;max-width:78%;background:linear-gradient(135deg,var(--ac2),#EC4899);color:#FFF;padding:8px 12px;border-radius:16px 3px 16px 16px;font-size:12.5px;box-shadow:0 3px 10px rgba(139,92,246,.2)">${b.txt}<div style="font-size:9.5px;opacity:.8;margin-top:2px;text-align:right">已读 · ${b.time||"刚刚"}</div></div>`:`<div style="display:flex;gap:8px;align-items:flex-start"><div class="w7-ava" style="width:34px;height:34px">${P.avaHtml("char","🫧")}</div><div style="max-width:80%;background:var(--cd);border:1px solid var(--bd);padding:9px 12px;border-radius:3px 16px 16px 16px;font-size:12.5px;box-shadow:0 2px 8px rgba(0,0,0,.03)">
          ${(b.secretImg||b.img)?`<div class="w7-blur ${unblurred?'':'mask'}" onclick="W7.unblur()"><span>${b.secretImg||b.img}</span>${unblurred?'':`<div style="margin-top:6px;font-size:10.5px;color:#FFF;font-weight:800">${b.hint||"🔒 付费私密原片 · 点击擦除雾气"}</div>`}</div>`:""}
          ${b.voice?`<div onclick="W7.playB()" style="padding:7px 10px;border-radius:10px;background:var(--sub);color:var(--ac2);font-weight:900;cursor:pointer;margin-bottom:4px">${playV?'❚❚ 贴耳播放中':'▶'} ${b.voice}</div><div style="font-size:11.5px;color:var(--mt);line-height:1.45">${fmtPet(b.stt)}</div>`:""}
          ${b.txt?`<div style="line-height:1.5">${fmtPet(b.txt)}</div>`:""}
          <div style="font-size:9.5px;color:var(--mt);margin-top:3px">${b.time||""}</div>
        </div></div>`).join("")}
      </div>
      <div style="display:flex;gap:6px"><input class="w7-inp" id="b7-inp" placeholder="回复他的 Bubble（自动记入回执）..." onkeydown="if(event.key==='Enter')W7.sendBub()"><button class="w7-btn bub" onclick="W7.sendBub()">发送🫧</button></div>
    </div>`:tab===2?`<div style="padding:10px 12px"><div style="border-radius:20px;overflow:hidden;background:linear-gradient(165deg,#19162B,#2B1E3D,#121826);color:#FFF;padding:14px;box-shadow:0 8px 24px rgba(0,0,0,.22)">
      <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:8px;align-items:center"><span style="background:#FF2D55;padding:2px 8px;border-radius:6px;font-size:10px;font-weight:900">● LIVE</span><b style="font-size:13px">${D.idolName} · 深夜下班突袭直播</b></div><span style="font-size:10.5px;opacity:.8">❤️ ${liveHearts.toLocaleString()}</span></div>
      <div style="min-height:170px;margin:12px 0;padding:16px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center"><div style="font-size:32px;margin-bottom:8px">🎥</div><div style="font-size:12.5px;line-height:1.6">${signalMsg||(D.liveDesc||"镜头里的他穿着宽松深色毛衣靠在沙发上读弹幕，目光扫过你的ID时停顿了两秒，修长手指状似无意地摩挲了一下腕间的细绳。")}</div></div>
      <div style="max-height:105px;overflow-y:auto;font-size:11.5px;display:flex;flex-direction:column;gap:5px;margin-bottom:10px;padding:6px 8px;background:rgba(0,0,0,.28);border-radius:10px">${D.liveDanmaku.map(d=>`<div><b style="color:#7CE3FF">${d.u}：</b>${d.t}</div>`).join("")}</div>
      <div style="display:flex;gap:6px;margin-bottom:8px"><button class="w7-btn" style="flex:1" onclick="W7.liveSignal()">👀 发暗号让他摸耳垂回应我</button><button class="w7-btn bub" onclick="W7.liveHeart()">💖 狂戳爱心</button></div>
      <div style="display:flex;gap:6px"><input class="w7-inp" style="background:rgba(255,255,255,.12);color:#FFF;border-color:rgba(255,255,255,.2)" id="l7-inp" placeholder="发送直播弹幕..." onkeydown="if(event.key==='Enter')W7.sendLive()"><button class="w7-btn" onclick="W7.sendLive()">发弹幕</button></div>
    </div></div>`:tab===3?`<div style="padding:10px 12px">
      <div class="w7-card" style="text-align:center"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:13.5px">🃏 未公开自拍全息闪卡机 (POB)</b><span class="w7-pill">🫘 应援豆：${D.beans}</span></div><div style="font-size:11.5px;color:var(--mt);margin-bottom:12px">点击抽取限定全息折射小卡，抽中后点击卡面可 180° 翻转查看他亲手写的背面私密寄语！</div><button class="w7-btn bub" style="width:100%;padding:10px;font-size:12.5px" onclick="W7.drawCard()">✨ 消耗 50 应援豆 · 立即抽取限定闪卡</button></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 12px">${D.myCards.map((c,ci)=>`<div class="w7-pcard" onclick="W7.flipCard(${ci})"><div style="font-size:9.5px;font-weight:900;color:#F3D078">${c.lv}</div>${c.flipped?`<div style="font-size:12px;line-height:1.55;color:#FFE599;margin:auto 0">${c.back}</div>`:`<div style="text-align:center;margin:auto 0"><div style="font-size:36px;margin-bottom:6px">${c.em}</div><div style="font-size:12px;font-weight:800">${c.tit}</div></div>`}<div style="font-size:9.5px;opacity:.75;text-align:right">↻ 点卡面翻转</div></div>`).join("")}</div>
    </div>`:`<div style="padding:10px 12px"><div class="w7-card" style="border-color:#F43F5E">
      <div style="font-size:14px;font-weight:900;color:#F43F5E;margin-bottom:6px">🍋 双屏掉马吃醋修罗场控制台</div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">${D.jealousLogs.map(j=>`<div style="padding:9px 11px;border-radius:11px;background:${j.side==='left'?'var(--sub)':'rgba(244,63,94,.1)'};border-left:3.5px solid ${j.side==='left'?'var(--ac)':'#F43F5E'};font-size:12px"><b>${j.app}</b><div style="margin-top:3px;line-height:1.45">${j.txt}</div></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:1fr;gap:7px">
        <button class="w7-btn bub" style="padding:9px" onclick="W7.boom(1)">💖 在官咖狂刷“老公腰好细想亲晕”（触发他自己吃自己醋）</button>
        <button class="w7-btn" style="padding:9px;background:#F43F5E" onclick="W7.boom(2)">📤 手滑把墙头男爱豆腹肌照错发给私人号（撤回失败！）</button>
        <button class="w7-btn" style="padding:9px;background:#D97706" onclick="W7.boom(3)">👀 切错追星小号不小心晒出家里的同款情侣杯（掉马预警！）</button>
      </div>
    </div></div>`}
  </div>`;
}
window.W7={
  cycTh(){th=(th+1)%3;draw()},setT(t){tab=t;draw()},togStudio(){studioOpen=!studioOpen;draw()},
  saveStudio(){
    const iname=P.$("w7-in").value.trim()||D.idolName,pt=P.$("w7-pt").value.trim()||D.petName,ca=P.$("w7-ca").value.trim();
    const pool=P.$("w7-pool").value.split(/[,，\s]+/).filter(Boolean);
    D.idolName=iname;D.petName=pt;if(ca)P.state.charAva=ca;pool.forEach((u,idx)=>{if(idx<D.wvPosts.length)D.wvPosts.at(idx).imgs=[u]});
    P.log(`【Weverse&Bubble装扮永久同步指令】请AI后续保留：idolName="${iname}"，Bubble专属爱称petName="${pt}"`+(ca?`，charAva="${ca}"`:"")+(pool.length?`，营业真图池=[${pool.join(",")}]`:""),true);
    studioOpen=false;draw();P.toast("✅ 专属爱称与真图已生效并写入回执！");
  },
  tapMom(mi){const m=D.moments.at(mi);if(m){P.vibrate(25);P.log(`点开他的24h官咖Moment《${m.tag}》发现暗糖细节`);P.toast("✨ "+m.txt.slice(0,22)+"...")}},
  tickOpt(oi){pickedOpt=oi;P.log(`查看签售便利贴并对比了他亲手补写的霸道C选项`);draw()},
  cheer(pid){const p=D.wvPosts.find(x=>x.id===pid);if(p)p.likes=(p.likes||0)+1;P.burst("💚","rise",10);P.log(`在官咖点亮应援心`);draw()},
  cmt(pid){const v=P.$("wc7-"+pid).value.trim();if(!v)return;const p=D.wvPosts.find(x=>x.id===pid);if(p){p.cmts=p.cmts||[];p.cmts.push({u:D.userName,t:v},{u:D.idolName,isRep:true,t:`回复 @${D.userName}：逮到你了，乖乖去把热水喝了再玩手机`})}P.burst("✨","rise",12);P.log(`在官咖留言：“${v}”，被他秒翻牌叮嘱`);draw()},
  unblur(){if(!unblurred){unblurred=true;P.vibrate(35);P.burst("🔥","rise",14);P.log("点开解锁了他在Bubble单独发来的未公开私密照");draw()}},
  playB(){playV=!playV;if(playV){P.playTrack("breath");P.log("贴耳播放了他的Bubble低沉语音条")}else P.stopAudio();draw()},
  sendBub(){const v=P.$("b7-inp").value.trim();if(!v)return;D.bubbles.push({from:"me",txt:v,time:"刚刚"});P.log(`【Bubble私信】我向他发送：“${v}”`);draw()},
  liveHeart(){liveHearts+=52;P.burst("💖","rise",16);draw()},
  liveSignal(){
    signalMsg="⚡ [暗号命中！] 他看到你刷过屏幕的暗号，唇角微不可察地弯了一下，抬手轻轻捏了捏左耳垂，对着麦克风低声说：『嗯，看到了，乖乖等我回来。』全场弹幕瞬间炸锅！";
    D.liveDanmaku.push({u:"全场显微镜炸锅",t:"卧槽他刚才捏耳垂说看到了！！绝对是在跟家里那位隔空对暗号！！"});
    P.vibrate([35,45]);P.burst("💜","rise",18);P.log("在直播间发出秘密暗号，他在百万人镜头前捏耳垂低声回应了我！");draw();
  },
  sendLive(){const v=P.$("l7-inp").value.trim();if(!v)return;D.liveDanmaku.push({u:D.userName+"(VIP)",t:v});P.log(`在他的突袭直播间发弹幕：“${v}”`);draw()},
  drawCard(){
    if(D.beans<50)D.beans=200;D.beans-=50;
    const pick=Object.assign({flipped:false},D.cardsPool.at(D.myCards.length%D.cardsPool.length));
    D.myCards.unshift(pick);P.vibrate([40,50]);P.burst("✨","rise",18);P.log(`在官咖抽卡机抽中了【${pick.lv}】${pick.tit}`);draw();
  },
  flipCard(ci){const c=D.myCards.at(ci);if(c){c.flipped=!c.flipped;if(c.flipped)P.log(`翻转闪卡看到他的亲笔背面寄语：“${c.back}”`)}draw()},
  boom(tp){
    P.vibrate([55,40,80]);
    if(tp===1){D.jealousLogs.unshift({side:"right",app:`🖤 ${D.charName} (私人号秒弹语音警告)`,txt:`“在外面一口一个老公叫得挺欢？待会儿进门要是不对着我本人喊满十遍，今晚别睡了。”`});P.burst("💖","rise",18);P.log("在官咖狂发虎狼彩虹屁喊老公，触发他私人号吃醋警告逼我当面喊十遍")}
    else if(tp===2){D.jealousLogs.unshift({side:"right",app:`🚨 ${D.charName} (撤回失败 · 醋坛炸裂)`,txt:`“八块腹肌高清大图我都替你存好了。别人的身材那么好看？把门打开，让你亲自上手验验谁更好。”`});P.burst("🍋","fall",20);P.log("手滑把别的男爱豆腹肌照错发给他且撤回失败，他打翻醋坛直接上门算账！")}
    else{D.jealousLogs.unshift({side:"left",app:`🔥 饭圈热帖警报`,txt:`完了！你晒小卡时背景不小心拍到了同款居家拖鞋和情侣杯，评论区全在问你是不是嫂子本尊！`},{side:"right",app:`🖤 ${D.charName}`,txt:`“小马虎，马甲掉了就掉了，要不我直接转推认领算了？”`});P.burst("😱","rise",18);P.log("切错追星小号晒图意外拍到同居情侣杯险些全网掉马，他却想趁机直接官宣！")}
    draw();
  }
};
window.__PRISM_RERENDER=draw;draw();
})();
