window.PRISM_V7 = window.PRISM_V7 || {};

window.PRISM_V7[38] = function(P, D) {
  const uName = D.userName || "小乖";
  const uKr = D.userKrVocative || "우리 애기";
  const cName = D.charName || "郑号锡";
  const cKr = D.charKrName || "정호석";
  const cCityTxt = D.charCity ? `${D.charCity} · ${D.charWeather || "夜雾 2°C"}` : "首尔 03:33 · 夜雾 2°C";
  const uCityTxt = D.userCity ? `${D.userCity} · ${D.userWeather || "镜面结霜"}` : "02:33 · 镜面结霜";

  function vib(s) { if (navigator.vibrate) { try { navigator.vibrate(String(s).split(",").map(Number)); } catch (e) {} } }
  function recordLog(item) { if (P && P.log) P.log(item, false); }
  function showToast(msg) {
    if (P && P.toast) P.toast(msg);
    var t = document.getElementById("n38ToastTip");
    if (t) {
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(window._n38tTimer);
      window._n38tTimer = setTimeout(function() { t.classList.remove("show"); }, 1650);
    }
  }

  const css = `#prism-stage{padding-bottom:0!important;background:#020203!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.n38-shell{width:100%;height:calc(100vh - 52px);min-height:620px;background:#020203;color:#e8e2e0;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC",sans-serif;display:flex;flex-direction:column;position:relative;overflow:hidden;box-shadow:0 0 70px #000;transition:transform 0.14s cubic-bezier(0.1,0.9,0.2,1),filter 0.14s;user-select:none;-webkit-user-select:none}
.n38-shell.neck-snap{transform:rotate(-26deg) scale(1.14) translate(-10px,8px)!important;filter:contrast(1.9) sepia(0.85) hue-rotate(-50deg)!important}
.n38-shell.gravity-flip{transform:rotate(180deg) scale(1.04)!important;filter:invert(0.92) contrast(2.3) hue-rotate(180deg)!important}
.vhs-scanlines{position:absolute;inset:0;z-index:950;pointer-events:none;background:repeating-linear-gradient(to bottom,transparent 0px,transparent 2px,rgba(0,0,0,0.28) 3px)}
.creepy-vignette{position:absolute;inset:0;z-index:76;pointer-events:none;box-shadow:inset 0 0 85px 26px rgba(0,0,0,0.95),inset 0 0 35px 5px rgba(150,10,18,0.3);animation:darkBreathe 3.6s infinite ease-in-out}
@keyframes darkBreathe{0%,100%{box-shadow:inset 0 0 85px 26px rgba(0,0,0,0.95),inset 0 0 30px 2px rgba(150,10,18,0.22)}50%{box-shadow:inset 0 0 105px 38px rgba(0,0,0,0.98),inset 0 0 65px 15px rgba(210,12,22,0.55)}}
.creepy-vignette.blood-surge{box-shadow:inset 0 0 135px 60px rgba(235,5,18,0.95)!important}
.blackout-veil{position:absolute;inset:0;z-index:860;background:#000;pointer-events:none;opacity:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:monospace;font-size:11.5px;color:#ff1e29;letter-spacing:2px;padding:20px;text-align:center}
.blackout-veil.on{opacity:1}
.fake-spinner{width:28px;height:28px;border:2.5px solid rgba(255,255,255,0.15);border-top-color:#fff;border-radius:50%;animation:spin 0.8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.red-strobe-veil{position:absolute;inset:0;z-index:855;background:radial-gradient(circle,rgba(255,255,255,0.95) 0%,rgba(255,0,25,0.9) 50%,#000 100%);mix-blend-mode:hard-light;pointer-events:none;opacity:0}
.red-strobe-veil.boom{animation:redFlash 0.28s steps(2,end) forwards}
@keyframes redFlash{0%{opacity:1}35%{opacity:0.1}70%{opacity:0.95}100%{opacity:0}}
.blood-hand-overlay{position:absolute;inset:0;z-index:870;pointer-events:none;display:none;align-items:center;justify-content:center;background:rgba(2,0,0,0.72);overflow:hidden}
.blood-hand-overlay.active{display:flex}
.real-blood-hand-img{width:100%;height:100%;object-fit:cover;filter:contrast(1.45) saturate(1.35) brightness(0.96) drop-shadow(0 0 30px rgba(220,0,15,0.9));animation:realHandSlamDrag 1.45s cubic-bezier(0.1,0.96,0.22,1) forwards}
@keyframes realHandSlamDrag{0%{transform:scale(1.85);opacity:0;filter:invert(0.9) contrast(2.5)}7%{transform:scale(1.04) translate(0,0);opacity:1;filter:contrast(1.6) saturate(1.5)}20%{transform:scale(1.06) translate(-4px,4px);opacity:1}82%{transform:scale(1.05) translate(0,68px);opacity:0.92}100%{transform:scale(1.04) translate(0,95px);opacity:0}}
.hijack-curse-overlay{position:absolute;inset:0;z-index:880;pointer-events:none;background:rgba(2,0,1,0.95);display:none;flex-direction:column;justify-content:center;padding:24px 18px;overflow:hidden;font-family:"Times New Roman","Songti SC",monospace}
.hijack-curse-overlay.active{display:flex}
.curse-line{font-size:16.5px;font-weight:900;color:#ff1a26;line-height:1.75;text-shadow:0 2px 10px rgba(255,0,20,0.9),-2px 0 0 #00ffe1;letter-spacing:2px;white-space:nowrap}
.curse-line.big{font-size:21px;color:#fff;background:#b80d16;padding:3px 10px;display:inline-block;margin:5px 0;box-shadow:0 0 18px #ff0019}
.multi-eyes-overlay{position:absolute;inset:0;z-index:875;pointer-events:none;background:rgba(2,0,3,0.86);display:none;overflow:hidden}
.multi-eyes-overlay.active{display:block}
#glitchScreenCanvas{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;mix-blend-mode:screen;opacity:0.92}
#eyeSwarmContainer{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.teleport-eye-node{position:absolute;overflow:hidden;background:#000;border-top:1.5px solid rgba(0,255,240,0.85);border-bottom:1.5px solid rgba(255,0,60,0.9);box-shadow:-7px 0 0 rgba(255,0,55,0.85),7px 0 0 rgba(0,255,235,0.85),0 -3px 0 rgba(255,230,0,0.7),0 0 22px rgba(0,0,0,0.95);transition:opacity 0.08s ease}
.teleport-eye-node img{width:116%;height:116%;object-fit:cover;filter:contrast(1.45) brightness(1.04) drop-shadow(-5px 0 0 rgba(255,0,50,0.75)) drop-shadow(5px 0 0 rgba(0,255,240,0.75));animation:eyeInnerJitter 0.12s steps(2,end) infinite}
.teleport-eye-node::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,0,50,0.28) 0%,transparent 22%,rgba(0,255,200,0.25) 48%,transparent 72%,rgba(255,230,0,0.28) 100%);mix-blend-mode:color-dodge;pointer-events:none}
.teleport-eye-node.dying-out{animation:glitchDieOut 0.22s steps(3,end) forwards!important}
@keyframes glitchDieOut{0%{transform:scaleX(1.35) scaleY(0.4);filter:invert(1) saturate(5);opacity:1}50%{transform:scaleX(1.8) scaleY(0.08);opacity:0.8}100%{transform:scaleX(0) scaleY(0);opacity:0}}
@keyframes eyeInnerJitter{0%{transform:translate(-6%,-3%) scale(1.12)}50%{transform:translate(6%,4%) scale(1.24)}100%{transform:translate(-4%,2%) scale(1.15)}}
.boot-screen{position:absolute;inset:0;z-index:500;background:#010102;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:14px 15px 16px;overflow:hidden}
.boot-screen.hidden{display:none!important}
#bootInteractiveCanvas{position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none!important}
.eerie-bts-emblem{position:relative;z-index:12;margin-bottom:12px;display:inline-flex;align-items:center;gap:7px;padding:3px 13px;border-radius:4px;background:rgba(12,4,6,0.82);border:1px solid rgba(190,15,25,0.45);box-shadow:0 0 18px rgba(200,10,20,0.5),inset 0 0 10px rgba(0,0,0,0.9)}
.bts-glyph{font-family:"Times New Roman","Songti SC",Georgia,serif;font-size:13px;font-weight:900;letter-spacing:6px;padding-left:6px;color:#e6d2d4;text-shadow:0 2px 5px #b80d16,0 5px 12px rgba(255,10,25,0.85),-1.5px 0 0 rgba(255,0,40,0.75),1.5px 0 0 rgba(0,255,220,0.55);animation:btsHauntGlitch 3.2s infinite;position:relative}
.bts-glyph::after{content:"";position:absolute;left:22%;bottom:-4px;width:1.5px;height:5px;background:#d91420;box-shadow:18px 1px 0 #b00f18,34px -1px 0 #ff1e29;opacity:0.85}
@keyframes btsHauntGlitch{0%,86%,90%,94%,100%{transform:translate(0,0) skewX(0deg);opacity:0.92;filter:none}87%{transform:translate(-3px,1px) skewX(-12deg);text-shadow:-4px 0 0 #ff0026,4px 0 0 #00ffe1;opacity:0.45}89%{transform:translate(3px,-1px) skewX(10deg);filter:invert(0.9) contrast(2.2);opacity:1}92%{transform:translate(-1px,2px);color:#ff1e29}}
.boot-ghost-flash{position:absolute;inset:0;z-index:4;opacity:0;display:flex;align-items:center;justify-content:center;background:#010102;cursor:pointer;transition:opacity 0.22s ease}
.boot-ghost-flash.interactive-ready{pointer-events:auto}
.boot-ghost-flash img{width:100%;height:100%;object-fit:contain;transform-origin:50% 24%!important;filter:contrast(1.24) brightness(0.92);transform:scale(0.96);transition:transform 0.72s cubic-bezier(0.22,1,0.36,1),filter 0.35s ease;pointer-events:none}
.boot-ghost-flash img.slow-breathe{transform:scale(1.12);filter:contrast(1.32) brightness(0.98) drop-shadow(0 0 24px rgba(180,10,20,0.45))}
.boot-ghost-flash img.touch-neg-flash{transition:none!important;transform:scale(1.45) translate(-14px,7px) rotate(-2deg)!important;filter:invert(0.96) contrast(2.9) brightness(1.22) drop-shadow(14px 0 0 #ff002b)!important}
.boot-ghost-flash img.touch-upper-lunge{transition:transform 0.04s cubic-bezier(0.02,0.99,0.08,1)!important;transform:scale(1.78) translateY(2%)!important;filter:contrast(1.62) brightness(1.1) drop-shadow(0 0 40px rgba(245,10,22,0.96))!important;animation:horrorTwitch 0.22s steps(2,end) 2}
.boot-ghost-flash img.touch-recede{transition:transform 0.45s cubic-bezier(0.22,1,0.36,1),filter 0.4s!important;transform:scale(1.08) translateY(0%)!important;filter:contrast(1.3) brightness(0.98)!important}
.threshold-gate{position:absolute;inset:0;z-index:35;background:rgba(1,1,3,0.85);display:none;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;cursor:pointer}
.threshold-gate.active{display:flex}
.gate-leaf{position:absolute;top:0;bottom:0;width:50.5%;background:linear-gradient(180deg,#09080c 0%,#040306 50%,#08070b 100%);border-top:2px solid #1a161f;border-bottom:2px solid #1a161f;transition:transform 1.15s cubic-bezier(0.7,0,0.2,1),opacity 0.9s ease;display:flex;align-items:center;box-shadow:inset 0 0 50px rgba(0,0,0,0.95)}
.gate-leaf.left-door{left:0;justify-content:flex-end;border-right:1.5px solid rgba(255,35,45,0.45);box-shadow:6px 0 35px rgba(220,15,25,0.35),inset 0 0 45px #000}
.gate-leaf.right-door{right:0;justify-content:flex-start;border-left:1.5px solid rgba(255,35,45,0.45);box-shadow:-6px 0 35px rgba(220,15,25,0.35),inset 0 0 45px #000}
.door-panel-carve{width:76%;height:78%;margin:0 auto;border:1px solid rgba(255,255,255,0.06);box-shadow:inset 0 0 20px rgba(0,0,0,0.9)}
.door-handle-ring{width:14px;height:36px;border-radius:4px;background:linear-gradient(180deg,#3a2e32,#1a1215);border:1px solid rgba(255,60,70,0.5);margin:0 8px;box-shadow:0 0 12px rgba(255,30,41,0.6)}
.gate-center-seam{position:relative;z-index:25;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:18px 22px;background:rgba(6,4,8,0.92);border:1px solid rgba(230,30,40,0.55);border-radius:14px;box-shadow:0 0 40px rgba(220,15,25,0.5);transition:opacity 0.4s ease,transform 0.4s ease}
.seam-title{font-size:13px;font-weight:800;color:#ffebed;letter-spacing:2px;margin-bottom:6px}
.seam-sub{font-size:11px;color:#b8a4a6;line-height:1.5;max-width:240px}
.seam-btn{margin-top:12px;background:rgba(190,20,30,0.38);border:1px solid #ff3b47;color:#fff;padding:7px 18px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:1.5px;box-shadow:0 0 18px rgba(255,30,41,0.55);animation:pulseCore 1.5s infinite}
.threshold-gate.opening .left-door{transform:translateX(-102%) scale(1.1)}
.threshold-gate.opening .right-door{transform:translateX(102%) scale(1.1)}
.threshold-gate.opening .gate-center-seam{opacity:0;transform:scale(1.35);pointer-events:none}
.boot-top-hud{position:relative;z-index:10;width:100%;display:flex;flex-direction:column;gap:6px}
.boot-music-strip{display:flex;justify-content:space-between;align-items:center;background:rgba(10,6,9,0.85);border:1px solid rgba(220,30,40,0.35);border-radius:8px;padding:4.5px 10px}
.bm-left{display:flex;align-items:center;gap:6px;font-size:10px;color:#e8c4c6;font-weight:600}
.bm-bars{display:inline-flex;align-items:flex-end;gap:2px;height:11px}
.bm-bars i{width:2px;height:4px;background:#ff3b47;border-radius:1px}
.bm-bars.playing i{animation:eqBounce 0.6s infinite ease-in-out}
.bm-bars.playing i:nth-child(2){animation-delay:0.15s}
.bm-bars.playing i:nth-child(3){animation-delay:0.3s}
.bm-bars.playing i:nth-child(4){animation-delay:0.1s}
@keyframes eqBounce{0%,100%{height:3px;opacity:0.5}50%{height:11px;opacity:1}}
.bm-toggle{background:rgba(190,20,30,0.35);border:1px solid rgba(255,60,70,0.55);color:#fff;font-size:9.5px;font-weight:700;padding:2.5px 8px;border-radius:10px;cursor:pointer}
.ritual-slots{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;width:100%}
.r-slot{height:23px;border-radius:4px;background:rgba(15,10,12,0.82);border:1px solid rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center;font-family:monospace;font-size:10px;font-weight:800;color:#7a6868;cursor:pointer;transition:all 0.2s ease}
.r-slot.active-now{background:rgba(220,20,32,0.55);border-color:#ff3b47;color:#fff;box-shadow:0 0 12px rgba(255,30,41,0.9);transform:scale(1.08)}
.r-slot.done{background:rgba(140,12,20,0.32);border-color:rgba(220,25,35,0.55);color:#ff949a}
.boot-telemetry{display:flex;justify-content:space-between;align-items:center;background:rgba(4,3,6,0.82);border:1px solid rgba(255,255,255,0.08);border-left:2.5px solid #e61924;border-radius:6px;padding:5px 10px;font-family:monospace;font-size:10px;color:#b5a4a4;pointer-events:none}
.boot-telemetry b{color:#ff3b47}
.boot-center{position:relative;z-index:10;display:flex;flex-direction:column;align-items:center;transition:opacity 0.28s ease,transform 0.28s ease}
.boot-center.fade-away{opacity:0;transform:scale(0.85);pointer-events:none}
.sigil-ring{width:120px;height:120px;border-radius:50%;border:1px dashed rgba(220,25,35,0.6);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 0 45px rgba(184,20,28,0.4),inset 0 0 28px rgba(184,20,28,0.35);animation:slowSpin 12s linear infinite}
@keyframes slowSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
.fingerprint-core{width:80px;height:80px;border-radius:50%;background:radial-gradient(circle,rgba(200,20,28,0.5) 0%,rgba(8,4,6,0.96) 75%);border:1.5px solid rgba(245,35,45,0.85);display:flex;align-items:center;justify-content:center;animation:counterSpin 12s linear infinite,pulseCore 1.3s ease-in-out infinite}
@keyframes counterSpin{0%{transform:rotate(0deg)}100%{transform:rotate(-360deg)}}
@keyframes pulseCore{0%,100%{box-shadow:0 0 16px rgba(220,30,40,0.5)}50%{box-shadow:0 0 42px rgba(255,25,38,1)}}
.fp-svg{width:40px;height:40px;stroke:#ff3b47;stroke-width:1.6;fill:none;stroke-linecap:round;filter:drop-shadow(0 0 6px #ff1e29)}
.boot-hint{margin-top:14px;font-size:11.5px;color:#d6c2c2;letter-spacing:2px;font-weight:700;text-align:center;animation:textFlicker 2.2s infinite}
@keyframes textFlicker{0%,19%,21%,23%,25%,54%,56%,100%{opacity:0.95}20%,24%,55%{opacity:0.2}}
.boot-bottom-deck{position:relative;z-index:10;width:100%;display:flex;flex-direction:column;gap:6px}
.boot-whisper-box{background:rgba(6,5,8,0.88);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.09);border-left:2.5px solid #ff2a36;border-radius:8px;padding:7px 11px;pointer-events:none;min-height:52px;display:flex;flex-direction:column;justify-content:center}
.bw-narr{font-size:9.8px;color:#c98a8e;margin-bottom:2px;font-style:italic}
.bw-kr{font-size:11px;font-weight:700;color:#f5e6e8}
.bw-cn{font-size:10px;color:#a89898;margin-top:1.5px}
.boot-ecg-bar{position:relative;width:100%;height:36px;background:rgba(4,3,5,0.88);border:1px solid rgba(220,25,35,0.38);border-radius:7px;overflow:hidden;display:flex;align-items:center;justify-content:space-between;padding:0 8px}
#ecgCanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ecg-lbl{position:relative;z-index:2;font-family:monospace;font-size:10px;font-weight:800;color:#ff4550;text-shadow:0 1px 4px #000;pointer-events:none}
.boot-ctrl-pills{position:relative;z-index:2;display:flex;align-items:center;gap:5px}
.boot-mini-btn{font-size:9.5px;color:#eee;background:rgba(184,20,28,0.42);border:1px solid rgba(255,60,70,0.55);padding:3.5px 9px;border-radius:10px;cursor:pointer;font-weight:600}
.boot-mini-btn:active{transform:scale(0.93);background:#ff1e29}
.n38-toast-tip{position:fixed;top:60px;left:50%;transform:translateX(-50%);background:rgba(14,8,10,0.95);color:#ffd4d8;border:1px solid rgba(255,50,60,0.5);padding:7px 15px;border-radius:16px;font-size:11px;font-weight:600;z-index:9999;opacity:0;transition:opacity 0.2s;pointer-events:none!important;box-shadow:0 4px 20px rgba(0,0,0,0.85);white-space:nowrap}
.n38-toast-tip.show{opacity:1}
.ios-top{padding:6px 16px 4px;background:#050507;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:600;color:#b8b0ae;z-index:30}
.dual-city-bar{padding:4px 15px;background:#070609;border-bottom:1px solid rgba(184,20,28,0.22);display:flex;justify-content:space-between;align-items:center;font-size:9.8px;color:#8a7c7a;z-index:30}
.dc-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#ff1e29;box-shadow:0 0 8px #ff1e29;margin-right:6px;animation:pDot 1.1s infinite}
@keyframes pDot{0%,100%{opacity:0.2}50%{opacity:1}}
.haunt-header{padding:6px 10px;background:#09080c;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;z-index:30}
.hh-title{font-size:11.5px;font-weight:800;color:#e6d8d8;letter-spacing:0.5px;display:flex;align-items:center;gap:5px}
.top-ctrl-group{display:flex;gap:4px;align-items:center}
.pill-btn{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.14);color:#c4bab8;padding:3.5px 7px;border-radius:11px;font-size:9.5px;font-weight:600;cursor:pointer}
.pill-btn.on{background:rgba(184,20,28,0.45);border-color:#ff1e29;color:#fff}
.relic-counter-pill{background:rgba(184,20,28,0.22);border:1px solid rgba(255,50,60,0.45);color:#ffb3b8;padding:3.5px 7px;border-radius:11px;font-size:9.5px;font-weight:700;cursor:pointer}
.act-tabs{display:grid;grid-template-columns:repeat(6,1fr);background:#060508;border-bottom:1px solid rgba(255,255,255,0.08);z-index:30;flex-shrink:0}
.act-tab{padding:8px 1px;text-align:center;font-size:10px;font-weight:600;color:#756d6b;cursor:pointer;border-bottom:2px solid transparent;transition:0.2s}
.act-tab.active{color:#fff;border-bottom-color:#ff1e29;background:rgba(184,20,28,0.14)}
.stage-viewport{flex:1;position:relative;background:#010102;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.hidden-relic-spot{position:absolute;z-index:48;width:32px;height:32px;border-radius:50%;background:radial-gradient(circle,rgba(255,45,55,0.55) 0%,rgba(180,10,20,0) 72%);border:1px dashed rgba(255,120,130,0.55);display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;animation:relicPulse 2.2s infinite ease-in-out}
.hidden-relic-spot.collected{opacity:0.25;border-color:rgba(255,255,255,0.15);background:none;animation:none}
@keyframes relicPulse{0%,100%{transform:scale(0.88);box-shadow:0 0 8px rgba(255,30,41,0.4)}50%{transform:scale(1.15);box-shadow:0 0 20px rgba(255,30,41,0.95)}}
#tvStaticCanvas{position:absolute;inset:0;width:100%;height:100%;z-index:80;pointer-events:none;opacity:0}
#tvStaticCanvas.active{opacity:0.94}
#frostCrackCanvas{position:absolute;inset:0;width:100%;height:100%;z-index:82;pointer-events:none;opacity:0;transition:opacity 0.6s ease-out}
#frostCrackCanvas.flash{opacity:0.88;transition:none}
@keyframes nightmareSlam{0%{transform:scale(1.26) translate(-30px,24px) rotate(-4.5deg);filter:invert(0.98) contrast(3.0) drop-shadow(-18px 0 0 #ff002b) drop-shadow(18px 0 0 #00ffe1)}12%{transform:scale(1.18) translate(28px,-24px) rotate(4deg);filter:contrast(2.4) brightness(1.35) drop-shadow(-14px 0 0 #ff002b)}24%{transform:scale(1.24) translate(-24px,-18px) rotate(-3.2deg);filter:invert(0.92) contrast(2.8)}38%{transform:scale(1.15) translate(20px,18px) rotate(2.5deg);filter:contrast(2.0) sepia(0.7) hue-rotate(-50deg)}54%{transform:scale(1.08) translate(-14px,10px) rotate(-1.5deg);filter:contrast(1.6)}75%{transform:scale(1.03) translate(8px,-6px) rotate(0.8deg)}100%{transform:scale(1) translate(0,0) rotate(0deg);filter:none}}
.nightmare-jolt{animation:nightmareSlam 0.56s cubic-bezier(.12,.96,.24,1.38) both}
@keyframes smoothEnterRoom{0%{transform:scale(0.86);opacity:0.2;filter:brightness(0.3)}100%{transform:scale(1);opacity:1;filter:brightness(1)}}
.room-enter-anim{animation:smoothEnterRoom 0.75s cubic-bezier(0.22,1,0.36,1) both}
@keyframes horrorTwitch{0%,100%{margin-left:0px;margin-top:0px}20%{margin-left:-14px;margin-top:6px;filter:contrast(1.85) drop-shadow(10px 0 0 rgba(255,0,35,0.85))}40%{margin-left:16px;margin-top:-8px;filter:invert(0.88) contrast(2.4)}60%{margin-left:-10px;margin-top:-5px;filter:contrast(1.7) drop-shadow(-10px 0 0 rgba(0,255,220,0.8))}80%{margin-left:12px;margin-top:7px}}
.twitching{animation:horrorTwitch 0.24s steps(2,end) 2}
@keyframes subtleGlitch{0%{transform:translate(0,0)}35%{transform:translate(-6px,2px);filter:drop-shadow(6px 0 0 rgba(255,0,40,0.65))}70%{transform:translate(6px,-2px)}100%{transform:translate(0,0);filter:none}}
.micro-glitch{animation:subtleGlitch 0.14s linear both}
.scene-layer{position:absolute;inset:0;display:none;flex-direction:column;justify-content:space-between;overflow:hidden}
.scene-layer.active{display:flex}
.door-frame{position:relative;flex:1;width:100%;background:#010102;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer}
.slit-window{position:relative;width:100%;height:62px;overflow:hidden;background:#000;box-shadow:0 0 45px #000 inset,0 0 25px rgba(184,20,28,0.28);border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);transition:height 0.04s cubic-bezier(0.04,0.99,0.12,1);display:flex;align-items:center;justify-content:center}
.slit-window.shut-trap{height:2px!important}
.slit-window.wide{height:100%!important;border:none}
.slit-eye-img{width:118%;max-width:none;height:auto;object-fit:cover;filter:brightness(0.85) contrast(1.28);transition:transform 0.03s cubic-bezier(0.03,0.99,0.1,1),filter 0.04s;pointer-events:none}
.slit-eye-img.horror-neg{transform:scale(1.85) translate(-14px,6px)!important;filter:invert(0.96) contrast(3.0) brightness(1.2)!important}
.slit-eye-img.close-up{transform:scale(2.55)!important;filter:brightness(1.1) contrast(1.75) drop-shadow(0 0 40px rgba(245,10,22,0.95))!important}
.corridor-stage{position:relative;flex:1;width:100%;background:#010101;display:flex;align-items:center;justify-content:center;overflow:hidden}
.fig1-img{width:100%;height:100%;object-fit:contain;transform-origin:50% 21%!important;opacity:0.22;transform:scale(0.84);filter:contrast(1.28) brightness(0.72);transition:transform 0.03s cubic-bezier(0.02,0.99,0.08,1),opacity 0.03s,filter 0.03s;pointer-events:none}
.fig1-img.step-ghost-1{opacity:0.95!important;transform:scale(1.22) translate(-18px,6px) rotate(-2deg)!important;filter:invert(0.95) contrast(2.8)!important}
.fig1-img.step-ghost-2{opacity:1!important;transform:scale(1.48) translate(16px,-6px) rotate(2.2deg)!important;filter:contrast(2.3) sepia(0.9) hue-rotate(-55deg)!important}
.fig1-img.front-close{opacity:1!important;transform:scale(1.82)!important;filter:contrast(1.6) brightness(1.08) drop-shadow(0 0 42px rgba(235,10,22,0.95))!important}
.fig1-img.recede-back{opacity:0.96!important;transition:transform 0.48s cubic-bezier(0.22,1,0.36,1),filter 0.42s!important;filter:contrast(1.28) brightness(0.98)!important}
.flashlight-mask{position:absolute;inset:0;z-index:15;background:radial-gradient(circle 82px at 50% 50%,transparent 6%,rgba(1,1,3,0.97) 100%);cursor:crosshair}
.flashlight-mask.off{opacity:0;pointer-events:none}
.corner-stage{position:relative;flex:1;width:100%;background:#020103;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer}
.fig2-img{width:100%;height:100%;object-fit:contain!important;object-position:center center;transform-origin:50% 26%!important;opacity:0.25;transform:scale(1.0);filter:brightness(0.65) contrast(1.18);transition:opacity 0.03s ease,transform 0.04s cubic-bezier(0.02,0.99,0.08,1),filter 0.04s;pointer-events:none}
.fig2-img.dark-blink{opacity:0!important}
.fig2-img.horror-neg{opacity:1!important;transform:scale(1.45) rotate(-5deg) translate(-12px,4px)!important;filter:invert(0.94) contrast(2.8) sepia(0.9) hue-rotate(-55deg)!important}
.fig2-img.lit{opacity:1;filter:brightness(1.05) contrast(1.16)}
.fig2-img.near-smile{opacity:1!important;transform:scale(1.78) rotate(1.5deg)!important;filter:brightness(1.16) contrast(1.52) drop-shadow(0 0 38px rgba(235,10,22,0.92))!important}
.fig2-img.recede-back{opacity:1!important;transition:transform 0.48s cubic-bezier(0.22,1,0.36,1),filter 0.42s!important}
.ember-dot{position:absolute;left:22%;top:47%;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle,#ff2a1f 0%,rgba(180,20,25,0) 75%);box-shadow:0 0 18px #ff1e14;z-index:20;pointer-events:none;animation:emberPulse 1.6s infinite ease-in-out}
@keyframes emberPulse{0%,100%{transform:scale(0.8);opacity:0.35}50%{transform:scale(1.45);opacity:1}}
.mist-stage{position:relative;flex:1;width:100%;background:#030305;display:flex;align-items:center;justify-content:center;overflow:hidden}
.fig4-img{width:100%;height:100%;object-fit:contain;transform:scale(1.12);filter:contrast(1.18) brightness(0.96);transition:transform 0.03s cubic-bezier(0.02,0.99,0.08,1),filter 0.04s;pointer-events:none}
.fig4-img.horror-neg{transform:scale(1.65) translate(10px,-6px)!important;filter:invert(0.92) contrast(2.7) sepia(0.8) hue-rotate(-50deg)!important}
.fig4-img.press-close{transform:scale(2.15) translateY(-2%)!important;filter:contrast(1.55) brightness(1.1) drop-shadow(0 0 38px rgba(235,10,22,0.92))!important}
.fig4-img.recede-back{transition:transform 0.48s cubic-bezier(0.22,1,0.36,1),filter 0.42s!important}
#fogCanvas{position:absolute;inset:0;width:100%;height:100%;z-index:20;cursor:pointer;transition:opacity 0.06s}
.call-stage{position:relative;flex:1;width:100%;background:radial-gradient(circle at 50% 26%,#1c070b 0%,#020204 78%);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:20px 20px 100px;gap:14px;overflow:hidden}
.caller-ava{width:96px;height:96px;border-radius:50%;overflow:hidden;border:1.5px solid rgba(220,30,40,0.5);box-shadow:0 0 34px rgba(184,20,28,0.6);animation:ringShake 1.3s infinite}
@keyframes ringShake{0%,100%{transform:scale(1)}10%,30%{transform:scale(1.06) rotate(-2.5deg)}20%,40%{transform:scale(1.06) rotate(2.5deg)}}
.caller-ava img{width:100%;height:100%;object-fit:cover}
.caller-title{font-size:18px;font-weight:800;color:#f5ecea;margin-top:8px;letter-spacing:1px}
.caller-sub{font-size:10.5px;color:#b85c62;margin-top:3px;font-weight:600}
.audio-wave-line{display:flex;align-items:center;justify-content:center;gap:4px;height:22px}
.audio-wave-line i{display:inline-block;width:2.5px;height:8px;background:#cf232e;border-radius:2px;animation:waveMove 0.8s infinite ease-in-out}
.audio-wave-line i:nth-child(2n){animation-delay:0.18s;height:18px}
.audio-wave-line i:nth-child(3n){animation-delay:0.36s;height:13px}
@keyframes waveMove{0%,100%{transform:scaleY(0.4);opacity:0.35}50%{transform:scaleY(1.45);opacity:1}}
.call-btns{display:flex;justify-content:space-around;width:100%;max-width:240px}
.c-btn{width:54px;height:54px;border-radius:50%;border:none;color:#fff;font-size:10.5px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.c-btn.hangup{background:#a81820;box-shadow:0 0 18px rgba(184,20,28,0.65)}
.c-btn.answer{background:#236b4a;box-shadow:0 0 18px rgba(35,107,74,0.55)}
.altar-stage{position:relative;flex:1;width:100%;background:radial-gradient(circle at 50% 15%,#18060a 0%,#030204 80%);overflow-y:auto;padding:12px 12px 115px;display:flex;flex-direction:column;gap:11px}
.altar-card{background:rgba(12,10,15,0.88);border:1px solid rgba(255,255,255,0.09);border-radius:10px;padding:10px 11px}
.ac-head{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:800;color:#ff9ea4;margin-bottom:7px}
.hide-doors-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hd-item{background:linear-gradient(180deg,#140d11,#080609);border:1px solid rgba(220,30,40,0.4);border-radius:8px;padding:10px 6px;text-align:center;cursor:pointer;transition:0.18s;position:relative;overflow:hidden}
.hd-item:active{transform:scale(0.95);border-color:#ff1e29}
.hd-icon{font-size:20px;margin-bottom:4px}
.hd-name{font-size:10px;font-weight:700;color:#e6d6d6}
.hd-sub{font-size:8.8px;color:#8c7878;margin-top:2px}
.relic-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.relic-slot{background:#08070b;border:1px solid rgba(255,255,255,0.1);border-radius:7px;padding:6px 2px;text-align:center;cursor:pointer}
.relic-slot.found{background:rgba(184,20,28,0.24);border-color:#ff3b47;box-shadow:0 0 10px rgba(255,30,41,0.35)}
.rs-ico{font-size:15px}
.rs-txt{font-size:8.5px;color:#b5a4a4;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.darkroom-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.dr-thumb{aspect-ratio:3/4;border-radius:6px;overflow:hidden;position:relative;border:1px solid rgba(255,255,255,0.14);cursor:pointer;background:#000}
.dr-thumb img{width:100%;height:100%;object-fit:cover;filter:contrast(1.2) brightness(0.88);transition:0.2s}
.dr-thumb:hover img{transform:scale(1.08);filter:contrast(1.3) brightness(1.05)}
.dr-badge{position:absolute;bottom:2px;right:3px;background:rgba(0,0,0,0.75);color:#ff6e75;font-family:monospace;font-size:8px;padding:1px 4px;border-radius:3px}
.ambush-overlay{position:absolute;inset:0;z-index:86;background:#010102;display:none;align-items:center;justify-content:center;overflow:hidden;cursor:pointer}
.ambush-overlay.active{display:flex}
.ambush-overlay img{width:100%;height:100%;object-fit:contain!important;transform-origin:50% 20%;transform:scale(0.75);opacity:0}
.ambush-overlay img.phase-neg-1{opacity:1;transform:scale(1.15) translate(-16px,8px) rotate(-2.5deg)!important;filter:invert(0.96) contrast(2.8) brightness(1.2);transition:none}
.ambush-overlay img.phase-neg-2{opacity:1;transform:scale(1.28) translate(14px,-6px) rotate(2deg)!important;filter:contrast(2.5) sepia(0.95) hue-rotate(-55deg);transition:none}
.ambush-overlay img.phase-lunge{opacity:1;transform:scale(1.42) translateY(2%)!important;filter:contrast(1.58) brightness(1.08) drop-shadow(0 0 38px rgba(240,10,22,0.95));transition:transform 0.04s cubic-bezier(0.02,0.99,0.08,1)}
.ambush-overlay img.phase-recede{opacity:0.96;transform:scale(0.92) translateY(0%)!important;filter:contrast(1.26) brightness(0.96);transition:transform 0.5s cubic-bezier(0.22,1,0.36,1),filter 0.45s,opacity 0.45s}
.whisper-caption{position:absolute;bottom:8px;left:10px;right:10px;z-index:45;background:rgba(6,5,8,0.92);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.1);border-left:3px solid #ff1e29;border-radius:10px;padding:8px 11px;box-shadow:0 4px 20px rgba(0,0,0,0.85)}
.wc-narrator{font-size:10.2px;color:#d6989c;line-height:1.42;margin-bottom:4px;padding-bottom:4px;border-bottom:1px dashed rgba(255,255,255,0.08);font-style:italic}
.wc-kr{font-size:11.2px;font-weight:700;color:#f5e8e8;line-height:1.38}
.wc-cn{font-size:10.3px;color:#b5a6a4;margin-top:2px;line-height:1.35}
.wc-choices{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;pointer-events:auto}
.wc-choice-pill{background:rgba(184,20,28,0.22);border:1px solid rgba(255,50,60,0.42);color:#ffd4d6;font-size:9.8px;font-weight:600;padding:3px 8px;border-radius:12px;cursor:pointer;transition:0.15s}
.wc-choice-pill:active{background:#ff1e29;color:#fff;transform:scale(0.95)}
.control-deck{background:#09080c;border-top:1px solid rgba(255,255,255,0.08);padding:7px 12px;z-index:35;display:flex;flex-direction:column;gap:5px}
.slider-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:10px;color:#8c8280}
.slider-row input{flex:1;accent-color:#ff1e29;height:3.5px;cursor:pointer}
.btn-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.act-btn{background:#141218;border:1px solid rgba(255,255,255,0.09);color:#e2d8d6;padding:7px 4px;border-radius:7px;font-size:10.2px;font-weight:600;cursor:pointer;text-align:center;transition:0.15s}
.act-btn:active{transform:scale(0.95);background:rgba(184,20,28,0.45);border-color:#ff1e29}`;

  P.stage().innerHTML = `<style>${css}</style>
<div class="n38-shell" id="phoneShell">
  <div class="vhs-scanlines"></div>
  <div class="creepy-vignette" id="creepyVignette"></div>
  <div class="n38-toast-tip" id="n38ToastTip">已触发</div>
  <div class="blackout-veil" id="blackoutVeil"><div class="fake-spinner"></div><span id="blackoutTxt">LOW BATTERY 1% · SHUTTING DOWN...</span></div>
  <div class="red-strobe-veil" id="redStrobeVeil"></div>
  <div class="blood-hand-overlay" id="bloodHandOverlay"><img class="real-blood-hand-img" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0ac64978e5e.jpeg" alt="真实血手印"></div>
  <div class="hijack-curse-overlay" id="hijackCurseOverlay"><div id="curseTextContainer"></div></div>
  <div class="multi-eyes-overlay" id="multiEyesOverlay"><canvas id="glitchScreenCanvas"></canvas><div id="eyeSwarmContainer"></div></div>

  <div class="boot-screen" id="bootScreen">
    <canvas id="bootInteractiveCanvas"></canvas>
    <div class="boot-ghost-flash" id="bootGhostFlash" onclick="N38.triggerBootTouchInteraction(event)">
      <img id="bootGhostImg" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0ab6eed5daf.jpeg" alt="">
    </div>
    <div class="threshold-gate" id="thresholdGate" onclick="N38.openThresholdDoors()">
      <div class="gate-leaf left-door"><div class="door-panel-carve"></div><div class="door-handle-ring"></div></div>
      <div class="gate-leaf right-door"><div class="door-handle-ring"></div><div class="door-panel-carve"></div></div>
      <div class="gate-center-seam">
        <div class="eerie-bts-emblem" style="margin-bottom:8px;"><span class="bts-glyph">BTS</span></div>
        <div class="seam-title">🕯️ 03:33 · 走廊尽头的衣帽间</div>
        <div class="seam-sub">管风琴的尾音在走廊里消散，木门内侧响起了另一首诡谲走音的发条八音盒……<br>"문 안 잠갔어, 꼬맹아... 직접 열고 들어와."</div>
        <div class="seam-btn">🖐️ 推开这扇门（切入古宅八音盒）</div>
      </div>
    </div>
    <div class="boot-top-hud">
      <div class="boot-music-strip">
        <div class="bm-left"><div class="bm-bars" id="bootMusicBars"><i></i><i></i><i></i><i></i></div><span id="bootSongTitle">⛪ 开屏曲 A：午夜管风琴 & 宿命丧钟</span></div>
        <button type="button" class="bm-toggle" id="bootMusicToggleBtn" onclick="N38.toggleBootRequiem(event)">🔊 配乐: 自动</button>
      </div>
      <div class="ritual-slots" id="ritualSlots">
        <div class="r-slot" id="rSlot0" onclick="N38.jumpToBootFrame(0)">Ⅰ</div><div class="r-slot" id="rSlot1" onclick="N38.jumpToBootFrame(1)">Ⅱ</div>
        <div class="r-slot" id="rSlot2" onclick="N38.jumpToBootFrame(2)">Ⅲ</div><div class="r-slot" id="rSlot3" onclick="N38.jumpToBootFrame(3)">Ⅳ</div>
        <div class="r-slot" id="rSlot4" onclick="N38.jumpToBootFrame(4)">Ⅴ</div><div class="r-slot" id="rSlot5" onclick="N38.jumpToBootFrame(5)">Ⅵ</div>
        <div class="r-slot" id="rSlot6" onclick="N38.jumpToBootFrame(6)">Ⅶ</div><div class="r-slot" id="rSlot7" onclick="N38.jumpToBootFrame(7)">Ⅷ</div>
      </div>
      <div class="boot-telemetry"><span>TEMP: <b id="bootTemp">18.4°C</b></span><span>DIST: <b id="bootDist">2.80m</b></span><span>FRAME: <b id="bootPctTxt">0 / 8</b></span></div>
    </div>
    <div class="boot-center" id="bootCenterBox">
      <div class="eerie-bts-emblem"><span class="bts-glyph">BTS</span></div>
      <div class="sigil-ring" onclick="N38.startHauntedBootSequence()">
        <div class="fingerprint-core"><svg class="fp-svg" viewBox="0 0 24 24"><path d="M12 2a9 9 0 0 0-9 9v3c0 1.66 1.34 3 3 3"/><path d="M12 2a9 9 0 0 1 9 9v2c0 2.76-2.24 5-5 5"/><path d="M12 6a5 5 0 0 0-5 5v4c0 2.21 1.79 4 4 4"/><path d="M12 6a5 5 0 0 1 5 5v1c0 1.66-1.34 3-3 3"/><path d="M12 10a1 1 0 0 0-1 1v5c0 1.66 1.34 3 3 3"/></svg></div>
      </div>
      <div class="boot-hint" id="bootHintTxt">触碰血印 · 奏响管风琴安魂序曲</div>
    </div>
    <div class="boot-bottom-deck">
      <div class="boot-whisper-box" id="bootWhisperBox">
        <div class="bw-narr" id="bwNarr">［午夜 03:33，沉重的教堂管风琴与丧钟在夜雾里敲响，卧室门把手缓缓往下压了一寸……］</div>
        <div class="bw-kr" id="bwKr">"...새벽 세 시 반이네. 내 기척 들려, 꼬맹아?"</div>
        <div class="bw-cn" id="bwCn">「……凌晨三点半了。听见哥哥靠近的动静了吗，${uName}？」</div>
      </div>
      <div class="boot-ecg-bar">
        <canvas id="ecgCanvas"></canvas>
        <span class="ecg-lbl" id="bootBpmTxt">♥ 72 BPM</span>
        <div class="boot-ctrl-pills">
          <button type="button" class="boot-mini-btn" onclick="N38.triggerBootTouchInteraction(event)">🕯️ 感应气息</button>
          <button type="button" class="boot-mini-btn" id="bootNextBtn" onclick="N38.manualNextBootFrame(event)">下一帧 ▷</button>
        </div>
      </div>
    </div>
  </div>

  <div class="ios-top"><span>03:33</span><span style="color:#e03842;">● REC · -6.4°C</span><span>04%</span></div>
  <div class="dual-city-bar"><div><span class="dc-dot"></span><span>${cCityTxt}</span></div><div><span>${uCityTxt}</span></div></div>
  <div class="haunt-header">
    <div class="hh-title"><span class="bts-glyph" style="font-size:10px;letter-spacing:3px;padding-left:3px;">BTS</span><span>· NO.38</span></div>
    <div class="top-ctrl-group">
      <button type="button" class="relic-counter-pill" id="relicTopBtn" onclick="N38.switchAct(6)">🗝️ 信物 0/5</button>
      <button type="button" class="pill-btn" onclick="N38.replayBootScreen()">🕯️ 开机</button>
      <button type="button" class="pill-btn" id="bgmBtn" onclick="N38.togglePlayroomMusicBox()">🎵 游玩曲B: 关</button>
    </div>
  </div>

  <div class="act-tabs">
    <div class="act-tab active" onclick="N38.switchAct(1)">Ⅰ·门缝</div>
    <div class="act-tab" onclick="N38.switchAct(2)">Ⅱ·木门</div>
    <div class="act-tab" onclick="N38.switchAct(3)">Ⅲ·暗角</div>
    <div class="act-tab" onclick="N38.switchAct(4)">Ⅳ·雾窗</div>
    <div class="act-tab" onclick="N38.switchAct(5)">Ⅴ·来电</div>
    <div class="act-tab" onclick="N38.switchAct(6)" style="color:#ff858c;">Ⅵ·血契</div>
  </div>

  <div class="stage-viewport" id="stageViewport">
    <canvas id="tvStaticCanvas"></canvas>
    <canvas id="frostCrackCanvas"></canvas>
    <div class="ambush-overlay" id="ambushOverlay" onclick="this.classList.remove('active')"><img id="ambushFullImg" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0a88ebd19ac.jpeg" alt=""></div>

    <div class="scene-layer active" id="act1Layer">
      <div class="hidden-relic-spot" id="relicSpot0" style="top:16px;right:16px;" onclick="N38.collectRelic(0,event)">💍</div>
      <div class="door-frame" id="doorFrame" onmousemove="N38.handleEyeFollow(event)" ontouchmove="N38.handleEyeFollowTouch(event)" onclick="N38.triggerAct1SmartScare()">
        <div class="slit-window" id="slitWindow"><img id="imgAct3Eye" class="slit-eye-img" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0a88e827708.jpeg" alt=""></div>
      </div>
      <div class="whisper-caption" id="capAct1">
        <div class="wc-narrator" id="narrAct1">［衣帽间的橡木门板虚掩着一道窄缝，冷冽的雪松气息顺着缝隙渗出来。黑暗里，一双微卷刘海下的乌黑眼睛正卡在门缝中央盯着你。（右上角似乎有什么东西在闪光）］</div>
        <div class="wc-kr" id="krAct1">"...아직 안 잤네, 꼬맹아. 왜 문 앞에서 망설여, 이리 와."</div>
        <div class="wc-cn" id="cnAct1">「……还没睡啊，${uName}。怎么站在门前发呆，过来一点。」</div>
        <div class="wc-choices">
          <span class="wc-choice-pill" onclick="N38.act1StoryBranch(1)">小声问他：“哥哥在里面多久了？”</span>
          <span class="wc-choice-pill" onclick="N38.act1StoryBranch(2)">伸手想把他的眼睛捂住</span>
          <span class="wc-choice-pill" onclick="N38.act1StoryBranch(3)">假装没看见他，悄悄往后退</span>
        </div>
      </div>
    </div>

    <div class="scene-layer" id="act2Layer">
      <div class="hidden-relic-spot" id="relicSpot1" style="top:18px;left:18px;" onclick="N38.collectRelic(1,event)">⏱️</div>
      <div class="corridor-stage" id="corridorStage" onmousemove="N38.moveFlashlight(event)" ontouchmove="N38.moveFlashlightTouch(event)">
        <img id="imgAct1Cold" class="fig1-img" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0a88ebd19ac.jpeg" alt="">
        <div class="flashlight-mask" id="flashlightMask" onclick="N38.triggerAct2SmartScare()"></div>
      </div>
      <div class="whisper-caption" id="capAct2">
        <div class="wc-narrator" id="narrAct2">［长廊尽头的复古雕花木门边，他身穿敞开的黑夹克斜倚在门框上。垂落的左手指节上那枚冷银戒指在微光里泛着寒意，目光沉沉地锁着你手里的光束。］</div>
        <div class="wc-kr" id="krAct2">"어두운데 왜 혼자 돌아다녀. 불 끄고 손 이리 줘."</div>
        <div class="wc-cn" id="cnAct2">「这么黑怎么一个人乱走。把灯关了，手递给我。」</div>
        <div class="wc-choices">
          <span class="wc-choice-pill" onclick="N38.act2StoryBranch(1)">把手电筒光圈往他胸口移</span>
          <span class="wc-choice-pill" onclick="N38.act2StoryBranch(2)">走过去碰碰他手指上的银戒</span>
          <span class="wc-choice-pill" onclick="N38.act2StoryBranch(3)">“你站在门边做什么，快过来”</span>
        </div>
      </div>
    </div>

    <div class="scene-layer" id="act3Layer">
      <div class="hidden-relic-spot" id="relicSpot2" style="top:20px;right:20px;" onclick="N38.collectRelic(2,event)">🎼</div>
      <div class="corner-stage" onclick="N38.triggerAct3SmartScare()">
        <div class="ember-dot"></div>
        <img id="imgAct2Smile" class="fig2-img lit" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0a88e9d05e8.jpeg" alt="">
      </div>
      <div class="whisper-caption" id="capAct3">
        <div class="wc-narrator" id="narrAct3">［床尾死角的暗影里燃着一点微弱的猩红星火。他蓬松的微卷黑发垂在眉骨前，见你望过来，原本冷寂的唇角忽然勾起一抹玩味又危险的弧度，偏过头无声地冲你笑。］</div>
        <div class="wc-kr" id="krAct3">"왜 그렇게 쳐다봐, ${uKr}. 오빠가 웃으니까 더 무서워?"</div>
        <div class="wc-cn" id="cnAct3">「怎么这么看着我，${uName}。哥哥冲你笑，反而更害怕了？」</div>
        <div class="wc-choices">
          <span class="wc-choice-pill" onclick="N38.act3StoryBranch(1)">跟着他一起歪过头对视</span>
          <span class="wc-choice-pill" onclick="N38.act3StoryBranch(2)">伸手捏住他微凉的脸颊肉</span>
          <span class="wc-choice-pill" onclick="N38.act3StoryBranch(3)">拍拍床沿轻声说：“上来吧”</span>
        </div>
      </div>
    </div>

    <div class="scene-layer" id="act4Layer">
      <div class="hidden-relic-spot" id="relicSpot3" style="top:16px;left:18px;" onclick="N38.collectRelic(3,event)">🕯️</div>
      <div class="mist-stage" id="mistStage">
        <img id="imgAct4Lips" class="fig4-img" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0a88e9c4ebd.jpeg" alt="">
        <canvas id="fogCanvas"></canvas>
      </div>
      <div class="whisper-caption" id="capAct4">
        <div class="wc-narrator" id="narrAct4">［玻璃窗上凝结着一层薄薄的寒霜白雾。雾气后面，他黑色高领毛衣衬得下颌线凌厉分明，微润饱满的红唇几乎贴在冰冷的镜面内侧，呼吸间激起一圈圈涟漪。］</div>
        <div class="wc-kr" id="krAct4">"손끝 차갑다... 입술 이리 대봐, 오빠가 녹여줄게."</div>
        <div class="wc-cn" id="cnAct4">「指尖怎么这么凉……把唇贴过来一点，哥哥替你暖一暖。」</div>
        <div class="wc-choices">
          <span class="wc-choice-pill" onclick="N38.act4StoryBranch(1)">在雾面上写下他的名字</span>
          <span class="wc-choice-pill" onclick="N38.act4StoryBranch(2)">仰起头隔着镜面贴上他的唇</span>
          <span class="wc-choice-pill" onclick="N38.act4StoryBranch(3)">勾住他的黑色衣领往下拉</span>
        </div>
      </div>
    </div>

    <div class="scene-layer" id="act5Layer">
      <div class="hidden-relic-spot" id="relicSpot4" style="top:16px;right:18px;" onclick="N38.collectRelic(4,event)">📼</div>
      <div class="call-stage">
        <div style="text-align:center;"><div class="caller-ava" style="margin:0 auto;"><img id="callerAvaImg" src="https://img-reg-ab.imagency.cn/a/202611/28/6b0a88e9d05e8.jpeg" alt=""></div><div class="caller-title">${cKr}</div><div class="caller-sub" id="callStatusSub">03:33 AM · 呼入中...</div></div>
        <div class="audio-wave-line"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div class="call-btns">
          <button type="button" class="c-btn hangup" onclick="N38.hangupCall()"><span style="font-size:16px;">✕</span><span>挂断</span></button>
          <button type="button" class="c-btn answer" onclick="N38.answerCall()"><span style="font-size:16px;">✆</span><span>接听</span></button>
        </div>
      </div>
      <div class="whisper-caption" id="capAct5">
        <div class="wc-narrator" id="narrAct5">［手机明明处于无信号状态，却在凌晨三点三十三分剧烈震动起来。听筒里没有电流杂音，只有一道与你房间里完全同步的清浅呼吸声，正贴着你的耳廓起伏。］</div>
        <div class="wc-kr" id="krAct5">"...여보세요, ${uKr}. 숨소리 다 들려."</div>
        <div class="wc-cn" id="cnAct5">「……喂，${uName}。连你屏住呼吸的声音，哥哥都听得一清二楚。」</div>
        <div class="wc-choices">
          <span class="wc-choice-pill" onclick="N38.act5StoryBranch(1)">“你是在电话里，还是在我身后？”</span>
          <span class="wc-choice-pill" onclick="N38.act5StoryBranch(2)">软下声音：“哥哥别吓我了…”</span>
          <span class="wc-choice-pill" onclick="N38.act5StoryBranch(3)">直接锁屏把手机扣在枕头下</span>
        </div>
      </div>
    </div>

    <div class="scene-layer" id="act6Layer">
      <div class="altar-stage">
        <div class="altar-card">
          <div class="ac-head"><span>🚪 午夜捉迷藏 · 猜猜他在哪扇门后呼吸？</span><span style="font-size:9.5px;color:#aaa;" id="hideScoreTxt">点击木门开启</span></div>
          <div class="hide-doors-grid">
            <div class="hd-item" onclick="N38.playHideAndSeekDoor(0)"><div class="hd-icon">🚪</div><div class="hd-name">左侧衣帽间门</div><div class="hd-sub">门缝渗出雪松香</div></div>
            <div class="hd-item" onclick="N38.playHideAndSeekDoor(1)"><div class="hd-icon">🪞</div><div class="hd-name">中央梳妆镜门</div><div class="hd-sub">镜面结着白霜</div></div>
            <div class="hd-item" onclick="N38.playHideAndSeekDoor(2)"><div class="hd-icon">🕯️</div><div class="hd-name">右侧地下室门</div><div class="hd-sub">传来八音盒声</div></div>
          </div>
        </div>
        <div class="altar-card">
          <div class="ac-head"><span>🗝️ 暗夜遗落信物柜（在Ⅰ~Ⅴ幕角落拾取）</span><span style="font-size:9.5px;color:#ff6e75;" id="relicCountSub">0 / 5 已唤醒</span></div>
          <div class="relic-grid">
            <div class="relic-slot" id="rBox0" onclick="N38.inspectRelicDetail(0)"><div class="rs-ico">💍</div><div class="rs-txt">冷银尾戒</div></div>
            <div class="relic-slot" id="rBox1" onclick="N38.inspectRelicDetail(1)"><div class="rs-ico">⏱️</div><div class="rs-txt">03:33怀表</div></div>
            <div class="relic-slot" id="rBox2" onclick="N38.inspectRelicDetail(2)"><div class="rs-ico">🎼</div><div class="rs-txt">暗夜曲谱</div></div>
            <div class="relic-slot" id="rBox3" onclick="N38.inspectRelicDetail(3)"><div class="rs-ico">🕯️</div><div class="rs-txt">半截红烛</div></div>
            <div class="relic-slot" id="rBox4" onclick="N38.inspectRelicDetail(4)"><div class="rs-ico">📼</div><div class="rs-txt">方言磁带</div></div>
          </div>
        </div>
        <div class="altar-card">
          <div class="ac-head"><span>📸 03:33 灵异暗房底片全集（共12张真图）</span><span style="font-size:9.5px;color:#aaa;">点击底片触发显影</span></div>
          <div class="darkroom-grid" id="darkroomGrid"></div>
        </div>
      </div>
      <div class="whisper-caption" id="capAct6">
        <div class="wc-narrator" id="narrAct6">［血契祭坛的红烛静静燃烧。你可以敲开三扇木门与他玩午夜捉迷藏，或是触碰那十二张显影底片。］</div>
        <div class="wc-kr" id="krAct6">"나랑 숨바꼭질할래, 보물아? 문 잘못 열면... 오빠한테 바로 잡힌다."</div>
        <div class="wc-cn" id="cnAct6">「要跟哥哥玩捉迷藏吗，${uName}？要是敲错了门……会被我当场抓进怀里哦。」</div>
      </div>
    </div>
  </div>

  <div class="control-deck">
    <div id="ctrlAct1">
      <div class="slider-row"><span>门缝与瞳孔距离</span><input type="range" id="slitRange" min="18" max="240" value="62" oninput="N38.adjustSlitHeight(this.value)"><span id="slitValTxt">62px</span></div>
      <div class="btn-grid" style="margin-top:5px;"><button type="button" class="act-btn" onclick="N38.triggerAct1SmartScare()">凑近门缝</button><button type="button" class="act-btn" onclick="N38.touchSlitFinger()">指尖碰触</button><button type="button" class="act-btn" onclick="N38.triggerMultiEyesMatrixScare()">凝视深处</button></div>
    </div>
    <div id="ctrlAct2" style="display:none;">
      <div class="slider-row"><span>镜头焦距</span><input type="range" id="fig1ScaleRange" min="75" max="190" value="84" oninput="N38.manualScaleFig1(this.value)"><span id="fig1ScaleTxt">84%</span></div>
      <div class="btn-grid" style="margin-top:5px;"><button type="button" class="act-btn" onclick="N38.toggleFlashlightMode()">调整光束</button><button type="button" class="act-btn" onclick="N38.triggerAct2SmartScare()">照向门框</button><button type="button" class="act-btn" onclick="N38.triggerRealBloodHandSlamScare()">退后半步</button></div>
    </div>
    <div id="ctrlAct3" style="display:none;">
      <div class="slider-row"><span>画面距离</span><input type="range" id="fig2ScaleRange" min="70" max="190" value="100" oninput="N38.adjustFig2Scale(this.value)"><span id="fig2ScaleTxt">100%</span></div>
      <div class="btn-grid" style="margin-top:5px;"><button type="button" class="act-btn" onclick="N38.triggerAct3SmartScare()">走近床尾</button><button type="button" class="act-btn" onclick="N38.touchSmileHair()">碰他发梢</button><button type="button" class="act-btn" onclick="N38.triggerGravityNeckSnapScare()">凝视星火</button></div>
    </div>
    <div id="ctrlAct4" style="display:none;">
      <div class="slider-row"><span>镜面距离</span><input type="range" id="fig4ScaleRange" min="90" max="200" value="112" oninput="N38.adjustFig4Scale(this.value)"><span id="fig4ScaleTxt">112%</span></div>
      <div class="btn-grid" style="margin-top:5px;"><button type="button" class="act-btn" onclick="N38.triggerAct4SmartScare()">屏息贴近</button><button type="button" class="act-btn" onclick="N38.touchCollarJaw()">摩挲衣领</button><button type="button" class="act-btn" onclick="N38.triggerHijackCurseScare()">擦拭水痕</button></div>
    </div>
    <div id="ctrlAct5" style="display:none;">
      <div class="btn-grid"><button type="button" class="act-btn" onclick="N38.listenBreathTrack(1)">贴紧听筒</button><button type="button" class="act-btn" onclick="N38.triggerFakeShutdownScare()">查看电量</button><button type="button" class="act-btn" onclick="N38.hangupCall()">结束通话</button></div>
    </div>
    <div id="ctrlAct6" style="display:none;">
      <div class="btn-grid"><button type="button" class="act-btn" onclick="N38.unlockAllRelicsAtOnce()">🗝️ 一键唤醒全信物</button><button type="button" class="act-btn" onclick="N38.triggerRealBloodHandSlamScare()">🩸 印下血手契约</button><button type="button" class="act-btn" onclick="N38.triggerMultiEyesMatrixScare()">👁️ 花屏百眼瞬移</button></div>
    </div>
  </div>
</div>`;

  var currentAct = 1, bootRunning = false, bootIdx = 0, bootStepTimer = null, bootSurpriseTimer = null, currentBpm = 72;
  var userScaleAct1 = 62, userScaleAct2 = 84, userScaleAct3 = 100, userScaleAct4 = 112;
  var act1ScareStep = 0, act2ScareStep = 0, act3ScareStep = 0, act4ScareStep = 0;

  var REAL_BLOOD_HAND_URL = "https://img-reg-ab.imagency.cn/a/202611/28/6b0ac64978e5e.jpeg";
  var EYE_CLOSEUP_URL = "https://img-reg-ab.imagency.cn/a/202611/28/6b0a88e827708.jpeg";
  var preHand = new Image(); preHand.src = REAL_BLOOD_HAND_URL;

  var BOOT_IMGS = "6b0ab6eed5daf,6b0ab6f27a064,6b0ab6f1456f7,6b0ab6f6ab083,6b0ab6ed7cea2,6b0ab6edd2f55,6b0ab6ec64b65,6b0ab6efd15ae".split(",").map(function(x){ return "https://img-reg-ab.imagency.cn/a/202611/28/" + x + ".jpeg"; });
  var PLAY_IMGS = "6b0a88ebd19ac,6b0a88e9d05e8,6b0a88e827708,6b0a88e9c4ebd".split(",").map(function(x){ return "https://img-reg-ab.imagency.cn/a/202611/28/" + x + ".jpeg"; });
  BOOT_IMGS.concat(PLAY_IMGS).forEach(function(url){ var pre = new Image(); pre.src = url; });

  var BOOT_SCRIPTS = D.bootScripts || [
    { dist: "2.40m", temp: "16.2°C", bpm: 84,  narr: "［Ⅰ·初醒：低沉庄严的教堂管风琴在夜雾中奏响，一道修长的影子停在了你的门外。］", kr: '"...문을 잠갔네, 꼬맹아. 근데 어쩌지?"', cn: '「……把门锁上了呀，小乖。可是怎么办呢？」' },
    { dist: "1.95m", temp: "12.8°C", bpm: 96,  narr: "［Ⅱ·渗透：午夜丧钟敲响第二下，房间里的温度在以肉眼可见的速度往下掉。］", kr: '"난 이미 네 방 안에 들어와 있는데."', cn: '「哥哥早就已经在你房间里面了。」' },
    { dist: "1.40m", temp: "8.4°C",  bpm: 110, narr: "［Ⅲ·凝视：黑暗深处的轮廓愈发清晰，他的目光隔着夜雾安静地落在你眉心。］", kr: '"불 끄고 이불 속에 숨어도 다 보여."', cn: '「就算关了灯躲进被子里，哥哥也全都看得见。」' },
    { dist: "0.95m", temp: "3.6°C",  bpm: 124, narr: "［Ⅳ·逼近：地板传来极轻的脚步声，停在了距离你床沿不到一米的地方。］", kr: `"숨소리가 떨리네... 무서워, ${uKr}?"`, cn: `「呼吸都在发抖呢……怕我吗，${uName}？」` },
    { dist: "0.55m", temp: "-0.8°C", bpm: 138, narr: "［Ⅴ·俯身：床垫边缘微微下陷了一块，带着雪松冷香的阴影笼罩下来。］", kr: '"도망갈 생각 하지 마. 발목 잡히면 더 못 가."', cn: '「别想往床下跑，被扣住脚踝就更走不掉了。」' },
    { dist: "0.25m", temp: "-3.2°C", bpm: 165, narr: "［Ⅵ·掌印覆压：他微凉的发梢擦过你的脸侧，一只染血的手掌骤然拍上镜面——］", kr: '"네 귓가에 내 차가운 숨결 느껴지지?"', cn: '「感觉到哥哥贴着你耳垂的凉气了吗？」' },
    { dist: "0.05m", temp: "-5.1°C", bpm: 174, narr: "［Ⅶ·鼻尖相抵：他的手指轻轻搭上你的眼尾，迫使你看向他深不见底的瞳孔。］", kr: '"눈 감지 마. 오빠 얼굴 똑바로 봐야지."', cn: '「不许闭眼。乖乖睁开眼睛看着哥哥。」' },
    { dist: "0.00m", temp: "-6.4°C", bpm: 186, narr: "［Ⅷ·终局降临：他牵住你的指尖引向衣帽间——那扇半掩的雕花木门已经在等你了。］", kr: '"다 왔다, 내 보물. 이제 옷장 문을 열어봐."', cn: '「已经贴到你身后了，小宝。现在……推开眼前那扇门吧。」' }
  ];

  var RELICS_DATA = D.relicsData || [
    { name: "冷银尾戒", found: false, narr: "［你拾起了门缝下那枚冰凉的银戒，戒圈内侧刻着极小的 J.HSK 与你的名字缩写。］", kr: `"내 반지 주웠네? 끼는 순간 못 빼, ${uKr}."`, cn: `「捡到哥哥的戒指了？戴上可就摘不下来了哦，${uName}。」` },
    { name: "03:33怀表", found: false, narr: "［雕花木门框边挂着一只停在 03:33 的古董银怀表，贴在耳边却能听见他的心跳声。］", kr: '"시간은 멈췄어도 내 심장은 너 때문에 계속 뛰잖아."', cn: '「就算时间停在三点半，哥哥的心脏还是因为你在跳啊。」' },
    { name: "暗夜曲谱", found: false, narr: "［床尾暗影里落着一页手写曲谱，五线谱的每一个音符下面写的全都是你的名字。］", kr: '"밤마다 네 생각 하면서 쓴 곡이야. 들어볼래?"', cn: '「每个深夜想着你写下的曲子。想听哥哥亲口哼给你听吗？」' },
    { name: "半截红烛", found: false, narr: "［窗台边放着半截未燃尽的暗红蜡烛，烛身上还残留着他微凉的指印与雪松香。］", kr: '"촛불 끄지 마... 불 꺼지면 오빠가 바로 덮칠 거니까."', cn: '「别吹灭蜡烛……因为灯一灭，哥哥就会立刻扑上去抱紧你。」' },
    { name: "方言磁带", found: false, narr: "［一盘老旧的微型磁带，按下播放键，沙沙声里传出他低哑温柔的光州方言梦话。］", kr: '"우리 애기... 겁내지 마라, 오빠가 평생 지켜줄게."', cn: '「我的乖乖……别怕，哥哥会一辈子守着你的。」' }
  ];

  var audioCtx = null, bootBgmTimer = null, bootOrganOsc1 = null, bootOrganOsc2 = null, bootOrganGain = null;
  var bootBgmMuted = false, bootBgmPlaying = false, bootBgmPausedForScare = false, bootChordStep = 0;
  var ORGAN_CHORDS = "146.83,220.00,293.66,349.23|116.54,174.61,233.08,293.66|130.81,196.00,261.63,311.13|110.00,164.81,220.00,277.18".split("|").map(function(s){ return s.split(",").map(Number); });
  var organBellNotes = "587.33,523.25,466.16,440.00".split(",").map(Number);
  var PLAYROOM_MUSICBOX_NOTES = "739.99,880.00,1108.73,987.77,880.00,830.61,739.99,659.25,587.33,659.25,739.99,554.37,493.88,587.33,739.99,659.25,554.37,523.25".split(",").map(Number);

  function ensureAudio() {
    if (!audioCtx) { var AC = window.AudioContext || window.webkitAudioContext; audioCtx = new AC(); }
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  function startBootGothicRequiem() {
    if (bootBgmMuted || bootBgmPlaying) return;
    ensureAudio(); stopPlayroomMusicBox();
    bootBgmPlaying = true; bootBgmPausedForScare = false; bootChordStep = 0;
    document.getElementById("bootMusicBars").classList.add("playing");
    document.getElementById("bootSongTitle").textContent = "⛪ 开屏曲 A：午夜管风琴 & 宿命丧钟";
    document.getElementById("bootMusicToggleBtn").textContent = "🔊 配乐: 开";

    bootOrganOsc1 = audioCtx.createOscillator(); bootOrganOsc2 = audioCtx.createOscillator();
    var filter = audioCtx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 340;
    bootOrganGain = audioCtx.createGain();
    bootOrganOsc1.type = "sawtooth"; bootOrganOsc2.type = "triangle";
    bootOrganOsc1.frequency.value = ORGAN_CHORDS.at(0).at(0);
    bootOrganOsc2.frequency.value = ORGAN_CHORDS.at(0).at(1);
    bootOrganGain.gain.value = 0.055;
    bootOrganOsc1.connect(filter); bootOrganOsc2.connect(filter); filter.connect(bootOrganGain); bootOrganGain.connect(audioCtx.destination);
    bootOrganOsc1.start(); bootOrganOsc2.start();

    function playOrganMeasure() {
      if (!bootBgmPlaying || bootBgmMuted || bootBgmPausedForScare) return;
      var now = audioCtx.currentTime;
      var chord = ORGAN_CHORDS.at(bootChordStep % ORGAN_CHORDS.length);
      if (bootOrganOsc1 && bootOrganOsc2) {
        bootOrganOsc1.frequency.setTargetAtTime(chord.at(0), now, 0.25);
        bootOrganOsc2.frequency.setTargetAtTime(chord.at(1), now, 0.25);
      }
      Array.of(chord.at(2), chord.at(3)).forEach(function(f) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain(), lp = audioCtx.createBiquadFilter();
        lp.type = "lowpass"; lp.frequency.value = 680; o.type = "sawtooth";
        o.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.038, now + 0.35); g.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
        o.connect(lp); lp.connect(g); g.connect(audioCtx.destination);
        o.start(now); o.stop(now + 1.08);
      });
      var bellFreq = organBellNotes.at(bootChordStep % organBellNotes.length);
      "1,2.41".split(",").map(Number).forEach(function(harm, hIdx) {
        var b = audioCtx.createOscillator(), bg = audioCtx.createGain();
        b.type = "sine"; b.frequency.setValueAtTime(bellFreq * harm, now);
        bg.gain.setValueAtTime(hIdx === 0 ? 0.08 : 0.025, now);
        bg.gain.exponentialRampToValueAtTime(0.0008, now + 1.05);
        b.connect(bg); bg.connect(audioCtx.destination);
        b.start(now); b.stop(now + 1.08);
      });
      bootChordStep++;
    }
    playOrganMeasure();
    bootBgmTimer = setInterval(playOrganMeasure, 1100);
  }

  function stopBootGothicRequiem() {
    bootBgmPlaying = false; clearInterval(bootBgmTimer);
    if (bootOrganOsc1) { try { bootOrganOsc1.stop(); } catch(e){} bootOrganOsc1 = null; }
    if (bootOrganOsc2) { try { bootOrganOsc2.stop(); } catch(e){} bootOrganOsc2 = null; }
    var bars = document.getElementById("bootMusicBars");
    if (bars) bars.classList.remove("playing");
  }

  var bgmPlaying = false, bgmTimer = null, droneOsc = null;
  function stopPlayroomMusicBox() {
    bgmPlaying = false; clearInterval(bgmTimer);
    if (droneOsc) { try { droneOsc.stop(); } catch(e){} droneOsc = null; }
    var btn = document.getElementById("bgmBtn");
    if (btn) { btn.classList.remove("on"); btn.textContent = "🎵 游玩曲B: 关"; }
  }

  function playWetHandSlamAndScratchSound() {
    ensureAudio(); var now = audioCtx.currentTime;
    var slam = audioCtx.createOscillator(), sg = audioCtx.createGain();
    slam.type = "triangle"; slam.frequency.setValueAtTime(145, now); slam.frequency.exponentialRampToValueAtTime(26, now + 0.24);
    sg.gain.setValueAtTime(0.88, now); sg.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    slam.connect(sg); sg.connect(audioCtx.destination); slam.start(now); slam.stop(now + 0.28);

    "2650,2980,3420".split(",").map(Number).forEach(function(f) {
      var sc = audioCtx.createOscillator(), cg = audioCtx.createGain();
      sc.type = "sawtooth"; sc.frequency.setValueAtTime(f, now + 0.14); sc.frequency.linearRampToValueAtTime(f * 0.7, now + 0.98);
      cg.gain.setValueAtTime(0.14, now + 0.14); cg.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      sc.connect(cg); cg.connect(audioCtx.destination); sc.start(now + 0.14); sc.stop(now + 1.02);
    });
  }

  function playNeckSnapAndReverseBoxSound() {
    ensureAudio(); var now = audioCtx.currentTime;
    "0,0.06".split(",").map(Number).forEach(function(dt) {
      var click = audioCtx.createOscillator(), cg = audioCtx.createGain();
      click.type = "square"; click.frequency.setValueAtTime(1850, now + dt); click.frequency.exponentialRampToValueAtTime(210, now + dt + 0.045);
      cg.gain.setValueAtTime(0.7, now + dt); cg.gain.exponentialRampToValueAtTime(0.001, now + dt + 0.05);
      click.connect(cg); cg.connect(audioCtx.destination); click.start(now + dt); click.stop(now + dt + 0.055);
    });
    "311.13,369.99,466.16,622.25".split(",").map(Number).forEach(function(f, i) {
      var rev = audioCtx.createOscillator(), rg = audioCtx.createGain(), t = now + 0.08 + i * 0.12;
      rev.type = "sawtooth"; rev.frequency.setValueAtTime(f * 0.75, t); rev.frequency.exponentialRampToValueAtTime(f * 1.38, t + 0.18);
      rg.gain.setValueAtTime(0.01, t); rg.gain.linearRampToValueAtTime(0.3, t + 0.16); rg.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      rev.connect(rg); rg.connect(audioCtx.destination); rev.start(t); rev.stop(t + 0.23);
    });
  }

  function playViolentHorrorClimaxSound() {
    ensureAudio(); var now = audioCtx.currentTime, dur = 0.52;
    var buf = audioCtx.createBuffer(1, audioCtx.sampleRate * dur, audioCtx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.2));
    var n = audioCtx.createBufferSource(); n.buffer = buf;
    var bp = audioCtx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2600;
    var ng = audioCtx.createGain(); ng.gain.setValueAtTime(0.84, now);
    n.connect(bp); bp.connect(ng); ng.connect(audioCtx.destination); n.start(now);

    var crazyChords = "587.33,622.25,1174.66,2489.0|554.37,659.25,1318.5,3135.96|493.88,523.25,1479.98,2959.96".split("|").map(function(s){ return s.split(",").map(Number); });
    crazyChords.forEach(function(chord, stepIdx) {
      var t = now + stepIdx * 0.11;
      chord.forEach(function(freq, fIdx) {
        var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = (fIdx % 2 === 0) ? "sawtooth" : "square";
        osc.frequency.setValueAtTime(freq, t); osc.frequency.exponentialRampToValueAtTime(freq * 0.82, t + 0.22);
        g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(g); g.connect(audioCtx.destination); osc.start(t); osc.stop(t + 0.25);
      });
    });

    "110,116.54,55".split(",").map(Number).forEach(function(bf) {
      var horn = audioCtx.createOscillator(), hg = audioCtx.createGain();
      horn.type = "sawtooth"; horn.frequency.setValueAtTime(bf, now); horn.frequency.exponentialRampToValueAtTime(24, now + 0.6);
      hg.gain.setValueAtTime(0.46, now); hg.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      horn.connect(hg); hg.connect(audioCtx.destination); horn.start(now); horn.stop(now + 0.66);
    });
  }

  function playBootHeartbeat(freq) {
    ensureAudio(); var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(freq || 60, audioCtx.currentTime); osc.frequency.exponentialRampToValueAtTime(26, audioCtx.currentTime + 0.16);
    g.gain.setValueAtTime(0.35, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.17);
    osc.connect(g); g.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + 0.18);
  }

  function playCloseBreath() {
    ensureAudio(); var dur = 0.85, buf = audioCtx.createBuffer(1, audioCtx.sampleRate * dur, audioCtx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / d.length) * Math.PI);
    var src = audioCtx.createBufferSource(); src.buffer = buf;
    var lp = audioCtx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 540;
    var g = audioCtx.createGain(); g.gain.value = 0.28;
    src.connect(lp); lp.connect(g); g.connect(audioCtx.destination); src.start();
  }

  function playDoorCreakSound() {
    ensureAudio(); var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator(), g = audioCtx.createGain(), lp = audioCtx.createBiquadFilter();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(95, now); osc.frequency.linearRampToValueAtTime(140, now + 0.35); osc.frequency.linearRampToValueAtTime(75, now + 0.85);
    lp.type = "lowpass"; lp.frequency.value = 320;
    g.gain.setValueAtTime(0.16, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.88);
    osc.connect(lp); lp.connect(g); g.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.9);
  }

  var frostTimer = null, frostClearTimer = null;
  function flashSubtleFrostCrack() {
    var cvs = document.getElementById("frostCrackCanvas"), vp = document.getElementById("stageViewport");
    if (!cvs || !vp) return;
    var W = vp.clientWidth || 390, H = vp.clientHeight || 460;
    cvs.width = W; cvs.height = H;
    var ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, W, H);
    Array.of({x: W * 0.18, y: H * 0.2}, {x: W * 0.82, y: H * 0.76}).forEach(function(org) {
      for (var i = 0; i < 9; i++) {
        var ang = (Math.PI * 2 / 9) * i + (Math.random() * 0.4), cx = org.x, cy = org.y;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        for (var s = 0; s < 5; s++) {
          ang += (Math.random() - 0.5) * 0.35;
          cx += Math.cos(ang) * (20 + Math.random() * 28);
          cy += Math.sin(ang) * (20 + Math.random() * 28);
          ctx.lineTo(cx, cy);
        }
        ctx.strokeStyle = "rgba(235, 245, 255, 0.55)"; ctx.lineWidth = 1.0; ctx.stroke();
      }
    });
    clearTimeout(frostTimer); clearTimeout(frostClearTimer);
    cvs.classList.add("flash");
    var vig = document.getElementById("creepyVignette"); if (vig) vig.classList.add("blood-surge");
    var rs = document.getElementById("redStrobeVeil"); if (rs) { rs.classList.remove("boom"); void rs.offsetWidth; rs.classList.add("boom"); }
    frostTimer = setTimeout(function() { cvs.classList.remove("flash"); if (vig) vig.classList.remove("blood-surge"); }, 560);
    frostClearTimer = setTimeout(function() { ctx.clearRect(0, 0, W, H); }, 1200);
  }

  function triggerNightmareJolt() {
    var vp = document.getElementById("stageViewport");
    if (vp) { vp.classList.remove("nightmare-jolt"); void vp.offsetWidth; vp.classList.add("nightmare-jolt"); }
  }

  var tvAnimId = null;
  function startTvStatic() {
    var cvs = document.getElementById("tvStaticCanvas"); if (!cvs) return;
    var ctx = cvs.getContext("2d"); cvs.width = 220; cvs.height = 340; cvs.classList.add("active");
    function draw() {
      var imgData = ctx.createImageData(cvs.width, cvs.height), buf32 = new Uint32Array(imgData.data.buffer);
      for (var i = 0; i < buf32.length; i++) { var v = (Math.random() * 255) | 0; buf32[i] = (255 << 24) | (v << 16) | (v << 8) | v; }
      ctx.putImageData(imgData, 0, 0); tvAnimId = requestAnimationFrame(draw);
    }
    draw();
  }
  function stopTvStatic() {
    var cvs = document.getElementById("tvStaticCanvas"); if (cvs) cvs.classList.remove("active");
    if (tvAnimId) { cancelAnimationFrame(tvAnimId); tvAnimId = null; }
  }

  var eyeSwarmInterval = null, glitchCanvasAnimId = null, decayTimers = [];
  var ripples = [], ecgX = 0, bootSurgeLock = false, bootTouchCycle = 0, hideRound = 0, fogInited = false, wipePts = 0;

  function updateRelicCounterUI() {
    var count = RELICS_DATA.filter(function(r) { return r.found; }).length;
    document.getElementById("relicTopBtn").textContent = "🗝️ 信物 " + count + "/5";
    document.getElementById("relicCountSub").textContent = count + " / 5 已唤醒";
  }

  function showCurrentBootFrame() {
    var total = BOOT_IMGS.length, flashBox = document.getElementById("bootGhostFlash"), flashImg = document.getElementById("bootGhostImg");
    if (bootIdx < total) {
      var info = BOOT_SCRIPTS.at(bootIdx);
      for (var i = 0; i < total; i++) {
        var slot = document.getElementById("rSlot" + i);
        if (slot) slot.className = "r-slot" + (i < bootIdx ? " done" : (i === bootIdx ? " active-now" : ""));
      }
      document.getElementById("bootTemp").textContent = info.temp;
      document.getElementById("bootDist").textContent = info.dist;
      document.getElementById("bootPctTxt").textContent = (bootIdx + 1) + " / 8";
      currentBpm = info.bpm;
      document.getElementById("bootBpmTxt").textContent = "♥ " + info.bpm + " BPM";
      document.getElementById("bwNarr").textContent = info.narr;
      document.getElementById("bwKr").textContent = info.kr;
      document.getElementById("bwCn").textContent = info.cn;
      document.getElementById("bootNextBtn").textContent = (bootIdx === total - 1) ? "🚪 走向门前 ▷" : "下一帧 ▷";

      playBootHeartbeat(50 + bootIdx * 6);
      setTimeout(function() { playBootHeartbeat(44 + bootIdx * 6); }, 190);
      if (bootIdx >= 4) playCloseBreath();

      flashImg.style.transform = ""; flashImg.className = "";
      flashImg.src = BOOT_IMGS.at(bootIdx); flashBox.style.opacity = "0.96";
      setTimeout(function() { if (!bootSurgeLock) flashImg.classList.add("slow-breathe"); }, 45);

      clearTimeout(bootSurpriseTimer); clearTimeout(bootStepTimer);
      if (bootIdx === 5) {
        bootSurpriseTimer = setTimeout(function() { window.N38.triggerBootTouchInteraction(null, 1); }, 550);
      } else {
        bootStepTimer = setTimeout(advanceBootIndex, 1220);
      }
    }
  }

  function advanceBootIndex() {
    if (bootSurgeLock) return;
    bootIdx++;
    if (bootIdx < BOOT_IMGS.length) showCurrentBootFrame();
    else {
      clearTimeout(bootStepTimer); clearTimeout(bootSurpriseTimer);
      playCloseBreath(); playBootHeartbeat(65);
      var gate = document.getElementById("thresholdGate");
      gate.classList.remove("opening"); gate.classList.add("active");
    }
  }

  function initFogCanvas() {
    var cvs = document.getElementById("fogCanvas"), stage = document.getElementById("mistStage");
    if (!cvs || !stage) return;
    cvs.width = stage.clientWidth || 380; cvs.height = stage.clientHeight || 420; cvs.style.opacity = "1";
    var ctx = cvs.getContext("2d"); wipePts = 0;
    ctx.globalCompositeOperation = "source-over";
    var grad = ctx.createLinearGradient(0, 0, 0, cvs.height);
    grad.addColorStop(0, "rgba(195, 208, 216, 0.88)");
    grad.addColorStop(0.5, "rgba(176, 190, 200, 0.93)");
    grad.addColorStop(1, "rgba(158, 174, 184, 0.89)");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, cvs.width, cvs.height);

    if (!fogInited) {
      fogInited = true; var isDrawing = false;
      function wipe(x, y) {
        var r = cvs.getBoundingClientRect(), cx = x - r.left, cy = y - r.top;
        ctx.globalCompositeOperation = "destination-out";
        var rad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 38);
        rad.addColorStop(0, "rgba(0,0,0,1)"); rad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = rad; ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2); ctx.fill();
        wipePts++; if (wipePts === 18) window.N38.triggerAct4SmartScare();
      }
      cvs.addEventListener("mousedown", function(e) { isDrawing = true; wipe(e.clientX, e.clientY); });
      window.addEventListener("mouseup", function() { isDrawing = false; });
      cvs.addEventListener("mousemove", function(e) { if (isDrawing) wipe(e.clientX, e.clientY); });
      cvs.addEventListener("touchstart", function(e) { isDrawing = true; if (e.touches.item(0)) wipe(e.touches.item(0).clientX, e.touches.item(0).clientY); }, {passive: true});
      cvs.addEventListener("touchmove", function(e) { if (isDrawing && e.touches.item(0)) wipe(e.touches.item(0).clientX, e.touches.item(0).clientY); }, {passive: true});
    }
  }

  function eyeStepCloser() {
    var w = document.getElementById("slitWindow"), eyeImg = document.getElementById("imgAct3Eye");
    eyeImg.style.transform = ""; eyeImg.classList.remove("close-up", "horror-neg", "twitching");
    w.classList.add("shut-trap"); playBootHeartbeat(48);
    setTimeout(function() {
      w.classList.remove("shut-trap"); w.classList.add("wide");
      startTvStatic(); playViolentHorrorClimaxSound(); vib("100,30,220"); eyeImg.classList.add("horror-neg");
    }, 150);
    setTimeout(function() {
      stopTvStatic(); eyeImg.classList.remove("horror-neg"); eyeImg.classList.add("close-up", "twitching");
      triggerNightmareJolt(); flashSubtleFrostCrack();
      document.getElementById("narrAct1").textContent = "［门板轰然洞开！他微卷额发下的那双乌黑眼睛瞬间放大到极限，鼻尖几乎撞上你的鼻梁，寒气将你彻底钉在原地。］";
      document.getElementById("krAct1").textContent = `"숨소리가 왜 이렇게 빨라졌어, ${uKr}. 도망갈 생각은 안 하는 게 좋을걸."`;
      document.getElementById("cnAct1").textContent = `「呼吸怎么突然变这么快，${uName}。最好别动逃跑的念头哦。」`;
      recordLog(`在衣帽间门缝前驻足，门缝合拢一瞬后猛然炸开，${cName}的乌黑双眸巨幅贴脸震颤`);
    }, 230);
    setTimeout(function() {
      eyeImg.classList.remove("close-up", "twitching"); w.classList.remove("wide"); w.style.height = userScaleAct1 + "px";
      eyeImg.style.transform = "scale(" + (1.05 + (userScaleAct1 / 160)).toFixed(2) + ")";
    }, 1420);
  }

  function triggerStaticApproach() {
    var img1 = document.getElementById("imgAct1Cold"), mask = document.getElementById("flashlightMask"), veil = document.getElementById("blackoutVeil");
    mask.classList.add("off");
    img1.style.transform = ""; img1.classList.remove("front-close", "step-ghost-1", "step-ghost-2", "recede-back", "twitching");
    var lungeScale = Math.max(1.78, (userScaleAct2 / 100) + 0.55);
    document.getElementById("blackoutTxt").textContent = "⚠️ SIGNAL LOST"; veil.classList.add("on");
    setTimeout(function() { veil.classList.remove("on"); playViolentHorrorClimaxSound(); vib("100,30,220"); img1.classList.add("step-ghost-1"); }, 150);
    setTimeout(function() { img1.classList.remove("step-ghost-1"); img1.classList.add("step-ghost-2"); }, 220);
    setTimeout(function() {
      img1.classList.remove("step-ghost-2"); img1.classList.add("front-close", "twitching");
      img1.style.setProperty("transform", "scale(" + lungeScale.toFixed(2) + ")", "important");
      triggerNightmareJolt(); flashSubtleFrostCrack();
      document.getElementById("narrAct2").textContent = "［手电筒光束闪烁断电的零点一秒内，原本倚在三米外木门框边的身影瞬间跨越走廊，冷峻的眉眼带着凛冽阴风直接压到了你面前！］";
      document.getElementById("krAct2").textContent = '"찾았네. 그렇게 도망갈 것처럼 굴지 마."';
      document.getElementById("cnAct2").textContent = '「抓到你了。别摆出一副想逃跑的样子。」';
      recordLog(`手电筒光束扫过雕花木门，断电一瞬后${cName}连续闪现三道残影冲至鼻尖前`);
    }, 290);
    setTimeout(function() {
      img1.classList.remove("front-close", "twitching"); img1.classList.add("recede-back");
      img1.style.transform = "scale(" + Math.max(1.02, userScaleAct2 / 100).toFixed(2) + ")";
    }, 980);
  }

  function flickerSmileCloser() {
    var img2 = document.getElementById("imgAct2Smile"), veil = document.getElementById("blackoutVeil");
    img2.style.transform = ""; img2.classList.remove("near-smile", "recede-back", "horror-neg", "twitching");
    var lungeScale = Math.max(1.74, (userScaleAct3 / 100) + 0.55);
    img2.classList.add("dark-blink"); document.getElementById("blackoutTxt").textContent = ""; veil.classList.add("on"); playBootHeartbeat(45);
    setTimeout(function() { veil.classList.remove("on"); img2.classList.remove("dark-blink"); img2.classList.add("horror-neg"); playViolentHorrorClimaxSound(); vib("95,30,200"); }, 220);
    setTimeout(function() {
      img2.classList.remove("horror-neg"); img2.classList.add("near-smile", "twitching");
      img2.style.setProperty("transform", "scale(" + lungeScale.toFixed(2) + ") rotate(1.5deg)", "important");
      triggerNightmareJolt(); flashSubtleFrostCrack();
      document.getElementById("narrAct3").textContent = "［角落的红光啪地熄灭了一瞬！就在你眨眼的间隙，他微卷黑发下那张偏着头坏笑的脸已经毫无声息地贴到了你睫毛前！］";
      document.getElementById("krAct3").textContent = '"가까이서 보니까 더 좋지, 보물아? 왜 숨을 안 쉬어."';
      document.getElementById("cnAct3").textContent = '「离这么近看哥哥，是不是更清楚了，小宝？怎么连气都不敢喘了。」';
      recordLog(`走近床尾暗影，红光熄灭0.2秒后，${cName}微卷黑发下偏头坏笑的脸骤然贴脸暴冲`);
    }, 295);
    setTimeout(function() {
      img2.classList.remove("near-smile", "twitching"); img2.classList.add("recede-back");
      img2.style.transform = "scale(" + Math.max(1.04, userScaleAct3 / 100).toFixed(2) + ")";
    }, 980);
  }

  function leanLipsCloser() {
    var cvs = document.getElementById("fogCanvas"), img4 = document.getElementById("imgAct4Lips");
    cvs.style.opacity = "0"; img4.style.transform = ""; img4.classList.remove("press-close", "recede-back", "horror-neg", "twitching");
    var lungeScale = Math.max(2.05, (userScaleAct4 / 100) + 0.58);
    img4.classList.add("horror-neg"); playViolentHorrorClimaxSound(); vib("90,30,190");
    setTimeout(function() {
      img4.classList.remove("horror-neg"); img4.classList.add("press-close", "twitching");
      img4.style.setProperty("transform", "scale(" + lungeScale.toFixed(2) + ") translateY(-2%)", "important");
      triggerNightmareJolt(); flashSubtleFrostCrack(); playCloseBreath();
      document.getElementById("narrAct4").textContent = "［残余的白雾被瞬间震散！他黑色衣领上方锋利的下颌线与微润红唇毫无预兆地暴冲贴紧，冰凉的唇瓣带着极具侵略性的力道覆压上来！］";
      document.getElementById("krAct4").textContent = '"음... 입술 따뜻하네. 가만히 있어 봐, 조금만 더 깊게."';
      document.getElementById("cnAct4").textContent = '「唔……嘴唇好软。别动，让哥哥再亲深一点。」';
      recordLog(`指腹擦开冷雾，${cName}黑色衣领上方的下颌线与微润红唇超微距撕裂白雾覆压上来`);
    }, 75);
    setTimeout(function() {
      img4.classList.remove("press-close", "twitching"); img4.classList.add("recede-back");
      img4.style.transform = "scale(" + Math.max(1.24, userScaleAct4 / 100).toFixed(2) + ")";
    }, 820);
  }

  window.N38 = {
    toggleBootRequiem(e) {
      if (e) e.stopPropagation(); ensureAudio();
      var btn = document.getElementById("bootMusicToggleBtn");
      if (bootBgmPlaying) { bootBgmMuted = true; stopBootGothicRequiem(); btn.textContent = "🔇 配乐: 关"; document.getElementById("bootSongTitle").textContent = "⛪ 开屏曲 A · 已静音"; }
      else { bootBgmMuted = false; startBootGothicRequiem(); }
    },
    togglePlayroomMusicBox() {
      ensureAudio(); var btn = document.getElementById("bgmBtn");
      if (bgmPlaying) { stopPlayroomMusicBox(); return; }
      stopBootGothicRequiem(); bgmPlaying = true; btn.classList.add("on"); btn.textContent = "🎵 游玩曲B: 奏鸣";
      recordLog("在正式游玩中奏响Track B《F#小调古宅走音发条八音盒夜曲》");
      droneOsc = audioCtx.createOscillator(); var dg = audioCtx.createGain();
      droneOsc.type = "sine"; droneOsc.frequency.value = 43; dg.gain.value = 0.075;
      droneOsc.connect(dg); dg.connect(audioCtx.destination); droneOsc.start();
      var idx = 0;
      bgmTimer = setInterval(function() {
        if (!bgmPlaying) return;
        var now = audioCtx.currentTime, base = PLAYROOM_MUSICBOX_NOTES.at(idx % PLAYROOM_MUSICBOX_NOTES.length);
        var detune = (idx % 6 === 5) ? -14 : (Math.random() * 5 - 2.5);
        var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(base + detune, now);
        g.gain.setValueAtTime(0.11, now); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
        osc.connect(g); g.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.68);
        var tine = audioCtx.createOscillator(), tg = audioCtx.createGain();
        tine.type = "triangle"; tine.frequency.setValueAtTime(base * 2, now);
        tg.gain.setValueAtTime(0.025, now); tg.gain.exponentialRampToValueAtTime(0.0005, now + 0.15);
        tine.connect(tg); tg.connect(audioCtx.destination); tine.start(now); tine.stop(now + 0.16);
        idx++;
      }, 310);
    },
    triggerRealBloodHandSlamScare() {
      var bh = document.getElementById("bloodHandOverlay"), rs = document.getElementById("redStrobeVeil");
      bh.classList.remove("active"); void bh.offsetWidth; bh.classList.add("active");
      rs.classList.remove("boom"); void rs.offsetWidth; rs.classList.add("boom");
      playWetHandSlamAndScratchSound(); triggerNightmareJolt(); vib("120,40,210");
      if (currentAct === 2) {
        document.getElementById("narrAct2").textContent = "［啪！！你刚想往后退，一只沾满暗红鲜血的手掌突然从内侧重重拍在玻璃上，五根手指带着粘稠的血痕缓缓往下滑落！］";
        document.getElementById("krAct2").textContent = `"어딜 뒷걸음질 쳐, ${uKr}. 손바닥 자국 남았잖아."`;
        document.getElementById("cnAct2").textContent = `「往哪儿退呢，${uName}。看，哥哥的血掌印都贴在你眼前了。」`;
      }
      recordLog("触发真实血手印拍屏惊吓：鲜红湿冷的血手印突然重重拍在屏幕内侧并缓缓向下滑落");
      setTimeout(function() { bh.classList.remove("active"); }, 1450);
    },
    triggerHijackCurseScare() {
      var hj = document.getElementById("hijackCurseOverlay"), box = document.getElementById("curseTextContainer");
      box.innerHTML = ""; hj.classList.add("active"); vib("50,30,50,30,180");
      var lines = [
        ">> SYSTEM HIJACKED BY: " + cKr,
        "뒤돌아보지 마 뒤돌아보지 마 뒤돌아보지 마",
        '<span class="curse-line big">别回头 · 我就在你肩膀后面</span>',
        `숨소리 다 들려 ${uKr} 숨소리 다 들려`,
        "도망갈 수 없어 · 0.00m LOCKED",
        '<span class="curse-line big">찾았다 내 보물 (抓到你了我的小宝)</span>',
        "今晚整夜都别想关掉这部手机..."
      ];
      var step = 0, typeTimer = setInterval(function() {
        if (step < lines.length) {
          ensureAudio(); playBootHeartbeat(90 + step * 15);
          var div = document.createElement("div"); div.className = "curse-line"; div.innerHTML = lines.at(step); box.appendChild(div); step++;
        } else { clearInterval(typeTimer); playViolentHorrorClimaxSound(); setTimeout(function() { hj.classList.remove("active"); }, 620); }
      }, 125);
      if (currentAct === 4) document.getElementById("narrAct4").textContent = "［指尖刚碰到雾面，整块屏幕突然失控黑屏，一行行暗红刺眼的韩中血字像渗血一样在屏幕上疯狂自动敲击刷屏！］";
      recordLog(`手机屏幕遭${cName}强行夺舍，满屏自动疯狂刷出暗红韩中双语血字：「别回头·我就在你肩膀后面」`);
    },
    triggerGravityNeckSnapScare() {
      var shell = document.getElementById("phoneShell");
      playNeckSnapAndReverseBoxSound(); vib("95,25,175"); shell.classList.add("neck-snap");
      setTimeout(function() { shell.classList.remove("neck-snap"); shell.classList.add("gravity-flip"); }, 250);
      if (currentAct === 3) {
        document.getElementById("narrAct3").textContent = "［咔哒！伴随一声令人头皮发麻的骨节脆响，整个房间的视野连同他偏头坏笑的身影骤然180度天旋地转倒悬过来，他头朝下倒挂在上方直勾勾地俯视着你！］";
        document.getElementById("krAct3").textContent = '"세상이 뒤집혔네, 꼬맹아. 이렇게 보니까 네 얼굴이 더 잘 보여."';
        document.getElementById("cnAct3").textContent = "「世界颠倒过来了呢，小乖。倒着垂头看你……你的表情更清楚了。」";
      }
      recordLog("触发空间重力180°颠倒与折颈歪头惊吓，整个视野骤然倒悬翻转");
      setTimeout(function() { shell.classList.remove("gravity-flip", "neck-snap"); }, 1250);
    },
    triggerMultiEyesMatrixScare() {
      var me = document.getElementById("multiEyesOverlay"), container = document.getElementById("eyeSwarmContainer"), gCvs = document.getElementById("glitchScreenCanvas");
      clearInterval(eyeSwarmInterval); if (glitchCanvasAnimId) cancelAnimationFrame(glitchCanvasAnimId);
      decayTimers.forEach(function(t) { clearTimeout(t); }); decayTimers = []; container.innerHTML = "";
      var W = 390, H = 560; gCvs.width = W; gCvs.height = H; var gCtx = gCvs.getContext("2d");
      var glitchColors = ["rgba(255,0,55,0.72)","rgba(0,255,230,0.68)","rgba(255,230,0,0.65)","rgba(210,0,255,0.68)","rgba(0,255,85,0.62)","rgba(255,255,255,0.8)"];
      function renderBrokenColorGlitch() {
        gCtx.clearRect(0, 0, W, H);
        var barCount = 18 + Math.floor(Math.random() * 12);
        for (var i = 0; i < barCount; i++) {
          var bx = (Math.random() < 0.35) ? 0 : (Math.random() * W * 0.7), by = Math.random() * H;
          var bw = (Math.random() < 0.4) ? W : (35 + Math.random() * 240), bh = (Math.random() < 0.7) ? (1.5 + Math.random() * 7) : (12 + Math.random() * 32);
          gCtx.fillStyle = glitchColors.at(Math.floor(Math.random() * glitchColors.length)); gCtx.fillRect(bx, by, bw, bh);
        }
        for (var p = 0; p < 35; p++) { gCtx.fillStyle = glitchColors.at(p % glitchColors.length); gCtx.fillRect(Math.random() * W, Math.random() * H, 4 + Math.random() * 18, 2); }
        glitchCanvasAnimId = requestAnimationFrame(renderBrokenColorGlitch);
      }
      renderBrokenColorGlitch();

      var ZONES = [{top:"3%",left:"-4%"},{top:"5%",left:"26%"},{top:"4%",left:"48%"},{top:"24%",left:"-6%"},{top:"28%",left:"42%"},{top:"44%",left:"14%"},{top:"52%",left:"-5%"},{top:"54%",left:"46%"},{top:"74%",left:"-4%"},{top:"76%",left:"44%"},{top:"82%",left:"18%"}];
      var eyeNodes = [];
      for (var n = 0; n < 16; n++) {
        var node = document.createElement("div"); node.className = "teleport-eye-node";
        var zInit = ZONES.at(n % ZONES.length), wPx = 155 + Math.floor(Math.random() * 145), hPx = 38 + Math.floor(Math.random() * 38), rotDeg = (Math.random() * 32 - 16).toFixed(1);
        node.style.width = wPx + "px"; node.style.height = hPx + "px";
        node.style.top = (parseFloat(zInit.top) + (Math.random() * 8 - 4)) + "%";
        node.style.left = (parseFloat(zInit.left) + (Math.random() * 10 - 5)) + "%";
        node.style.zIndex = 2 + (n % 8);
        node.style.transform = "rotate(" + rotDeg + "deg) scale(" + (0.88 + Math.random() * 0.42).toFixed(2) + ")";
        var img = document.createElement("img"); img.src = EYE_CLOSEUP_URL; node.appendChild(img); container.appendChild(node);
        eyeNodes.push({ el: node, alive: true, curZoneIdx: n % ZONES.length });
      }
      me.classList.add("active"); playViolentHorrorClimaxSound(); triggerNightmareJolt(); vib("100,25,80,25,160");

      eyeSwarmInterval = setInterval(function() {
        var aliveList = eyeNodes.filter(function(it) { return it.alive; }); if (!aliveList.length) return;
        for (var k = 0; k < Math.min(8, aliveList.length); k++) {
          var target = aliveList.at(Math.floor(Math.random() * aliveList.length));
          var nextZoneIdx = (target.curZoneIdx + 3 + Math.floor(Math.random() * 6)) % ZONES.length;
          target.curZoneIdx = nextZoneIdx; var dst = ZONES.at(nextZoneIdx);
          target.el.style.top = (parseFloat(dst.top) + (Math.random() * 12 - 6)).toFixed(1) + "%";
          target.el.style.left = (parseFloat(dst.left) + (Math.random() * 16 - 8)).toFixed(1) + "%";
          target.el.style.transform = "translateX(" + (Math.random() * 44 - 22).toFixed(0) + "px) rotate(" + (Math.random() * 36 - 18).toFixed(1) + "deg) scale(" + (0.85 + Math.random() * 0.6).toFixed(2) + ")";
          target.el.style.opacity = (Math.random() > 0.16) ? "1" : "0.15";
        }
      }, 85);

      [{delay:680,s:"0,5,11"},{delay:940,s:"2,7,13,15"},{delay:1200,s:"1,8,10"},{delay:1460,s:"3,6,12"},{delay:1720,s:"4,9,14"}].forEach(function(batch, bIdx) {
        decayTimers.push(setTimeout(function() {
          ensureAudio(); playBootHeartbeat(75 - bIdx * 10);
          batch.s.split(",").map(Number).forEach(function(idx) { if (eyeNodes.at(idx)) { eyeNodes.at(idx).alive = false; eyeNodes.at(idx).el.classList.add("dying-out"); } });
        }, batch.delay));
      });

      if (currentAct === 1) {
        document.getElementById("narrAct1").textContent = "［整块屏幕像排线烧坏一样爆出刺眼的彩色花屏！无数双他的乌黑眼睛从左边瞬间闪现到右边、又从上方跳到左下与右下角，最后才几双几双地闪烁熄灭……］";
        document.getElementById("krAct1").textContent = `"어딜 봐도 다 내 눈이지? 눈 감아도 소용없어, ${uKr}."`;
        document.getElementById("cnAct1").textContent = `「不管往哪个角落看全都是哥哥的眼睛吧？就算闭上眼也没用哦，${uName}。」`;
      }
      recordLog(`触发彩色故障花屏与百眼瞬移惊吓：16双${cName}的眼睛在四角与左右间高频瞬移后分5批闪烁消散`);
      decayTimers.push(setTimeout(function() { clearInterval(eyeSwarmInterval); if (glitchCanvasAnimId) cancelAnimationFrame(glitchCanvasAnimId); me.classList.remove("active"); container.innerHTML = ""; }, 1980));
    },
    triggerFakeShutdownScare() {
      var veil = document.getElementById("blackoutVeil");
      document.getElementById("blackoutTxt").textContent = "LOW BATTERY 1% · SHUTTING DOWN..."; veil.classList.add("on"); playBootHeartbeat(40);
      setTimeout(function() { document.getElementById("blackoutTxt").textContent = cKr + ": 폰 꺼져도 난 안 사라져 (手机关了我也不会消失哦)"; playCloseBreath(); playWetHandSlamAndScratchSound(); vib("110,30,200"); }, 620);
      setTimeout(function() { veil.classList.remove("on"); window.N38.triggerRealBloodHandSlamScare(); }, 1280);
      recordLog(`遭遇伪1%低电量关机黑屏欺骗，黑暗中突然响起${cName}贴耳低语并拍上真实血掌印`);
    },
    triggerAct1SmartScare() { if (act1ScareStep % 2 === 0) window.N38.triggerMultiEyesMatrixScare(); else eyeStepCloser(); act1ScareStep++; },
    triggerAct2SmartScare() { if (act2ScareStep % 2 === 0) window.N38.triggerRealBloodHandSlamScare(); else triggerStaticApproach(); act2ScareStep++; },
    triggerAct3SmartScare() { if (act3ScareStep % 2 === 0) window.N38.triggerGravityNeckSnapScare(); else flickerSmileCloser(); act3ScareStep++; },
    triggerAct4SmartScare() { if (act4ScareStep % 2 === 0) window.N38.triggerHijackCurseScare(); else leanLipsCloser(); act4ScareStep++; },
    collectRelic(rIdx, e) {
      if (e) e.stopPropagation(); ensureAudio(); playCloseBreath(); vib("40,30,70");
      var item = RELICS_DATA.at(rIdx); item.found = true;
      var spot = document.getElementById("relicSpot" + rIdx); if (spot) spot.classList.add("collected");
      var box = document.getElementById("rBox" + rIdx); if (box) box.classList.add("found");
      updateRelicCounterUI(); showToast("🗝️ 拾获血契信物：【" + item.name + "】");
      recordLog("在午夜场景角落拾获遗落的血契信物：【" + item.name + "】");
      var narrEl = document.getElementById("narrAct" + currentAct), krEl = document.getElementById("krAct" + currentAct), cnEl = document.getElementById("cnAct" + currentAct);
      if (narrEl && krEl && cnEl) { narrEl.textContent = item.narr; krEl.textContent = item.kr; cnEl.textContent = item.cn; }
    },
    unlockAllRelicsAtOnce() {
      for (var i = 0; i < 5; i++) {
        RELICS_DATA.at(i).found = true;
        var spot = document.getElementById("relicSpot" + i); if (spot) spot.classList.add("collected");
        var box = document.getElementById("rBox" + i); if (box) box.classList.add("found");
      }
      updateRelicCounterUI(); playCloseBreath(); showToast("🗝️ 已唤醒全部 5 枚午夜血契信物！");
      document.getElementById("narrAct6").textContent = "［五枚遗落信物在血契祭坛上同时泛起红光，他冰凉的双手从背后环住你的腰，下巴抵在你肩窝低笑。］";
      document.getElementById("krAct6").textContent = `"내 물건 다 모았네, ${uKr}. 이제 오빠한테서 절대 못 벗어나."`;
      document.getElementById("cnAct6").textContent = `「把哥哥的东西全都集齐了呀，${uName}。这下契约生效了，永远别想离开我。」`;
      recordLog("集齐并唤醒全部5枚午夜血契信物（冷银尾戒、03:33怀表、暗夜曲谱、半截红烛、方言磁带）");
    },
    inspectRelicDetail(rIdx) {
      ensureAudio(); var item = RELICS_DATA.at(rIdx);
      if (!item.found) window.N38.collectRelic(rIdx); else playCloseBreath();
      document.getElementById("narrAct6").textContent = item.narr;
      document.getElementById("krAct6").textContent = item.kr;
      document.getElementById("cnAct6").textContent = item.cn;
    },
    playHideAndSeekDoor(doorIdx) {
      ensureAudio(); hideRound++; var luckyDoor = Math.floor(Math.random() * 3);
      document.getElementById("hideScoreTxt").textContent = "第 " + hideRound + " 局";
      if (doorIdx === luckyDoor) {
        playCloseBreath(); vib("40,50");
        document.getElementById("narrAct6").textContent = "［吱呀——你推开这扇木门，他正安静地站在门后等你，顺势张开双臂把你捞进带着雪松冷香的怀里，低头吻了吻你的发顶。］";
        document.getElementById("krAct6").textContent = '"단번에 찾았네, 우리 애기. 상으로 오빠가 꼭 안아줄게."';
        document.getElementById("cnAct6").textContent = "「一下子就找到哥哥了呀，乖乖。作为奖励，让哥哥抱紧你。」";
        showToast("🕯️ 抓到他了！他在门后将你拥入怀中");
        recordLog(`在第六幕午夜三门捉迷藏中猜中${cName}藏身的木门，被他在门后温柔拥入怀中亲吻发顶`);
      } else {
        var rScare = hideRound % 4;
        if (rScare === 0) window.N38.triggerMultiEyesMatrixScare();
        else if (rScare === 1) window.N38.triggerRealBloodHandSlamScare();
        else if (rScare === 2) window.N38.triggerGravityNeckSnapScare();
        else window.N38.inspectDarkroomPhoto(PLAY_IMGS.at(0));
        document.getElementById("narrAct6").textContent = "［门后空无一人！就在你愣神的刹那，冰冷的呼吸直接从你耳后贴了上来——你敲错门，被他从背后当场抓获了！］";
        document.getElementById("krAct6").textContent = '"틀렸어, 꼬맹아. 오빠는 네 등 뒤에 있었는데... 잡혔으니까 벌칙 받아야지?"';
        document.getElementById("cnAct6").textContent = "「猜错了哦，小乖。哥哥明明就在你背后……被抓到了，是不是该受罚了？」";
        recordLog(`在第六幕午夜三门捉迷藏中敲错木门，被${cName}从背后冷不防突袭抓获`);
      }
    },
    inspectDarkroomPhoto(imgUrl) {
      var amb = document.getElementById("ambushOverlay"), ambImg = document.getElementById("ambushFullImg");
      ambImg.src = imgUrl; ambImg.className = "";
      startTvStatic(); playViolentHorrorClimaxSound(); vib("90,30,190");
      setTimeout(function() { stopTvStatic(); amb.classList.add("active"); ambImg.classList.add("phase-neg-1"); }, 70);
      setTimeout(function() { ambImg.classList.remove("phase-neg-1"); ambImg.classList.add("phase-lunge", "twitching"); triggerNightmareJolt(); flashSubtleFrostCrack(); }, 145);
      setTimeout(function() { ambImg.classList.remove("phase-lunge", "twitching"); ambImg.classList.add("phase-recede"); }, 820);
      setTimeout(function() { amb.classList.remove("active"); ambImg.className = ""; }, 1750);
    },
    triggerBootTouchInteraction(e, forcedType) {
      if (e) e.stopPropagation();
      if (!bootRunning) { window.N38.startHauntedBootSequence(); return; }
      if (bootSurgeLock) return;
      bootSurgeLock = true;
      clearTimeout(bootStepTimer); clearTimeout(bootSurpriseTimer); bootBgmPausedForScare = true;
      var bCvs = document.getElementById("bootInteractiveCanvas"), rect = bCvs.getBoundingClientRect();
      var cx = (e && e.clientX) ? (e.clientX - rect.left) : (rect.width / 2);
      var cy = (e && e.clientY) ? (e.clientY - rect.top) : (rect.height * 0.3);
      ripples.push({ x: cx, y: cy, r: 8, alpha: 1.0 });

      var mode = (forcedType !== undefined) ? forcedType : (bootTouchCycle % 4); bootTouchCycle++;
      if (mode === 0) window.N38.triggerMultiEyesMatrixScare();
      else if (mode === 1) {
        var veil = document.getElementById("blackoutVeil"); document.getElementById("blackoutTxt").textContent = "⚠️ SIGNAL LOST · POWER CUT"; veil.classList.add("on");
        setTimeout(function() { veil.classList.remove("on"); window.N38.triggerRealBloodHandSlamScare(); }, 240);
      } else if (mode === 2) window.N38.triggerGravityNeckSnapScare();
      else {
        var flashImg = document.getElementById("bootGhostImg"); flashImg.style.transform = ""; flashImg.className = "";
        playViolentHorrorClimaxSound(); vib("95,30,195"); flashImg.classList.add("touch-neg-flash");
        setTimeout(function() { flashImg.classList.remove("touch-neg-flash"); flashImg.classList.add("touch-upper-lunge"); }, 75);
        setTimeout(function() { flashImg.classList.remove("touch-upper-lunge"); flashImg.classList.add("touch-recede"); }, 650);
      }
      setTimeout(function() { bootBgmPausedForScare = false; bootSurgeLock = false; if (bootRunning) { clearTimeout(bootStepTimer); bootStepTimer = setTimeout(advanceBootIndex, 720); } }, 2050);
    },
    jumpToBootFrame(targetIdx) {
      ensureAudio(); startBootGothicRequiem();
      if (!bootRunning) { bootRunning = true; document.getElementById("bootCenterBox").classList.add("fade-away"); document.getElementById("bootGhostFlash").classList.add("interactive-ready"); }
      clearTimeout(bootStepTimer); clearTimeout(bootSurpriseTimer); bootIdx = targetIdx; showCurrentBootFrame();
    },
    manualNextBootFrame(e) {
      if (e) e.stopPropagation(); if (!bootRunning) { window.N38.startHauntedBootSequence(); return; }
      if (bootSurgeLock) return; clearTimeout(bootStepTimer); clearTimeout(bootSurpriseTimer); advanceBootIndex();
    },
    startHauntedBootSequence() {
      if (bootRunning) return; bootRunning = true; bootIdx = 0; ensureAudio(); startBootGothicRequiem();
      document.getElementById("bootCenterBox").classList.add("fade-away"); document.getElementById("bootGhostFlash").classList.add("interactive-ready");
      vib("50,30,80"); showCurrentBootFrame();
    },
    openThresholdDoors() {
      var gate = document.getElementById("thresholdGate"); if (gate.classList.contains("opening")) return;
      gate.classList.add("opening"); ensureAudio(); playDoorCreakSound(); playCloseBreath(); vib("35,50,60");
      var shouldStartPlayBgm = !bootBgmMuted; stopBootGothicRequiem();
      if (shouldStartPlayBgm && !bgmPlaying) window.N38.togglePlayroomMusicBox();
      setTimeout(function() {
        document.getElementById("bootScreen").classList.add("hidden");
        var vp = document.getElementById("stageViewport"); vp.classList.remove("room-enter-anim"); void vp.offsetWidth; vp.classList.add("room-enter-anim");
        bootRunning = false;
      }, 920);
    },
    replayBootScreen() {
      clearTimeout(bootStepTimer); clearTimeout(bootSurpriseTimer); stopBootGothicRequiem(); stopPlayroomMusicBox();
      bootRunning = false; bootSurgeLock = false; bootBgmPausedForScare = false; bootIdx = 0; currentBpm = 72;
      for (var i = 0; i < 8; i++) document.getElementById("rSlot" + i).className = "r-slot";
      document.getElementById("thresholdGate").className = "threshold-gate";
      document.getElementById("blackoutVeil").classList.remove("on"); document.getElementById("bloodHandOverlay").classList.remove("active");
      document.getElementById("multiEyesOverlay").classList.remove("active"); document.getElementById("hijackCurseOverlay").classList.remove("active");
      document.getElementById("bootTemp").textContent = "18.4°C"; document.getElementById("bootDist").textContent = "2.80m";
      document.getElementById("bootPctTxt").textContent = "0 / 8"; document.getElementById("bootBpmTxt").textContent = "♥ 72 BPM";
      document.getElementById("bootSongTitle").textContent = "⛪ 开屏曲 A：午夜管风琴 & 宿命丧钟";
      document.getElementById("bwNarr").textContent = "［午夜 03:33，沉重的教堂管风琴与丧钟在夜雾里敲响，卧室门把手缓缓往下压了一寸……］";
      document.getElementById("bwKr").textContent = '"...새벽 세 시 반이네. 내 기척 들려, 꼬맹아?"';
      document.getElementById("bwCn").textContent = `「……凌晨三点半了。听见哥哥靠近的动静了吗，${uName}？」`;
      document.getElementById("bootNextBtn").textContent = "下一帧 ▷";
      var flashBox = document.getElementById("bootGhostFlash"); flashBox.style.opacity = "0"; flashBox.classList.remove("interactive-ready");
      document.getElementById("bootGhostImg").className = ""; document.getElementById("bootCenterBox").classList.remove("fade-away");
      document.getElementById("bootScreen").classList.remove("hidden");
    },
    switchAct(actNum) {
      currentAct = actNum;
      document.querySelectorAll(".act-tab").forEach(function(t, idx) { t.classList.toggle("active", idx === actNum - 1); });
      for (var i = 1; i <= 6; i++) {
        document.getElementById("act" + i + "Layer").classList.toggle("active", i === actNum);
        document.getElementById("ctrlAct" + i).style.display = (i === actNum) ? "block" : "none";
      }
      if (actNum === 4) initFogCanvas();
    },
    adjustSlitHeight(val) {
      userScaleAct1 = Number(val); var w = document.getElementById("slitWindow"); w.classList.remove("wide", "shut-trap"); w.style.height = val + "px";
      document.getElementById("slitValTxt").textContent = val + "px";
      var eyeImg = document.getElementById("imgAct3Eye"); eyeImg.classList.remove("close-up", "horror-neg", "twitching");
      eyeImg.style.transform = "scale(" + (1.05 + (val / 160)).toFixed(2) + ")";
    },
    handleEyeFollow(e) {
      var eyeImg = document.getElementById("imgAct3Eye"); if (eyeImg.classList.contains("close-up")) return;
      var rect = document.getElementById("doorFrame").getBoundingClientRect(), ratioX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      eyeImg.style.transform = "translateX(" + (-ratioX * 20) + "px) scale(" + (1.05 + (userScaleAct1 / 160)).toFixed(2) + ")";
    },
    handleEyeFollowTouch(e) { if (e.touches && e.touches.item(0)) window.N38.handleEyeFollow(e.touches.item(0)); },
    act1StoryBranch(bId) {
      playCloseBreath();
      if (bId === 1) {
        document.getElementById("narrAct1").textContent = "［门缝里的乌黑瞳孔微微弯了一下，冷风裹着他低沉带笑的胸腔共鸣吹在你睫毛上。］";
        document.getElementById("krAct1").textContent = '"네가 샤워하고 나올 때부터 계속 여기 있었지. 머리 말리는 것도 다 봤어."';
        document.getElementById("cnAct1").textContent = "「从你洗完澡出来的时候就一直在里面了。连你擦头发的样子，哥哥都看完了。」";
        recordLog("在衣帽间门缝前小声问他在里面待了多久，得知他从自己洗完澡起就一直藏在门缝后注视");
      } else if (bId === 2) window.N38.triggerMultiEyesMatrixScare();
      else eyeStepCloser();
    },
    touchSlitFinger() {
      playCloseBreath();
      document.getElementById("narrAct1").textContent = "［你的指尖刚探入微凉的门缝，一只骨节分明、带着金属银戒冷意的手就从黑暗里伸出来，准确无误地扣住了你的指根。］";
      document.getElementById("krAct1").textContent = '"손가락 잡았다. 이제 안 놔줄 건데."';
      document.getElementById("cnAct1").textContent = "「抓到你的手指了。这下不放开了。」";
      recordLog("指尖伸向门缝边缘，被门内冰凉的指腹勾住");
    },
    moveFlashlight(e) {
      var rect = document.getElementById("corridorStage").getBoundingClientRect();
      document.getElementById("flashlightMask").style.background = "radial-gradient(circle 80px at " + (e.clientX - rect.left) + "px " + (e.clientY - rect.top) + "px, transparent 6%, rgba(1,1,3,0.97) 100%)";
      var img1 = document.getElementById("imgAct1Cold"); if (!img1.classList.contains("front-close")) img1.style.opacity = "0.48";
    },
    moveFlashlightTouch(e) { if (e.touches && e.touches.item(0)) window.N38.moveFlashlight(e.touches.item(0)); },
    toggleFlashlightMode() { var m = document.getElementById("flashlightMask"); m.classList.toggle("off"); document.getElementById("imgAct1Cold").style.opacity = m.classList.contains("off") ? "0.92" : "0.25"; },
    manualScaleFig1(val) {
      userScaleAct2 = Number(val); var img1 = document.getElementById("imgAct1Cold");
      img1.classList.remove("front-close", "step-ghost-1", "step-ghost-2", "recede-back", "twitching");
      img1.style.transform = "scale(" + (val / 100) + ")"; img1.style.opacity = "0.98"; document.getElementById("fig1ScaleTxt").textContent = val + "%";
    },
    act2StoryBranch(bId) {
      if (bId === 1) window.N38.triggerRealBloodHandSlamScare();
      else if (bId === 2) {
        playCloseBreath(); document.getElementById("flashlightMask").classList.add("off"); document.getElementById("imgAct1Cold").style.opacity = "0.95";
        document.getElementById("narrAct2").textContent = "［你壮着胆子走上前，指尖刚碰到他左手上那枚冰凉的银戒，他便反手将你的五指死死扣进掌心，按在了雕花木门框上。］";
        document.getElementById("krAct2").textContent = '"반지가 그렇게 궁금했어? 직접 끼워달라고 하지 그랬어, 꼬맹아."';
        document.getElementById("cnAct2").textContent = "「这么好奇哥哥这枚戒指？怎么不直接让我把你也锁起来，小乖。」";
        recordLog(`走近雕花木门触碰${cName}手指上的银戒，被他反手十指紧扣按在门框上`);
      } else {
        playCloseBreath();
        document.getElementById("narrAct2").textContent = "［听见你带点颤音的呼唤，他原本冷厉的下颌线微不可察地柔和了一瞬，单手插在夹克兜里慢步朝你走近。］";
        document.getElementById("krAct2").textContent = '"무섭긴 뭐가 무서워. 네가 불러서 온 거잖아, 우리 애기."';
        document.getElementById("cnAct2").textContent = "「有什么好怕的。明明是你半夜想我想得睡不着，把哥哥招来的呀。」";
        recordLog(`呼唤木门边的${cName}过来，引得他缓步走近低声哄劝`);
      }
    },
    act3StoryBranch(bId) {
      if (bId === 1) window.N38.triggerGravityNeckSnapScare();
      else if (bId === 2) {
        playCloseBreath();
        document.getElementById("narrAct3").textContent = "［你的指腹捏上他微凉却软韧的脸颊，他顺势偏过头把脸埋进你温热的掌心里蹭了蹭，眼底那股诡谲的阴郁化作了黏人的笑意。］";
        document.getElementById("krAct3").textContent = `"손 진짜 따뜻하다... ${uKr}, 오빠 볼 그렇게 꼬집으면 키스한다?"`;
        document.getElementById("cnAct3").textContent = `「手怎么这么暖和……${uName}，再这么捏哥哥的脸，我可要亲你了哦？」`;
        recordLog("伸手捏住他在黑暗里偏头坏笑的微凉脸颊，他顺势把脸贴在掌心里磨蹭");
      } else {
        playCloseBreath();
        document.getElementById("narrAct3").textContent = "［你轻轻拍了拍身侧的软枕，角落里的那点猩红星火倏地熄灭，下一秒带着凉意的怀抱已经将你整个人严严实实地圈进了被窝深处。］";
        document.getElementById("krAct3").textContent = '"네가 올라오라고 한 거다? 이제 아침까지 못 나가, 보물아."';
        document.getElementById("cnAct3").textContent = "「可是你自己叫哥哥上床的哦？这下到天亮之前都别想下床了，小宝。」";
        recordLog(`拍拍床沿诱哄角落里的${cName}上床，被他瞬间欺身拥入被窝深处`);
      }
    },
    touchSmileHair() {
      playCloseBreath();
      document.getElementById("narrAct3").textContent = "［指尖穿过他蓬松微凉的卷发，他像只终于被顺毛的大型夜行动物一样眯起眼，呼吸落在你的手腕内侧。］";
      document.getElementById("krAct3").textContent = '"머리 쓰다듬어 주는 거야? 손 따뜻하다."';
      document.getElementById("cnAct3").textContent = "「在摸哥哥的头发吗？手真暖和。」";
      recordLog("伸手触碰他在暗夜里微卷的额发与微凉脸颊");
    },
    adjustFig2Scale(val) {
      userScaleAct3 = Number(val); var img2 = document.getElementById("imgAct2Smile");
      img2.classList.remove("dark-blink", "near-smile", "horror-neg", "recede-back", "twitching"); img2.classList.add("lit");
      img2.style.transform = "scale(" + (val / 100) + ")"; document.getElementById("fig2ScaleTxt").textContent = val + "%";
    },
    act4StoryBranch(bId) {
      if (bId === 1) window.N38.triggerHijackCurseScare();
      else if (bId === 2) leanLipsCloser();
      else {
        playCloseBreath(); document.getElementById("fogCanvas").style.opacity = "0";
        document.getElementById("narrAct4").textContent = "［你的手指勾住他黑色高领的边缘往下一扯，他喉结重重地上下滚动了一下，顺着你的力道俯低脖颈，滚烫的鼻息喷洒在你唇角。］";
        document.getElementById("krAct4").textContent = `"옷깃 잡아당기면... 오빠 보고 참지 말라는 뜻이지, ${uKr}?"`;
        document.getElementById("cnAct4").textContent = `「主动扯哥哥衣领……是叫我今晚不用再忍着的意思吗，${uName}？」`;
        recordLog(`手指勾住${cName}的黑色衣领往下拉，引得他低头凑近唇角`);
      }
    },
    touchCollarJaw() {
      document.getElementById("fogCanvas").style.opacity = "0"; playCloseBreath();
      document.getElementById("narrAct4").textContent = "［指尖顺着他清晰冷峻的下颌骨一路滑到黑色衣领锁骨处，感受到他皮肤下骤然加快的脉搏跳动。］";
      document.getElementById("krAct4").textContent = '"목덜미 만지면 간지러워, 꼬맹아."';
      document.getElementById("cnAct4").textContent = "「摸哥哥喉结和衣领会痒的，小乖。」";
      recordLog("指尖划过他黑色衣领边缘与清晰利落的下颌线");
    },
    adjustFig4Scale(val) {
      userScaleAct4 = Number(val); var img4 = document.getElementById("imgAct4Lips");
      img4.classList.remove("press-close", "recede-back", "horror-neg", "twitching");
      img4.style.transform = "scale(" + (val / 100) + ")"; document.getElementById("fig4ScaleTxt").textContent = val + "%";
    },
    act5StoryBranch(bId) {
      if (bId === 1) {
        playCloseBreath();
        document.getElementById("narrAct5").textContent = "［你握着手机颤声发问，听筒里传出一声低哑的轻笑——与此同时，完全相同的笑声从你后颈不到一厘米的空气里重叠响起。］";
        document.getElementById("krAct5").textContent = `"둘 다야, ${uKr}. 수화기에도 있고... 지금 네 어깨 위에도 턱 괴고 있거든."`;
        document.getElementById("cnAct5").textContent = `「两边都在哦，${uName}。听筒里是我……现在把下巴抵在你肩膀上的，也是我。」`;
        recordLog(`在凌晨03:33的电话里追问他在哪儿，听见听筒与身后肩膀处同时响起${cName}重叠的低笑声`);
      } else if (bId === 2) {
        playCloseBreath();
        document.getElementById("narrAct5").textContent = "［听见你软糯带着鼻音的讨饶，听筒里的阴冷威压瞬间消融大半，化作一声宠溺又无奈的叹息。］";
        document.getElementById("krAct5").textContent = '"알았어, 안 놀릴게. 울지 마, 우리 애기... 오빠가 안아줄게."';
        document.getElementById("cnAct5").textContent = "「好啦，不吓你了。别哭呀乖乖……哥哥抱抱你。」";
        recordLog("在午夜电话里软声向他撒娇求饶，引得他立刻放柔声音低哄");
      } else window.N38.triggerFakeShutdownScare();
    },
    answerCall() {
      playCloseBreath(); document.getElementById("callStatusSub").textContent = "00:08 · 通话中";
      document.getElementById("narrAct5").textContent = "［通话接通的一瞬，房间里的温度又降了两度。听筒里传来衣料摩挲的细微声响，像他正慢条斯理地绕到你的床头。］";
      document.getElementById("krAct5").textContent = '"받았네, 우리 애기. 뒤돌아보지 말고 목소리만 들어."';
      document.getElementById("cnAct5").textContent = "「接电话了，乖乖。别回头，听哥哥的声音就好。」";
      recordLog(`接听凌晨03:33${cName}打来的午夜电话，听筒里传来他贴近耳廓的呼吸声与低语`);
    },
    hangupCall() {
      var amb = document.getElementById("ambushOverlay"), ambImg = document.getElementById("ambushFullImg");
      ambImg.src = PLAY_IMGS.at(0); ambImg.className = "";
      startTvStatic(); playViolentHorrorClimaxSound(); vib("100,30,220");
      setTimeout(function() { stopTvStatic(); amb.classList.add("active"); ambImg.classList.add("phase-neg-1"); }, 75);
      setTimeout(function() { ambImg.classList.remove("phase-neg-1"); ambImg.classList.add("phase-neg-2"); }, 140);
      setTimeout(function() {
        ambImg.classList.remove("phase-neg-2"); ambImg.classList.add("phase-lunge", "twitching");
        triggerNightmareJolt(); flashSubtleFrostCrack();
        document.getElementById("callerAvaImg").src = PLAY_IMGS.at(0);
        document.getElementById("callStatusSub").textContent = "03:33 AM · 无法挂断";
        document.getElementById("narrAct5").textContent = "［指尖按下红色挂断键的刹那，屏幕爆出刺耳的忙音！他冷峻的上半身特写直接冲破通话界面贴到你眼前，随后缓缓退后半步锁死屏幕——］";
        document.getElementById("krAct5").textContent = '"끊기는 왜 끊어. 바로 옆에 있는데."';
        document.getElementById("cnAct5").textContent = "「挂什么电话呀。我不就在你身边吗。」";
      }, 205);
      setTimeout(function() { ambImg.classList.remove("phase-lunge", "twitching"); ambImg.classList.add("phase-recede"); }, 860);
      setTimeout(function() { amb.classList.remove("active"); ambImg.className = ""; }, 1680);
      recordLog(`试图挂断凌晨03:33的来电，伴随双帧鬼影连闪，${cName}上半身冷脸特写瞬间破屏冲至眼前`);
    },
    listenBreathTrack(id) {
      playCloseBreath();
      if (id === 1) {
        document.getElementById("narrAct5").textContent = "［你把微凉的手机贴紧耳廓，听筒里传来的每一次吸气都精准地吹拂在你真实的耳垂绒毛上。］";
        document.getElementById("krAct5").textContent = '"하아... 귀 간지럽지? 조금만 더 붙어 있을게."';
        document.getElementById("cnAct5").textContent = "「哈啊……耳朵痒不痒？再贴一会儿。」";
      }
    }
  };

  setTimeout(function() {
    var grid = document.getElementById("darkroomGrid");
    if (grid) {
      var all12 = BOOT_IMGS.concat(PLAY_IMGS), html = "";
      all12.forEach(function(url, idx) {
        var lbl = idx < 8 ? ("B0" + (idx + 1)) : ("P0" + (idx - 7));
        html += '<div class="dr-thumb" onclick="N38.inspectDarkroomPhoto(\'' + url + '\')"><img src="' + url + '" alt=""><span class="dr-badge">' + lbl + "</span></div>";
      });
      grid.innerHTML = html;
    }
    var bCvs = document.getElementById("bootInteractiveCanvas"), bs = document.getElementById("bootScreen");
    var eCvs = document.getElementById("ecgCanvas");
    if (bCvs && bs && eCvs) {
      bCvs.width = bs.clientWidth || 390; bCvs.height = bs.clientHeight || 680; var bCtx = bCvs.getContext("2d");
      eCvs.width = 360; eCvs.height = 36; var eCtx = eCvs.getContext("2d");
      function animateBootLoop() {
        bCtx.clearRect(0, 0, bCvs.width, bCvs.height);
        for (var i = ripples.length - 1; i >= 0; i--) {
          var rp = ripples.at(i); rp.r += 3.8; rp.alpha -= 0.03;
          if (rp.alpha <= 0) { ripples.splice(i, 1); continue; }
          bCtx.save(); bCtx.beginPath(); bCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          bCtx.strokeStyle = "rgba(255, 25, 40, " + rp.alpha + ")"; bCtx.lineWidth = 2.2;
          bCtx.shadowColor = "#ff1e29"; bCtx.shadowBlur = 12; bCtx.stroke(); bCtx.restore();
        }
        eCtx.fillStyle = "rgba(4, 3, 5, 0.14)"; eCtx.fillRect(0, 0, eCvs.width, eCvs.height);
        var speed = 2.2 + (currentBpm - 70) * 0.025, prevX = ecgX;
        ecgX = (ecgX + speed) % eCvs.width; if (ecgX < prevX) prevX = 0;
        var midY = 18, phase = (ecgX % 55), y = midY;
        if (phase > 20 && phase < 25) y = midY - 12 - (currentBpm - 70) * 0.05;
        else if (phase >= 25 && phase < 30) y = midY + 10;
        else if (phase >= 30 && phase < 35) y = midY - 5;
        eCtx.beginPath(); eCtx.moveTo(prevX, midY); eCtx.lineTo(ecgX, y);
        eCtx.strokeStyle = "#ff2a38"; eCtx.lineWidth = 1.6; eCtx.stroke();
        requestAnimationFrame(animateBootLoop);
      }
      animateBootLoop();
    }
  }, 60);

  setInterval(function() {
    var vp = document.getElementById("stageViewport");
    if (vp && Math.random() > 0.55) {
      vp.classList.add("micro-glitch");
      setTimeout(function() { vp.classList.remove("micro-glitch"); }, 140);
    }
  }, 4000);
};
