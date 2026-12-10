window.PRISM_V6 = window.PRISM_V6 || {};

window.PRISM_V6[32] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const CARDS = D.scratchCards || [
    {id:"k1",cat:"daily",no:"01",wish:"下初雪的夜晚裹进他同一件黑色羊绒大衣里接吻",scratched:true,stamped:true},
    {id:"k2",cat:"daily",no:"02",wish:"一起逛深夜超市推着购物车把零食区扫荡一空",scratched:false,stamped:false},
    {id:"k3",cat:"daily",no:"03",wish:"生病或生理期时被他寸步不离抱在怀里哄一整天",scratched:false,stamped:false},
    {id:"k4",cat:"daily",no:"04",wish:"让他系上围裙为我做一桌子没有香菜的专属私房菜",scratched:false,stamped:false},
    {id:"k5",cat:"daily",no:"05",wish:"窝在阳台摇椅上听着雨声，他帮我一点点吹干长发",scratched:false,stamped:false},
    {id:"k6",cat:"daily",no:"06",wish:"换上最幼稚的情侣睡衣在家里拍满一整盒拍立得",scratched:false,stamped:false},
    {id:"k7",cat:"daily",no:"07",wish:"清晨醒来第一眼看见阳光落在他熟睡的睫毛上",scratched:false,stamped:false},
    {id:"k8",cat:"travel",no:"08",wish:"飞去芬兰玻璃穹顶木屋，躺在被窝里看漫天绿色极光",scratched:false,stamped:false},
    {id:"k9",cat:"travel",no:"09",wish:"在冰岛黑沙滩的世界尽头十指紧扣听海浪拍岸",scratched:false,stamped:false},
    {id:"k10",cat:"travel",no:"10",wish:"关掉双方手机私奔去南太平洋无人白沙滩海岛待三天",scratched:false,stamped:false},
    {id:"k11",cat:"travel",no:"11",wish:"坐瑞士全景冰川列车穿过阿尔卑斯皑皑雪山",scratched:false,stamped:false},
    {id:"k12",cat:"travel",no:"12",wish:"在京都红叶季独栋私汤庭院里边泡温泉边喝梅子酒",scratched:false,stamped:false},
    {id:"k13",cat:"travel",no:"13",wish:"沿着南法海岸线开复古敞篷车追一场橘子海日落",scratched:false,stamped:false},
    {id:"k14",cat:"travel",no:"14",wish:"零点时分在维港/塞纳河私人游艇甲板上看漫天烟花",scratched:false,stamped:false},
    {id:"k15",cat:"night",no:"15",wish:"偷穿他最挺括的白衬衫在落地试衣镜前被他撞见",scratched:false,stamped:false},
    {id:"k16",cat:"night",no:"16",wish:"微醺之夜用他的真丝领带蒙住眼睛玩感官猜谜",scratched:false,stamped:false},
    {id:"k17",cat:"night",no:"17",wish:"在他明天开会穿的正装衬衫内领亲一枚鲜红唇印",scratched:false,stamped:false},
    {id:"k18",cat:"night",no:"18",wish:"一起泡进洒满大马士革玫瑰花瓣的恒温按摩大浴缸",scratched:false,stamped:false},
    {id:"k19",cat:"night",no:"19",wish:"听他贴着耳根用失控沙哑的低音炮一遍遍叫我老婆",scratched:false,stamped:false},
    {id:"k20",cat:"night",no:"20",wish:"在他锁骨窝或手腕脉搏涂上只属于我的专属侍寝香",scratched:false,stamped:false},
    {id:"k21",cat:"night",no:"21",wish:"连麦/同床听着他138 BPM剧烈加速的心跳声入眠",scratched:false,stamped:false},
    {id:"k22",cat:"life",no:"22",wish:"共同收养一只琥珀瞳小猫或小狗，组成热闹三口之家",scratched:false,stamped:false},
    {id:"k23",cat:"life",no:"23",wish:"拥有一间洒满阳光的双人书房/画室与满墙黑胶唱片",scratched:false,stamped:false},
    {id:"k24",cat:"life",no:"24",wish:"在无名指上套牢内壁刻着彼此姓名缩写的定制婚戒",scratched:false,stamped:false},
    {id:"k25",cat:"life",no:"25",wish:"把彼此的名字写进最高顺位紧急联系人与户口本同一页",scratched:false,stamped:false},
    {id:"k26",cat:"life",no:"26",wish:"每年纪念日都重拍一张相同姿势的合照攒够五十年",scratched:false,stamped:false},
    {id:"k27",cat:"life",no:"27",wish:"为对方亲手种下一整片四季不败的私人玫瑰庄园",scratched:false,stamped:false},
    {id:"k28",cat:"life",no:"28",wish:"第100件终极心愿：从青丝到白发，岁岁年年永远偏爱",scratched:false,stamped:false}
  ];

  const PASSPORTS = [
    {id:"ps1",city:"PARIS · 巴黎戴高乐",desc:"塞纳河畔铁塔闪灯时的拥吻签注",stamped:true},
    {id:"ps2",city:"REYKJAVIK · 冰岛极光",desc:"北极圈绿光与黑沙滩永久入境章",stamped:false},
    {id:"ps3",city:"ZURICH · 瑞士雪山",desc:"少女峰云端冰川列车头等包厢签注",stamped:false},
    {id:"ps4",city:"KYOTO · 京都岚山",desc:"竹林红叶私汤町屋两日一夜蜜月戳",stamped:false},
    {id:"ps5",city:"SEOUL · 汉江初雪",desc:"初雪夜街头鱼饼摊与顶层夜景签注",stamped:true},
    {id:"ps6",city:"SHANGHAI · 外滩夜色",desc:"江景露台钟声与十里洋场晚风章",stamped:true},
    {id:"ps7",city:"LONDON · 伦敦泰晤士",desc:"大本钟烟雨伞下并肩漫步通行章",stamped:false},
    {id:"ps8",city:"MALDIVES · 珊瑚私岛",desc:"水上别墅玻璃海与海底烛光晚宴章",stamped:false},
    {id:"ps9",city:"VENICE · 威尼斯叹息桥",desc:"贡多拉穿过叹息桥日落亲吻传说章",stamped:false},
    {id:"ps10",city:"SANTORINI · 爱琴海蓝顶",desc:"悬崖白房子纯白海风落日纪念戳",stamped:false},
    {id:"ps11",city:"VIENNA · 维也纳金色大厅",desc:"古典交响乐与皇室丝绒包厢签注",stamped:false},
    {id:"ps12",city:"ROVANIE · 芬兰北极圈",desc:"跨越北极圈66°33′双人极地证书章",stamped:false}
  ];

  const MEDALS = [
    {id:"md1",icon:"💘",name:"一眼万年·初遇心动",desc:"在万千人海里精准锁定彼此的第一秒",lit:true},
    {id:"md2",icon:"🌙",name:"彻夜长谈·连麦破晓",desc:"煲电话粥舍不得挂断一直聊到窗外天亮",lit:true},
    {id:"md3",icon:"🍋",name:"特级醋王·护食认证",desc:"成功引发某人醋意值飙破95%并当场护短",lit:true},
    {id:"md4",icon:"✈️",name:"山海无阻·双向奔赴",desc:"跨越整座城市或山海只为见对方一面",lit:true},
    {id:"md5",icon:"👔",name:"领地渗透·偷穿衬衫",desc:"光明正大霸占他的衣帽间与随身外套",lit:false},
    {id:"md6",icon:"🍳",name:"专属饲主·抓住脾胃",desc:"记住全部忌口，亲手下厨投喂超过10次",lit:false},
    {id:"md7",icon:"🕵️",name:"火眼金睛·掉马抓包",desc:"剥开他所有伪装与嘴硬，抓获暗恋铁证",lit:false},
    {id:"md8",icon:"❄️",name:"初雪契约·白头之约",desc:"一起淋过冬天的第一场雪并许下愿望",lit:false},
    {id:"md9",icon:"🔑",name:"最高权限·密码唯一",desc:"全面接管他的门锁、副卡与保险柜密码",lit:true},
    {id:"md10",icon:"🐱",name:"猫狗双全·温馨主宅",desc:"在属于两个人的家里拥抱每一个清晨",lit:false},
    {id:"md11",icon:"💎",name:"传世偏爱·非卖孤品",desc:"成为他人生里无条件置顶的唯一例外",lit:true},
    {id:"md12",icon:"♾️",name:"莫比乌斯·岁岁年年",desc:"解锁恋爱100件清单终极永恒成就",lit:false}
  ];

  const CAPSULES = D.capsules || [
    {id:"cp1",tag:"封存于 · 刚心动却嘴硬的那个深夜",title:"⏳ 01号时间胶囊 ·《当时没敢发出去的暗恋自白》",open:false,body:`“写下这封信的时候你大概还不知道，每次装作顺路偶遇其实都在街角等了你很久。怕太急吓跑你，只能一点点收紧网……等哪天你拆开这枚胶囊，我应该已经如愿以偿牵住你的手了吧。 —— ${cName}”`},
    {id:"cp2",tag:"封存于 · 瞒着你藏马甲/筹备惊喜那晚",title:"⏳ 02号时间胶囊 ·《关于身份与底牌的坦白信》",open:false,body:`“如果有一天你发现了我瞒着你的事，别生闷气不理我。不是想骗你，只是贪恋你不看任何头衔、纯粹只对我这个人撒娇的眼神。无论我有多少层身份，所有底牌的受益人从始至终只有 ${uName} 一个。”`},
    {id:"cp3",tag:"封存于 · 备给未来某次吵架时拆阅",title:"⏳ 03号时间胶囊 ·《吵架自动认错紧急预案》",open:false,body:`“既然你打开了这封信，说明现在的我可能惹你不高兴了。先替未来的混蛋自己向我家小朋友赔罪——不管吵什么，肯定是我态度不好。拿着这封信来找我，我无条件先抱紧你低头认错。”`},
    {id:"cp4",tag:"封存于 · 第一次看你在我身边睡着时",title:"⏳ 04号时间胶囊 ·《凌晨三点半的偷看记录》",open:false,body:`“刚才你翻了个身把小脸埋进我胸口蹭了蹭。以前觉得一个人过一辈子也挺清静，直到这间屋子里有了你的呼吸声，我才突然开始贪心长命百岁。”`},
    {id:"cp5",tag:"封存于 · 致十年后的我们",title:"⏳ 05号时间胶囊 ·《写给十年后老婆的信》",open:false,body:`“十年后的 ${uName}：不知道那时候你还喜不喜欢赖床、手脚冬天还凉不凉。但可以笃定的是，十年后的我一定比今晚还要爱你十倍。回头看看，我肯定就在你身边。”`}
  ];

  const st = {dark:false, tab:"scratch", cat:"all", newWishTxt:"", newCapTitle:"", newCapBody:""};

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p32-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p32-light{background:#FBF8F3;color:#241D17}.p32-dark{background:#13100E;color:#F7EFE4}.p32-hero{border-radius:20px;padding:14px 15px;margin-bottom:10px;background:linear-gradient(135deg,#2B2118 0%,#463322 55%,#2E1F1C 100%);color:#F9E8CC;border:1px solid #785A3A;box-shadow:0 8px 22px rgba(40,25,10,.18)}.p32-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p32-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px}.p32-tab{padding:8px 2px;border-radius:10px;text-align:center;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap}.p32-light .p32-tab{background:#EFE7DA;color:#63523E}.p32-light .p32-tab.on{background:#38281B;color:#F5D08A}.p32-dark .p32-tab{background:#221C17;color:#A69888}.p32-dark .p32-tab.on{background:#D9A048;color:#140E08}.p32-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.p32-scard{border-radius:15px;min-height:126px;position:relative;overflow:hidden;cursor:pointer;user-select:none;border:1.5px solid #E2C89B;box-shadow:0 4px 12px rgba(180,140,70,.1)}.p32-light .p32-scard{background:#FFFDF9}.p32-dark .p32-scard{background:#1F1A16;border-color:#4A3A28}.p32-foil{position:absolute;inset:0;background:linear-gradient(135deg,#D4AF37 0%,#F9E29C 35%,#C59B27 68%,#F3D47C 100%);color:#3D2908;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;text-align:center;transition:opacity .35s,transform .35s}.p32-stamp{display:inline-block;padding:2px 8px;border-radius:6px;border:2px solid #E11D48;color:#E11D48;font-size:10px;font-weight:900;transform:rotate(-8deg);background:rgba(225,29,72,.08)}.p32-card{border-radius:16px;padding:13px;margin-bottom:10px}.p32-light .p32-card{background:#FFF;border:1px solid #EAE0D0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p32-dark .p32-card{background:#1C1714;border:1px solid #362B22}.p32-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(190,155,100,.45);font-size:12px;outline:none;background:#FFF;color:#111}.p32-dark .p32-inp{background:#120E0C;color:#EEE;border-color:#4A3A28}.p32-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11px;cursor:pointer;white-space:nowrap}`;

  window.APP32 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;draw();},
    setCat(c){st.cat=c;draw();},
    silentInput(k,v){st[k]=v;},
    handleCardClick(id){
      const c=CARDS.find(x=>x.id===id);if(!c)return;
      if(!c.scratched){c.scratched=true;P.vibrate(20);P.playTone(760,"sine",0.06,0.05);P.toast("🪙 金箔已丝滑刮开！再点一下加盖『🐾承诺必达章』");P.log(`刮开了恋爱愿望金箔卡 #${c.no}：【${c.wish}】`,true);}
      else if(!c.stamped){c.stamped=true;P.vibrate(32);P.playTrack("clink");P.burst("🐾","rise",12);P.toast(`🐾 咔哒！${cName} 已按上承诺必达印章！`);P.log(`在刮开的愿望卡【${c.wish}】上逼${cName}加盖了『🐾承诺必达章』，督促他限期兑现！`);}
      draw();
    },
    scratchTouch(id){const c=CARDS.find(x=>x.id===id);if(c&&!c.scratched){c.scratched=true;P.vibrate(15);draw();}},
    scratchAll(reset){CARDS.forEach(c=>{c.scratched=!reset;if(reset)c.stamped=false;});P.vibrate(35);if(!reset){P.playTrack("synth");P.burst("🪙","rise",16);P.log(`一口气刮开了全部 ${CARDS.length} 张恋爱愿望金箔刮刮卡交给${cName}过目`);}draw();},
    stampPassport(id){const p=PASSPORTS.find(x=>x.id===id);if(!p)return;p.stamped=!p.stamped;P.vibrate(28);P.playTrack("clink");if(p.stamped){P.burst("🛂","rise",12);P.log(`在环球恋爱护照上与${cName}一起盖下了【${p.city}（${p.desc}）】专属海关红戳`);}draw();},
    toggleMedal(id){const m=MEDALS.find(x=>x.id===id);if(!m)return;m.lit=!m.lit;P.vibrate(20);if(m.lit){P.burst("🏆","rise",10);P.log(`点亮解锁了双人恋爱成就勋章：【${m.name}】`,true);}draw();},
    openCapsule(id){const cp=CAPSULES.find(x=>x.id===id);if(!cp)return;cp.open=!cp.open;P.vibrate(28);P.playTrack("heartbeat");if(cp.open){P.burst("⏳","rise",12);P.log(`拆阅了${cName}提前封存的跨时空信件胶囊：【${cp.title}】`);}draw();},
    buryCapsule(){const t=(st.newCapTitle||"").trim(), b=(st.newCapBody||"").trim();if(!b){P.toast("请先写下胶囊信件内容");return;}CAPSULES.unshift({id:"cp"+Date.now(),tag:`由 ${uName} 刚刚亲手火漆封存`,title:"⏳ 新埋下的胶囊 ·《"+(t||"写给未来的悄悄话")+"》",open:true,body:`“${b}” —— 封存人：${uName}`});st.newCapTitle="";st.newCapBody="";P.vibrate(30);P.burst("💌","rise",12);P.log(`亲手写下一封跨时空信件埋入时间胶囊给${cName}：“${b}”`);draw();},
    addWishCard(){const v=(st.newWishTxt||"").trim();if(!v){P.toast("请输入愿望内容");return;}const no=String(CARDS.length+1).padStart(2,"0");CARDS.unshift({id:"kn"+Date.now(),cat:st.cat==="all"?"daily":st.cat,no,wish:v,scratched:false,stamped:false});st.newWishTxt="";st.tab="scratch";P.vibrate(25);P.log(`亲手制作了一张覆盖着24K金箔涂层的专属愿望刮刮卡（底层心愿：“${v}”）递给${cName}刮开`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#13100E":"#FBF8F3";
    const scratchedCnt=CARDS.filter(x=>x.scratched).length, stampedCnt=CARDS.filter(x=>x.stamped).length;
    let body="";
    if(st.tab==="scratch"){
      const list=CARDS.filter(c=>st.cat==="all"||c.cat===st.cat);
      body=`<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:8px">${[{k:"all",t:"全部(28)"},{k:"daily",t:"🌸日常"},{k:"travel",t:"✈️环球"},{k:"night",t:"🔥午夜"},{k:"life",t:"🌟终生"}].map(ct=>`<div onclick="APP32.setCat('${ct.k}')" style="padding:6px 2px;border-radius:8px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;background:${st.cat===ct.k?'#D9A048':'rgba(180,150,100,.16)'};color:${st.cat===ct.k?'#111':'inherit'}">${ct.t}</div>`).join("")}</div><div style="display:flex;gap:7px;margin-bottom:10px"><button class="p32-btn" onclick="APP32.scratchAll(false)" style="flex:1;background:linear-gradient(135deg,#D4AF37,#A67C1E);color:#111">🪙 一键全刮开金箔</button><button class="p32-btn" onclick="APP32.scratchAll(true)" style="padding:8px 12px;background:rgba(150,140,120,.2);color:inherit">🔄 重置涂层</button></div><div class="p32-grid">${list.map(c=>`<div class="p32-scard" onclick="APP32.handleCardClick('${c.id}')" ontouchmove="APP32.scratchTouch('${c.id}')"><div style="padding:11px;display:flex;flex-direction:column;justify-content:space-between;min-height:104px"><div class="p32-row"><span style="font-size:10px;font-weight:900;color:#B45309">WISH #${c.no}</span>${c.stamped?`<span class="p32-stamp">🐾 承诺必达</span>`:`<span style="font-size:9.5px;color:#E11D48;font-weight:800">点此盖章</span>`}</div><div style="font-size:12px;font-weight:800;line-height:1.4;margin:6px 0">${c.wish}</div><div style="font-size:9.5px;opacity:.65">${c.stamped?`✓ ${cName}已盖章生效`:"已刮开 · 再点一下盖必达章"}</div></div>${!c.scratched?`<div class="p32-foil"><div style="font-size:20px;margin-bottom:3px">🪙</div><div style="font-size:11.5px;font-weight:900">NO.${c.no} 24K金箔愿望卡</div><div style="font-size:9.5px;opacity:.8;margin-top:2px">手指划过或点击刮开涂层</div></div>`:""}</div>`).join("")}</div>`;
    } else if(st.tab==="passport"){
      body=`<div class="p32-card" style="background:linear-gradient(135deg,#172554,#1E3A8A);color:#FEF3C7;border:1px solid #D97706"><div class="p32-row"><b style="font-size:13px">🛂 LOVE PASSPORT · 环球恋爱联合签证护照</b><span style="font-size:11px;color:#FDE047">已盖戳 ${PASSPORTS.filter(x=>x.stamped).length}/12 城</span></div><div style="font-size:11px;opacity:.85;margin-top:4px">持照人：${uName} & ${cName} ｜ 有效期：生生世世永久免签</div></div><div class="p32-grid">${PASSPORTS.map(p=>`<div class="p32-card" style="margin-bottom:0;cursor:pointer;position:relative;border:1.5px solid ${p.stamped?'#E11D48':'rgba(180,150,100,.25)'}" onclick="APP32.stampPassport('${p.id}')"><div style="font-size:12px;font-weight:900;margin-bottom:3px">${p.city}</div><div style="font-size:10.5px;opacity:.75;line-height:1.35;margin-bottom:8px">${p.desc}</div>${p.stamped?`<div class="p32-stamp">🛂 IMMIGRATION · 已入境盖戳</div>`:`<div style="font-size:10px;color:#B45309;font-weight:800">○ 点击加盖红色海关戳</div>`}</div>`).join("")}</div>`;
    } else if(st.tab==="medal"){
      body=`<div class="p32-grid">${MEDALS.map(m=>`<div class="p32-card" style="margin-bottom:0;cursor:pointer;opacity:${m.lit?1:.55};border:1.5px solid ${m.lit?'#D9A048':'transparent'}" onclick="APP32.toggleMedal('${m.id}')"><div class="p32-row" style="margin-bottom:4px"><span style="font-size:24px">${m.icon}</span><span style="font-size:10px;font-weight:800;color:${m.lit?'#D97706':'#888'}">${m.lit?"★ 已解锁":"待点亮"}</span></div><div style="font-size:12.5px;font-weight:900;margin-bottom:3px">${m.name}</div><div style="font-size:10.5px;opacity:.75;line-height:1.35">${m.desc}</div></div>`).join("")}</div>`;
    } else if(st.tab==="capsule"){
      body=`<div class="p32-card"><b style="font-size:12.5px;display:block;margin-bottom:6px">💌 亲手埋下一枚新的跨时空信件胶囊：</b><input class="p32-inp" style="margin-bottom:6px" placeholder="胶囊标题（如：留给明年纪念日拆开）..." value="${st.newCapTitle}" oninput="APP32.silentInput('newCapTitle',this.value)"><div style="display:flex;gap:6px"><input class="p32-inp" placeholder="写下封存进时间胶囊的话..." value="${st.newCapBody}" oninput="APP32.silentInput('newCapBody',this.value)"><button class="p32-btn" onclick="APP32.buryCapsule()" style="background:#38281B;color:#F5D08A">火漆埋藏</button></div></div>${CAPSULES.map(cp=>`<div class="p32-card" style="cursor:pointer;border-left:4px solid #D9A048" onclick="APP32.openCapsule('${cp.id}')"><div class="p32-row" style="margin-bottom:4px"><b style="font-size:12.5px">${cp.title}</b><span style="font-size:10.5px;color:#B45309;font-weight:800;white-space:nowrap">${cp.open?"▲ 收起":"🕯️ 拆火漆阅读"}</span></div><div style="font-size:10.5px;opacity:.68;margin-bottom:5px">${cp.tag}</div>${cp.open?`<div style="padding:10px;border-radius:10px;background:rgba(217,160,72,.12);font-size:12px;line-height:1.6;margin-top:6px">${cp.body}</div>`:""}</div>`).join("")}`;
    } else {
      body=`<div class="p32-card"><b style="font-size:13px;display:block;margin-bottom:6px">✍️ 亲手DIY制作一张 24K 金箔愿望刮刮卡：</b><div style="font-size:11.5px;opacity:.75;margin-bottom:10px">输入你的任意秘密愿望，系统会自动覆上金箔涂层插入卡池第1张，你可以拿给 ${cName} 亲手刮开盖章！</div><input class="p32-inp" style="margin-bottom:10px" placeholder="输入愿望内容..." value="${st.newWishTxt}" oninput="APP32.silentInput('newWishTxt',this.value)"><button class="p32-btn" onclick="APP32.addWishCard()" style="width:100%;padding:11px;background:linear-gradient(135deg,#D4AF37,#A67C1E);color:#111;font-size:12.5px">🪙 覆上24K金箔涂层 · 生成新刮刮卡！</button></div>`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p32-wrap ${st.dark?'p32-dark':'p32-light'}"><div class="p32-hero"><div class="p32-row"><span style="font-size:12px;font-weight:900;color:#F5D08A">🪙 LOVE BUCKET ULTRA · 恋爱100件金箔刮刮乐与时间胶囊</span><button onclick="APP32.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #F5D08A;background:transparent;color:#F5D08A;font-size:10.5px;cursor:pointer">${st.dark?"☀️暖米金":"🌙黑金夜"}</button></div><div class="p32-row" style="margin-top:8px;font-size:11.5px"><span>已刮开金箔：<b>${scratchedCnt}/${CARDS.length}</b> 张</span><span style="color:#FDE047;font-weight:800">🐾 已盖必达章：${stampedCnt} 张</span></div></div><div class="p32-tabs"><div class="p32-tab ${st.tab==='scratch'?'on':''}" onclick="APP32.setTab('scratch')">🪙 刮刮卡(${CARDS.length})</div><div class="p32-tab ${st.tab==='passport'?'on':''}" onclick="APP32.setTab('passport')">🛂 护照(12城)</div><div class="p32-tab ${st.tab==='medal'?'on':''}" onclick="APP32.setTab('medal')">🏆 勋章(12枚)</div><div class="p32-tab ${st.tab==='capsule'?'on':''}" onclick="APP32.setTab('capsule')">⏳ 胶囊(${CAPSULES.length})</div><div class="p32-tab ${st.tab==='add'?'on':''}" onclick="APP32.setTab('add')">✍️ 新增制卡</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V6[33] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const cLoc = D.charCity || "顶层工作室", uLoc = D.userCity || "私宅卧室";

  const BOMBS = [
    {e:"❤️",name:"满屏爱心雨",dir:"fall",reply:`手机屏幕突然被你的红心淹没，${cName} 停下手头的事低笑秒回：“收到十万伏特想念了，我也想你。”`},
    {e:"🐾",name:"踩满猫爪印",dir:"rise",reply:"他看着满屏幕乱踩的小猫梅花印，眼底浮起笑意：“哪来的小猫隔着地图在我头上踩奶？”"},
    {e:"💩",name:"恶搞丢便便",dir:"fall",reply:"啪叽一颗便便砸在他头像上！他秒发来一个无奈敲头的表情：“皮痒了？等见面看我怎么收拾你。”"},
    {e:"💋",name:"狂亲红唇印",dir:"rise",reply:"满屏红唇印盖在他定位头像上，他耳根微热秒回：“隔着屏幕亲不够，记账上留着见面连本带利讨回来。”"},
    {e:"🚫",name:"禁冰美式封条",dir:"fall",reply:"一道大大的禁令封条贴在他地图坐标上！他乖乖拍了张手边的温水杯自证清白：“遵命，今天一口冰的没碰。”"},
    {e:"❄️",name:"手冷求捂预警",dir:"fall",reply:"收到你的手冷警报，他立刻给你点了热饮闪送并打来语音：“怎么又手凉？快把手揣进被窝里。”"},
    {e:"🌹",name:"浪漫玫瑰海",dir:"fall",reply:"漫天红玫瑰花瓣飘落，他截图保存了这张同框地图：“花收到了，回礼已经在送去你家路上了。”"},
    {e:"🎨",name:"泼彩虹颜料",dir:"rise",reply:"五颜六色的颜料糊满他的雷达屏，他宠溺纵容：“随便画，我的主页本来就是你的涂鸦板。”"},
    {e:"⚡",name:"十万伏催回电",dir:"fall",reply:"手机嗡嗡强震三秒！刚开完会的他秒切出来回消息：“在呢在呢，刚散会第一秒就看你了。”"},
    {e:"🧋",name:"隔空投喂奶茶",dir:"rise",reply:"“谢谢我家小朋友的电子奶茶，甜度满分。”"},
    {e:"🍋",name:"酸溜溜柠檬雨",dir:"fall",reply:"满屏柠檬砸下来，他立刻警觉打来电话哄人：“谁惹我们家小醋包不高兴了？我马上报备行程。”"},
    {e:"🔥",name:"深夜点火苗",dir:"rise",reply:"他盯着跳动的小火苗眸色渐深：“大半夜隔着地图点火……嫌我今晚睡得太踏实？”"}
  ];

  const FOOTPRINTS = D.footprints || [
    {time:"10分钟前 ~ 现在",place:cLoc,stay:"驻留 2h 15m",speed:"0 km/h (静坐)",secret:"表面在忙正事，其实手机一直亮着你的定位页面放在手边，每隔五分钟就瞥一眼你的电量。"},
    {time:"今日 18:40",place:"高定甜品工坊 / 私房买手店",stay:"停留 22 分钟",speed:"驱车绕行",secret:"明明跟他工作路线完全反方向，特意绕了二十公里去取提前给你预定的限定礼盒。"},
    {time:"今日 15:10",place:"苏富比私洽中心 / 顶奢珠宝专柜",stay:"停留 48 分钟",speed:"步行慢逛",secret:"在私人珠宝室核对了戒托内圈的激光刻字细节，全程保密未带助理。"},
    {time:"今日 12:30",place:"私人健身馆",stay:"停留 1h 05m",speed:"高心率运动",secret:"练完顺手拍了两张腹肌照想发给你，纠结了三分钟又害羞删进了回收站。"},
    {time:"今日 09:00",place:"集团总部顶层会议室",stay:"停留 3h",speed:"静止",secret:"跨国早会期间收到你起床发表情包，当着一屋子高管的面嘴角没压住笑了一下。"},
    {time:"凌晨 02:15",place:`${uLoc.split("·").at(0)} 街角暗处 / 露台望你方向`,stay:"停留 40 分钟",speed:"熄火静候",secret:"深夜睡不着看着你的城市方向吹了会儿风，确认你定位显示在家安睡才安心。"},
    {time:"昨日 21:00",place:"恒温私人酒窖",stay:"停留 35 分钟",speed:"微醺",secret:"挑了两瓶你最喜欢的微甜桃红香槟放进专车车载冰箱备着。"},
    {time:"昨日 16:45",place:"山顶古寺 / 许愿锁桥",stay:"停留 50 分钟",speed:"徒步",secret:"向来不信神佛的人，独自去挂了一枚写着你名字平安喜乐的木牌。"}
  ];

  const AMBIENTS = [
    {id:"am1",icon:"🌧️",name:"他窗外的淅沥夜雨声",kind:"static",desc:"雨滴敲打落地窗玻璃的清冷白噪音，仿佛你就窝在他身旁的沙发里"},
    {id:"am2",icon:"🎹",name:"他随手弹奏的深夜钢琴音",kind:"musicbox",desc:"安静房间里断断续续流淌出的温柔即兴琴声"},
    {id:"am3",icon:"🫁",name:"贴近枕畔的绵长低沉呼吸",kind:"breath",desc:"戴上耳机如同把耳朵贴在他温热起伏的胸口听他呼吸"},
    {id:"am4",icon:"💓",name:"68 BPM 沉稳安心心跳声",kind:"heartbeat",desc:"规律有力的心跳共振，专治一切深夜失眠与不安"},
    {id:"am5",icon:"🥃",name:"水晶杯老冰球清脆碰撞声",kind:"clink",desc:"微醺夜他在吧台轻轻晃动威士忌冰球的悦耳轻响"},
    {id:"am6",icon:"💿",name:"复古黑胶唱针温暖底噪",kind:"vinyl",desc:"老唱片缓缓旋转的沙沙声与慵懒爵士尾韵"}
  ];

  const CARES = [
    {icon:"🩹",title:"远程给他手腕贴一枚发热护腕贴",msg:`已提醒 ${cName} 阴雨天护好手腕，他秒拍了贴好热敷贴的手腕给你验收！`},
    {icon:"🍵",title:"强制锁屏提醒：立刻去喝55°C温水",msg:"他的手机弹出全屏霸屏提醒，乖乖起身去倒了一杯温热养生茶。"},
    {icon:"🧥",title:"降温预警：出门必须穿厚羊绒大衣",msg:"他站在衣帽间镜前穿好黑色长款大衣拍给你看：“遵命，裹严实了。”"},
    {icon:"🔋",title:"低电量警告：不准失联快去充电！",msg:"哪怕他还有88%的电也立刻插上了充电线：“随时保持满电待命，绝不让你找不到我。”"},
    {icon:"🛌",title:"熬夜红牌警告：10分钟内滚去睡觉",msg:"他合上电脑关掉书房灯：“收到红牌，这就回床上抱着你的枕头睡。”"},
    {icon:"🍲",title:"按时吃饭监督卡：拍今晚吃了什么",msg:"他老老实实拍了面前的晚餐发过来求夸奖。"}
  ];

  const st = {
    dark:false, tab:"map", distKm:D.initDistKm!==undefined?D.initDistKm:890,
    uBat:86, cBat:92, cBpm:76, bumpMode:false,
    lastBombTxt:"📡 双人实时加密卫星定位已锁定 · 点击下方特效胶囊可满屏轰炸他的屏幕！",
    playingAmb:null, fenceWork:true, fenceNight:true,
    fenceLog:"🛡️ 电子围栏守护正常：他今晚老老实实待在安全区，未踏入任何酒吧夜店半步。"
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p33-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p33-light{background:#F2F7FA;color:#14202E}.p33-dark{background:#0B111A;color:#EAF2FA}.p33-mapbox{border-radius:20px;padding:14px;margin-bottom:10px;background:radial-gradient(circle at 50% 45%,rgba(56,189,248,.22),transparent 72%),linear-gradient(145deg,#0F172A,#1E293B);color:#F8FAFC;border:1.5px solid #334155;box-shadow:0 8px 24px rgba(10,20,40,.22);position:relative;overflow:hidden}.p33-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p33-radar{height:152px;border-radius:14px;margin:10px 0;position:relative;overflow:hidden;background:repeating-linear-gradient(0deg,rgba(148,163,184,.07) 0 1px,transparent 1px 24px),repeating-linear-gradient(90deg,rgba(148,163,184,.07) 0 1px,transparent 1px 24px),radial-gradient(circle,#1E3A5F 0%,#0B1322 80%);border:1px solid rgba(56,189,248,.3)}.p33-node{position:absolute;top:52%;transform:translate(-50%,-50%);padding:6px 10px;border-radius:14px;font-size:10.5px;font-weight:800;white-space:nowrap;transition:all .55s cubic-bezier(.34,1.56,.64,1);box-shadow:0 4px 14px rgba(0,0,0,.35)}.p33-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px}.p33-tab{padding:8px 2px;border-radius:10px;text-align:center;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap}.p33-light .p33-tab{background:#E1ECF6;color:#475569}.p33-light .p33-tab.on{background:#0F172A;color:#38BDF8}.p33-dark .p33-tab{background:#162030;color:#94A3B8}.p33-dark .p33-tab.on{background:#38BDF8;color:#08121E}.p33-card{border-radius:16px;padding:13px;margin-bottom:10px}.p33-light .p33-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p33-dark .p33-card{background:#141E2E;border:1px solid #25354D}.p33-bombs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.p33-bbtn{padding:8px 4px;border-radius:11px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;border:1px solid rgba(56,189,248,.28);background:rgba(56,189,248,.07)}.p33-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11px;cursor:pointer;white-space:nowrap}`;

  window.APP33 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;draw();},
    setDist(km){
      st.distKm=km;st.bumpMode=(km===0);
      if(km===0){st.cBpm=138;P.vibrate(45);P.playTrack("heartbeat");P.burst("💥","rise",18);st.lastBombTxt=`💥 0.0m 奔现贴贴碰撞触发！双人定位头像彻底重叠爆出满屏星火，一抬头 ${cName} 已经站在你面前张开双臂！`;P.log(`在实时定位雷达上看着与${cName}的距离缩减至 0.0m 重叠碰撞，当场奔现扑进他怀里！`);}
      else{st.cBpm=88;P.vibrate(15);}
      draw();
    },
    fireBomb(idx){const b=BOMBS.at(idx);if(!b)return;st.cBpm=Math.min(145,st.cBpm+8);P.vibrate(28);P.playTone(680+idx*25,"sine",0.07,0.05);P.burst(b.e,b.dir,16);st.lastBombTxt=`${b.e} 【${b.name}已轰炸送达】${b.reply}`;P.log(`在位置共享雷达里对着${cName}的头像连续狂丢满屏【${b.e}${b.name}】特效轰炸他——${b.reply}`);draw();},
    catchFoot(idx){const f=FOOTPRINTS.at(idx);if(!f)return;P.vibrate(22);P.burst("🕵️","rise",10);P.log(`翻看24h足迹时间轴抓包了${cName}于【${f.time}】在【${f.place}（${f.stay}）】的秘密行程：${f.secret}`);},
    playAmb(id,kind,name){if(st.playingAmb===id){st.playingAmb=null;P.stopAudio();}else{st.playingAmb=id;P.vibrate(18);P.playTrack(kind);P.log(`打开双城实时环境声景同频舱，戴上耳机静静收听${cName}那边的【${name}】`,true);}draw();},
    sendCare(idx){const c=CARES.at(idx);if(!c)return;P.vibrate(25);P.playTrack("clink");P.burst(c.icon,"rise",12);st.lastBombTxt=`${c.icon} ${c.msg}`;P.log(`通过双城气象与状态台向${cName}发送了远程照料指令：【${c.title}】——${c.msg}`);draw();},
    toggleFence(k){st[k]=!st[k];P.vibrate(15);st.fenceLog=st.fenceWork&&st.fenceNight?"🛡️ 最高级别电子围栏全开：他只要离开工作室或靠近娱乐场所100米立即向你手机拉响警报！":"🔔 电子围栏提醒已更新。";draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#0B111A":"#F2F7FA";
    const uLeft=st.bumpMode?46:(st.distKm<=5?35:22), cLeft=st.bumpMode?54:(st.distKm<=5?65:78);
    const mapHero=`<div class="p33-mapbox"><div class="p33-row"><span style="font-size:12px;font-weight:900;color:#38BDF8">🗺️ ZENLY ULTRA · 实时位置共享与同频雷达</span><button onclick="APP33.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #38BDF8;background:transparent;color:#38BDF8;font-size:10px;cursor:pointer">${st.dark?"☀️浅昼":"🌙暗夜"}</button></div><div class="p33-radar"><svg width="100%" height="100%" style="position:absolute;inset:0"><line x1="${uLeft}%" y1="52%" x2="${cLeft}%" y2="52%" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="5,5"/></svg><div style="position:absolute;top:10px;left:50%;transform:translateX(-50%);padding:3px 11px;border-radius:99px;background:rgba(15,23,42,.85);border:1px solid #38BDF8;font-size:11px;font-weight:900;color:#FDE047;white-space:nowrap">${st.bumpMode?"💥 0.0m 零距离奔现贴贴中！":`✈️ 实时直线距离 ${st.distKm} km`}</div><div class="p33-node" style="left:${uLeft}%;background:#EC4899;color:#FFF">🦢 ${uName} 🔋${st.uBat}%</div><div class="p33-node" style="left:${cLeft}%;background:#38BDF8;color:#061524">🖤 ${cName} 🔋${st.cBat}% · 💓${st.cBpm}</div><div style="position:absolute;bottom:7px;left:10px;right:10px;display:flex;justify-content:space-between;font-size:9.5px;opacity:.8"><span>📍 我：${uLoc}</span><span>📍 他：${cLoc}</span></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px"><button class="p33-btn" onclick="APP33.setDist(890)" style="padding:7px 4px;background:rgba(255,255,255,.1);color:#CBD5E1;font-size:10.5px">🌍 异地(890km)</button><button class="p33-btn" onclick="APP33.setDist(1.5)" style="padding:7px 4px;background:rgba(56,189,248,.2);color:#7DD3FC;font-size:10.5px">🚘 同城靠近(1.5km)</button><button class="p33-btn" onclick="APP33.setDist(0)" style="padding:7px 4px;background:linear-gradient(135deg,#F43F5E,#EC4899);color:#FFF;font-size:10.5px">🫂 0.0m奔现贴贴</button></div><div style="font-size:11px;color:#A7F3D0;line-height:1.45">${st.lastBombTxt}</div></div>`;

    let body="";
    if(st.tab==="map"){
      body=`<div class="p33-card"><b style="font-size:12.5px;display:block;margin-bottom:8px">💥 点击任意特效图标 · 向 ${cName} 屏幕发起满屏粒子轰炸（12种）：</b><div class="p33-bombs">${BOMBS.map((b,idx)=>`<div class="p33-bbtn" onclick="APP33.fireBomb(${idx})"><div style="font-size:20px;margin-bottom:2px">${b.e}</div><div>${b.name}</div></div>`).join("")}</div></div>`;
    } else if(st.tab==="foot"){
      body=`<div style="font-size:11px;font-weight:800;opacity:.78;margin-bottom:7px">👣 他过去 24 小时的秘密停留足迹时间轴（共8处 · 点击截图盘问他）：</div>${FOOTPRINTS.map((f,idx)=>`<div class="p33-card" style="border-left:3.5px solid #38BDF8;cursor:pointer" onclick="APP33.catchFoot(${idx})"><div class="p33-row" style="margin-bottom:3px"><b style="font-size:12px;color:#0284C7">${f.time}</b><span style="font-size:10px;padding:2px 7px;border-radius:99px;background:rgba(56,189,248,.14);color:#0284C7;font-weight:800">${f.stay} · ${f.speed}</span></div><div style="font-size:13px;font-weight:900;margin-bottom:4px">📍 ${f.place}</div><div style="font-size:11.5px;opacity:.82;line-height:1.5">🕵️ <b>轨迹破译：</b>${f.secret}</div></div>`).join("")}`;
    } else if(st.tab==="amb"){
      body=`<div class="p33-card"><b style="font-size:13px;display:block;margin-bottom:4px">🎧 双城实时环境白噪音同频监听舱（Web Audio 原生声景）</b><div style="font-size:11px;opacity:.75;margin-bottom:10px">点击任意声轨，实时收听他那边的夜雨、敲琴键与绵长呼吸声：</div>${AMBIENTS.map(a=>{const on=(st.playingAmb===a.id);return `<div onclick="APP33.playAmb('${a.id}','${a.kind}','${a.name}')" style="padding:10px 11px;border-radius:12px;margin-bottom:7px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;background:${on?'rgba(56,189,248,.15)':'rgba(148,163,184,.08)'};border:1.5px solid ${on?'#38BDF8':'transparent'}"><div><div style="font-size:12.5px;font-weight:800">${a.icon} ${a.name}</div><div style="font-size:10.5px;opacity:.75;margin-top:2px">${a.desc}</div></div><span style="padding:5px 10px;border-radius:99px;font-size:10.5px;font-weight:900;background:${on?'#38BDF8':'#0F172A'};color:${on?'#061524':'#38BDF8'};white-space:nowrap;margin-left:8px">${on?"🔊 同频中":"▶️ 监听"}</span></div>`;}).join("")}</div>`;
    } else if(st.tab==="care"){
      body=`<div class="p33-card"><div class="p33-row" style="margin-bottom:8px"><div><div style="font-size:11px;opacity:.7">他的城市气象</div><b style="font-size:13px">${D.charWeather||"夜雨 13°C"}</b></div><div style="font-size:18px">⇄</div><div style="text-align:right"><div style="font-size:11px;opacity:.7">我的城市气象</div><b style="font-size:13px">${D.userWeather||"微风 18°C"}</b></div></div><b style="font-size:12px;display:block;margin-bottom:7px">💌 跨空间远程贴心叮嘱 & 霸屏投送（6项）：</b>${CARES.map((c,idx)=>`<div onclick="APP33.sendCare(${idx})" style="padding:9px 11px;border-radius:11px;background:rgba(56,189,248,.08);margin-bottom:6px;cursor:pointer;display:flex;justify-content:space-between;align-items:center"><span style="font-size:12px;font-weight:800">${c.icon} ${c.title}</span><span style="font-size:11px;color:#0284C7;font-weight:900;white-space:nowrap">投送 ▸</span></div>`).join("")}</div>`;
    } else {
      body=`<div class="p33-card"><b style="font-size:13px;display:block;margin-bottom:8px">🚧 专属电子护栏越界提醒（全天候查岗雷达）：</b><div onclick="APP33.toggleFence('fenceWork')" style="padding:10px;border-radius:11px;background:rgba(16,185,129,.1);margin-bottom:7px;cursor:pointer" class="p33-row"><span>🏢 离开工作室/公司立即自动向我报备</span><b>${st.fenceWork?"✅ 已开启":"⬜ 关闭"}</b></div><div onclick="APP33.toggleFence('fenceNight')" style="padding:10px;border-radius:11px;background:rgba(244,63,94,.1);margin-bottom:9px;cursor:pointer" class="p33-row"><span>🍸 靠近酒吧/夜店100米立即拉响一级警报</span><b>${st.fenceNight?"✅ 已开启":"⬜ 关闭"}</b></div><div style="padding:9px 11px;border-radius:10px;background:#0F172A;color:#6EE7B7;font-size:11.5px;line-height:1.5">${st.fenceLog}</div></div>`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p33-wrap ${st.dark?'p33-dark':'p33-light'}">${mapHero}<div class="p33-tabs"><div class="p33-tab ${st.tab==='map'?'on':''}" onclick="APP33.setTab('map')">💥 12种轰炸</div><div class="p33-tab ${st.tab==='foot'?'on':''}" onclick="APP33.setTab('foot')">👣 24h足迹(8)</div><div class="p33-tab ${st.tab==='amb'?'on':''}" onclick="APP33.setTab('amb')">🎧 声景同频</div><div class="p33-tab ${st.tab==='care'?'on':''}" onclick="APP33.setTab('care')">🌤️ 远程叮嘱</div><div class="p33-tab ${st.tab==='fence'?'on':''}" onclick="APP33.setTab('fence')">🚧 电子护栏</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
