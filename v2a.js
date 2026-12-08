(function(){
const P=window.PrismOS,D=window.PRISM_DATA||{};
if(!P)return;
const id=+D.appId;

if(id===8){
  D.charName=D.charName||"他";D.userName=D.userName||"我";
  D.charProf=Object.assign({lv:"Lv.10 黑胶殿堂VIP",cnt:"16,420首",bio:"耳机分你一半，余生所有慢歌都写给你。"},D.charProf||{});
  D.userProf=Object.assign({lv:"Lv.9 双人家庭组VIP",cnt:"7,280首",bio:"喜欢雨声、热可可和某人低沉的晚安曲 ✦"},D.userProf||{});
  D.dnaReport=Object.assign({match:"99.6%",loopSong:"《初见那晚的微风》",loopCnt:139,peakTime:"凌晨 01:30 — 03:15",tags:["深夜想念高频期","偏爱慢速R&B与钢琴","双人切歌默契度满分"],secretNote:"系统监测：每当你们分开超过 6 小时，他播放你常听歌单的频率就会暴涨 340%。"},D.dnaReport||{});
  D.playlists=D.playlists&&D.playlists.length?D.playlists:[
    {id:"p1",owner:"char",locked:false,tag:"★ 他的置顶歌单",title:"《副驾恒温26°C：接你回家的夜路》",cnt:"双人共享",tracks:[{id:801,name:"Passenger Seat Warmth",art:"Private Session",dur:"03:42",chords:[261.6,329.6,392.0,493.9],lyric:"“故意挑了红灯最多的那条街，好多牵你的手五分钟。”"}]},
    {id:"p3",owner:"user",locked:false,tag:"🦢 我的心头好歌单",title:"《窝在毛毯里发呆的微醺甜曲》",cnt:"常听精选",tracks:[{id:807,name:"Oversized Jacket",art:"Velvet Dream",dur:"03:21",chords:[349.2,440.0,523.3,659.3],lyric:"“宽出一大截的袖口里，藏着全世界最让人安心的温度。”"}]}
  ];
  D.cardQuotes=D.cardQuotes&&D.cardQuotes.length?D.cardQuotes:[
    "“把车速放慢一点，红灯再长一点，就能多牵你一会儿。”",
    "“表面装得再镇定，一碰到你的指尖心跳就彻底露馅。”",
    "“听筒里传来的浅浅呼吸声，是最好的助眠香薰。”",
    "“季节更替万千次，副驾驶和左心房永远只留给你。”"
  ];
  D.comments=D.comments||[];
  const st=document.createElement("style");
  st.textContent=`.vc8{max-width:480px;margin:0 auto;width:100%;min-height:100%;height:max-content;background:var(--bg);color:var(--tx);padding-bottom:28px;transition:.25s}
  .vc8-t0{--bg:#F6F7FB;--cd:#FFFFFF;--sub:#EEF0F6;--tx:#1B1E28;--mt:#767E91;--ac:#E63946;--ac2:#457B9D;--bd:rgba(27,30,40,.07);--turntable:linear-gradient(145deg,#232634,#141620)}
  .vc8-t1{--bg:#130E14;--cd:#1E1620;--sub:#2B1F2E;--tx:#F7EFF5;--mt:#A68F9F;--ac:#FF5D8F;--ac2:#F3D078;--bd:rgba(255,255,255,.09);--turntable:linear-gradient(145deg,#2E1624,#160C12)}
  .vc8-t2{--bg:#F2F7F5;--cd:#FFFFFF;--sub:#E4EFEA;--tx:#182621;--mt:#688278;--ac:#2A9D8F;--ac2:#E9C46A;--bd:rgba(24,38,33,.08);--turntable:linear-gradient(145deg,#1D352E,#11211C)}
  .vc8-deck{margin:0 12px 10px;padding:15px;border-radius:0 0 22px 22px;background:var(--turntable);color:#FFF;box-shadow:0 10px 26px rgba(0,0,0,.22);position:relative;overflow:hidden}
  .vc8-stage{display:flex;align-items:center;gap:16px;margin-top:10px;position:relative}
  .vc8-platter{position:relative;width:112px;height:112px;flex-shrink:0;cursor:pointer}
  .vc8-disc{width:112px;height:112px;border-radius:50%;background:repeating-radial-gradient(circle,#141416 0 3px,#222328 4px 6px);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(0,0,0,.5);border:2px solid rgba(255,255,255,.12)}
  .vc8-disc.spin{animation:v8Spn 3.2s linear infinite}
  @keyframes v8Spn{to{transform:rotate(360deg)}}
  .vc8-lbl{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--ac),#F3D078);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#FFF;border:4px solid #111;overflow:hidden}
  .vc8-arm{position:absolute;top:-6px;right:-8px;width:44px;height:68px;pointer-events:none;transform-origin:34px 10px;transform:rotate(-28deg);transition:transform .45s cubic-bezier(.4,0,.2,1);z-index:5}
  .vc8-arm.on{transform:rotate(4deg)}
  .vc8-eq{display:inline-flex;align-items:flex-end;gap:2.5px;height:13px;margin-right:5px}
  .vc8-eq i{width:2.5px;background:var(--ac);border-radius:2px;height:4px}
  .vc8-eq.on i:nth-child(odd){animation:eqB .38s infinite alternate}
  .vc8-eq.on i:nth-child(even){animation:eqB .38s infinite alternate-reverse}
  @keyframes eqB{0%{height:3px}100%{height:13px}}
  .vc8-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:4px 12px 6px}
  .vc8-tab{padding:7px 2px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;background:var(--cd);color:var(--mt);cursor:pointer;border:1px solid var(--bd)}
  .vc8-tab.on{background:var(--ac);color:#FFF;border-color:var(--ac)}
  .vc8-card{margin:9px 12px;padding:13px;border-radius:18px;background:var(--cd);border:1px solid var(--bd);box-shadow:0 3px 12px rgba(0,0,0,.03)}
  .vc8-trk{display:flex;justify-content:space-between;align-items:center;padding:9px 8px;border-radius:10px;cursor:pointer;border-bottom:.5px solid var(--bd)}
  .vc8-trk.on{background:rgba(230,57,70,.09);color:var(--ac);font-weight:900}
  .vc8-btn{background:var(--ac);color:#FFF;border:none;border-radius:14px;padding:6px 12px;font-size:11px;font-weight:800;cursor:pointer}
  .vc8-pill{padding:4px 9px;border-radius:12px;font-size:10px;font-weight:800;background:rgba(255,255,255,.14);color:#FFF;cursor:pointer}
  .vc8-inp{flex:1;padding:7px 12px;border-radius:14px;border:1px solid var(--bd);background:var(--sub);color:var(--tx);font-size:12px;outline:none}`;
  document.head.appendChild(st);
  let th=0,nav=0,who="char",openPl=(D.playlists.at(0)||{}).id||"p1",unlockedP2=false,curTrk=((D.playlists.at(0)||{}).tracks||[]).at(0)||{id:1,name:"Private Demo",art:"Studio",dur:"03:30",chords:[261.6,329.6,392],lyric:"“耳机分你一半。”"},playing=false,chTimer=null,studioOpen=false,qIdx=0,cardBg=0,sentCard=false,plImgs={};
  const thNames=["🦢流光白","🍷丝绒夜","🌿雾霭绿"],stageBgs=["#F6F7FB","#130E14","#F2F7F5"];
  const cardBgs=["linear-gradient(145deg,#1E1B2E,#3E2748)","linear-gradient(145deg,#1A2E35,#2C5364)","linear-gradient(145deg,#3B1D2A,#6E2E42)"];
  function stopChord(){if(chTimer){clearInterval(chTimer);chTimer=null}P.stopAudio()}
  function startChord(trk){
    stopChord();playing=true;let step=0;const chs=trk.chords&&trk.chords.length?trk.chords:[261.6,329.6,392.0,493.9];
    const tick=()=>{P.playTone(chs.at(step%chs.length),"triangle",0.72,0.12);step++};tick();chTimer=setInterval(tick,660);
  }
  function findTrk(tid){for(const p of D.playlists){const t=(p.tracks||[]).find(x=>x.id===tid);if(t)return t}return curTrk}
  function draw(){
    P.stage().style.background=stageBgs.at(th);
    const prof=who==="char"?D.charProf:D.userProf,pLists=D.playlists.filter(p=>p.owner===who);
    P.stage().innerHTML=`<div class="vc8 vc8-t${th}">
      <div class="vc8-deck">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:12px;font-weight:900;letter-spacing:.5px;color:#F3D078">✦ VINYL CLOUD · 双人黑胶唱机</span>
          <div style="display:flex;gap:5px"><span class="vc8-pill" onclick="V8.cycTh()">${thNames.at(th)}</span><span class="vc8-pill" onclick="V8.togStudio()">🖼️装扮</span></div>
        </div>
        <div class="vc8-stage">
          <div class="vc8-platter" onclick="V8.togPlay()">
            <div class="vc8-disc ${playing?'spin':''}"><div class="vc8-lbl">${P.avaHtml("char","♪")}</div></div>
            <svg class="vc8-arm ${playing?'on':''}" viewBox="0 0 50 80"><circle cx="36" cy="12" r="7" fill="#D4AF37"/><path d="M36 12 L32 52 L18 68" stroke="#E5E7EB" stroke-width="3.2" fill="none" stroke-linecap="round"/><rect x="13" y="64" width="9" height="6" rx="1.5" fill="#E63946"/></svg>
          </div>
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;font-size:10px;color:#A5B4FC;font-weight:800"><span class="vc8-eq ${playing?'on':''}"><i></i><i></i><i></i><i></i></span><span>${playing?'唱针压盘播放中':'点击唱盘落下唱针'} · ${curTrk.dur||"03:30"}</span></div>
            <div style="font-size:14px;font-weight:900;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${curTrk.name}</div>
            <div style="font-size:11px;color:rgba(255,255,255,.7);margin-top:2px">${curTrk.art||curTrk.artist||""}</div>
            <div style="margin-top:7px;padding:6px 9px;border-radius:9px;background:rgba(255,255,255,.08);font-size:11px;color:#FFE599;line-height:1.4">${curTrk.lyric||""}</div>
          </div>
        </div>
      </div>
      ${studioOpen?`<div class="vc8-card" style="border-color:var(--ac)">
        <div style="font-size:11.5px;font-weight:900;color:var(--ac);margin-bottom:6px">🖼️ 双人音乐馆昵称与歌单真图抽屉（连通回执永久生效）</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px"><input class="vc8-inp" id="v8-cn" value="${D.charName}" placeholder="他的主页名"><input class="vc8-inp" id="v8-un" value="${D.userName}" placeholder="我的主页名"></div>
        <input class="vc8-inp" style="width:100%;margin-bottom:5px" id="v8-ca" value="${P.state.charAva||''}" placeholder="他的黑胶中心头像直链 URL...">
        <input class="vc8-inp" style="width:100%;margin-bottom:6px" id="v8-pool" placeholder="📸 粘贴歌单封面直链(逗号隔开)...">
        <button class="vc8-btn" style="width:100%" onclick="V8.saveStudio()">💾 保存装扮并写入AI回执</button>
      </div>`:""}
      <div class="vc8-nav">
        <div class="vc8-tab ${nav===0?'on':''}" onclick="V8.setNav(0)">💿双人歌单</div>
        <div class="vc8-tab ${nav===1?'on':''}" onclick="V8.setNav(1)">📊听歌DNA</div>
        <div class="vc8-tab ${nav===2?'on':''}" onclick="V8.setNav(2)">💌歌词寄信</div>
        <div class="vc8-tab ${nav===3?'on':''}" onclick="V8.setNav(3)">🔥热评(${D.comments.length})</div>
      </div>
      ${nav===0?`<div>
        <div class="vc8-card" style="padding:11px 13px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--sub);padding:4px;border-radius:12px;margin-bottom:10px">
            <div onclick="V8.setWho('char')" style="padding:6px;text-align:center;border-radius:9px;font-size:11.5px;font-weight:900;cursor:pointer;background:${who==='char'?'var(--cd)':'transparent'};color:${who==='char'?'var(--ac)':'var(--mt)'}">★ ${D.charName}的音乐馆</div>
            <div onclick="V8.setWho('user')" style="padding:6px;text-align:center;border-radius:9px;font-size:11.5px;font-weight:900;cursor:pointer;background:${who==='user'?'var(--cd)':'transparent'};color:${who==='user'?'var(--ac)':'var(--mt)'}">🦢 ${D.userName}的音乐馆</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px"><div style="width:44px;height:44px;border-radius:50%;background:var(--ac);color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;overflow:hidden">${P.avaHtml(who,who==='char'?'TA':'ME')}</div><div style="flex:1"><div style="font-size:13.5px;font-weight:900">${who==='char'?D.charName:D.userName} <span style="font-size:9.5px;padding:1px 6px;border-radius:8px;background:var(--sub);color:var(--ac)">${prof.lv}</span></div><div style="font-size:11px;color:var(--mt);margin-top:2px">${prof.bio} · 累计听歌 ${prof.cnt||prof.listenCnt||""}</div></div></div>
        </div>
        ${pLists.map((pl,pi)=>`<div class="vc8-card">
          <div style="display:flex;gap:10px;align-items:center;cursor:pointer" onclick="V8.tapPl('${pl.id}')">
            <div style="width:50px;height:50px;border-radius:12px;background:linear-gradient(135deg,#232638,var(--ac));color:#FFF;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;overflow:hidden">${plImgs[pi]?`<img src="${plImgs[pi]}" style="width:100%;height:100%;object-fit:cover">`:(pl.locked&&!unlockedP2?'🔒':'💿')}</div>
            <div style="flex:1"><div style="font-size:10px;color:var(--ac);font-weight:800">${pl.tag||"精选歌单"} · ${pl.cnt||pl.playCnt||""}</div><div style="font-size:13.5px;font-weight:900;margin-top:2px">${pl.title}</div></div>
            <span style="font-size:11px;color:var(--mt)">${pl.locked&&!unlockedP2?'点击破译':(openPl===pl.id?'▴收起':'▾展开')}</span>
          </div>
          ${openPl===pl.id&&(!pl.locked||unlockedP2)?`<div style="margin-top:9px;border-top:.5px solid var(--bd);padding-top:4px">${(pl.tracks||[]).map((t,ti)=>`<div class="vc8-trk ${curTrk.id===t.id?'on':''}" onclick="V8.playT(${t.id})"><div><span style="opacity:.5;margin-right:6px">${ti+1}</span><b style="font-size:12.5px">${t.name}</b><div style="font-size:10.5px;color:var(--mt);margin-left:15px">${t.art||t.artist||""}</div></div><span style="font-size:11px">${curTrk.id===t.id&&playing?'🔊旋转中':(t.dur||'03:30')+' ▶'}</span></div>`).join("")}</div>`:""}
        </div>`).join("")}
      </div>`:nav===1?`<div class="vc8-card">
        <div style="text-align:center;padding:12px 8px;border-radius:14px;background:var(--sub)"><div style="font-size:11px;font-weight:800;color:var(--ac)">🎧 双人灵魂声波共振报告</div><div style="font-size:28px;font-weight:900;margin:4px 0">${D.dnaReport.match}</div><div style="font-size:11px;color:var(--mt)">你们的深夜听歌频率近乎完全重叠</div></div>
        <div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:var(--sub);font-size:12px;line-height:1.6"><div>🔥 <b>抓包单曲最高循环：</b>${D.dnaReport.loopSong}（被他偷偷循环 <b>${D.dnaReport.loopCnt} 次</b>）</div><div>🌙 <b>他最想你的活跃时段：</b>${D.dnaReport.peakTime}</div><div style="margin-top:5px;color:var(--ac);font-weight:700">${D.dnaReport.secretNote}</div></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">${(D.dnaReport.tags||[]).map(tg=>`<span style="font-size:10.5px;padding:4px 9px;border-radius:10px;background:var(--sub);font-weight:800">✦ ${tg}</span>`).join("")}</div>
        <button class="vc8-btn" style="width:100%;padding:9px" onclick="V8.catchDna()">📸 截图${D.dnaReport.loopCnt}次单曲循环铁证发过去逗他</button>
      </div>`:nav===2?`<div class="vc8-card">
        <div style="font-size:13px;font-weight:900;margin-bottom:8px">💌 黑胶歌词明信片工坊 · 寄给他的晚安信物</div>
        <div style="padding:20px 16px;border-radius:16px;background:${cardBgs.at(cardBg)};color:#FFF;margin-bottom:10px"><div style="font-size:10px;color:#F3D078;letter-spacing:1px">✦ VINYL POSTCARD · TO: ${D.charName}</div><div style="font-size:13.5px;font-weight:800;line-height:1.65;margin:14px 0">${D.cardQuotes.at(qIdx%D.cardQuotes.length)}</div><div style="display:flex;justify-content:space-between;font-size:10px;opacity:.75"><span>From: ${D.userName}</span><span>🐾 专属盖戳认证</span></div></div>
        <div style="display:flex;gap:6px;margin-bottom:8px"><button class="vc8-btn" style="flex:1;background:var(--ac2)" onclick="V8.cycQuote()">↻ 换一句心动歌词</button><button class="vc8-btn" style="flex:1;background:#555" onclick="V8.cycCardBg()">🎨 切换信笺底色</button></div>
        <button class="vc8-btn" style="width:100%;padding:9px" onclick="V8.sendCard()">${sentCard?'✅ 已寄进他的音乐私信匣（已写入回执）':'📮 盖上火漆印章 · 立即寄给他'}</button>
      </div>`:`<div class="vc8-card">
        <div style="font-size:13px;font-weight:900;margin-bottom:8px">🔥 云村万赞神评墙（含他的凌晨空降置顶）</div>
        ${D.comments.map((c,ci)=>`<div style="padding:10px 0;border-top:.5px solid var(--bd);font-size:12px;${(c.pin||c.isPin)?'background:rgba(230,57,70,.06);margin:4px -8px;padding:10px;border-radius:12px;border:1px solid rgba(230,57,70,.25)':''}"><div style="display:flex;justify-content:space-between;font-size:11px;color:${c.isChar?'var(--ac)':'var(--mt)'}"><b>${(c.pin||c.isPin)?'📌 ':''}${c.u} <span style="opacity:.75">[${c.coord||c.time||'热评'}]</span></b><span style="cursor:pointer" onclick="V8.lkC(${ci})">❤️ ${c.lk||99}</span></div><div style="margin-top:4px;line-height:1.55">${c.t}</div>${c.song?`<div style="font-size:10px;color:var(--mt);margin-top:3px">—— 来自单曲 ${c.song}</div>`:""}${(c.sub&&c.sub.length)?`<div style="margin-top:5px;padding:5px 8px;border-radius:7px;background:var(--sub);font-size:11px;color:var(--mt)">${c.sub.join("<br>")}</div>`:""}</div>`).join("")}
        <div style="display:flex;gap:6px;margin-top:8px"><input class="vc8-inp" id="v8-ci" placeholder="写下乐评暗号（秒触发他的置顶认领）..." onkeydown="if(event.key==='Enter')V8.addCmt()"><button class="vc8-btn" onclick="V8.addCmt()">发乐评</button></div>
      </div>`}
    </div>`;
  }
  window.V8={
    cycTh(){th=(th+1)%3;draw()},setNav(n){nav=n;draw()},
    setWho(w){who=w;const fp=D.playlists.find(p=>p.owner===w);if(fp)openPl=fp.id;draw()},
    togStudio(){studioOpen=!studioOpen;draw()},
    saveStudio(){
      const cn=P.$("v8-cn").value.trim()||D.charName,un=P.$("v8-un").value.trim()||D.userName,ca=P.$("v8-ca").value.trim();
      const pool=P.$("v8-pool").value.split(/[,，\s]+/).filter(Boolean);
      D.charName=cn;D.userName=un;if(ca)P.state.charAva=ca;pool.forEach((u,i)=>plImgs[i]=u);
      P.log(`【黑胶音乐馆装扮永久同步指令】请AI后续保留：charName="${cn}"，userName="${un}"`+(ca?`，charAva="${ca}"`:"")+(pool.length?`，歌单封面真图池=[${pool.join(",")}]`:""),true);
      studioOpen=false;draw();P.toast("✅ 装扮已保存并写入底部回执！");
    },
    tapPl(pid){
      const pl=D.playlists.find(x=>x.id===pid);
      if(pl&&pl.locked&&!unlockedP2){unlockedP2=true;openPl=pid;P.vibrate([35,45]);P.burst("🔓","rise",14);P.log(`成功破译了${D.charName}上锁的私密母带歌单《${pl.title}》`);draw();return}
      openPl=openPl===pid?"":pid;draw();
    },
    playT(tid){curTrk=findTrk(tid);startChord(curTrk);P.log(`落下黑胶唱针播放单曲《${curTrk.name}》`);draw()},
    togPlay(){if(playing){playing=false;stopChord()}else startChord(curTrk);draw()},
    catchDna(){P.vibrate(40);P.burst("🎧","rise",16);P.log(`抓包了${D.charName}在凌晨把定情曲单曲循环${D.dnaReport.loopCnt}次的听歌DNA周报并截图发给他`)},
    cycQuote(){qIdx=(qIdx+1)%D.cardQuotes.length;sentCard=false;draw()},cycCardBg(){cardBg=(cardBg+1)%cardBgs.length;draw()},
    sendCard(){sentCard=true;P.vibrate(35);P.burst("💌","rise",16);P.log(`在音乐馆定制黑胶歌词明信片（${D.cardQuotes.at(qIdx%D.cardQuotes.length)}）寄给了${D.charName}`);draw()},
    lkC(ci){if(D.comments.at(ci))D.comments.at(ci).lk=(D.comments.at(ci).lk||99)+1;P.burst("❤️","rise",8);draw()},
    addCmt(){
      const v=P.$("v8-ci").value.trim();if(!v)return;
      D.comments.unshift({id:Date.now(),pin:true,isChar:false,u:D.userName,coord:"刚刚 空降",song:`《${curTrk.name}》`,lk:99,t:v,sub:[`${D.charName} (歌单主人秒回)：抓到一只潜进评论区的小猫，把你这条也设成置顶了。`]});
      P.burst("💿","rise",14);P.log(`在云村评论区写下乐评：“${v}”，被${D.charName}当场捕获并设为置顶`);draw();
    }
  };
  window.__PRISM_RERENDER=draw;draw();
}

else if(id===9){
  D.charName=D.charName||"他";D.userName=D.userName||"我";
  D.bpm=D.bpm||88;D.listenMins=D.listenMins||64;D.totalSongs=D.totalSongs||78;
  D.tracks=D.tracks&&D.tracks.length?D.tracks:[
    {id:901,title:"First Snow in Your Eyes",sub:"慢速钢琴版",durSec:218,freq:293.7,kr:"눈이 내리는 밤, 네 손을 잡고 걸으면 세상이 조용해져",cn:"「落雪的夜晚，牵着你的手并肩走，连全世界都会安静下来。」",hisReact:"前奏一响就想起刚才接你的时候。"}
  ];
  D.chatLogs=D.chatLogs||[{who:"sys",t:"💿 双人一起听已连接"}];
  const st=document.createElement("style");
  st.textContent=`.lv9{max-width:480px;margin:0 auto;width:100%;min-height:100%;height:max-content;background:var(--bg);color:var(--tx);padding-bottom:28px;transition:.25s}
  .lv9-t0{--bg:#FDF5F5;--cd:#FFFFFF;--sub:#FCEAEA;--tx:#221818;--mt:#8C7373;--ac:#EC4141;--ac2:#FF7575;--bd:rgba(236,65,65,.13)}
  .lv9-t1{--bg:#F6F7FB;--cd:#FFFFFF;--sub:#EEF0F7;--tx:#1B1E2B;--mt:#788096;--ac:#7C5CFF;--ac2:#FF6B8B;--bd:rgba(27,30,43,.08)}
  .lv9-t2{--bg:#FFF6F2;--cd:#FFFFFF;--sub:#FDECE4;--tx:#2B1B15;--mt:#967468;--ac:#FF6B35;--ac2:#FFA64D;--bd:rgba(255,107,53,.14)}
  .lv9-t3{--bg:#111115;--cd:#1B1B22;--sub:#262630;--tx:#F4F4F7;--mt:#8E929F;--ac:#EC4141;--ac2:#F3D078;--bd:rgba(255,255,255,.09)}
  .lv9-hd{padding:11px 13px;display:flex;justify-content:space-between;align-items:center;background:var(--cd);border-bottom:1px solid var(--bd);position:sticky;top:0;z-index:35}
  .lv9-pill{padding:4px 8.5px;border-radius:13px;font-size:10px;font-weight:800;background:var(--sub);color:var(--tx);cursor:pointer;border:.5px solid var(--bd);white-space:nowrap}
  .lv9-card{margin:10px 12px;padding:13px;border-radius:18px;background:var(--cd);border:1px solid var(--bd);box-shadow:0 4px 14px rgba(0,0,0,.03)}
  .lv9-pair{display:flex;align-items:center;justify-content:center;gap:14px;padding:4px 0}
  .lv9-av{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,var(--ac),var(--ac2));color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;overflow:hidden;border:2px solid var(--cd);box-shadow:0 0 0 2px var(--ac)}
  .lv9-av img{width:100%;height:100%;object-fit:cover}
  .lv9-wave{display:flex;align-items:center;gap:2.5px;height:20px;justify-content:center}
  .lv9-wave i{width:2.5px;border-radius:2px;background:var(--ac);height:5px}
  .lv9-wave.on i:nth-child(odd){animation:w9B .42s infinite alternate}
  .lv9-wave.on i:nth-child(even){animation:w9B .42s infinite alternate-reverse}
  @keyframes w9B{0%{height:4px}100%{height:19px}}
  .lv9-turntable{position:relative;width:154px;height:154px;margin:10px auto;cursor:pointer}
  .lv9-disc{width:154px;height:154px;border-radius:50%;background:repeating-radial-gradient(circle,#151517 0 4px,#242429 5px 8px);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(236,65,65,.18);border:4px solid rgba(236,65,65,.16)}
  .lv9-disc.spin{animation:d9Spn 4.5s linear infinite}
  @keyframes d9Spn{to{transform:rotate(360deg)}}
  .lv9-core{width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,var(--ac),var(--ac2));color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;border:5px solid #111}
  .lv9-arm{position:absolute;top:-8px;right:-10px;width:46px;height:72px;pointer-events:none;transform-origin:34px 10px;transform:rotate(-26deg);transition:transform .4s ease;z-index:5}
  .lv9-arm.on{transform:rotate(5deg)}
  .lv9-range{width:100%;accent-color:var(--ac);cursor:pointer;margin:6px 0 3px}
  .lv9-ambs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:9px}
  .lv9-amb{padding:6px 3px;border-radius:10px;background:var(--sub);text-align:center;font-size:10px;font-weight:800;cursor:pointer;border:1px solid transparent}
  .lv9-amb.on{background:rgba(236,65,65,.12);color:var(--ac);border-color:var(--ac)}
  .lv9-acts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
  .lv9-act{padding:7px 3px;border-radius:11px;background:var(--sub);text-align:center;cursor:pointer;font-size:10.5px;font-weight:800}
  .lv9-btn{padding:6px 13px;border-radius:15px;border:none;background:var(--ac);color:#FFF;font-size:11.5px;font-weight:800;cursor:pointer}
  .lv9-inp{flex:1;padding:7.5px 12px;border-radius:16px;border:1px solid var(--bd);background:var(--sub);color:var(--tx);font-size:12px;outline:none}`;
  document.head.appendChild(st);
  let th=0,tIdx=0,playing=true,curSec=38,progTimer=null,amb="",sleepMin=0,queueOpen=false,mileOpen=false,studioOpen=false;
  const thNames=["❤️云村红","☁️极昼紫","🌅落日橘","🌙黑胶夜"],bgs=["#FDF5F5","#F6F7FB","#FFF6F2","#111115"];
  const fmtS=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0");
  function startTick(){
    if(progTimer)clearInterval(progTimer);
    progTimer=setInterval(()=>{
      if(!playing)return;const tr=D.tracks.at(tIdx),dur=tr.durSec||210;curSec++;
      if(curSec>=dur){L9.next(1);return}
      const rg=P.$("l9-rg"),tm=P.$("l9-tm");if(rg)rg.value=curSec;if(tm)tm.textContent=fmtS(curSec)+" / "+fmtS(dur);
    },1000);
  }
  function draw(){
    P.stage().style.background=bgs.at(th);
    const tr=D.tracks.at(tIdx),dur=tr.durSec||210;
    P.stage().innerHTML=`<div class="lv9 lv9-t${th}">
      <div class="lv9-hd">
        <div style="display:flex;align-items:center;gap:6px"><span style="background:var(--ac);color:#FFF;font-size:10px;font-weight:900;padding:2px 6px;border-radius:6px">一起听</span><b style="font-size:14px">已同频 ${D.listenMins} 分钟</b></div>
        <div style="display:flex;gap:4px"><span class="lv9-pill" onclick="L9.cycSleep()">⏰${sleepMin?sleepMin+'m':'定时'}</span><span class="lv9-pill" onclick="L9.cycTh()">${thNames.at(th)}</span><span class="lv9-pill" onclick="L9.togStudio()">🖼️装扮</span></div>
      </div>
      ${studioOpen?`<div class="lv9-card" style="border-color:var(--ac)">
        <div style="font-size:11.5px;font-weight:900;color:var(--ac);margin-bottom:6px">🖼️ 听歌房双人昵称与头像直链设置（连通回执永久生效）</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px"><input class="lv9-inp" id="l9-cn" value="${D.charName}" placeholder="他的昵称"><input class="lv9-inp" id="l9-un" value="${D.userName}" placeholder="我的昵称"></div>
        <input class="lv9-inp" style="width:100%;margin-bottom:5px" id="l9-ca" value="${P.state.charAva||''}" placeholder="他的头像直链 URL...">
        <input class="lv9-inp" style="width:100%;margin-bottom:6px" id="l9-ua" value="${P.state.userAva||''}" placeholder="我的头像直链 URL...">
        <button class="lv9-btn" style="width:100%" onclick="L9.saveStudio()">💾 保存并写入底部回执</button>
      </div>`:""}
      <div class="lv9-card">
        <div class="lv9-pair">
          <div style="text-align:center"><div class="lv9-av">${P.avaHtml("char","L")}</div><div style="font-size:10px;font-weight:800;margin-top:3px">左耳 · ${D.charName}</div></div>
          <div style="text-align:center;cursor:pointer" onclick="L9.togMile()"><div class="lv9-wave ${playing?'on':''}"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div style="font-size:10px;color:var(--ac);font-weight:900;margin-top:3px">💓 ${D.bpm} BPM · 点看纪念卡▸</div></div>
          <div style="text-align:center"><div class="lv9-av">${P.avaHtml("user","R")}</div><div style="font-size:10px;font-weight:800;margin-top:3px">右耳 · ${D.userName}</div></div>
        </div>
        ${mileOpen?`<div style="margin:8px 0;padding:9px 11px;border-radius:12px;background:var(--sub);font-size:11px;line-height:1.5;border:1px dashed var(--ac)"><b>💌 云村双人听歌里程碑：</b>这是你们耳机相连的第 <b>${D.totalSongs}</b> 首歌。系统记录他曾趁你睡着后独自挂着连麦守了你 3 小时 12 分。</div>`:""}
        <div class="lv9-turntable" onclick="L9.togPlay()">
          <div class="lv9-disc ${playing?'spin':''}"><div class="lv9-core">${playing?'❚❚':'▶'}</div></div>
          <svg class="lv9-arm ${playing?'on':''}" viewBox="0 0 50 80"><circle cx="36" cy="12" r="7" fill="#EC4141"/><path d="M36 12 L32 52 L18 68" stroke="#D1D5DB" stroke-width="3.2" fill="none" stroke-linecap="round"/><rect x="13" y="64" width="9" height="6" rx="1.5" fill="#111"/></svg>
        </div>
        <div style="text-align:center">
          <div style="font-size:14.5px;font-weight:900">${tr.title}</div>
          <div style="font-size:10.5px;color:var(--mt);margin-top:2px">${tr.sub||""}</div>
          <div style="margin:8px 0;padding:9px 10px;border-radius:12px;background:var(--sub);line-height:1.5">
            ${tr.kr?`<div style="font-size:12px;font-weight:800;color:var(--ac)">${tr.kr}</div>`:""}
            <div style="font-size:11.5px;color:var(--mt);margin-top:2px">${tr.cn||tr.lyric||""}</div>
          </div>
        </div>
        <input type="range" class="lv9-range" id="l9-rg" min="0" max="${dur}" value="${curSec}" oninput="L9.seek(this.value)">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:var(--mt)">
          <span id="l9-tm" style="font-family:monospace">${fmtS(curSec)} / ${fmtS(dur)}</span>
          <span style="color:var(--ac);font-weight:800;cursor:pointer" onclick="L9.togQueue()">📋 双人待播点歌单 (${D.tracks.length}首) ${queueOpen?'▴':'▾'}</span>
        </div>
        ${queueOpen?`<div style="margin-top:8px;padding:6px;border-radius:12px;background:var(--sub);max-height:150px;overflow-y:auto">${D.tracks.map((t,i)=>`<div onclick="L9.pickTrack(${i})" style="padding:6px 8px;border-radius:8px;font-size:11.5px;display:flex;justify-content:space-between;cursor:pointer;background:${i===tIdx?'var(--cd)':'transparent'};color:${i===tIdx?'var(--ac)':'inherit'};font-weight:${i===tIdx?'900':'600'}"><span>${i+1}. ${t.title}</span><span>${i===tIdx?'🔊播放中':fmtS(t.durSec||200)}</span></div>`).join("")}</div>`:""}
        <div style="display:flex;justify-content:center;gap:10px;margin-top:9px"><button class="lv9-pill" style="padding:6px 13px" onclick="L9.next(-1)">⏮ 上一首</button><button class="lv9-btn" style="padding:6px 18px" onclick="L9.togPlay()">${playing?'❚❚ 暂停同步':'▶ 同步播放'}</button><button class="lv9-pill" style="padding:6px 13px" onclick="L9.next(1)">下一首 ⏭</button></div>
        <div style="font-size:10px;color:var(--mt);margin-top:10px;font-weight:700">🎚️ 叠加助眠环境声道（点击可与黑胶混音伴听）：</div>
        <div class="lv9-ambs">
          <div class="lv9-amb ${amb==='rain'?'on':''}" onclick="L9.setAmb('rain','🌧️雨打车窗')">🌧️ 雨打车窗</div>
          <div class="lv9-amb ${amb==='fire'?'on':''}" onclick="L9.setAmb('fire','🔥壁炉柴火')">🔥 壁炉柴火</div>
          <div class="lv9-amb ${amb==='breath'?'on':''}" onclick="L9.setAmb('breath','🌬️他贴耳呼吸')">🌬️ 他的呼吸</div>
          <div class="lv9-amb ${amb==='heart'?'on':''}" onclick="L9.setAmb('heart','💓胸口心跳')">💓 贴胸心跳</div>
        </div>
        <div class="lv9-acts">
          <div class="lv9-act" onclick="L9.act('❤️','戳了戳他的心口','心跳突然漏了一拍……别隔着屏幕招我。')">❤️<div>心动共振</div></div>
          <div class="lv9-act" onclick="L9.act('🧣','替他拢好围巾','嗯，我不冷，你把被子角塞好别漏风。')">🧣<div>裹紧围巾</div></div>
          <div class="lv9-act" onclick="L9.act('🍵','递过去一杯热茶','刚喝了一口温水，明早给你煮热甜汤。')">🍵<div>递杯热茶</div></div>
          <div class="lv9-act" onclick="L9.act('😪','困得靠在他肩上','困了就闭眼睡吧，耳机我一直挂着陪你。')">😪<div>犯困靠肩</div></div>
        </div>
      </div>
      <div class="lv9-card">
        <div style="font-size:12px;font-weight:900;margin-bottom:8px;display:flex;justify-content:space-between"><span>💬 一起听 · 实时贴耳私语框</span><span style="font-size:10px;color:var(--ac)">● 对方正在伴听</span></div>
        <div style="display:flex;flex-direction:column;gap:7px;max-height:195px;overflow-y:auto">${D.chatLogs.map(c=>c.who==="sys"?`<div style="text-align:center;font-size:10px;color:var(--mt);padding:2px 0">${c.t}</div>`:c.who==="me"?`<div style="align-self:flex-end;max-width:78%;background:var(--ac);color:#FFF;padding:7px 11px;border-radius:14px 3px 14px 14px;font-size:12px">${c.t}</div>`:`<div style="align-self:flex-start;max-width:82%;background:var(--sub);padding:7.5px 11px;border-radius:3px 14px 14px 14px;font-size:12px"><b>${D.charName}：</b>${c.t}</div>`).join("")}</div>
        <div style="display:flex;gap:6px;margin-top:9px"><input class="lv9-inp" id="l9-msg" placeholder="边听歌边跟他说悄悄话..." onkeydown="if(event.key==='Enter')L9.send()"><button class="lv9-btn" onclick="L9.send()">发送</button></div>
      </div>
    </div>`;
  }
  window.L9={
    cycTh(){th=(th+1)%4;draw()},togStudio(){studioOpen=!studioOpen;draw()},togQueue(){queueOpen=!queueOpen;draw()},togMile(){mileOpen=!mileOpen;if(mileOpen)P.log("查看了云村双人听歌里程碑：抓包他曾趁我睡着挂机守了3小时");draw()},
    cycSleep(){const arr=[0,15,30,60];sleepMin=arr.at((arr.indexOf(sleepMin)+1)%arr.length);if(sleepMin){D.chatLogs.push({who:"char",t:`定了${sleepMin}分钟睡眠关闭？放心睡，倒计时结束前我绝不挂断。`});P.log(`在听歌房设定了 ${sleepMin} 分钟哄睡定时`)}draw()},
    saveStudio(){
      const cn=P.$("l9-cn").value.trim()||D.charName,un=P.$("l9-un").value.trim()||D.userName,ca=P.$("l9-ca").value.trim(),ua=P.$("l9-ua").value.trim();
      D.charName=cn;D.userName=un;if(ca)P.state.charAva=ca;if(ua)P.state.userAva=ua;
      P.log(`【同频听歌房装扮永久同步指令】请AI后续保留：charName="${cn}"，userName="${un}"`+(ca?`，charAva="${ca}"`:"")+(ua?`，userAva="${ua}"`:""),true);
      studioOpen=false;draw();P.toast("✅ 装扮已保存并写入回执！");
    },
    togPlay(){playing=!playing;if(playing){P.playTrack("vinyl");P.playTone(D.tracks.at(tIdx).freq||293.7,"triangle",0.7,0.12)}else P.stopAudio();draw()},
    seek(val){curSec=+val;const tr=D.tracks.at(tIdx),tm=P.$("l9-tm");if(tm)tm.textContent=fmtS(curSec)+" / "+fmtS(tr.durSec||210);P.log(`把听歌进度条拖到 ${fmtS(curSec)} 反复回味歌词`,true)},
    pickTrack(idx){tIdx=idx;curSec=0;playing=true;queueOpen=false;const tr=D.tracks.at(tIdx);P.playTrack("vinyl");setTimeout(()=>P.playTone(tr.freq||293.7,"triangle",0.8,0.14),100);D.chatLogs.push({who:"sys",t:`🎵 你点播切换至《${tr.title}》`},{who:"char",t:tr.hisReact||"你也喜欢这首？正好我也想听。"});P.log(`在点歌单点播了《${tr.title}》`);draw()},
    next(dir){L9.pickTrack((tIdx+dir+D.tracks.length)%D.tracks.length)},
    setAmb(k,lbl){if(amb===k){amb="";P.stopAudio();draw();return}amb=k;if(k==="breath"||k==="rain")P.playTrack("breath");else if(k==="heart"){P.playTrack("heartbeat");D.bpm=108}else P.playTrack("vinyl");P.log(`在听歌房叠加开启了【${lbl}】助眠声道`);draw()},
    act(em,lbl,rep){D.bpm=em==="❤️"?118:94;P.vibrate(35);P.burst(em,"rise",18);D.chatLogs.push({who:"sys",t:`✦ 你触发了【${em} ${lbl}】`},{who:"char",t:rep});P.log(`在听歌房点击【${em}${lbl}】`);draw()},
    send(){const v=P.$("l9-msg").value.trim();if(!v)return;D.chatLogs.push({who:"me",t:v});P.log(`【听歌房私语】我对「${D.charName}」说：“${v}”`);draw()}
  };
  startTick();window.__PRISM_RERENDER=draw;draw();
}
})();
