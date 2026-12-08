(function(){
const P=window.PrismOS,D=window.PRISM_DATA||{};
if(!P)return;
const id=+D.appId;

if(id===1){
  D.charName=D.charName||"他";D.userName=D.userName||"我";
  D.statusBubble=D.statusBubble||"🌙 专属在线";D.coverSign=D.coverSign||"目光所及皆是偏爱 ✦";
  D.footprints=D.footprints||[];D.posts=D.posts||[];D.photoPool=D.photoPool||[];
  const st=document.createElement("style");
  st.textContent=`.m1{max-width:480px;margin:0 auto;min-height:100%;background:var(--bg);color:var(--tx);padding-bottom:24px;transition:.22s}
  .m1-t0{--bg:#FFFFFF;--sub:#F7F7F7;--tx:#191919;--mt:#888888;--lnk:#576B95;--ac:#07C160;--bd:rgba(0,0,0,.06);--ban:linear-gradient(140deg,#252A3D,#433657,#1C2B3A)}
  .m1-t1{--bg:#111116;--sub:#1B1A24;--tx:#F2F0F7;--mt:#8A849E;--lnk:#9BB4E8;--ac:#B993FF;--bd:rgba(255,255,255,.07);--ban:linear-gradient(140deg,#1D1430,#0E1C2E,#2C1428)}
  .m1-t2{--bg:#FFF9FB;--sub:#FDF0F4;--tx:#2B1B22;--mt:#9E7B88;--lnk:#B84A6E;--ac:#FF6B8B;--bd:rgba(184,74,110,.09);--ban:linear-gradient(140deg,#6E354B,#9E5872,#4A2538)}
  .m1-t3{--bg:#141210;--sub:#201D19;--tx:#F5EFE6;--mt:#9E9282;--lnk:#E5C17B;--ac:#E5C17B;--bd:rgba(229,193,123,.1);--ban:linear-gradient(140deg,#2B2318,#14110D,#3B2E1E)}
  .m1-hero{position:relative;height:218px;background:var(--ban);background-size:cover;background-position:center;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;margin-bottom:28px}
  .m1-hero::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 45%,rgba(0,0,0,.45));pointer-events:none}
  .m1-hbar{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap}
  .m1-gl{padding:5px 9px;border-radius:14px;font-size:10px;font-weight:800;background:rgba(0,0,0,.42);color:#FFF;backdrop-filter:blur(8px);cursor:pointer;border:.5px solid rgba(255,255,255,.22)}
  .m1-prof{position:absolute;right:14px;bottom:-22px;z-index:3;display:flex;align-items:flex-end;gap:10px}
  .m1-pava{display:flex;align-items:center;cursor:pointer}
  .m1-sq{width:60px;height:60px;border-radius:12px;border:2.5px solid var(--bg);background:#373B4D;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,.2)}
  .m1-sq.c{width:46px;height:46px;margin-right:-12px;z-index:2;border-radius:11px;background:#4A3F6B}
  .m1-sign{padding:0 16px 10px;display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--mt);border-bottom:.5px solid var(--bd)}
  .m1-drw{margin:10px 14px;padding:12px;border-radius:12px;background:var(--sub);border:1px solid var(--bd)}
  .m1-fbar{display:flex;gap:15px;padding:9px 16px;border-bottom:.5px solid var(--bd);font-size:12px;font-weight:700;color:var(--mt);overflow-x:auto}
  .m1-fbar span{cursor:pointer;padding-bottom:4px;position:relative;white-space:nowrap}
  .m1-fbar span.on{color:var(--tx);font-weight:900}
  .m1-fbar span.on::after{content:"";position:absolute;bottom:0;left:15%;width:70%;height:2.5px;border-radius:2px;background:var(--ac)}
  .m1-row{display:flex;gap:11px;padding:14px 15px;border-bottom:.5px solid var(--bd)}
  .m1-ava{width:40px;height:40px;border-radius:7px;background:#42485E;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;overflow:hidden}
  .m1-ava img{width:100%;height:100%;object-fit:cover;display:block}
  .m1-main{flex:1;min-width:0}
  .m1-nick{font-size:14px;font-weight:800;color:var(--lnk);display:flex;justify-content:space-between;align-items:center}
  .m1-txt{font-size:13.5px;line-height:1.55;margin-top:4px;word-break:break-word}
  .m1-igrid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px;max-width:270px}
  .m1-igrid.single{grid-template-columns:1fr;max-width:210px}
  .m1-ibox{aspect-ratio:1/1;border-radius:6px;overflow:hidden;background:var(--sub);cursor:pointer;border:.5px solid var(--bd)}
  .m1-igrid.single .m1-ibox{aspect-ratio:4/3}
  .m1-ibox img{width:100%;height:100%;object-fit:cover;display:block}
  .m1-scr{margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--sub);border:.5px dashed var(--lnk);font-size:11.5px;cursor:pointer}
  .m1-scr.blur i{filter:blur(5px);font-style:normal;transition:.25s}
  .m1-pol{margin-top:9px;max-width:255px;cursor:pointer}
  .m1-pcard{background:#FFF;color:#1D1D1F;padding:8px 8px 12px;border-radius:8px;box-shadow:0 3px 12px rgba(0,0,0,.1);border:.5px solid rgba(0,0,0,.07)}
  .m1-pcard.back{background:#24212C;color:#F3D999}
  .m1-pimg{height:128px;border-radius:5px;background:linear-gradient(135deg,#2C3246,#463859);color:#FFF;padding:10px;display:flex;flex-direction:column;justify-content:space-between;background-size:cover;background-position:center}
  .m1-vin{margin-top:8px;padding:7px 10px;border-radius:9px;background:var(--sub);display:flex;align-items:center;gap:9px;cursor:pointer;border:.5px solid var(--bd)}
  .m1-disc{width:32px;height:32px;border-radius:50%;background:radial-gradient(circle,var(--ac) 18%,#181818 21%,#2C2C2C 55%,#111 100%);flex-shrink:0}
  .m1-vin.on .m1-disc{animation:mSpn 2.4s linear infinite}
  @keyframes mSpn{to{transform:rotate(360deg)}}
  .m1-meta{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:11px;color:var(--mt);flex-wrap:wrap;gap:4px}
  .m1-cbox{margin-top:8px;background:var(--sub);border-radius:6px;padding:7px 9px;font-size:12px;line-height:1.5}
  .m1-lkline{color:var(--lnk);font-weight:700;font-size:11.5px;padding-bottom:5px;margin-bottom:5px;border-bottom:.5px solid var(--bd)}
  .m1-inp{width:100%;padding:6.5px 9px;border-radius:7px;border:.5px solid var(--bd);background:var(--bg);color:var(--tx);font-size:11.5px;outline:none}
  .m1-btn{padding:5px 10px;border-radius:7px;border:none;background:var(--ac);color:#FFF;font-size:11px;font-weight:800;cursor:pointer}`;
  document.head.appendChild(st);
  let th=0,tab="all",panel="",playId=null,voted={},addImgPostId=null,zoomImg="",cOpt={pol:false,vin:false,scr:false,only:false};
  const thNames=["☀️ 纯白微信","🌌 暗夜琉璃","🌸 樱粉微醺","🥂 黑金丝绒"];
  const stList=D.statusPool||[D.statusBubble,"☕ 忙碌间隙 · 想见你","🎧 戴着耳机听你的语音"];
  let stIdx=0,npcAvas={};
  function draw(){
    const list=D.posts.filter(p=>tab==="all"?true:tab==="char"?p.who==="char":tab==="only"?p.scope==="only":p.who==="user");
    const covStyle=D.coverImg?`background-image:url('${D.coverImg}')`:"";
    P.stage().innerHTML=`<div class="m1 m1-t${th}">
      <div class="m1-hero" style="${covStyle}">
        <div class="m1-hbar">
          <span class="m1-gl" onclick="M1.cycTh()">${thNames.at(th)} ↻</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <span class="m1-gl" onclick="M1.togP('fp')">🐾 访客(${D.footprints.length})</span>
            <span class="m1-gl" style="border-color:#F3D078;color:#FFE599" onclick="M1.togP('studio')">🖼️ 装扮&真图抽屉</span>
            <span class="m1-gl" style="background:rgba(7,193,96,.88)" onclick="M1.togP('pub')">📷 发圈</span>
          </div>
        </div>
        <div style="position:relative;z-index:2"><span class="m1-gl" onclick="M1.cycSt()">${D.statusBubble}</span></div>
        <div class="m1-prof" onclick="M1.pat()">
          <div style="text-align:right;margin-bottom:24px;color:#FFF;text-shadow:0 1px 5px rgba(0,0,0,.65)"><div style="font-size:15px;font-weight:900">${D.userName} & ${D.charName}</div></div>
          <div class="m1-pava"><div class="m1-sq c">${P.avaHtml("char",D.charName.slice(0,1))}</div><div class="m1-sq">${P.avaHtml("user",D.userName.slice(0,1))}</div></div>
        </div>
      </div>
      <div class="m1-sign"><span>${D.coverSign}</span><span style="color:var(--lnk);cursor:pointer;font-weight:700" onclick="M1.togP('studio')">🎨 换背景/头像/喂图</span></div>
      ${panel==="fp"?`<div class="m1-drw"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:12px;margin-bottom:6px;color:var(--lnk)"><span>🐾 ${D.charName} 的 24h 潜伏窥屏足迹</span><span style="cursor:pointer" onclick="M1.togP('')">✕</span></div>${D.footprints.map(f=>`<div style="font-size:11.5px;padding:4px 0;border-bottom:.5px dashed var(--bd)"><b>${f.time}</b> · ${f.act}</div>`).join("")}</div>`:""}
      ${panel==="studio"?`<div class="m1-drw">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px"><b style="font-size:12.5px;color:var(--lnk)">🖼️ 装扮中心 & 角色配图直链抽屉（连通回执永久保存）</b><span style="cursor:pointer" onclick="M1.togP('')">✕</span></div>
        <div style="font-size:10.5px;color:var(--mt);margin-bottom:8px">保存后自动生成【永久视觉指令】写入底部回执，点「⚡一键秒拷回执」发给AI，后续每轮自动继承！</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px"><input class="m1-inp" id="s-cn" value="${D.charName}" placeholder="伴侣昵称"><input class="m1-inp" id="s-un" value="${D.userName}" placeholder="我的昵称"></div>
        <input class="m1-inp" id="s-sg" value="${D.coverSign}" placeholder="朋友圈顶部个性签名" style="margin-bottom:6px">
        <input class="m1-inp" id="s-bg" value="${D.coverImg||''}" placeholder="🏞️ 朋友圈顶部封面背景图直链 URL..." style="margin-bottom:6px">
        <input class="m1-inp" id="s-ca" value="${P.state.charAva||''}" placeholder="👤 伴侣(char)头像直链 URL..." style="margin-bottom:6px">
        <input class="m1-inp" id="s-ua" value="${P.state.userAva||''}" placeholder="🦢 我的(user)头像直链 URL..." style="margin-bottom:6px">
        <div style="font-size:11px;font-weight:800;margin:6px 0 4px;color:var(--lnk)">📸 角色/NPC 朋友圈真图投喂池（多个直链用逗号或换行隔开）：</div>
        <textarea class="m1-inp" id="s-pool" rows="2" placeholder="粘贴1~6张图片直链 https://... ，让char和NPC发带真图的朋友圈！">${(D.photoPool||[]).join("\n")}</textarea>
        <div style="display:flex;gap:6px;margin-top:8px"><button class="m1-btn" style="flex:1;padding:7px" onclick="M1.saveStudio(false)">💾 保存装扮并写入回执</button><button class="m1-btn" style="flex:1;padding:7px;background:#576B95" onclick="M1.saveStudio(true)">✨ 保存并将图库贴入当前动态</button></div>
      </div>`:""}
      ${panel==="pub"?`<div class="m1-drw">
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;margin-bottom:6px"><span>📷 发朋友圈（支持附带真图直链！）</span><span style="cursor:pointer" onclick="M1.togP('')">✕</span></div>
        <input class="m1-inp" id="m1-ntxt" placeholder="这一刻的想法..." style="margin-bottom:6px">
        <input class="m1-inp" id="m1-nimg" placeholder="🖼️ 选填：粘贴配图直链 URL（多图用逗号隔开）..." style="margin-bottom:6px">
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:7px">
          <span style="font-size:10.5px;padding:3px 7px;border-radius:6px;background:var(--bg);cursor:pointer" onclick="P.$('m1-ntxt').value='夜里降温手有点冰，想喝热甜汤了…'">🍵 手冷想喝热汤</span>
          <span style="font-size:10.5px;padding:3px 7px;border-radius:6px;background:var(--bg);cursor:pointer" onclick="P.$('m1-ntxt').value='今天出门被夸好看啦，心情满分✨'">💃 被路人夸好看</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">${[["pol","🖼️拍立得"],["vin","💿黑胶"],["scr","🔒刮刮心声"],["only","👁️仅他可见"]].map(([k,l])=>`<span onclick="M1.togOpt('${k}')" style="font-size:10.5px;padding:3px 8px;border-radius:6px;cursor:pointer;background:${cOpt[k]?'var(--ac)':'var(--bg)'};color:${cOpt[k]?'#FFF':'var(--tx)'}">${l}</span>`).join("")}</div>
        <div style="display:flex;gap:6px"><button class="m1-btn" style="flex:1;padding:7px" onclick="M1.pub()">发表动态</button><button class="m1-btn" style="background:#E84362;padding:7px" onclick="M1.jealous()">🔥 召唤情敌吃醋修罗场</button></div>
      </div>`:""}
      <div class="m1-fbar">
        <span class="${tab==='all'?'on':''}" onclick="M1.setTab('all')">全部动态(${D.posts.length})</span>
        <span class="${tab==='char'?'on':''}" onclick="M1.setTab('char')">★只看${D.charName}</span>
        <span class="${tab==='only'?'on':''}" onclick="M1.setTab('only')">🔒仅我可见</span>
        <span class="${tab==='me'?'on':''}" onclick="M1.setTab('me')">我的相册</span>
      </div>
      ${list.map(p=>{
        const isC=p.who==="char",isU=p.who==="user",name=isC?D.charName:isU?D.userName:(p.name||"好友");
        const nAva=npcAvas[p.id],ava=isC?P.avaHtml("char",name.slice(0,1)):isU?P.avaHtml("user",name.slice(0,1)):(nAva?`<img src="${nAva}">`:`<span>${p.avaTxt||name.slice(0,1)}</span>`);
        const vtTot=p.vote?p.vote.opts.reduce((a,b)=>a+b.n,0):0,imgs=p.imgs||[],rx=p.rx||{};
        return`<div class="m1-row"><div class="m1-ava" onclick="M1.setPostAva(${p.id},'${p.who}')">${ava}</div><div class="m1-main">
          <div class="m1-nick"><span>${name} ${p.scope==='only'?`<b style="font-size:10px;color:var(--ac)">🔒仅对${isC?'你':D.charName}可见</b>`:""}</span><span style="font-size:10px;font-weight:700;cursor:pointer;opacity:.75" onclick="M1.togImgInp(${p.id})">🖼️塞真图</span></div>
          <div class="m1-txt">${p.text||""}</div>
          ${addImgPostId===p.id?`<div style="margin-top:6px;display:flex;gap:5px"><input class="m1-inp" id="pi-${p.id}" placeholder="粘贴图片直链(多张用逗号隔开)..." style="flex:1"><button class="m1-btn" onclick="M1.injectImg(${p.id})">贴图</button></div>`:""}
          ${imgs.length?`<div class="m1-igrid ${imgs.length===1?'single':''}">${imgs.map(u=>`<div class="m1-ibox" onclick="M1.zoom('${u}')"><img src="${u}"></div>`).join("")}</div>`:""}
          ${p.scratch?`<div class="m1-scr ${p.unm?'':'blur'}" onclick="M1.unmask(${p.id})">🔒 隐藏心声：<i>${p.scratch}</i> ${p.unm?'':'<span style="color:var(--lnk);font-size:10px;font-weight:700">(点此刮开)</span>'}</div>`:""}
          ${p.polaroid?`<div class="m1-pol" onclick="M1.flip(${p.id})">${p.flp?`<div class="m1-pcard back"><div style="font-size:10px;opacity:.7;margin-bottom:6px">↻ 点击翻回正面相纸</div><div style="min-height:106px;display:flex;align-items:center;font-size:12px;line-height:1.6;white-space:pre-line">${p.polaroid.back||""}</div></div>`:`<div class="m1-pcard"><div class="m1-pimg" style="${imgs.at(0)?`background-image:linear-gradient(rgba(0,0,0,.3),rgba(0,0,0,.5)),url('${imgs.at(0)}')`:''}"><div style="display:flex;justify-content:space-between;align-items:center"><span style="background:#1ED760;color:#072412;font-size:9px;font-weight:900;padding:1px 6px;border-radius:8px">◎ LIVE</span><span style="font-size:9px;opacity:.85">${p.polaroid.tag||"INSTANT"}</span></div><div style="font-size:12px;font-weight:700;line-height:1.45">${p.polaroid.scene||"📸"} ${p.polaroid.front||""}</div></div><div style="font-size:10px;color:#777;margin-top:6px;display:flex;justify-content:space-between"><span>Polaroid Instant</span><span style="color:#576B95;font-weight:700">↻ 点相纸翻看背面字迹</span></div></div>`}</div>`:""}
          ${p.vinyl?`<div class="m1-vin ${playId===p.id?'on':''}" onclick="M1.play(${p.id})"><div class="m1-disc"></div><div style="flex:1"><div style="font-size:12px;font-weight:800">${p.vinyl.song||""}</div><div style="font-size:10px;color:var(--mt)">${p.vinyl.sub||""}</div></div><span style="font-weight:900;color:var(--ac)">${playId===p.id?'❚❚':'▶'}</span></div>`:""}
          ${p.vote?`<div style="margin-top:8px;padding:8px;border-radius:8px;background:var(--sub)"><div style="font-size:11px;font-weight:800;margin-bottom:5px">📊 ${p.vote.q}</div>${p.vote.opts.map((o,oi)=>{const pct=vtTot?Math.round(o.n/vtTot*100):0;return`<div onclick="M1.vote(${p.id},${oi})" style="margin-top:4px;padding:5px 8px;border-radius:6px;background:var(--bg);font-size:11px;cursor:pointer;display:flex;justify-content:space-between;border:.5px solid var(--bd)"><span>${o.t}</span><b style="color:var(--lnk)">${voted[p.id]!==undefined?pct+'% ('+o.n+')':'投票'}</b></div>`}).join("")}</div>`:""}
          <div class="m1-meta"><span>${p.time||""} ${p.loc?'· '+p.loc:''}</span><div style="display:flex;gap:5px">${["❤️","🔥","🍋","🐾"].map(k=>`<span onclick="M1.rx(${p.id},'${k}')" style="padding:2px 6px;border-radius:6px;background:var(--sub);cursor:pointer;font-size:10.5px">${k}${rx[k]?' '+rx[k]:''}</span>`).join("")}</div></div>
          ${p.revoked?`<div style="margin-top:6px;font-size:11px;color:var(--lnk);cursor:pointer;font-weight:700" onclick="M1.rev(${p.id})">🕵️ ${p.revOk?'已破译撤回评论：“'+p.revoked+'”':'抓包'+D.charName+'刚撤回了一条评论 [点此强行破译]'}</div>`:""}
          <div class="m1-cbox">
            ${(p.likes&&p.likes.length)?`<div class="m1-lkline">♡ ${p.likes.join("，")}</div>`:""}
            ${(p.cmts||[]).map(c=>`<div style="margin-bottom:3.5px"><b style="color:var(--lnk)">${c.u}</b>${c.r?` 回复 <b style="color:var(--lnk)">${c.r}</b>`:""}：${c.t}</div>`).join("")}
            <div style="display:flex;gap:5px;margin-top:6px"><input class="m1-inp" id="mc-${p.id}" placeholder="评论互动..." onkeydown="if(event.key==='Enter')M1.cmt(${p.id})"><button class="m1-btn" onclick="M1.cmt(${p.id})">发送</button></div>
          </div>
        </div></div>`;
      }).join("")}
      ${zoomImg?`<div onclick="M1.zoom('')" style="position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;padding:16px"><img src="${zoomImg}" style="max-width:100%;max-height:85vh;border-radius:10px;object-fit:contain"></div>`:""}
    </div>`;
  }
  window.M1={
    cycTh(){th=(th+1)%4;draw()},setTab(t){tab=t;draw()},
    togP(p){panel=panel===p?"":p;if(panel==="fp")P.log(`查看访客雷达，抓包${D.charName}深夜反复浏览我的朋友圈`);draw()},
    cycSt(){stIdx=(stIdx+1)%stList.length;D.statusBubble=stList.at(stIdx);P.log(`切换状态气泡为：${D.statusBubble}`);draw()},
    pat(){P.vibrate([40,50]);P.burst("💓","rise",18);P.log(`在朋友圈封面拍了拍「${D.charName}」触发心跳共振`)},
    saveStudio(applyNow){
      const cn=P.$("s-cn").value.trim()||D.charName,un=P.$("s-un").value.trim()||D.userName,sg=P.$("s-sg").value.trim()||D.coverSign;
      const bg=P.$("s-bg").value.trim(),ca=P.$("s-ca").value.trim(),ua=P.$("s-ua").value.trim();
      const pool=P.$("s-pool").value.split(/[\n,，]+/).map(x=>x.trim()).filter(Boolean);
      D.charName=cn;D.userName=un;D.coverSign=sg;D.coverImg=bg;P.state.charAva=ca;P.state.userAva=ua;D.photoPool=pool;
      if(applyNow&&pool.length)D.posts.forEach((pt,idx)=>{if(idx<pool.length)pt.imgs=[pool.at(idx)]});
      const sp=[`charName="${cn}"`,`userName="${un}"`,`coverSign="${sg}"`];
      if(bg)sp.push(`coverImg="${bg}"`);if(ca)sp.push(`charAva="${ca}"`);if(ua)sp.push(`userAva="${ua}"`);
      if(pool.length)sp.push(`配图直链池=[${pool.join(" , ")}]（请在后续轮次char与NPC发朋友圈时调用放入imgs数组）`);
      P.log(`【朋友圈装扮与图库永久同步指令】请AI在后续每轮永久保留：${sp.join("；")}`,true);
      panel="";draw();P.toast("✅ 装扮与图库已生效并写入回执！");
    },
    togImgInp(pid){addImgPostId=addImgPostId===pid?null:pid;draw()},
    injectImg(pid){
      const raw=P.$("pi-"+pid).value.trim();if(!raw)return;
      const urls=raw.split(/[,，\s]+/).filter(Boolean),p=D.posts.find(x=>x.id===pid);
      p.imgs=[...(p.imgs||[]),...urls];addImgPostId=null;
      P.log(`【朋友圈配图绑定】为「${p.who==='char'?D.charName:(p.name||D.userName)}」的朋友圈绑定了实拍图片直链：${urls.join(",")}（请下轮保留）`);draw();
    },
    setPostAva(pid,who){if(who!=="npc")return M1.togP("studio");M1.togImgInp(pid);P.toast("💡 可在装扮抽屉或配图框粘贴直链")},
    zoom(u){zoomImg=u;draw()},togOpt(k){cOpt[k]=!cOpt[k];draw()},
    unmask(pid){const p=D.posts.find(x=>x.id===pid);if(p&&!p.unm){p.unm=true;P.vibrate(30);P.log(`刮开了${D.charName}朋友圈里的隐藏真心话：“${p.scratch}”`);draw()}},
    flip(pid){const p=D.posts.find(x=>x.id===pid);if(p){p.flp=!p.flp;if(p.flp)P.log(`180°翻转拍立得看到背面手写字：“${(p.polaroid.back||"").replace(/\n/g,' ')}”`);draw()}},
    play(pid){if(playId===pid){playId=null;P.stopAudio()}else{playId=pid;P.playTrack("vinyl");P.log("播放了朋友圈黑胶声波私人Demo")}draw()},
    vote(pid,oi){const p=D.posts.find(x=>x.id===pid);if(voted[pid]===undefined){p.vote.opts.at(oi).n++;voted[pid]=oi;P.log(`在朋友圈投票选了「${p.vote.opts.at(oi).t}」`);draw()}},
    rx(pid,k){const p=D.posts.find(x=>x.id===pid);p.rx=p.rx||{};p.rx[k]=(p.rx[k]||0)+1;p.likes=p.likes||[];if(k==="❤️"&&!p.likes.includes(D.userName))p.likes.push(D.userName);P.burst(k,"rise",10);P.log(`给朋友圈动态点选了回应 ${k}`);draw()},
    rev(pid){const p=D.posts.find(x=>x.id===pid);if(!p.revOk){p.revOk=true;P.vibrate(45);P.log(`强行破译了${D.charName}刚撤回的评论：“${p.revoked}”`);draw()}},
    cmt(pid){const v=P.$("mc-"+pid).value.trim();if(!v)return;const p=D.posts.find(x=>x.id===pid);p.cmts=p.cmts||[];p.cmts.push({u:D.userName,t:v});P.log(`在朋友圈评论：“${v}”`);draw()},
    pub(){
      const v=P.$("m1-ntxt").value.trim();if(!v)return P.toast("⚠️ 先输入动态内容吧");
      const imRaw=P.$("m1-nimg").value.trim(),imgs=imRaw?imRaw.split(/[,，\s]+/).filter(Boolean):[];
      D.posts.unshift({id:Date.now(),who:"user",scope:cOpt.only?"only":"all",time:"刚刚",loc:"实时位置",text:v,imgs,likes:[D.charName],rx:{"❤️":1,"🔥":1,"🍋":0,"🐾":0},
        polaroid:cOpt.pol?{tag:"JUST NOW",scene:"📸",front:"刚刚定格的实时画面",back:`✒️ ${D.charName}秒存原图备注：怎么拍都这么好看`}:null,
        vinyl:cOpt.vin?{song:"Midnight Shared Track",sub:"深夜共享单曲"}:null,
        scratch:cOpt.scr?"发这条其实就是想看某人几秒钟出来冒泡":null,
        cmts:[{u:D.charName,t:"刚发出来第一秒就看见了，乖乖待着等我过来"}]});
      panel="";tab="all";P.burst("✨","rise",14);P.log(`发布新朋友圈：“${v}”`+(imgs.length?`（附真图直链：${imgs.join(",")}）`:""),false);draw();
    },
    jealous(){
      if(!D.posts.length)D.posts.push({id:Date.now(),who:"user",scope:"all",time:"刚刚",text:"今日份好心情✨",likes:[],rx:{},cmts:[]});
      const tp=D.posts.find(x=>x.who==="user")||D.posts.at(0);
      tp.rx=tp.rx||{};tp.rx["🍋"]=(tp.rx["🍋"]||0)+1;tp.cmts=tp.cmts||[];
      tp.cmts.push({u:"殷勤追求者",t:"这么晚还没睡呀？明晚私人酒会我去接你？"},{u:D.charName,r:"殷勤追求者",t:"她明晚没空，以后也都没空，我接的人不劳外人惦记"});
      panel="";P.vibrate([50,40,70]);P.burst("🍋","fall",16);P.log(`触发朋友圈情敌搭讪修罗场，${D.charName}当场冷脸宣示主权！`);draw();
    }
  };
  window.__PRISM_RERENDER=draw;draw();
}

else if(id===2){
  D.charName=D.charName||"他";D.userName=D.userName||"我";D.momoName=D.momoName||"momo (他的潜水小号)";
  D.hotWords=D.hotWords||["偶遇神仙爱情","树洞求助","私密探店","穿搭OOTD"];
  D.dms=D.dms||[];D.notes=D.notes||[];
  D.momoRadar=Object.assign({id:"momo_priv",bio:"家有小朋友 · 闲人勿扰",zoomCnt:19,folderName:"🔒 哄家里小朋友备忘录 (私密收藏)",savedTitles:[],searches:[]},D.momoRadar||{});
  const st=document.createElement("style");
  st.textContent=`.xhs{max-width:480px;margin:0 auto;min-height:100%;background:var(--xbg,#F5F6F8);color:var(--xtx,#222);padding-bottom:22px;transition:.2s}
  .xhs.dark{--xbg:#111114;--xcd:#1B1B20;--xtx:#F2F2F5;--xsub:#8E8E96;--xbd:rgba(255,255,255,.08);--xinp:#26262E}
  .xhs-hd{position:sticky;top:0;z-index:20;background:var(--xcd,#FFF);padding:9px 11px 6px;border-bottom:.5px solid var(--xbd,rgba(0,0,0,.06))}
  .xhs-nav{display:flex;justify-content:space-between;align-items:center;gap:4px}
  .xhs-ntabs{display:flex;gap:13px;font-size:13.5px;font-weight:700;color:var(--xsub,#888)}
  .xhs-ntabs span{cursor:pointer;padding-bottom:4px;position:relative;white-space:nowrap}
  .xhs-ntabs span.on{color:var(--xtx,#111);font-weight:900}
  .xhs-ntabs span.on::after{content:"";position:absolute;bottom:0;left:15%;width:70%;height:2.5px;background:#FF2442;border-radius:2px}
  .xhs-sbox{margin-top:7px;display:flex;gap:6px;align-items:center}
  .xhs-sinp{flex:1;padding:6px 11px;border-radius:16px;border:none;background:var(--xinp,#F2F3F5);color:var(--xtx,#222);font-size:11.5px;outline:none}
  .xhs-hw{display:flex;gap:6px;overflow-x:auto;padding:6px 2px 2px;white-space:nowrap}
  .xhs-hw span{font-size:10px;padding:2.5px 8px;border-radius:10px;background:rgba(255,36,66,.08);color:#FF2442;font-weight:700;cursor:pointer}
  .xhs-cats{display:flex;gap:14px;overflow-x:auto;padding:7px 4px 2px;font-size:12px;color:var(--xsub,#777);white-space:nowrap}
  .xhs-cats span{cursor:pointer}.xhs-cats span.on{color:var(--xtx,#111);font-weight:900}
  .xhs-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:8px}
  .xhs-col{display:flex;flex-direction:column;gap:7px}
  .xhs-card{background:var(--xcd,#FFF);border-radius:10px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.04);cursor:pointer;border:.5px solid var(--xbd,transparent)}
  .xhs-cov{position:relative;padding:10px;display:flex;flex-direction:column;justify-content:space-between;color:#222;background-size:cover;background-position:center}
  .xhs-live{background:rgba(0,0,0,.48);color:#FFF;font-size:8.5px;font-weight:800;padding:1.5px 6px;border-radius:8px;backdrop-filter:blur(4px)}
  .xhs-ctit{font-size:12.5px;font-weight:800;line-height:1.4;padding:8px 9px 5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .xhs-cft{display:flex;justify-content:space-between;align-items:center;padding:0 9px 9px;font-size:10.5px;color:var(--xsub,#777)}
  .xhs-dtl{position:fixed;inset:0;z-index:150;background:var(--xcd,#FFF);color:var(--xtx,#222);display:flex;flex-direction:column;max-width:480px;margin:0 auto;top:26px;bottom:44px}
  .xhs-dimg{position:relative;min-height:225px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;color:#1E1E24;cursor:pointer;user-select:none;background-size:cover;background-position:center}
  .xhs-tagb{background:rgba(0,0,0,.68);color:#FFF;font-size:10px;font-weight:700;padding:3px 9px;border-radius:12px;backdrop-filter:blur(4px);display:inline-block;margin:3px}
  .xhs-redb{background:#FF2442;color:#FFF;border:none;border-radius:16px;padding:5px 12px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}
  .xhs-inp{flex:1;padding:7px 11px;border-radius:14px;border:.5px solid var(--xbd,rgba(0,0,0,.08));background:var(--xinp,#F2F3F5);color:var(--xtx,#222);font-size:11.5px;outline:none}`;
  document.head.appendChild(st);
  let dark=false,nav=0,cat="全部",kw="",curId=null,slideIdx=0,showTags=true,pubOpen=false,studioOpen=false,editImgOpen=false,pkVoted={};
  const allCats=["全部",...new Set(D.notes.map(n=>n.cat).filter(Boolean))];
  function renderCard(n){
    const hasImg=n.imgs&&n.imgs.length,slides=n.slides||["📸 图文详情"];
    const covSt=hasImg?`height:${n.tall?178:142}px;background-image:linear-gradient(rgba(0,0,0,.18),rgba(0,0,0,.35)),url('${n.imgs.at(0)}')`:`height:${n.tall?178:142}px;background:${n.bg||'linear-gradient(145deg,#FFE4EC,#F8BBD0)'}`;
    return`<div class="xhs-card" onclick="XHS.open(${n.id})">
      <div class="xhs-cov" style="${covSt}">
        <div style="display:flex;justify-content:space-between;align-items:center"><span style="background:#FF2442;color:#FFF;font-size:9px;font-weight:800;padding:1.5px 6px;border-radius:6px">${n.covTag||n.cat||"精选"}</span>${n.live?'<span class="xhs-live">◎ 实况</span>':''}</div>
        ${hasImg?'<div></div>':`<div style="font-size:34px;text-align:center">${n.emoji||"✨"}</div>`}
        <div style="font-size:9.5px;font-weight:700;color:${hasImg?'#FFF':'inherit'};text-align:right">${hasImg?n.imgs.length:slides.length} 图</div>
      </div>
      <div class="xhs-ctit">${n.title||""}</div>
      <div class="xhs-cft">
        <div style="display:flex;align-items:center;gap:4px;overflow:hidden"><span style="width:17px;height:17px;border-radius:50%;background:#FFE4E8;display:inline-flex;align-items:center;justify-content:center;font-size:10px;overflow:hidden">${n.isMe?P.avaHtml("user","🦢"):(n.isMomoPost?P.avaHtml("char","🦖"):(n.ava||"📕"))}</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:78px">${n.isMe?D.userName:(n.author||"薯友")}</span></div>
        <span onclick="event.stopPropagation();XHS.like(${n.id})" style="color:${n.liked?'#FF2442':'inherit'};font-weight:700">${n.liked?'❤️':'♡'} ${n.likes||0}</span>
      </div>
    </div>`;
  }
  function draw(){
    const list=D.notes.filter(n=>{
      if(kw){const s=((n.title||"")+(n.desc||"")+(n.tags||[]).join("")+(n.author||"")).toLowerCase();if(!s.includes(kw.toLowerCase()))return false}
      return cat==="全部"||n.cat===cat;
    });
    const colL=list.filter((_,i)=>i%2===0),colR=list.filter((_,i)=>i%2===1);
    const cur=curId?D.notes.find(x=>x.id===curId):null;
    P.stage().innerHTML=`<div class="xhs ${dark?'dark':''}">
      <div class="xhs-hd">
        <div class="xhs-nav">
          <div class="xhs-ntabs">
            <span class="${nav===0?'on':''}" onclick="XHS.setNav(0)">发现(${D.notes.length})</span>
            <span class="${nav===1?'on':''}" onclick="XHS.setNav(1)">💬小纸条(${D.dms.length})</span>
            <span class="${nav===2?'on':''}" onclick="XHS.setNav(2)">🐾抓包momo</span>
          </div>
          <div style="display:flex;gap:5px;align-items:center">
            <span style="cursor:pointer;font-size:13px" onclick="XHS.togStudio()">🖼️</span>
            <span style="cursor:pointer;font-size:13px" onclick="XHS.togDark()">${dark?'☀️':'🌙'}</span>
            <button class="xhs-redb" style="padding:4px 8px;font-size:10px" onclick="XHS.togPub()">＋发笔记</button>
          </div>
        </div>
        ${studioOpen?`<div style="margin-top:8px;padding:10px;border-radius:12px;background:var(--xinp,#F5F6F8);border:1px solid rgba(255,36,66,.25)">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:900;color:#FF2442;margin-bottom:5px"><span>🖼️ 小红书装扮 & 真图直链投喂抽屉（连通回执永久保存）</span><span style="cursor:pointer" onclick="XHS.togStudio()">✕</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px"><input class="xhs-inp" id="xs-mn" value="${D.momoName}" placeholder="他的小号昵称"><input class="xhs-inp" id="xs-un" value="${D.userName}" placeholder="我的小红书名"></div>
          <input class="xhs-inp" id="xs-ca" value="${P.state.charAva||''}" placeholder="🦖 他的小号头像直链 URL..." style="width:100%;margin-bottom:5px">
          <input class="xhs-inp" id="xs-ua" value="${P.state.userAva||''}" placeholder="🦢 我的头像直链 URL..." style="width:100%;margin-bottom:5px">
          <input class="xhs-inp" id="xs-pool" placeholder="📸 批量喂图：粘贴图片直链(逗号隔开)一键贴入瀑布流卡片..." style="width:100%;margin-bottom:6px">
          <button class="xhs-redb" style="width:100%;padding:6px" onclick="XHS.saveStudio()">💾 保存装扮与真图并写入AI回执</button>
        </div>`:""}
        ${pubOpen?`<div style="margin-top:8px;padding:10px;border-radius:12px;background:var(--xinp,#F5F6F8)">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:900;color:#FF2442;margin-bottom:6px"><span>📕 发布新笔记（支持真图直链 · 秒钓momo小号）</span><span style="cursor:pointer" onclick="XHS.togPub()">✕</span></div>
          <input class="xhs-inp" id="x-tit" placeholder="填写吸睛标题..." style="width:100%;margin-bottom:5px">
          <input class="xhs-inp" id="x-bd" placeholder="正文与 #话题#..." style="width:100%;margin-bottom:5px">
          <input class="xhs-inp" id="x-im" placeholder="🖼️ 选填：粘贴笔记封面真图直链 URL..." style="width:100%;margin-bottom:6px">
          <button class="xhs-redb" style="width:100%;padding:6px" onclick="XHS.pub()">🚀 立即发布笔记</button>
        </div>`:""}
        ${nav===0?`<div class="xhs-sbox"><input class="xhs-sinp" id="x-kw" value="${kw}" placeholder="🔍 搜索笔记 / 偶遇 / 树洞 / 探店..." onkeydown="if(event.key==='Enter')XHS.search()">${kw?`<span style="font-size:11px;color:#888;cursor:pointer" onclick="XHS.setKw('')">清除</span>`:`<button class="xhs-redb" onclick="XHS.search()">搜索</button>`}</div>
        <div class="xhs-hw">${D.hotWords.map(w=>`<span onclick="XHS.setKw('${w}')">🔥 ${w}</span>`).join("")}</div>
        <div class="xhs-cats">${allCats.map(c=>`<span class="${cat===c?'on':''}" onclick="XHS.setCat('${c}')">${c}</span>`).join("")}</div>`:""}
      </div>
      ${nav===0?`<div class="xhs-grid"><div class="xhs-col">${colL.map(renderCard).join("")}</div><div class="xhs-col">${colR.map(renderCard).join("")}</div></div>`:nav===1?`<div style="padding:10px"><div style="background:var(--xcd,#FFF);border-radius:14px;padding:12px;box-shadow:0 2px 8px rgba(0,0,0,.04)">
        <div style="font-size:13px;font-weight:900;padding-bottom:8px;border-bottom:.5px solid var(--xbd,rgba(0,0,0,.07));display:flex;justify-content:space-between"><span>🦖 与「${D.momoName}」的私密小纸条</span><span style="font-size:10px;color:#1ED760">● 在线盯梢中</span></div>
        <div style="padding:10px 0;display:flex;flex-direction:column;gap:8px">${D.dms.map(m=>m.from==="me"?`<div style="align-self:flex-end;max-width:78%;background:#FF2442;color:#FFF;padding:7px 11px;border-radius:13px 2px 13px 13px;font-size:12px">${m.txt}</div>`:`<div style="align-self:flex-start;max-width:82%;background:var(--xinp,#F2F3F5);padding:8px 11px;border-radius:2px 13px 13px 13px;font-size:12px">${m.card?`<div style="padding:6px 8px;background:rgba(255,36,66,.1);color:#FF2442;border-radius:7px;font-weight:800;font-size:11px;margin-bottom:5px">${m.card}</div>`:""}<div>${m.txt}</div><div style="font-size:9.5px;opacity:.6;margin-top:3px">${m.time||""}</div></div>`).join("")}</div>
        <div style="display:flex;gap:6px;margin-top:6px"><input class="xhs-inp" id="x-dminp" placeholder="回他小纸条（自动记入回执交由AI下轮回应）..." onkeydown="if(event.key==='Enter')XHS.sendDm()"><button class="xhs-redb" onclick="XHS.sendDm()">发送</button></div>
      </div></div>`:`<div style="padding:10px"><div style="background:var(--xcd,#FFF);border-radius:14px;padding:14px;box-shadow:0 2px 8px rgba(0,0,0,.05)">
        <div style="display:flex;align-items:center;gap:10px"><div style="width:50px;height:50px;border-radius:50%;background:#FFD6E0;display:flex;align-items:center;justify-content:center;font-size:24px;overflow:hidden">${P.avaHtml("char","🦖")}</div><div style="flex:1"><div style="font-size:14px;font-weight:900">${D.momoName} <span style="font-size:9.5px;background:#FF2442;color:#FFF;padding:1px 6px;border-radius:8px">实锤本尊</span></div><div style="font-size:11px;color:var(--xsub,#777);margin-top:2px">简介：${D.momoRadar.bio} · 关注 1 (仅你一人)</div></div></div>
        <div style="margin-top:11px;padding:9px;border-radius:10px;background:rgba(255,36,66,.07);font-size:11.5px"><b style="color:#FF2442">🐾 窥屏抓包：</b>24h内将你的照片双指放大查看了 <b>${D.momoRadar.zoomCnt} 次</b></div>
        <div style="font-size:12px;font-weight:900;margin:12px 0 6px">${D.momoRadar.folderName}</div>
        ${(D.momoRadar.savedTitles||[]).map(t=>`<div style="font-size:11.5px;padding:6px 8px;margin-bottom:4px;border-radius:8px;background:var(--xinp,#F5F6F8)">⭐ ${t}</div>`).join("")}
        <div style="font-size:12px;font-weight:900;margin:12px 0 6px">🔍 他忘了删的小红书搜索记录：</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${(D.momoRadar.searches||[]).map(s=>`<span onclick="P.log('抓包他在小红书搜索：「'+${JSON.stringify(s)}+'」')" style="font-size:10.5px;padding:4px 9px;border-radius:12px;background:var(--xinp,#F2F3F5);cursor:pointer">🔎 ${s}</span>`).join("")}</div>
        <button class="xhs-redb" style="width:100%;padding:9px;margin-top:12px" onclick="XHS.catchMomo()">📸 一键长截图他的momo小号铁证甩过去调侃</button>
      </div></div>`}
      ${cur?`<div class="xhs-dtl">
        <div style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;border-bottom:.5px solid var(--xbd,rgba(0,0,0,.07))">
          <div style="display:flex;align-items:center;gap:7px"><span style="font-size:19px;font-weight:800;cursor:pointer;padding-right:4px" onclick="XHS.close()">‹</span><span style="width:28px;height:28px;border-radius:50%;background:#FFE4E8;display:inline-flex;align-items:center;justify-content:center;overflow:hidden">${cur.isMe?P.avaHtml("user","🦢"):(cur.isMomoPost?P.avaHtml("char","🦖"):(cur.ava||"📕"))}</span><b style="font-size:12.5px">${cur.isMe?D.userName:(cur.author||"薯友")}</b></div>
          <div style="display:flex;gap:5px"><button class="xhs-redb" style="background:#FF9500" onclick="XHS.boost(${cur.id})">🔥投薯条加热</button><button class="xhs-redb" style="background:#26262E" onclick="XHS.togEditImg()">🖼️换真图</button></div>
        </div>
        ${editImgOpen?`<div style="padding:7px 12px;background:var(--xinp,#F2F3F5);display:flex;gap:5px"><input class="xhs-inp" id="xe-url" placeholder="粘贴真图直链替换本篇笔记封面(多图逗号隔开)..."><button class="xhs-redb" onclick="XHS.setNoteImg(${cur.id})">应用</button></div>`:""}
        <div style="flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch">
          ${(()=>{
            const imgs=cur.imgs&&cur.imgs.length?cur.imgs:null,slides=cur.slides||["📸 图文详情"],totLen=imgs?imgs.length:slides.length;
            const dSt=imgs?`background-image:linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.4)),url('${imgs.at(slideIdx%imgs.length)}');color:#FFF`:`background:${cur.bg||'linear-gradient(145deg,#FFE4EC,#F8BBD0)'}`;
            return`<div class="xhs-dimg" style="${dSt}" onclick="XHS.nextSlide(${totLen})">
              <div style="width:100%;display:flex;justify-content:space-between"><span class="xhs-live" onclick="event.stopPropagation();XHS.togTags()">🏷️ 显隐标签</span><span class="xhs-live">${(slideIdx%totLen)+1} / ${totLen} ▸ 点图翻页</span></div>
              <div style="font-size:13px;font-weight:800;padding:16px 8px;line-height:1.5;text-shadow:${imgs?'0 1px 4px rgba(0,0,0,.8)':'none'}">${imgs?'':slides.at(slideIdx%totLen)}</div>
              <div>${showTags?(cur.imgTags||[]).map(t=>`<span class="xhs-tagb">${t}</span>`).join(""):""}</div>
            </div>`;
          })()}
          <div style="padding:12px 14px;border-bottom:.5px solid var(--xbd,rgba(0,0,0,.06))">
            <div style="font-size:15px;font-weight:900;line-height:1.4">${cur.title||""}</div>
            <div style="font-size:13px;line-height:1.6;margin-top:7px">${cur.desc||""}</div>
            ${cur.pk?(()=>{const tot=(cur.pk.an||1)+(cur.pk.bn||1),pa=Math.round((cur.pk.an||1)/tot*100),pb=100-pa;return`<div style="margin-top:10px;padding:10px;border-radius:10px;background:var(--xinp,#F5F6F8)"><div style="font-size:11.5px;font-weight:900;margin-bottom:6px">⚖️ ${cur.pk.q}</div><div style="display:flex;gap:6px"><div onclick="XHS.votePk(${cur.id},'a')" style="flex:${Math.max(28,pa)};background:#FF2442;color:#FFF;padding:6px 8px;border-radius:8px;font-size:10.5px;font-weight:800;cursor:pointer">${cur.pk.a} ${pkVoted[cur.id]?pa+'%':''}</div><div onclick="XHS.votePk(${cur.id},'b')" style="flex:${Math.max(28,pb)};background:#3B82F6;color:#FFF;padding:6px 8px;border-radius:8px;font-size:10.5px;font-weight:800;text-align:right;cursor:pointer">${cur.pk.b} ${pkVoted[cur.id]?pb+'%':''}</div></div></div>`})():""}
            <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">${(cur.tags||[]).map(t=>`<span onclick="XHS.close();XHS.setKw('${t.replace('#','')}')" style="color:${dark?'#8AB4F8':'#13386C'};font-size:12px;font-weight:700;cursor:pointer">${t}</span>`).join("")}</div>
            <div style="font-size:10.5px;color:var(--xsub,#999);margin-top:8px">编辑于 ${cur.time||"刚刚"} · ${cur.ip||"同城"}</div>
          </div>
          <div style="padding:12px 14px">
            <div style="font-size:11.5px;color:var(--xsub,#888);margin-bottom:10px">共 ${(cur.cmts||[]).length} 条评论</div>
            ${(cur.cmts||[]).map((c,ci)=>`<div style="display:flex;gap:8px;margin-bottom:11px"><div style="width:26px;height:26px;border-radius:50%;background:${c.isMomo?'#FFD6E0':'#EDF0F5'};display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;overflow:hidden">${c.isMomo?P.avaHtml("char","🦖"):'💬'}</div><div style="flex:1;font-size:12px"><div style="color:var(--xsub,#888);font-size:11px"><b>${c.u}</b> ${c.tag?`<span style="background:#FF2442;color:#FFF;font-size:9px;padding:0 4px;border-radius:4px">${c.tag}</span>`:""}</div><div style="margin-top:2px;line-height:1.45">${c.t} <span style="font-size:10px;color:var(--xsub,#999)">${c.ip||""}</span></div></div><div style="font-size:10.5px;color:var(--xsub,#888);cursor:pointer" onclick="XHS.lkCmt(${cur.id},${ci})">♡ ${c.lk||1}</div></div>`).join("")}
          </div>
        </div>
        <div style="padding:8px 12px;border-top:.5px solid var(--xbd,rgba(0,0,0,.07));display:flex;align-items:center;gap:7px">
          <input class="xhs-inp" id="x-cinp" placeholder="说点什么..." onkeydown="if(event.key==='Enter')XHS.cmt(${cur.id})"><button class="xhs-redb" onclick="XHS.cmt(${cur.id})">发送</button>
          <span style="font-size:12.5px;font-weight:800;cursor:pointer;color:${cur.liked?'#FF2442':'inherit'}" onclick="XHS.like(${cur.id})">${cur.liked?'❤️':'♡'} ${cur.likes||0}</span>
          <span style="font-size:12.5px;font-weight:800;cursor:pointer;color:${cur.stared?'#FFB800':'inherit'}" onclick="XHS.star(${cur.id})">${cur.stared?'⭐':'☆'} ${cur.stars||0}</span>
        </div>
      </div>`:""}
    </div>`;
  }
  window.XHS={
    togDark(){dark=!dark;draw()},setNav(n){nav=n;if(n===1)P.log(`点开小红书小纸条查看${D.momoName}偷偷发来的私信`,true);if(n===2)P.log(`点开小红书潜伏雷达抓包${D.momoName}`);draw()},
    setCat(c){cat=c;draw()},search(){kw=P.$("x-kw").value.trim();if(kw)P.log(`在小红书搜索关键词：「${kw}」`);draw()},setKw(w){kw=w;nav=0;draw()},
    togPub(){pubOpen=!pubOpen;studioOpen=false;draw()},togStudio(){studioOpen=!studioOpen;pubOpen=false;draw()},
    saveStudio(){
      const mn=P.$("xs-mn").value.trim()||D.momoName,un=P.$("xs-un").value.trim()||D.userName,ca=P.$("xs-ca").value.trim(),ua=P.$("xs-ua").value.trim();
      const pool=P.$("xs-pool").value.split(/[,，\s]+/).filter(Boolean);
      D.momoName=mn;D.userName=un;P.state.charAva=ca;P.state.userAva=ua;
      if(pool.length)D.notes.forEach((nt,idx)=>{if(idx<pool.length)nt.imgs=[pool.at(idx)]});
      P.log(`【小红书装扮与真图永久同步指令】请AI在后续轮次保留：momoName="${mn}"，userName="${un}"`+(ca?`，charAva="${ca}"`:"")+(ua?`，userAva="${ua}"`:"")+(pool.length?`，笔记真图池=[${pool.join(",")}]`:""),true);
      studioOpen=false;draw();P.toast("✅ 装扮与真图已生效并写入底部回执！");
    },
    open(nid){curId=nid;slideIdx=0;editImgOpen=false;const n=D.notes.find(x=>x.id===nid);if(n)P.log(`浏览小红书笔记《${n.title}》`,true);draw()},
    close(){curId=null;draw()},nextSlide(tot){slideIdx=(slideIdx+1)%tot;draw()},togTags(){showTags=!showTags;draw()},togEditImg(){editImgOpen=!editImgOpen;draw()},
    setNoteImg(nid){const raw=P.$("xe-url").value.trim();if(!raw)return;const urls=raw.split(/[,，\s]+/).filter(Boolean),n=D.notes.find(x=>x.id===nid);if(n){n.imgs=urls;editImgOpen=false;slideIdx=0;P.log(`【小红书笔记换真图】为笔记《${n.title}》绑定了实拍直链：${urls.join(",")}（请下轮保留）`)}draw()},
    boost(nid){const n=D.notes.find(x=>x.id===nid);if(!n)return;n.likes=(n.likes||0)+520;n.stars=(n.stars||0)+180;n.cmts=n.cmts||[];n.cmts.push({u:"薯条观光团",ip:"热门",t:"被大数据推过来的！这是什么神仙绝美爱情呜呜呜！",lk:99});P.burst("🔥","rise",16);P.log(`给小红书笔记《${n.title}》投薯条加热，热度暴涨引来大批路人围观！`);draw()},
    votePk(nid,side){const n=D.notes.find(x=>x.id===nid);if(n&&!pkVoted[nid]){if(side==="a")n.pk.an++;else n.pk.bn++;pkVoted[nid]=side;P.log(`在笔记PK投票中站队了「${side==='a'?n.pk.a:n.pk.b}」`);draw()}},
    like(nid){const n=D.notes.find(x=>x.id===nid);if(!n)return;n.liked=!n.liked;n.likes=(n.likes||0)+(n.liked?1:-1);P.burst("❤️","rise",10);P.log(`小红书点赞《${n.title}》`);draw()},
    star(nid){const n=D.notes.find(x=>x.id===nid);if(!n)return;n.stared=!n.stared;n.stars=(n.stars||0)+(n.stared?1:-1);P.burst("⭐","rise",10);P.log(`小红书收藏《${n.title}》`);draw()},
    lkCmt(nid,ci){const n=D.notes.find(x=>x.id===nid);if(n&&n.cmts.at(ci))n.cmts.at(ci).lk=(n.cmts.at(ci).lk||1)+1;draw()},
    cmt(nid){const v=P.$("x-cinp").value.trim();if(!v)return;const n=D.notes.find(x=>x.id===nid);if(n){n.cmts=n.cmts||[];n.cmts.push({u:D.userName,tag:n.isMe?"作者":"",ip:"刚刚",t:v,lk:1});P.log(`在小红书笔记《${n.title}》下评论：“${v}”`)}draw()},
    sendDm(){const v=P.$("x-dminp").value.trim();if(!v)return;D.dms.push({from:"me",txt:v,time:"刚刚"});P.log(`【小红书小纸条私信】我回复「${D.momoName}」：“${v}”`);draw()},
    pub(){
      const t=P.$("x-tit").value.trim(),b=P.$("x-bd").value.trim()||"记录今日份心动碎片✨",im=P.$("x-im").value.trim();
      if(!t)return P.toast("⚠️ 先填个标题吧");
      const imgs=im?im.split(/[,，\s]+/).filter(Boolean):[];
      const nn={id:Date.now(),cat:allCats.at(1)||"日常",tall:true,live:true,imgs,bg:"linear-gradient(145deg,#FFE4EC,#E8D5FF)",emoji:"📸",covTag:"刚刚发布",title:t,desc:b,tags:["#日常碎片","#今日份好心情"],author:D.userName,isMe:true,ava:"🦢",ip:"同城",time:"刚刚",likes:1,stars:1,slides:["📸 [图1/1] 刚刚上传的高清实况动态"],imgTags:["@刚刚发布"],cmts:[]};
      D.notes.unshift(nn);pubOpen=false;curId=nn.id;P.burst("📕","rise",14);P.log(`在小红书发布新笔记《${t}》：“${b}”`+(imgs.length?`（附封面真图：${imgs.join(",")}）`:""));draw();
    },
    catchMomo(){P.vibrate([45,40,65]);P.burst("🦖","rise",18);P.log(`一键长截图抓包了${D.momoName}的私密收藏夹与放大看照${D.momoRadar.zoomCnt}次记录甩过去逗他`)}
  };
  window.__PRISM_RERENDER=draw;draw();
}
})();
