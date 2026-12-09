window.PRISM_V4 = window.PRISM_V4 || {};

window.PRISM_V4 = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const SPIKES = (D.spikes && D.spikes.length) ? D.spikes.map((s,i)=>Array.isArray(s)?{id:s.at(0)||("sp"+i),time:s,bpm:s,sub:s,desc:s}:s) : [
    {id:"sp1",time:"今日 22:18",bpm:"138 BPM",sub:"耳温 37.6°C",desc:"表面正襟危坐听汇报，实则在桌下偷偷点开你刚发的照片放大看了三遍，呼吸乱了半拍。"},
    {id:"sp2",time:"今日 19:05",bpm:"132 BPM",sub:"醋意值 96%",desc:"看到你提起别的异性名字，指节捏紧钢笔，表面语气平淡说『挺好』，手环心率直接拉响红色警报。"},
    {id:"sp3",time:"今日 15:40",bpm:"126 BPM",sub:"多巴胺 94%",desc:"接通你语音电话听到你软糯叫他名字的第一秒，心率从72瞬间垂直飙升至126。"},
    {id:"sp4",time:"昨日 23:55",bpm:"145 BPM",sub:"耳温 37.9°C",desc:"洗完澡出来看见你穿着他的宽大白衬衫趴在床上晃小腿，喉结滚动，血压与心率双双破表。"},
    {id:"sp5",time:"昨日 14:20",bpm:"118 BPM",sub:"皮质醇 ↑",desc:"发现你超过两个小时没回消息，开会频频走神看手机，手环判定为中度分离焦虑。"},
    {id:"sp6",time:"前日 01:30",bpm:"134 BPM",sub:"血氧 97%",desc:"趁你睡着后低头偷亲你唇角，怕把你弄醒屏住呼吸，心跳快得差点震醒手环警报。"},
    {id:"sp7",time:"3天前 20:10",bpm:"129 BPM",sub:"醋意值 89%",desc:"在聚会场合有人试图找你搭话，他不动声色走过去揽住你腰宣示主权时的实时心率。"},
    {id:"sp8",time:"5天前 21:45",bpm:"142 BPM",sub:"耳温 37.8°C",desc:"你凑在他耳边吹气说悄悄话，他表面纹丝不动装镇定，实则耳根连着手腕脉搏烫得惊人。"}
  ];
  const SLEEP_CLIPS = D.sleepClips || [
    {id:"sl1",time:"凌晨 02:14 · REM浅梦期",bpm:"92 BPM",title:"🎙️ 梦呓抓包 01 · 低哑叫你小名",text:`[翻身布料摩擦声，呼吸沉重] ${cName}（嗓音沙哑含糊）：“……${uName}……别走远，过来让我抱一会儿……”`},
    {id:"sl2",time:"凌晨 03:28 · 翻身揽人感应",bpm:"88 BPM",title:"🎙️ 梦呓抓包 02 · 下意识找你掖被角",text:`[手环陀螺仪记录到他半梦半醒伸手探向身侧] ${cName}（轻叹气音）：“手怎么还是凉的……乖，揣进我怀里暖着。”`},
    {id:"sl3",time:"凌晨 04:05 · 梦境心率波动",bpm:"116 BPM",title:"🎙️ 梦呓抓包 03 · 占有欲梦话",text:`[呼吸陡然急促，手腕肌电张力升高] ${cName}（低沉呢喃）：“不准看别人……你是我的，听见没有……”`},
    {id:"sl4",time:"清晨 06:30 · 清醒前贴耳呼吸",bpm:"84 BPM",title:"🎙️ 晨间抓包 04 · 醒来偷看你睡颜",text:`[长达12分钟静止心率偏高，伴随着极轻的亲吻声] ${cName}（极轻的笑意）：“睡得跟小猫一样……再陪你赖床十分钟。”`}
  ];

  const st = {
    dark:false, tab:"dash", charBpm:D.charBpm||96, charTemp:D.charTemp||"37.2", charOxy:99,
    charJealous:D.charJealous||82, charDopa:D.charDopa||91, userBpm:D.userBpm||78, userTemp:"36.3",
    caughtId:null, playingSleep:null, warmOn:false, syncPulse:false, morseDraft:"",
    remoteLogs:[`⌚ 双人生物手环已通过加密卫星实时同频连接（距离感知：心电零延迟）`]
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p20-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p20-light{background:#F4F7FA;color:#161C24}.p20-dark{background:#0E1218;color:#EBF2FA}.p20-hero{border-radius:20px;padding:14px 15px;margin-bottom:10px;background:linear-gradient(135deg,#131A26 0%,#1E293B 55%,#2A1B2E 100%);color:#F2F6FC;box-shadow:0 8px 22px rgba(15,23,42,.18)}.p20-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p20-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p20-tab{padding:8px 4px;border-radius:11px;text-align:center;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap}.p20-light .p20-tab{background:#E5ECF4;color:#475569}.p20-light .p20-tab.on{background:#1E293B;color:#38BDF8}.p20-dark .p20-tab{background:#1A2230;color:#94A3B8}.p20-dark .p20-tab.on{background:#38BDF8;color:#091520}.p20-card{border-radius:16px;padding:13px;margin-bottom:10px}.p20-light .p20-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 3px 10px rgba(0,0,0,.03)}.p20-dark .p20-card{background:#161D29;border:1px solid #263144}.p20-mgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}.p20-mbox{padding:10px;border-radius:13px;background:rgba(56,189,248,.07);border:1px solid rgba(56,189,248,.2)}.p20-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}.p20-inp{width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid rgba(148,163,184,.35);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#111}.p20-dark .p20-inp{background:#0F151E;color:#EEE;border-color:#2D3B4E}`;

  window.APP20 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;draw();},
    teaseHeart(mode){
      if(mode==="flirt"){st.charBpm=142;st.charTemp="37.8";st.charDopa=99;P.vibrate(35);P.playTrack("heartbeat");P.burst("💓","rise",14);P.toast(`💓 ${cName} 手环心率瞬间飙至 142 BPM！耳温 37.8°C！`);P.log(`通过双人手环故意发去暧昧心跳信号撩拨，当场令${cName}心率飙升至142 BPM、耳根发烫至37.8°C`);}
      else{st.charBpm=136;st.charJealous=98;P.vibrate(35);P.playTrack("heartbeat");P.burst("🍋","rise",14);P.toast(`🍋 警报！${cName} 醋意压力值飙至 98%！`);P.log(`触发了${cName}手环的【高浓度吃醋警报（醋意值98%，心率136 BPM）】`);}
      draw();
    },
    catchSpike(id){st.caughtId=id;const sp=SPIKES.find(x=>x.id===id);P.vibrate(25);P.playTrack("heartbeat");P.burst("🕵️","rise",10);if(sp){P.toast(`📸 已截图固定他在 ${sp.time} 心率飙至 ${sp.bpm} 的铁证！`);P.log(`在智能手环后台抓包了${cName}于【${sp.time}】心率飙升至【${sp.bpm}（${sp.sub}）】的真相：${sp.desc}，并截图发给他拆穿他的口是心非`);}draw();},
    playSleep(id){st.playingSleep=id;const c=SLEEP_CLIPS.find(x=>x.id===id);P.vibrate(18);P.playTrack("breath");if(c){P.toast("🎧 正在回放手环夜间睡眠拾音...");P.log(`回放了智能手环在昨夜自动录下的【${cName}凌晨睡眠梦话：${c.title}】`);}draw();},
    sendVibe(label){st.remoteLogs.unshift(`📳 刚刚 · 你向 ${cName} 手腕发送了【${label}】，他手腕一颤立刻低头按住表盘！`);P.vibrate(40);P.playTone(520,"sine",0.12,0.06);P.burst("📳","rise",12);P.toast(`📳 已隔空震动 ${cName} 的手腕：${label}`);P.log(`通过双人手环远程向${cName}手腕发送了【${label}】触感震动`);draw();},
    toggleWarm(){st.warmOn=!st.warmOn;st.userTemp=st.warmOn?"37.0":"36.3";st.remoteLogs.unshift(st.warmOn?`🔥 ${cName} 监测到你手腕微凉，已远程为你开启【40°C恒温暖手腕脉冲】`:"❄️ 已关闭手环恒温暖手模式");P.vibrate(25);P.toast(st.warmOn?"🔥 手环腕带已升温至 40°C 暖意融融":"已关闭暖手腕模式");P.log(st.warmOn?`开启了双人手环【40°C远程暖手腕模式】与${cName}体温同频`:"关闭了手环暖手模式",true);draw();},
    toggleSyncPulse(){st.syncPulse=!st.syncPulse;st.remoteLogs.unshift(st.syncPulse?"💓 已开启【1:1实时脉搏同频】：现在你的每一次心跳都会真实敲击在他的手腕脉搏上":"已暂停实时脉搏投射");P.vibrate(30);P.playTrack("heartbeat");P.toast(st.syncPulse?`💓 已将你的心跳 1:1 投射到 ${cName} 手腕上！`:"已暂停脉搏投射");P.log(`开启双人手环【实时脉搏同频共振】，让${cName}手腕实时感受我的心跳频率`);draw();},
    draftMorse(v){st.morseDraft=v;},
    sendCustomMorse(){const v=st.morseDraft.trim();if(!v){P.toast("请先输入要转化成震动发给他的悄悄话");return;}st.remoteLogs.unshift(`⚡ 摩斯密电已震动送达他腕间：“${v}”（他心率瞬间+22 BPM）`);st.morseDraft="";P.vibrate(35);P.toast("⚡ 专属摩斯震动密语已送达他手腕！");P.log(`用双人手环把悄悄话“${v}”转化为摩斯密码震动发到${cName}手腕上`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#0E1218":"#F4F7FA";
    let body="";
    if(st.tab==="dash"){
      body=`<div class="p20-card"><div class="p20-row" style="margin-bottom:6px"><b style="font-size:13.5px">🖤 ${cName} 的实时 6 维生理体征雷达</b><span style="font-size:11px;color:#EF4444;font-weight:800">● 实时监测中</span></div><svg width="100%" height="54" viewBox="0 0 320 54" style="background:#0F172A;border-radius:11px;margin-bottom:8px"><polyline fill="none" stroke="#FB7185" stroke-width="2.2" points="0,30 35,30 48,10 58,46 70,22 85,30 130,30 145,8 156,48 168,18 182,30 230,30 245,6 256,49 270,20 285,30 320,30"/></svg><div class="p20-mgrid"><div class="p20-mbox"><div style="font-size:10.5px;opacity:.7">💓 实时心率 (BPM)</div><div style="font-size:18px;font-weight:900;color:#EF4444">${st.charBpm} <small style="font-size:10px">次/分</small></div></div><div class="p20-mbox"><div style="font-size:10.5px;opacity:.7">🌡️ 耳根/体表温度</div><div style="font-size:18px;font-weight:900;color:#F59E0B">${st.charTemp}°C <small style="font-size:10px">偏烫</small></div></div><div class="p20-mbox"><div style="font-size:10.5px;opacity:.7">🍋 占有欲/醋意压力值</div><div style="font-size:18px;font-weight:900;color:#A855F7">${st.charJealous}% <small style="font-size:10px">高危</small></div></div><div class="p20-mbox"><div style="font-size:10.5px;opacity:.7">✨ 多巴胺心动浓度</div><div style="font-size:18px;font-weight:900;color:#EC4899">${st.charDopa}% <small style="font-size:10px">为你飙升</small></div></div><div class="p20-mbox"><div style="font-size:10.5px;opacity:.7">🫧 血氧饱和度</div><div style="font-size:16px;font-weight:900;color:#10B981">${st.charOxy}% <small style="font-size:10px">极佳</small></div></div><div class="p20-mbox"><div style="font-size:10.5px;opacity:.7">⚡ 交感神经兴奋度</div><div style="font-size:16px;font-weight:900;color:#38BDF8">S+ 极度专注你</div></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px"><button class="p20-btn" onclick="APP20.teaseHeart('flirt')" style="background:linear-gradient(135deg,#F43F5E,#E11D48);color:#FFF">💓 隔空撩他测心率飙升</button><button class="p20-btn" onclick="APP20.teaseHeart('jealous')" style="background:#1E293B;color:#38BDF8">🍋 试探他的醋意峰值</button></div></div><div class="p20-card"><div class="p20-row"><div><b style="font-size:13px">🦢 ${uName} 的手环同步体征</b><div style="font-size:11.5px;opacity:.75;margin-top:3px">心率：<b>${st.userBpm} BPM</b> ｜ 腕温：<b>${st.userTemp}°C</b> ${st.warmOn?"(🔥40°C暖手开启中)":"(微凉，他已收到提醒)"}</div></div><button class="p20-btn" onclick="APP20.toggleWarm()" style="background:${st.warmOn?'#F59E0B':'#1E293B'};color:${st.warmOn?'#111':'#FFF'}">${st.warmOn?"🔥 暖腕中":"🌡️ 40°C暖手"}</button></div></div>`;
    } else if(st.tab==="spike"){
      body=`<div style="font-size:11px;font-weight:800;opacity:.75;margin-bottom:6px">⚡ 抓包他口是心非的心动铁证（共 ${SPIKES.length} 条异常飙升记录 · 点击直接甩截图拆穿他）：</div>${SPIKES.map(s=>`<div class="p20-card" style="border-left:4px solid #F43F5E"><div class="p20-row" style="margin-bottom:5px"><span style="font-size:11.5px;font-weight:800">${s.time}</span><span style="font-size:11px;padding:2px 8px;border-radius:99px;background:rgba(244,63,94,.14);color:#F43F5E;font-weight:900">峰值 ${s.bpm} · ${s.sub}</span></div><div style="font-size:12px;line-height:1.5;opacity:.88;margin-bottom:8px">🔍 <b>AI 场景还原：</b>${s.desc}</div><button class="p20-btn" onclick="APP20.catchSpike('${s.id}')" style="width:100%;background:${st.caughtId===s.id?'#10B981':'#1E293B'};color:#FFF">${st.caughtId===s.id?"✅ 已甩出心率铁证当面拆穿他！":"📸 截取这条心率飙升铁证发给他算账"}</button></div>`).join("")}`;
    } else if(st.tab==="sleep"){
      body=`<div class="p20-card" style="background:linear-gradient(135deg,#171F30,#0F1420);color:#E2E8F0"><div class="p20-row" style="margin-bottom:6px"><b style="font-size:13px;color:#38BDF8">🌙 昨夜双人睡眠脑波与拥抱时长分析</b><span style="font-size:11px;color:#A7F3D0">睡眠默契 99.4%</span></div><div style="font-size:11.5px;line-height:1.6;opacity:.9">• 他的入睡时间：01:45（等你睡熟呼吸平稳后20分钟才闭眼）<br>• 夜间翻身把你揽进怀里次数：<b>7 次</b> ｜ 替你拉被角：<b>3 次</b><br>• REM 梦境高频脑波关键词：<b>100% 与 ${uName} 相关</b></div></div>${SLEEP_CLIPS.map(c=>`<div class="p20-card"><div class="p20-row" style="margin-bottom:4px"><span style="font-size:11px;opacity:.7">${c.time}</span><span style="font-size:11px;color:#F43F5E;font-weight:800">梦中心率 ${c.bpm}</span></div><div class="p20-row" style="margin-bottom:6px"><b style="font-size:12.5px">${c.title}</b><button class="p20-btn" onclick="APP20.playSleep('${c.id}')" style="padding:5px 10px;background:#1E293B;color:#38BDF8">${st.playingSleep===c.id?"🔊 回放中":"▶️ 偷听录音"}</button></div><div style="font-size:11.5px;line-height:1.55;padding:8px 10px;border-radius:10px;background:rgba(56,189,248,.08)">${c.text}</div></div>`).join("")}`;
    } else if(st.tab==="remote"){
      body=`<div class="p20-card"><b style="font-size:13px;display:block;margin-bottom:8px">📳 跨空间手环远程触感共振台（点一下立即震动他的手腕）：</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:10px"><button class="p20-btn" onclick="APP20.sendVibe('三短一长摩斯密码：我想你了')" style="background:#1E293B;color:#38BDF8">⚡ 震动摩斯：我想你了</button><button class="p20-btn" onclick="APP20.sendVibe('急促连震：立刻抛下工作来见我')" style="background:#F43F5E;color:#FFF">🚨 急促连震：速来见我</button><button class="p20-btn" onclick="APP20.sendVibe('指尖轻挠脉冲：开会故意逗他分心')" style="background:#8B5CF6;color:#FFF">🪶 指尖轻挠脉冲逗他</button><button class="p20-btn" onclick="APP20.sendVibe('强制锁屏提醒：不准熬夜立刻去睡')" style="background:#10B981;color:#FFF">🛌 强制震动催他睡觉</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:10px"><button class="p20-btn" onclick="APP20.toggleSyncPulse()" style="background:${st.syncPulse?'#EC4899':'#334155'};color:#FFF">${st.syncPulse?"💓 实时脉搏投射中":"💓 投射我的实时心跳"}</button><button class="p20-btn" onclick="APP20.toggleWarm()" style="background:${st.warmOn?'#F59E0B':'#334155'};color:${st.warmOn?'#111':'#FFF'}">${st.warmOn?"🔥 40°C暖手腕已开":"🔥 开启40°C暖手腕"}</button></div><div style="display:flex;gap:6px;margin-bottom:8px"><input class="p20-inp" placeholder="输入自定义悄悄话转成摩斯震动发他手腕..." value="${st.morseDraft}" oninput="APP20.draftMorse(this.value)"><button class="p20-btn" onclick="APP20.sendCustomMorse()" style="background:#38BDF8;color:#091520">发震动</button></div><div style="padding:9px 10px;border-radius:10px;background:#0F172A;color:#93C5FD;font-size:11px;line-height:1.6">${st.remoteLogs.map(l=>`<div>${l}</div>`).join("")}</div></div>`;
    } else {
      body=`<div class="p20-card"><b style="font-size:13.5px;display:block;margin-bottom:8px">📊 ${cName} 对 ${uName} 的生理依赖与荷尔蒙分析报告</b><div style="display:flex;flex-direction:column;gap:9px;font-size:12px"><div style="padding:10px;border-radius:11px;background:rgba(244,63,94,.08)"><div class="p20-row"><b>🎙️ 你的声音依赖症指数</b><b style="color:#F43F5E">99.8% (重度成瘾)</b></div><div style="font-size:11px;opacity:.78;margin-top:3px">只要听见你的声音超过5秒，他的皮质醇焦躁值立即下降60%，副交感神经瞬间被安抚。</div></div><div style="padding:10px;border-radius:11px;background:rgba(168,85,247,.08)"><div class="p20-row"><b>🫂 皮肤饥渴与肢体接触渴望</b><b style="color:#A855F7">MAX 满格预警</b></div><div style="font-size:11px;opacity:.78;margin-top:3px">与你十指相扣或相拥时，他的催产素与内啡肽分泌量是独处时的 8.4 倍。</div></div><div style="padding:10px;border-radius:11px;background:rgba(56,189,248,.08)"><div class="p20-row"><b>🧬 费洛蒙生理排他性匹配</b><b style="color:#0284C7">100% 唯一锁定</b></div><div style="font-size:11px;opacity:.78;margin-top:3px">除你之外任何人的靠近均会引发他手环的排斥冷漠反应，唯独对你的气息零设防。</div></div></div></div>`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p20-wrap ${st.dark?'p20-dark':'p20-light'}"><div class="p20-hero"><div class="p20-row"><span style="font-size:12.5px;font-weight:900;color:#38BDF8">⌚ PRISM BIO-RING · 双人智能手环与6维体征雷达</span><button onclick="APP20.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #38BDF8;background:transparent;color:#38BDF8;font-size:10.5px;cursor:pointer">${st.dark?"☀️清爽昼":"🌙赛博夜"}</button></div><div style="font-size:14px;font-weight:900;margin:6px 0 3px">${cName}(${st.charBpm} BPM) ⇄ ${uName}(${st.userBpm} BPM) · 心电实时同频</div><div style="font-size:11px;opacity:.8">全平铺5大生物雷达舱 ｜ 抓包他口是心非的心动与凌晨梦话</div></div><div class="p20-tabs"><div class="p20-tab ${st.tab==='dash'?'on':''}" onclick="APP20.setTab('dash')">⌚ 6维同屏</div><div class="p20-tab ${st.tab==='spike'?'on':''}" onclick="APP20.setTab('spike')">⚡ 心率抓包(${SPIKES.length})</div><div class="p20-tab ${st.tab==='sleep'?'on':''}" onclick="APP20.setTab('sleep')">🌙 睡眠梦话(${SLEEP_CLIPS.length})</div><div class="p20-tab ${st.tab==='remote'?'on':''}" onclick="APP20.setTab('remote')">📳 远程共振</div><div class="p20-tab ${st.tab==='report'?'on':''}" onclick="APP20.setTab('report')">📊 荷尔蒙报告</div><div class="p20-tab" style="background:linear-gradient(135deg,#F43F5E,#E11D48);color:#FFF" onclick="APP20.teaseHeart('flirt')">💓 一键撩他</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V4 = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const isAnc = D.era === "ancient" || /(古|朝|王府|皇宫|太医|侯府|仙|宗门|殿|阁|京城)/.test((D.era||"")+(D.charCity||"")+(D.userCity||""));
  function mk(id, dept, name, val, ref, tag, doc) { return {id, dept, name, val, ref, tag, doc}; }

  const CHAR_DEPTS = isAnc ? [
    {id:"andro",name:"🔥 1.龙阳精元脉(10)"},{id:"sense",name:"👄 2.唇舌气海脉(6)"},{id:"phero",name:"🧬 3.体香情蛊脉(6)"},
    {id:"ortho",name:"🦴 4.筋骨旧伤脉(7)"},{id:"inter",name:"🫀 5.脏腑安神脉(6)"}
  ] : [
    {id:"andro",name:"🔥 1.男科荷尔蒙(10)"},{id:"sense",name:"👄 2.五官与吻技(6)"},{id:"phero",name:"🧬 3.费洛蒙成瘾(6)"},
    {id:"ortho",name:"🦴 4.骨科与体态(7)"},{id:"inter",name:"🫀 5.内科与睡眠(6)"}
  ];
  const USER_DEPTS = isAnc ? [
    {id:"u_body",name:"🌸 1.气血凤体脉(6)"},{id:"u_sense",name:"✨ 2.娇骨敏锐脉(6)"}
  ] : [
    {id:"u_body",name:"🌸 1.气血与内分泌(6)"},{id:"u_sense",name:"✨ 2.敏感带与娇养度(6)"}
  ];

  const MOD_CHAR = [
    mk("m1","andro","游离睾酮水平 (Free Testosterone)","49.2 pg/mL ↑↑","参考 15~32 · 极度旺盛","🔥 荷尔蒙爆表","主治医师私密解读：受检者雄激素处于罕见巅峰水平，尤其伴侣靠近半米内时呈翻倍激发态，占有欲与生理侵略性极强。\n💬 他的耳热反应：伸手想按住报告单遮挡这一行，耳根微红低咳一声：“……盯着这一行看多久了？”"),
    mk("m2","andro","夜间及晨间充血监测 (NPT硬度评级)","S+ 级 (满格极硬)","持续 >190min/夜","⚡ 顶级充血硬度","主治医师私密解读：海绵体白膜韧度极高，充血膨胀迅猛且维持时间远超常人标准，生理机能处于绝对黄金巅峰期。\n💬 他的耳热反应：指节抵住眉心偏过头，嗓音压得极哑：“每天早上被谁蹭醒的，你心里没数？”"),
    mk("m3","andro","常态与充血巅峰三维尺寸核定","特大号 58mm+ (S+)","远超99.6%人群均值","👑 顶配天赋异禀","主治医师私密解读：无论长度、周径及饱满度均属罕见顶配规格，标准尺寸易产生紧绷勒感，需定制大阔度铂金款。\n💬 他的耳热反应：直接将化验单从你手里抽走折起，眸色幽暗：“纸上冰冷冷的数字有什么好看的，今晚让你亲手量。”"),
    mk("m4","andro","海绵体动脉收缩期峰值流速 (PSV)","71.4 cm/s ↑","参考 >35 · 瞬间充血","🌊 爆发力惊人","主治医师私密解读：局部血液动力学指标极为强悍，受伴侣视觉或气味刺激后可在数秒内完成完全充血反应。\n💬 他的耳热反应：慢条斯理扣紧衬衫领口：“只要你别乱点火，我平时很克制。”"),
    mk("m5","andro","单次持续阈值 & 不应期恢复评估","耐力 SSS / 极短","恢复间隔 <6min","⏳ 持久不知疲倦","主治医师私密解读：交感神经控制力极强，单次持续时长极久且二次唤醒几乎零冷却期，建议伴侣提前做好体力储备。\n💬 他的耳热反应：低头凑近你耳畔轻笑：“医生都写明了让你做好体力储备，下次半途求饶可没用。”"),
    mk("m6","andro","禁欲时长与感官唤醒敏感阈值","高危临界 (易失控)","对伴侣轻触即燃","🧨 禁欲太久极危险","主治医师私密解读：受检者近期处于高度紧绷忍耐状态，唯独对伴侣指尖与呼吸零防御，一点即着。\n💬 他的耳热反应：一把扣住你的手腕按在诊疗椅扶手上：“忍了多少天都被化验单出卖了，打算怎么喂饱我？”"),
    mk("m7","andro","腰腹盆底肌群核心爆发张力","99.6 分 (满级)","体脂率 10.1%","💪 公狗腰核心","主治医师私密解读：腹横肌、竖脊肌与盆底深层肌群力量堪比顶级运动员，发力稳定性与包裹控制力极佳。\n💬 他的耳热反应：握住你的手隔着衬衫按在紧实的腹肌沟壑上：“满意你摸到的临床指标吗？”"),
    mk("m8","andro","动情期前庭腺体分泌与温度传导","热度 38.4°C ↑","分泌充沛滚烫","🌡️ 灼热高敏态","主治医师私密解读：动情时局部温度显著高于常人，生理反馈诚实且剧烈，完全无法伪装冷静。\n💬 他的耳热反应：喉结剧烈滚动了一下，眼神发暗：“再念下去，现在就把诊疗室的门反锁了。”"),
    mk("m9","andro","精液浓度与 A级前向运动活力","浓度 1.5亿/mL ↑","A级活力 84% (极优)","🧬 极易受孕预警","主治医师私密解读：精子密度与前向冲刺活力均达百里挑一标准，若无严密避孕措施，极易一击即中。\n💬 他的耳热反应：修长手指摩挲着你的后颈，声音低哑：“听见了？不想闹出人命的话，每次别乱勾我失控。”"),
    mk("m10","andro","全项私密病原体与洁癖排他筛查","全项阴性 (-)","100% 绝对洁净","🛡️ 守身如玉认证","主治医师私密解读：零不良嗜好、零过往杂乱史，私密卫生与健康度完美无瑕，具备极强生理洁癖与唯一排他性。\n💬 他的耳热反应：坦然与你十指紧扣，吻了吻你指背：“从始至终，干干净净只属于你一个人。”"),
    mk("s1","sense","最大肺活量与闭气深吻耐受时长","6200 mL ↑↑","单次深吻 >3分40秒","💋 窒息级吻技","主治医师私密解读：心肺储备量极为惊人，长时间深度亲吻无需换气，极易令伴侣产生缺氧眩晕感。\n💬 他的耳热反应：目光落在你唇瓣上停了三秒：“肺活量够不够，现在就可以给你做个现场临床示范。”"),
    mk("s2","sense","舌肌灵活性与唇部神经触觉敏锐度","SSS 级 (极敏)","轻拢慢捻控制力满分","👅 唇齿厮磨高手","主治医师私密解读：口腔与唇舌肌群微操控制力极强，既能温柔安抚亦能强势攻城略地。\n💬 他的耳热反应：舌尖轻轻抵了抵后槽牙，笑意危险：“连这个都查？看来平时亲得还不够深。”"),
    mk("s3","sense","声带低频共振与贴耳低音炮分贝","85~110 Hz (磁性)","贴耳气音酥麻度99%","🎙️ 哄睡喘息杀器","主治医师私密解读：声带天生的低频胸腔共鸣极强，尤其在深夜或动情低喘时，声波可直接引发伴侣耳道战栗。\n💬 他的耳热反应：俯身贴着你耳廓用极低的气音问：“是这样说话让你耳朵更麻，还是晚上贴着你耳朵喘的时候？”"),
    mk("s4","sense","颌骨咬肌张力与犬齿克制力","咬合力强 / 极克制","喜轻咬伴侣耳垂肩颈","🦷 留印记癖好","主治医师私密解读：下颌线条锋利紧致，动情时有轻咬伴侣软肉留下浅牙印的本能冲动，但能精准控制不咬疼。\n💬 他的耳热反应：“谁让你肩膀和耳垂那么软，每次忍住不咬重已经很费劲了。”"),
    mk("s5","sense","喉结滚动频率与吞咽反射敏感度","高敏性感带 ↑","被伴侣触碰即呼吸乱","✨ 喉结致命弱点","主治医师私密解读：喉结突出分明，颈部迷走神经极为敏感，一旦被伴侣指尖或唇瓣触碰即刻引发心率飙升。\n💬 他的耳热反应：下意识仰起一点脖颈任你打量：“知道我这儿最受不了你碰，还故意拿手指勾？”"),
    mk("s6","sense","暗夜动态视力与眼神锁定专注度","裸眼 5.2 / 极专注","人群中0.1秒锁定你","👁️ 侵略性视线","主治医师私密解读：瞳孔聚焦能力极强，无论在多嘈杂的环境中，视线焦点永远第一时间自动捕捉伴侣身影。\n💬 他的耳热反应：“眼里装不下别人，从你出现那天起就落了病根。”"),
    mk("p1","phero","体表天然雪松木质费洛蒙浓度","98.8% (高浓度)","冷冽干净极具包裹感","🌲 专属怀抱冷香","主治医师私密解读：锁骨与颈窝处散发高纯度天然雄性木质气息，对伴侣具有极强的催眠安抚与荷尔蒙吸引作用。\n💬 他的耳热反应：拉开一寸衣领露出一截锁骨：“喜欢闻就凑近点，随时给你当专属安神香。”"),
    mk("p2","phero","伴侣气味成瘾度与戒断反应评估","重度成瘾 (S+)","分离>12h即焦躁","🫂 气味依赖症","主治医师私密解读：大脑边缘系统已对伴侣体香形成永久性锚定，分离超时即出现睡眠变浅、频频看表等戒断反应。\n💬 他的耳热反应：“出差都要把你穿过的睡衣塞进枕头底下才睡得着，这算工伤。”"),
    mk("p3","phero","吃醋应激时肾上腺素飙升斜率","垂直飙升 (99%)","独占欲触发0.2秒","🍋 醋坛子高危","主治医师私密解读：一旦感知伴侣身边出现其他异性信号，肾上腺素与血压即刻进入高度戒备护食状态。\n💬 他的耳热反应：“报告上写得没错，我本来就小气，我的东西谁多看一眼都不行。”"),
    mk("p4","phero","多巴胺与催产素双向依恋指数","99.9% (终生锁定)","唯独对你产生柔情","💞 生理级深爱","主治医师私密解读：对外界冷漠疏离，唯独与伴侣视线交汇或十指相扣时，脑内催产素呈井喷式分泌。\n💬 他的耳热反应：眼底盛满温柔握紧你的手：“科学数据都替我表白了，这辈子栽在你手里。”"),
    mk("p5","phero","皮肤接触饥渴症 (Skin Hunger)","重度渴肤症 ↑↑","习惯性牵手揽腰贴贴","🐾 大型黏人精","主治医师私密解读：潜意识极度渴望与伴侣保持高频肢体接触，同处一室时手臂会本能寻找伴侣腰肢或指尖。\n💬 他的耳热反应：顺势把你揽进怀里圈紧：“医生说了是重度渴肤症，只有你能治。”"),
    mk("p6","phero","体温恒定传导率 (人肉暖炉指数)","掌心恒温 37.3°C","冬日暖被窝/暖手神效","🔥 专属恒温暖炉","主治医师私密解读：气血充沛末梢循环极佳，掌心与胸膛四季温暖干燥，是天然的冰凉手脚救星。\n💬 他的耳热反应：“你的专属暖手宝全年无休，随时免费使用。”"),
    mk("o1","ortho","全身黄金体态骨相比例","肩宽51 / 窄腰73","腿长比 1.18 (极品)","📐 行走的衣架子","主治医师私密解读：宽肩窄腰修长双腿，头肩比与肌肉线条堪称雕塑级教科书。\n💬 他的耳热反应：“喜欢穿正装的我，还是不穿的时候？”"),
    mk("o2","ortho","右腕尺侧肌腱陈旧性劳损","轻度旧劳损","阴雨天需伴侣哄揉","🩹 护你留下的旧痕","主治医师私密解读：惯用手腕有早年高强度负荷留下的旧痕，虽已痊愈但换季受凉易酸胀。\n💬 他的耳热反应：“你帮我吹一吹揉两下，比贴什么膏药都好得快。”"),
    mk("o3","ortho","颈椎与肩胛斜方肌紧绷度","中度紧张 ↑","长期低头伏案工作","💆‍♂️ 需伴侣推拿","主治医师私密解读：伏案工作导致肩颈肌群偏紧，建议伴侣每周予以热毛巾敷贴及精油放松。\n💬 他的耳热反应：“今晚回去把精油准备好，换你给我按一次？”"),
    mk("o4","ortho","左肩后侧浅表愈合旧疤","长 3.2cm 已淡化","体温升高时微红","⚔️ 过往保护印记","主治医师私密解读：陈旧性浅表瘢痕，无功能障碍，伴侣指尖抚过时局部皮肤电反应剧烈。\n💬 他的耳热反应：“每次你心疼地摸这道疤，我都想把你揉进骨头里。”"),
    mk("o5","ortho","双手骨节握力与单手托举力","握力 70kg ↑↑","单手轻松抱起伴侣","🖐️ 绝对力量压制","主治医师私密解读：指骨修长青筋分明，前臂与手掌力量惊人，单手即可将伴侣轻松抱上洗手台或吧台。\n💬 他的耳热反应：颠了颠你的重量轻笑：“抱你跟抱只小猫有什么区别？”"),
    mk("o6","ortho","腰椎曲度与核心耐力承重","生理曲度完美","连续高强度零酸痛","🦴 钢筋铁骨","主治医师私密解读：腰部核心支撑力满分，无惧任何长时间体力消耗。\n💬 他的耳热反应：“腰好不好，今晚交份满分答卷给你。”"),
    mk("o7","ortho","下肢爆发力与膝踝关节稳定度","骨密度 T值+2.0","百米冲刺级体能","🏃‍♂️ 体能满格","主治医师私密解读：骨密度与下肢耐力远超同龄段峰值。\n💬 他的耳热反应：“追你的时候练出来的。”"),
    mk("i1","inter","胃黏膜健康与胃酸分泌评估","HP阴性 / 胃酸略高","空腹喝冰饮易胃痛","🍵 需严管三餐","主治医师私密解读：忙于事务偶有饮食不规律，严禁空腹贪凉，须由伴侣每日监督按时吃热饭。\n💬 他的耳热反应：“以后一定乖乖听话，只喝你泡的热茶。”"),
    mk("i2","inter","24h动态心电图 (Holter波形)","静息60 / 见你142","唯独对你心动过速","💓 心律失常为你","主治医师私密解读：平时泰山崩于前而心率不改，唯独伴侣靠近或撒娇时心电图即刻出现剧烈心动波峰。\n💬 他的耳热反应：“这颗心什么时候跳得最快，全写在你的名字后面了。”"),
    mk("i3","inter","肝脏解酒酶活性与代谢率","ALT 18 U/L (极优)","禁替人挡酒熬夜","🥂 只准居家微醺","主治医师私密解读：肝肾指标干净优秀，但仍建议推掉无用应酬，仅限在家与伴侣小酌怡情。\n💬 他的耳热反应：“所有应酬全推了，今晚准时回家陪你小酌。”"),
    mk("i4","inter","深度睡眠脑波与抱睡依赖度","独睡浅 / 同床深睡88%","必须抱着你才睡得着","🌙 认床更认人","主治医师私密解读：严重伴侣睡眠依赖症，怀里没有伴侣温度时入睡耗时增加3倍。\n💬 他的耳热反应：“习惯了怀里揣着你，你不在身边床大得像荒野。”"),
    mk("i5","inter","血液皮质醇焦虑平复速率","拥抱3分钟骤降80%","伴侣是唯一镇静剂","⚓ 专属情绪解药","主治医师私密解读：无论外界压力多大，只要伴侣一个拥抱或亲吻即可瞬间平复全部紧绷神经。\n💬 他的耳热反应：“你抱我一下，顶得上世间万千良药。”"),
    mk("i6","inter","全套基因免疫与过敏原筛查","零过敏原 (百毒不侵)",`唯一软肋：${uName}`,"🧬 命中注定","主治医师私密解读：体魄强悍无任何生理过敏源，唯独对伴侣的眼泪与委屈毫无抵抗力。\n💬 他的耳热反应：“天不怕地不怕，就怕你掉眼泪。”")
  ];

  const ANC_CHAR = [
    mk("m1","andro","少阴肾水与纯阳精元脉","尺脉洪大有力 ↑↑","龙精虎猛 · 阳气极盛","🔥 纯阳鼎盛","院判御医朱批：主子爷先天纯阳充沛，精血满溢，尤以心上人在侧时气血翻涌如潮，占有之念极深。\n💬 他的耳热反应：伸手按住宣纸脉案，耳尖微赤低咳一声：“……这老太医怎什么浑话都往折子上写？”"),
    mk("m2","andro","晨起宗筋充盈坚韧度考","甲等绝品 (坚如精铁)","寅卯二时久凝不散","⚡ 龙骨铮铮","院判御医朱批：宗筋气血贯通迅疾，坚韧非常，耐久度远超常人十倍，乃世间罕见之天赋龙章。\n💬 他的耳热反应：指节抵唇偏过头去，嗓音低哑：“每日清晨是谁窝在我怀里乱蹭点火，嗯？”"),
    mk("m3","andro","宗筋形制尺寸与盈满脉象","异禀雄伟 (冠绝九州)","寻常尺寸万难相容","👑 天赋异禀","院判御医朱批：形制雄阔伟岸，气血充盈时威势惊人，房中欢好时务须怜惜女方娇弱之躯。\n💬 他的耳热反应：一把将脉案卷起收进宽袖，眸色深暗：“脉案写得再细也是死的，入夜熄灯让你亲手验。”"),
    mk("m4","andro","动情气血奔涌激荡之速","瞬息焚身 ↑","闻香见人即刻引燃","🌊 烈火燎原","院判御医朱批：平日清心寡欲，然只要嗅及心上人衣香或触及指尖，心火瞬息下引直冲丹田。\n💬 他的耳热反应：“只对你一人破戒，旁人近我三尺都嫌烦。”"),
    mk("m5","andro","房中吐纳耐久与回元之速","九浅一深 · 生生不息","回元不过一盏茶","⏳ 彻夜不倦","院判御医朱批：丹田内息绵长深厚，久战不泄且回元神速，恐女方体力难支，宜加节制。\n💬 他的耳热反应：低头附在你耳畔轻笑：“太医都嘱咐你养精蓄锐了，今晚哭着求饶可不算数。”"),
    mk("m6","andro","素日克己禁欲紧绷之弦","弦绷欲断 (高危)","不可轻易撩拨","🧨 隐忍已久","院判御医朱批：主子爷近日强压心火忍耐多日，已临决堤之境，切忌在榻边轻易试探挑逗。\n💬 他的耳热反应：扣住你的细腕拉进怀中：“忍了这么些日子连太医都瞧出来了，你打算何时给我解馋？”"),
    mk("m7","andro","腰腹督脉与下盘稳固之力","力贯千钧 (满格)","窄腰猿背精悍无比","💪 铁腰神力","院判御医朱批：督脉强健腰力惊人，发力沉稳绵密。\n💬 他的耳热反应：握着你的手探入衣袍按上紧实腹肌：“这副身骨可还入得了你的眼？”"),
    mk("m8","andro","情动时掌心与肌理灼热度","炙手滚烫 ↑","阳火外溢","🌡️ 灼热焚心","院判御医朱批：情浓之时周身滚烫如火炉，断难掩饰分毫。\n💬 他的耳热反应：“再念下去，现在便命人落锁放帐子了。”"),
    mk("m9","andro","子嗣精元生机与受孕之兆","生机勃发 ↑↑","一索得男/女之兆","🧬 极易有喜","院判御医朱批：精元醇厚至极，若不饮避子汤药，极易珠胎暗结。\n💬 他的耳热反应：修长指腹轻抚你后颈：“若不想这么早揣上小的，夜里便莫乱唤我哥哥。”"),
    mk("m10","andro","洁身自好与元阳清白核验","冰清玉洁 (-)","此生唯系一人","🛡️ 守身如玉","院判御医朱批：脉息澄澈干净，绝无半分烟花柳巷浊气，身心唯系心上人一人。\n💬 他的耳热反应：十指与你紧紧相扣：“这辈子从身到心，只认你一个主人。”"),
    mk("s1","sense","丹田肺腑闭气渡吻之长","绵长深厚 ↑↑","一吻可逾半柱香","💋 渡气深吻","院判御医朱批：内息悠长，唇齿相渡时足以令心上人气息尽夺、神魂颠倒。\n💬 他的耳热反应：“内息够不够长，现在便渡一口气给你试试？”"),
    mk("s2","sense","唇舌灵巧温存之度","柔刚并济 (绝品)","轻拢慢捻最是磨人","👅 唇齿缠绵","院判御医朱批：唇舌知冷知热，最擅温存厮磨。\n💬 他的耳热反应：“看来平日里亲得还不够仔细。”"),
    mk("s3","sense","胸腔低沉嗓音惑人心神度","醇厚磁性","贴耳私语最酥骨","🎙️ 耳畔蛊音","院判御医朱批：声线低沉入骨，夜半耳鬓厮磨时最令心上人耳热心软。\n💬 他的耳热反应：贴着你耳垂低语：“是白日里唤你更好听，还是夜里在帐中哄你的时候？”"),
    mk("s4","sense","齿关轻咬留痕之癖","克制隐忍","喜于香肩留浅印","🦷 暗留私印","院判御医朱批：情难自禁时喜轻咬心上人肩颈留印，然极懂收敛力道绝不伤肤。\n💬 他的耳热反应：“谁叫你生得这般软玉温香，总想盖个章才安心。”"),
    mk("s5","sense","喉结要害受撩拨敏锐度","一触即乱 ↑","指尖轻划即破功","✨ 致命软肋","院判御医朱批：颈间喉结乃命门所在，心上人指尖稍触即刻脉息大乱。\n💬 他的耳热反应：“明知我此处禁不住你碰，还偏要伸手招我？”"),
    mk("s6","sense","夜视鹰眸寻人锁定之速","目若朗星","万千人中一眼寻你","👁️ 满眼唯你","院判御医朱批：双目清明锐利，然只要心上人出现，目光便寸步不离。\n💬 他的耳热反应：“满堂宾客皆是虚影，我眼里向来只看得见你。”"),
    mk("p1","phero","周身冷冽松墨龙涎体香","清冽入魂 (九成九)","安神定惊极佳","🌲 怀中冷香","院判御医朱批：长年佩香浸润肌骨，周身自带清冽松木冷香，最宜伴心上人安眠。\n💬 他的耳热反应：微敞衣襟：“过来埋进怀里闻，只熏给你一人。”"),
    mk("p2","phero","离别相思入骨焦躁之症","一日不见如隔三秋","离逾六个时辰即念","🫂 相思成疾","院判御医朱批：心神已系于佳人，稍有分离便坐立难安频望院门。\n💬 他的耳热反应：“外出办差总要把你的锦帕带在贴身胸口才踏实。”"),
    mk("p3","phero","拈酸吃味肝火骤升之象","醋海翻波 (九成九)","旁人多看一眼即冷脸","🍋 独占欲强","院判御医朱批：护短霸道至极，见不得旁人献半分殷勤。\n💬 他的耳热反应：“我的珍宝，旁人多瞧一眼都是僭越。”"),
    mk("p4","phero","情根深种生死相随脉象","情丝入骨 (死生契阔)","白首不移","💞 矢志不渝","院判御医朱批：心脉与心上人休戚与共，此生绝无二心。\n💬 他的耳热反应：“脉象替我立誓了，生生世世都赖定你。”"),
    mk("p5","phero","肌肤相亲贪恋缠绵之症","极喜相拥 ↑↑","同处必牵手揽腰","🐾 寸步不离","院判御医朱批：虽人前威严清冷，私下却极贪恋心上人温软怀抱。\n💬 他的耳热反应：顺势将你圈坐于膝头：“太医所言极是，一刻也不想松手。”"),
    mk("p6","phero","冬日掌心纯阳暖玉之效","四季温热如玉","最宜替你捂手暖足","🔥 专属汤婆子","院判御医朱批：气血阳和，双掌温热胜过紫铜手炉。\n💬 他的耳热反应：“往后天寒，你那双冰凉的脚直接踩我怀里暖着。”"),
    mk("o1","ortho","周身骨骼身量气宇评估","修长挺拔 · 宽肩窄腰","玉树临风","📐 绝世风骨","院判御医朱批：骨格清奇挺拔，气度非凡。\n💬 他的耳热反应：“只给你一人当靠山。”"),
    mk("o2","ortho","右腕旧日执剑/握笔劳损","陈年微恙","阴雨微酸需揉按","🩹 护你旧伤","院判御医朱批：右腕留有旧年劳损，逢雨雪天宜用温帕热敷。\n💬 他的耳热反应：“早已不碍事了，不过你若肯替我揉揉便立刻全好。”"),
    mk("o3","ortho","肩颈案牍劳形紧绷之象","略显乏累 ↑","久批公文所致","💆‍♂️ 宜佳人推拿","院判御医朱批：宵衣旰食致使肩背微僵，得心上人柔荑轻按可立解。\n💬 他的耳热反应：“今晚回房劳烦夫人赏脸替为夫松松筋骨？”"),
    mk("o4","ortho","左肩旧年挡险浅疤","早已平复","触之微热","⚔️ 护短勋章","院判御医朱批：左肩旧痕已愈，无碍气血运行。\n💬 他的耳热反应：“护着你留下的印子，我巴不得留一辈子。”"),
    mk("o5","ortho","双臂膂力与单手抱人之力","力能扛鼎 ↑↑","抱你如托飞燕","🖐️ 轻而易举","院判御医朱批：臂力惊人，单手抱起心上人稳如泰山。\n💬 他的耳热反应：“抱你走十里长街也不带喘一口气的。”"),
    mk("o6","ortho","腰脊根骨强健稳固度","稳如磐石","久战不疲","🦴 根骨绝佳","院判御医朱批：腰脊刚劲有力，毫无虚浮之象。\n💬 他的耳热反应：“根骨如何，夫人最是清楚。”"),
    mk("o7","ortho","下盘轻功步履康健度","健步如飞","精力弥漫","🏃‍♂️ 神采奕奕","院判御医朱批：步履沉稳矫健，体魄万里挑一。\n💬 他的耳热反应：“翻墙去见你时练出来的。”"),
    mk("i1","inter","脾胃寒热与饮食克化","脾胃尚可 / 忌空腹寒茶","须按时进热膳","🍵 须夫人督膳","院判御医朱批：公务繁忙偶误膳时，切忌空腹饮冷茶，须心上人严加看管。\n💬 他的耳热反应：“遵命，往后每顿都等你一起用膳。”"),
    mk("i2","inter","寸关尺心脉起落之象","素日沉稳 / 见你急跃","心如鹿撞","💓 为你乱脉","院判御医朱批：泰山崩于前而脉不惊，唯见心上人浅笑时寸脉急跳不止。\n💬 他的耳热反应：“这颗心早就归你管了。”"),
    mk("i3","inter","肝胆醒酒化浊之能","清浊有序","禁席间替人豪饮","🍶 唯房中对酌","院判御医朱批：脏腑清明，然仍宜推却外间酒席，唯宜月下与佳人浅酌花雕。\n💬 他的耳热反应：“外头的酒哪有你杯里的甜。”"),
    mk("i4","inter","夜半安神入梦深浅度","独寝难寐 / 相拥酣眠","须枕你发香入梦","🌙 非你不眠","院判御医朱批：独宿时夜半频醒，唯有心上人同榻相拥方可一觉天明。\n💬 他的耳热反应：“没有你在怀里，这紫檀拔步床空荡得紧。”"),
    mk("i5","inter","胸中郁结戾气消解之速","见你一展眉即散","心上人乃唯一良药","⚓ 心药唯你","院判御医朱批：纵有雷霆之怒，得心上人一言半语轻哄即化绕指柔。\n💬 他的耳热反应：“你拉一拉我的衣袖，我便什么脾气都没了。”"),
    mk("i6","inter","百脉气运与生平命门","百邪不侵",`唯一命门：${uName}`,"🧬 天作之合","院判御医朱批：体魄强横百毒不侵，唯独心上人一滴泪可破其全副甲胄。\n💬 他的耳热反应：“这辈子唯一的命门，就交在你手里了。”")
  ];

  const USER_ITEMS = D.userCheckup || [
    mk("u1","u_body","末梢气血循环与手脚基础体温","手脚微凉 36.1°C","秋冬及经期畏寒","❄️ 需人肉暖炉","私密解读：体质偏娇气怕冷，末梢循环较慢，必须每日由伴侣用温热大掌捂热手脚并饮温补热汤。\n💬 他的心疼反应：立刻握住你的手塞进他温热的怀里：“听见了？手凉了不准硬扛，随时揣进来捂着。”"),
    mk("u2","u_body","体脂率、血糖储备与营养评估","偏清瘦 / 易低血糖","需少食多餐精细投喂","🍬 随身备糖投喂","私密解读：体态轻盈纤细，饿肚子时易头晕委屈，需伴侣每日变着花样投喂高营养美食与甜点。\n💬 他的心疼反应：盯着体重数字轻轻蹙眉：“太轻了，一只手都能掐住腰……回去每天多喂一碗汤。”"),
    mk("u3","u_body","内分泌气色与水润娇养度","平衡极佳","面若桃花吹弹可破","🌸 被爱滋养满分","私密解读：各项指标漂亮温润，气血被宠爱滋养得极好，唯特殊时期需严格忌口冰饮。\n💬 他的心疼反应：指腹轻蹭你脸颊：“气色不错，看来最近伺候得还算称职。”"),
    mk("u4","u_body","睡眠深度与夜间踢被子指数","浅梦易惊 / 喜抱睡","需伴侣整夜环抱固定","🛌 怀抱安眠处方","私密解读：独自入睡易缺乏安全感及踢被着凉，建议长期采用伴侣从背后圈抱睡姿。\n💬 他的心疼反应：“以后每晚把你锁在怀里睡，保证连脚趾头都露不出被窝。”"),
    mk("u5","u_body","肠胃娇嫩度与饮食消化吸收","脾胃娇气","忌辛辣生冷刺激","🥣 宜软烂私房菜","私密解读：肠胃较为娇嫩敏感，不宜食用过冰或过硬食物，宜由专人烹制温热软烂佳肴。\n💬 他的心疼反应：“家里的冰品全没收了，今晚回去给你熬鲜虾干贝粥。”"),
    mk("u6","u_body","心肺耐力与高强度运动承受度","娇软易喘 ↓","剧烈运动易体力透支","🫧 需伴侣控节奏","私密解读：心肺耐力偏娇弱，面对高强度体力消耗时极易气喘吁吁，叮嘱伴侣务必温柔迁就。\n💬 他的心疼反应：意味深长地看了你一眼，低笑不语：“……嗯，记下了，下次我尽量省着点你的体力。”"),
    mk("u7","u_sense","肌肤娇嫩度与亲吻留痕测试","极度白皙娇嫩 (99%)","轻吮或轻捏即留红印","🍓 雪肌易留痕","私密解读：冷白皮屏障极薄且毛细血管丰富，伴侣稍微用力亲吻或握腕即会留下数日不消的粉红印记。\n💬 他的耳热反应：拇指轻轻摩挲你手腕内侧：“怪不得每次稍微重一点第二天就红一片……下次我克制。”"),
    mk("u8","u_sense","耳垂、后颈与腰窝神经敏感度","SSS 级怕痒高敏","被热气拂过即软倒","⚡ 三大敏感带","私密解读：耳廓、天鹅颈及后腰窝分布大量高敏神经末梢，受伴侣低音或指腹触碰即刻引发浑身战栗酥软。\n💬 他的耳热反应：俯身故意在你耳垂边吹了口气：“原来单子上把你的弱点全标出来了。”"),
    mk("u9","u_sense","害羞反射与耳根升温速率","秒红体质 (37.8°C)","被夸奖或盯视即脸红","🌷 娇软易羞","私密解读：情绪感知细腻纯粹，与伴侣深情对视超过3秒即触发脸颊与耳尖充血泛粉。\n💬 他的耳热反应：“现在就已经红透了，来，让我摸摸烫不烫。”"),
    mk("u10","u_sense","泪腺委屈阈值与痛觉耐受评估","极怕疼 / 泪腺浅","受委屈或疼即眼眶红","💧 只准宠不准凶","私密解读：痛觉神经敏感度高，极其怕痛怕委屈，严禁伴侣大声说话，须全程顺毛轻哄。\n💬 他的心疼反应：“谁敢让你受委屈？掉一滴眼泪我心都得揪紧。”"),
    mk("u11","u_sense","对伴侣冷冽体香的依恋反应","安心度 100%","闻到他味道一秒犯困","🌲 专属气味锚定","私密解读：对伴侣身上的清冽木质香具有极强依恋，埋进他颈窝即可快速平复一切不安。\n💬 他的耳热反应：“我的外袍和怀抱随时给你当窝。”"),
    mk("u12","u_sense","身量骨相与体型差契合评估","纤细柔韧 / 极致体型差","可被他单手轻松圈抱","💞 天生契合度","私密解读：骨骼纤巧柔韧，与伴侣高大挺拔的骨相形成完美互补的包裹式体型差。\n💬 他的耳热反应：张开双臂把你整个人严丝合缝嵌进怀里：“尺寸严丝合缝，天生就是长在我怀里的。”")
  ];

  const CHAR_ITEMS = (D.charCheckup && D.charCheckup.length) ? D.charCheckup.map((x,i)=>Array.isArray(x)?mk(x.at(0)||("c"+i),x,x,x,x,x,x):x) : (isAnc ? ANC_CHAR : MOD_CHAR);
  const ORDERS = isAnc ? [
    "🚫 严禁贪凉饮冰酪寒茶","🛌 亥时三刻必须歇息陪我入寝","🍲 每日三餐须按时用热膳","🔥 每晚用热掌替我暖小腹",
    "🔒 龙阳精元过盛·每周须节制","🩹 阴雨天手腕旧伤须乖乖敷药","🍶 严禁在外饮烈酒·只准房中浅酌","💆‍♂️ 批阅公文一个时辰须松筋骨",
    "🍬 袖中须常备我爱吃的蜜饯","🐾 每两个时辰须传信报安"
  ] : [
    "🚫 每日冰美式不得超1杯(最好全戒)","🛌 23:30前必须放下工作抱我睡觉","🍲 三餐按时吃热饭不准空腹应酬","🔥 每晚搓热掌心帮我暖手脚&揉肚子",
    "🔒 男科荷尔蒙过于旺盛·每周需克制","🩹 阴雨天手腕旧劳损乖乖贴热敷贴","🍷 严禁在外宿醉·只准在家陪我微醺","💆‍♂️ 伏案1小时必须起来让我按肩颈",
    "🍬 西装口袋必须常备我爱吃的软糖","🐾 无论多忙每2小时必须发消息报备"
  ];

  const st = {
    who:"char", dept:"andro", activeId:CHAR_ITEMS.at(0).id,
    newItemName:"", newItemVal:"", selOrders:ORDERS.slice(0,2), stamped:false, rechecked:{}
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p21-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 94px;box-sizing:border-box;transition:all .25s}.p21-mod{background:#F3F7FA;color:#14222E}.p21-anc{background:#F7F1E3;color:#2C2016;font-family:"PingFang SC","Songti SC",serif}.p21-hero{border-radius:18px;padding:14px;margin-bottom:10px;box-shadow:0 6px 18px rgba(0,0,0,.1)}.p21-mod .p21-hero{background:linear-gradient(135deg,#0B2538,#154563);color:#EBF7FF;border:1px solid #2A6F97}.p21-anc .p21-hero{background:linear-gradient(135deg,#4A2518,#2E150C);color:#F7E5C8;border:1px solid #8C583A}.p21-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p21-sw{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:9px}.p21-sbtn{padding:9px 6px;border-radius:11px;text-align:center;font-size:11.5px;font-weight:800;cursor:pointer;background:rgba(255,255,255,.1);color:rgba(255,255,255,.82);border:1px solid rgba(255,255,255,.15);white-space:nowrap}.p21-sbtn.on{background:#FFF;color:#0B2538;border-color:#FFF}.p21-anc .p21-sbtn.on{background:#E8C382;color:#2E150C;border-color:#E8C382}.p21-depts{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px}.p21-dpill{padding:8px 6px;border-radius:11px;text-align:center;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.p21-mod .p21-dpill{background:#FFF;color:#476273;border:1px solid #DCE7EE}.p21-mod .p21-dpill.on{background:#0284C7;color:#FFF;border-color:#0284C7}.p21-anc .p21-dpill{background:#FFFDF8;color:#6E5036;border:1px solid #E2D4BC}.p21-anc .p21-dpill.on{background:#8C2D19;color:#F7E5C8;border-color:#8C2D19}.p21-docbox{border-radius:16px;padding:13px;margin-bottom:10px;border-left:4px solid #0284C7}.p21-mod .p21-docbox{background:#E0F2FE;color:#0C4A6E}.p21-anc .p21-docbox{background:#F2E6D0;color:#3E2412;border-left-color:#8C2D19}.p21-card{border-radius:16px;padding:12px;margin-bottom:10px}.p21-mod .p21-card{background:#FFF;border:1px solid #E1EBF0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p21-anc .p21-card{background:#FFFDF8;border:1px solid #E2D5BE}.p21-item{padding:11px;border-radius:12px;margin-bottom:8px;cursor:pointer;border:1.5px solid transparent;transition:all .15s}.p21-mod .p21-item{background:#F8FAFC}.p21-mod .p21-item.on{border-color:#0284C7;background:#F0F9FF}.p21-anc .p21-item{background:#F9F4E8}.p21-anc .p21-item.on{border-color:#8C2D19;background:#F5EBD6}.p21-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(140,160,175,.4);font-size:12px;outline:none;background:#FFF;color:#111}.p21-chip{display:inline-block;padding:6px 10px;border-radius:99px;font-size:11px;font-weight:700;margin:3px 4px 2px 0;cursor:pointer;border:1px solid rgba(130,150,165,.3);white-space:nowrap}.p21-chip.on{background:#0284C7;color:#FFF;border-color:#0284C7}.p21-anc .p21-chip.on{background:#8C2D19;color:#FFF;border-color:#8C2D19}`;

  window.APP21 = {
    setWho(w){st.who=w;st.dept=(w==="char")?"andro":"u_body";st.activeId=(w==="char")?CHAR_ITEMS.at(0).id:USER_ITEMS.at(0).id;P.vibrate(15);draw();},
    setDept(d){st.dept=d;const pool=st.who==="char"?CHAR_ITEMS:USER_ITEMS;const first=pool.find(x=>x.dept===d);if(first)st.activeId=first.id;draw();},
    pickItem(id){st.activeId=id;const pool=st.who==="char"?CHAR_ITEMS:USER_ITEMS;const it=pool.find(x=>x.id===id);P.vibrate(14);P.playTone(660,"sine",0.05,0.04);if(it)P.log(`点开了${st.who==="char"?cName:uName}体检档案上的【${it.name}（结果：${it.val}）】查看私密解读与他的耳热反应`,true);draw();},
    liveRecheck(id){const pool=st.who==="char"?CHAR_ITEMS:USER_ITEMS;const it=pool.find(x=>x.id===id);if(!it)return;st.rechecked[id]=true;P.vibrate(32);P.playTrack("heartbeat");P.burst("🔥","rise",12);P.toast(`🔥 已触发【${it.name}】现场亲手复查互动！`);P.log(`拿着报告指着【${it.name}（${it.val}）】这一项不信邪，当场要求亲手对${cName}进行现场复查验证`);draw();},
    draftNew(k,v){st[k]=v;},
    addCheckItem(){
      const name=st.newItemName.trim();if(!name){P.toast("请先输入想临时加查的项目名称");return;}
      const val=st.newItemVal.trim()||(isAnc?"甲等绝品 ↑↑":"SSS+ 极优 ↑↑");
      const nid="cx"+Date.now();
      const targetPool=(st.who==="char")?CHAR_ITEMS:USER_ITEMS;
      const docReply=(st.who==="char")?`${isAnc?"太医院加急朱批":"临床加急核验解读"}：受检者该项【${name}】实测数值惊人（${val}），处于历史最高峰值。\n💬 ${cName} 的耳热反应：盯着你亲手加塞的单子无奈低笑：“连这项都要专门查我？行，今晚回房让你彻彻底底复查个够。”`:`${isAnc?"太医院加急朱批":"临床加急核验解读"}：${uName} 该项【${name}】结果为（${val}），需伴侣日夜贴身宠爱呵护。\n💬 ${cName} 的反应：立刻把单子收进贴身衣袋：“记下了，回家的路上就开始执行。”`;
      targetPool.unshift(mk(nid,st.dept,`【临时加查】${name}`,val,"特批加急项","✨ 刚刚出炉",docReply));
      st.activeId=nid;st.newItemName="";st.newItemVal="";
      P.vibrate(28);P.playTrack("synth");P.burst("🩺","rise",12);P.toast(`✅ 已临时加做【${name}】并插入当前科室！`);
      P.log(`给${st.who==="char"?cName:uName}临时加做了专项检查：【${name}】（结果：${val}）`);draw();
    },
    toggleOrder(o){const i=st.selOrders.indexOf(o);if(i>=0)st.selOrders.splice(i,1);else st.selOrders.push(o);P.vibrate(10);draw();},
    stampOrders(){if(!st.selOrders.length){P.toast("请先勾选至少一条监督医嘱");return;}st.stamped=true;P.vibrate(35);P.playTrack("clink");P.burst("🫆","rise",14);P.toast(`🫆 已加盖印鉴！${cName} 已按手印画押无条件遵守！`);P.log(`在报告末尾勾选并加盖了【伴侣监督处方签】：${st.selOrders.join("；")}，逼${cName}当场画押乖乖遵守`);draw();}
  };

  function draw(){
    P.stage().style.background=isAnc?"#F7F1E3":"#F3F7FA";
    const depts=st.who==="char"?CHAR_DEPTS:USER_DEPTS;
    const pool=st.who==="char"?CHAR_ITEMS:USER_ITEMS;
    const shown=pool.filter(x=>x.dept===st.dept);
    const cur=pool.find(x=>x.id===st.activeId)||shown.at(0);
    P.stage().innerHTML=`<style>${css}</style><div class="p21-wrap ${isAnc?'p21-anc':'p21-mod'}"><div class="p21-hero"><div class="p21-row"><span style="font-size:12.5px;font-weight:900">${isAnc?"📜 太医院 · 内廷秘档御脉案 (47项全维脉象)":"🏥 ST.MARY VIP · 私立医院深度体检与男科中枢 (47项)"}</span><span style="font-size:10.5px;opacity:.85;white-space:nowrap">🔒 绝密档案</span></div><div class="p21-sw"><div class="p21-sbtn ${st.who==='char'?'on':''}" onclick="APP21.setWho('char')">🖤 ${cName}的5大科室(${CHAR_ITEMS.length}项)</div><div class="p21-sbtn ${st.who==='user'?'on':''}" onclick="APP21.setWho('user')">🦢 ${uName}的娇养档案(${USER_ITEMS.length}项)</div></div></div><div class="p21-depts">${depts.map(d=>`<div class="p21-dpill ${st.dept===d.id?'on':''}" onclick="APP21.setDept('${d.id}')">${d.name}</div>`).join("")}</div>${cur?`<div class="p21-docbox"><div class="p21-row" style="margin-bottom:5px"><b style="font-size:13px">🩺 ${isAnc?"院判御医密折朱批":"主治医师私密解读"} · 【${cur.name}】</b><span style="font-size:12px;font-weight:900;color:#E11D48;white-space:nowrap">${cur.val}</span></div><div style="font-size:11.5px;line-height:1.55;white-space:pre-line;margin-bottom:8px">${cur.doc}</div><button onclick="APP21.liveRecheck('${cur.id}')" style="width:100%;padding:8px;border-radius:8px;border:none;background:${isAnc?'#8C2D19':'#0284C7'};color:#FFF;font-size:11.5px;font-weight:800;cursor:pointer">${st.rechecked[cur.id]?"✅ 已当场亲手复查验证这项指标！":"🔍 不信纸面数据 · 当场亲手对他复查验证这项指标"}</button></div>`:""}<div class="p21-card"><div style="font-size:12px;font-weight:800;margin-bottom:6px">➕ 临时加做专项检查（自由输入任何想查的私密/身体指标，秒出结果插入当前科室）：</div><div style="display:flex;gap:6px"><input class="p21-inp" style="flex:1.4" placeholder="如：充血尺寸复核 / 锁骨红痕消退期 / 抱我耐力..." value="${st.newItemName}" oninput="APP21.draftNew('newItemName',this.value)"><input class="p21-inp" style="flex:1" placeholder="结果(选填)" value="${st.newItemVal}" oninput="APP21.draftNew('newItemVal',this.value)"><button onclick="APP21.addCheckItem()" style="padding:8px 11px;border-radius:9px;border:none;background:${isAnc?'#8C2D19':'#0284C7'};color:#FFF;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap">＋加查</button></div></div><div class="p21-card"><b style="font-size:13px;display:block;margin-bottom:8px">📋 本科指标明细（共 ${shown.length} 项 · 点击任意行查看上方私密解读）</b>${shown.map(it=>{const on=(st.activeId===it.id);return `<div class="p21-item ${on?'on':''}" onclick="APP21.pickItem('${it.id}')"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:5px"><b style="font-size:13px;line-height:1.35">${it.name}</b><span style="font-size:13px;font-weight:900;color:#E11D48;white-space:nowrap;flex-shrink:0">${it.val}</span></div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px;opacity:.78"><span>参考标准：${it.ref}</span><span style="padding:2px 8px;border-radius:6px;background:rgba(225,29,72,.1);color:#E11D48;font-weight:800;white-space:nowrap;flex-shrink:0">${it.tag}</span></div></div>`;}).join("")}</div><div class="p21-card"><b style="font-size:13px;display:block;margin-bottom:6px">🖋️ 伴侣监督处方签（多选勾选后盖章，强制他画押遵守）：</b><div style="margin-bottom:10px">${ORDERS.map(o=>{const on=st.selOrders.includes(o);return `<span class="p21-chip ${on?'on':''}" onclick="APP21.toggleOrder('${o}')">${on?"✓ ":""}${o}</span>`;}).join("")}</div><button onclick="APP21.stampOrders()" style="width:100%;padding:10px;border-radius:99px;border:none;font-weight:900;font-size:12px;cursor:pointer;background:${isAnc?'#8C2D19':'#0B2538'};color:#FFF">${st.stamped?`✅ 已加盖印鉴（${cName}已按手印画押领命）`:`🫆 签发伴侣监督处方（已选 ${st.selOrders.length} 项）逼他签字`}</button></div></div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
