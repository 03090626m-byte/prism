window.PRISM_V4 = window.PRISM_V4 || {};

window.PRISM_V4 = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const uBase = (D.userCity || "本地始发站").split("·").at(0);
  const cBase = (D.charCity || "目的地").split("·").at(0);
  const rawPlot = [D.plotContext, D.tripDesc, D.userCity, D.charCity, (D.QuickCapsules||[]).join(" ")].join(" ");

  function detectMode() {
    if (D.travelMode && /^(air|hsr|train|ship|jet)$/.test(D.travelMode)) return D.travelMode;
    if (/(包机|湾流|私人飞机|专机|G700)/i.test(rawPlot)) return "jet";
    if (/(船|邮轮|游轮|轮渡|出海|游艇|码头|登船|甲板)/i.test(rawPlot)) return "ship";
    if (/(软卧|绿皮|火车|卧铺|专列|夕发朝至)/i.test(rawPlot)) return "train";
    if (/(高铁|动车|复兴号|车票|站台|检票口|虹桥|南站|东站)/i.test(rawPlot)) return "hsr";
    return "air";
  }
  function detectScene() {
    if (D.travelScene && /^(solo|date|surprise|him|friends|pickup)$/.test(D.travelScene)) return D.travelScene;
    if (/(一起|同游|双人|陪我|蜜月|我们去|双向)/i.test(rawPlot)) return "date";
    if (/(突袭|偷偷去见他|瞒着他飞|给他惊喜)/i.test(rawPlot)) return "surprise";
    if (/(他买票|他飞来|他赶来|抓包他)/i.test(rawPlot)) return "him";
    if (/(闺蜜|朋友|同学|室友)/i.test(rawPlot)) return "friends";
    if (/(接他|接机|接站|他出差回来)/i.test(rawPlot)) return "pickup";
    return "solo";
  }

  const MODES = [
    {id:"air",name:"✈️ 民航机票",code:"CA8809 头等舱",gate:"VIP 02廊桥",dur:"2h 30m",seatDef:"01A 靠窗私密套间",price:3680},
    {id:"hsr",name:"🚄 高铁/动车票",code:"G1024 复兴号",gate:"8A 检票口",dur:"3h 45m",seatDef:"03车 01F 商务座靠窗",price:1480},
    {id:"train",name:"🚂 软卧火车票",code:"Z99 星辰旅游专列",gate:"1号 贵宾站台",dur:"10h 20m(夕发朝至)",seatDef:"05车 01包厢 独立双人软卧",price:2180},
    {id:"ship",name:"🚢 豪华邮轮船票",code:"QUEEN-07 海洋赞礼",gate:"国际邮轮3号泊位",dur:"3天2晚 海上航程",seatDef:"12层甲板 08号星空露台套房",price:6800},
    {id:"jet",name:"🛩️ 私人包机函",code:"G700-VIP01",gate:"FBO 独立公务机楼",dur:"特批直飞航线",seatDef:"主卧真丝大床舱 & 空中吧台",price:0}
  ];
  const SCENES = [
    {id:"solo",name:"🧳 我出门玩/出差(晒票给他看)",pax:uName,note:`已根据剧情生成你的出行票面，可随时晒给 ${cName}`},
    {id:"date",name:`💑 和${cName}约好同行/度假`,pax:`${uName} & ${cName} (双人连号)`,note:`你与 ${cName} 的双人同行连号票已出票`},
    {id:"surprise",name:`🎁 我悄悄买票去见${cName}`,pax:uName,note:`瞒着 ${cName} 突袭奔赴他所在的城市`},
    {id:"him",name:`🕵️ ${cName}买票赶来找我`,pax:cName,note:`${cName} 已出票正全速赶往你身边`},
    {id:"friends",name:"👯‍♀️ 我和朋友结伴出游(报备)",pax:`${uName} (与好友同行)`,note:`发给留守的 ${cName} 报备行程`},
    {id:"pickup",name:`💼 ${cName}返程(我去接机/接站)`,pax:cName,note:`实时追踪 ${cName} 的到港/到站时刻`}
  ];

  const initM = detectMode(), initS = detectScene();
  const initMdObj = MODES.find(x=>x.id===initM) || MODES.at(0);
  const st = {
    dark:false, mode:initM, scene:initS, status:D.tripStatus||"ontime",
    from:D.fromCity||(initS==="him"||initS==="pickup"?cBase:uBase),
    to:D.toCity||(initS==="him"||initS==="pickup"?uBase:(cBase===uBase?"海滨度假港":cBase)),
    codeCustom:D.tripCode||"", seatCustom:D.seatNo||"",
    dateStr:D.tripTime||"今日 准时发车/起航",
    price:D.ticketPrice!==undefined?D.ticketPrice:initMdObj.price,
    tab:"ticket", doneActs:{},
    msgLogs:[`🎯 剧情智能桥接：已根据最新剧情自动生成【${initMdObj.name}】票面！`],
    msgDraft:"", newBagItem:"", showRouteEdit:false
  };

  const CABIN_ACTS = D.cabinActs || {
    air:[{id:"a1",name:"📸 拍一张机翼穿过云海日落的照片发给他",desc:"万米高空的橘色晚霞铺满舷窗"},{id:"a2",name:"🔒 升起头等舱包厢隐私隔板躺平小憩",desc:"换上舒适拖鞋，盖好空乘送来的双人羊绒毯"},{id:"a3",name:"🥂 点一杯云端冰镇香槟与现炖花胶暖胃汤",desc:"头等舱米其林热餐直送小桌板"},{id:"a4",name:"📡 连接机上卫星Wi-Fi向他实时共享航班高度",desc:"让地面上的他随时看到你的飞行轨迹"}],
    hsr:[{id:"h1",name:"📸 拍下复兴号车窗外飞驰的风景与车票合拍",desc:"阳光透过高铁车窗落在小桌板上"},{id:"h2",name:"💺 商务座蛋壳舱一键180°全平躺追剧",desc:"戴上降噪耳机喝着温热奶茶享受旅途"},{id:"h3",name:"🍱 扫码点一份沿途城市特色热腾腾现烧餐盒",desc:"乘务员双手送到座位旁"},{id:"h4",name:"📍 每途经一个站点就给他发定位打卡",desc:"报备旅途进度让他安心"}],
    train:[{id:"t1",name:"🚪 锁好独立软卧包厢门扣，拉开复古窗帘看风景",desc:"伴着铁轨有节奏的哐当声享受慢旅行"},{id:"t2",name:"🕯️ 点亮铺位床头暖黄复古阅读小台灯",desc:"窝在柔软下铺听歌看书"},{id:"t3",name:"🍜 去复古餐车点两份现炒小菜与热汤",desc:"人间烟火气十足的列车晚宴"},{id:"t4",name:"🌄 清晨醒来推开窗帘看旷野森林晨雾与日出",desc:"把第一缕晨光拍下来发给他"}],
    ship:[{id:"s1",name:"🌊 站在邮轮私人露台吹海风拍橘子海落日",desc:"海鸥掠过白浪，一望无际的蔚蓝大海"},{id:"s2",name:"🍾 换上晚礼服出席邮轮顶层甲板星光晚宴",desc:"海风微醺与交响乐伴奏"},{id:"s3",name:"🛁 在海景套房观景浴缸边泡玫瑰浴边看海",desc:"极致奢华的海上度假慢时光"},{id:"s4",name:"⚓ 靠岸免税港下船打卡海岛白色灯塔",desc:"寄一张盖着海岛邮戳的明信片给他"}],
    jet:[{id:"j1",name:"🛫 礼宾车直达停机坪舷梯，零排队直接登机",desc:"私人机长与空乘列队迎候，随时按你的心情起飞"},{id:"j2",name:"🛏️ 在湾流G700真丝主卧大床上打滚睡懒觉",desc:"万米高空整架飞机都是你的私人领地"},{id:"j3",name:"🍽️ 钦点随行米其林私厨现煎和牛配香槟",desc:"云端私人烛光晚宴"},{id:"j4",name:"🌌 调暗机舱主灯开启星空顶极光模式",desc:"躺在云端看漫天星河"}]
  };
  const SHOP_ITEMS = D.shopItems || [
    {id:"sp1",name:"🍵 目的地城市限定非遗手作糕点礼盒",desc:"出门玩不忘带一盒回去喂给某人尝鲜",price:188},
    {id:"sp2",name:"🧣 软糯纯山羊绒旅途护颈披肩大围巾",desc:"车厢/机舱/甲板吹风时裹在身上暖呼呼",price:1580},
    {id:"sp3",name:"🧴 免税店高定沙龙香氛便携礼盒(3支装)",desc:"度假换心情侍香，见他时留下一缕迷人尾调",price:1260},
    {id:"sp4",name:"📸 复古一次成像拍立得+2盒彩边相纸",desc:"一路走一路拍下旅途美照做成手账",price:890},
    {id:"sp5",name:"🕶️ 高定黑金偏光度假墨镜",desc:"海边/街拍凹造型防晒必备神器",price:2280},
    {id:"sp6",name:"🍫 比利时微醺白兰地酒心黑巧与鲜果切",desc:"旅途路上的多巴胺甜食补给",price:260},
    {id:"sp7",name:"💎 免税专柜四叶草白贝母18K玫瑰金手链",desc:"出门玩顺手犒劳自己的美丽战利品",price:28500},
    {id:"sp8",name:`🎁 给 ${cName} 挑的神秘旅行纪念伴手礼`,desc:"刻了字的温润袖扣与限定名酒，回去送给他",price:3200}
  ];
  const BAGS = D.luggageItems ? D.luggageItems.slice() : [
    {id:"b1",name:"🧳 高定铝镁合金旅行箱 (已办妥优先托运/随行)",desc:`装满了这次去【${st.to}】精心搭配的出游穿搭裙子与配饰`},
    {id:"b2",name:"👜 随身通勤小包 (证件夹/车票/口红/耳机)",desc:"所有出行票据与补妆小物井井有条"},
    {id:"b3",name:`🧥 ${cName} 塞进你箱子里的防风外套与应急药包`,desc:"怕目的地突然降温或你水土不服，提前帮你备齐的贴心物"},
    {id:"b4",name:"📷 满电微单相机与旅行集章手账本",desc:"随时记录这一路的风景与心情"}
  ];

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p22-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p22-light{background:#F3F6FA;color:#16202E}.p22-dark{background:#0D121C;color:#ECF3FC}.p22-hero{border-radius:18px;padding:13px 14px;margin-bottom:10px;background:linear-gradient(135deg,#132238,#1F3A5C);color:#F2F7FF;box-shadow:0 6px 18px rgba(10,25,45,.16)}.p22-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p22-modes{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0 4px}.p22-mbtn{padding:7px 4px;border-radius:10px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;background:rgba(255,255,255,.1);color:#D0DFEF;border:1px solid rgba(255,255,255,.15);white-space:nowrap}.p22-mbtn.on{background:#F5D082;color:#141E2B;border-color:#FFE5A8}.p22-scenes{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px}.p22-scbtn{padding:7px 8px;border-radius:10px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}.p22-light .p22-scbtn{background:#FFF;color:#475569;border:1px solid #DCE5F0}.p22-light .p22-scbtn.on{background:#1E3A5C;color:#F5D082;border-color:#1E3A5C}.p22-dark .p22-scbtn{background:#172032;color:#94A3B8;border:1px solid #283650}.p22-dark .p22-scbtn.on{background:#38BDF8;color:#081524;border-color:#38BDF8}.p22-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}.p22-tab{padding:8px 3px;border-radius:10px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p22-light .p22-tab{background:#E3ECF6;color:#475569}.p22-light .p22-tab.on{background:#0F172A;color:#FFF}.p22-dark .p22-tab{background:#182234;color:#94A3B8}.p22-dark .p22-tab.on{background:#F5D082;color:#111}.p22-card{border-radius:16px;padding:13px;margin-bottom:10px}.p22-light .p22-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p22-dark .p22-card{background:#151E30;border:1px solid #263552}.p22-tk-hsr{border-radius:16px;padding:15px;margin-bottom:10px;background:linear-gradient(180deg,#D8EEFE 0%,#EFF7FF 28%,#E6F3FE 100%);color:#102A43;border:1.5px solid #90C8F6;box-shadow:0 6px 16px rgba(30,100,180,.12)}.p22-tk-train{border-radius:16px;padding:15px;margin-bottom:10px;background:linear-gradient(135deg,#FCE4EC 0%,#FFF0F5 65%,#F8D7E3 100%);color:#3B121E;border:1.5px solid #E69DB4;box-shadow:0 6px 16px rgba(180,60,90,.12)}.p22-tk-air{border-radius:16px;padding:15px;margin-bottom:10px;background:linear-gradient(135deg,#131D33,#233559);color:#F7E7C4;border:1.5px solid #D4AF37;box-shadow:0 6px 18px rgba(0,0,0,.18)}.p22-tk-ship{border-radius:16px;padding:15px;margin-bottom:10px;background:linear-gradient(135deg,#093048,#125B7A);color:#E6FAFF;border:1.5px solid #5CE1E6;box-shadow:0 6px 18px rgba(10,80,110,.2)}.p22-tk-jet{border-radius:16px;padding:15px;margin-bottom:10px;background:linear-gradient(135deg,#161514,#2E261C);color:#F5D796;border:1.5px solid #C8963E;box-shadow:0 8px 22px rgba(0,0,0,.28)}.p22-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.4);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#111}.p22-dark .p22-inp{background:#0D1320;color:#EEE;border-color:#2D3D5B}.p22-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP22 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setMode(m){st.mode=m;st.codeCustom="";st.seatCustom="";const md=MODES.find(x=>x.id===m)||MODES.at(0);st.price=md.price;P.vibrate(15);P.toast(`🎫 已切换票种：${md.name}`);draw();},
    setScene(s){st.scene=s;const sc=SCENES.find(x=>x.id===s)||SCENES.at(0);P.vibrate(15);P.toast(`✨ 已切换场景：${sc.name}`);draw();},
    setStatus(s){st.status=s;P.vibrate(15);draw();},
    setTab(t){st.tab=t;draw();},
    toggleEdit(){st.showRouteEdit=!st.showRouteEdit;draw();},
    setField(k,v){st[k]=v;draw();},
    swapCity(){const tmp=st.from;st.from=st.to;st.to=tmp;P.vibrate(12);draw();},
    shareTicket(){
      const md=MODES.find(x=>x.id===st.mode)||MODES.at(0);
      const sc=SCENES.find(x=>x.id===st.scene)||SCENES.at(0);
      const code=st.codeCustom.trim()||md.code, seat=st.seatCustom.trim()||md.seatDef;
      const replyMap={
        solo:`${cName} 秒回：“看到你的【${md.name}】了，去 ${st.to} 玩得开心点，落地/到站第一时间给我发定位，副卡随便刷。”`,
        date:`${cName} 秒回：“双人连号票收好了，行李交给我拿，牵紧我准备检票出发。”`,
        surprise:`${cName} 惊喜秒回：“……你买票来 ${st.to} 找我了？！乖乖在车上坐好，我马上亲自去出口接你！”`,
        him:`${cName} 秒回：“票都被你看到了？嗯，想你想得一刻都等不了，正在全速奔向你。”`,
        friends:`${cName} 秒回：“跟朋友去 ${st.to} 玩也要记得想我，晚上回酒店必须跟我视频报平安。”`,
        pickup:`${cName} 秒回：“专门来站台/机场接我？等我出来第一个抱你。”`
      };
      st.msgLogs.unshift(`🖤 ${replyMap[st.scene]||replyMap.solo}`);
      st.msgLogs.unshift(`🎫 我晒出票面：【${md.name} ${code}｜${st.from} ➔ ${st.to}｜${seat}】`);
      P.vibrate(30);P.playTrack("clink");P.burst("🎫","rise",12);P.toast(`📲 已把【${md.name}】晒给 ${cName}！`);
      P.log(`向${cName}展示并发送了【${sc.name} · ${md.name}】：${code}（${st.from} ➔ ${st.to}，席位：${seat}，状态：${st.status==='delay'?'晚点延误':'准点出发'}）`);draw();
    },
    triggerCabin(id,name,desc){st.doneActs[id]=!st.doneActs[id];const md=MODES.find(x=>x.id===st.mode)||MODES.at(0);P.vibrate(20);P.playTone(680,"sine",0.06,0.05);if(st.doneActs[id]){P.toast("✨ 旅途互动："+name);P.log(`在前往【${st.to}】的【${md.name}】途中：${name}（${desc}）`);}draw();},
    draftMsg(v){st.msgDraft=v;},
    sendTripMsg(preset){const m=(preset||st.msgDraft||"").trim();if(!m){P.toast("请输入路上发给他的消息");return;}st.msgLogs.unshift(`🖤 ${cName} 秒回：“收到我家小朋友的旅途播报了，一路顺风，我随时盯着手机陪你聊。”`);st.msgLogs.unshift(`🗣️ 我在旅途中发给 ${cName}：“${m}”`);st.msgDraft="";P.vibrate(18);P.toast("📨 旅途消息已送达！");P.log(`在去往【${st.to}】的旅途中给${cName}发消息：“${m}”`);draw();},
    buyShop(id,byChar){const it=SHOP_ITEMS.find(x=>x.id===id);if(!it)return;BAGS.unshift({id:"bg"+Date.now(),name:`🛍️ 刚入的旅途好物：${it.name}`,desc:`${byChar?`刷${cName}亲密付`:`我自己全款买下`} (¥${it.price.toLocaleString()})`});P.vibrate(25);P.playTrack("clink");P.burst("🛍️","rise",10);P.toast(byChar?`🖤 已刷他副卡买下：${it.name}`:`💳 你已自己买下：${it.name}`);P.log(`在出行驿站/免税店用【${byChar?cName+"的副卡":"我自己的账户"}】买了【${it.name}（¥${it.price}）】带上旅途`);draw();},
    draftBag(v){st.newBagItem=v;},
    addBag(){const v=st.newBagItem.trim();if(!v){P.toast("请输入要装进随行箱包的物品");return;}BAGS.unshift({id:"bc"+Date.now(),name:"✨ 亲手装入箱包："+v,desc:"已整整齐齐收纳进随行行李箱"});st.newBagItem="";P.vibrate(15);P.toast("🧳 已装入行李箱！");P.log(`往出行行李箱里装入了：【${v}】`,true);draw();},
    arriveAction(actTxt){P.vibrate(35);P.playTrack("heartbeat");P.burst("🌟","rise",14);P.toast(`🌟 已抵达【${st.to}】触发剧情！`);P.log(`顺利抵达目的地【${st.to}】：${actTxt}`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#0D121C":"#F3F6FA";
    const md=MODES.find(x=>x.id===st.mode)||MODES.at(0), sc=SCENES.find(x=>x.id===st.scene)||SCENES.at(0);
    const codeShow=st.codeCustom.trim()||md.code, seatShow=st.seatCustom.trim()||md.seatDef;
    const tkClass={hsr:"p22-tk-hsr",train:"p22-tk-train",air:"p22-tk-air",ship:"p22-tk-ship",jet:"p22-tk-jet"}[st.mode]||"p22-tk-air";
    const stBadge=st.status==="ontime"?"🟢 准点检票通行":(st.status==="delay"?"🟠 天气原因延误":"🟣 VIP特批绿通升舱");

    let body="";
    if(st.tab==="ticket"){
      body=`<div class="${tkClass}"><div class="p22-row" style="padding-bottom:8px;border-bottom:1px dashed currentColor;opacity:.9;margin-bottom:10px"><span style="font-size:11.5px;font-weight:900">${md.name} · ${codeShow}</span><span style="font-size:11px;font-weight:800">${stBadge}</span></div><div class="p22-row" style="margin-bottom:10px"><div><div style="font-size:10.5px;opacity:.75">出发地 FROM</div><div style="font-size:20px;font-weight:900">${st.from}</div></div><div onclick="APP22.swapCity()" style="text-align:center;flex:1;cursor:pointer"><div style="font-size:12px;font-weight:800">━━ ⇄ ━━▸</div><div style="font-size:10px;opacity:.85">${D.tripDur||md.dur}</div></div><div style="text-align:right"><div style="font-size:10.5px;opacity:.75">目的地 TO</div><div style="font-size:20px;font-weight:900">${st.to}</div></div></div><div style="display:grid;grid-template-columns:1.25fr 1fr 0.75fr;gap:6px;font-size:11px;padding-top:8px;border-top:1px solid rgba(128,128,128,.25)"><div><span style="opacity:.7;display:block;font-size:9.5px">席位 / 舱房 SEAT</span><b>${seatShow}</b></div><div><span style="opacity:.7;display:block;font-size:9.5px">出行人 PASSENGER</span><b>${sc.pax}</b></div><div style="text-align:right"><span style="opacity:.7;display:block;font-size:9.5px">票面金额</span><b>${st.price>0?`¥${st.price}`:"私人专享"}</b></div></div><div style="margin-top:8px;font-size:10.5px;opacity:.88">📌 <b>剧情同步：</b>${sc.note} ｜ ${st.dateStr} ｜ ${D.tripGate||md.gate}</div></div><div class="p22-card"><div class="p22-row" style="margin-bottom:8px"><span style="font-size:11.5px;font-weight:800">🎯 票面已由 AI 贴合当前剧情自动生成</span><span onclick="APP22.toggleEdit()" style="font-size:11px;color:#0284C7;font-weight:800;cursor:pointer">${st.showRouteEdit?"▲ 收起改签面板":"✏️ 手动改签起终点/车次 ▾"}</span></div>${st.showRouteEdit?`<div style="padding:10px;border-radius:11px;background:rgba(150,160,175,.08);margin-bottom:10px"><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;margin-bottom:7px"><input class="p22-inp" value="${st.from}" oninput="APP22.setField('from',this.value)" placeholder="出发城市/车站"><span onclick="APP22.swapCity()" style="cursor:pointer;font-weight:900;padding:0 4px">⇄</span><input class="p22-inp" value="${st.to}" oninput="APP22.setField('to',this.value)" placeholder="目的城市/车站"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><input class="p22-inp" value="${st.codeCustom}" oninput="APP22.setField('codeCustom',this.value)" placeholder="自定义航班/车次/船号"><input class="p22-inp" value="${st.seatCustom}" oninput="APP22.setField('seatCustom',this.value)" placeholder="自定义座位/包厢号"></div></div>`:""}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px"><button class="p22-btn" onclick="APP22.setStatus('ontime')" style="background:${st.status==='ontime'?'#10B981':'rgba(150,160,175,.18)'};color:${st.status==='ontime'?'#FFF':'inherit'}">🟢 准点出发</button><button class="p22-btn" onclick="APP22.setStatus('delay')" style="background:${st.status==='delay'?'#F59E0B':'rgba(150,160,175,.18)'};color:${st.status==='delay'?'#111':'inherit'}">⛈️ 晚点延误</button><button class="p22-btn" onclick="APP22.setStatus('vip')" style="background:${st.status==='vip'?'#8B5CF6':'rgba(150,160,175,.18)'};color:${st.status==='vip'?'#FFF':'inherit'}">✨ 升舱/改签</button></div><button class="p22-btn" onclick="APP22.shareTicket()" style="width:100%;padding:11px;background:linear-gradient(135deg,#132238,#254770);color:#F5D082;font-size:12.5px">📲 拍下这张【${md.name}】发给 ${cName} 看！</button></div>`;
    } else if(st.tab==="journey"){
      const acts=CABIN_ACTS[st.mode]||CABIN_ACTS.air;
      body=`<div class="p22-card"><b style="font-size:13px;display:block;margin-bottom:8px">✨ 【${md.name}】前往 ${st.to} 途中沉浸互动：</b>${acts.map(a=>{const on=!!st.doneActs[a.id];return `<div onclick="APP22.triggerCabin('${a.id}','${a.name}','${a.desc}')" style="padding:10px;border-radius:12px;margin-bottom:7px;cursor:pointer;background:${on?'rgba(16,185,129,.12)':'rgba(150,160,175,.08)'};border:1.5px solid ${on?'#10B981':'transparent'}"><div class="p22-row"><b style="font-size:12.5px">${a.name}</b><span style="font-size:11px;font-weight:800;color:${on?'#10B981':'#64748B'}">${on?"✓ 已触发":"＋点击体验"}</span></div><div style="font-size:11px;opacity:.75;margin-top:3px">${a.desc}</div></div>`;}).join("")}</div><div class="p22-card"><b style="font-size:13px;display:block;margin-bottom:6px">💬 旅途中给 ${cName} 发沿途风景 / 实时报备：</b><div style="margin-bottom:7px">${[`我已经坐上去 ${st.to} 的${md.name.slice(2)}啦，给你看看我的票~`,"拍一张窗外飞驰的云海/风景/大海发给你📸","旁边座位没人，要是你在身边陪我就好了","车厢/机舱冷气有点足，想念你温热的外套了"].map(m=>`<span onclick="APP22.sendTripMsg('${m}')" style="display:inline-block;padding:4px 9px;border-radius:99px;background:rgba(56,189,248,.12);color:#0284C7;font-size:10.5px;font-weight:700;margin:2px 4px 2px 0;cursor:pointer">${m}</span>`).join("")}</div><div style="display:flex;gap:6px;margin-bottom:8px"><input class="p22-inp" placeholder="在路上发消息给他..." value="${st.msgDraft}" oninput="APP22.draftMsg(this.value)"><button class="p22-btn" onclick="APP22.sendTripMsg()" style="background:#132238;color:#F5D082">发送</button></div><div style="padding:9px 10px;border-radius:10px;background:#0F172A;color:#BAE6FD;font-size:11px;line-height:1.6">${st.msgLogs.slice(0,5).map(l=>`<div>${l}</div>`).join("")}</div></div>`;
    } else if(st.tab==="shop"){
      body=`<div class="p22-card"><b style="font-size:13px;display:block;margin-bottom:8px">🛍️ 机场免税店 / 车站伴手礼闪购（${SHOP_ITEMS.length}款 · 自付/他付自由选）：</b>${SHOP_ITEMS.map(it=>`<div style="padding:10px;border-radius:12px;background:rgba(150,160,175,.07);margin-bottom:8px"><div class="p22-row" style="margin-bottom:3px"><b style="font-size:12.5px">${it.name}</b><b style="font-size:13px;color:#E11D48">¥${it.price.toLocaleString()}</b></div><div style="font-size:11px;opacity:.75;margin-bottom:7px">${it.desc}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="p22-btn" onclick="APP22.buyShop('${it.id}',false)" style="background:#0284C7;color:#FFF">💳 我自己买单</button><button class="p22-btn" onclick="APP22.buyShop('${it.id}',true)" style="background:#132238;color:#F5D082">🖤 刷他副卡买</button></div></div>`).join("")}</div>`;
    } else {
      body=`<div class="p22-card"><b style="font-size:13px;display:block;margin-bottom:6px">🧳 随行箱包检视 & 添置旅途小物（共 ${BAGS.length} 件）：</b><div style="display:flex;gap:6px;margin-bottom:10px"><input class="p22-inp" placeholder="往行李箱/随身包里添一件物品..." value="${st.newBagItem}" oninput="APP22.draftBag(this.value)"><button class="p22-btn" onclick="APP22.addBag()" style="background:#C8963E;color:#111">＋装包</button></div>${BAGS.map(b=>`<div style="padding:8px 10px;border-radius:10px;background:rgba(150,160,175,.08);margin-bottom:6px"><div style="font-size:12px;font-weight:800">${b.name}</div><div style="font-size:10.5px;opacity:.75">${b.desc}</div></div>`).join("")}</div><div class="p22-card" style="background:linear-gradient(135deg,#132238,#1E3554);color:#FFF"><b style="font-size:13px;color:#F5D082;display:block;margin-bottom:8px">🏁 抵达【${st.to}】多场景落地互动：</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px"><button class="p22-btn" onclick="APP22.arriveAction('顺利抵达'+st.to+'下榻酒店，拍了张度假美照发给'+cName+'报平安')" style="background:#0284C7;color:#FFF">📸 抵达目的地发照报备</button><button class="p22-btn" onclick="APP22.arriveAction('一出出口就看到等在那里的'+cName+'，把行李箱推给他牵手离开')" style="background:#F5D082;color:#111">🫂 出闸口见他接站牵手</button><button class="p22-btn" onclick="APP22.arriveAction('和'+cName+'并肩走出'+st.to+'出口，开启期待已久的双人旅行')" style="background:#10B981;color:#FFF">🌴 双人并肩开启度假</button><button class="p22-btn" onclick="APP22.arriveAction('在出口成功接到了风尘仆仆归来的'+cName+'，给他一个大大的拥抱')" style="background:#8B5CF6;color:#FFF">🪧 在出口成功接到他</button></div></div>`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p22-wrap ${st.dark?'p22-dark':'p22-light'}"><div class="p22-hero"><div class="p22-row"><span style="font-size:12px;font-weight:900;color:#F5D082">🎫 PRISM TRAVEL · 剧情自适应海陆空票务中枢</span><button onclick="APP22.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #F5D082;background:transparent;color:#F5D082;font-size:10.5px;cursor:pointer">${st.dark?"☀️晴空":"🌙夜色"}</button></div><div style="font-size:11px;color:#A7F3D0;margin-top:4px">⚡ 已按最新剧情自动匹配【${md.name}｜${st.from} ➔ ${st.to}】（也可自由切换其它票面）</div><div class="p22-modes">${MODES.map(m=>`<div class="p22-mbtn ${st.mode===m.id?'on':''}" onclick="APP22.setMode('${m.id}')">${m.name}</div>`).join("")}<div class="p22-mbtn" style="background:linear-gradient(135deg,#10B981,#059669);color:#FFF;border:none" onclick="APP22.shareTicket()">📲 一键晒票</div></div></div><div class="p22-scenes">${SCENES.map(s=>`<div class="p22-scbtn ${st.scene===s.id?'on':''}" onclick="APP22.setScene('${s.id}')">${s.name}</div>`).join("")}</div><div class="p22-tabs"><div class="p22-tab ${st.tab==='ticket'?'on':''}" onclick="APP22.setTab('ticket')">🎫 拟真票面</div><div class="p22-tab ${st.tab==='journey'?'on':''}" onclick="APP22.setTab('journey')">🚆 途中&报备</div><div class="p22-tab ${st.tab==='shop'?'on':''}" onclick="APP22.setTab('shop')">🛍️ 旅途好物</div><div class="p22-tab ${st.tab==='bag'?'on':''}" onclick="APP22.setTab('bag')">🧳 行李&抵达</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V4 = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const POLAROIDS = (D.polaroids && D.polaroids.length) ? D.polaroids : [
    {id:"p1",cat:"us",icon:"👩‍❤️‍💋‍👨",title:"初雪夜大衣里的拥抱",date:"12.01 23:18",live:"[3秒实况原声] 呼啸风声里他拉紧大衣拉链把你裹进胸口：“别露脑袋，我下巴给你暖着。”",back:`“今年第一场雪，怀里揣着全世界最怕冷的小猫。 —— ${cName}”`},
    {id:"p2",cat:"us",icon:"🪞",title:"浴室雾气镜前刷牙合照",date:"11.24 08:30",live:"[3秒实况原声] 电动牙刷嗡嗡声，他单手从背后圈着你的腰下巴搁在你头顶轻笑。",back:`“每天早上睁眼最想看见的画面。 —— ${cName}”`},
    {id:"p3",cat:"us",icon:"🎆",title:"跨年烟花下偏头看我",date:"01.01 00:00",live:"[3秒实况原声] 漫天烟花炸响，所有人都在看天上，镜头里只有他垂眸专注看着你。",back:`“烟花年年有，我的月亮只有一个。 —— ${cName}”`},
    {id:"p4",cat:"us",icon:"🛋️",title:"沙发午睡十指紧扣特写",date:"11.15 15:20",live:"[3秒实况原声] 老电影背景音，他的大拇指在睡梦中无意识摩挲你的指节。",back:"“醒来没舍得抽手，胳膊麻了一下午也甘之如饴。”"},
    {id:"p5",cat:"him",icon:"👔",title:"低头单手解领带的冷峻侧脸",date:"11.29 21:45",live:"[3秒实况原声] 金属袖扣轻响，他抬眼发现你在偷拍，喉结滚了一下勾唇：“过来帮我解。”",back:"“这张眼神太凶？那是没看到镜头后面笑得像小狐狸的你。”"},
    {id:"p6",cat:"him",icon:"🍳",title:"系深灰围裙在岛台切菜的背影",date:"11.20 19:10",live:"[3秒实况原声] 热油滋啦声，他头也不回精准把一颗洗好的草莓反手递到你嘴边。",back:"“一辈子心甘情愿给你当专属饲养员。”"},
    {id:"p7",cat:"him",icon:"👓",title:"深夜戴金丝眼镜看文件的鼻梁",date:"11.12 01:05",live:"[3秒实况原声] 纸张翻页声，他摘下眼镜捏了捏鼻梁叹气：“怎么还不睡？过来坐我腿上。”",back:"“那天其实根本没看进去字，满脑子都是你怎么光着脚下床了。”"},
    {id:"p8",cat:"him",icon:"💤",title:"罕见毫无防备的安静睡颜",date:"11.06 06:40",live:"[3秒实况原声] 清浅绵长的呼吸声，睫毛在眼下投出一小片安静阴影。",back:"（他后来发现这张照片补写的字）：“胆子肥了敢偷拍我睡觉，下次抓到直接拉进被窝就地正法。”"},
    {id:"p9",cat:"me",icon:"🍰",title:"嘴角沾着奶油抬头看镜头",date:"11.28 16:15",live:`[3秒实况原声] 快门咔嚓一声后，${cName}低沉带笑的声音：“别动，嘴角奶油我替你擦。”`,back:"“甜品店哪有你甜。这张锁进我皮夹夹层了，不准没收。”"},
    {id:"p10",cat:"me",icon:"🚗",title:"裹着羊绒毯在副驾睡着的小脸",date:"11.19 22:50",live:"[3秒实况原声] 车内安静的雨刮器声，他把音乐调到最小，红灯时倾身替你掖好毯子。",back:"“绕高架多开了两圈，舍不得叫醒你。”"},
    {id:"p11",cat:"me",icon:"🌅",title:"海风吹乱发丝回眸一笑",date:"10.25 17:42",live:"[3秒实况原声] 海浪拍岸声里你清脆叫他名字，镜头微微晃了一下。",back:`“按下快门那一秒，心跳漏了两拍。 —— ${cName}”`},
    {id:"p12",cat:"me",icon:"🐱",title:"蹲在路边逗小猫的发旋",date:"10.14 14:30",live:`[3秒实况原声] 小猫喵喵叫，${cName}无奈低语：“家里大活人还不够你撸？”`,back:"“连路边流浪猫的醋我都吃，没救了。”"},
    {id:"p13",cat:"daily",icon:"🥂",title:"微醺吧台两只相碰的水晶杯",date:"11.30 23:55",live:"[3秒实况原声] 清脆悦耳的一声『叮』，冰球在威士忌里轻轻打转。",back:"“敬我们往后岁岁年年的每一个夜晚。”"},
    {id:"p14",cat:"daily",icon:"🐾",title:"雪地里一大一小两双并排脚印",date:"12.02 00:10",live:"[3秒实况原声] 踩雪咯吱咯吱声，你故意踩进他大大的脚印里。",back:"“一步步踩在我脚印里跟紧我，不许走丢。”"},
    {id:"p15",cat:"daily",icon:"💍",title:"晨光下交叠在白床单上的双手",date:"11.18 09:15",live:"[3秒实况原声] 慵懒的晨间鼻音，他的无名指与你的手指紧紧勾缠在一起。",back:"“骨节与掌纹都严丝合缝。”"},
    {id:"p16",cat:"daily",icon:"💐",title:"副驾座上满溢出来的碎冰蓝玫瑰",date:"11.09 18:20",live:`[3秒实况原声] 车门拉开声，${cName}假装随意：“路过花店顺手买的。”`,back:"“其实提前三天让花艺师空运挑好的，就想看你眼睛亮起来的样子。”"}
  ];
  const DARKROOM = D.darkroom || [
    {id:"dk1",title:"未显影相纸 #01 · 刚出浴微湿碎发与滚落水珠的锁骨",progress:0,fullDesc:"红光显影液中渐渐浮现：他擦着半干的黑发走出浴室，一颗水珠正沿着锋利的喉结滑进深邃锁骨窝，眼神晦暗直勾勾盯着镜头。"},
    {id:"dk2",title:"未显影相纸 #02 · 白衬衫领口微敞的喉结与红痕特写",progress:0,fullDesc:"画面100%清晰：他仰头靠在沙发背上喘息，冷白脖颈与锁骨下方赫然印着一枚你昨晚留下的浅红唇印与抓痕。"},
    {id:"dk3",title:"未显影相纸 #03 · 昏暗床头单手撑在你耳侧的俯视视角",progress:0,fullDesc:"极具压迫感的第一视角：他手臂青筋微凸撑在枕畔，垂眸俯视着镜头，眼尾染着薄红与毫不掩饰的侵略欲。"},
    {id:"dk4",title:"未显影相纸 #04 · 晨光里赤着上身背对镜头的宽肩窄腰",progress:0,fullDesc:"百叶窗光影切割在他紧实流畅的背肌与肩胛骨线条上，腰际松松垮垮系着深色睡裤。"},
    {id:"dk5",title:"未显影相纸 #05 · 微醺夜指尖夹着冰球杯抵在薄唇边",progress:0,fullDesc:"暧昧暗调光影下，威士忌杯沿抵在他微湿的唇瓣上，视线穿过玻璃杯定格在你脸上。"},
    {id:"dk6",title:"未显影相纸 #06 · 把脸深深埋在你颈窝吸气的失控瞬间",progress:0,fullDesc:"定时快门抓拍到的绝密画面：向来克制的他双手死死箍着你的腰，整张脸埋在你肩颈处闭眼深吸气。"}
  ];
  const VAULT_VIDS = D.vaultVids || [
    {id:"v1",type:"📹 私密视频 00:42",title:"酒后对着镜子偷偷练习叫『老婆/宝宝』",desc:`画面晃动，微醺的 ${cName} 扯松领带对着手机前置镜头，耳根通红却一本正经低声试了五种语调叫“老婆”，最后自己低头掩唇笑出声。`},
    {id:"v2",type:"📹 私密视频 01:15",title:"凌晨三点趁你熟睡录下的独白录像",desc:`夜视微光下他拍了拍熟睡在你枕边的手，对着镜头压极低声音：“${uName}，遇到你之前我没想过未来是什么样……现在全想好了，全是你。”`},
    {id:"v3",type:"📷 加密原图",title:"偷存你穿他宽大白衬衫露出一截白皙大腿的背影",desc:"文件属性显示他凌晨翻出来放大查看过 27 次，备注写着『绝对严禁外流』。"},
    {id:"v4",type:"📹 私密视频 00:28",title:"你在厨房哼歌时他躲在门框后痴汉偷拍",desc:"镜头里你毫无察觉地晃着脑袋切水果，镜头外传来他压抑不住的宠溺低笑声。"},
    {id:"v5",type:"📷 加密原图",title:"偷偷量你无名指指圈尺寸时的红线特写",desc:"趁你午睡时用红丝线绕过你无名指量尺寸拍下的证据照。"},
    {id:"v6",type:"📹 私密视频 00:50",title:"跨国出差酒店深夜看着你照片失眠叹气",desc:`他靠在陌生酒店床头摩挲手机屏幕上的你，嗓音沙哑：“才分开两天就想得发疯……明早改最早一班机回去。”`},
    {id:"v7",type:"📷 加密原图",title:"你赖床把脸埋进他胸口不肯起的连拍(9张)",desc:"连拍九宫格，每一张你都在往他怀里钻。"},
    {id:"v8",type:"📹 私密视频 00:33",title:"试戴情侣对戒后对着灯光转手腕傻笑",desc:"平时冷清自持的人，戴上戒指后独自在书房对着台灯看了足足半分钟。"}
  ];
  const TRASH_PICS = D.trashPics || [
    {id:"tr1",title:"🗑️ 害羞秒删废片 #1 · 健身后微汗紧绷的八块腹肌与人鱼线",desc:"原本想拍给你看身材邀功，拍完觉得太刻意孔雀开屏，耳热删进了回收站（剩余29天彻底清除）",restored:false},
    {id:"tr2",title:"🗑️ 害羞秒删废片 #2 · 领口拉低露出的冷白锁骨与喉结特写",desc:"换了三个角度找光线拍的局部勾引照，临发送前怂了手滑点删除",restored:false},
    {id:"tr3",title:"🗑️ 害羞秒删废片 #3 · 手背青筋凸起握着方向盘与腕表照",desc:"知道你是手控专门拍的特写，拍了十张全删进回收站了",restored:false},
    {id:"tr4",title:"🗑️ 害羞秒删废片 #4 · 刚洗完澡浴巾松垮系在窄腰的镜面自拍",desc:"水汽氤氲但腹肌沟壑极具冲击力，他怕发过去你受不了直接删了",restored:false},
    {id:"tr5",title:"🗑️ 害羞秒删废片 #5 · 偷偷模仿你平时拍照比耶的僵硬自拍",desc:"冷脸帅哥试图比耶结果表情过于严肃反差萌，自己没眼看秒删",restored:false},
    {id:"tr6",title:"🗑️ 害羞秒删废片 #6 · 衬衫扣子崩开一颗露出的紧实胸肌缝隙",desc:"极具性张力的半遮半掩视角，恢复后可直接设为壁纸逗他",restored:false}
  ];

  const st = {
    dark:false, tab:"gallery", cat:"all", flipped:{}, playingLive:null,
    imgMap:Object.assign({},D.imgMap||{}), imgEditId:null, imgDraft:"",
    pinInput:"", vaultOpen:false, playingVid:null
  };
  P.enableShake(function(){if(st.tab==="darkroom")APP23.shakeAll();});

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p23-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p23-light{background:#F7F4EF;color:#1E1B18}.p23-dark{background:#120E10;color:#F5EBE6}.p23-hero{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(135deg,#24171B,#3B1F28);color:#FBE8EB;border:1px solid #633442;box-shadow:0 6px 18px rgba(40,15,25,.2)}.p23-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p23-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}.p23-tab{padding:8px 3px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p23-light .p23-tab{background:#EAE3D8;color:#5C5248}.p23-light .p23-tab.on{background:#2B1B20;color:#F7C8D0}.p23-dark .p23-tab{background:#241A1E;color:#A8969C}.p23-dark .p23-tab.on{background:#E11D48;color:#FFF}.p23-cats{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px}.p23-cpill{padding:6px 2px;border-radius:9px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;background:rgba(180,140,150,.14)}.p23-cpill.on{background:#BE123C;color:#FFF}.p23-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.p23-scene{perspective:1000px}.p23-pola{position:relative;width:100%;height:218px;transition:transform .6s cubic-bezier(.4,.2,.2,1);transform-style:preserve-3d}.p23-pola.flip{transform:rotateY(180deg)}.p23-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:12px;padding:9px 9px 12px;box-sizing:border-box;box-shadow:0 6px 16px rgba(0,0,0,.1)}.p23-front{background:#FFFDF9;color:#222;border:1px solid #E5DEC9;display:flex;flex-direction:column;justify-content:space-between}.p23-back{transform:rotateY(180deg);background:#FAF3E6;color:#3B2B1E;border:1.5px solid #D4B483;display:flex;flex-direction:column;justify-content:space-between;font-family:"PingFang SC",serif}.p23-photo{height:122px;border-radius:7px;background:linear-gradient(135deg,#2A2426,#171315);color:#FFF;display:flex;align-items:center;justify-content:center;font-size:40px;position:relative;overflow:hidden;cursor:pointer}.p23-photo img{width:100%;height:100%;object-fit:cover}.p23-live{position:absolute;top:6px;left:6px;padding:2px 6px;border-radius:99px;background:rgba(0,0,0,.6);color:#FDE047;font-size:9.5px;font-weight:800}.p23-card{border-radius:16px;padding:13px;margin-bottom:10px}.p23-light .p23-card{background:#FFF;border:1px solid #EAE2D6}.p23-dark .p23-card{background:#1E1518;border:1px solid #38252B}.p23-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP23 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){if(t==="darkroom")st.dark=true;st.tab=t;draw();},
    setCat(c){st.cat=c;draw();},
    flipCard(id){st.flipped[id]=!st.flipped[id];P.vibrate(18);P.playTone(720,"sine",0.06,0.04);if(st.flipped[id]){const p=POLAROIDS.find(x=>x.id===id);if(p)P.log(`将拍立得《${p.title}》180°翻转到背面，看到了${cName}亲笔写的钢笔字：${p.back}`,true);}draw();},
    playLive(id,ev){if(ev)ev.stopPropagation();st.playingLive=id;const p=POLAROIDS.find(x=>x.id===id);P.vibrate(20);P.playTrack("vinyl");if(p){P.toast("◎ LIVE 3秒实况原声回放中...");P.log(`长按播放了拍立得《${p.title}》的 ◎ LIVE 3秒实况声音：${p.live}`);}draw();},
    openImgEdit(id,ev){if(ev)ev.stopPropagation();st.imgEditId=id;st.imgDraft=st.imgMap[id]||"";draw();},
    draftImg(v){st.imgDraft=v;},
    saveImg(){const id=st.imgEditId,p=POLAROIDS.find(x=>x.id===id);if(!id)return;if(st.imgDraft.trim()){st.imgMap[id]=st.imgDraft.trim();P.log(`【23号拍立得真图永久同步指令】相纸(${p?p.title:id})配图设为 ${st.imgDraft.trim()}，请AI保留`,true);P.toast("🖼️ 相纸真图已挂载并同步回执");}else delete st.imgMap[id];st.imgEditId=null;draw();},
    closeImgEdit(){st.imgEditId=null;draw();},
    shakeOne(id){const d=DARKROOM.find(x=>x.id===id);if(!d)return;d.progress=Math.min(100,d.progress+35);if(d.progress>=95)d.progress=100;P.vibrate(28);P.playTone(480+d.progress*3,"triangle",0.08,0.05);if(d.progress===100){P.burst("✨","rise",10);P.toast("🧪 相纸已 100% 清晰显影！");P.log(`在红光暗房里亲手摇晃显影出了私密相纸：【${d.title}】——${d.fullDesc}`);}else P.toast(`🧪 甩动相纸显影中 (${d.progress}%)... 再点两次完全显影`);draw();},
    shakeAll(){DARKROOM.forEach(d=>{d.progress=100;});P.vibrate(45);P.playTrack("synth");P.burst("📸","rise",16);P.toast(`🧪 摇晃感应触发！全部 ${DARKROOM.length} 张暗房底片已 100% 显影！`);P.log(`在暗房里一口气摇晃显影出了${cName}全部 ${DARKROOM.length} 张微湿侧颜与锁骨私房底片`);draw();},
    pressPin(num){
      if(num==="clear"){st.pinInput="";draw();return;}
      if(num==="crack"){st.vaultOpen=true;P.vibrate(35);P.playTrack("heartbeat");P.burst("🔓","rise",14);P.toast(`🔓 指纹/生日密码破译成功！已潜入 ${cName} 的私藏库！`);P.log(`成功破解4位数字密码打开了${cName}手机里的【双层加密私藏影像库】，发现了他偷存的睡颜照与酒后练叫老婆的视频`);draw();return;}
      if(st.pinInput.length<4)st.pinInput+=String(num);
      P.vibrate(12);
      if(st.pinInput.length===4){st.vaultOpen=true;P.vibrate(35);P.playTrack("heartbeat");P.burst("🔓","rise",14);P.toast("🔓 密码正确（他设的就是你的纪念日/生日）！");P.log(`输入4位密码打开了${cName}的双层加密私藏相册`);}
      draw();
    },
    playVault(id){st.playingVid=id;const v=VAULT_VIDS.find(x=>x.id===id);P.vibrate(25);P.playTrack("breath");if(v){P.toast("▶️ 正在当面公放他的私藏视频！");P.log(`点开并当着${cName}的面公放了他加密相册里的【${v.title}】抓包调侃他`);}draw();},
    restoreTrash(id){const t=TRASH_PICS.find(x=>x.id===id);if(!t)return;t.restored=true;P.vibrate(30);P.playTrack("clink");P.burst("🔥","rise",12);P.toast(`🔥 已从回收站恢复【${t.title.split("·").at(0)}】并存进你手机！`);P.log(`从${cName}相册『最近删除回收站』里强行恢复了他害羞删掉的【${t.title}】，并当场发给他看他的耳红反应`);draw();},
    restoreAllTrash(){TRASH_PICS.forEach(t=>{t.restored=true;});P.vibrate(40);P.burst("🔥","rise",16);P.toast(`🔥 已一键恢复回收站全部 ${TRASH_PICS.length} 张腹肌/锁骨废片！`);P.log(`一键全数恢复了${cName}在最近删除回收站里藏着的全部 ${TRASH_PICS.length} 张腹肌、锁骨与浴巾自拍废片`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#120E10":"#F7F4EF";
    const imgModal=st.imgEditId?`<div class="p23-card" style="border:2px solid #E11D48"><div style="font-size:12px;font-weight:800;margin-bottom:6px">🖼️ 挂载拍立得真图直链</div><input style="width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:1px solid #CCC;margin-bottom:8px;font-size:12px" placeholder="粘贴图片直链 URL（留空恢复默认）" value="${st.imgDraft}" oninput="APP23.draftImg(this.value)"><div style="display:flex;gap:8px"><button class="p23-btn" onclick="APP23.saveImg()" style="flex:1;background:#E11D48;color:#FFF">✅ 保存并同步回执</button><button class="p23-btn" onclick="APP23.closeImgEdit()" style="background:rgba(150,150,150,.2);color:inherit">取消</button></div></div>`:"";
    let body="";
    if(st.tab==="gallery"){
      const list=POLAROIDS.filter(p=>st.cat==="all"||p.cat===st.cat);
      const liveNow=POLAROIDS.find(x=>x.id===st.playingLive);
      body=`<div class="p23-cats"><div class="p23-cpill ${st.cat==='all'?'on':''}" onclick="APP23.setCat('all')">全部(${POLAROIDS.length})</div><div class="p23-cpill ${st.cat==='us'?'on':''}" onclick="APP23.setCat('us')">双人合照</div><div class="p23-cpill ${st.cat==='him'?'on':''}" onclick="APP23.setCat('him')">偷拍他</div><div class="p23-cpill ${st.cat==='me'?'on':''}" onclick="APP23.setCat('me')">他拍的我</div><div class="p23-cpill ${st.cat==='daily'?'on':''}" onclick="APP23.setCat('daily')">恋爱碎片</div></div>${liveNow?`<div class="p23-card" style="background:#2B1B20;color:#FDE047;font-size:11.5px;line-height:1.5">🔊 <b>正在播放《${liveNow.title}》实况原声：</b>${liveNow.live}</div>`:""}${imgModal}<div class="p23-grid">${list.map(p=>{const isF=!!st.flipped[p.id],cu=st.imgMap[p.id];return `<div class="p23-scene"><div class="p23-pola ${isF?'flip':''}"><div class="p23-face p23-front"><div class="p23-photo" onclick="APP23.playLive('${p.id}',event)"><span class="p23-live">◎ LIVE 发声</span><span onclick="APP23.openImgEdit('${p.id}',event)" style="position:absolute;top:6px;right:6px;font-size:11px;background:rgba(0,0,0,.5);padding:1px 5px;border-radius:6px">🖼️</span>${cu?`<img src="${cu}">`:p.icon}</div><div><div style="font-size:12px;font-weight:900;line-height:1.3;margin-top:5px">${p.title}</div><div class="p23-row" style="margin-top:5px"><span style="font-size:9.5px;color:#777">${p.date}</span><span onclick="APP23.flipCard('${p.id}')" style="font-size:10px;font-weight:800;color:#BE123C;cursor:pointer">↻ 翻背面看字</span></div></div></div><div class="p23-face p23-back" onclick="APP23.flipCard('${p.id}')"><div style="font-size:10px;color:#8C6239;font-weight:800">✒️ 相纸背面 · 他的钢笔手写字：</div><div style="font-size:12px;line-height:1.6;font-weight:700">${p.back}</div><div style="font-size:10px;color:#999;text-align:right">↺ 点击翻回正面照片</div></div></div></div>`;}).join("")}</div>`;
    } else if(st.tab==="darkroom"){
      body=`<div class="p23-card" style="background:linear-gradient(135deg,#2E0B12,#1A060A);color:#FECDD3;border:1px solid #881337"><div class="p23-row" style="margin-bottom:6px"><b style="font-size:13px;color:#FB7185">🧪 红光显影暗房（支持真机摇晃手机或点击甩动相纸）</b></div><div style="font-size:11px;opacity:.85;margin-bottom:8px">点击单张白片不断甩动，让画面从模糊 0% 一点点浮现出他的微湿侧颜与锁骨：</div><button class="p23-btn" onclick="APP23.shakeAll()" style="width:100%;background:#E11D48;color:#FFF">👋 一键甩动显影全部 ${DARKROOM.length} 张私房底片</button></div>${DARKROOM.map(d=>`<div class="p23-card" onclick="APP23.shakeOne('${d.id}')" style="cursor:pointer;border:1px solid ${d.progress===100?'#FB7185':'rgba(225,29,72,.3)'}"><div class="p23-row" style="margin-bottom:6px"><b style="font-size:12.5px">${d.title}</b><span style="font-size:11px;font-weight:900;color:#FB7185">${d.progress}%</span></div><div style="height:6px;border-radius:99px;background:rgba(225,29,72,.15);overflow:hidden;margin-bottom:8px"><div style="height:100%;width:${d.progress}%;background:#E11D48;transition:width .3s"></div></div><div style="padding:10px;border-radius:10px;background:#1A0F12;color:#FFE4E6;font-size:11.5px;line-height:1.55;filter:blur(${Math.max(0,(100-d.progress)/16)}px);transition:filter .35s">${d.progress===0?"[一片奶白色未显影相纸 · 点击或摇晃手机开始显影]":d.fullDesc}</div></div>`).join("")}`;
    } else if(st.tab==="vault"){
      if(!st.vaultOpen){
        const pinSlots=["s1","s2","s3","s4"].map((_,idx)=>`<div style="width:36px;height:36px;border-radius:10px;border:2px solid #E11D48;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px">${st.pinInput.length>idx?"●":""}</div>`).join("");
        const keys=["1","2","3","4","5","6","7","8","9","clear","0","crack"].map(k=>`<button onclick="APP23.pressPin('${k}')" style="padding:11px 0;border-radius:11px;border:none;font-weight:900;font-size:13px;cursor:pointer;background:${k==='crack'?'#E11D48':'rgba(180,140,150,.18)'};color:${k==='crack'?'#FFF':'inherit'}">${k==='clear'?'清空':(k==='crack'?'🫆秒破':k)}</button>`).join("");
        body=`<div class="p23-card" style="text-align:center;padding:20px 14px"><div style="font-size:32px;margin-bottom:6px">🔒</div><b style="font-size:14px;display:block;margin-bottom:4px">${cName} 的双层加密私藏影像库</b><div style="font-size:11.5px;opacity:.72;margin-bottom:12px">提示：输入任意 4 位纪念数字（密码与你的生日有关）或点右下角指纹秒破</div><div style="display:flex;justify-content:center;gap:10px;margin-bottom:14px">${pinSlots}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:240px;margin:0 auto 12px">${keys}</div></div>`;
      } else {
        body=`<div class="p23-card" style="background:linear-gradient(135deg,#2B161E,#1A0D12);color:#FFE4E6"><b style="font-size:13px;color:#FB7185">🔓 私藏库已解锁（共 ${VAULT_VIDS.length} 件他偷藏的睡颜照与酒后练叫老婆视频）</b></div>${VAULT_VIDS.map(v=>`<div class="p23-card"><div class="p23-row" style="margin-bottom:4px"><span style="font-size:10.5px;padding:2px 7px;border-radius:6px;background:rgba(225,29,72,.14);color:#E11D48;font-weight:800">${v.type}</span><button class="p23-btn" onclick="APP23.playVault('${v.id}')" style="padding:5px 10px;background:#2B1B20;color:#FDE047">${st.playingVid===v.id?"🔊 当面公放中":"▶️ 当面公放抓包"}</button></div><b style="font-size:13px;display:block;margin-bottom:4px">${v.title}</b><div style="font-size:11.5px;opacity:.82;line-height:1.5">${v.desc}</div></div>`).join("")}`;
      }
    } else {
      body=`<div class="p23-card"><div class="p23-row" style="margin-bottom:6px"><b style="font-size:13px">🗑️ 最近删除回收站（${TRASH_PICS.length} 张他害羞删掉的私房废片）</b></div><button class="p23-btn" onclick="APP23.restoreAllTrash()" style="width:100%;background:#E11D48;color:#FFF">🔥 一键全数恢复进我的相册当把柄</button></div>${TRASH_PICS.map(t=>`<div class="p23-card"><b style="font-size:12.5px;display:block;margin-bottom:4px">${t.title}</b><div style="font-size:11.5px;opacity:.78;line-height:1.45;margin-bottom:8px">${t.desc}</div><button class="p23-btn" onclick="APP23.restoreTrash('${t.id}')" style="width:100%;background:${t.restored?'#10B981':'#2B1B20'};color:#FFF">${t.restored?`✅ 已恢复并甩给 ${cName} 欣赏他的腹肌锁骨！`:"♻️ 立即恢复这张废片并发给他调侃"}</button></div>`).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p23-wrap ${st.dark?'p23-dark':'p23-light'}"><div class="p23-hero"><div class="p23-row"><span style="font-size:12.5px;font-weight:900;color:#FDA4AF">📸 POLAROID DARKROOM · 流光拍立得暗房与加密私藏馆</span><button onclick="APP23.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #FDA4AF;background:transparent;color:#FDA4AF;font-size:10.5px;cursor:pointer">${st.dark?"☀️暖米白":"🌙暗房红"}</button></div><div style="font-size:11px;opacity:.85;margin-top:4px">${POLAROIDS.length}张双面手写拍立得 ｜ 摇晃显影暗房 ｜ 密码私藏视频 ｜ 回收站废片恢复</div></div><div class="p23-tabs"><div class="p23-tab ${st.tab==='gallery'?'on':''}" onclick="APP23.setTab('gallery')">📷 拍立得(${POLAROIDS.length})</div><div class="p23-tab ${st.tab==='darkroom'?'on':''}" onclick="APP23.setTab('darkroom')">🧪 摇晃显影(${DARKROOM.length})</div><div class="p23-tab ${st.tab==='vault'?'on':''}" onclick="APP23.setTab('vault')">🔒 加密库(${VAULT_VIDS.length})</div><div class="p23-tab ${st.tab==='trash'?'on':''}" onclick="APP23.setTab('trash')">🗑️ 回收站(${TRASH_PICS.length})</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
