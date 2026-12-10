window.PRISM_V7 = window.PRISM_V7 || {};

window.PRISM_V7[37] = function(P, D) {
  const cName = D.charName || "他";
  const uName = D.userName || "你";
  const gIcon = D.ghostEmoji || "👻";
  const gNick = D.ghostNick || cName;
  const cCity = D.charCity || "屏幕内侧结界";
  const cWea = D.charWeather || "微凉 13°C";
  const uCity = D.userCity || "当前所在空间";
  const uWea = D.userWeather || "室温 22°C";

  const sceneDesc = D.sceneDesc || `白天的光线太亮，${cName} 正懒洋洋地支着长腿坐在你的状态栏下方，修长微凉的手指贴在钢化膜内侧，一眨不眨地仰视着正拿着手机的你。`;
  const initWhisper = D.initWhisper || `“${uName}，把手贴过来吧，哪怕隔着一层冰冷的屏幕玻璃，我也想握住你的温度。”`;
  const touchReply = D.touchLine || `❄️ 手机轻微一震，${cName} 冰凉的指腹隔着玻璃扣住了你的指尖：“抓到你了，别松手。”`;
  const steamReply = D.fogLine || `💨 水雾浮现他反手写下的字迹：「${uName}，天一黑我就立刻出来抱紧你 ♡」`;
  const shakeReply = D.shakeLine || `😵‍💫 “喂！别晃了，再晃要把我摇晕过去了！！”`;
  const grabReply = D.grabLine || `[系统震动：你伸手按住光标抢键盘，他的冷白鬼手直接从屏幕里浮出半寸，反握住你的大拇指！]\n${gNick}：别松手……就这样再贴一会儿。`;

  let curTab = "glass", pwr = D.initPower || 89, toastTimer = null, audioCtx = null;
  function parseArr(s){ return String(s).split(",").map(Number); }
  function logP(txt){ if (P && P.log) P.log(txt, false); }

  const GHOST_MEMOS = (Array.isArray(D.ghostMemos) && D.ghostMemos.length) ? D.ghostMemos : [
    `${uName}，把窗户关小点。风那么凉还穿这么薄，我从前置摄像头里全看见了。`,
    `刚才你的视线在别人照片上停了三秒，我已经钻进你手机内存里偷偷删掉了。`,
    `白天出不去，你至少把手指贴在屏幕上陪我待会儿。好无聊，想抱你。`
  ];
  let mIdx = 0;

  const LOCKED_APPS = (Array.isArray(D.lockedApps) && D.lockedApps.length) ? D.lockedApps : [
    { id: 1, name: "🌟 娱乐看帅哥软件 & 收藏夹", desc: `已被 [${gNick}] 用阴气贴上封条锁死，禁止对着别人犯花痴`, locked: true },
    { id: 2, name: `📱 ${uName} 的手机锁屏壁纸`, desc: `他刚从系统底层把你的壁纸自动篡改成了『${cName} 专属领地』手写字`, locked: true },
    { id: 3, name: "🍵 同城热饮闪送 App", desc: "他刚操纵你的免密支付，给你点了一杯温热的燕麦红枣热牛乳（备注：不许加冰）", locked: false },
    { id: 4, name: "👁️ 前置摄像头 24h 凝视权限", desc: `处于「${cName} 在屏幕里面托着下巴目不转睛看你」常开状态`, locked: true }
  ];

  const ALBUM_ITEMS = (Array.isArray(D.albumDoodles) && D.albumDoodles.length) ? D.albumDoodles : [
    { icon: "🎨🧣", title: `${uName} 的露肩自拍`, sub: "鬼手涂鸦：锁骨被画上厚毛衣与围巾+『怕你着凉』", toast: `👻 <b>${gNick}</b>：“穿这么薄拍照不冷吗？我给你画了件毛衣把锁骨严严实实盖住了。”`, hot: false },
    { icon: "🎤💢", title: "相册里存的其他男星照", sub: `鬼手涂鸦：脸被涂花，写着「只准看 ${cName}」`, toast: `🍋 <b>手机震动发烫！</b>他醋意爆棚哼声：“你手机相册里只准存我一个人的脸！”`, hot: true }
  ];

  const css = `#prism-stage{padding-bottom:0!important;background:#0B0E11!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.h37-shell{width:100%;min-height:100%;background:radial-gradient(circle at 50% 22%,#18292B 0%,#0B0E11 78%);color:#EDF5F8;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;display:flex;flex-direction:column;position:relative;overflow:hidden;padding-bottom:130px;box-sizing:border-box}
.h37-shell.shaking{animation:realShake 0.55s cubic-bezier(.36,.07,.19,.97) both}
.h37-shell.buzzing{animation:hapticBuzz 0.18s linear 2}
@keyframes realShake{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}15%{transform:translate3d(-12px,-6px,0) rotate(-3deg)}30%{transform:translate3d(11px,5px,0) rotate(3deg)}45%{transform:translate3d(-10px,-4px,0) rotate(-2.5deg)}60%{transform:translate3d(9px,4px,0) rotate(2deg)}75%{transform:translate3d(-6px,-2px,0) rotate(-1deg)}}
@keyframes hapticBuzz{0%,100%{transform:translate(0,0)}25%{transform:translate(-2.5px,1.5px)}50%{transform:translate(2.5px,-1.5px)}75%{transform:translate(-2px,-1px)}}
.chrono-bar{padding:8px 14px;background:rgba(8,10,13,0.95);border-bottom:0.5px solid rgba(127,200,184,0.22);display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:700;z-index:30}
.city-tag{background:rgba(127,200,184,0.12);color:#DDF5EE;padding:3px 8px;border-radius:10px;border:0.5px solid rgba(127,200,184,0.22)}
.sensor-bar{padding:6px 14px;background:rgba(15,20,24,0.95);border-bottom:0.5px solid rgba(127,200,184,0.22);display:flex;justify-content:space-between;align-items:center;font-size:10.5px;z-index:28}
.sensor-btn{background:linear-gradient(135deg,#7FC8B8,#4B8F80);color:#08100E;border:none;padding:3.5px 10px;border-radius:12px;font-size:10.5px;font-weight:800;cursor:pointer;box-shadow:0 0 10px rgba(127,200,184,0.35)}
.sensor-btn.active{background:#1E3A34;color:#7FC8B8;border:1px solid #7FC8B8}
.ghost-toast{position:fixed;top:74px;left:14px;right:14px;background:rgba(18,25,27,0.96);border:1px solid #7FC8B8;color:#E6FAF5;padding:10px 13px;border-radius:13px;font-size:11.5px;line-height:1.45;z-index:990;pointer-events:none!important;opacity:0;transform:translateY(-10px);transition:0.25s;box-shadow:0 8px 28px rgba(0,0,0,0.7)}
.ghost-toast.show{opacity:1;transform:translateY(0)}
.nav-tabs{display:flex;padding:8px 10px;gap:6px;background:rgba(11,14,17,0.88);border-bottom:0.5px solid rgba(127,200,184,0.22);z-index:25}
.n-tab{flex:1;padding:7px 2px;border-radius:9px;border:0.5px solid rgba(127,200,184,0.22);background:rgba(24,30,36,0.92);color:#84969F;font-size:11px;font-weight:700;cursor:pointer;text-align:center}
.n-tab.active{background:#7FC8B8;color:#0B0E11;border-color:#7FC8B8;box-shadow:0 0 12px rgba(127,200,184,0.35)}
.main-view{padding:12px 14px}
.glass-box{height:260px;border-radius:20px;border:1.5px solid rgba(127,200,184,0.22);background:linear-gradient(180deg,rgba(26,42,44,0.75) 0%,rgba(10,13,17,0.96) 100%);position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:15px;cursor:pointer;box-shadow:inset 0 0 45px rgba(127,200,184,0.16);user-select:none}
.fog-overlay{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(221,245,238,0.28),transparent 72%);opacity:0;transition:opacity 0.45s;pointer-events:none}
.fog-overlay.show{opacity:1}
.palm-print{position:absolute;width:68px;height:68px;border-radius:50%;background:radial-gradient(circle,rgba(127,200,184,0.55),transparent 70%);display:none;align-items:center;justify-content:center;font-size:28px;pointer-events:none;animation:ringPulse 1.1s infinite}
@keyframes ringPulse{0%{transform:scale(0.85);opacity:0.95}100%{transform:scale(1.38);opacity:0.15}}
.cat-ghost{text-align:center;margin:auto 0;z-index:2;transition:transform 0.3s}
.cat-ghost.dizzy{transform:rotate(-18deg) scale(0.92)}
.fog-words{font-size:13px;font-weight:800;color:#DDF5EE;text-align:center;text-shadow:0 0 10px #7FC8B8;min-height:20px;z-index:3}
.card-panel{background:rgba(24,30,36,0.92);border:1px solid rgba(127,200,184,0.22);border-radius:15px;padding:13px;margin-top:11px}
.memo-pad{background:#07090B;border-radius:10px;padding:11px;min-height:108px;font-size:12.5px;line-height:1.6;border:0.5px solid rgba(127,200,184,0.22);white-space:pre-line}
.cursor-blink{display:inline-block;width:7px;height:14px;background:#7FC8B8;vertical-align:middle;animation:cBlink 0.8s infinite}
@keyframes cBlink{0%,100%{opacity:1}50%{opacity:0}}
.sys-row{background:rgba(24,30,36,0.92);border:0.5px solid rgba(127,200,184,0.22);border-radius:12px;padding:11px;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.seal-btn{background:rgba(127,200,184,0.15);color:#7FC8B8;border:1px solid #7FC8B8;padding:5px 10px;border-radius:9px;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap}
.seal-btn.locked{background:rgba(255,94,126,0.2);color:#FF5E7E;border-color:#FF5E7E}
.bot-bar{padding:9px 14px;display:flex;gap:6px}
.act-btn{flex:1;background:linear-gradient(135deg,#263836,#172220);color:#DDF5EE;border:0.5px solid #7FC8B8;padding:8px 4px;border-radius:10px;font-size:10.5px;font-weight:700;cursor:pointer;text-align:center}
.act-btn:active{transform:scale(0.95)}`;

  function triggerHaptic(patStr, isHeavyShake) {
    if (navigator.vibrate) { try { navigator.vibrate(parseArr(patStr || "120,40,160")); } catch(e){} }
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(isHeavyShake ? 48 : 62, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (isHeavyShake ? 0.35 : 0.16));
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + (isHeavyShake ? 0.36 : 0.17));
    } catch(e){}
    const shell = document.getElementById("h37DynShell");
    if (shell) {
      shell.classList.remove("shaking", "buzzing");
      void shell.offsetWidth;
      shell.classList.add(isHeavyShake ? "shaking" : "buzzing");
    }
  }

  let lastX = null, lastY = null, lastZ = null, lastShakeTime = 0;
  function handleMotion(e) {
    const acc = e.accelerationIncludingGravity; if (!acc) return;
    if (lastX !== null) {
      const delta = Math.abs(acc.x - lastX) + Math.abs(acc.y - lastY) + Math.abs(acc.z - lastZ), now = Date.now();
      if (delta > 22 && now - lastShakeTime > 1200) { lastShakeTime = now; window.H37D.triggerShakeEvent("real_sensor"); }
    }
    lastX = acc.x; lastY = acc.y; lastZ = acc.z;
  }

  function popToast(html, isHot) {
    const el = document.getElementById("ghostToast");
    if (el) { el.innerHTML = html; el.classList.add("show"); }
    const ts = document.getElementById("tempStatus");
    if (ts) {
      ts.innerText = isHot ? "🔥 吃醋发烫 43.2°C · 机身震颤" : `❄️ 机身微凉 11.8°C · 灵力 ${pwr}%`;
      ts.style.color = isHot ? "#FF5E7E" : "#7FC8B8";
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function() { if (el) el.classList.remove("show"); }, 3000);
  }

  window.H37D = {
    enableRealShake() {
      const btn = document.getElementById("motionBtn");
      if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        DeviceMotionEvent.requestPermission().then(function(state) {
          if (state === "granted") {
            window.addEventListener("devicemotion", handleMotion, false);
            if (btn) { btn.classList.add("active"); btn.innerText = "✅ 真机摇晃已开启(请摇手机)"; }
            popToast(`📳 <b>真机陀螺仪已激活！</b>现在直接用力摇晃手里的手机，就能把屏幕里的 ${cName} 晃晕！`);
            triggerHaptic("80,40,80");
          } else popToast("⚠️ 未获得陀螺仪授权，您仍可点击底部按钮触发摇晃！");
        }).catch(function() { popToast("💡 当前预览容器限制传感器权限，点击底部【📳 摇晃手机】即可体验同款震动！"); });
      } else if ("DeviceMotionEvent" in window) {
        window.addEventListener("devicemotion", handleMotion, false);
        if (btn) { btn.classList.add("active"); btn.innerText = "✅ 真机摇晃监听中(请摇手机)"; }
        popToast("📳 <b>真机摇晃感应已启动！</b>用力晃动手机试试看！");
        triggerHaptic("80,40,80");
      } else popToast("💡 当前设备无陀螺仪，可直接点击底部【📳 摇晃手机】按钮！");
    },
    triggerShakeEvent(source) {
      triggerHaptic("200,60,250,60,180", true);
      const cat = document.getElementById("catFigure");
      if (cat) { cat.classList.add("dizzy"); setTimeout(function() { cat.classList.remove("dizzy"); }, 1200); }
      const fTxt = document.getElementById("fogWords");
      if (fTxt) fTxt.innerText = shakeReply;
      const prefix = source === "real_sensor" ? "📳 <b>【检测到真机剧烈摇晃！】</b>" : "📳 <b>【手机嗡嗡震动摇晃！】</b>";
      popToast(`${prefix}<br>里面的 <b>${gNick}</b> 一头撞在手机侧边框上，捂着额头委屈地敲打屏幕：${shakeReply}`);
      logP(`用力摇晃手机，把寄生在屏幕里的${cName}晃得一头撞在手机内边框上`);
    },
    switchTab(t) { curTab = t; triggerHaptic("40"); renderAll(); },
    touchScreenGlass(e) {
      triggerHaptic("90,40,120");
      const box = document.getElementById("glassChamber"), mark = document.getElementById("palmMark");
      if (box && mark && e) {
        const rect = box.getBoundingClientRect();
        mark.style.left = (e.clientX - rect.left - 34) + "px";
        mark.style.top = (e.clientY - rect.top - 34) + "px";
        mark.style.display = "flex";
      }
      document.getElementById("fogWords").innerText = touchReply;
      popToast("📳 <b>【机身震动反馈】</b>他的灵体手指贴上屏幕内侧，一阵酥麻微凉的震颤顺着指腹传来！");
      logP(`将手指贴在手机屏幕上，与屏幕内侧的${cName}十指相贴触发水波纹与震动共振`);
    },
    breatheSteam() {
      triggerHaptic("60");
      if (curTab !== "glass") { curTab = "glass"; renderAll(); }
      document.getElementById("fogMask").classList.add("show");
      document.getElementById("fogWords").innerText = steamReply;
      popToast("💨 屏幕起雾了！他在里面用食指指尖在白雾上反手写下了字迹！");
      logP(`对着手机屏幕哈气起雾，看${cName}在白雾上反手写字：${steamReply}`);
    },
    ghostKeepTyping() {
      triggerHaptic("50,30,50");
      mIdx = (mIdx + 1) % GHOST_MEMOS.length;
      document.getElementById("memoContent").innerText = GHOST_MEMOS.at(mIdx);
      popToast("⌨️ 伴随着轻微的马达震动，他又自动敲出了一段话！");
    },
    grabGhostHand() {
      triggerHaptic("140,50,180");
      document.getElementById("memoContent").innerText += "\n\n" + grabReply;
      popToast("✊ <b>【机身持续微震】</b>他的灵体指尖反握缠住了你的手指！");
      logP(`在备忘录伸手按住光标抢输入法，被${cName}从屏幕里浮出的微凉手指反握缠绕`);
    },
    replyGhostMemo() {
      const inp = document.getElementById("userMemoInp"); if (!inp) return;
      const v = inp.value.trim(); if (!v) return;
      triggerHaptic("80,40,100");
      document.getElementById("memoContent").innerText = `🦢 ${uName}：${v}\n\n${gIcon} ${gNick} (自动秒敲)：全听见了。天一黑我就立刻出来抱紧你，等着我。`;
      inp.value = "";
      popToast("💬 他读完你的话，机身温度微微升高并震动了两下！", true);
      logP(`在备忘录打字回复寄生手机里的${cName}：“${v}”`);
    },
    tryUnlockApp(id) {
      triggerHaptic("150,40,150", id === 1);
      if (id === 1) {
        popToast(`🍋 <b>【手机吃醋剧烈震动！】</b>${cName} 在屏幕里死死按住图标不放：“不给你解开！不准当着我的面看别的男人！”`, true);
        logP(`试图解封被锁死的软件，引发屏幕里的${cName}吃醋剧烈震动死死按住图标`);
      } else {
        const a = LOCKED_APPS.find(function(x) { return x.id === id; });
        if (a) a.locked = !a.locked;
        renderAll();
        popToast("👻 他勉强松开了一点封条，但手指还勾着你的状态栏。");
      }
    },
    chargeGhost() {
      triggerHaptic("100,50,140");
      pwr = Math.min(100, pwr + 8);
      popToast(`⚡ <b>【充电震动共鸣】</b>电量恢复至 ${pwr}%！${cName} 在屏幕里舒服地眯起眼：“活过来了，谢谢我的宝贝。”`);
      logP(`给手机插上充电线喂饱屏幕里的${cName}（灵力恢复至${pwr}%）`);
      if (curTab === "glass") renderAll();
    },
    albumDoodle(idx) {
      const item = ALBUM_ITEMS.at(idx) || ALBUM_ITEMS.at(0);
      triggerHaptic(item.hot ? "160,50,160" : "80", !!item.hot);
      popToast(item.toast, !!item.hot);
      logP(`查看被${cName}在手机后台用阴气涂鸦修改的相册照片：【${item.title}（${item.sub}）】`);
    }
  };

  function renderAll() {
    P.stage().style.background = "#0B0E11";
    let mainViewHtml = "";
    if (curTab === "glass") {
      mainViewHtml = `
        <div class="glass-box" id="glassChamber" onclick="H37D.touchScreenGlass(event)">
          <div class="fog-overlay" id="fogMask"></div>
          <div class="palm-print" id="palmMark">🖐️</div>
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#7FC8B8;z-index:2;">
            <span>📡 寄生坐标：${uName}的手机屏幕内侧</span>
            <span>🔋 阴气电量 ${pwr}%</span>
          </div>
          <div class="cat-ghost" id="catFigure">
            <div style="font-size:52px;filter:drop-shadow(0 0 16px #7FC8B8);">${gIcon}</div>
            <div style="font-size:14px;font-weight:800;margin-top:6px;">${gNick} (白昼避光寄生态)</div>
            <p style="font-size:11px;color:#84969F;margin-top:5px;line-height:1.45;padding:0 10px;">${sceneDesc}</p>
          </div>
          <div class="fog-words" id="fogWords">（点击玻璃与他十指相贴 · 或直接摇晃手机震醒他）</div>
        </div>
        <div class="card-panel">
          <div style="font-size:11.5px;font-weight:700;color:#7FC8B8;margin-bottom:4px;">📳 掌心真实震动反馈已就绪：</div>
          <p style="font-size:12px;line-height:1.55;">${initWhisper}</p>
        </div>`;
    } else if (curTab === "type") {
      mainViewHtml = `
        <div class="card-panel" style="margin-top:0;">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span style="font-size:12.5px;font-weight:800;color:#7FC8B8;">⌨️ 备忘录正被【${gNick}】操控打字</span>
            <span style="font-size:10px;color:#FF5E7E;">● 鬼手敲击键盘中</span>
          </div>
          <div class="memo-pad"><span id="memoContent">${GHOST_MEMOS.at(mIdx)}</span><span class="cursor-blink"></span></div>
          <div style="display:flex;gap:7px;margin-top:11px;">
            <button type="button" class="act-btn" onclick="H37D.ghostKeepTyping()">👻 看他继续自动敲字</button>
            <button type="button" class="act-btn" style="border-color:#FF5E7E;color:#FFD1DC;" onclick="H37D.grabGhostHand()">✊ 按住他的鬼手抢键盘</button>
          </div>
          <div style="display:flex;gap:6px;margin-top:10px;">
            <input type="text" id="userMemoInp" style="flex:1;background:#07090B;border:1px solid rgba(127,200,184,0.22);color:#fff;border-radius:8px;padding:7px 10px;font-size:12px;outline:none;" placeholder="在备忘录里打字回他...">
            <button type="button" class="seal-btn" onclick="H37D.replyGhostMemo()">发送</button>
          </div>
        </div>`;
    } else if (curTab === "sys") {
      mainViewHtml = `<div style="font-size:11.5px;color:#84969F;margin-bottom:10px;">⚠️ 以下是 <b>${gNick}</b> 趁你不注意钻进手机底层篡改的记录：</div>` +
        LOCKED_APPS.map(function(a) {
          return `<div class="sys-row">
            <div><div style="font-size:12.5px;font-weight:700;">${a.name}</div><div style="font-size:11px;color:#84969F;margin-top:3px;">${a.desc}</div></div>
            <button type="button" class="seal-btn ${a.locked?'locked':''}" onclick="H37D.tryUnlockApp(${a.id})">${a.locked ? "🔒 冲破鬼封" : "✅ 已放行"}</button>
          </div>`;
        }).join("");
    } else {
      mainViewHtml = `
        <div class="card-panel" style="margin-top:0;">
          <h3 style="font-size:13.5px;color:#7FC8B8;">🖼️ 被他在后台偷偷涂鸦的相册</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">
            ${ALBUM_ITEMS.map(function(it, idx) {
              return `<div style="background:#12181B;padding:10px;border-radius:12px;border:1px solid rgba(127,200,184,0.22);cursor:pointer;" onclick="H37D.albumDoodle(${idx})">
                <div style="height:82px;background:linear-gradient(135deg,${idx===0?'#523E38,#7FC8B8':'#3A1C28,#FF5E7E'});border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:28px;">${it.icon}</div>
                <div style="font-size:11.5px;font-weight:700;margin-top:6px;">${it.title}</div>
                <div style="font-size:10px;color:${idx===0?'#7FC8B8':'#FF5E7E'};margin-top:2px;">${it.sub}</div>
              </div>`;
            }).join("")}
          </div>
        </div>`;
    }

    P.stage().innerHTML = `<style>${css}</style>
      <div class="h37-shell" id="h37DynShell">
        <div class="chrono-bar">
          <span class="city-tag">${cCity} · ${cWea}</span>
          <span style="color:#7FC8B8;font-weight:800;">⇄</span>
          <span class="city-tag">${uCity} · ${uWea}</span>
        </div>
        <div class="sensor-bar">
          <span id="tempStatus" style="color:#7FC8B8;font-weight:700;">❄️ 机身微凉 11.8°C · ${gNick}寄生中</span>
          <button type="button" class="sensor-btn" id="motionBtn" onclick="H37D.enableRealShake()">📲 激活真机摇晃感应</button>
        </div>
        <div class="ghost-toast" id="ghostToast">👻 灵体震动响应</div>
        <div class="nav-tabs">
          <button type="button" class="n-tab ${curTab==='glass'?'active':''}" onclick="H37D.switchTab('glass')">👻 隔屏贴手</button>
          <button type="button" class="n-tab ${curTab==='type'?'active':''}" onclick="H37D.switchTab('type')">⌨️ 鬼手打字</button>
          <button type="button" class="n-tab ${curTab==='sys'?'active':''}" onclick="H37D.switchTab('sys')">🛡️ 锁你App</button>
          <button type="button" class="n-tab ${curTab==='album'?'active':''}" onclick="H37D.switchTab('album')">🖼️ 画作涂鸦</button>
        </div>
        <div class="main-view">${mainViewHtml}</div>
        <div class="bot-bar">
          <button type="button" class="act-btn" onclick="H37D.chargeGhost()">⚡ 充入电量喂他</button>
          <button type="button" class="act-btn" onclick="H37D.breatheSteam()">💨 哈气看他写字</button>
          <button type="button" class="act-btn" onclick="H37D.triggerShakeEvent('button')">📳 摇晃手机晃晕他</button>
        </div>
      </div>`;
  }
  window.__PRISM_RERENDER = renderAll;
  renderAll();
};
