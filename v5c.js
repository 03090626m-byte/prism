window.PRISM_V5 = window.PRISM_V5 || {};

window.PRISM_V5[28] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const WHISKIES = D.whiskies || [
    {id:"w1",name:"1993 格兰多纳 29年 Oloroso雪莉单桶",abv:"53.4%",left:65,notes:"前调黑樱桃｜中调72%黑巧｜尾韵皮革檀香",desc:"他独自思考时最偏爱的深邃雪莉桶，瓶身贴着私人藏家编号"},
    {id:"w2",name:"山崎 18年 水楢桶单一麦芽威士忌",abv:"43.0%",left:45,notes:"前调熟透蜜桃｜中调伽罗线香｜尾韵东方水楢木",desc:"空酒瓶都舍不得扔的本命酒，配手凿浑圆老冰球清脆碰撞"},
    {id:"w3",name:"麦卡伦 1926 传世珍稀复刻典藏版",abv:"42.8%",left:90,notes:"前调无花果干｜中调肉豆蔻烘焙木｜尾韵丝绒烟熏",desc:"苏富比拍回来的镇窖之宝，留着每次纪念日陪你抿一口"},
    {id:"w4",name:"轻井泽 1960 绝版日本单一麦芽",abv:"51.5%",left:80,notes:"前调糖渍橙皮｜中调古董乌木｜尾韵悠长焦糖",desc:"全球仅存数十瓶的液体古董，琥珀色酒液挂杯如泪"},
    {id:"w5",name:"波特艾伦 Port Ellen 35年闭厂绝响",abv:"50.9%",left:55,notes:"前调海风咸鲜｜中调泥煤篝火｜尾韵甜润麦芽",desc:"凛冽迷人的艾雷岛泥煤风味，像极了他冷峻外表下的炙热"},
    {id:"w6",name:"Pappy Van Winkle 23年家族珍藏波本",abv:"47.8%",left:70,notes:"前调香草奶油｜中调枫糖浆｜尾韵烘烤橡木",desc:"甜润醇厚的顶级波本，你偷喝一口也会觉得奶香顺滑"},
    {id:"w7",name:"响 30年 24切面水晶瓶调和威士忌",abv:"43.0%",left:60,notes:"前调白桃杏脯｜中调鸢尾花蜜｜尾韵温润白檀",desc:"24切面代表一日24小时，花果香气极华美"},
    {id:"w8",name:"大摩 45年 鹿首纯银徽章典藏版",abv:"40.0%",left:85,notes:"前调血橙果酱｜中调浓缩咖啡｜尾韵甘草可可",desc:"深沉霸气的皇家鹿首瓶身，冬夜壁炉旁小酌绝配"},
    {id:"w9",name:"白州 25年 森林雪水单一麦芽",abv:"43.0%",left:50,notes:"前调青苹果薄荷｜中调森林烟熏｜尾韵清冽泉水",desc:"带着雨后松林般的清冷干净感"},
    {id:"w10",name:"拉弗格 30年 雪莉桶泥煤威士忌",abv:"48.0%",left:75,notes:"前调海盐碘酒｜中调烤杏仁｜尾韵暖甜木香",desc:"极具侵略性的重泥煤香气，一口入喉浑身发暖"}
  ];
  const WINES = D.wines || [
    {id:"v1",name:"罗曼尼·康帝 Romanée-Conti 传奇特级园",temp:"16°C 醒酒45min",notes:"枯玫瑰花瓣 · 松露 · 天鹅绒单宁",desc:"酒窖01号专属恒温格，液体红宝石"},
    {id:"v2",name:"路易王妃水晶桃红香槟 Cristal Rosé",temp:"7°C 纯银冰桶",notes:"野生覆盆子 · 粉金气泡 · 烤杏仁",desc:"你最喜欢的粉金气泡香槟，每次哄你开心必开一瓶"},
    {id:"v3",name:"帕图斯 Petrus 波尔多右岸酒王",temp:"17°C 恒温侍酒",notes:"黑莓果酱 · 丝滑黑松露 · 奶油摩卡",desc:"醇厚圆润毫无涩感，配牛排晚宴首选"},
    {id:"v4",name:"滴金酒庄 Château d'Yquem 贵腐甜白",temp:"9°C 冰镇",notes:"蜂蜜杏桃 · 焦糖布丁 · 桂花柑橘",desc:"金黄如蜜糖般香甜顺口，专门为你囤了整整一木箱"},
    {id:"v5",name:"唐培里侬 P2 二次巅峰年份香槟",temp:"8°C 冰桶",notes:"矿石烟熏 · 蜜饯柑橘 · 绵密气泡",desc:"暗夜黑金酒标，微醺夜庆功标配"},
    {id:"v6",name:"里鹏酒庄 Le Pin 车库酒传奇",temp:"16°C 醒酒",notes:"紫罗兰花香 · 樱桃白兰地 · 丝绸质感",desc:"年产仅数百箱的极罕藏品"},
    {id:"v7",name:"沙龙香槟 Salon 白中白年份孤品",temp:"8°C 冰镇",notes:"白花青柠 · 海洋矿物 · 清冽高雅",desc:"只在极好年份酿造，纯净得像初雪"},
    {id:"v8",name:"啸鹰酒庄 Screaming Eagle 膜拜赤霞珠",temp:"17°C 醒酒",notes:"黑醋栗 · 雪松木盒 · 饱满浓郁",desc:"新世界拍卖标王，后劲绵长"}
  ];
  const CIGARS = D.cigars || [
    {id:"cg1",name:"大卫杜夫 Davidoff 1mg 极细白金装",tar:"1mg 超低焦",box:"S.T.Dupont 纯银朗声烟匣",desc:"怕呛着你换成的最低焦细支，开盖有清脆悦耳的『叮』一声银器颤音"},
    {id:"cg2",name:"Sobranie 黑俄罗斯鎏金滤嘴细支",tar:"5mg 醇香",box:"黑金鳄鱼皮随身匣",desc:"黑色烟身配金色滤嘴，夹在他修长冷白的指节间极具禁欲电影感"},
    {id:"cg3",name:"莫吉托青柠薄荷冰爆珠细支",tar:"3mg 清凉爆珠",box:"磨砂银烟盒",desc:"捏碎爆珠是清凉薄荷柠檬味，接吻时带着微凉气息"},
    {id:"cg4",name:"卡斯特 Caster 5号马达加斯加香草",tar:"5mg 奶甜香草",box:"复古黄铜匣",desc:"未点燃时闻起来像香草冰淇淋，烟雾带着淡淡烘焙甜香"},
    {id:"cg5",name:"古巴高希霸 Cohiba 世纪六号手工雪茄",tar:"雪茄保湿盒",box:"西班牙雪松木保湿柜",desc:"配大马士革钢雪茄剪，浸过干邑酒香"},
    {id:"cg6",name:"白桃乌龙双爆珠限定细支",tar:"1mg 果茶香",box:"玫瑰金小扁盒",desc:"清甜水蜜桃茶香，几乎没有烟草味"},
    {id:"cg7",name:"沉水香木古法手卷细支",tar:"4mg 木质禅意",box:"紫檀木滑盖匣",desc:"点燃后如同书房焚了一炉清冷沉香"},
    {id:"cg8",name:"蓝莓冰酒爆珠微醺细支",tar:"3mg 浆果冰感",box:"暗夜蓝金属盒",desc:"微甜果酒香气，深夜露台吹风专属"}
  ];
  const CANDIES = ["🍑 水蜜桃夹心戒烟糖","🌿 强效冰川薄荷糖","🍓 草莓牛奶软糖","🍋 海盐青柠润喉糖","☕ 浓缩咖啡方糖","🍒 白兰地酒心软糖"];
  const BASES = [{name:"轩尼诗XO干邑",abv:40},{name:"山崎单一麦芽",abv:43},{name:"植物学家金酒",abv:46},{name:"灰雁伏特加",abv:40},{name:"百加得白朗姆",abv:38},{name:"绿精灵苦艾酒",abv:68},{name:"0酒精接骨木气泡底",abv:0}];
  const MIXERS = ["鲜捣水蜜桃果泥","手榨红宝石西柚汁","宇治抹茶冷萃液","大马士革玫瑰纯露","意式浓缩咖啡液","泰国椰皇鲜椰乳","蓝柑橘星空利口酒","百香果青柠酸汁"];
  const ICES = ["🧊 手凿6cm透明浑圆大冰球","❄️ 绵密碎冰雪泥(Frappe)","🪨 冰镇威士忌金属冰石(不稀释)","🔥 70°C肉桂香料温热慢煮","💧 去冰纯享(Neat)"];
  const TECHS = ["🍸 双手雪克杯暴风摇合15秒","🥄 长柄吧勺沿杯壁优雅搅拌","🌈 吧勺引流7层彩虹渐变分层","🔥 喷枪点燃方糖幽蓝火焰炙烤"];
  const GLASSES = ["🍸 马天尼三角高脚杯","🥃 巴卡拉古典重底威士忌杯","🥂 修长郁金香香槟笛杯","🔮 烟熏玻璃球形星空罩杯"];
  const GARNISH = ["迷迭香烟熏罩","24K可食用金箔","盐渍樱花与冻青提","炙烤肉桂橙片","丝绒红玫瑰花瓣","跳跳糖玫瑰盐杯边"];
  const SWEET_OPTS = [{lv:0,txt:"0分无糖"},{lv:3,txt:"3分微甜"},{lv:5,txt:"5分半糖"},{lv:7,txt:"7分标准"},{lv:10,txt:"10分全甜"}];
  const TOP_NOTES = ["西西里苦橙","冰镇佛手柑","清甜水蜜桃","高山冷雪水","黑醋栗叶","粉红胡椒"];
  const MID_NOTES = ["格拉斯夜玫瑰","大吉岭冷茶","白百合焚香","紫罗兰鸢尾","微醺干邑酒香","海盐鼠尾草"];
  const BASE_NOTES = ["珍稀沉水乌木","冷冽北非雪松","温热动物白麝香","马达加斯加香草","龙涎香琥珀","广藿香皮革"];
  const SPOTS = ["他上下滚动的性感喉结正中","他手腕内侧微凸的青筋脉搏","他微敞衬衫下的深邃锁骨窝","他敏感易红的耳后温热皮肤","他紧实分明的腹肌与人鱼线","他后颈衣领遮住的动脉处","你自己的锁骨窝(引他凑过来闻)","交叠十指相扣的掌心"];
  const GAME_POOL = {
    sweet:["🌸 微甜01：十指紧扣对视30秒，谁先眨眼或笑场谁喝半杯","🌸 微甜02：真心话——说出第一次见对方时心里的第一印象","🌸 微甜03：让他把你抱起来坐在吧台高脚凳上，亲一下额头","🌸 微甜04：用手机前置镜头贴脸拍一张微醺泛红的双人合照当壁纸","🌸 微甜05：让他用家乡话或最温柔的语气夸你三个词","🌸 微甜06：把下巴搁在他掌心里乖乖让他揉脸颊一分钟","🌸 微甜07：真心话——最近一次偷偷吃醋是因为什么小事？","🌸 微甜08：喂对方吃一颗酒渍车厘子，不准用手拿"],
    hot:["🔥 升温01：含一口刚调好的特调酒，捏住他下巴唇齿相渡喂他喝下去","🔥 升温02：罚他当场解开衬衫上面三颗扣子，任你摸锁骨与胸肌1分钟","🔥 升温03：罚他贴着你敏感的耳廓，用气音低音炮连续叫三声『老婆/宝宝』","🔥 升温04：跨坐在他大腿上，双手搂着他脖子喝完接下来这杯交杯酒","🔥 升温05：真心话——说出他最近一次对你动不轨心思的具体画面","🔥 升温06：把手伸进他微敞的衬衫下摆里，贴在他滚烫腹肌上测心跳","🔥 升温07：让他在你的锁骨或手腕内侧轻轻咬出一个浅浅的牙印盖章","🔥 升温08：摘下他的领带绑住你们两个人的手腕，10分钟内不准解开"],
    wild:["🔞 失控01：含住一小块威士忌冰球吻上他的唇，在唇舌交缠间把冰块渡过去融化","🔞 失控02：蒙上他的眼睛，用你的唇瓣依次轻吻他的眉心、鼻尖、唇角与滚动的喉结","🔞 失控03：盲品赌局——他闭眼尝你唇上的酒味猜酒名，猜错直接脱掉上身衬衫","🔞 失控04：被他单手托住后腰抱上冰凉的大理石吧台台面，双腿环住他的腰深吻两分钟","🔞 失控05：真心话——坦白他夜里做过最过分、最难以启齿的一个关于你的梦","🔞 失控06：将温热的香槟滴一滴在他锁骨窝里，由你低头亲吻舔舐干净","🔞 失控07：让他握着你的手按在他身体此刻最滚烫紧绷的地方，不准躲闪","🔞 失控08：终极微醺契约——锁死酒窖大门，今晚接下来三个小时他完全任你摆布！"]
  };

  const st = {
    dark:false, tab:"diy", uTipsy:22, cTipsy:28,
    lastToast:"🥂 恒温酒窖与量化调酒台已就绪，支持自由调配毫升数、甜度与冰球技法~",
    confiscated:{}, selCandy:CANDIES.at(0), selBaseIdx:0, baseMl:45, selMix:MIXERS.at(0), mixMl:60,
    sweetLv:5, selIce:ICES.at(0), selTech:TECHS.at(0), selGlass:GLASSES.at(0), selGar:GARNISH.at(0),
    customDrinkName:"", shakenDrink:null, topN:TOP_NOTES.at(0), midN:MID_NOTES.at(0), baseN:BASE_NOTES.at(0),
    scentConc:"EDP 浓香精(20%)", selSpot:SPOTS.at(0), customPerfName:"", perfLog:"",
    gameLv:"hot", gameRes:""
  };

  function tipsyStageTxt() {
    const m = Math.max(st.uTipsy, st.cTipsy);
    if (m >= 85) return `🔥 重度微醺失控 (${m}%)：${cName} 眼尾染上薄红，扯松领带把你死死圈在吧台与胸膛之间，呼吸滚烫得吓人！`;
    if (m >= 50) return `🍷 半醉暧昧升温 (${m}%)：他眼神明显变暗变黏，托着腮目不转睛盯着你泛红的脸颊，说话嗓音哑了八度。`;
    return `🥂 浅酌微醺怡情 (${m}%)：冰球在水晶杯中清脆打转，气氛松弛温柔。`;
  }

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p28-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p28-light{background:#F8F5F0;color:#1F1A16}.p28-dark{background:#120E0D;color:#F5ECE4}.p28-hero{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(135deg,#241816 0%,#3B2322 55%,#261B14 100%);color:#F9E8D2;border:1px solid #664538;box-shadow:0 8px 22px rgba(35,15,15,.2)}.p28-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p28-bar{height:7px;border-radius:99px;background:rgba(255,255,255,.15);overflow:hidden;margin-top:4px}.p28-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#F59E0B,#E11D48);transition:width .35s}.p28-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p28-tab{padding:8px 4px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p28-light .p28-tab{background:#EBE4D8;color:#5C4E42}.p28-light .p28-tab.on{background:#3B2322;color:#F5D08A}.p28-dark .p28-tab{background:#211917;color:#A6958B}.p28-dark .p28-tab.on{background:#D99B4E;color:#140E0A}.p28-card{border-radius:16px;padding:13px;margin-bottom:10px}.p28-light .p28-card{background:#FFF;border:1px solid #EAE0D2;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p28-dark .p28-card{background:#1C1514;border:1px solid #362825}.p28-btn{padding:8px 10px;border-radius:10px;border:none;font-weight:800;font-size:11px;cursor:pointer;white-space:nowrap}.p28-pill{display:inline-block;padding:5px 9px;border-radius:99px;font-size:10.5px;font-weight:700;margin:2px 4px 2px 0;cursor:pointer;border:1px solid rgba(180,140,100,.35);white-space:nowrap}.p28-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(180,140,100,.4);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#111}.p28-dark .p28-inp{background:#140F0E;color:#EEE;border-color:#4A352F}`;

  window.APP28 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;draw();},
    soberUp(){st.uTipsy=Math.max(0,st.uTipsy-30);st.cTipsy=Math.max(0,st.cTipsy-30);st.lastToast=`🍵 ${cName} 给你泡了一杯温热蜂蜜解酒茶，揉着你太阳穴醒酒。`;P.vibrate(15);P.toast("🍵 已喝温热蜂蜜水降低微醺值");draw();},
    pourDrink(name,mode){
      st.uTipsy=Math.min(100,st.uTipsy+(mode==="feed"?12:15));st.cTipsy=Math.min(100,st.cTipsy+(mode==="feed"?22:16));
      P.vibrate(28);P.playTrack("clink");P.burst("🥂","rise",12);
      if(mode==="feed"){st.lastToast=`💋 你抿了一口【${name}】，拽住 ${cName} 的领口仰头吻上去唇齿相渡喂给他！他喉结滚动全数咽下，反手扣紧你的后脑勺加深了这个酒香四溢的吻！`;P.log(`在传世酒窖抿了一口【${name}】，拽着${cName}的领口唇齿相渡喂给他喝（当前双人微醺度飙至 ${Math.max(st.uTipsy,st.cTipsy)}%）`);}
      else{st.lastToast=`🥂 叮——水晶杯清脆相碰！你与 ${cName} 共饮了一杯【${name}】，微醺暖意顺着喉咙漫开。`;P.log(`在酒窖吧台与${cName}碰杯共饮【${name}】（双人微醺值升至 ${Math.max(st.uTipsy,st.cTipsy)}%）`);}
      draw();
    },
    setCandy(c){st.selCandy=c;draw();},
    cigarAct(id,name,type){
      P.vibrate(25);
      if(type==="confiscate"){st.confiscated[id]=true;P.playTrack("clink");P.burst("🍬","rise",10);st.lastToast=`🍬 你一把没收他指间的【${name}】，剥了一颗【${st.selCandy}】塞进他嘴里！他舌尖顶了顶糖块失笑：“行，老婆管得严，吃糖就吃糖。”`;P.log(`霸道没收了${cName}的【${name}】，往他嘴里塞了一颗【${st.selCandy}】逼他戒烟`);}
      else if(type==="cut"){P.playTone(720,"sine",0.06,0.05);st.lastToast=`✂️ 你拿起大马士革钢雪茄剪，认真帮他剪开【${name}】封帽并浸了一滴干邑酒香递到他唇边。`;P.log(`在酒窖亲手用雪茄剪替${cName}剪好【${name}】并蘸上干邑酒香递到他唇边`);}
      else{P.playTone(880,"triangle",0.08,0.06);P.burst("🔥","rise",10);st.lastToast=`🔥 叮——纯银朗声打火机清脆弹开幽蓝火苗，他单手拢火低头凑近，隔着袅袅薄雾抬眸看你，性张力拉满！`;P.log(`在微醺吧台把玩${cName}的S.T.Dupont纯银打火机，听着清脆叮声看他单手拢火低头凑近`);}
      draw();
    },
    setDiy(k,v){st[k]=v;P.vibrate(10);draw();},
    shakeCocktail(){
      const bObj=BASES[st.selBaseIdx]||BASES.at(0), totalMl=st.baseMl+st.mixMl;
      const calcAbv=totalMl>0?((bObj.abv*st.baseMl)/totalMl).toFixed(1):"0.0";
      const cname=st.customDrinkName.trim()||`『今夜微醺·${st.selMix.slice(0,4)}特调』`;
      const ratioStr=`[${bObj.name} ${st.baseMl}ml + ${st.selMix} ${st.mixMl}ml | 甜度:${st.sweetLv}分 | ${st.selIce} | ${st.selTech} | ${st.selGlass} | 点缀:${st.selGar}]`;
      st.shakenDrink={name:cname,abv:calcAbv,ratio:ratioStr};
      P.vibrate(35);P.playTrack("clink");P.burst("🍸","rise",14);
      P.toast(`🍸 摇合完毕！酒精度 ${calcAbv}% 特调已出杯！`);
      P.log(`在DIY摇酒台严格按配比摇制了专属特调【${cname}（实测酒精度${calcAbv}%）】——详细配方：${ratioStr}`);draw();
    },
    applyPerfume(){
      const pName=st.customPerfName.trim()||`『私定孤品·${st.topN.slice(2,4)}${st.midN.slice(2,4)}』`;
      const formula=`前调:${st.topN} × 中调:${st.midN} × 后调:${st.baseN} (${st.scentConc})`;
      st.perfLog=`✨ 你亲手按黄金比例调配出【${pName}（${formula}）】，用温热指腹蘸取香精缓慢涂抹在【${st.selSpot}】。随着他的脉搏跳动与体温蒸腾，尾调的木质麝香彻底引爆荷尔蒙，${cName} 眼神晦暗一把扣住你的手腕按在胸口：“调了这种催情香往我身上抹……今晚别想睡了。”`;
      P.vibrate(30);P.playTrack("breath");P.burst("✨","rise",12);
      P.toast(`✨ 已将自调香【${pName}】涂抹于${st.selSpot}！`);
      P.log(`在调香实验室亲手调制了三调香水【${pName}（${formula}）】，并涂抹在${cName}的【${st.selSpot}】上——${st.perfLog}`);draw();
    },
    playGame(type){
      const pool=GAME_POOL[st.gameLv]||GAME_POOL.hot, pick=pool[Math.floor(Math.random()*pool.length)];
      st.uTipsy=Math.min(100,st.uTipsy+8);st.cTipsy=Math.min(100,st.cTipsy+12);
      P.vibrate(35);P.playTrack("synth");P.burst("🎲","rise",14);
      if(type==="wheel"||type==="card"){
        st.gameRes=pick;P.toast("🎯 酒令已锁定！愿赌服输不许赖账！");
        P.log(`在微醺吧台玩【${type==='wheel'?'微醺酒令转盘':'盲抽真心话大冒险卡牌'}（${st.gameLv}档）】，抽中指令：【${pick}】，当场要求${cName}执行`);
      } else if(type==="ice"){
        const sec=Math.floor(25+Math.random()*35);
        st.gameRes=`🧊 嘴对嘴传冰球挑战（坚持了 ${sec} 秒直到底部融化）：冰凉的威士忌冰球在你们滚烫的唇舌间来回推拒传递，冰水混合着酒液顺着唇角滑落，直到冰球彻底化尽他才哑着嗓子咬住你的下唇深吻！`;
        P.playTrack("heartbeat");P.log(`与${cName}在吧台玩【嘴对嘴传威士忌冰球计时赛】，唇舌交缠了整整${sec}秒直到冰球在两人唇齿间彻底融化`);
      } else if(type==="blind"){
        st.gameRes=`🫗 蒙眼盲品赌局：你抿了一口酒吻上蒙着眼睛的 ${cName} 让他猜酒名。他细细品尝了半分钟后故意报了个错名，一把扯下眼罩主动解开衬衫纽扣低笑：“我猜错了……愿赌服输，衣服归你脱。”`;
        P.playTrack("breath");P.log(`与${cName}玩【蒙眼唇齿盲品猜酒赌局】，他尝完我唇上的酒后故意猜错认输，主动解开衬衫接受惩罚`);
      }
      draw();
    }
  };

  function draw(){
    P.stage().style.background=st.dark?"#120E0D":"#F8F5F0";
    const bObj=BASES[st.selBaseIdx]||BASES.at(0), estAbv=((bObj.abv*st.baseMl)/Math.max(1,st.baseMl+st.mixMl)).toFixed(1);
    let body="";
    if(st.tab==="diy"){
      body=`<div class="p28-card"><div class="p28-row" style="margin-bottom:8px"><b style="font-size:13px">🍸 Bespoke 量化配比调酒实验室</b><span style="font-size:11px;padding:2px 8px;border-radius:99px;background:#BE123C;color:#FFF;font-weight:900">预估度数 ${estAbv}% ABV</span></div><div style="font-size:11.5px;font-weight:800;margin-bottom:4px">1. 选择基酒 & 毫升数配比（当前：<b>${bObj.name} ${st.baseMl}ml</b>）：</div><div style="margin-bottom:6px">${BASES.map((b,idx)=>`<span class="p28-pill" onclick="APP28.setDiy('selBaseIdx',${idx})" style="background:${st.selBaseIdx===idx?'#3B2322':'transparent'};color:${st.selBaseIdx===idx?'#F5D08A':'inherit'}">${b.name}(${b.abv}°)</span>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px">${[15,30,45,60,90].map(ml=>`<button class="p28-btn" onclick="APP28.setDiy('baseMl',${ml})" style="background:${st.baseMl===ml?'#D97706':'rgba(150,140,130,.15)'};color:${st.baseMl===ml?'#FFF':'inherit'}">${ml}ml${ml>=60?'烈':''}</button>`).join("")}</div><div style="font-size:11.5px;font-weight:800;margin-bottom:4px">2. 选择风味辅料 & 毫升配比（当前：<b>${st.selMix} ${st.mixMl}ml</b>）：</div><div style="margin-bottom:6px">${MIXERS.map(m=>`<span class="p28-pill" onclick="APP28.setDiy('selMix','${m}')" style="background:${st.selMix===m?'#BE123C':'transparent'};color:${st.selMix===m?'#FFF':'inherit'}">${m}</span>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px">${[30,60,90,120].map(ml=>`<button class="p28-btn" onclick="APP28.setDiy('mixMl',${ml})" style="background:${st.mixMl===ml?'#BE123C':'rgba(150,140,130,.15)'};color:${st.mixMl===ml?'#FFF':'inherit'}">${ml}ml</button>`).join("")}</div><div style="font-size:11.5px;font-weight:800;margin-bottom:4px">3. 甜度配比（当前：<b>${st.sweetLv}分甜</b>）：</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px">${SWEET_OPTS.map(s=>`<button class="p28-btn" onclick="APP28.setDiy('sweetLv',${s.lv})" style="background:${st.sweetLv===s.lv?'#3B2322':'rgba(150,140,130,.15)'};color:${st.sweetLv===s.lv?'#F5D08A':'inherit'}">${s.txt}</button>`).join("")}</div><div style="font-size:11.5px;font-weight:800;margin-bottom:4px">4. 冰块形态 / 侍酒温度：</div><div style="margin-bottom:9px">${ICES.map(ic=>`<span class="p28-pill" onclick="APP28.setDiy('selIce','${ic}')" style="background:${st.selIce===ic?'#0284C7':'transparent'};color:${st.selIce===ic?'#FFF':'inherit'}">${ic}</span>`).join("")}</div><div style="font-size:11.5px;font-weight:800;margin-bottom:4px">5. 调酒师技法 & 侍酒杯型 & 装饰：</div><div style="margin-bottom:6px">${TECHS.map(tc=>`<span class="p28-pill" onclick="APP28.setDiy('selTech','${tc}')" style="background:${st.selTech===tc?'#7C3AED':'transparent'};color:${st.selTech===tc?'#FFF':'inherit'}">${tc}</span>`).join("")}</div><div style="margin-bottom:6px">${GLASSES.map(gl=>`<span class="p28-pill" onclick="APP28.setDiy('selGlass','${gl}')" style="background:${st.selGlass===gl?'#3B2322':'transparent'};color:${st.selGlass===gl?'#F5D08A':'inherit'}">${gl}</span>`).join("")}</div><div style="margin-bottom:10px">${GARNISH.map(g=>`<span class="p28-pill" onclick="APP28.setDiy('selGar','${g}')" style="background:${st.selGar===g?'#D97706':'transparent'};color:${st.selGar===g?'#FFF':'inherit'}">${g}</span>`).join("")}</div><input class="p28-inp" style="margin-bottom:10px" value="${st.customDrinkName}" oninput="APP28.setDiy('customDrinkName',this.value)" placeholder="✍️ 为这杯特调亲手取个名字..."><button class="p28-btn" onclick="APP28.shakeCocktail()" style="width:100%;padding:11px;background:linear-gradient(135deg,#D99B4E,#A66924);color:#FFF;font-size:12.5px">🍸 按此精确配比摇制出杯！</button>${st.shakenDrink?`<div style="margin-top:10px;padding:11px;border-radius:12px;background:rgba(217,155,78,.14);border:1.5px dashed #D99B4E"><div class="p28-row" style="margin-bottom:4px"><b style="font-size:13.5px">🥂 ${st.shakenDrink.name}</b><span style="font-size:11px;color:#BE123C;font-weight:900">酒精度 ${st.shakenDrink.abv}%</span></div><div style="font-size:11px;opacity:.85;line-height:1.45;margin-bottom:8px">${st.shakenDrink.ratio}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px"><button class="p28-btn" onclick="APP28.pourDrink('${st.shakenDrink.name}','clink')" style="background:#3B2322;color:#F5D08A">🥂 递给他碰杯尝鲜</button><button class="p28-btn" onclick="APP28.pourDrink('${st.shakenDrink.name}','feed')" style="background:#BE123C;color:#FFF">💋 含一口嘴对嘴渡给他</button></div></div>`:""}</div>`;
    } else if(st.tab==="wheel"){
      body=`<div class="p28-card"><b style="font-size:13px;display:block;margin-bottom:6px">🔥 1. 选择今夜微醺博弈尺度档位 (3档共24道指令)：</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px"><button class="p28-btn" onclick="APP28.setDiy('gameLv','sweet')" style="background:${st.gameLv==='sweet'?'#10B981':'rgba(150,140,130,.15)'};color:${st.gameLv==='sweet'?'#FFF':'inherit'}">🌸 微甜破冰(8)</button><button class="p28-btn" onclick="APP28.setDiy('gameLv','hot')" style="background:${st.gameLv==='hot'?'#F59E0B':'rgba(150,140,130,.15)'};color:${st.gameLv==='hot'?'#111':'inherit'}">🔥 脸红升温(8)</button><button class="p28-btn" onclick="APP28.setDiy('gameLv','wild')" style="background:${st.gameLv==='wild'?'#E11D48':'rgba(150,140,130,.15)'};color:${st.gameLv==='wild'?'#FFF':'inherit'}">🔞 深夜失控(8)</button></div><b style="font-size:13px;display:block;margin-bottom:6px">🎲 2. 选择吧台微醺互动游戏模式 (4种玩法)：</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:10px"><button class="p28-btn" onclick="APP28.playGame('wheel')" style="padding:11px;background:#3B2322;color:#F5D08A">🎡 拨动酒令大转盘</button><button class="p28-btn" onclick="APP28.playGame('card')" style="padding:11px;background:#7C3AED;color:#FFF">🃏 盲抽真心话大冒险牌</button><button class="p28-btn" onclick="APP28.playGame('ice')" style="padding:11px;background:#0284C7;color:#FFF">🧊 嘴对嘴传冰球计时赛</button><button class="p28-btn" onclick="APP28.playGame('blind')" style="padding:11px;background:#BE123C;color:#FFF">🫗 蒙眼唇齿盲品脱衣局</button></div>${st.gameRes?`<div style="padding:12px;border-radius:12px;background:linear-gradient(135deg,#2E161B,#1C0D10);color:#FDE047;border:1.5px solid #E11D48;font-size:12px;line-height:1.6">🎯 <b>微醺博弈实时战况：</b><br>${st.gameRes}</div>`:""}</div>`;
    } else if(st.tab==="scent"){
      body=`<div class="p28-card"><b style="font-size:13px;display:block;margin-bottom:6px">🧪 三段式高定沙龙调香台（自由混配前调×中调×后调）：</b><div style="font-size:11px;font-weight:800;margin-bottom:3px">🌿 1. 挑选前调 Top Note (初闻第一秒)：</div><div style="margin-bottom:8px">${TOP_NOTES.map(n=>`<span class="p28-pill" onclick="APP28.setDiy('topN','${n}')" style="background:${st.topN===n?'#10B981':'transparent'};color:${st.topN===n?'#FFF':'inherit'}">${n}</span>`).join("")}</div><div style="font-size:11px;font-weight:800;margin-bottom:3px">🌹 2. 挑选核心中调 Middle Note (缠绵主调)：</div><div style="margin-bottom:8px">${MID_NOTES.map(n=>`<span class="p28-pill" onclick="APP28.setDiy('midN','${n}')" style="background:${st.midN===n?'#BE123C':'transparent'};color:${st.midN===n?'#FFF':'inherit'}">${n}</span>`).join("")}</div><div style="font-size:11px;font-weight:800;margin-bottom:3px">🌲 3. 挑选贴肤后调 Base Note (彻夜余韵)：</div><div style="margin-bottom:8px">${BASE_NOTES.map(n=>`<span class="p28-pill" onclick="APP28.setDiy('baseN','${n}')" style="background:${st.baseN===n?'#3B2322':'transparent'};color:${st.baseN===n?'#F5D08A':'inherit'}">${n}</span>`).join("")}</div><div style="font-size:11px;font-weight:800;margin-bottom:3px">💧 4. 香精留香浓度比：</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:10px">${["EDT 清淡伪体香(10%)","EDP 浓香精(20%)","Parfum 彻夜高浓(35%)"].map(c=>`<button class="p28-btn" onclick="APP28.setDiy('scentConc','${c}')" style="background:${st.scentConc===c?'#D97706':'rgba(150,140,130,.15)'};color:${st.scentConc===c?'#FFF':'inherit'};font-size:10px">${c}</button>`).join("")}</div><div style="font-size:11px;font-weight:800;margin-bottom:4px">🌡️ 5. 选择涂抹在他身上的体温脉搏位置 (8处)：</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:10px">${SPOTS.map(s=>`<div onclick="APP28.setDiy('selSpot','${s}')" style="padding:6px 8px;border-radius:8px;font-size:10.5px;font-weight:700;cursor:pointer;background:${st.selSpot===s?'rgba(190,18,60,.15)':'rgba(150,140,130,.08)'};color:${st.selSpot===s?'#BE123C':'inherit'}">${st.selSpot===s?"✓ ":""}${s}</div>`).join("")}</div><input class="p28-inp" style="margin-bottom:9px" value="${st.customPerfName}" oninput="APP28.setDiy('customPerfName',this.value)" placeholder="✍️ 为这瓶专属私调香命名（选填）...">${st.perfLog?`<div style="padding:10px;border-radius:11px;background:rgba(190,18,60,.1);border-left:3px solid #BE123C;font-size:11.5px;line-height:1.55;margin-bottom:9px">${st.perfLog}</div>`:""}<button class="p28-btn" onclick="APP28.applyPerfume()" style="width:100%;padding:11px;background:linear-gradient(135deg,#3B2322,#632B35);color:#F5D08A;font-size:12px">🫆 融合三调香精 · 亲手涂抹在他滚烫脉搏上</button></div>`;
    } else if(st.tab==="whisky"){
      body=WHISKIES.map(w=>`<div class="p28-card"><div class="p28-row" style="margin-bottom:3px"><b style="font-size:13px">🥃 ${w.name}</b><span style="font-size:10.5px;color:#D97706;font-weight:900">${w.abv} · 余${w.left}%</span></div><div style="font-size:10.5px;color:#B45309;font-weight:700;margin-bottom:3px">👃 ${w.notes}</div><div style="font-size:11px;opacity:.75;margin-bottom:8px">${w.desc}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px"><button class="p28-btn" onclick="APP28.pourDrink('${w.name}','clink')" style="background:#3B2322;color:#F5D08A">🧊 加手凿冰球碰杯</button><button class="p28-btn" onclick="APP28.pourDrink('${w.name}','feed')" style="background:#BE123C;color:#FFF">💋 含一口唇齿相渡喂他</button></div></div>`).join("");
    } else if(st.tab==="wine"){
      body=WINES.map(v=>`<div class="p28-card"><div class="p28-row" style="margin-bottom:3px"><b style="font-size:13px">🍾 ${v.name}</b><span style="font-size:10px;color:#BE123C;font-weight:800">${v.temp}</span></div><div style="font-size:10.5px;color:#BE123C;font-weight:700;margin-bottom:3px">✨ 风味：${v.notes}</div><div style="font-size:11px;opacity:.75;margin-bottom:8px">${v.desc}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px"><button class="p28-btn" onclick="APP28.pourDrink('${v.name}','clink')" style="background:#3B2322;color:#F5D08A">🥂 开瓶侍酒双人交杯</button><button class="p28-btn" onclick="APP28.pourDrink('${v.name}','feed')" style="background:#BE123C;color:#FFF">💋 喂到嘴边共饮</button></div></div>`).join("");
    } else {
      body=`<div class="p28-card"><b style="font-size:12px;display:block;margin-bottom:5px">🍬 选择没收香烟后塞进他嘴里的戒烟糖口味 (6选1)：</b><div>${CANDIES.map(cd=>`<span class="p28-pill" onclick="APP28.setCandy('${cd}')" style="background:${st.selCandy===cd?'#10B981':'transparent'};color:${st.selCandy===cd?'#FFF':'inherit'}">${cd}</span>`).join("")}</div></div>${CIGARS.map(c=>{const gone=!!st.confiscated[c.id];return `<div class="p28-card"><div class="p28-row" style="margin-bottom:3px"><b style="font-size:13px">🚬 ${c.name}</b><span style="font-size:10.5px;font-weight:800;color:${gone?'#10B981':'#D97706'}">${gone?"🍬 已换戒烟糖":c.tar}</span></div><div style="font-size:10.5px;opacity:.7;margin-bottom:3px">器物：${c.box}</div><div style="font-size:11px;opacity:.8;margin-bottom:8px">${c.desc}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px"><button class="p28-btn" onclick="APP28.cigarAct('${c.id}','${c.name}','confiscate')" style="background:#10B981;color:#FFF">🍬 没收塞糖</button><button class="p28-btn" onclick="APP28.cigarAct('${c.id}','${c.name}','cut')" style="background:#D97706;color:#FFF">✂️ 剪茄浸酒</button><button class="p28-btn" onclick="APP28.cigarAct('${c.id}','${c.name}','light')" style="background:#3B2322;color:#F5D08A">🔥 叮声借火</button></div></div>`;}).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p28-wrap ${st.dark?'p28-dark':'p28-light'}"><div class="p28-hero"><div class="p28-row"><span style="font-size:12px;font-weight:900;color:#F5D08A">🥃 CELLAR & OLFACTORY · 传世酒窖与量化调酒调香台</span><div style="display:flex;gap:5px"><button onclick="APP28.soberUp()" style="padding:3px 8px;border-radius:99px;border:1px solid #6EE7B7;background:transparent;color:#6EE7B7;font-size:10px;cursor:pointer">🍵醒酒</button><button onclick="APP28.toggleSkin()" style="padding:3px 8px;border-radius:99px;border:1px solid #F5D08A;background:transparent;color:#F5D08A;font-size:10px;cursor:pointer">${st.dark?"☀️浅金":"🌙微醺"}</button></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:9px 0 6px;font-size:11px"><div><div class="p28-row"><span>🦢 ${uName}微醺值</span><b>${st.uTipsy}%</b></div><div class="p28-bar"><div class="p28-fill" style="width:${st.uTipsy}%"></div></div></div><div><div class="p28-row"><span>🖤 ${cName}微醺值</span><b>${st.cTipsy}%</b></div><div class="p28-bar"><div class="p28-fill" style="width:${st.cTipsy}%"></div></div></div></div><div style="font-size:11px;color:#FDE68A;line-height:1.45;margin-top:4px">${tipsyStageTxt()}</div><div style="font-size:10.5px;opacity:.85;margin-top:4px;padding-top:5px;border-top:1px dashed rgba(255,255,255,.15)">${st.lastToast}</div></div><div class="p28-tabs"><div class="p28-tab ${st.tab==='diy'?'on':''}" onclick="APP28.setTab('diy')">🍸 配比调酒</div><div class="p28-tab ${st.tab==='wheel'?'on':''}" onclick="APP28.setTab('wheel')">🎲 4大酒局游戏</div><div class="p28-tab ${st.tab==='scent'?'on':''}" onclick="APP28.setTab('scent')">✨ 三调混香</div><div class="p28-tab ${st.tab==='whisky'?'on':''}" onclick="APP28.setTab('whisky')">🥃 威士忌(${WHISKIES.length})</div><div class="p28-tab ${st.tab==='wine'?'on':''}" onclick="APP28.setTab('wine')">🍾 名庄香槟(${WINES.length})</div><div class="p28-tab ${st.tab==='cigar'?'on':''}" onclick="APP28.setTab('cigar')">🚬 烟匣戒糖(${CIGARS.length})</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V5[29] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const CAMS = D.cameras || [
    {id:"cam1",name:"① 书房/调音台",icon:"🎛️",status:"LIVE · 人物锁定",z1:`[1x 广角全景] ${cName} 穿着宽松黑衬衫坐在宽大工作台前，单手支着下颌看屏幕，手边放着你送他的马克杯。`,z4:`[4x 桌面特写] 镜头拉近桌面：他根本没在看公文，手边摊开着你们的合照相框，修长指节正无意识摩挲相框边缘！`,z8:`[8x 超微距锁定] 清晰度拉满！能数清他垂眸时浓密纤长的眼睫毛，微敞领口下锋利的喉结正随着一声轻叹缓缓上下滚动。`,audio:`🎧 [+30dB 定向拾音] 听见他极轻的叹息声与指节敲击桌面声：“……这丫头怎么还不查岗，再不发消息我就主动打过去了。”`},
    {id:"cam2",name:"② 主卧床头夜视",icon:"🛏️",status:"IR 红外夜视",z1:`[1x 广角全景] 暖暗夜灯下，主卧大床上属于你的那只枕头被他揽在怀里，被子只盖到腰际。`,z4:`[4x 床头特写] 他闭着眼把半张脸埋进你的真丝枕套里深吸了一口气，眉头碰到你的气息才舒展开。`,z8:`[8x 超微距锁定] 红外微距直击：他赤裸的宽肩与深邃锁骨线条起伏，唇瓣微张似乎在半梦半醒间低喃你的小名！`,audio:`🎧 [+30dB 定向拾音] 清浅低沉的呼吸声贴着枕头传来，夹杂着一声含糊沙哑的梦呓：“……${uName}，别乱踢被子……”`},
    {id:"cam3",name:"③ 客厅真皮沙发",icon:"🛋️",status:"LIVE · 实时拾音",z1:`[1x 广角全景] 刚洗完澡的他用毛巾随意擦着半湿黑发靠在沙发上，长腿交叠搭在茶几边。`,z4:`[4x 半身特写] 水珠顺着他利落的下颌线滚落进浴袍深V领口，手机握在掌心正盯着你的置顶聊天框等消息。`,z8:`[8x 超微距锁定] 放大8倍暴击！浴袍微敞处紧实流畅的胸肌与腹肌沟壑一览无余，发梢水珠正滴在锁骨红痕上！`,audio:`🎧 [+30dB 定向拾音] 毛巾擦拭发丝的沙沙声，以及水珠滴落在皮肤上的细微轻响。`},
    {id:"cam4",name:"④ 琥珀瞳小猫食盆",icon:"🐱",status:"PET AI 追踪中",z1:`[1x 宠物低视角] 家里的毛孩子正蹲在智能食盆边摇尾巴，旁边蹲着高大修长的男人正在给它开罐头。`,z4:`[4x 撸猫特写] ${cName} 挠着小猫下巴低声碎碎念：“你妈咪怎么还不回消息……待会儿拍张你的卖萌照去把她钓出来。”`,z8:`[8x 超微距锁定] 小猫琥珀色圆眼睛倒映出他温柔得不像话的眉眼，他手背冷白青筋与粉嫩猫爪形成极致反差萌！`,audio:`🎧 [+30dB 定向拾音] 小猫呼噜呼噜的踩奶声，和他低沉温柔逗猫的轻笑声。`},
    {id:"cam5",name:"⑤ 开放式岛台厨房",icon:"🍳",status:"LIVE · 烟火暖光",z1:`[1x 广角全景] 他挽着衬衫袖口系着围裙站在岛台前，砂锅里正咕嘟咕嘟煨着给你留的夜宵热汤。`,z4:`[4x 料理特写] 他低头用小勺撇去汤面最后一丝浮油，连草莓都一颗颗去蒂摆成了心形果盘。`,z8:`[8x 超微距锁定] 蒸汽氤氲中他专注低垂的侧颜线条完美如雕塑，小臂发力时流畅的肌肉线条近在咫尺。`,audio:`🎧 [+30dB 定向拾音] 砂锅高汤咕嘟冒泡的治愈声响，他小声试味：“咸淡刚好，她肯定喜欢。”`},
    {id:"cam6",name:"⑥ 玄关智能猫眼",icon:"🚪",status:"24h 哨兵模式",z1:`[1x 门廊视角] 玄关感应暖灯亮着，你的36码小拖鞋被他摆在最顺脚的正中央，紧挨着他的深色拖鞋。`,z4:`[4x 门锁特写] 他刚提着大包小包你爱吃的甜品回来，按指纹进门第一件事就是抬头往家里找你的身影。`,z8:`[8x 超微距锁定] 门把手上挂着他顺路给你捎的一束带露水的新鲜玫瑰。`,audio:`🎧 [+30dB 定向拾音] 指纹锁清脆的开锁滴声与沉稳皮鞋踏入玄关的脚步声。`},
    {id:"cam7",name:"⑦ 私人健身房",icon:"🏋️",status:"LIVE · 高心率监测",z1:`[1x 广角全景] 他穿着黑色贴身运动背心正在做引体向上，背部倒三角肌肉随着发力极致绷紧。`,z4:`[4x 力量特写] 运动背心被薄汗浸湿贴在身上，他单手拧开矿泉水仰头喝水，汗珠顺着脖颈滑落。`,z8:`[8x 超微距锁定] 荷尔蒙炸裂视角！紧绷的肩背肌群、滚动的喉结与手臂暴起的青筋清晰得仿佛能隔屏摸到温度！`,audio:`🎧 [+30dB 定向拾音] 极具张力的低沉运动喘息声与金属器械碰撞声，听得人面红耳赤！`},
    {id:"cam8",name:"⑧ 地下恒温酒窖",icon:"🥃",status:"LIVE · 暗调微光",z1:`[1x 广角全景] 他独自靠在酒窖吧台边摇晃着半杯琥珀色威士忌，背景是整墙名庄红酒。`,z4:`[4x 吧台特写] 他点亮手机屏幕看着你的照片轻碰了一下酒杯，眼底藏着浓得化不开的思念。`,z8:`[8x 超微距锁定] 微醺薄红漫上他的眼尾，薄唇轻抿酒液的弧度性感得让人心跳漏拍。`,audio:`🎧 [+30dB 定向拾音] 老冰球撞击水晶杯壁的清脆叮当声。`}
  ];
  const VOICES = [
    {txt:"老公/哥哥~ 我在监控里看见你偷看我照片啦！",react:`监控画面里 ${cName} 猛地抬起头直视摄像头镜头，耳根肉眼可见地红了一圈，随即对着镜头无奈勾唇：“小偷窥狂，看了多久了？”`},
    {txt:"不准再熬夜工作了！给你三分钟立刻回主卧睡觉！",react:`他对着摄像头举起双手做投降状，乖乖合上电脑起身：“遵命，管家婆，这就去洗漱。”`},
    {txt:"把手伸到镜头前面来，我想隔着屏幕摸摸你~",react:`他大步走到摄像头正前方，修长冷白的手掌缓缓贴上微距镜头，眼神温柔得要溢出来：“等见到真人给你摸个够。”`},
    {txt:"冰箱里的冰淇淋我吃掉两支啦，略略略~",react:`他眉头微挑对着麦克风低声算账：“胆子肥了？记账上，回来罚你喝三天热姜茶。”`},
    {txt:"突然好想你呀，你对着镜头亲我一下好不好？",react:`他怔了两秒，左右看了看确认没人，缓缓俯身靠近镜头，薄唇在距离镜头一厘米处轻吻了一下：“……乖，很快回来抱你。”`},
    {txt:"警告！检测到某人太帅犯规，请立刻解开两颗扣子接受检查！",react:`他低笑出声，骨节分明的手指真的搭上衬衫领口慢条斯理挑开一颗扣子：“VIP付费内容，剩下的回来当面看。”`}
  ];
  const IOT_DEVS = [
    {id:"io1",icon:"🔮",name:"全屋氛围灯切为 15% 暧昧暗紫红光",on:false,desc:"瞬间把正经书房/卧室变成靡丽微醺暗房，他抬头挑眉瞬间懂了你的暗示"},
    {id:"io2",icon:"☕",name:"远程锁死他的冰美式咖啡机电源",on:true,desc:"屏幕弹出『老婆大人已禁冰饮，请右转喝温热养生茶』"},
    {id:"io3",icon:"🤖",name:"派扫地机器人去撞他脚踝催他睡觉",on:false,desc:"圆滚滚的扫地机贴着『快去睡觉！』字条精准撞上他的拖鞋"},
    {id:"io4",icon:"🌡️",name:"把室内地暖调高至 28°C (逼他脱外套)",on:false,desc:"屋里越来越暖和，监控里的他果然开始扯松领口脱衬衫了！"},
    {id:"io5",icon:"🪟",name:"一键拉死全屋防窥电动百叶窗(0%透光)",on:false,desc:"隔绝窗外一切视线，屋里彻底变成私密暗室"},
    {id:"io6",icon:"🌸",name:"主卧香薰机狂喷我的同款水蜜桃甜香",on:false,desc:"满屋子瞬间充满你的味道，勾得他根本没法专心工作"},
    {id:"io7",icon:"🛁",name:"主卫按摩浴缸自动注入 39.5°C 玫瑰热水",on:false,desc:"提前放好共浴热水，暗示意味拉满"},
    {id:"io8",icon:"🔊",name:"全屋B&O音响突然循环播放120BPM心跳声",on:false,desc:"咚、咚的心跳共振响彻房间，整蛊效果满分"},
    {id:"io9",icon:"🛏️",name:"远程开启主卧智能床垫波浪微震按摩模式",on:false,desc:"躺在床上的他被突然启动的床垫微震弄得哭笑不得"},
    {id:"io10",icon:"📺",name:"在客厅85寸巨幕电视强行投屏我的九宫格美照",on:false,desc:"满屋大屏全被你的美颜暴击占领，他拿着遥控器舍不得关"}
  ];
  const AI_CLIPS = [
    {id:"ac1",time:"02:18 AM · 主卧夜视抓拍",tag:"💓 痴汉行为抓包",desc:`AI检测到 ${cName} 半夜没睡着，悄悄拿过你落在床头的发圈套在自己手腕上闻了十秒钟。`},
    {id:"ac2",time:"09:40 AM · 玄关猫眼抓拍",tag:"👔 出门前反差",desc:"出门前站在玄关镜前反复换了三条领带，嘴里嘀咕『她上次好像夸过藏青色这条好看』。"},
    {id:"ac3",time:"14:15 PM · 客厅宠物抓拍",tag:"🐱 跟猫告状实录",desc:`把小猫抱在腿上捏爪子：“你说她跟朋友出去玩半天都不看我消息，是不是小没良心的？”`},
    {id:"ac4",time:"18:50 PM · 厨房岛台抓拍",tag:"🍲 偷练新甜点",desc:"看着平板电脑里的草莓舒芙蕾教程翻车了一次，面无表情吃掉失败品，重新打蛋白霜做到完美才拍照发给你。"},
    {id:"ac5",time:"21:30 PM · 健身房高能切片",tag:"🔥 身材福利存档",desc:"练完腹肌随手撩起背心下摆擦汗的5秒高清慢放切片，人鱼线与八块腹肌暴击（已标星永久锁存）。"},
    {id:"ac6",time:"23:55 PM · 书房监控切片",tag:"💍 偷偷看戒指盒",desc:"深夜独自从抽屉拿出丝绒钻戒盒对着台灯看了足足三分钟，眼底全是温柔笑意。"},
    {id:"ac7",time:"04:10 AM · 卧室掖被角",tag:"🌙 彻夜守护铁证",desc:"一晚上醒来三次替熟睡的你把踢开的被角严严实实掖好，还在你眉心偷亲了一下。"},
    {id:"ac8",time:"16:20 PM · 书房走神实录",tag:"📱 盯手机傻笑",desc:"跨国视频会议刚挂断，他立刻点开你的语音条贴在耳边重听了五遍，嘴角压都压不住。"}
  ];
  const VISIONS = [{id:"4k",label:"📷 4K原彩"},{id:"ir",label:"🟢 红外夜视"},{id:"thermal",label:"🌡️ 热成像"},{id:"ai",label:"💓 心率骨骼"}];
  const TEMPS = [{deg:20,txt:"20°C清凉"},{deg:24,txt:"24°C舒适"},{deg:27,txt:"27°C微热"},{deg:30,txt:"30°C逼他脱衣"}];

  const st = {
    dark:false, tab:"cam", camId:"cam1", zoom:1, vision:"4k", ptzPos:"中心标准视角", audioBoost:false,
    micDraft:"", micReply:"📡 4K超清加密图传已建立 · 支持云台微调、热成像体温透视与+30dB定向拾音~",
    lightColor:"暧昧暗紫红光(15%)", roomTemp:26, scentLv:"高浓侍寝香(80%)",
    imgMap:Object.assign({},D.imgMap||{}), imgEdit:false, imgDraft:"",
    laserSpot:"他放在书桌上的冷白手背青筋处", catFood:"🐟 双倍挪威三文鱼冻干", catPov:false,
    catLog:"🐱 琥珀瞳小猫正竖着耳朵蹲在旁边随时准备扑红点！"
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p29-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p29-light{background:#F3F6FA;color:#141C26}.p29-dark{background:#0A0E14;color:#E8F0FA}.p29-screen{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(145deg,#0B111A,#152030);color:#E2F1FF;border:1.5px solid #2A4365;box-shadow:0 8px 24px rgba(0,0,0,.25);position:relative;overflow:hidden}.p29-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p29-rec{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:99px;background:rgba(239,68,68,.2);color:#F87171;font-size:10px;font-weight:900}.p29-zoombar{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.p29-zbtn{padding:7px 4px;border-radius:9px;text-align:center;font-size:10.5px;font-weight:800;cursor:pointer;background:rgba(255,255,255,.08);color:#94A3B8;border:1px solid rgba(255,255,255,.14);white-space:nowrap}.p29-zbtn.on{background:#38BDF8;color:#07131F;border-color:#7DD3FC}.p29-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px}.p29-tab{padding:8px 2px;border-radius:10px;text-align:center;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap}.p29-light .p29-tab{background:#E2E9F2;color:#475569}.p29-light .p29-tab.on{background:#0F172A;color:#38BDF8}.p29-dark .p29-tab{background:#161E2B;color:#94A3B8}.p29-dark .p29-tab.on{background:#38BDF8;color:#08121E}.p29-cams{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.p29-citem{padding:9px 10px;border-radius:12px;cursor:pointer;border:1.5px solid transparent;transition:all .15s}.p29-light .p29-citem{background:#FFF;border-color:#E2E8F0}.p29-dark .p29-citem{background:#141C28;border-color:#243247}.p29-citem.on{border-color:#38BDF8!important;box-shadow:0 3px 12px rgba(56,189,248,.2)}.p29-card{border-radius:16px;padding:13px;margin-bottom:10px}.p29-light .p29-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p29-dark .p29-card{background:#141C28;border:1px solid #243247}.p29-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.4);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#111}.p29-dark .p29-inp{background:#0C1118;color:#EEE;border-color:#2D3E56}.p29-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP29 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;draw();},
    pickCam(id){st.camId=id;st.zoom=1;st.imgEdit=false;P.vibrate(14);P.playTone(720,"sine",0.04,0.04);draw();},
    setZoom(z){st.zoom=z;const cm=CAMS.find(x=>x.id===st.camId)||CAMS.at(0);P.vibrate(20);P.playTone(500+z*60,"triangle",0.06,0.05);if(z===8){P.toast("🔍 已拉满 8x 光学超微距！睫毛与喉结清晰可见！");P.log(`在4K监控中将【${cm.name}】拉近至8x超微距镜头偷看${cName}：${cm.z8}`,true);}draw();},
    setVision(v){
      st.vision=v;P.vibrate(15);
      const tips={"4k":"📷 已切回 4K HDR 超清原彩画面","ir":"🟢 已开启军规级微光红外夜视模式","thermal":`🌡️ 热成像开启！检测到 ${cName} 耳根与胸口呈 37.8°C 高温深红色（正在想你）！`,"ai":`💓 AI骨骼锁定：实时测出 ${cName} 当前心率 118 BPM · 视线焦点 98% 锁定手机上的你`};
      P.toast(tips[v]);if(v==="thermal")P.log(`开启监控【红外热成像体温透视模式】，抓包${cName}表面镇定实则耳根与胸膛发烫至37.8°C`,true);draw();
    },
    movePtz(dir){const map={up:"云台向上仰视（锁定他滚动的喉结与下颌线）",down:"云台向下俯视（锁定他修长交叠的双腿与腰线）",left:"云台向左平移（扫过他手边的私人物品）",right:"云台向右追踪（紧跟他的走动轨迹）"};st.ptzPos=map[dir]||"中心标准视角";P.vibrate(12);P.playTone(620,"sine",0.04,0.03);P.toast("🕹️ "+st.ptzPos);draw();},
    toggleAudioBoost(){st.audioBoost=!st.audioBoost;const cm=CAMS.find(x=>x.id===st.camId)||CAMS.at(0);P.vibrate(20);P.playTrack("breath");if(st.audioBoost){P.toast("🎧 已开启 +30dB 定向声纹拾音器！");P.log(`开启监控【+30dB高灵敏度定向拾音】，偷听到了${cName}在房间里的细微呼吸与低语：${cm.audio}`);}draw();},
    snapShot(){const cm=CAMS.find(x=>x.id===st.camId)||CAMS.at(0);const feed=st.zoom===8?cm.z8:(st.zoom===4?cm.z4:cm.z1);P.vibrate(28);P.playTrack("clink");P.burst("📸","rise",12);P.toast("📸 4K超清监控截图已存相册并发给他！");P.log(`截取了【${cm.name} · ${st.zoom}x变焦 · ${st.vision}模式】的监控画面发给${cName}查岗——内容：${feed}`);},
    toggleImgEdit(){st.imgEdit=!st.imgEdit;st.imgDraft=st.imgMap[st.camId]||"";draw();},
    draftImg(v){st.imgDraft=v;},
    saveImg(){if(st.imgDraft.trim()){st.imgMap[st.camId]=st.imgDraft.trim();P.log(`【29号监控机位真图永久同步指令】机位(${st.camId})画面设为 ${st.imgDraft.trim()}，请AI保留`,true);P.toast("🖼️ 监控真图已挂载");}else delete st.imgMap[st.camId];st.imgEdit=false;draw();},
    draftMic(v){st.micDraft=v;},
    broadcastMic(presetTxt,presetReact){const msg=(presetTxt||st.micDraft||"").trim();if(!msg){P.toast("请先输入或点选要对着监控喊的话");return;}st.micReply=presetReact||`🎙️ 你的声音突然从房间顶部的隐藏音箱传出：“${msg}”——监控里的 ${cName} 动作一顿，精准抬头锁死摄像头镜头，眼底浮起一抹纵容笑意：“躲在手机后面查岗？等我忙完抓你。”`;if(!presetTxt)st.micDraft="";P.vibrate(32);P.playTrack("synth");P.burst("🎙️","rise",12);P.toast("🎙️ 双向麦克风实时喊话已传进他房间！");P.log(`打开智能监控双向麦克风，隔空对房间里的${cName}突然喊话：“${msg}”`);draw();},
    setIotParam(k,v){st[k]=v;P.vibrate(15);P.toast(`🎛️ 全屋环境参数已远程更新：${v}`);P.log(`通过智能家居后台将房间环境远程调为：【灯光:${st.lightColor} | 室温:${st.roomTemp}°C | 香薰:${st.scentLv}】`,true);draw();},
    toggleIot(id){const d=IOT_DEVS.find(x=>x.id===id);if(!d)return;d.on=!d.on;P.vibrate(25);P.playTone(d.on?780:460,"sine",0.07,0.05);if(d.on){P.burst("⚡","rise",10);P.toast(`🎛️ 远程遥控已生效：${d.name}`);P.log(`通过跨国智能家居中枢远程启动了【${d.name}】整蛊/撩拨家里的${cName}——${d.desc}`);}draw();},
    setLaser(s){st.laserSpot=s;draw();},
    setCatFood(f){st.catFood=f;draw();},
    toggleCatPov(){st.catPov=!st.catPov;st.catLog=st.catPov?`🐾 [已切入猫咪项圈第一视角摄像头] 晃晃悠悠的小脑袋蹭过 ${cName} 的西装裤脚，被他弯腰一把捞进怀里揉肚皮，近距离直击他温柔的笑眼！`:"🐱 已切回房间全景逗猫机位。";P.vibrate(20);P.toast(st.catPov?"🐾 已切入小猫项圈第一视角！":"已切回房间机位");if(st.catPov)P.log(`切入小猫脖子上的【项圈第一视角微型摄像头】，借小猫的视角钻进${cName}怀里近距离偷看他`);draw();},
    fireLaser(){st.catLog=`🔴 红外激光红点精准晃动在【${st.laserSpot}】！毛茸茸的小猫喵呜一声猛扑过去，一头撞进 ${cName} 怀里踩奶！他一把捞住小猫，抬头无奈看了一眼摄像头红灯：“联合小猫一起欺负我？”`;P.vibrate(30);P.playTone(880,"sine",0.08,0.05);P.burst("🐾","rise",14);P.toast("🔴 激光笔逗猫成功！小猫已扑进他怀里！");P.log(`远程操控宠物摄像头红外激光笔，故意把红点照在【${st.laserSpot}】，引得家里小猫直接扑进${cName}怀里`);draw();},
    feedCat(){st.catLog=`🐟 叮咚！【${st.catFood}】已自动出粮，录音播放着你的『咪咪吃饭啦』，${cName} 蹲在旁边摸着小猫头陪它一起听你的声音。`;P.vibrate(20);P.playTrack("clink");P.toast(`🐟 已远程投喂：${st.catFood}！`);P.log(`远程给家里小猫投喂了【${st.catFood}】并播放呼唤录音`,true);draw();},
    sendAiClip(id){const c=AI_CLIPS.find(x=>x.id===id);if(!c)return;P.vibrate(25);P.burst("🕵️","rise",12);P.toast(`📲 已把这条 AI 抓拍回放甩给 ${cName}！`);P.log(`调出智能监控24h异常回放【${c.time} · ${c.tag}】（${c.desc}），直接发给${cName}当面拆穿他`);}
  };

  function draw(){
    P.stage().style.background=st.dark?"#0A0E14":"#F3F6FA";
    const cm=CAMS.find(x=>x.id===st.camId)||CAMS.at(0), liveFeed=st.zoom===8?cm.z8:(st.zoom===4?cm.z4:cm.z1), cuImg=st.imgMap[cm.id];
    const vStyle={"4k":"border:1px solid rgba(56,189,248,.35);background:rgba(15,23,42,.88);color:#E2F1FF","ir":"border:1px solid #10B981;background:#041E14;color:#6EE7B7","thermal":"border:1px solid #F43F5E;background:linear-gradient(135deg,#2A0918,#1E1136);color:#FDA4AF","ai":"border:1px solid #F59E0B;background:#181409;color:#FDE047"}[st.vision];

    const screenBox = `<div class="p29-screen"><div class="p29-row" style="margin-bottom:7px"><span class="p29-rec">● REC 4K · ${cm.name}</span><div style="display:flex;gap:5px;align-items:center"><span onclick="APP29.toggleAudioBoost()" style="padding:2px 7px;border-radius:99px;background:${st.audioBoost?'#F43F5E':'rgba(255,255,255,.1)'};color:#FFF;font-size:10px;font-weight:800;cursor:pointer">${st.audioBoost?"🔊+30dB拾音中":"🎧+30dB偷听"}</span><span onclick="APP29.toggleImgEdit()" style="font-size:10px;color:#38BDF8;cursor:pointer">🖼️换图</span><button onclick="APP29.toggleSkin()" style="padding:2px 7px;border-radius:99px;border:1px solid #38BDF8;background:transparent;color:#38BDF8;font-size:10px;cursor:pointer">${st.dark?"☀️":"🌙"}</button></div></div>${st.imgEdit?`<div style="display:flex;gap:6px;margin-bottom:8px"><input class="p29-inp" value="${st.imgDraft}" oninput="APP29.draftImg(this.value)" placeholder="粘贴该机位监控真图URL..."><button class="p29-btn" onclick="APP29.saveImg()" style="background:#38BDF8;color:#07131F">保存</button></div>`:""}${cuImg?`<div style="height:150px;border-radius:12px;overflow:hidden;margin-bottom:8px;border:1px solid #334155"><img src="${cuImg}" style="width:100%;height:100%;object-fit:cover;transform:scale(${st.zoom===8?1.35:(st.zoom===4?1.15:1)});transition:transform .35s"></div>`:""}<div style="padding:11px;border-radius:12px;${vStyle};font-size:12px;line-height:1.55;min-height:64px"><div style="font-size:10px;font-weight:800;opacity:.85;margin-bottom:3px">📡 变焦 ${st.zoom}.0x ｜ 视角：${st.ptzPos} ｜ 滤镜：${st.vision.toUpperCase()}</div>${liveFeed}${st.vision==="thermal"?`<div style="margin-top:5px;font-size:11px;color:#FB7185;font-weight:800">🌡️ 热成像测温：他的耳根与胸口高达 37.8°C（局部充血升温中）</div>`:""}${st.audioBoost?`<div style="margin-top:5px;padding-top:5px;border-top:1px dashed rgba(255,255,255,.2);font-size:11px;color:#FDE047">${cm.audio}</div>`:""}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:7px">${VISIONS.map(v=>`<div onclick="APP29.setVision('${v.id}')" style="padding:5px 2px;border-radius:7px;font-size:10px;font-weight:800;text-align:center;cursor:pointer;background:${st.vision===v.id?'#38BDF8':'rgba(255,255,255,.07)'};color:${st.vision===v.id?'#07131F':'#CBD5E1'}">${v.label}</div>`).join("")}</div><div class="p29-zoombar"><div class="p29-zbtn ${st.zoom===1?'on':''}" onclick="APP29.setZoom(1)">🔭 1x 全景</div><div class="p29-zbtn ${st.zoom===4?'on':''}" onclick="APP29.setZoom(4)">🔍 4x 桌面特写</div><div class="p29-zbtn ${st.zoom===8?'on':''}" onclick="APP29.setZoom(8)">👁️ 8x 睫毛喉结微距</div></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:7px;font-size:10.5px"><div style="display:flex;gap:4px"><span onclick="APP29.movePtz('up')" style="padding:3px 7px;border-radius:6px;background:rgba(255,255,255,.1);cursor:pointer">▲仰看喉结</span><span onclick="APP29.movePtz('down')" style="padding:3px 7px;border-radius:6px;background:rgba(255,255,255,.1);cursor:pointer">▼俯看腰腿</span><span onclick="APP29.movePtz('left')" style="padding:3px 7px;border-radius:6px;background:rgba(255,255,255,.1);cursor:pointer">◀左移</span><span onclick="APP29.movePtz('right')" style="padding:3px 7px;border-radius:6px;background:rgba(255,255,255,.1);cursor:pointer">▶右移</span></div><span onclick="APP29.snapShot()" style="color:#FDE047;font-weight:800;cursor:pointer">📸抓拍发他</span></div><div style="margin-top:6px;font-size:10.5px;color:#A7F3D0;line-height:1.4">${st.micReply}</div></div>`;

    let body="";
    if(st.tab==="cam"){
      body=`<div class="p29-cams">${CAMS.map(c=>`<div class="p29-citem ${st.camId===c.id?'on':''}" onclick="APP29.pickCam('${c.id}')"><div class="p29-row" style="margin-bottom:3px"><span style="font-size:18px">${c.icon}</span><span style="font-size:9.5px;color:#10B981;font-weight:800">${c.status.split("·").at(0)}</span></div><div style="font-size:12px;font-weight:800">${c.name}</div></div>`).join("")}</div>`;
    } else if(st.tab==="mic"){
      body=`<div class="p29-card"><b style="font-size:13px;display:block;margin-bottom:6px">🎙️ 双向麦克风实时喊话（突然出声吓他一跳 / 软糯查岗）：</b><div style="display:flex;gap:6px;margin-bottom:10px"><input class="p29-inp" value="${st.micDraft}" oninput="APP29.draftMic(this.value)" placeholder="对着手机麦克风输入想突然传进他房间的话..."><button class="p29-btn" onclick="APP29.broadcastMic()" style="background:#38BDF8;color:#07131F">🔊 广播</button></div><div style="display:flex;flex-direction:column;gap:7px">${VOICES.map((v,idx)=>`<div onclick="APP29.broadcastMic('${v.txt}',\`${v.react}\`)" style="padding:9px 11px;border-radius:11px;background:rgba(56,189,248,.09);border:1px solid rgba(56,189,248,.25);cursor:pointer;font-size:12px;font-weight:700">🔊 语音包 0${idx+1}：“${v.txt}”</div>`).join("")}</div></div>`;
    } else if(st.tab==="iot"){
      body=`<div class="p29-card"><b style="font-size:12.5px;display:block;margin-bottom:6px">🎚️ 全屋环境参数精细调节台：</b><div style="font-size:11px;margin-bottom:4px">💡 1. 灯光色温与亮度（当前：<b>${st.lightColor}</b>）：</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">${["100% 清冷办公白光","40% 落日微醺暖橘","15% 暧昧暗紫红光"].map(l=>`<button class="p29-btn" onclick="APP29.setIotParam('lightColor','${l}')" style="background:${st.lightColor===l?'#7C3AED':'rgba(148,163,184,.15)'};color:${st.lightColor===l?'#FFF':'inherit'};font-size:10px">${l}</button>`).join("")}</div><div style="font-size:11px;margin-bottom:4px">🌡️ 2. 全屋恒温地暖（当前：<b>${st.roomTemp}°C</b>）：</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">${TEMPS.map(t=>`<button class="p29-btn" onclick="APP29.setIotParam('roomTemp',${t.deg})" style="background:${st.roomTemp===t.deg?'#E11D48':'rgba(148,163,184,.15)'};color:${st.roomTemp===t.deg?'#FFF':'inherit'};font-size:10px">${t.txt}</button>`).join("")}</div></div>${IOT_DEVS.map(d=>`<div class="p29-card" onclick="APP29.toggleIot('${d.id}')" style="cursor:pointer;border:1.5px solid ${d.on?'#38BDF8':'transparent'}"><div class="p29-row" style="margin-bottom:3px"><b style="font-size:12.5px">${d.icon} ${d.name}</b><span style="padding:3px 9px;border-radius:99px;font-size:10.5px;font-weight:900;background:${d.on?'#10B981':'rgba(148,163,184,.2)'};color:${d.on?'#FFF':'inherit'};white-space:nowrap">${d.on?"● 运行中":"○ 开启"}</span></div><div style="font-size:11px;opacity:.75">${d.desc}</div></div>`).join("")}`;
    } else if(st.tab==="pet"){
      const spots=["他放在书桌上的冷白手背青筋处","他正在敲字的电脑键盘正中央","他交叠修长的大腿西裤上","他敞开浴袍的紧实腹肌上","他的拖鞋脚背上","波斯地毯猫抓板旁"];
      const foods=["🐟 双倍挪威三文鱼冻干","🍗 手撕幼猫鸡胸肉泥","🥛 38°C温热宠物羊奶","🌿 兴奋型特级猫薄荷球"];
      body=`<div class="p29-card"><div class="p29-row" style="margin-bottom:8px"><b style="font-size:13px">🐱 远程激光逗猫 & 项圈第一视角</b><button class="p29-btn" onclick="APP29.toggleCatPov()" style="padding:4px 9px;background:${st.catPov?'#F59E0B':'#0F172A'};color:${st.catPov?'#111':'#38BDF8'};font-size:10.5px">${st.catPov?"🐾 项圈视角中":"📷 切小猫项圈镜头"}</button></div><div style="font-size:11px;font-weight:800;margin-bottom:4px">🔴 1. 选择红外激光红点照射部位 (引猫扑他)：</div><div style="display:flex;flex-direction:column;gap:5px;margin-bottom:9px">${spots.map(s=>`<div onclick="APP29.setLaser('${s}')" style="padding:6px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;background:${st.laserSpot===s?'rgba(244,63,94,.14)':'rgba(148,163,184,.09)'};color:${st.laserSpot===s?'#E11D48':'inherit'}">${st.laserSpot===s?"🔴 瞄准：":"○ "}${s}</div>`).join("")}</div><div style="font-size:11px;font-weight:800;margin-bottom:4px">🐟 2. 选择远程投喂零食口味：</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:9px">${foods.map(f=>`<div onclick="APP29.setCatFood('${f}')" style="padding:6px 8px;border-radius:8px;font-size:10.5px;font-weight:700;cursor:pointer;border:1px solid ${st.catFood===f?'#10B981':'rgba(148,163,184,.25)'}">${f}</div>`).join("")}</div><div style="padding:9px 11px;border-radius:10px;background:rgba(16,185,129,.1);font-size:11.5px;line-height:1.55;margin-bottom:10px">${st.catLog}</div><div style="display:grid;grid-template-columns:1.3fr 1fr;gap:7px"><button class="p29-btn" onclick="APP29.fireLaser()" style="background:#E11D48;color:#FFF">🔴 发射红点引猫扑他</button><button class="p29-btn" onclick="APP29.feedCat()" style="background:#0F172A;color:#38BDF8">🐟 立即出粮投喂</button></div></div>`;
    } else {
      body=`<div style="font-size:11.5px;font-weight:800;opacity:.78;margin-bottom:7px">🎞️ 过去 24 小时 AI 心动异常动态自动抓拍库（${AI_CLIPS.length}条铁证）：</div>${AI_CLIPS.map(c=>`<div class="p29-card"><div class="p29-row" style="margin-bottom:4px"><span style="font-size:11px;font-weight:800;opacity:.75">${c.time}</span><span style="font-size:10.5px;padding:2px 7px;border-radius:6px;background:rgba(244,63,94,.14);color:#E11D48;font-weight:800">${c.tag}</span></div><div style="font-size:12px;line-height:1.5;margin-bottom:8px">${c.desc}</div><button class="p29-btn" onclick="APP29.sendAiClip('${c.id}')" style="width:100%;background:#0F172A;color:#38BDF8">📲 把这段监控回放切片甩给 ${cName} 逗他</button></div>`).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p29-wrap ${st.dark?'p29-dark':'p29-light'}">${screenBox}<div class="p29-tabs"><div class="p29-tab ${st.tab==='cam'?'on':''}" onclick="APP29.setTab('cam')">📹 8路机位</div><div class="p29-tab ${st.tab==='mic'?'on':''}" onclick="APP29.setTab('mic')">🎙️ 喊话查岗</div><div class="p29-tab ${st.tab==='iot'?'on':''}" onclick="APP29.setTab('iot')">🎛️ 参数遥控</div><div class="p29-tab ${st.tab==='pet'?'on':''}" onclick="APP29.setTab('pet')">🐱 激光逗猫</div><div class="p29-tab ${st.tab==='ai'?'on':''}" onclick="APP29.setTab('ai')">🎞️ 偷拍库(${AI_CLIPS.length})</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
