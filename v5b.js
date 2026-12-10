window.PRISM_V5 = window.PRISM_V5 || {};

window.PRISM_V5[26] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const TRACKS = D.studioTracks || [
    {id:"t1",name:"Track 01 · Lead Vocal (他的主唱/深夜独白轨)",db:"-1.2 dB",color:"#38BDF8",secret:`🎧 独奏监听：去掉伴奏后，能清晰听见他在每句尾音后极轻的贴麦喘息，最后三秒用气音低喃了一声“……写给 ${uName} 的”。`},
    {id:"t2",name:"Track 02 · Secret Sample (隐藏采样轨·已上锁)",db:"+3.5 dB",color:"#F43F5E",secret:`🎧 抓包铁证！这轨被他藏在混音最底层的律动，竟然是某晚趁你熟睡贴着你胸口录下的 138 BPM 真实心跳声与一声软糯鼻音！`},
    {id:"t3",name:"Track 03 · Acoustic Piano (深夜微醺不插电钢琴)",db:"-2.8 dB",color:"#F59E0B",secret:`🎧 独奏监听：凌晨两点弹下的即兴曲，中间有冰块碰杯声，以及他低哑哼着你名字旋律的未公开 Demo。`},
    {id:"t4",name:"Track 04 · Rain & Vinyl (窗外夜雨与黑胶底噪)",db:"-6.0 dB",color:"#10B981",secret:`🎧 独奏监听：那是你们第一次一起避雨那晚，他用手机偷偷录下的真实雨声环境采样。`},
    {id:"t5",name:"Track 05 · Bassline (低频808脉搏共振轨)",db:"0.0 dB",color:"#A855F7",secret:`🎧 独奏监听：超低频震动顺着监听耳机直击耳膜，完全按照他每次抱紧你时的心跳频率编排。`},
    {id:"t6",name:"Track 06 · Voice Memo #09 (未消音的通话偷录轨)",db:"+1.8 dB",color:"#EC4899",secret:`🎧 抓包铁证！里面竟然截取了你上次在电话里软乎乎说“我想你啦”的原声，被他做了混响藏在副歌高潮正中央！`},
    {id:"t7",name:"Track 07 · Strings (大提琴深情铺底轨)",db:"-3.2 dB",color:"#6366F1",secret:`🎧 独奏监听：绵长低沉的大提琴拉弦，像极了他指尖抚过你后背时的克制与温柔。`},
    {id:"t8",name:"Track 08 · Outro Whisper (尾奏极小声耳语轨)",db:"+6.0 dB",color:"#14B8A6",secret:`🎧 +24dB放大破译：原本听不清的尾奏气音，放大后赫然是他贴着麦克风说的：“这首歌的版权和写歌的人，全归你。”`}
  ];
  const KEYS = [
    {note:"C4",name:"Do",freq:261.63,lyric:"你指尖按下第一个音，他从背后环住你的腰把下巴搁在你肩窝。"},
    {note:"D4",name:"Re",freq:293.66,lyric:"他温热宽大的手掌覆上你的手背，带着你的指尖轻轻滑向下一个琴键。"},
    {note:"E4",name:"Mi",freq:329.63,lyric:"琴声清越，他温热的呼吸喷洒在你耳廓：“手别抖，专心点……或者专心看我也行。”"},
    {note:"F4",name:"Fa",freq:349.23,lyric:"你故意弹错一个音歪头看他，他低笑一声低头在你唇角亲了一下当惩罚。"},
    {note:"G4",name:"Sol",freq:392.00,lyric:"十指在黑白琴键上交叠穿插，分不清是在弹琴还是在借机十指紧扣。"},
    {note:"A4",name:"La",freq:440.00,lyric:"他的胸膛紧贴着你的后背，心跳透过衣料与低音琴弦一同共振。"},
    {note:"B4",name:"Si",freq:493.88,lyric:"旋律渐入尾声，他另一只手悄悄抚上你的腰侧轻轻收紧。"},
    {note:"C5",name:"高音Do",freq:523.25,lyric:"最后一个高音落下，他直接关掉琴键电源，把你在转椅上转过来抵着扶手深吻！"}
  ];
  const DRAFTS = D.manuscripts || [
    {id:"d1",surface:"第一段手稿：今夜的风很冷，『██████████』，所以我写了这首曲子。",hidden:"其实满脑子都是她刚才对我笑的样子，快疯了"},
    {id:"d2",surface:"第二段批注：关于未来的规划，『████████████』，其余皆可舍弃。",hidden:`只要 ${uName} 留在我的领地里，名利和退路全给她当玩具`},
    {id:"d3",surface:"页脚涂改痕迹：如果她发现我『██████████』，会不会觉得我太卑鄙？",hidden:"早就让人把她身边那些狂蜂浪蝶全清理干净了"},
    {id:"d4",surface:"副歌原版词：月光落在琴键上，『████████████』。",hidden:"而我想吻遍她锁骨到腰窝的每一寸皮肤"},
    {id:"d5",surface:"扉页签名栏：谨以此作献给『██████』。",hidden:`我唯一的软肋与终身共犯 —— ${uName}`},
    {id:"d6",surface:"夹页备忘条：下周行程必须空出三天，『██████████』。",hidden:"带她去私人海岛过二人世界，手机全部关机"},
    {id:"d7",surface:"凌晨三点随笔：她今天夸别人好看，『████████████』。",hidden:"嫉妒得骨头缝都在发酸，今晚非逼她哭着改口不可"},
    {id:"d8",surface:"底页钢印小字：若有一日她想离开，『██████████』。",hidden:"打断腿也要把人锁在身边宠一辈子（划掉了三次）"}
  ];
  const COLORS = [
    {id:"c1",name:"群青蓝 (Ultramarine)",hex:"#2563EB",spot:"他冷白修长的手背青筋上",react:"冰凉的群青色颜料沾上他手背微凸的青筋，他垂眸看了两秒，反手握住你的手把颜料蹭进两人交叠的掌心里。"},
    {id:"c2",name:"朱砂红 (Vermilion)",hex:"#E11D48",spot:"他滚动的性感喉结正中央",react:"你用画笔尖沾着鲜红颜料点在他喉结上盖章，他喉结猛地上下滚动了一下，一把攥住你的手腕哑声道：“盖了红章，今晚可退不了货了。”"},
    {id:"c3",name:"香槟金箔 (24K Gold)",hex:"#D97706",spot:"他深邃的锁骨窝凹陷处",react:"细碎流光金箔落在他冷白锁骨间，灯光下一闪一闪。他扯松领口任你作乱：“把我当你的画布了？行，全身都归你画。”"},
    {id:"c4",name:"玫瑰胭脂 (Rose Madder)",hex:"#EC4899",spot:"他线条锋利的下颌线与唇角",react:"粉红胭脂色染在他薄唇边，像极了刚偷亲过后的罪证。他顺势低头吻上你的唇，把颜色分了一半给你。"},
    {id:"c5",name:"孔雀石绿 (Malachite)",hex:"#059669",spot:"他戴着婚戒/素戒的无名指根",react:"翠色矿物质颜料绕着他无名指画了一圈戒痕，他挑眉轻笑：“画的戒指洗洗就掉了，什么时候跟我去戴真钻戒？”"},
    {id:"c6",name:"暗夜紫罗兰 (Violet)",hex:"#7C3AED",spot:"他衬衫挽起的小臂内侧",react:"笔尖划过他敏感的小臂内侧皮肤，他肌肉瞬间绷紧，一把将你连人带画笔捞进怀里。"}
  ];
  const PC_FILES = D.pcFiles || [
    {id:"f1",icon:"📁",type:"加密文件夹",name:`【绝密】关于 ${uName} 的 365 天宠溺与投喂计划表.xlsx`,detail:"里面按月份详细列满了你要吃的时令美食、纪念日礼物清单、生理期注意事项，甚至连你随口提过的每一个小愿望都有执行进度条！"},
    {id:"f2",icon:"🌐",type:"凌晨03:12 搜索记录",name:"🔍 浏览器历史：『女朋友生气不理人怎么哄最快』『女孩手脚冰凉吃什么补』",detail:"平时在外面杀伐果断的大人物，半夜三点居然顶着黑眼圈在搜索引擎里一条条认真做笔记！"},
    {id:"f3",icon:"🌐",type:"凌晨03:45 搜索记录",name:"🔍 浏览器历史：『苏富比粉钻拍卖底价』『私人海岛婚礼场地包场流程』",detail:"收藏夹里建了一个叫【Future】的隐藏书签栏，里面存了八套顶级婚纱设计图与钻戒戒托定制方案。"},
    {id:"f4",icon:"🎵",type:"未公开音频包",name:`🎵 Demo_For_${uName}_Final_v99(打死不外流版).wav`,detail:"改了整整99个版本的专属情歌/告白录音，备注写着『只唱给她一个人听』。"},
    {id:"f5",icon:"🖼️",type:"桌面隐藏图包",name:"📸 偷拍老婆日常表情包合集 (共 520 张高清原图)",detail:"从你刚睡醒炸毛、吃东西鼓腮帮子到瞪他的小表情，全被他按日期分类存成了电脑屏保！"},
    {id:"f6",icon:"📄",type:"法务部加密函",name:"⚖️ 《资产与版权受益人唯一指定补充协议(已签字)》.pdf",detail:"他名下所有作品版权费与核心集团分红，第一顺位接收账户早已绑定了你的名字。"},
    {id:"f7",icon:"🛒",type:"购物后台记录",name:"🛍️ 高定工坊私密订单：『按她尺码定制的12套四季睡裙与真丝眼罩』",detail:"收货地址填的是你们的主卧衣帽间，备注要求工坊采用最软的19姆米桑蚕丝。"},
    {id:"f8",icon:"🗑️",type:"电脑回收站",name:"🗑️ 被他删掉的酸溜溜小作文草稿 (3篇)",detail:"打开一看全是他吃醋那天晚上写了八百字控诉你跟别人说话，最后觉得太掉价又默默删进回收站的铁证！"}
  ];
  const WAVES = [{id:"triangle",label:"🎹 温暖三角琴"},{id:"sine",label:"🫧 空灵八音盒"},{id:"sawtooth",label:"⚡ 复古合成器"},{id:"square",label:"🕹️ 8-Bit电音"}];

  const st = {
    dark:true, studioMode:D.defaultStudioMode||"music", tab:"daw", soloId:"t2",
    waveType:"triangle", teachMode:true, playedNotes:[],
    lastKeyLyric:"🎹 点击上方 8 枚琴键真实弹奏旋律（已开启坐他怀里手把手教学模式）",
    decoded:{}, selColor:"c2", paintLog:"", openPcId:"f1"
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p26-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p26-dark{background:#0E1017;color:#EBF1F8}.p26-light{background:#F5F6FA;color:#171B26}.p26-hero{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(135deg,#141824 0%,#1F263B 55%,#2B1B2E 100%);color:#F2F6FC;border:1px solid #384466;box-shadow:0 8px 22px rgba(0,0,0,.22)}.p26-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p26-msw{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:9px}.p26-mbtn{padding:8px 6px;border-radius:10px;text-align:center;font-size:11.5px;font-weight:800;cursor:pointer;background:rgba(255,255,255,.08);color:#CBD5E1;border:1px solid rgba(255,255,255,.14);white-space:nowrap}.p26-mbtn.on{background:linear-gradient(135deg,#38BDF8,#6366F1);color:#FFF;border-color:#7DD3FC}.p26-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px}.p26-tab{padding:8px 2px;border-radius:10px;text-align:center;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap}.p26-dark .p26-tab{background:#181D2B;color:#94A3B8;border:1px solid #283147}.p26-dark .p26-tab.on{background:#38BDF8;color:#08121E;border-color:#38BDF8}.p26-light .p26-tab{background:#E5EAF2;color:#475569}.p26-light .p26-tab.on{background:#1E293B;color:#38BDF8}.p26-card{border-radius:16px;padding:13px;margin-bottom:10px}.p26-dark .p26-card{background:#161A26;border:1px solid #262E42}.p26-light .p26-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p26-track{padding:9px 11px;border-radius:11px;margin-bottom:7px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;border:1.5px solid transparent}.p26-dark .p26-track{background:#1D2333}.p26-light .p26-track{background:#F8FAFC}.p26-track.on{border-color:#F43F5E;background:rgba(244,63,94,.1)}.p26-piano{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;height:142px;padding:10px;border-radius:14px;background:#090B10;border:2px solid #2D3748;margin:10px 0}.p26-key{border-radius:0 0 9px 9px;background:linear-gradient(180deg,#FFFFFF 0%,#F1F5F9 85%,#CBD5E1 100%);color:#0F172A;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:10px;cursor:pointer;user-select:none;box-shadow:0 5px 0 #64748B;transition:transform .08s,box-shadow .08s}.p26-key:active{transform:translateY(4px);box-shadow:0 1px 0 #64748B;background:#BAE6FD}.p26-mask{padding:2px 7px;border-radius:5px;background:#1E293B;color:#1E293B;cursor:pointer;user-select:none;transition:all .25s}.p26-mask.open{background:rgba(244,63,94,.18);color:#FB7185;font-weight:900}.p26-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP26 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setStudioMode(m){st.studioMode=m;P.vibrate(15);P.toast(m==="music"?`🎛️ 已切换为：${cName} 的音乐制作室 & 调音台模式`:`✒️ 已切换为：${cName} 的私人书房 & 绝密电脑搜证模式`);draw();},
    setTab(t){st.tab=t;draw();},
    soloTrack(id){st.soloId=id;const tr=TRACKS.find(x=>x.id===id);P.vibrate(22);P.playTrack(id==="t2"?"heartbeat":"vinyl");if(tr){P.toast(`🎧 已独奏监听：${tr.name.split("·").at(0)}`);P.log(`在调音台按下 SOLO 键独奏监听了${cName}工程里的【${tr.name}】——${tr.secret}`);}draw();},
    setWave(w){st.waveType=w;P.toast("🎹 合成器音色已切换："+w);draw();},
    toggleTeach(){st.teachMode=!st.teachMode;P.vibrate(15);draw();},
    hitKey(idx){
      const k=KEYS[idx];if(!k)return;
      P.vibrate(12);P.playTone(k.freq,st.waveType,0.32,0.09);
      st.playedNotes.push(k.name);if(st.playedNotes.length>8)st.playedNotes.shift();
      st.lastKeyLyric=st.teachMode?`🎵 弹响【${k.note} · ${k.name}】：${k.lyric}`:`🎵 你独自弹响了清脆的【${k.note} · ${k.name}】，他在一旁支着下巴目不转睛看着你。`;
      if(st.playedNotes.length===4||st.playedNotes.length===8)P.log(st.teachMode?`坐在${cName}怀里，让他从背后握着我的手在合成器键盘上弹奏了旋律【${st.playedNotes.join("-")}】`:`在他的工作室合成器键盘上弹奏了一段旋律【${st.playedNotes.join("-")}】`,true);
      draw();
    },
    playChord(){
      [261.63,329.63,392.00,523.25].forEach((f,i)=>{setTimeout(()=>{P.playTone(f,st.waveType,0.4,0.07);},i*110);});
      P.vibrate(30);P.burst("🎵","rise",12);
      st.lastKeyLyric=`🎶 他握着你的手按下华丽的 C大调琶音和弦，顺势偏头吻在你耳垂上：“我家小朋友真有天赋，学费就收一个吻吧。”`;
      P.log(`与${cName}十指交叠在合成器键盘上四手联弹奏响和弦，被他趁机索吻收学费`);draw();
    },
    decodeDraft(id){st.decoded[id]=true;const d=DRAFTS.find(x=>x.id===id);P.vibrate(18);P.playTone(740,"sine",0.06,0.04);if(d){P.toast("🔓 黑线涂改层已透视破译！");P.log(`对着光破译了${cName}手稿上用力涂黑划掉的字迹：【${d.hidden}】`);}draw();},
    decodeAllDrafts(){DRAFTS.forEach(d=>{st.decoded[d.id]=true;});P.vibrate(35);P.burst("📝","rise",12);P.toast("🔓 已破译全部 8 处手稿黑线涂改真心话！");P.log(`一口气破译了${cName}桌上手稿里全部 8 处涂黑隐藏的占有欲独白`);draw();},
    pickColor(id){st.selColor=id;P.vibrate(10);draw();},
    paintOnHim(){const c=COLORS.find(x=>x.id===st.selColor)||COLORS.at(0);st.paintLog=c.react;P.vibrate(30);P.playTrack("heartbeat");P.burst("🎨","rise",12);P.toast(`🎨 已挑起【${c.name}】画在${c.spot}！`);P.log(`在画室调色盘挑起一抹【${c.name}】，亲手画在${cName}的【${c.spot}】盖章宣示主权——${c.react}`);draw();},
    openPc(id){st.openPcId=id;const f=PC_FILES.find(x=>x.id===id);P.vibrate(18);P.playTone(680,"sine",0.05,0.04);if(f){P.toast("💻 已解锁电脑加密文件！");P.log(`在${cName}的工作室电脑上点开了【${f.name}】——${f.detail}`);}draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#0E1017":"#F5F6FA";
    const isMusic=(st.studioMode==="music");
    let body="";
    if(st.tab==="daw"){
      const curTr=TRACKS.find(x=>x.id===st.soloId)||TRACKS.at(0);
      body=`<div class="p26-card" style="background:linear-gradient(135deg,#181E2E,#101420);color:#F8FAFC;border:1px solid #38BDF8"><div class="p26-row" style="margin-bottom:6px"><span style="font-size:11px;color:#38BDF8;font-weight:900">🎛️ ${isMusic?"CUBASE PRO · 8轨工程独奏监听室":"书房加密录音母带监听台"}</span><span style="font-size:11px;color:#F43F5E;font-weight:800">● SOLO 独奏破译中</span></div><div style="font-size:12px;line-height:1.55;padding:10px;border-radius:10px;background:rgba(244,63,94,.14);border-left:3px solid #F43F5E">${curTr.secret}</div></div>${TRACKS.map(t=>{const on=(st.soloId===t.id);return `<div class="p26-track ${on?'on':''}" onclick="APP26.soloTrack('${t.id}')"><div style="display:flex;align-items:center;gap:9px;min-width:0"><span style="width:10px;height:28px;border-radius:4px;background:${t.color};flex-shrink:0"></span><div style="min-width:0"><div style="font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t.name}</div><div style="font-size:10px;opacity:.65">电平增益：${t.db} · 点击单独监听此轨</div></div></div><span style="padding:4px 9px;border-radius:6px;font-size:10.5px;font-weight:900;background:${on?'#F43F5E':'rgba(148,163,184,.18)'};color:${on?'#FFF':'inherit'};white-space:nowrap">${on?"🔊 SOLO中":"SOLO"}</span></div>`;}).join("")}`;
    } else if(st.tab==="piano"){
      body=`<div class="p26-card"><div class="p26-row" style="margin-bottom:8px"><b style="font-size:13px">🎹 8 键真实发声合成器键盘 (Web Audio 原生音符)</b><span onclick="APP26.toggleTeach()" style="font-size:11px;padding:3px 8px;border-radius:99px;background:${st.teachMode?'#F43F5E':'rgba(150,150,150,.2)'};color:${st.teachMode?'#FFF':'inherit'};font-weight:800;cursor:pointer">${st.teachMode?`🫂 坐${cName}怀里手把手教我弹`:"🪑 我自己独奏"}</span></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:6px">${WAVES.map(w=>`<div onclick="APP26.setWave('${w.id}')" style="padding:5px 2px;border-radius:7px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;background:${st.waveType===w.id?'#38BDF8':'rgba(148,163,184,.15)'};color:${st.waveType===w.id?'#08121E':'inherit'}">${w.label}</div>`).join("")}</div><div class="p26-piano">${KEYS.map((k,idx)=>`<div class="p26-key" onclick="APP26.hitKey(${idx})"><span style="font-size:10px;opacity:.6;margin-bottom:2px">${k.note}</span><b style="font-size:12px">${k.name}</b></div>`).join("")}</div><div style="padding:10px;border-radius:11px;background:rgba(56,189,248,.1);font-size:11.5px;line-height:1.55;margin-bottom:8px">${st.lastKeyLyric}</div><button class="p26-btn" onclick="APP26.playChord()" style="width:100%;padding:10px;background:linear-gradient(135deg,#38BDF8,#6366F1);color:#FFF">🎶 让他握着我的手四手联弹华丽琶音和弦</button></div>`;
    } else if(st.tab==="draft"){
      body=`<div class="p26-card"><div class="p26-row" style="margin-bottom:8px"><b style="font-size:13px">📝 词曲手稿 / 书房随笔 ${DRAFTS.length} 处黑线涂改破译室</b><button class="p26-btn" onclick="APP26.decodeAllDrafts()" style="padding:5px 10px;background:#F43F5E;color:#FFF;font-size:10.5px">🔓 一键全破译</button></div><div style="font-size:11px;opacity:.75;margin-bottom:10px">点击下方手稿中被黑墨水重重涂掉的色块，透视他欲盖弥彰划掉的真心话：</div>${DRAFTS.map(d=>{const open=!!st.decoded[d.id];const parts=d.surface.split(/『|』/);return `<div onclick="APP26.decodeDraft('${d.id}')" style="padding:10px 11px;border-radius:11px;background:rgba(148,163,184,.08);margin-bottom:8px;font-size:12px;line-height:1.6;cursor:pointer">${parts.at(0)}『<span class="p26-mask ${open?'open':''}">${open?d.hidden:"点击刮开黑线涂改涂层"}</span>』${parts[2]||""}</div>`;}).join("")}</div>`;
    } else if(st.tab==="paint"){
      body=`<div class="p26-card"><b style="font-size:13px;display:block;margin-bottom:6px">🎨 矿物油画调色盘 · 挑起颜料画在他身上盖章：</b><div style="font-size:11px;opacity:.75;margin-bottom:10px">选择一格矿物色彩，用画笔尖挑起颜料点在他的喉结、锁骨或手背青筋上：</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">${COLORS.map(c=>`<div onclick="APP26.pickColor('${c.id}')" style="padding:9px;border-radius:11px;cursor:pointer;display:flex;align-items:center;gap:8px;border:2px solid ${st.selColor===c.id?c.hex:'transparent'};background:rgba(148,163,184,.08)"><span style="width:24px;height:24px;border-radius:50%;background:${c.hex};flex-shrink:0;box-shadow:0 2px 6px ${c.hex}"></span><div style="min-width:0"><div style="font-size:11.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.name}</div><div style="font-size:9.5px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">画在：${c.spot}</div></div></div>`).join("")}</div>${st.paintLog?`<div style="padding:10px;border-radius:11px;background:rgba(236,72,153,.14);border-left:3px solid #EC4899;font-size:11.5px;line-height:1.55;margin-bottom:10px">🖌️ <b>盖章反馈：</b>${st.paintLog}</div>`:""}<button class="p26-btn" onclick="APP26.paintOnHim()" style="width:100%;padding:11px;background:linear-gradient(135deg,#EC4899,#8B5CF6);color:#FFF;font-size:12.5px">🖌️ 挑起这抹颜色画在他身上宣示主权！</button></div>`;
    } else {
      const curPc=PC_FILES.find(x=>x.id===st.openPcId)||PC_FILES.at(0);
      body=`<div class="p26-card" style="background:#0F172A;color:#E2E8F0;border:1px solid #38BDF8"><div class="p26-row" style="margin-bottom:5px"><span style="font-size:11px;color:#38BDF8;font-weight:900">💻 MAC STUDIO / 书房加密终端 · 文件检视窗</span><span style="font-size:10px;color:#4ADE80">✓ 管理员权限已接管</span></div><div style="font-size:12.5px;font-weight:900;color:#FDE047;margin-bottom:4px">${curPc.name}</div><div style="font-size:11.5px;line-height:1.55;opacity:.92">${curPc.detail}</div></div>${PC_FILES.map(f=>{const on=(st.openPcId===f.id);return `<div class="p26-track ${on?'on':''}" onclick="APP26.openPc('${f.id}')"><div style="display:flex;align-items:center;gap:9px;min-width:0"><span style="font-size:22px">${f.icon}</span><div style="min-width:0"><div style="font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.name}</div><div style="font-size:10px;opacity:.65">${f.type} · 点击打开抓包</div></div></div><span style="font-size:11px;font-weight:800;color:#38BDF8;white-space:nowrap">${on?"已打开":"查看"}</span></div>`;}).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p26-wrap ${st.dark?'p26-dark':'p26-light'}"><div class="p26-hero"><div class="p26-row"><span style="font-size:12px;font-weight:900;color:#38BDF8">🎛️ STUDIO & STUDY · 工作室调音台与私人书房中枢</span><button onclick="APP26.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #38BDF8;background:transparent;color:#38BDF8;font-size:10.5px;cursor:pointer">${st.dark?"☀️浅昼":"🌙暗夜"}</button></div><div class="p26-msw"><div class="p26-mbtn ${isMusic?'on':''}" onclick="APP26.setStudioMode('music')">🎹 制作人调音台 & 画室模式</div><div class="p26-mbtn ${!isMusic?'on':''}" onclick="APP26.setStudioMode('study')">✒️ 总裁/通用私人书房搜证模式</div></div></div><div class="p26-tabs"><div class="p26-tab ${st.tab==='daw'?'on':''}" onclick="APP26.setTab('daw')">🎛️ 监听轨(${TRACKS.length})</div><div class="p26-tab ${st.tab==='piano'?'on':''}" onclick="APP26.setTab('piano')">🎹 真弹琴键</div><div class="p26-tab ${st.tab==='draft'?'on':''}" onclick="APP26.setTab('draft')">📝 涂改破译</div><div class="p26-tab ${st.tab==='paint'?'on':''}" onclick="APP26.setTab('paint')">🎨 锁骨盖章</div><div class="p26-tab ${st.tab==='pc'?'on':''}" onclick="APP26.setTab('pc')">💻 电脑搜证</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V5[27] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  function mk(id, zone, icon, name, tag, desc, detail) { return {id, zone, icon, name, tag, desc, detail}; }

  const CAR_ITEMS = D.carItems || [
    mk("g1","glove","🩰","36码小羊皮软底芭蕾平底鞋","副驾手套箱下层","鞋垫软得像踩在云朵上，一尘不染","🔍 微距检视：专门为你穿高跟鞋累脚准备的替换鞋。每次你一上车，他就会自然地弯腰握住你的脚踝替你换下高跟鞋。"),
    mk("g2","glove","💺","副驾门板『M1 · 小乖专属』座椅记忆键","副驾车门按键","贴着一枚小小的猫咪防刮贴纸","🔍 微距检视：靠背倾角118°、腿托升起、腰托充气加软、座椅加热三档——这辆车的副驾永远锁定在最贴合你身形的弧度，从不让第二个人坐。"),
    mk("g3","glove","🥛","车载恒温杯架里的 52°C 热牛乳","中控恒温槽","插着防呛软硅胶吸管，温度刚好入口","🔍 微距检视：他上车接你前15分钟就提前温在杯架里的热牛奶，怕你路上渴又怕你喝凉的。"),
    mk("g4","glove","🔌","格格不入的粉色猫爪数据线","中央扶手箱","整车冷硬黑金内饰里唯一的一抹粉嫩","🔍 微距检视：不仅充得飞快，线头上还被他细心地缠了防折断保护弹簧，专供你在副驾边充边玩手机。"),
    mk("g5","glove","🧣","折叠整齐的洛罗皮亚纳双面羊绒毯","副驾储物槽","浸润着熟悉的乌木雪松与阳光味道","🔍 微距检视：只要你在副驾打个哈欠，他等红灯时就会单手扯开这张毯子严严实实盖到你下巴下。"),
    mk("g6","glove","🍬","铁盒装水蜜桃软糖 & 晕车舒缓贴","扶手箱首层","撕开了封口方便你单手拿取","🔍 微距检视：他知道你闻不惯车里的皮革味，特意备了果味糖和清凉贴。"),
    mk("g7","glove","💄","你上次落下的同色号备用口红","扶手箱丝绒格","旁边还配了一包卸妆湿巾与润唇膏","🔍 微距检视：其实根本不是你落下的，是他特意按你常涂的色号多买了一支放在车里备用（方便在车里亲花之后给你补妆）。"),
    mk("g8","glove","🕶️","他的偏光驾驶墨镜 & 你的小脸墨镜","车顶眼镜盒","一大一小两副墨镜叠放在一起","🔍 微距检视：出太阳的时候一人一副，情侣感拉满。"),
    mk("g9","glove","🩹","车载急救小暗盒(暖宝宝/止痛药/创可贴)","扶手箱暗格","甚至连独立包装的日用卫生巾都备了两片","🔍 微距检视：连你自己都想不到的细节，全被他妥帖装在随车暗格里。"),
    mk("g10","glove","🚫","副驾迎宾踏板『女主人专座·闲人免进』铭牌","定制激光踏板","拉开车门即亮起的暖金迎宾灯","🔍 微距检视：向全世界宣告这个副驾驶位的唯一合法持有人是谁。"),
    mk("b1","back","🍾","后排中央恒温香槟柜 · 路易王妃水晶桃红","后排老板座吧台","配两支固定在防震卡槽里的水晶郁金香杯","🔍 微距检视：恒温冰镇在 7°C，随时可以在江边停下车，升起隐私隔断在后座和你碰杯微醺。"),
    mk("b2","back","💐","后座塞得满满当当的99枝碎冰蓝玫瑰","后排真皮座椅","花瓣上还挂着新鲜水珠与手写烫金卡","🔍 微距检视：他刚从花店取回来藏在后座准备待会儿给你的惊喜，卡片写着『今天也没什么特别的日子，就是想送你花』。"),
    mk("b3","back","🛍️","六个还没拆封的顶奢配货橙盒与高定礼袋","后备箱左区","爱马仕、香奈儿与珠宝丝绒袋码成小山","🔍 微距检视：全是他路过商场看到觉得衬你就顺手刷卡包下来的新季孤品，留着给你拆盲盒解闷。"),
    mk("b4","back","⛺","后备箱星空露营套装(天幕/双人睡袋/手冲壶)","后备箱右区","随时可以说走就走去山顶看星星","🔍 微距检视：双人鹅绒睡袋是连体拉链款，能把两个人严丝合缝装进同一个袋子里取暖。"),
    mk("b5","back","🧸","后座安全带牢牢系着的半人高巨型玩偶熊","后排右侧座","脖子上系着你的丝巾","🔍 微距检视：你上次在商场多看了两眼，他转头就让人买下来系好安全带请进了迈巴赫后座。"),
    mk("b6","back","👔","后排衣架上挂着的他的备用黑西装与白衬衫","C柱镀铬衣钩","随时给你当外套披或替换","🔍 微距检视：纤尘不染，袖扣都扣好了。"),
    mk("b7","back","🍰","车载小冰箱里锁鲜的草莓千层蛋糕盒","后排冷鲜箱","怕化掉专门调在 4°C 保鲜","🔍 微距检视：排了很久队的甜品店招牌款，附带两把小银叉。"),
    mk("b8","back","🌂","车门内槽的纯黑双人超大长柄伞","后门伞槽","一键自动烘干，伞面巨大","🔍 微距检视：下雨天接你时，伞面永远往你头顶倾斜八成，他自己半边肩膀淋湿都不在乎。")
  ];

  const GPS_LOGS = D.gpsLogs || [
    {id:"r1",type:"📍 GPS 深夜异常停留轨迹 #01",time:"前天 凌晨 01:40 · 停留 55 分钟",loc:"你家/公寓楼下街角暗影处",detail:"🔍 轨迹还原：那天你们小小拌了句嘴，其实他半夜一点悄悄开车停在你楼下，仰头看着你卧室窗户的灯熄灭才调头离开，烟灰缸里多了三根烟蒂。"},
    {id:"r2",type:"📍 GPS 绕路买甜点轨迹 #02",time:"昨日 18:15 · 绕行 28 公里",loc:"城南老字号手作舒芙蕾工坊",detail:"🔍 轨迹还原：嘴上跟你说『顺路捎回来的』，其实晚高峰特意横跨了大半个城区去给你买刚出炉的第一锅。"},
    {id:"r3",type:"📍 GPS 秘密踩点轨迹 #03",time:"上周四 15:30 · 停留 2 小时",loc:"江景顶层旋转餐厅 & 高定珠宝工坊",detail:"🔍 轨迹还原：提前半个月亲自去核对纪念日晚宴的灯光角度与花海布置，连菜单上的忌口都改了三遍。"},
    {id:"r4",type:"🔒 行车记录仪加锁音频 #04 (指纹加密)",time:"上周六 23:52 · 车库熄火后",loc:"地下私人车库 B2 专属车位",detail:"🎧 原声回放：[引擎熄火声、安全带金属扣弹开声] 紧接着是衣料摩擦与长达五分钟的激烈深吻喘息声，他低哑克制的声音贴着麦克风响起：“别在副驾乱动……再蹭我今晚就不抱你上楼，直接在车后座要了你。”"},
    {id:"r5",type:"🔒 行车记录仪加锁音频 #05 (指纹加密)",time:"3天前 21:20 · 等红灯间隙",loc:"外滩隧道十字路口",detail:"🎧 原声回放：[转向灯滴答声] 你在副驾睡着了小脑袋一点一点，他伸手温柔托住你的脸颊往自己肩膀上靠，轻声跟电话那头的下属说：“会议推迟半小时，她在车上睡着了，我开慢点。”"},
    {id:"r6",type:"🔒 行车记录仪加锁音频 #06 (指纹加密)",time:"半月前 00:15 · 暴雨夜高速",loc:"机场高速 VIP 车道",detail:"🎧 原声回放：[窗外瓢泼大雨声] 他一边单手稳稳控着方向盘，右手一直紧紧握着你发凉的手放在他大腿上捂着：“别怕打雷，抓紧我的手，十分钟就到家了。”"},
    {id:"r7",type:"📍 GPS 护航跟随轨迹 #07",time:"上周末 22:30",loc:"你和朋友聚会的餐厅街对面",detail:"🔍 轨迹还原：怕打扰你和朋友玩没敢现身，车就安安静静停在街对面等了你两个小时，直到你发消息说结束了一秒开到门口。"},
    {id:"r8",type:"🔒 车载语音助手唤醒历史 #08",time:"前日 独驾途中",loc:"高架快速路",detail:`🎧 语音日志：他独自开车时连续三次唤醒车载导航：“导航去 ${uName} 身边……算了，先去买她爱喝的热果茶。”`}
  ];

  const COCKPIT_CTRLS = [
    {id:"ck1",icon:"🔒",name:"一键升起前后排全雾化隔音隐私隔断",res:`嗡——深色电致变色玻璃缓缓升起并彻底雾化，将整个座舱变成与世隔绝的移动密室。${cName} 慢条斯理按下中控童锁，转头看向你：“隔板升起来了，现在叫破喉咙外面也听不见。”`},
    {id:"ck2",icon:"🌠",name:"点亮迈巴赫车顶 1600 颗光纤流星星空顶",res:"车内阅读灯渐次熄灭，头顶亮起璀璨银河，一颗流星划过车顶夜空。他倾身过来在漫天星光下吻住你的眼睛：“许个愿，归我替你实现。”"},
    {id:"ck3",icon:"⛓️",name:"假装副驾安全带卡住解不开 · 喊他过来帮我",res:`你轻轻晃着卡扣软声说解不开，${cName} 从主驾解开安全带直接倾身覆过来。高大身躯将你完全笼罩在副驾真皮座椅里，温热手指擦过你的腰侧按下红色卡扣，却没有退开，反而单手撑在你耳侧低头吻下来！`},
    {id:"ck4",icon:"🌫️",name:"在起雾的车窗玻璃上哈气画小猫与爱心",res:`你对着冰凉的车窗哈出一团白雾，用指尖画了一只翘尾巴小猫。${cName} 伸出修长食指，在你的小猫旁边添了一个大大的爱心把两个人的名字圈在里面。`},
    {id:"ck5",icon:"🔥",name:"开启副驾三档热石按摩 & 腿托160°半躺",res:"副驾真皮座椅缓缓放平升起小腿托，温热的气囊轻轻揉按着你的后腰。你舒服得像只眯起眼的猫，他单手扶方向盘腾出一只手揉了揉你的发顶。"},
    {id:"ck6",icon:"🎵",name:"柏林之声 4D 环绕音响切歌：播放微醺爵士夜曲",res:"大柏林高音头缓缓旋转升起，慵懒缠绵的萨克斯与低音贝斯流淌在密闭车厢内，夜雨打在车顶的节奏让氛围暧昧到了极点。"},
    {id:"ck7",icon:"🌲",name:"释放迈巴赫车载主动香氛：沉水乌木与玫瑰",res:"手套箱内的水晶香氛瓶亮起微光，清冷木质香混合着丝丝甜玫瑰从出风口弥漫开来，浸透每一寸衣料。"},
    {id:"ck8",icon:"🖐️",name:"等红灯时把手伸过去覆在他控挡杆的手背上",res:"你把手轻轻搭在他放在中央扶手的手背上，他立刻翻转手掌将你的手指十指紧扣牢牢攥在掌心，连转弯时都单手打方向盘舍不得松开你。"}
  ];

  const CAR_MARKS = [
    {id:"cm1",icon:"💋",name:"在副驾遮阳板化妆镜上印一枚鲜红唇印",desc:"谁一翻开遮阳板就能看见这枚明晃晃的女主人红唇封印"},
    {id:"cm2",icon:"🎀",name:"把我的真丝蕾丝发带缠在他的换挡杆/方向盘旁",desc:"让他每次开车挂挡指尖都会碰到你的蕾丝发带"},
    {id:"cm3",icon:"🐾",name:"在中控屏幕边框贴一排『名草有主·老婆专座』贴纸",desc:"霸道又可爱的领地宣言，他不但不撕还天天擦得干干净净"},
    {id:"cm4",icon:"📸",name:"在车内后视镜挂上我们两个人的亲吻拍立得合照",desc:"随着车身晃动轻轻摇曳，他一抬眼看后视镜就能看见"},
    {id:"cm5",icon:"🧴",name:"往主驾驶头枕上喷满我的专属甜香香水",desc:"让他只要一靠上驾驶座头枕，整个人就被你的气息包围"},
    {id:"cm6",icon:"💎",name:"故意丢一只我的珍珠耳环在副驾座椅缝隙里",desc:"经典小说级宣示主权信物"}
  ];

  const st = {dark:true, tab:"glove", selId:"g1", playingGps:null, ctrlLog:"", markLogs:[], customMark:""};

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p27-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p27-dark{background:#0D0F14;color:#EFECE6}.p27-light{background:#F4F5F7;color:#181B20}.p27-hud{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(135deg,#141720 0%,#221E24 60%,#191512 100%);color:#F7E5C4;border:1px solid #57452E;box-shadow:0 8px 24px rgba(0,0,0,.28)}.p27-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p27-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px}.p27-tab{padding:8px 2px;border-radius:10px;text-align:center;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap}.p27-dark .p27-tab{background:#181B22;color:#9CA3AF;border:1px solid #2A2F3D}.p27-dark .p27-tab.on{background:linear-gradient(135deg,#E5C178,#B88A38);color:#141008;border-color:#F5D796}.p27-light .p27-tab{background:#E5E7EB;color:#4B5563}.p27-light .p27-tab.on{background:#1F242D;color:#E5C178}.p27-card{border-radius:15px;padding:12px;margin-bottom:9px}.p27-dark .p27-card{background:#161920;border:1px solid #282D3A}.p27-light .p27-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p27-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.p27-item{border-radius:14px;padding:10px;cursor:pointer;transition:all .15s}.p27-dark .p27-item{background:#1A1D26;border:1px solid #2B3040}.p27-light .p27-item{background:#FFF;border:1px solid #E5E7EB}.p27-item.on{border:1.5px solid #E5C178!important;box-shadow:0 4px 12px rgba(229,193,120,.2)}.p27-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(200,170,120,.35);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#111}.p27-dark .p27-inp{background:#12141A;color:#EEE;border-color:#3A3226}`;

  window.APP27 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;if(t==="glove")st.selId="g1";if(t==="back")st.selId="b1";P.vibrate(12);draw();},
    pickItem(id){st.selId=id;const cur=CAR_ITEMS.find(x=>x.id===id);P.vibrate(14);P.playTone(660,"sine",0.05,0.04);if(cur)P.log(`在迈巴赫座舱内翻出了【${cur.name}（${cur.tag}）】——${cur.detail}`,true);draw();},
    useCarItem(){const cur=CAR_ITEMS.find(x=>x.id===st.selId);if(!cur)return;P.vibrate(25);P.playTrack("heartbeat");P.burst("✨","rise",10);P.toast(`✨ 已在副驾拿起【${cur.name}】与他互动！`);P.log(`坐在迈巴赫副驾拿起翻出来的【${cur.name}】与驾驶座的${cName}互动：${cur.detail}`);},
    playGps(id){st.playingGps=id;const g=GPS_LOGS.find(x=>x.id===id);P.vibrate(25);P.playTrack(g&&g.type.includes("音频")?"breath":"synth");if(g){P.toast("📡 已调取车载加密记录！");P.log(`在迈巴赫中控屏调取并抓包了【${g.type} · ${g.loc}】——${g.detail}`);}draw();},
    triggerCtrl(id){const c=COCKPIT_CTRLS.find(x=>x.id===id);if(!c)return;st.ctrlLog=c.res;P.vibrate(32);P.playTrack("heartbeat");P.burst("🚘","rise",12);P.toast(`🎛️ 座舱机关已启动：${c.name}`);P.log(`在迈巴赫车内触发了座舱密闭互动：【${c.name}】——${c.res}`);draw();},
    draftMark(v){st.customMark=v;},
    leaveMark(name,desc){const txt=(name||st.customMark||"").trim();if(!txt){P.toast("请先输入或点选要在他车里留下的女主人印记");return;}st.markLogs.unshift(`💋 已在车内留下女主人专属印记：【${txt}】`);if(!name)st.customMark="";P.vibrate(28);P.playTrack("clink");P.burst("💋","rise",12);P.toast("💋 女主人专属领地印记已留下！");P.log(`在${cName}的迈巴赫座舱里留下了女主人专属信物：【${txt}】${desc?`（${desc}）`:""}`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#0D0F14":"#F4F5F7";
    const cur=CAR_ITEMS.find(x=>x.id===st.selId)||CAR_ITEMS.at(0);
    let body="";
    if(st.tab==="glove"||st.tab==="back"){
      const list=CAR_ITEMS.filter(x=>x.zone===st.tab);
      body=`<div class="p27-hud"><div class="p27-row" style="margin-bottom:6px"><span style="font-size:10.5px;color:#E5C178;font-weight:900">🔬 MAYBACH MACRO · 车载微距检视台</span><span style="font-size:10.5px;padding:2px 7px;border-radius:6px;background:rgba(229,193,120,.2);color:#F5D796;font-weight:800">${cur.tag}</span></div><div style="display:flex;gap:12px;align-items:center;margin-bottom:8px"><div style="width:56px;height:56px;border-radius:14px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:30px;flex-shrink:0">${cur.icon}</div><div><div style="font-size:14px;font-weight:900;margin-bottom:3px">${cur.name}</div><div style="font-size:11px;opacity:.8">${cur.desc}</div></div></div><div style="padding:9px 11px;border-radius:10px;background:rgba(0,0,0,.3);font-size:11.5px;line-height:1.55;color:#FFF5E0;margin-bottom:8px">${cur.detail}</div><button onclick="APP27.useCarItem()" style="width:100%;padding:9px;border-radius:10px;border:none;background:linear-gradient(135deg,#E5C178,#B88A38);color:#141008;font-weight:900;font-size:12px;cursor:pointer">🖐️ 拿起这件物品在车里与 ${cName} 互动</button></div><div class="p27-grid">${list.map(x=>{const on=(st.selId===x.id);return `<div class="p27-item ${on?'on':''}" onclick="APP27.pickItem('${x.id}')"><div class="p27-row" style="margin-bottom:5px"><span style="font-size:22px">${x.icon}</span><span style="font-size:9.5px;color:#C8963E;font-weight:800;white-space:nowrap">${x.tag}</span></div><div style="font-size:12px;font-weight:800;line-height:1.3;margin-bottom:3px">${x.name}</div><div style="font-size:10.5px;opacity:.7;line-height:1.35">${x.desc}</div></div>`;}).join("")}</div>`;
    } else if(st.tab==="gps"){
      body=`<div style="font-size:11px;font-weight:800;opacity:.78;margin-bottom:7px">📍 车载 GPS 深夜偷跑轨迹 & 行车记录仪指纹加锁录音（共 ${GPS_LOGS.length} 条）：</div>${GPS_LOGS.map(g=>`<div class="p27-card" style="border-left:3.5px solid ${g.type.includes('音频')?'#F43F5E':'#E5C178'};cursor:pointer" onclick="APP27.playGps('${g.id}')"><div class="p27-row" style="margin-bottom:4px"><b style="font-size:12px;color:#E5C178">${g.type}</b><span style="font-size:10px;opacity:.7;white-space:nowrap">${g.time}</span></div><div style="font-size:12px;font-weight:800;margin-bottom:5px">坐标：${g.loc}</div><div style="padding:8px 10px;border-radius:9px;background:rgba(229,193,120,.08);font-size:11.5px;line-height:1.55">${g.detail}</div></div>`).join("")}`;
    } else if(st.tab==="ctrl"){
      body=`${st.ctrlLog?`<div class="p27-hud" style="font-size:12px;line-height:1.6">💞 <b>座舱密闭空间实时升温：</b><br>${st.ctrlLog}</div>`:""}<div style="font-size:11.5px;font-weight:800;opacity:.78;margin-bottom:7px">🎛️ 点击启动迈巴赫座舱密闭环境与副驾撩拨机关（8项）：</div>${COCKPIT_CTRLS.map(c=>`<div class="p27-card" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px" onclick="APP27.triggerCtrl('${c.id}')"><div style="display:flex;align-items:center;gap:10px;min-width:0"><span style="font-size:24px">${c.icon}</span><b style="font-size:12px;line-height:1.35">${c.name}</b></div><span style="padding:6px 10px;border-radius:8px;background:#E5C178;color:#141008;font-size:11px;font-weight:900;white-space:nowrap">启动</span></div>`).join("")}`;
    } else {
      body=`<div class="p27-hud"><b style="font-size:13px;color:#F5D796;display:block;margin-bottom:6px">💋 在他的座驾里留下女主人专属唇印 / 宣示主权信物：</b><div style="display:flex;gap:6px"><input class="p27-inp" value="${st.customMark}" oninput="APP27.draftMark(this.value)" placeholder="自由输入想留在他副驾/遮阳板上的东西..."><button onclick="APP27.leaveMark()" style="padding:8px 12px;border-radius:9px;border:none;background:#E5C178;color:#111;font-weight:900;font-size:11.5px;cursor:pointer;white-space:nowrap">留下印记</button></div>${st.markLogs.length?`<div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(0,0,0,.35);font-size:11px;color:#FDE047;line-height:1.55">${st.markLogs.map(l=>`<div>${l}</div>`).join("")}</div>`:""}</div>${CAR_MARKS.map(m=>`<div class="p27-card" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px" onclick="APP27.leaveMark('${m.name}','${m.desc}')"><div style="display:flex;align-items:center;gap:10px;min-width:0"><span style="font-size:24px">${m.icon}</span><div style="min-width:0"><div style="font-size:12.5px;font-weight:800">${m.name}</div><div style="font-size:10.5px;opacity:.72">${m.desc}</div></div></div><span style="padding:6px 10px;border-radius:8px;background:#E5C178;color:#111;font-size:11px;font-weight:900;white-space:nowrap">盖章</span></div>`).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p27-wrap ${st.dark?'p27-dark':'p27-light'}"><div class="p27-hud" style="margin-bottom:10px"><div class="p27-row"><span style="font-size:12.5px;font-weight:900;color:#E5C178">🚘 MAYBACH COCKPIT · 迈巴赫座舱全息搜证与副驾交互台</span><button onclick="APP27.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #E5C178;background:transparent;color:#E5C178;font-size:10.5px;cursor:pointer">${st.dark?"☀️日间":"🌙夜航"}</button></div><div style="font-size:11px;opacity:.85;margin-top:4px">副驾手套箱(10) ｜ 老板座后排(8) ｜ GPS&录音(8) ｜ 密闭机关(8) ｜ 留唇印(6)</div></div><div class="p27-tabs"><div class="p27-tab ${st.tab==='glove'?'on':''}" onclick="APP27.setTab('glove')">📦 手套箱(10)</div><div class="p27-tab ${st.tab==='gps'?'on':''}" onclick="APP27.setTab('gps')">📍 轨迹录音(8)</div><div class="p27-tab ${st.tab==='back'?'on':''}" onclick="APP27.setTab('back')">🛋️ 后座礼箱(8)</div><div class="p27-tab ${st.tab==='ctrl'?'on':''}" onclick="APP27.setTab('ctrl')">🎛️ 密闭机关(8)</div><div class="p27-tab ${st.tab==='mark'?'on':''}" onclick="APP27.setTab('mark')">💋 留女主人印</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
