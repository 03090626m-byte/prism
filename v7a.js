window.PRISM_V7 = window.PRISM_V7 || {};

window.PRISM_V7[37] = function(P, D) {
  const cName = D.charName || "闵玧其", uName = D.userName || "雪眠";
  const gAlias = D.ghostNick || ("잠자는고양이🐱 · " + cName);
  const cCity = D.charCity || "🇰🇷 首尔 15:10", cWea = D.charWeather || "☀️ 晴 13°C";
  const uCity = D.userCity || "🇨🇳 上海 14:10", uWea = D.userWeather || "🌤️ 多云 18°C";

  let curTab = "glass", pwr = 89, toastTimer = null, audioCtx = null;
  function parseArr(s){ return String(s).split(",").map(Number); }
  function logP(txt, silent){ if (P && P.log) P.log(txt, !!silent); }

  const GHOST_MEMOS = D.ghostMemos || [
    `${uName}呐，把窗户关小点。风那么凉还穿这么薄，我从前置摄像头里全看见了。\n(설면아, 창문 좀 닫아. 바람 차가운데 얇게 입고 있는 거 전면 카메라로 다 보여.)`,
    `刚才是不是又存别的男人的照片了？我要从你手机内存里偷偷删掉。哼。\n(방금 또 그 사진 저장했지? 내가 네 폰 메모리에서 몰래 지워버릴 거야. 흥.)`,
    `白天出不去，你至少把手指贴在屏幕上陪我待会儿。哥哥好无聊，小乖。\n(낮이라서 못 나가니까 손가락이라도 화면에 대고 있어. 오빠 심심해, 꼬맹아.)`
  ];
  let mIdx = 0;

  const LOCKED_APPS = D.lockedApps || [
    { id: 1, name: "🌟 追星超话 & 帅哥直拍收藏夹", desc: `已被 ${gAlias} 用阴气贴上封条锁死，禁止今日对着别人喊欧巴/老公`, locked: true },
    { id: 2, name: `📱 ${uName} 的 iPhone 锁屏壁纸`, desc: `他刚从系统底层把你的壁纸自动换成了『${cName} 专属小乖』手写字`, locked: true },
    { id: 3, name: "🍵 同城热饮闪送配送 App", desc: "他刚操纵你的免密支付，给你点了一杯温热的燕麦红枣热牛乳（备注：不许加冰）", locked: false },
    { id: 4, name: "👁️ 前置摄像头 24h 凝视权限", desc: `处于「${cName} 在屏幕里面托着下巴目不转睛看你」常开状态`, locked: true }
  ];

  const css = `#prism-stage{padding-bottom:0!important;background:#0B0E11!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.h37-shell{width:100%;min-height:100%;background:radial-gradient(circle at 50% 22%,#18292B 0%,#0B0E11 78%);color:#EDF5F8;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;display:flex;flex-direction:column;position:relative;overflow:hidden;padding-bottom:130px;box-sizing:border-box}
.h37-shell.shaking{animation:h37Shake 0.55s cubic-bezier(.36,.07,.19,.97) both}
.h37-shell.buzzing{animation:h37Buzz 0.18s linear 2}
@keyframes h37Shake{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}15%{transform:translate3d(-12px,-6px,0) rotate(-3deg)}30%{transform:translate3d(11px,5px,0) rotate(3deg)}45%{transform:translate3d(-10px,-4px,0) rotate(-2.5deg)}60%{transform:translate3d(9px,4px,0) rotate(2deg)}75%{transform:translate3d(-6px,-2px,0) rotate(-1deg)}}
@keyframes h37Buzz{0%,100%{transform:translate(0,0)}25%{transform:translate(-2.5px,1.5px)}50%{transform:translate(2.5px,-1.5px)}75%{transform:translate(-2px,-1px)}}
.h37-chrono{padding:8px 14px;background:rgba(8,10,13,0.95);border-bottom:0.5px solid rgba(127,200,184,0.22);display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:700}
.h37-ctag{background:rgba(127,200,184,0.12);color:#DDF5EE;padding:3px 8px;border-radius:10px;border:0.5px solid rgba(127,200,184,0.22)}
.h37-sensor{padding:6px 14px;background:rgba(15,20,24,0.95);border-bottom:0.5px solid rgba(127,200,184,0.22);display:flex;justify-content:space-between;align-items:center;font-size:10.5px}
.h37-sbtn{background:linear-gradient(135deg,#7FC8B8,#4B8F80);color:#08100E;border:none;padding:3.5px 10px;border-radius:12px;font-size:10.5px;font-weight:800;cursor:pointer;box-shadow:0 0 10px rgba(127,200,184,0.35)}
.h37-sbtn.active{background:#1E3A34;color:#7FC8B8;border:1px solid #7FC8B8}
.h37-toast{position:fixed;top:76px;left:16px;right:16px;background:rgba(18,25,27,0.96);border:1px solid #7FC8B8;color:#E6FAF5;padding:10px 13px;border-radius:13px;font-size:11.5px;line-height:1.45;z-index:990;pointer-events:none!important;opacity:0;transform:translateY(-10px);transition:0.25s;box-shadow:0 8px 28px rgba(0,0,0,0.7)}
.h37-toast.show{opacity:1;transform:translateY(0)}
.h37-tabs{display:flex;padding:8px 10px;gap:6px;background:rgba(11,14,17,0.88);border-bottom:0.5px solid rgba(127,200,184,0.22)}
.h37-tab{flex:1;padding:7px 2px;border-radius:9px;border:0.5px solid rgba(127,200,184,0.22);background:rgba(24,30,36,0.92);color:#84969F;font-size:11px;font-weight:700;cursor:pointer;text-align:center}
.h37-tab.active{background:#7FC8B8;color:#0B0E11;border-color:#7FC8B8;box-shadow:0 0 12px rgba(127,200,184,0.35)}
.h37-main{padding:12px 14px}
.h37-glass{height:260px;border-radius:20px;border:1.5px solid rgba(127,200,184,0.22);background:linear-gradient(180deg,rgba(26,42,44,0.75) 0%,rgba(10,13,17,0.96) 100%);position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:15px;cursor:pointer;box-shadow:inset 0 0 45px rgba(127,200,184,0.16);user-select:none}
.h37-fog{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(221,245,238,0.28),transparent 72%);opacity:0;transition:opacity 0.45s;pointer-events:none}
.h37-fog.show{opacity:1}
.h37-palm{position:absolute;width:68px;height:68px;border-radius:50%;background:radial-gradient(circle,rgba(127,200,184,0.55),transparent 70%);display:none;align-items:center;justify-content:center;font-size:28px;pointer-events:none;animation:h37Ring 1.1s infinite}
@keyframes h37Ring{0%{transform:scale(0.85);opacity:0.95}100%{transform:scale(1.38);opacity:0.15}}
.h37-cat{text-align:center;margin:auto 0;z-index:2;transition:transform 0.3s}
.h37-cat.dizzy{transform:rotate(-18deg) scale(0.92)}
.h37-fwords{font-size:13px;font-weight:800;color:#DDF5EE;text-align:center;text-shadow:0 0 10px #7FC8B8;min-height:20px;z-index:3}
.h37-card{background:rgba(24,30,36,0.92);border:1px solid rgba(127,200,184,0.22);border-radius:15px;padding:13px;margin-top:11px}
.h37-memo{background:#07090B;border-radius:10px;padding:11px;min-height:108px;font-size:12.5px;line-height:1.6;border:0.5px solid rgba(127,200,184,0.22);white-space:pre-line}
.h37-cur{display:inline-block;width:7px;height:14px;background:#7FC8B8;vertical-align:middle;animation:h37Blink 0.8s infinite}
@keyframes h37Blink{0%,100%{opacity:1}50%{opacity:0}}
.h37-row{background:rgba(24,30,36,0.92);border:0.5px solid rgba(127,200,184,0.22);border-radius:12px;padding:11px;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.h37-seal{background:rgba(127,200,184,0.15);color:#7FC8B8;border:1px solid #7FC8B8;padding:5px 10px;border-radius:9px;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap}
.h37-seal.locked{background:rgba(255,94,126,0.2);color:#FF5E7E;border-color:#FF5E7E}
.h37-bot{padding:9px 14px;display:flex;gap:6px}
.h37-abtn{flex:1;background:linear-gradient(135deg,#263836,#172220);color:#DDF5EE;border:0.5px solid #7FC8B8;padding:9px 4px;border-radius:10px;font-size:10.5px;font-weight:700;cursor:pointer;text-align:center}
.h37-abtn:active{transform:scale(0.95)}`;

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
    const shell = document.getElementById("h37Shell");
    if (shell) {
      shell.classList.remove("shaking", "buzzing");
      void shell.offsetWidth;
      shell.classList.add(isHeavyShake ? "shaking" : "buzzing");
    }
  }

  let lastX = null, lastY = null, lastZ = null, lastShakeTime = 0;
  function handleMotion(e) {
    const acc = e.accelerationIncludingGravity;
    if (!acc) return;
    if (lastX !== null) {
      const delta = Math.abs(acc.x - lastX) + Math.abs(acc.y - lastY) + Math.abs(acc.z - lastZ), now = Date.now();
      if (delta > 22 && now - lastShakeTime > 1200) { lastShakeTime = now; window.APP37.shake("real_sensor"); }
    }
    lastX = acc.x; lastY = acc.y; lastZ = acc.z;
  }

  function popToast(html, isHot) {
    const el = document.getElementById("h37Toast");
    if (el) { el.innerHTML = html; el.classList.add("show"); }
    const ts = document.getElementById("h37Temp");
    if (ts) {
      ts.innerText = isHot ? "🔥 吃醋发烫 43.2°C · 机身震颤" : `❄️ 机身微凉 11.8°C · 灵力 ${pwr}%`;
      ts.style.color = isHot ? "#FF5E7E" : "#7FC8B8";
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { if (el) el.classList.remove("show"); }, 3000);
  }

  window.APP37 = {
    enableShake(){
      const btn = document.getElementById("h37MotionBtn");
      if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        DeviceMotionEvent.requestPermission().then(state => {
          if (state === "granted") {
            window.addEventListener("devicemotion", handleMotion, false);
            if (btn) { btn.classList.add("active"); btn.innerText = "✅ 真机摇晃已开启(请摇手机)"; }
            popToast(`📳 <b>真机陀螺仪已激活！</b>现在直接用力摇晃手里的手机，就能把屏幕里的 ${cName} 晃晕！`);
            triggerHaptic("80,40,80");
          } else popToast("⚠️ 未获得陀螺仪授权，可点击底部按钮触发摇晃！");
        }).catch(() => popToast("💡 点击底部【📳 摇晃手机】即可体验同款震动！"));
      } else if ("DeviceMotionEvent" in window) {
        window.addEventListener("devicemotion", handleMotion, false);
        if (btn) { btn.classList.add("active"); btn.innerText = "✅ 真机摇晃监听中(请摇手机)"; }
        popToast("📳 <b>真机摇晃感应已启动！</b>用力晃动手机试试看！");
        triggerHaptic("80,40,80");
      } else popToast("💡 直接点击底部【📳 摇晃手机】按钮即可！");
    },
    shake(source){
      triggerHaptic("200,60,250,60,180", true);
      const cat = document.getElementById("h37Cat");
      if (cat) { cat.classList.add("dizzy"); setTimeout(() => cat.classList.remove("dizzy"), 1200); }
      const fTxt = document.getElementById("h37FogWords");
      if (fTxt) fTxt.innerText = "😵‍💫 “야! 흔들지 마, 어지럽잖아 꼬맹아!!” (喂！别晃了，很晕啊小乖！！)";
      const prefix = source === "real_sensor" ? "📳 <b>【检测到真机剧烈摇晃！】</b>" : "📳 <b>【手机嗡嗡震动摇晃！】</b>";
      popToast(`${prefix}<br>里面的 <b>${gAlias}</b> 一头撞在手机侧边框上，捂着额头委屈敲屏幕：“哎哟我的头……我们小宝轻点折腾哥哥吧。”`);
      logP(`用力摇晃手机，把寄生在屏幕里的${cName}晃晕撞在手机内边框上`);
    },
    switchTab(t){
      curTab = t; triggerHaptic("40"); renderBody();
    },
    touchGlass(e){
      triggerHaptic("90,40,120");
      const box = document.getElementById("h37Chamber"), mark = document.getElementById("h37Palm");
      if (box && mark && e) {
        const rect = box.getBoundingClientRect();
        mark.style.left = (e.clientX - rect.left - 34) + "px";
        mark.style.top = (e.clientY - rect.top - 34) + "px";
        mark.style.display = "flex";
      }
      const fw = document.getElementById("h37FogWords");
      if (fw) fw.innerText = `❄️ 手机轻微一震，他冰凉的指腹隔着玻璃扣住了你的指尖：“잡았다, 우리 애기.” (抓到你了，我们乖乖)`;
      popToast("📳 <b>【机身震动反馈】</b>他的灵体手指贴上屏幕内侧，一阵酥麻微凉的震颤顺着指腹传来！");
      logP(`点击手机屏幕与玻璃内侧的${cName}十指相贴，触发水波纹手印与掌心震颤`);
    },
    steam(){
      triggerHaptic("60");
      if (curTab !== "glass") { curTab = "glass"; renderBody(); }
      const fm = document.getElementById("h37FogMask"), fw = document.getElementById("h37FogWords");
      if (fm) fm.classList.add("show");
      if (fw) fw.innerText = `💨 水雾浮现他反手写的字：「${uName}呐，天一黑就立刻抱你 ♡」`;
      popToast("💨 屏幕起雾了！他在里面用食指指尖画了一只小猫和一颗爱心！");
      logP(`对着手机屏幕哈气起雾，看${cName}在玻璃内侧反手写字画爱心`);
    },
    keepTyping(){
      triggerHaptic("50,30,50");
      mIdx = (mIdx + 1) % GHOST_MEMOS.length;
      const mc = document.getElementById("h37MemoTxt");
      if (mc) mc.innerText = GHOST_MEMOS.at(mIdx);
      popToast("⌨️ 伴随着轻微的马达震动，他又自己敲出了一段话！");
    },
    grabHand(){
      triggerHaptic("140,50,180");
      const mc = document.getElementById("h37MemoTxt");
      if (mc) mc.innerText += `\n\n[系统震动：你伸手按住光标抢键盘，他的冷白鬼手直接从屏幕里浮出半寸，反握住你的大拇指！]\n${cName}：别松手……就这样再待一会儿，我们小宝。`;
      popToast("✊ <b>【机身持续微震】</b>他的灵体指尖缠住了你的手指！");
      logP(`在备忘录按住光标抢键盘，被${cName}从屏幕里浮出的微凉手指反握住大拇指`);
    },
    replyMemo(){
      const inp = document.getElementById("h37UserInp");
      if (!inp || !inp.value.trim()) return;
      const v = inp.value.trim();
      triggerHaptic("80,40,100");
      const mc = document.getElementById("h37MemoTxt");
      if (mc) mc.innerText = `🎨 ${uName} (你)：${v}\n\n🐱 ${cName} (自动秒敲)：全听见了。太阳一落山我就冲去见你，等着我，小乖。`;
      inp.value = "";
      popToast("💬 他读完你的话，机身温度微微升高并震动了两下！", true);
      logP(`在备忘录里打字回${cName}：“${v}”，收到他的自动敲字秒回`);
    },
    unlockApp(id){
      triggerHaptic("150,40,150", id === 1);
      if (id === 1) {
        popToast("🍋 <b>【手机吃醋剧烈震动！】</b>他在屏幕里死死按住图标：“不给你解开！不准当着我的面看别的男人！”", true);
        logP(`试图解封追星看帅哥软件，引发手机里的${cName}吃醋剧烈震动死死按住图标`);
      } else {
        const a = LOCKED_APPS.find(x => x.id === id);
        if (a) a.locked = !a.locked;
        renderBody();
        popToast("👻 他勉强松开了一点封条，但手指还勾着你的状态栏。");
      }
    },
    charge(){
      triggerHaptic("100,50,140");
      pwr = Math.min(100, pwr + 8);
      popToast(`⚡ <b>【充电震动共鸣】</b>电量恢复至 ${pwr}%！他在屏幕里舒服地眯起眼：“啊~ 活过来了，谢谢我们乖乖。”`);
      logP(`给手机插上电源喂饱屏幕里的${cName}（灵力充至${pwr}%）`);
      if (curTab === "glass") renderBody();
    },
    albumClick(which){
      if (which === 1) {
        triggerHaptic("80");
        popToast(`🐱 <b>${cName}</b>：“穿这件吊带不冷吗？我给你画了件高领毛衣盖住锁骨。”`);
        logP(`点开相册发现${cName}用鬼手涂鸦给我的露肩自拍画上了厚毛衣与围巾`);
      } else {
        triggerHaptic("160,50,160", true);
        popToast("🍋 <b>手机震动发烫！</b>他嘴硬哼声：“不许存别人的照片，只能叫我哥哥！”", true);
        logP(`点开相册里存的男星照，发现被${cName}画满涂鸦并警告只准看他`);
      }
    }
  };

  function renderBody() {
    P.stage().style.background = "#0B0E11";
    let mainHtml = "";
    if (curTab === "glass") {
      mainHtml = `<div class="h37-glass" id="h37Chamber" onclick="APP37.touchGlass(event)">
        <div class="h37-fog" id="h37FogMask"></div>
        <div class="h37-palm" id="h37Palm">🖐️</div>
        <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#7FC8B8;z-index:2">
          <span>📡 寄生坐标：${uName}的手机屏幕内侧</span>
          <span>🔋 阴气电量 ${pwr}%</span>
        </div>
        <div class="h37-cat" id="h37Cat">
          <div style="font-size:52px;filter:drop-shadow(0 0 16px #7FC8B8)">🐱👻</div>
          <div style="font-size:14px;font-weight:800;margin-top:6px">${gAlias} (白昼避光态)</div>
          <p style="font-size:11px;color:#84969F;margin-top:5px;line-height:1.45;padding:0 10px">白天的阳光太亮，他正懒洋洋地支着长腿坐在你的状态栏下方，冷白修长的手指贴在钢化膜内侧，一眨不眨地仰视着正握着手机的你。</p>
        </div>
        <div class="h37-fwords" id="h37FogWords">（点击玻璃与他十指相贴 · 或直接摇晃手机震醒他）</div>
      </div>
      <div class="h37-card">
        <div style="font-size:11.5px;font-weight:700;color:#7FC8B8;margin-bottom:4px">📳 掌心真实震动反馈已就绪：</div>
        <p style="font-size:12px;line-height:1.55">“꼬맹아, 이리 대봐, 유리 너머로라도 잡아줄게.”<br><span style="color:#84969F;font-size:11px">“小乖，把手贴过来吧，哪怕隔着玻璃我也握着你。”</span></p>
      </div>`;
    } else if (curTab === "type") {
      mainHtml = `<div class="h37-card" style="margin-top:0">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:12.5px;font-weight:800;color:#7FC8B8">⌨️ 备忘录正被【${gAlias}】操控打字</span>
          <span style="font-size:10px;color:#FF5E7E">● 鬼手敲击键盘中</span>
        </div>
        <div class="h37-memo"><span id="h37MemoTxt">${GHOST_MEMOS.at(mIdx)}</span><span class="h37-cur"></span></div>
        <div style="display:flex;gap:7px;margin-top:11px">
          <button type="button" class="h37-abtn" onclick="APP37.keepTyping()">👻 看他继续自动敲字</button>
          <button type="button" class="h37-abtn" style="border-color:#FF5E7E;color:#FFD1DC" onclick="APP37.grabHand()">✊ 按住他的鬼手抢键盘</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:10px">
          <input type="text" id="h37UserInp" style="flex:1;background:#07090B;border:1px solid rgba(127,200,184,0.22);color:#fff;border-radius:8px;padding:7px 10px;font-size:12px;outline:none" placeholder="在备忘录里打字回哥哥...">
          <button type="button" class="h37-seal" onclick="APP37.replyMemo()">发送</button>
        </div>
      </div>`;
    } else if (curTab === "sys") {
      mainHtml = `<div style="font-size:11.5px;color:#84969F;margin-bottom:10px">⚠️ 以下是 <b>${gAlias}</b> 趁你不注意钻进手机底层篡改的记录：</div>` +
        LOCKED_APPS.map(a => `<div class="h37-row">
          <div><div style="font-size:12.5px;font-weight:700">${a.name}</div><div style="font-size:11px;color:#84969F;margin-top:3px">${a.desc}</div></div>
          <button type="button" class="h37-seal ${a.locked?'locked':''}" onclick="APP37.unlockApp(${a.id})">${a.locked ? "🔒 冲破鬼封" : "✅ 已放行"}</button>
        </div>`).join("");
    } else {
      mainHtml = `<div class="h37-card" style="margin-top:0">
        <h3 style="font-size:13.5px;color:#7FC8B8">🖼️ 被他在后台偷偷涂鸦的系统相册</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
          <div style="background:#12181B;padding:10px;border-radius:12px;border:1px solid rgba(127,200,184,0.22);cursor:pointer" onclick="APP37.albumClick(1)">
            <div style="height:82px;background:linear-gradient(135deg,#523E38,#7FC8B8);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:28px">🎨🧣</div>
            <div style="font-size:11.5px;font-weight:700;margin-top:6px">${uName}的露肩自拍</div>
            <div style="font-size:10px;color:#7FC8B8;margin-top:2px">鬼手涂鸦：锁骨被画上厚毛衣围巾+『小宝怕冷』</div>
          </div>
          <div style="background:#12181B;padding:10px;border-radius:12px;border:1px solid rgba(127,200,184,0.22);cursor:pointer" onclick="APP37.albumClick(2)">
            <div style="height:82px;background:linear-gradient(135deg,#3A1C28,#FF5E7E);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:28px">🎤🐱</div>
            <div style="font-size:11.5px;font-weight:700;margin-top:6px">相册里的男星舞台照</div>
            <div style="font-size:10px;color:#FF5E7E;margin-top:2px">鬼手涂鸦：被画上猫胡须，写着「只能叫我哥哥」</div>
          </div>
        </div>
      </div>`;
    }

    P.stage().innerHTML = `<style>${css}</style>
      <div class="h37-shell" id="h37Shell">
        <div class="h37-chrono">
          <span class="h37-ctag">${cCity} · ${cWea}</span>
          <span style="color:#7FC8B8;font-weight:800">⇄</span>
          <span class="h37-ctag">${uCity} · ${uWea}</span>
        </div>
        <div class="h37-sensor">
          <span id="h37Temp" style="color:#7FC8B8;font-weight:700">❄️ 机身微凉 11.8°C · 哥哥寄生中</span>
          <button type="button" class="h37-sbtn" id="h37MotionBtn" onclick="APP37.enableShake()">📲 激活真机摇晃感应</button>
        </div>
        <div class="h37-toast" id="h37Toast">👻 灵体震动响应</div>
        <div class="h37-tabs">
          <button type="button" class="h37-tab ${curTab==='glass'?'active':''}" onclick="APP37.switchTab('glass')">👻 隔屏贴手</button>
          <button type="button" class="h37-tab ${curTab==='type'?'active':''}" onclick="APP37.switchTab('type')">⌨️ 鬼手打字</button>
          <button type="button" class="h37-tab ${curTab==='sys'?'active':''}" onclick="APP37.switchTab('sys')">🛡️ 锁你App</button>
          <button type="button" class="h37-tab ${curTab==='album'?'active':''}" onclick="APP37.switchTab('album')">🖼️ 画作涂鸦</button>
        </div>
        <div class="h37-main">${mainHtml}</div>
        <div class="h37-bot">
          <button type="button" class="h37-abtn" onclick="APP37.charge()">⚡ 充入电量喂哥哥</button>
          <button type="button" class="h37-abtn" onclick="APP37.steam()">💨 哈气看他写字</button>
          <button type="button" class="h37-abtn" onclick="APP37.shake('button')">📳 摇晃手机晃晕他</button>
        </div>
      </div>`;
  }
  window.__PRISM_RERENDER = renderBody;
  renderBody();
};
