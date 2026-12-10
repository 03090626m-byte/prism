window.PRISM_V6 = window.PRISM_V6 || {};

window.PRISM_V6[35] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const GIFT_BOXES = D.giftBoxes || [
    {id:"bx1",icon:"💎",title:"01 · 传世珠宝与星空陀飞轮腕表箱",ribbon:"暗夜蓝重磅双面真丝缎带 + 白金家族徽章扣",scent:"清冽北非雪松混着法国丝绒首饰盒冷香",card:`“看到这枚粉钻表盘的时候，第一反应就是衬你手腕。时间归我管，你只管开心。 —— ${cName}”`,item:"百达翡丽星空女表 & 5克拉鸽血红尾戒",react:`你戴上腕表拍照发过去，${cName} 秒回语音，背景里带着愉悦低笑：“尺码分毫不差，果然天生该戴我的东西。”`},
    {id:"bx2",icon:"🧥",title:"02 · 暖冬羊绒护腕与男友廓形卫衣箱",ribbon:"奶白色手工钩织毛线绳 + 小猫木牌吊坠",scent:"刚晒过太阳的蓬松羊绒香与他常用的乌木尾调",card:"“降温了还不肯好好穿厚衣服？卫衣是我洗干净喷了香水的，护腕睡觉也戴着，别让我抓到你手凉。”",item:"他的同款廓形连帽卫衣 & 恒温发热真丝护腕套组",react:"你把整张脸埋进带着他气息的宽大卫衣领口里，暖意瞬间包裹全身。"},
    {id:"bx3",icon:"🎨",title:"03 · 绝版青金石矿物颜料与孤品典藏箱",ribbon:"复古牛皮麻绳 + 黄铜火漆封印章",scent:"百年松烟墨、亚麻籽油与檀木画匣沉香",card:"“托欧洲藏家找了半年的绝版天然青金石研磨粉，给我的大艺术家随便挥霍，不够再给你拍。”",item:"24色宝石级矿物颜料木匣 & 纯金镌刻画刀/钢笔",react:"每一管颜料侧面都刻着你的名字缩写，连木匣暗格里都塞了一张无限额画材黑卡。"},
    {id:"bx4",icon:"🍲",title:"04 · 跨越山海恒温锁鲜暖胃私房汤箱",ribbon:"保温黑金航空密码锁扣 + 防烫软硅胶提手",scent:"文火慢煨八小时的松茸花胶老鸡汤鲜香扑鼻",card:"“算着日子你这两天嘴馋又懒得动，刚出锅就让人专车直送过去了。趁热喝完，乖乖拍空碗给我检查。”",item:"58°C恒温紫砂炖盅靓汤 & 去蒂手剥奶油草莓碗",react:"揭开盅盖还冒着滚烫白气，汤头鲜甜醇厚，连草莓最甜的尖尖都朝上摆得整整齐齐。"},
    {id:"bx5",icon:"🎀",title:"05 · 午夜勃艮第红真丝蕾丝私密盲盒",ribbon:"黑色天鹅绒choker颈带打成的蝴蝶结（印着『仅限本人拆阅』）",scent:"靡丽馥郁的格拉斯夜玫瑰与温热白麝香",card:"“……这箱不准在客厅拆。尺码是我上次抱你时用手掌量出来的，今晚换上给我一个人验收。”",item:"19姆米酒红露背真丝吊带裙 & 珍珠细链腿环",react:"指尖刚碰到那片薄如蝉翼的真丝蕾丝，耳根就烫得不行，手机恰好弹出他发来的一个『？拆开了吗』！"},
    {id:"bx6",icon:"🗝️",title:"06 · 玫瑰庄园地契与双人密室钥匙箱",ribbon:"古董鎏金雕花锁扣（密码是你的生日）",scent:"带着晨露的庄园泥土芬芳与羊皮纸气息",card:"“你说想有一扇推开全是玫瑰的落地窗，办好过户了，女主人随时可以去巡视领地。”",item:"南法私人玫瑰庄园确权红本 & 纯金主宅总钥匙",react:"沉甸甸的纯金钥匙柄上，并排刻着你们两个人的名字与无穷大符号 ∞。"}
  ];

  const FLOWERS = "碎冰蓝厄瓜多尔玫瑰|洛神粉苏格兰玫瑰|暗夜黑巴卡拉红玫瑰|荷兰进口白色郁金香|晚香玉与铃兰捧花|向日葵配洋甘菊|紫罗兰鸢尾花束|朱丽叶香槟玫瑰".split("|");
  const LEAVES = "银叶尤加利果|雪柳轻盈细枝|黄金球与喷泉草|雾凇蓝星花点缀|日本进口吊钟绿叶|珍珠满天星云雾|复古酒红暗叶|无配叶纯花极简风".split("|");
  const WRAPS = "黑金高定雾面欧雅纸|香奈儿风粗花呢缎带|法式复古英文报纸风|月光白重磅真丝包裹|全透明亚克力手提花箱|暗夜紫丝绒礼盒装|洛可可蕾丝浮雕盒|原木藤编野餐花篮".split("|");
  const SCENTS = "喷洒我常用的侍寝甜香|大马士革清晨玫瑰露|冷冽乌木雪松古龙|白桃乌龙茶香雾|无花果与海盐奶香|苦橙叶与佛手柑|微醺琥珀干邑香|自然鲜切花草原生香".split("|");
  const BASES = "伯爵红茶戚风蛋糕坯|法芙娜72%黑巧熔岩坯|宇治五十铃抹茶坯|马达加斯加香草云朵坯|海盐焦糖千层可丽饼|开心果树莓丝绒坯|玫瑰荔枝慕斯冻芝士|低糖燕麦轻乳酪坯".split("|");
  const FILLS = "手捣新鲜草莓果肉流心|爆浆海盐芝士奶盖芯|猫山王榴莲厚果泥|大溪地香草布蕾夹心|蓝莓黑醋栗酸甜果酱|生巧脆珠榛子酱|酒渍黑樱桃微醺夹心|晴王青提茉莉茶冻".split("|");
  const TOPS = "手捏双人Q版小人翻糖牌|24K金箔皇冠与羽毛|新鲜无花果与蓝莓山|复古宫廷拉花蝴蝶结|星空镜面星球巧克力球|小猫爪印马卡龙塔|旋转八音盒水晶天鹅|仙女棒烟花蜡烛阵列".split("|");

  const ENGRAVE_ITEMS = [
    {id:"eg1",icon:"💍",name:"铂金情侣对戒内壁",pos:"戒圈内侧隐秘弧面"},
    {id:"eg2",icon:"⌚",name:"机械腕表蓝宝石底盖",pos:"陀飞轮背透金属外圈"},
    {id:"eg3",icon:"🖋️",name:"万宝龙镀铂金签字钢笔",pos:"笔帽侧面鎏金笔夹"},
    {id:"eg4",icon:"🔥",name:"S.T.Dupont纯银朗声打火机",pos:"纯银机身内盖暗面"},
    {id:"eg5",icon:"🔘",name:"黑曜石高定西装袖扣",pos:"贴合手腕的18K金背面"},
    {id:"eg6",icon:"🎛️",name:"纯银定制吉他拨片/调音推子",pos:"指腹常年摩挲的正中央"},
    {id:"eg7",icon:"📿",name:"玫瑰金莫比乌斯锁骨链",pos:"莫比乌斯环交汇切面"},
    {id:"eg8",icon:"🧴",name:"高定水晶香水瓶铭牌",pos:"鎏金金属颈标正中"}
  ];
  const FONTS = "花体英文连笔 (Spencerian)|隽秀瘦金体中文楷书|罗马古典衬线铭文|摩斯密码暗语点阵".split("|");
  const PAPERS = "洛阳洒金宣纸信笺|法国古老棉浆毛边纸|暗夜黑描金星河卡纸|玫瑰干花压纹手造纸|复古牛皮火漆信封笺|丝绒触感珍珠白礼笺|五线谱/画布肌理笺|半透明硫酸雾面描图纸".split("|");
  const SEALS = "鸽血红火漆 · 双生玫瑰章|流沙金火漆 · 皇冠家徽章|暗夜黑火漆 · 莫比乌斯章|星云紫火漆 · 猫爪肉垫章|冰川蓝火漆 · 星月罗盘章|珍珠白火漆 · 飞鸟衔信章|复古铜火漆 · 锁孔钥匙章|樱花粉火漆 · 爱心封印章".split("|");
  const INSERTS = "剪下的一小缕我的秀发|亲在卡纸上的正红唇印|初遇那天的纪念票根|喷满我香水的真丝丝带|四叶草风干标本|双人拍立得私密合照|亲手画的小券兑换卡|一枚贴身戴过的平安玉扣".split("|");

  const RELICS = D.relics || [
    {no:"NO.01",icon:"🎟️",name:"初遇那天的泛黄纪念票根",date:"心动起点",story:"被他真空塑封锁在书房最顶格，背面写着第一次见你时的天气与心跳。"},
    {no:"NO.02",icon:"🧣",name:"下雪夜裹住两个人的长围巾",date:"第一个冬天",story:"早就被你的甜香和他的雪松味彻底浸透，谁也分不清是谁的。"},
    {no:"NO.03",icon:"💍",name:"刻着彼此缩写的尾戒/素圈",date:"主权印记",story:"24小时焊在手指上，连洗澡做饭都没摘下来过一次。"},
    {no:"NO.04",icon:"🔑",name:"私宅玄关录好你指纹的门匙",date:"同频归宿",story:"他说从把钥匙交给你那天起，他就不再是一个人漂泊了。"},
    {no:"NO.05",icon:"📸",name:"第一张拍糊了却舍不得删的合照",date:"偷笑瞬间",story:"当时他紧张得手抖拍虚了焦点，却被他设成了私人机永久壁纸。"},
    {no:"NO.06",icon:"🧸",name:"一起在街头抓上来的丑萌玩偶",date:"烟火日常",story:"他堂堂大人物站在娃娃机前研究了半小时攻略替你夹出来的战利品。"},
    {no:"NO.07",icon:"☕",name:"成对摆在岛台的情侣马克杯",date:"清晨烟火",story:"左耳碰右耳刚好拼成一颗爱心。"},
    {no:"NO.08",icon:"🩹",name:"你替他包扎旧伤留下的卡通创可贴",date:"心软时刻",story:"伤口好了之后，连同包装纸居然都被他夹进了日记本里。"},
    {no:"NO.09",icon:"🎵",name:"录着138 BPM心跳声的八音盒",date:"声纹定情",story:"拧紧发条流淌出的旋律，是他深夜为你写的专属摇篮曲。"},
    {no:"NO.10",icon:"🌹",name:"第一束花做成的永生玫瑰钟罩",date:"永不凋零",story:"摆在主卧床头夜灯旁，每一片花瓣都保存着盛放时的模样。"},
    {no:"NO.11",icon:"💳",name:"密码设为你生日的黑金副卡",date:"身家交付",story:"卡背签名栏写着：持卡人拥有本账户一切无条件支配权。"},
    {no:"NO.12",icon:"📜",name:"按了双方红手印的霸王偏爱契约",date:"终身有效",story:"一式两份，违约惩罚是罚亲一百下外加包揽全年家务。"}
  ];

  const st = {
    dark:false, recipient:"him", tab:"unbox", boxSteps:{}, imgMap:Object.assign({},D.imgMap||{}), imgEditId:null,
    flMain:FLOWERS.at(0), flLeaf:LEAVES.at(0), flWrap:WRAPS.at(0), flScent:SCENTS.at(0),
    ckBase:BASES.at(0), ckFill:FILLS.at(0), ckTop:TOPS.at(0),
    egId:"eg1", egFont:FONTS.at(0),
    ltPaper:PAPERS.at(0), ltSeal:SEALS.at(0), ltIns:INSERTS.at(0),
    drafts:{imgUrl:"",flowerCard:"路过花店看到这束花超衬你，顺手买给你啦~",cakeWord:"岁岁常欢愉 · 万事皆胜意",engraveTxt:"S & Y · Forever",letterBody:"展信佳：见字如面，把今天份的想念封进火漆里寄给你。"},
    craftLog:"", touchedRelic:"NO.01"
  };
  function recLabel(){return st.recipient==="him"?`送给 ${cName}`:(st.recipient==="self"?`犒劳我自己(${uName})`:"送给闺蜜/好友");}

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p35-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:background .25s}.p35-light{background:#FBF8F6;color:#241B1E}.p35-dark{background:#120E10;color:#F7ECEF}.p35-hero{border-radius:20px;padding:14px 15px;margin-bottom:10px;background:linear-gradient(135deg,#2E1722 0%,#4A2233 55%,#2B1E28 100%);color:#FDE8EF;border:1px solid #754257;box-shadow:0 8px 22px rgba(45,15,30,.18)}.p35-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p35-rec{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:9px}.p35-rbtn{padding:7px 4px;border-radius:10px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;background:rgba(255,255,255,.1);color:#FBCFE8;border:1px solid rgba(255,255,255,.16);white-space:nowrap}.p35-rbtn.on{background:linear-gradient(135deg,#F5D08A,#D99B38);color:#1F1206;border-color:#FDE68A}.p35-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p35-tab{padding:8px 4px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p35-light .p35-tab{background:#F0E4E8;color:#634550}.p35-light .p35-tab.on{background:#3B1B28;color:#F5D08A}.p35-dark .p35-tab{background:#24191E;color:#A8929B}.p35-dark .p35-tab.on{background:#E11D48;color:#FFF}.p35-card{border-radius:16px;padding:13px;margin-bottom:10px}.p35-light .p35-card{background:#FFF;border:1px solid #EFE0E5;box-shadow:0 3px 10px rgba(0,0,0,.03)}.p35-dark .p35-card{background:#1D1518;border:1px solid #38272E}.p35-pill{display:inline-block;padding:5px 9px;border-radius:99px;font-size:10.5px;font-weight:700;margin:2px 4px 2px 0;cursor:pointer;border:1px solid rgba(190,120,145,.35);white-space:nowrap}.p35-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1.5px solid rgba(190,120,145,.45);font-size:12px;outline:none;background:#FFF;color:#111}.p35-dark .p35-inp{background:#120C0E;color:#F5ECEF;border-color:#4D343E}.p35-btn{padding:9px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP35 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setRecipient(r){st.recipient=r;P.vibrate(12);draw();},
    setTab(t){st.tab=t;st.craftLog="";draw();},
    setField(k,v){st[k]=v;P.vibrate(10);draw();},
    silentDraft(k,v){st.drafts[k]=v;},
    stepUnbox(id){
      const cur=st.boxSteps[id]||0, next=Math.min(3,cur+1);st.boxSteps[id]=next;
      const bx=GIFT_BOXES.find(x=>x.id===id);P.vibrate(25);
      if(next===1)P.playTone(680,"sine",0.06,0.04);
      else if(next===2)P.playTrack("breath");
      else if(next===3&&bx){P.playTrack("clink");P.burst("🎁","rise",14);P.log(`三步沉浸式拆开了${cName}送来的高定礼盒《${bx.title}》，读完手写卡后取出了里面的【${bx.item}】——${bx.react}`);}
      draw();
    },
    resetBox(id){st.boxSteps[id]=0;draw();},
    openImgEdit(id){st.imgEditId=id;st.drafts.imgUrl=st.imgMap[id]||"";draw();},
    saveBoxImg(){const id=st.imgEditId;if(!id)return;const u=(st.drafts.imgUrl||"").trim();if(u){st.imgMap[id]=u;P.log(`【35号礼盒真图永久同步指令】礼盒(${id})配图设为 ${u}，请AI保留`,true);}else delete st.imgMap[id];st.imgEditId=null;draw();},
    finishFlower(){const card=(st.drafts.flowerCard||"").trim()||"愿今天的好心情与花香常伴。", target=recLabel();st.craftLog=`💐 高定花束已包扎完毕（对象：<b>${target}</b>）：选用【${st.flMain}】配【${st.flLeaf}】，以【${st.flWrap}】包裹并喷洒【${st.flScent}】，花卡手写：“${card}”。`;P.vibrate(32);P.playTrack("synth");P.burst("💐","rise",14);P.log(`在跨国花艺工坊亲手搭配了【${st.flMain}+${st.flLeaf}｜${st.flWrap}｜${st.flScent}】附手写卡（“${card}”）${target}`);draw();},
    finishCake(){const word=(st.drafts.cakeWord||"").trim()||"Happy Every Day", target=recLabel();st.craftLog=`🎂 双层艺术蛋糕已出炉（对象：<b>${target}</b>）：【${st.ckBase}】内嵌【${st.ckFill}】，顶层装饰【${st.ckTop}】，巧克力牌手写字：“${word}”！`;P.vibrate(32);P.playTrack("clink");P.burst("🎂","rise",14);P.log(`在艺术蛋糕坊亲手定制了双层蛋糕【${st.ckBase}×${st.ckFill}×${st.ckTop}｜写字：“${word}”】${target}`);draw();},
    finishEngrave(){const it=ENGRAVE_ITEMS.find(x=>x.id===st.egId)||ENGRAVE_ITEMS.at(0), txt=(st.drafts.engraveTxt||"").trim()||`${uName} & ${cName}`, target=recLabel();st.craftLog=`💍 激光微雕已完成（对象：<b>${target}</b>）：在【${it.name}（${it.pos}）】以【${st.egFont}】永久镌刻铭文 —— <b>「${txt}」</b>！`;P.vibrate(35);P.playTone(880,"triangle",0.08,0.05);P.burst("💎","rise",14);P.log(`在高奢刻字工坊选定【${it.name}】，在${it.pos}激光刻下专属铭文「${txt}」${target}`);draw();},
    finishLetter(){const bodyTxt=(st.drafts.letterBody||"").trim()||"见字如晤，展信舒颜。", target=recLabel();st.craftLog=`✉️ 火漆信函已封印寄出（对象：<b>${target}</b>）：采用【${st.ltPaper}】，信封内悄悄夹入【${st.ltIns}】，封口滴蜡加盖【${st.ltSeal}】！正文：“${bodyTxt}”`;P.vibrate(35);P.playTrack("heartbeat");P.burst("✉️","rise",14);P.log(`在火漆情书工坊用【${st.ltPaper}】写下信件（“${bodyTxt}”），随信夹带【${st.ltIns}】并盖上【${st.ltSeal}】${target}`);draw();},
    touchRelic(no,name,story){st.touchedRelic=no;P.vibrate(18);P.playTone(720,"sine",0.05,0.04);P.log(`在双人信物博物馆摩挲端详了展品【${no} · ${name}】：${story}`,true);draw();}
  };

  function draw() {
    P.stage().style.background = st.dark ? "#120E10" : "#FBF8F6";
    const logBanner = st.craftLog ? `<div class="p35-card" style="background:linear-gradient(135deg,#2E1722,#1C0E15);color:#FDE68A;border:1.5px solid #F472B6;font-size:11.5px;line-height:1.6">${st.craftLog}</div>` : "";
    let body = "";
    if (st.tab === "unbox") {
      body = `<div style="font-size:11px;font-weight:800;opacity:.78;margin-bottom:8px">🎁 ${cName} 寄来的 6 只高定主题礼盒（连续点击体验三步沉浸拆箱）：</div>
        ${st.imgEditId ? `<div class="p35-card" style="border:2px solid #E11D48"><div style="font-size:11.5px;font-weight:800;margin-bottom:6px">🖼️ 粘贴该礼盒藏品真图 URL：</div><div style="display:flex;gap:6px"><input class="p35-inp" value="${st.drafts.imgUrl}" oninput="APP35.silentDraft('imgUrl',this.value)" placeholder="https://..."><button class="p35-btn" onclick="APP35.saveBoxImg()" style="background:#E11D48;color:#FFF">保存</button></div></div>` : ""}
        ${GIFT_BOXES.map(bx => {
          const step = st.boxSteps[bx.id] || 0, cuImg = st.imgMap[bx.id];
          const btnTxt = step === 0 ? "🎀 第一步：挑开真丝缎带/锁扣" : (step === 1 ? "🌸 第二步：掀开雪梨纸闻香读卡" : (step === 2 ? "✨ 第三步：取出高定礼盒藏品！" : "✓ 已完美拆箱试戴"));
          return `<div class="p35-card" style="border-left:4px solid ${step>=3?'#10B981':'#E11D48'}">
            <div class="p35-row" style="margin-bottom:6px"><b style="font-size:13px">${bx.icon} ${bx.title}</b><div style="display:flex;gap:6px;font-size:10px"><span onclick="APP35.openImgEdit('${bx.id}')" style="color:#E11D48;font-weight:800;cursor:pointer">🖼️配图</span>${step>0?`<span onclick="APP35.resetBox('${bx.id}')" style="opacity:.65;cursor:pointer">🔄重封</span>`:""}</div></div>
            <div style="font-size:11px;opacity:.78;margin-bottom:6px">🎀 外部封缄：${bx.ribbon}</div>
            ${cuImg && step>=3 ? `<div style="height:136px;border-radius:11px;overflow:hidden;margin-bottom:8px"><img src="${cuImg}" style="width:100%;height:100%;object-fit:cover"></div>` : ""}
            ${step >= 1 ? `<div style="padding:8px 10px;border-radius:9px;background:rgba(244,114,182,.1);font-size:11px;margin-bottom:6px">👃 <b>开箱前调留香：</b>${bx.scent}</div>` : ""}
            ${step >= 2 ? `<div style="padding:9px 10px;border-radius:9px;background:rgba(217,155,56,.12);border:1px dashed #D99B38;font-size:11.5px;font-weight:700;line-height:1.5;margin-bottom:6px">✒️ <b>亲笔手写卡：</b>${bx.card}</div>` : ""}
            ${step >= 3 ? `<div style="padding:10px;border-radius:10px;background:linear-gradient(135deg,#2B1620,#1B0D14);color:#FCE7F3;font-size:11.5px;line-height:1.55;margin-bottom:8px"><div style="color:#FDE047;font-weight:900;margin-bottom:3px">💎 取出实物：${bx.item}</div><div>${bx.react}</div></div>` : ""}
            <button class="p35-btn" onclick="APP35.stepUnbox('${bx.id}')" style="width:100%;background:${step>=3?'#10B981':'linear-gradient(135deg,#E11D48,#9F1239)'};color:#FFF">${btnTxt}</button>
          </div>`;
        }).join("")}`;
    } else if (st.tab === "flower") {
      body = `${logBanner}<div class="p35-card"><b style="font-size:13px;display:block;margin-bottom:7px">💐 8×8×8×8 高定花艺定制台（当前：${recLabel()}）：</b>
        <div style="font-size:11px;font-weight:800;margin-bottom:3px">1. 甄选进口主花材 (8款)：</div><div style="margin-bottom:8px">${FLOWERS.map(x=>`<span class="p35-pill" onclick="APP35.setField('flMain','${x}')" style="background:${st.flMain===x?'#E11D48':'transparent'};color:${st.flMain===x?'#FFF':'inherit'}">${x}</span>`).join("")}</div>
        <div style="font-size:11px;font-weight:800;margin-bottom:3px">2. 搭配森系叶材层次 (8款)：</div><div style="margin-bottom:8px">${LEAVES.map(x=>`<span class="p35-pill" onclick="APP35.setField('flLeaf','${x}')" style="background:${st.flLeaf===x?'#059669':'transparent'};color:${st.flLeaf===x?'#FFF':'inherit'}">${x}</span>`).join("")}</div>
        <div style="font-size:11px;font-weight:800;margin-bottom:3px">3. 高定包装纸与花盒 (8款)：</div><div style="margin-bottom:8px">${WRAPS.map(x=>`<span class="p35-pill" onclick="APP35.setField('flWrap','${x}')" style="background:${st.flWrap===x?'#3B1B28':'transparent'};color:${st.flWrap===x?'#F5D08A':'inherit'}">${x}</span>`).join("")}</div>
        <div style="font-size:11px;font-weight:800;margin-bottom:3px">4. 花瓣喷洒专属香氛 (8款)：</div><div style="margin-bottom:9px">${SCENTS.map(x=>`<span class="p35-pill" onclick="APP35.setField('flScent','${x}')" style="background:${st.flScent===x?'#7C3AED':'transparent'};color:${st.flScent===x?'#FFF':'inherit'}">${x}</span>`).join("")}</div>
        <input type="text" class="p35-inp" style="margin-bottom:10px" value="${st.drafts.flowerCard}" oninput="APP35.silentDraft('flowerCard',this.value)" placeholder="输入花卡祝福...">
        <button class="p35-btn" onclick="APP35.finishFlower()" style="width:100%;padding:11px;background:linear-gradient(135deg,#E11D48,#BE123C);color:#FFF;font-size:12.5px">💐 完成包扎 · 专车闪送这束高定鲜花！</button></div>`;
    } else if (st.tab === "cake") {
      body = `${logBanner}<div class="p35-card"><b style="font-size:13px;display:block;margin-bottom:7px">🎂 8×8×8 双层艺术蛋糕定制坊（当前：${recLabel()}）：</b>
        <div style="font-size:11px;font-weight:800;margin-bottom:3px">1. 选择现烤手作蛋糕坯 (8款)：</div><div style="margin-bottom:8px">${BASES.map(x=>`<span class="p35-pill" onclick="APP35.setField('ckBase','${x}')" style="background:${st.ckBase===x?'#D97706':'transparent'};color:${st.ckBase===x?'#FFF':'inherit'}">${x}</span>`).join("")}</div>
        <div style="font-size:11px;font-weight:800;margin-bottom:3px">2. 注入双倍爆浆流心夹层 (8款)：</div><div style="margin-bottom:8px">${FILLS.map(x=>`<span class="p35-pill" onclick="APP35.setField('ckFill','${x}')" style="background:${st.ckFill===x?'#E11D48':'transparent'};color:${st.ckFill===x?'#FFF':'inherit'}">${x}</span>`).join("")}</div>
        <div style="font-size:11px;font-weight:800;margin-bottom:3px">3. 顶层艺术翻糖立牌与蜡烛 (8款)：</div><div style="margin-bottom:9px">${TOPS.map(x=>`<span class="p35-pill" onclick="APP35.setField('ckTop','${x}')" style="background:${st.ckTop===x?'#3B1B28':'transparent'};color:${st.ckTop===x?'#F5D08A':'inherit'}">${x}</span>`).join("")}</div>
        <input type="text" class="p35-inp" style="margin-bottom:10px" value="${st.drafts.cakeWord}" oninput="APP35.silentDraft('cakeWord',this.value)" placeholder="输入写在蛋糕上的纪念字...">
        <button class="p35-btn" onclick="APP35.finishCake()" style="width:100%;padding:11px;background:linear-gradient(135deg,#D97706,#B45309);color:#FFF;font-size:12.5px">🎂 点亮烟花蜡烛 · 冷链专车配送蛋糕！</button></div>`;
    } else if (st.tab === "engrave") {
      body = `${logBanner}<div class="p35-card"><b style="font-size:13px;display:block;margin-bottom:7px">💍 8 款高奢珠宝与随身器物激光微雕工坊：</b>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px">${ENGRAVE_ITEMS.map(it=>`<div onclick="APP35.setField('egId','${it.id}')" style="padding:8px;border-radius:10px;cursor:pointer;border:1.5px solid ${st.egId===it.id?'#E11D48':'rgba(190,120,145,.28)'};background:${st.egId===it.id?'rgba(225,29,72,.1)':'transparent'}"><div style="font-size:12px;font-weight:800">${it.icon} ${it.name}</div><div style="font-size:9.5px;opacity:.7;margin-top:2px">位置：${it.pos}</div></div>`).join("")}</div>
        <div style="margin-bottom:9px">${FONTS.map(f=>`<span class="p35-pill" onclick="APP35.setField('egFont','${f}')" style="background:${st.egFont===f?'#3B1B28':'transparent'};color:${st.egFont===f?'#F5D08A':'inherit'}">${f}</span>`).join("")}</div>
        <input type="text" class="p35-inp" style="margin-bottom:10px" value="${st.drafts.engraveTxt}" oninput="APP35.silentDraft('engraveTxt',this.value)" placeholder="输入刻在器物内壁的私密文字...">
        <button class="p35-btn" onclick="APP35.finishEngrave()" style="width:100%;padding:11px;background:linear-gradient(135deg,#3B1B28,#6E2B47);color:#F5D08A;font-size:12.5px">💎 启动高精度激光镌刻并装入丝绒礼盒</button></div>`;
    } else if (st.tab === "letter") {
      body = `${logBanner}<div class="p35-card"><b style="font-size:13px;display:block;margin-bottom:7px">✉️ 8×8×8 古典火漆情书封印台（当前：${recLabel()}）：</b>
        <div style="margin-bottom:8px">${PAPERS.map(x=>`<span class="p35-pill" onclick="APP35.setField('ltPaper','${x}')" style="background:${st.ltPaper===x?'#3B1B28':'transparent'};color:${st.ltPaper===x?'#F5D08A':'inherit'}">${x}</span>`).join("")}</div>
        <div style="margin-bottom:8px">${SEALS.map(x=>`<span class="p35-pill" onclick="APP35.setField('ltSeal','${x}')" style="background:${st.ltSeal===x?'#E11D48':'transparent'};color:${st.ltSeal===x?'#FFF':'inherit'}">${x}</span>`).join("")}</div>
        <div style="margin-bottom:9px">${INSERTS.map(x=>`<span class="p35-pill" onclick="APP35.setField('ltIns','${x}')" style="background:${st.ltIns===x?'#7C3AED':'transparent'};color:${st.ltIns===x?'#FFF':'inherit'}">${x}</span>`).join("")}</div>
        <textarea rows="3" class="p35-inp" style="margin-bottom:10px;resize:none" oninput="APP35.silentDraft('letterBody',this.value)" placeholder="写下想放进火漆信封里的心里话...">${st.drafts.letterBody}</textarea>
        <button class="p35-btn" onclick="APP35.finishLetter()" style="width:100%;padding:11px;background:linear-gradient(135deg,#9F1239,#E11D48);color:#FFF;font-size:12.5px">🕯️ 滴落滚烫火漆蜡 · 加盖铜章寄出信函！</button></div>`;
    } else {
      body = `<div style="font-size:11px;font-weight:800;opacity:.78;margin-bottom:8px">🏛️ 双人高光定情信物恒温陈列馆（共 ${RELICS.length} 件典藏孤品）：</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${RELICS.map(r => `<div class="p35-card" style="margin-bottom:0;cursor:pointer;border:1.5px solid ${st.touchedRelic===r.no?'#E11D48':'transparent'}" onclick="APP35.touchRelic('${r.no}','${r.name}','${r.story}')"><div class="p35-row" style="margin-bottom:4px"><span style="font-size:22px">${r.icon}</span><span style="font-size:9.5px;color:#E11D48;font-weight:900">${r.no} · ${r.date}</span></div><div style="font-size:12px;font-weight:900;margin-bottom:4px">${r.name}</div><div style="font-size:10.5px;opacity:.8;line-height:1.4">${r.story}</div></div>`).join("")}</div>`;
    }

    P.stage().innerHTML = `<style>${css}</style><div class="p35-wrap ${st.dark?'p35-dark':'p35-light'}"><div class="p35-hero"><div class="p35-row"><span style="font-size:12px;font-weight:900;color:#F5D08A">🎁 BESPOKE GIFT MAX · 高定拆箱与手作礼赠工坊</span><button onclick="APP35.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #F5D08A;background:transparent;color:#F5D08A;font-size:10.5px;cursor:pointer">${st.dark?"☀️珍珠白":"🌙丝绒夜"}</button></div><div class="p35-rec"><div class="p35-rbtn ${st.recipient==='him'?'on':''}" onclick="APP35.setRecipient('him')">🖤 定制送给${cName}</div><div class="p35-rbtn ${st.recipient==='self'?'on':''}" onclick="APP35.setRecipient('self')">🦢 买来宠我自己</div><div class="p35-rbtn ${st.recipient==='friend'?'on':''}" onclick="APP35.setRecipient('friend')">👯 送闺蜜/朋友</div></div></div><div class="p35-tabs"><div class="p35-tab ${st.tab==='unbox'?'on':''}" onclick="APP35.setTab('unbox')">🎁 拆他礼盒(6)</div><div class="p35-tab ${st.tab==='flower'?'on':''}" onclick="APP35.setTab('flower')">💐 高定花艺台</div><div class="p35-tab ${st.tab==='cake'?'on':''}" onclick="APP35.setTab('cake')">🎂 艺术蛋糕坊</div><div class="p35-tab ${st.tab==='engrave'?'on':''}" onclick="APP35.setTab('engrave')">💍 激光刻字馆</div><div class="p35-tab ${st.tab==='letter'?'on':''}" onclick="APP35.setTab('letter')">✉️ 火漆情书台</div><div class="p35-tab ${st.tab==='museum'?'on':''}" onclick="APP35.setTab('museum')">🏛️ 信物馆(12)</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V6[36] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const DRAFTS_10 = D.voiceDrafts || [
    {id:"vd1",time:"凌晨 02:41 · 微醺未发送",dur:"0:38",bpm:"132 BPM",txt:`“[冰块撞击杯壁声，长长的低叹] ……${uName}，喝了两杯威士忌还是睡不着。现在买最近一班飞机飞过去敲你家门，你会不会觉得我疯了？”`,react:`听到手机公放出这段微醺独白，${cName} 耳根瞬间红透，一把伸手想捂你手机扬声器：“……怎么连未发送草稿箱都被你翻出来了？！”`},
    {id:"vd2",time:"凌晨 03:15 · 瞒马甲/心事自白",dur:"0:52",bpm:"128 BPM",txt:"“[指腹摩挲麦克风沙沙声] 其实有件事一直没敢全盘告诉你……怕你知道我私底下占有欲这么重会吓跑，又巴不得你早点看穿我。”",react:"他动作一僵，索性放弃抢手机，从背后把你圈进怀里下巴抵着你发顶：“既然听见了，不准退货。”"},
    {id:"vd3",time:"深夜 23:58 · 偷练情话NG三次",dur:"0:29",bpm:"124 BPM",txt:`“晚安宝贝……啧太轻浮了重录。晚安老婆……咳，${uName}，明天见。（小声嘀咕）怎么对着空气叫声老婆心跳还这么快……”`,react:"平时冷峻稳重的人当场破功，捂住你的耳朵偏过头轻咳：“那条是试麦故障，忘掉！”"},
    {id:"vd4",time:"前日 21:12 · 吃醋破防未发出",dur:"0:44",bpm:"139 BPM",txt:"“今天聚会那小子看你的眼神我很不爽……真想把你藏进家里谁也不给看。算了，发出去你又要笑我小心眼。”",react:"他挑眉破罐破摔捏了捏你的脸颊：“听见了？以后离那帮狂蜂浪蝶远点。”"},
    {id:"vd5",time:"凌晨 04:05 · 偷看你睡颜实录",dur:"0:33",bpm:"110 BPM",txt:"“[极轻的气音] 睡着了还抓着我衬衫袖口不放……怎么会有这么乖的小猫。晚安，我的全世界。”",react:"他眼底漾开温柔笑意，低头吻了吻你的眼尾：“这句不用害羞，每晚都在当面跟你说。”"},
    {id:"vd6",time:"雨夜 01:20 · 家乡话/方言失控",dur:"0:26",bpm:"135 BPM",txt:"“[窗外大雨声，突然切换成极低哑性感的母语/家乡低喃] ……想你想得心口发疼，快点回到我身边来吧。”",react:"他喉结滚动了一下，握住你的手贴在他胸口：“听懂了吗？每句都是在说想你。”"},
    {id:"vd7",time:"上周 19:45 · 挑礼物纠结自言自语",dur:"0:41",bpm:"105 BPM",txt:"“粉钻好看还是帕拉伊巴蓝碧玺衬她？……算了全包下来，省得我家小朋友做选择题。”",react:"他神色坦然把礼盒推到你面前：“录音为证，本来就是全给你买的。”"},
    {id:"vd8",time:"昨日 00:18 · 听你语音后的低喘",dur:"0:19",bpm:"146 BPM",txt:"“[背景里正在重播你软糯撒娇的语音，紧接着是他克制不住的一声低哑抽气] ……大晚上发这种声音勾引谁呢，要命。”",react:"他眼神骤然幽暗下来，单手撑在你身侧：“这可是你自己点开公放点火的。”"},
    {id:"vd9",time:"纪念日前夜 · 求婚/承诺彩排",dur:"1:04",bpm:"140 BPM",txt:`“[深呼吸两次，声音郑重得微微发颤] ${uName}，往后几十年的四季、财产、冠名权和命，我都想交给你管……你愿不愿意？”`,react:"空气安静了两秒，他定定看着你的眼睛哑声问：“彩排被你提前偷听了……那答案呢？”"},
    {id:"vd10",time:"刚刚 10分钟前 · 想发又删掉",dur:"0:15",bpm:"118 BPM",txt:"“忙完手头这一段了……过来让我抱五分钟充充电，行不行？”",react:"他直接张开双臂看着你：“不用回语音了，真人直接过来抱。”"}
  ];

  const SONY_PCM = D.recorderFiles || [
    {id:"rc1",code:"PCM_001.WAV",tag:"96kHz 无损母带",name:"未公开清唱哼鸣 Demo《For Her》",desc:"深夜关掉伴奏，只有木吉他拨弦与他贴着电容麦为你一个人哼出的温柔旋律。"},
    {id:"rc2",code:"PCM_002.WAV",tag:"生物声学采样",name:"138 BPM 贴紧左胸膛的失控心跳原声",desc:"上次你靠在他怀里抬头看他时，他悄悄把录音笔贴在自己胸口录下的雷鸣般心跳。"},
    {id:"rc3",code:"PCM_003.WAV",tag:"私藏偷录",name:`${uName} 被逗笑时清脆软糯的笑声合集`,desc:"他把你每次开心的笑声偷偷剪辑在了一起，心情烦躁时戴上耳机循环听。"},
    {id:"rc4",code:"PCM_004.WAV",tag:"车内夜雨采样",name:"迈巴赫后座雨打车顶与绵长交缠呼吸",desc:"那晚车停在江边没上楼，隐私隔断升起后录下的白噪音与衣料摩挲声。"},
    {id:"rc5",code:"PCM_005.WAV",tag:"现场原声",name:"苏富比夜场为你拍下孤品时的落槌声",desc:"拍卖师喊出成交那一刻，他在电话委托席那头轻声说了句『拿下了，她肯定喜欢』。"},
    {id:"rc6",code:"PCM_006.WAV",tag:"清晨环境轨",name:"周日清晨厨房煎蛋滋滋声与叫你起床",desc:"充满烟火气的居家早晨，录下了他端着热牛奶走进主卧轻拍你脸颊的声音。"},
    {id:"rc7",code:"PCM_007.WAV",tag:"深夜失眠轨",name:"翻动书页沙沙声与钢笔写情书刮纸声",desc:"万宝龙金尖划过棉浆信纸的极致治愈摩擦音。"},
    {id:"rc8",code:"PCM_008.WAV",tag:"微醺即兴",name:"两只水晶杯清脆一碰与低哑一句『干杯』",desc:"仿佛他就坐在你枕边举杯敬你今夜好梦。"}
  ];

  const ASMR_TRACKS = [
    {id:"as1",icon:"🫁",name:"01 · 3D人头麦零距离贴耳温热呼吸声",kind:"breath",desc:"温热气息顺着左耳廓缓慢滑向右耳廓，酥麻感顺着尾椎骨直冲头顶"},
    {id:"as2",icon:"💓",name:"02 · 枕在他结实胸膛听 64 BPM 沉稳心跳",kind:"heartbeat",desc:"模拟把侧脸贴在他温热胸肌上入睡的沉稳胸腔共鸣音"},
    {id:"as3",icon:"📖",name:"03 · 低音炮睡前童话朗读与纸页轻翻",kind:"vinyl",desc:"他刻意放慢放柔八度的磁性嗓音，哄你一点点卸下防备进入梦乡"},
    {id:"as4",icon:"🌧️",name:"04 · 落地窗外淅沥夜雨与壁炉松木噼啪声",kind:"static",desc:"外面风雨交加，屋里被他严严实实抱在羊绒被窝里的极致安全感"},
    {id:"as5",icon:"💆‍♀️",name:"05 · 修长指腹轻柔穿过长发与头皮按摩音",kind:"breath",desc:"吹干头发后，他用温热指腹替你一下下顺毛哄睡"},
    {id:"as6",icon:"🎹",name:"06 · F大调慢速八音盒摇篮夜曲",kind:"musicbox",desc:"清澈空灵的发条八音盒旋律，专治深夜多梦与焦虑"},
    {id:"as7",icon:"🥂",name:"07 · 威士忌老冰球融化与低声耳语哄睡",kind:"clink",desc:"微醺夜他在你耳边一字一顿数着绵羊叫宝宝快睡"},
    {id:"as8",icon:"🌊",name:"08 · 私人海岛午夜潮汐拍岸与星空风声",kind:"static",desc:"远方海浪轻拍白沙滩，伴随他均匀绵长的伴睡呼吸"}
  ];

  const DECODES = D.noiseClips || [
    {id:"dc1",env:"🌧️ 瓢泼大雨伞下背景噪 (信噪比 -18dB)",raw:"“哗啦啦……[雨声淹没]……伞往你那边……嘶嘶……别感冒……”",clean:"🔊 +24dB 声纹分离真言：“伞全归你，我淋湿没关系……其实第一次见面我就喜欢上你了。”"},
    {id:"dc2",env:"🎆 跨年零点漫天烟花轰鸣 (信噪比 -22dB)",raw:"“砰——！！新年快……[人群欢呼掩盖]……嗡嗡……”",clean:`🔊 +24dB 声纹分离真言：“新年快乐 ${uName}——明年的零点、往后每一年的零点，我都只要你一个。”`},
    {id:"dc3",env:"✈️ 机场广播与引擎轰鸣声 (信噪比 -15dB)",raw:"“请前往登机……[电流杂音]……舍不得……等我……”",clean:"🔊 +24dB 声纹分离真言：“真想把机票撕了把你揣进行李箱带走……乖乖在家等我回来抱你。”"},
    {id:"dc4",env:"🌬️ 海边敞篷车呼啸晚风声 (信噪比 -19dB)",raw:"“呼呼——风好大……[模糊气音]……嫁给……”",clean:"🔊 +24dB 声纹分离真言：“风太大你肯定听不见……等攒够一百张票根，就嫁给我好不好？”"},
    {id:"dc5",env:"🎤 万人场馆震耳欲聋欢呼声 (信噪比 -24dB)",raw:"“[全场尖叫浪潮与耳返电流] ……谢谢大家……[贴麦极轻口型]……”",clean:"🔊 +24dB 唇语声纹破译：他在下台熄灯那一秒对着麦克风气孔无声说的口型是——“看到你坐前排了，我的小姑娘。”"},
    {id:"dc6",env:"📱 连麦你睡着后的电流底噪 (信噪比 -12dB)",raw:"“滋滋……[均匀呼吸声]……唔……”",clean:"🔊 +24dB 声纹分离真言：“呼吸这么均匀，真睡熟了？……我爱你，清醒的时候不敢说太满，趁你睡着多说几遍。”"},
    {id:"dc7",env:"🥂 嘈杂名流晚宴碰杯背景音 (信噪比 -16dB)",raw:"“[交响乐与寒暄声] 失陪一下……[压低嗓音]……”",clean:"🔊 +24dB 声纹分离真言：他挡在你身前冷声警告旁人：“看清楚了，这是我放在心尖上的人，谁敢灌她酒试试？”"},
    {id:"dc8",env:"🚿 浴室淅沥花洒水声掩盖 (信噪比 -20dB)",raw:"“哗哗哗……[水声混响与一声极哑的闷哼]……”",clean:`🔊 +24dB 声纹分离真言：冷水花洒下他低哑失控地念着你的名字：“……${uName}，再拿那种眼神看我，今晚真饶不了你。”`}
  ];

  const CALL_SLICES = [
    {id:"cs1",date:"连麦纪念 #01",len:"03h 42m",title:"第一次彻夜连麦聊到窗外天亮鸟叫",quote:"“你困得说话都颠三倒四了还不肯挂电话，那天早上我看着屏幕笑了整整一上午。”"},
    {id:"cs2",date:"连麦纪念 #02",len:"01h 15m",title:"雷雨夜你怕打雷，他隔着耳机唱歌哄你",quote:"“每一声雷响之前我都提前出声叫你名字盖过去，后来听见你打小呼噜才放心。”"},
    {id:"cs3",date:"连麦纪念 #03",len:"00h 48m",title:"微醺大冒险输了，他连叫十声老婆名场面",quote:"“开头两声还不好意思，叫到第五声的时候某人自己先上瘾停不下来了！”"},
    {id:"cs4",date:"连麦纪念 #04",len:"02h 10m",title:"异地隔屏同步看同一部老电影哭成小花猫",quote:"“听见你吸鼻子的声音，恨不得当场顺着网线钻过去替你擦眼泪。”"},
    {id:"cs5",date:"连麦纪念 #05",len:"05h 20m",title:"各自安静忙工作，只开着麦听彼此翻书呼吸",quote:"“哪怕一句话不说，只要耳机里传来你那边的一点动静，心就是满的。”"},
    {id:"cs6",date:"连麦纪念 #06",len:"00h 35m",title:"你赖床不起，他用各种低音炮花式叫早",quote:"“从温柔哄劝到威胁要过来掀被子，足足哄了半小时才把小懒猪叫醒。”"},
    {id:"cs7",date:"连麦纪念 #07",len:"01h 05m",title:"吃醋冷战不超过十分钟火速滑跪认错录音",quote:"“前半段嘴硬说随便你，后半段委屈巴巴问『真不理我了？我错了还不行吗』。”"},
    {id:"cs8",date:"连麦纪念 #08",len:"04h 12m",title:"跨年倒计时零点隔着电波同步接吻声",quote:"“两边烟花同时炸开的时候，耳机里只有彼此滚烫的呼吸声。”"}
  ];

  const ALARMS = "🔔 07:30 早安软糯版：『太阳晒屁股啦~ 快起床想我，不然今天不理你咯！』|💋 08:00 亲亲叫醒版：『木嘛！早安吻已送达，睁开眼第一秒必须先看我消息！』|🍵 12:30 监督吃饭版：『叮咚！再忙也必须按时吃午饭，不准拿冰美式糊弄胃！』|🚫 23:30 强制催睡版：『夜猫子立刻放下手机滚去睡觉！熬夜罚亲一百下！』|📱 专属来电铃声 A：『快接电话快接电话！全世界最喜欢你的小宝贝来查岗啦~』|🔥 专属来电铃声 B：『警告！老婆大人十万火急专线，三秒内不接后果自负！』|🌧️ 阴雨天护腕提醒：『今天降温下雨，记得贴好护腕穿厚外套，听见没有~』|💘 深夜想念特别音：『叮~ 检测到有人正在疯狂想你，请立即回拨抱抱她！』".split("|");

  const st = {dark:true, tab:"drafts", playingId:"vd1", exposedMap:{}, rcId:"rc2", asmrId:"as1", earMode:"🎧 双耳3D环绕", sleepMin:30, decodedMap:{}, alarmIdx:0, customAlarmDraft:"", alarmSuccess:""};

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p36-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:background .25s}.p36-dark{background:#0B0E16;color:#EAF1FB}.p36-light{background:#F3F6FB;color:#151E2E}.p36-hero{border-radius:20px;padding:14px 15px;margin-bottom:10px;background:linear-gradient(135deg,#121829 0%,#1E2942 55%,#2A172B 100%);color:#F1F5F9;border:1px solid #38496B;box-shadow:0 8px 24px rgba(0,0,0,.25)}.p36-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p36-wave{display:flex;align-items:center;gap:3px;height:22px}.p36-bar{width:3px;border-radius:3px;background:#38BDF8;animation:p36w .9s infinite ease-in-out alternate}.p36-bar:nth-child(2n){animation-delay:.2s;background:#F472B6}.p36-bar:nth-child(3n){animation-delay:.4s;background:#A78BFA}@keyframes p36w{0%{height:5px}100%{height:21px}}.p36-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p36-tab{padding:8px 4px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p36-dark .p36-tab{background:#151C2C;color:#94A3B8;border:1px solid #25324D}.p36-dark .p36-tab.on{background:#38BDF8;color:#061320;border-color:#7DD3FC}.p36-light .p36-tab{background:#E2EAF5;color:#475569}.p36-light .p36-tab.on{background:#0F172A;color:#38BDF8}.p36-card{border-radius:16px;padding:13px;margin-bottom:10px}.p36-dark .p36-card{background:#141A29;border:1px solid #24304A}.p36-light .p36-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p36-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1.5px solid rgba(56,189,248,.4);font-size:12px;outline:none;background:#FFF;color:#111}.p36-dark .p36-inp{background:#0C111C;color:#F1F5F9;border-color:#2D3F5E}.p36-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11px;cursor:pointer;white-space:nowrap}`;

  window.APP36 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;draw();},
    setField(k,v){st[k]=v;P.vibrate(10);draw();},
    silentAlarmDraft(v){st.customAlarmDraft=v;},
    playDraft(id,expose){
      st.playingId=id;const d=DRAFTS_10.find(x=>x.id===id);if(!d)return;
      P.vibrate(25);P.playTrack(expose?"heartbeat":"breath");
      if(expose){st.exposedMap[id]=true;P.burst("🔊","rise",14);P.log(`翻出${cName}深夜录好却没敢发出的私密语音草稿（${d.time}｜内容：${d.txt}），直接开最大音量当着他的面公放处刑！——${d.react}`);}
      else P.log(`戴着耳机悄悄偷听了${cName}未发送草稿箱里的语音【${d.time}】：${d.txt}`,true);
      draw();
    },
    playPcm(id){st.rcId=id;const r=SONY_PCM.find(x=>x.id===id);P.vibrate(20);P.playTrack(id==="rc2"?"heartbeat":(id==="rc1"?"vinyl":"clink"));if(r)P.log(`打开${cName}的Sony随身录音笔，回放了无损采样【${r.code} · ${r.name}】——${r.desc}`);draw();},
    playAsmr(id,kind,name){st.asmrId=id;P.vibrate(20);P.playTrack(kind);P.log(`在ASMR哄睡台点播了${cName}的【${name}（模式：${st.earMode}，睡眠定时${st.sleepMin}分钟）】，伴着他的声音安心入眠`);draw();},
    decodeClip(id){st.decodedMap[id]=true;const c=DECODES.find(x=>x.id===id);P.vibrate(32);P.playTone(820,"sine",0.08,0.05);P.burst("🎚️","rise",12);if(c)P.log(`使用AI声纹降噪器将【${c.env}】拉满+24dB滤除杂音，成功破译出${cName}藏在背景音里的真心话：${c.clean}`);draw();},
    decodeAll(){DECODES.forEach(c=>{st.decodedMap[c.id]=true;});P.vibrate(38);P.playTrack("synth");P.burst("🔓","rise",16);P.log(`一键拉满+24dB破译了${cName}全部8段被雨声、烟花与水声掩盖的隐秘爱意低语`);draw();},
    replaySlice(id){const s=CALL_SLICES.find(x=>x.id===id);P.vibrate(18);P.playTrack("vinyl");if(s)P.log(`重温了双人深夜连麦高光录音切片【${s.title}（时长${s.len}）】`,true);},
    writeAlarm(useCustom){
      const txt=useCustom?(st.customAlarmDraft||"").trim():ALARMS.at(st.alarmIdx);if(!txt){P.toast("请先输入闹钟语音");return;}
      st.alarmSuccess=`✅ 远程强制覆写成功！已将你的原声语音【${txt}】锁死设为 ${cName} 手机的最高权限起床闹钟与置顶来电铃声！`;
      if(useCustom)st.customAlarmDraft="";P.vibrate(35);P.playTrack("clink");P.burst("🔔","rise",14);
      P.log(`远程将我的专属语音【${txt}】强制写入并锁死为${cName}手机的起床闹钟与专属来电铃声！`);draw();
    }
  };
  function waveHtml(){return `<div class="p36-wave">${Array.from({length:12}).map(()=>`<span class="p36-bar"></span>`).join("")}</div>`;}

  function draw() {
    P.stage().style.background = st.dark ? "#0B0E16" : "#F3F6FB";
    let body = "";
    if (st.tab === "drafts") {
      body = `<div style="font-size:11px;font-weight:800;opacity:.8;margin-bottom:8px">🗑️ 他深夜录好反复听、最后却没敢点发送的 10 条私密语音草稿：</div>${DRAFTS_10.map(d => {
        const on = (st.playingId === d.id), exp = !!st.exposedMap[d.id];
        return `<div class="p36-card" style="border-left:3.5px solid ${exp?'#F43F5E':(on?'#38BDF8':'#475569')}">
          <div class="p36-row" style="margin-bottom:5px"><span style="font-size:11px;font-weight:800;color:#38BDF8">${d.time} · 时长 ${d.dur}</span><span style="font-size:10px;color:#F472B6;font-weight:900">💓 录制心率 ${d.bpm}</span></div>
          ${on ? `<div style="margin:6px 0">${waveHtml()}</div>` : ""}
          <div style="font-size:12px;line-height:1.55;margin-bottom:8px">${d.txt}</div>
          ${exp ? `<div style="padding:8px 10px;border-radius:9px;background:rgba(244,63,94,.14);border:1px dashed #F43F5E;font-size:11px;line-height:1.5;margin-bottom:8px;color:#FDA4AF">😳 <b>当面公放处刑现场：</b>${d.react}</div>` : ""}
          <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:7px">
            <button class="p36-btn" onclick="APP36.playDraft('${d.id}',false)" style="background:rgba(56,189,248,.16);color:#38BDF8">🎧 戴耳机悄悄偷听</button>
            <button class="p36-btn" onclick="APP36.playDraft('${d.id}',true)" style="background:linear-gradient(135deg,#F43F5E,#E11D48);color:#FFF">🔊 当着他面公放处刑！</button>
          </div></div>`;
      }).join("")}`;
    } else if (st.tab === "sony") {
      const curR = SONY_PCM.find(x => x.id === st.rcId) || SONY_PCM.at(0);
      body = `<div class="p36-card" style="background:linear-gradient(145deg,#161E31,#0D121F);color:#F8FAFC;border:1.5px solid #38BDF8"><div class="p36-row" style="margin-bottom:6px"><span style="font-size:10.5px;color:#38BDF8;font-weight:900">🎙️ SONY PCM-D100 · 专业随身录音笔母带舱</span><span style="font-size:10px;padding:2px 7px;border-radius:5px;background:#EF4444;color:#FFF;font-weight:900">PLAYING · ${curR.code}</span></div><div style="margin:6px 0">${waveHtml()}</div><div style="font-size:13px;font-weight:900;color:#FDE047;margin-bottom:4px">${curR.name}</div><div style="font-size:11.5px;line-height:1.55;opacity:.9">${curR.desc}</div></div>
      ${SONY_PCM.map(r => `<div class="p36-card" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;border:1.5px solid ${st.rcId===r.id?'#38BDF8':'transparent'}" onclick="APP36.playPcm('${r.id}')"><div style="min-width:0"><div style="font-size:10px;color:#38BDF8;font-weight:800">${r.code} · ${r.tag}</div><div style="font-size:12.5px;font-weight:800;margin:2px 0">${r.name}</div><div style="font-size:10.5px;opacity:.72">${r.desc}</div></div><span style="padding:6px 10px;border-radius:8px;background:#0F172A;color:#38BDF8;font-size:11px;font-weight:900;white-space:nowrap">${st.rcId===r.id?"🔊播放中":"▶️回放"}</span></div>`).join("")}`;
    } else if (st.tab === "asmr") {
      body = `<div class="p36-card"><div style="font-size:11.5px;font-weight:800;margin-bottom:5px">🎧 双声道贴耳声像定位 & 哄睡定时设置：</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:7px">${"👈 贴紧左耳私语|👉 贴紧右耳吹气|🎧 双耳3D环绕".split("|").map(m=>`<button class="p36-btn" onclick="APP36.setField('earMode','${m}')" style="background:${st.earMode===m?'#38BDF8':'rgba(148,163,184,.15)'};color:${st.earMode===m?'#061320':'inherit'};font-size:10px">${m}</button>`).join("")}</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">${"15,30,60,999".split(",").map(Number).map(min=>`<button class="p36-btn" onclick="APP36.setField('sleepMin',${min})" style="background:${st.sleepMin===min?'#8B5CF6':'rgba(148,163,184,.15)'};color:${st.sleepMin===min?'#FFF':'inherit'};font-size:10px">${min===999?"彻夜不断连":min+"分钟伴睡"}</button>`).join("")}</div></div>
        ${ASMR_TRACKS.map(a => `<div class="p36-card" style="cursor:pointer;border:1.5px solid ${st.asmrId===a.id?'#A78BFA':'transparent'}" onclick="APP36.playAsmr('${a.id}','${a.kind}','${a.name}')"><div class="p36-row" style="margin-bottom:3px"><b style="font-size:12.5px">${a.icon} ${a.name}</b><span style="font-size:10.5px;color:#A78BFA;font-weight:900;white-space:nowrap">${st.asmrId===a.id?"🌙 哄睡中":"点播"}</span></div><div style="font-size:11px;opacity:.78;line-height:1.45">${a.desc}</div></div>`).join("")}`;
    } else if (st.tab === "decode") {
      body = `<div class="p36-card"><div class="p36-row"><div><b style="font-size:13px">🎚️ AI 声纹降噪与 +24dB 气音放大破译台</b><div style="font-size:10.5px;opacity:.75;margin-top:2px">剥离雨声、烟花与水声掩护，还原他极小声说的真心话</div></div><button class="p36-btn" onclick="APP36.decodeAll()" style="background:#F43F5E;color:#FFF">🔓 一键全破译</button></div></div>
        ${DECODES.map(c => `<div class="p36-card"><div style="font-size:10.5px;color:#38BDF8;font-weight:800;margin-bottom:4px">${c.env}</div><div style="padding:8px 10px;border-radius:9px;background:rgba(148,163,184,.1);font-size:11.5px;opacity:.85;margin-bottom:7px">🌫️ 原始底噪：${c.raw}</div>${st.decodedMap[c.id]?`<div style="padding:10px;border-radius:10px;background:rgba(16,185,129,.14);border-left:3.5px solid #10B981;font-size:12px;font-weight:800;line-height:1.55;color:#34D399">${c.clean}</div>`:`<button class="p36-btn" onclick="APP36.decodeClip('${c.id}')" style="width:100%;background:linear-gradient(135deg,#0284C7,#6366F1);color:#FFF">🎚️ 拉满 +24dB 增益 · 滤除杂音破译气音</button>`}</div>`).join("")}`;
    } else if (st.tab === "slices") {
      body = `<div style="font-size:11px;font-weight:800;opacity:.78;margin-bottom:8px">📼 自动云端加密归档的双人深夜连麦名场面切片（8条）：</div>${CALL_SLICES.map(s => `<div class="p36-card" style="cursor:pointer" onclick="APP36.replaySlice('${s.id}')"><div class="p36-row" style="margin-bottom:4px"><span style="font-size:10.5px;color:#F472B6;font-weight:800">${s.date} · 通话时长 ${s.len}</span><span style="font-size:10.5px;color:#38BDF8;font-weight:800">▶️ 重温录音</span></div><b style="font-size:12.5px;display:block;margin-bottom:4px">📼 ${s.title}</b><div style="font-size:11.5px;opacity:.82;line-height:1.5">${s.quote}</div></div>`).join("")}`;
    } else {
      body = `<div class="p36-card"><b style="font-size:13px;display:block;margin-bottom:6px">🔔 远程将你的声音强制写入 ${cName} 手机起床闹钟 & 专属铃声：</b><div style="display:flex;gap:6px;margin-bottom:10px"><input type="text" class="p36-inp" value="${st.customAlarmDraft}" oninput="APP36.silentAlarmDraft(this.value)" placeholder="亲口录一句专属叫醒/查岗语音刷进他手机..."><button class="p36-btn" onclick="APP36.writeAlarm(true)" style="background:#F43F5E;color:#FFF">🎙️录制刷入</button></div>${st.alarmSuccess?`<div style="padding:10px;border-radius:10px;background:rgba(16,185,129,.14);border:1px solid #10B981;font-size:11.5px;line-height:1.55;margin-bottom:10px;color:#34D399">${st.alarmSuccess}</div>`:""}<div style="display:flex;flex-direction:column;gap:6px">${ALARMS.map((al,idx)=>`<div onclick="APP36.setField('alarmIdx',${idx});APP36.writeAlarm(false)" style="padding:9px 11px;border-radius:10px;cursor:pointer;font-size:11.5px;font-weight:700;background:${st.alarmIdx===idx?'rgba(56,189,248,.16)':'rgba(148,163,184,.08)'};border:1px solid ${st.alarmIdx===idx?'#38BDF8':'transparent'}">${al}</div>`).join("")}</div></div>`;
    }
    P.stage().innerHTML = `<style>${css}</style><div class="p36-wrap ${st.dark?'p36-dark':'p36-light'}"><div class="p36-hero"><div class="p36-row"><span style="font-size:12px;font-weight:900;color:#38BDF8">🎙️ VOICE VAULT MAX · 深夜未发语音与声纹破译黑匣子</span><button onclick="APP36.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #38BDF8;background:transparent;color:#38BDF8;font-size:10.5px;cursor:pointer">${st.dark?"☀️冰川白":"🌙深海夜"}</button></div><div style="font-size:11px;opacity:.85;margin-top:5px">未发草稿(10条) ｜ Sony录音笔(8轨) ｜ 贴耳ASMR ｜ +24dB破译(8段) ｜ 连麦切片 ｜ 强制闹钟</div></div><div class="p36-tabs"><div class="p36-tab ${st.tab==='drafts'?'on':''}" onclick="APP36.setTab('drafts')">🗑️ 未发草稿(10)</div><div class="p36-tab ${st.tab==='sony'?'on':''}" onclick="APP36.setTab('sony')">🎙️ 随身录音笔</div><div class="p36-tab ${st.tab==='asmr'?'on':''}" onclick="APP36.setTab('asmr')">🎧 ASMR哄睡</div><div class="p36-tab ${st.tab==='decode'?'on':''}" onclick="APP36.setTab('decode')">🎚️ +24dB破译</div><div class="p36-tab ${st.tab==='slices'?'on':''}" onclick="APP36.setTab('slices')">📼 连麦切片(8)</div><div class="p36-tab ${st.tab==='alarm'?'on':''}" onclick="APP36.setTab('alarm')">🔔 刷入他闹钟</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
