(function() {
  const CDN_A = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const CDN_B = "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/";

  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);
  const put = (o, k, v) => { Reflect.set(o, k, v); return v; };

  function toNum(v, fb) {
    if (typeof v === "number" && !isNaN(v)) return Math.round(v);
    const s = String(v ?? "").trim(); if (!s) return fb;
    const n = parseFloat(s.replace(/[^0-9.-]/g, ""));
    return isNaN(n) ? fb : ((/[万wW]/.test(s) && n < 10000) ? Math.round(n * 10000) : Math.round(n));
  }
  function toFloat(v, fb) {
    if (typeof v === "number" && !isNaN(v)) return v;
    const n = parseFloat(String(v ?? "").replace(/[^0-9.-]/g, ""));
    return isNaN(n) ? fb : n;
  }
  const safeQ = (s) => String(s || "").replace(/['"`]/g, "’");
  const escA = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const normTp = (s) => { const c = safeQ(s).replace(/#/g, "").trim(); return c ? ("#" + c + "#") : ""; };
  function S(o, ...ks) {
    if (!o || typeof o !== "object") return "";
    for (let i = 0; i < ks.length; i++) {
      const v = get(o, ks.at(i));
      if (v !== undefined && v !== null && v !== "") return String(v);
    }
    return "";
  }

  function padTo(arr, pool, min) {
    const out = Array.isArray(arr) ? arr.slice() : Array.of();
    for (let i = 0; out.length < min && pool.length > 0; i++) {
      const it = pool.at(i % pool.length);
      out.push(Array.isArray(it) ? it.slice() : (it && typeof it === "object" ? Object.assign({}, it) : it));
    }
    return out;
  }

  function shuffle(arr) {
    const a = Array.isArray(arr) ? arr.map(x => Array.isArray(x) ? x.slice() : x) : Array.of();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a.at(i);
      put(a, i, a.at(j));
      put(a, j, tmp);
    }
    return a;
  }
  const sampleN = (arr, n) => shuffle(arr).slice(0, Math.max(0, n));

  function detectWealthTier(D) {
    const raw = String(D.priceTier || D.userWealth || D.wealth || D.tier || D.econ || D.userClass || "").toLowerCase();
    if (/low|budget|poor|civil|student|贫|穷|平民|拮据|打工|寒门|清贫|工薪|学生|省钱|兼职|普通家境/.test(raw)) return "low";
    if (/high|rich|lux|vip|heiress|elite|富|豪门|千金|大小姐|财阀|顶奢|名媛|阔绰|优渥|世家/.test(raw)) return "high";
    if (/mid|normal|middle|小康|中产|白领/.test(raw)) return "mid";
    const uLoc = String(D.userCity || "");
    if (/出租|合租|城中村|宿舍|单间|老小区|地下室|便利店|夜市/.test(uLoc)) return "low";
    if (/庄园|别墅|半山|顶层|大平层|私宅|公馆|汉南洞|清潭洞|浅水湾|汤臣|古堡|总统套/.test(uLoc)) return "high";
    const ps = Array.of();
    Array.of(D.customFoods, D.foods, D.customGoods, D.goods, D.items, D.orders, D.bills).forEach(l => {
      if (Array.isArray(l)) l.forEach(x => ps.push(Array.isArray(x) ? toNum(x.at(4), 0) : (x && typeof x === "object" ? toNum(x.price ?? x.total ?? x.amt, 0) : 0)));
    });
    const vp = ps.filter(p => p > 0);
    if (vp.length) {
      const avg = vp.reduce((a, b) => a + b, 0) / vp.length;
      if (avg <= 48) return "low";
      if (avg >= 260) return "high";
    }
    return "mid";
  }

  function toStrs(arr) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(it => {
      if (typeof it === "string") return it;
      if (it && typeof it === "object") {
        const m = S(it, "t", "txt", "text", "line", "title", "name", "city", "content", "body");
        const tr = S(it, "tr", "trans", "cn", "zh").trim();
        return (tr && !m.includes(tr)) ? (m + "\n【译】" + tr) : m;
      }
      return "";
    }).filter(Boolean);
  }

  function normPoll(p) {
    if (!p || typeof p !== "object") return undefined;
    const raw = Array.isArray(p.opts || p.options || p.items) ? (p.opts || p.options || p.items) : Array.of();
    return raw.length ? {
      q: S(p, "q", "question", "title") || "实时互动投票",
      opts: raw.map((o, i) => typeof o === "string" ? { t: o, n: 420 + i * 190 } : { t: S(o, "t", "txt", "text", "label", "name") || ("选项 " + (i + 1)), n: toNum(o.n ?? o.num ?? o.count ?? o.votes, 420 + i * 190) })
    } : undefined;
  }

  const clkRe = new RegExp("\\b((?:0|1)?\\d|2(?:0|1|2|3)):(?:0|1|2|3|4|5)\\d\\b");
  const clkReG = new RegExp("\\b((?:0|1)?\\d|2(?:0|1|2|3)):(?:0|1|2|3|4|5)\\d\\b", "g");
  const getClock = (s, fb) => {
    const str = String(s || "");
    const m1 = str.match(clkRe); if (m1) return m1.at(0);
    const m2 = str.match(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/);
    return m2 ? m2.at(0) : fb;
  };
  const stripClk = (s) => String(s || "").replace(clkReG, "").replace(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/g, "").trim();

  function updateTopEnvBar(D) {
    const bar = document.querySelector(".p-env-bar"); if (!bar) return;
    const cc = D.charTime || getClock(D.charCity, "22:30"), uc = D.userTime || getClock(D.userCity, cc);
    const cl = stripClk(D.charCity) || ((D.charName || "他") + "所在空间"), ul = stripClk(D.userCity) || ((D.userName || "我") + "所在空间");
    bar.innerHTML = `<span>📍 ${cl}${D.charWeather ? " · " + D.charWeather : ""} · ${cc}</span><span style="color:#B993FF;font-weight:900">⇄</span><span>📍 ${ul}${D.userWeather ? " · " + D.userWeather : ""} · ${uc}</span>`;
  }

  function T(rawTxt, transTxt, color) {
    const main = String(rawTxt || ""); let tr = String(transTxt || "").trim();
    if (!tr) {
      const sm = main.match(/^([\s\S]+?)\n+\s*(?:🌐\s*)?(?:\[译\]|【译】|译文[:：]|译[:：])\s*([\s\S]+)$/);
      return sm ? `${sm.at(1).trim()}<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${color || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${sm.at(2).trim()}</div>` : main;
    }
    if (main.includes(tr)) return main;
    tr = tr.replace(/^(?:🌐\s*)?(?:\[译\]|【译】|【Grok AI 译文】|译文[:：]|译[:：])\s*/, "");
    return `${main}<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${color || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${tr}</div>`;
  }

  function pickArr(D, keys, deep) {
    for (let i = 0; i < keys.length; i++) {
      const v = get(D, keys.at(i));
      if (Array.isArray(v) && v.length > 0) return v;
    }
    if (deep) {
      const skip = /^(QuickCapsules|chips|tabs|hotWords|likes|charTaboo|userTaboo|footprints|trends|markets|env)$/;
      const allK = Object.keys(D);
      for (let j = 0; j < allK.length; j++) {
        const k = allK.at(j); if (skip.test(k)) continue;
        const v = get(D, k);
        if (Array.isArray(v) && v.length > 0 && (typeof v.at(0) === "object" || typeof v.at(0) === "string")) return v;
        if (v && typeof v === "object" && !Array.isArray(v)) {
          const sks = Object.keys(v);
          for (let s = 0; s < sks.length; s++) {
            const sv = get(v, sks.at(s));
            if (Array.isArray(sv) && sv.length > 0 && typeof sv.at(0) === "object") return sv;
          }
        }
      }
    }
    return Array.of();
  }

  /* ==================== 13号 & 14号 高容量平价池 + 按 User 家境动态随机配比引擎 ==================== */
  const parse8 = (str) => str.trim().split("\n").map(line => {
    const p = line.split("|");
    put(p, 4, Number(p.at(4)));
    return p;
  });
  const parse9 = (str) => str.trim().split("\n").map(line => {
    const p = line.split("|");
    put(p, 4, Number(p.at(4)));
    put(p, 7, String(p.at(7) || "").split("/"));
    put(p, 8, Number(p.at(8)));
    return p;
  });

  const BUDGET_FOOD = parse8(`bf1|soup|街角现滚紫菜虾皮蛋花汤|滴两滴香油撒满葱花，热乎解腻家常味|9|🪙 平价暖汤|🥣|月售3.2k
bf2|soup|老瓦罐玉米山药炖排骨汤|文火慢煨4小时，排骨软烂汤汁清甜|16|🪙 打工必点|🍲|月售4.5k
bf3|soup|古法手作红糖桂圆姜枣茶|驱寒暖肚不甜腻，生理期平价救星|12|🪙 暖身热饮|🫖|月售2.8k
bf4|soup|皮蛋瘦肉绵密现熬砂锅粥|米粒开花肉丝滑嫩，撒胡椒粉暖到胃底|14|🪙 夜宵养胃|🥣|月售5.0k
bf5|soup|番茄浓汤肥牛金针菇小锅|酸甜浓郁配白米饭能喝光整碗汤底|22|🪙 一人小锅|🍅|月售3.6k
bf6|main|隆江招牌肥瘦猪脚饭(加卤蛋)|软糯脱骨淋满浓郁卤汁，配酸菜管饱|16|🪙 干饭之光|🍛|月售9.9k+
bf7|main|街口猛火酸辣土豆丝盖浇饭|锅气十足脆爽下饭，五常大米免费续|13|🪙 国民盖饭|🍚|月售6.4k
bf8|main|重庆老麻红油抄手/豌杂小面|皮薄馅大豌豆软烂，可备注微辣清汤|15|🪙 巷口老店|🍜|月售5.1k
bf9|main|蜜汁照烧鸡腿滑蛋双拼便当|去骨嫩鸡腿配时蔬，干净营养工作餐|21|🪙 实惠双拼|🍱|月售4.1k
bf10|main|手工鲜肉玉米水饺(15只带汤)|现包现煮皮薄馅足，配香醋辣油超踏实|14|🪙 家常手工|🥟|月售4.7k
bf11|snack|夜市刷酱加蛋烤冷面(加淀肠)|酸甜微辣裹满洋葱香菜，趁热切块超香|12|🪙 校门霸主|🥞|月售8.2k
bf12|snack|现炸甘梅地瓜条+脆皮炸鲜奶|外酥里嫩撒满酸甜甘梅粉，追剧零嘴|10|🪙 9.9特惠|🍠|月售5.7k
bf13|snack|街头铁板孜然里脊肉串(10串)|嫩滑入味不柴，撒满灵魂辣椒面芝麻|16|🪙 夜宵撸串|🍢|月售4.9k
bf14|snack|热乎便利店萝卜牛筋丸关东煮|浓郁昆布高汤浸泡，冬天捧一杯暖手|11|🪙 深夜便利|🍢|月售6.3k
bf15|snack|外酥里嫩香辣炸鸡腿+冰可乐|咬开飙汁金黄脆皮，快乐打工人套餐|18|🪙 快乐套餐|🍗|月售7.1k
bf16|drink|鲜榨冰鲜柠檬水(可选温热)|整颗香水柠檬暴打，酸甜清爽性价比王|6|🪙 国民神饮|🍋|月售1w+
bf17|drink|黑糖珍珠波波鲜奶茶(去冰)|每日现熬软糯黑糖珍珠，三分糖不腻|12|🪙 奶茶续命|🧋|月售7.8k
bf18|drink|芋圆红豆仙草大满贯(温热)|满满半杯手作小料，冬天捧手心满足|14|🪙 半杯是料|🍨|月售4.3k
bf19|drink|现磨桂花酒酿热豆浆+油条段|清甜桂花香混浓醇热豆乳，暖胃舒服|8|🪙 早晚皆宜|🥛|月售5.2k
bf20|drink|茉莉奶绿三分糖(中杯温热)|清香茉莉茶底不苦涩，清爽解困口粮|11|🪙 清爽口粮|🍵|月售6.6k
bf21|fresh|现切脆甜砂糖橘+圣女果双拼|洗净沥干装盒附果签，酸甜补充维C|10|🪙 宿舍果切|🍊|月售3.9k
bf22|fresh|黑椒水煮鸡胸肉紫薯杂粮碗|配零脂油醋汁，饱腹低卡轻负担|16|🪙 平价轻食|🥗|月售3.5k
bf23|fresh|脆甜冰糖心红富士鲜切拼盘|去皮切块泡淡盐水防氧化，清脆多汁|12|🪙 免洗即食|🍎|月售2.6k
bf24|fresh|海南甜心小台农芒果肉切盒|现削大块纯甜无丝，满满热带果香|15|🪙 纯甜果肉|🥭|月售3.1k
bf25|med|999感冒灵颗粒+标准体温计|换季着凉鼻塞头痛常备，社区药房快送|14|🪙 平价急送|💊|月售6.1k
bf26|med|透气防水创可贴(20片)+碘伏棒|磕碰小伤口应急消毒包扎，居家必囤|8|🪙 应急小包|🩹|月售5.4k
bf27|med|艾草暖宫发热贴(5片)+红糖茶|持续发热10小时，肚子疼贴一片超暖|15|🪙 生理期护|🔥|月售4.8k
bf28|med|健胃消食片+温胃颗粒便携装|吃撑积食或胃胀不舒服，半小时缓和|12|🪙 肠胃常备|💊|月售3.7k
bf29|gift|街角花店向日葵配洋甘菊单支束|牛皮纸复古包装，花小钱把阳光带回家|19|🪙 小确幸花|🌻|月售3.7k
bf30|gift|动物奶油4寸迷你手绘便当蛋糕|一人食或双人分吃不浪费，画小笑脸|29|🪙 迷你庆生|🍰|月售4.2k
bf31|gift|现烤葡式焦糖蛋挞(4只热乎装)|千层酥皮配嫩滑蛋奶芯，刚出炉超香|15|🪙 下午投喂|🥧|月售6.8k
bf32|gift|云南直发红玫瑰体验花束(5枝)|带露水鲜剪插瓶能开一周，平价浪漫|16|🪙 桌面鲜花|🌹|月售5.5k
bf33|pet|流浪猫狗爱心投喂包(猫条+火腿)|随身揣两根，路遇小流浪随时爱心投喂|9|🪙 爱心便携|🐾|月售5.9k
bf34|pet|鲜肉全价猫罐头试吃装(3小罐)|大块鸡丝汤汁满满，小猫咪骗水神器|19|🪙 铲屎囤货|🐱|月售3.3k
bf35|pet|耐咬瓦楞纸逗猫薄荷小抓板|撒上猫薄荷碎，猫咪抱着狂蹭不撒手|11|🪙 解闷玩具|🐾|月售4.4k`);

  const BUDGET_SEC = parse8(`bs1|hot|情侣升温真心话大冒险飞行棋|50格脸红心跳互动惩罚，平价破冰神器|19|🪙 约会破冰|🎲|保密信封
bs2|hot|亲肤绸缎蒙眼丝带+轻柔羽毛棒|蒙眼感官放大三倍，入门级小情趣|29|🪙 氛围小物|🎀|无字黑袋
bs3|safe|便利店超薄水润安全套(3只装)|高性价比天然胶乳，水润顺滑无异味|19|🪙 应急随身|🛡️|隐私发货
bs4|safe|玻尿酸水润超薄家庭囤货(10只)|清爽好清洗不干涩，日常安心常备款|35|🪙 实惠常备|💧|保密纸箱
bs5|toy|迷你口红款静音随身震动魔棒|放化妆包完全看不出，三档温柔酥麻|49|🪙 隐秘入门|💄|静音防水
bs6|toy|温感滚珠颈后锁骨按摩小冰球|冰火交替轻滚敏感脖颈，激起战栗|26|🪙 前戏神器|🔮|顺滑亲肤
bs7|silk|纯棉男友风宽松大码白衬衫睡衣|洗完澡光腿穿遮到大腿根，清纯反差|39|🪙 纯欲居家|👔|柔软亲肤
bs8|silk|蝴蝶结半透纯欲白丝/黑丝长筒袜|防滑硅胶口不掉筒，约会小心机拉满|22|🪙 穿搭心机|🧦|高弹耐穿
bs9|cos|经典学院风绀色水手服百褶裙|附领结与中筒白袜，清爽少女感拉满|55|🪙 高赞入门|🎀|尺码齐全
bs10|cos|毛茸茸猫耳发箍+小铃铛颈圈组|晃头叮当作响，乖巧度瞬间拉满|24|🪙 萌系反差|🐱|软绒不扎
bs11|lube|清爽水溶性玻尿酸免洗润泽液|温水一冲即净不黏床单，温和零刺激|28|🪙 温和免洗|💧|无香配方
bs12|wine|便利店冰镇微醺白桃苏打酒(双罐)|3度清甜果味气泡酒，小酌微醺刚好|16|🪙 3°微醺|🍑|冰袋护送`);

  const BUDGET_MALL = parse9(`bm1|couture|重磅纯棉正肩百搭白T恤(两件装)|透气不透肉久洗不变形，叠穿神衣|39|🪙 平价必入|👕|S码奶白+黑/M码纯白/L码宽松|18500
bm2|couture|软糯奶呼呼麻花复古针织开衫|温柔显白不扎肤，秋日学院氛围感|79|🪙 温柔穿搭|🧶|奶油杏均码/雾霾蓝均码|9420
bm3|couture|秋冬加厚毛圈保暖中筒袜(5双装)|软乎乎裹住脚踝不怕冻脚，莫兰迪色|19|🪙 实用囤货|🧦|燕麦奶咖5双/甜酷黑白5双|26300
bm4|couture|大容量通勤上课纯棉帆布托特包|装得下课本雨伞保温杯，附小熊挂件|29|🪙 实用百搭|👜|米白配小熊/黑色极简款|21800
bm5|beauty|国货丝绒空气唇泥(显白杏仁奶)|柔雾不拔干遮唇纹，素颜涂巨提气色|29|🪙 学生挚爱|💄|杏仁烤奶色/无花果玫瑰色|31200
bm6|beauty|氨基酸温和云朵洁面慕斯+护手霜|绵密泡泡洗完不紧绷，附白桃护手霜|25|🪙 洗护口碑|🫧|洁面+白桃护手霜|15800
bm7|beauty|玻尿酸补水急救蚕丝面膜(20片)|熬夜干燥敷一片水当当，平价大碗|45|🪙 囤货销冠|💧|20片家庭囤货盒|21400
bm8|beauty|大地色消肿哑光四色眼影便携盘|粉质细腻不飞粉，新手日常通勤妆|32|🪙 新手消肿|🎨|燕麦拿铁盘/干枯玫瑰盘|18900
bm9|jewel|925纯银针极简冷淡风素圈耳环|防过敏不褪色，日常百搭显脸小|19|🪙 百搭纯银|✨|白金色/香槟金|14200
bm10|jewel|手工编织平安红绳小银珠情侣绳|亲手系在他手腕的小幸运，低调耐看|29|🪙 平安顺遂|📿|单条女款/男女双人一对|11900
bm11|jewel|温柔奶油色毛绒抓夹大肠发圈(6件)|随手挽起长发慵懒好看，不扯头皮|12|🪙 包邮小物|🎀|奶油咖系6件套|34000
bm12|art|复古牛皮纸方格速写手账本+笔|平摊不洇墨，随手记日常画插画|16|🪙 手账宝藏|📓|B6手账本+顺滑笔|12600
bm13|art|24色便携固体水彩写生铁盒|巴掌大小揣兜就走，公园晒太阳写生|32|🪙 写生便携|🎨|24色铁盒全套|6800
bm14|art|复古胶片傻瓜相机(含彩色胶卷)|自带颗粒感温柔滤镜，记录街角日常|68|🪙 胶片记忆|📷|奶油绿+彩色胶卷|8400
bm15|trend|液态硅胶防摔小猫手机壳+钢化膜|四角气囊耐脏好擦，可配情侣壳|24|🪙 实用数码|📱|奶油白小猫/暗夜黑情侣对|28900
bm16|trend|马卡龙迷你真无线蓝牙耳机|轻巧半入耳久戴不痛，通勤听歌划算|69|🪙 百元标杆|🎧|云朵白/樱花粉|13400
bm17|trend|自带双线轻薄迷你便携充电宝|可上飞机不重手，逛街告别电量焦虑|48|🪙 满电安全|🔋|奶昔白自带线版|17600
bm18|home|阳光白桃乌龙无火藤条香薰瓶|清甜干净不刺鼻，出租屋秒变温馨窝|19|🪙 卧室留香|🍑|白桃乌龙款/雨后栀子款|22500
bm19|home|云朵牛奶绒午睡盖毯抱枕二合一|窝沙发追剧或趴桌午睡超暖和可机洗|45|🪙 软乎保暖|🛋️|奶绒白小熊/燕麦格纹|14900
bm20|home|治愈系立体猫爪耐热陶瓷马克杯|泡热牛奶麦片超可爱，冬天捧着暖手|16|🪙 桌面萌物|☕|粉肉垫猫爪杯|19800
bm21|couple|磁吸牵手小人情侣钥匙扣(一对)|两个挂件靠近会啪嗒吸在一起牵手|26|🪙 甜度爆表|🔑|黑白小人一对/小猫小狗对|24100
bm22|couple|恋爱100件温暖小事打卡刮刮乐|一起吃路边摊看日落淋雪，刮开记录|36|🪙 仪式满分|📜|海报+刮片礼筒|16300
bm23|couple|手写胶囊情书玻璃许愿星光瓶|把悄悄话塞进小胶囊让他每天拆一颗|19|🪙 手作心意|💊|暖光木塞瓶+百粒胶囊|18700
bm24|vip|解压赛博功德木鱼发光按键挂件|按一下敲一声功德加一，专治不开心|10|🪙 快乐源泉|🔔|檀木色发光款|42000
bm25|vip|全城院线双人电影周末兑换通票|周末挑场夜场电影，捧爆米花并肩看|52|🪙 周末约会|🎬|双人电子通兑码|15400
bm26|vip|电玩城抓娃娃机百枚游戏币套餐|周末拉他去电玩城夹满怀玩偶回家|39|🪙 电玩约会|🕹️|全国门店通用百币|19500`);

  function mixByTier(bPick, lPick, tier) {
    if (tier === "low") {
      const res = Array.of(); let li = 0;
      bPick.forEach((b, i) => { res.push(b); if ((i === 1 || i === 3) && li < lPick.length) { res.push(lPick.at(li)); li += 1; } });
      while (li < lPick.length) { res.push(lPick.at(li)); li += 1; }
      return res;
    }
    if (tier === "high") {
      const res = Array.of(); let bi = 0; const pos = Math.random() > 0.5 ? 1 : 2;
      lPick.forEach((l, i) => { res.push(l); if ((i === pos || i === pos + 3) && bi < bPick.length) { res.push(bPick.at(bi)); bi += 1; } });
      while (bi < bPick.length) { res.push(bPick.at(bi)); bi += 1; }
      return res;
    }
    return shuffle(bPick.concat(lPick));
  }

  window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) {
    const out = Array.isArray(customArr) ? customArr.slice() : Array.of();
    const t = tier || "mid", bSrc = isSec ? BUDGET_SEC : BUDGET_FOOD;
    const cats = (isSec ? "hot,safe,toy,silk,cos,lube,wine" : "soup,main,snack,drink,fresh,med,gift,pet").split(",");
    cats.forEach(cat => {
      const bAll = bSrc.filter(x => x.at(1) === cat), lAll = (baseArr || Array.of()).filter(x => x.at(1) === cat);
      const bCnt = t === "low" ? bAll.length : (t === "high" ? (Math.random() > 0.4 ? 2 : 1) : 3);
      const lCnt = t === "low" ? (Math.random() > 0.4 ? 2 : 1) : (t === "high" ? Math.min(lAll.length, 6) : 3);
      mixByTier(sampleN(bAll, bCnt), sampleN(lAll, lCnt), t).forEach(m => out.push(m));
    });
    if (Array.isArray(mustIds)) {
      const full = bSrc.concat(baseArr || Array.of());
      mustIds.forEach(mid => {
        if (!out.some(x => x.at(0) === mid)) {
          const h = full.find(x => x.at(0) === mid);
          if (h) out.unshift(h.slice());
        }
      });
    }
    return out;
  };

  window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) {
    const out = Array.isArray(customArr) ? customArr.slice() : Array.of();
    const t = tier || "mid";
    "couture,beauty,jewel,art,trend,home,couple,vip".split(",").forEach(cat => {
      const bAll = BUDGET_MALL.filter(x => x.at(1) === cat), lAll = (baseArr || Array.of()).filter(x => x.at(1) === cat);
      const bCnt = t === "low" ? bAll.length : (t === "high" ? (Math.random() > 0.4 ? 2 : 1) : 3);
      const lCnt = t === "low" ? (Math.random() > 0.4 ? 2 : 1) : (t === "high" ? Math.min(lAll.length, 6) : 4);
      mixByTier(sampleN(bAll, bCnt), sampleN(lAll, lCnt), t).forEach(m => out.push(m));
    });
    if (Array.isArray(mustIds)) {
      const full = BUDGET_MALL.concat(baseArr || Array.of());
      mustIds.forEach(mid => {
        if (!out.some(x => x.at(0) === mid)) {
          const h = full.find(x => x.at(0) === mid);
          if (h) out.push(h.slice());
        }
      });
    }
    return out;
  };

  window.__p13Bar = (cur) => `<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${Array.of({ k: "", n: "🎲 家境智能配比" }, { k: "low", n: "🪙 平价烟火(≤¥39)" }, { k: "mid", n: "✨ 品质日常" }, { k: "lux", n: "👑 星厨高定" }).map(x => `<span onclick="APP13.setPTier('${x.k}')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(cur || '') === x.k ? '#C69C53' : 'rgba(150,145,135,.16)'};color:${(cur || '') === x.k ? '#FFF' : 'inherit'}">${x.n}</span>`).join("")}</div>`;
  window.__p14Bar = (cur) => `<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${Array.of({ k: "", n: "🎲 家境智能配比" }, { k: "low", n: "🪙 平价宝藏(≤¥99)" }, { k: "mid", n: "✨ 轻奢品质" }, { k: "lux", n: "👑 专柜高定" }).map(x => `<span onclick="APP14.setPTier('${x.k}')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(cur || '') === x.k ? '#FF4D2D' : 'rgba(145,150,165,.16)'};color:${(cur || '') === x.k ? '#FFF' : 'inherit'}">${x.n}</span>`).join("")}</div>`;

  /* ==================== 03号微博「15维千词千面·反克隆引擎」 ==================== */
  function createWeiboGen(cName, uName) {
    let cur = 0;
    const M = Array.of(
      Array.of("下班买烤红薯偶遇", "微博会员 · 现场路人", "同城", "3分钟前", 46200, 5800, `素颜下楼买烤红薯迎面撞上「{K}」真人现场！！${cName} 身高腿长气场强到吓人，但低头跟 ${uName} 说话嗓音瞬间软了八度，还伸手替她挡住路边远光灯！！`, "红薯保卫局|江苏|姐妹先交代烤红薯吓掉了没哈哈哈！！|下班买烤红薯偶遇：死死抱住了！但狗粮比红薯还甜😭", "路人甲|同城|真人骨相立体度简直像开了建模！", "夜猫冲浪|浙江|挡车灯这下意识动作真装不出来。"),
      Array.of("商业棱镜内参", "金V · 财经专栏主编", "上海", "7分钟前", 38900, 6400, `从商业排期拆解「{K}」：内部证实今晚原本有场高层闭门局，某位掌权人硬是压缩议程提前离场——谈判桌显然不如准点去接 ${uName} 重要。`, "金融街搬砖|北京|谈恋爱连机会成本都不算的，慕了。", "投行老油条|香港|下午开会看他瞥了三次表，合着急着去哄人！|课代表：商业内参成了恋爱时间线佐证哈哈哈！", "清醒观察|广东|愿意在最忙时分出全部耐心才是真稀缺。"),
      Array.of("柠檬酸菜鱼本鱼", "个人认证", "湖南", "10分钟前", 9200, 8900, "不是吧，就「{K}」这点事也值得霸榜热搜前排？？多半是团队摆拍炒深情人设吧，某些路人别太真情实感了🙄", `反黑打脸队|北京|笑死酸味溢出屏幕了！以 ${cName} 的地位用得着炒热度？点进层主主页果然破防三天了😂|吃瓜群众：看酸鸡跳脚又干不掉他的样子太下饭了！`, `摄影师阿泽|同城|原图是我随手长焦拍的，当时还被礼貌提醒别开闪光灯晃着 ${uName}，哪来的摆拍？`, "人间嘴替|四川|热评赞比原博高两倍，大型翻车团建现场哈哈哈！"),
      Array.of("Haute秀场显微镜", "金V · 时尚买手总监", "法国", "14分钟前", 51200, 7300, `职业病扒一下「{K}」穿搭细节：男方大衣胸口方巾色号跟 ${uName} 的配饰是同一色系呼应！暗戳戳情侣搭绝了！`, "穿搭灵感簿|上海|难怪同框色调这么高级和谐！！", "时尚小助理|法国|这种不经意的同色系呼应最高级了！", "审美日常|浙江|同框氛围感拉满。"),
      Array.of("满头问号的纯路人", "轻享版用户", "山东", "17分钟前", 27600, 3100, "刚通网满屏都在刷「{K}」，有没有好心课代表三句话科普一下前因后果？这俩人是什么神仙设定啊？", `十级课代表|北京|三句话总结：①在外杀伐果断生人勿近；②唯独对 ${uName} 秒变二十四孝护短黏人精；③今天被抓包明目张胆双标现场！|满头问号的纯路人：谢谢课代表！三秒垂直入坑！`, "素材收集库|福建|小说照进现实，真人颜值比插画还能打！", "摸鱼大学生|湖北|正主撒糖比同人文产粮还猛！"),
      Array.of("帧率拉片实验室", "橙V · 微表情分析师", "广东", "21分钟前", 63400, 9200, `把「{K}」动图放慢0.25倍速拉片：人群靠近时 ${cName} 右手0.1秒虚护在 ${uName} 肩侧形成安全区，且步幅缩窄三分之一迁就她的步速——肌肉记忆骗不了人。`, "细节控晚期|江苏|缩窄步幅迁就身高差真的太戳心窝子了！！", "心理学在读|上海|典型的领地伴侣无意识防御姿态，极度在乎才有的本能。", "镜头语言学|北京|随便截一帧都是电影级张力！"),
      Array.of("互联网嘴替段子手", "金V · 搞笑幽默博主", "四川", "25分钟前", 74500, 11500, "看完「{K}」再看看我自己：人家出门有人接驾外套裹怀里捂手，我出门只有冷风灌脖子+共享单车座垫结冰哈哈哈！月老发对象是不是把我漏了？！🤣", "退堂鼓选手|重庆|夺笋啊！！你在我家装监控了？冰座垫过于真实！", `暴富小锦鲤|广东|转发这个 ${cName} 级男友标准，今年拒绝冷暴力只接热被窝！`, "熬夜喜剧人|辽宁|看神仙谈恋爱嘴角比AK还难压哈哈哈！"),
      Array.of("幕后执行统筹君", "橙V · 活动制片人", "同城", "29分钟前", 49800, 6700, `借「{K}」说个亲历幕后：之前对接过一次，向来挑剔冷峻的 ${cName}，唯独茶歇单上亲笔红圈标出『禁放带冰饮品、甜点减半糖去坚果碎』——直到看见 ${uName} 进来全组秒懂！`, "会展社畜|上海|业内作证！有她在场连空调都要提前恒温24度！", "糖分警报|浙江|把她的习惯当成最高执行标准，太好品了！", "职场观察|北京|从不画饼，全落在细节里。"),
      Array.of("毒舌娱评老K", "金V · 资深评论人", "北京", "33分钟前", 43100, 5200, `早年谁说这位爷会有低声哄人的一天我肯定笑他做梦。刷完「{K}」正式滑跪——所谓百炼钢化绕指柔，原来不是不会温柔，是以前没遇到让他心甘情愿卸甲的 ${uName}。`, "十年老粉|天津|连毒舌老K都滑跪了！！强者低头才是最致命绝杀！", "文摘精选|陕西|气场越强反差越绝。", "清冷系控|上海|禁欲系一旦动心比谁都疯！"),
      Array.of("舆情数据雷达站", "金V · 热度监测官博", "上海", "37分钟前", 35600, 4900, "📊【破表战报】词条 {T} 登榜14分钟自然阅读破亿，互动斜率创本月纪录！关联词云前三：『眼神拉丝』『满分护短』『天生一对』！", "数据控|广东|恐怖的自然爬升曲线，全网活人自发团建吃瓜！", "热搜见证|江苏|零水军纯路人盘爆火，好感度拉满！", "前排打卡|北京|见证爆词诞生🔥！"),
      Array.of("光影构图美学馆", "橙V · 独立摄影师", "浙江", "41分钟前", 57900, 8100, `只谈审美，「{K}」这张夜色抓拍完全能进摄影展：冷调街灯切割出男方宽肩轮廓，暖黄车灯恰好落在 ${uName} 眉眼上，冷暖交织宿命感封神！`, "美术生速写|四川|已经拿平板开始画这组光影同人速写了！！|求图小队：太太画完求发超话蹲蹲！！", "颜狗盛宴|上海|糊图都挡不住顶级骨相✨", "电影截图|广东|现偶导演请按这个标准卷起来！"),
      Array.of("海外趋势搬运bot", "金V · 外网译制博", "美国", "45分钟前", 48300, 6300, "哈哈哈「{K}」已经火上外网趋势前排了！搬运老外万赞神评：\nHe looks at her like she owns his entire world. (他看她的眼神就像她拥有他的全世界)", "时差党|英国|我外国室友刚跑来问是不是电影路透哈哈哈！", "跨国磕糖|加拿大|人类的磕糖雷达果然全球互通！！", "英语课代表|北京|这句神评翻译过来太带感了！"),
      Array.of("打工人摸鱼日报", "橙V · 职场吐槽君", "广东", "49分钟前", 61200, 7800, `最新线报：因为今天「{K}」大老板心情极佳，核心组不仅没挨批，全员还收到下午茶免单并准点下班！！一人血书求 ${uName} 天天视察拯救打工人😂🙏！`, "大厂牛马|北京|这哪是谈恋爱，这是普度众生啊哈哈哈！", "总办小透明|同城|家里那位一来电话，会议室瞬间从冰窖变春风！", "摸鱼冠军|上海|祝二位天天腻歪福泽社畜！"),
      Array.of("同款拔草种草机", "橙V · 探店生活家", "上海", "53分钟前", 33800, 4100, "扒出来了！「{K}」里他小心翼翼护在怀里的保温袋，是城中日限二十份的手作暖甜品！刚问店长说同款已经排到下个月了！", "甜品脑袋|同城|这家超难买！他居然亲自提货揣怀里保温！", "带货认证|浙江|秀个恩爱顺手把甜品铺干爆单了哈哈哈！", "美食雷达|江苏|周末拉姐妹去打卡沾甜气~"),
      Array.of("法务合规观察猿", "金V · 执业律师", "上海", "57分钟前", 37400, 4400, `看到「{K}」都在聊浪漫，本律师感慨的是他给足的现实安全感——敢如此坦荡公开偏爱，意味着底牌早已毫无保留向 ${uName} 倾斜。`, "法学生打卡|北京|听懂掌声！坦荡偏爱背后的含金量比情话硬核一万倍！", "人间清醒|深圳|行动+全网公开护短，满分答卷！", "前排点赞|浙江|安全感天花板！")
    );
    return (tpTag) => {
      const tp = normTp(tpTag), core = tp.replace(/#/g, ""), r = M.at(cur % M.length); cur += 1;
      const cmts = Array.of(r.at(7), r.at(8), r.at(9)).map((s, ci) => {
        const p = String(s).split("|");
        return { u: p.at(0), ip: p.at(1), lk: 5800 - ci * 1400, t: p.at(2), sub: p.at(3) ? Array.of(p.at(3)) : Array.of() };
      });
      return {
        topic: tp, user: r.at(0), vip: r.at(1), ip: r.at(2), time: r.at(3), lk: r.at(4), likes: r.at(4), rp: r.at(5), imgs: Array.of(),
        text: String(r.at(6)).replace(/\{K\}/g, core).replace(/\{T\}/g, tp),
        poll: (cur % 4 === 0) ? { q: `围观完「${core}」你的第一反应是？`, opts: Array.of({ t: "真情侣自然反应磕爆了！", n: 7840 }, { t: "建议纳入满分伴侣教科书！", n: 6320 }) } : undefined,
        cmts
      };
    };
  }

  function renderInfinitePro(P, D) {
    const cName = D.charName || "他", uName = D.userName || "我", accent = D.themeColor || "#8B5CF6";
    const title = S(D, "title", "appTitle", "appName") || "PrismOS 专属全息衍生终端", subtitle = S(D, "subtitle", "appDesc") || `${cName} ⇄ ${uName} · 实时沉浸交互视界`;
    const buildItem = (it, idx) => typeof it === "string" ? { name: `交互项目 #${idx + 1}`, tag: "✦ 焦点", desc: it, secret: "", unmasked: false, act: "✨ 触发互动", done: false, emoji: "✨", log: it, likes: 128, liked: false } : (() => { const nm = S(it, "name", "title", "tit") || `交互项目 #${idx + 1}`, ac = S(it, "act", "action", "btn") || "✨ 触发专属互动"; return { name: nm, tag: S(it, "tag", "badge") || "✦ 实时焦点", desc: T(S(it, "desc", "body", "text", "content"), S(it, "tr", "trans"), accent), secret: S(it, "secret", "hidden", "scratch"), unmasked: false, act: ac, done: false, emoji: it.emoji || "✨", log: it.log || `在【${title}】执行了「${ac}」— ${nm}`, likes: toNum(it.likes || it.lk, 128 + idx * 37), liked: false }; })();
    const rawItems = padTo(pickArr(D, Array.of("items", "list", "cards", "entries"), true), Array.of({ name: `${cName}为你预留的首席特权`, tag: "👑 核心焦点", desc: `现场细节均按 ${uName} 喜好布置妥当。`, secret: "背后批注：只想看她开心。", act: "✨ 开启体验", emoji: "✨" }, { name: "双人私享纪念档案", tag: "💎 独家典藏", desc: "记录共同解锁的心动瞬间。", secret: "已锁入他私人最高备忘。", act: "💞 收入纪念册", emoji: "💞" }, { name: "贴身响应通道", tag: "🥂 即时待命", desc: "温热饮品与外披已备好。", secret: "特意叮嘱过温度刚刚好。", act: "🔔 呼叫他过来", emoji: "🥂" }), 4);
    const tabList = (Array.isArray(D.tabs) && D.tabs.length) ? (typeof D.tabs.at(0) === "string" ? D.tabs.map((tStr, ti) => { const m = rawItems.filter(x => x && x.tab === tStr); return { title: tStr, items: (m.length ? m : (ti === 0 ? rawItems : Array.of())).map(buildItem) }; }) : D.tabs.map(tb => ({ title: tb.title || tb.name || "核心视界", items: (tb.items || Array.of()).map(buildItem) }))) : Array.of({ title: "✦ 核心视界", items: rawItems.map(buildItem) });
    const st = { dark: true, curT: 0, noteDraft: "", logs: Array.of() };
    const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.inf-wrap{font-family:-apple-system,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box}.inf-dark{background:#0D0C14;color:#F4F2F8}.inf-light{background:#F5F4FA;color:#1B1824}.inf-hero{border-radius:18px;padding:15px;margin-bottom:11px;background:linear-gradient(135deg,#241B3B,#13101E);color:#FFF;border:1px solid rgba(185,147,255,.32)}.inf-tabs{display:flex;gap:7px;overflow-x:auto;padding-bottom:4px;margin-bottom:11px}.inf-tbtn{padding:8px 13px;border-radius:11px;border:1px solid rgba(185,147,255,.28);font-size:11.5px;font-weight:800;white-space:nowrap;cursor:pointer}.inf-dark .inf-tbtn{background:#1A1726;color:#CFC8E2}.inf-light .inf-tbtn{background:#FFF;color:#4B4460}.inf-tbtn.on{background:${accent}!important;color:#FFF!important;border-color:transparent!important}.inf-card{border-radius:15px;padding:13px;margin-bottom:10px}.inf-dark .inf-card{background:#171522;border:1px solid rgba(255,255,255,.09)}.inf-light .inf-card{background:#FFF;border:1px solid rgba(27,24,36,.09)}.inf-sec{margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(243,208,120,.1);border:1px dashed rgba(243,208,120,.45);font-size:11.5px;color:#F3D078;cursor:pointer;line-height:1.55}.inf-sec.blur span{filter:blur(5px);user-select:none}.inf-abtn{padding:9px;border-radius:10px;border:none;font-size:11.5px;font-weight:900;cursor:pointer}.inf-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(185,147,255,.35);font-size:12px;outline:none;background:#FFF;color:#111}.inf-dark .inf-inp{background:#0D0C14;color:#F4F2F8}`;
    window.PRISM_INF = {
      toggleSkin() { st.dark = !st.dark; draw(); }, setTab(i) { st.curT = i; P.vibrate(12); draw(); },
      unmask(ti, ii) { const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return; it.unmasked = !it.unmasked; P.vibrate(20); if (it.unmasked) { P.burst("🔓", "rise", 8); P.toast("🔓 已破译隐藏批注！"); P.log(`在【${title}】刮开「${it.name}」隐藏内幕：${it.secret}`); } draw(); },
      doAct(ti, ii) { const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return; it.done = !it.done; P.vibrate(28); P.playTrack("clink"); if (it.done) { P.burst(it.emoji || "✨", "rise", 12); P.toast("✅ 已触发：" + it.act); P.log(it.log); } draw(); },
      toggleLike(ti, ii) { const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return; it.liked = !it.liked; it.likes += it.liked ? 1 : -1; P.vibrate(15); if (it.liked) { P.burst("❤️", "rise", 6); P.log(`在【${title}】给「${it.name}」点了红心`, true); } draw(); },
      silentInp(v) { st.noteDraft = v; },
      sendNote() { const v = st.noteDraft.trim(); if (!v) return P.toast("请先输入互动指令"); st.logs.unshift({ user: uName, txt: v, reply: `${cName} 实时响应：收到，“${v}”——这就办。` }); st.noteDraft = ""; P.vibrate(25); P.playTrack("synth"); P.burst("💌", "rise", 10); P.log(`在【${title}】发起互动：“${v}”`); draw(); }
    };
    function draw() {
      P.stage().style.background = st.dark ? "#0D0C14" : "#F5F4FA";
      const cur = tabList.at(st.curT) || tabList.at(0);
      const html = (cur.items || Array.of()).map((it, ii) => `<div class="inf-card"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:13.5px">${it.name}</b><span style="font-size:10px;padding:2px 8px;border-radius:6px;background:rgba(139,92,246,.16);color:#C4B5FD;font-weight:800;white-space:nowrap">${it.tag}</span></div><div style="font-size:12px;opacity:.85;margin-top:6px;line-height:1.6">${it.desc}</div>${it.secret ? `<div class="inf-sec ${it.unmasked ? '' : 'blur'}" onclick="PRISM_INF.unmask(${st.curT},${ii})">🔒 隐藏细节：<span>${it.secret}</span> ${it.unmasked ? '' : '<b>【点击破译】</b>'}</div>` : ""}<div style="display:flex;gap:7px;margin-top:9px"><button class="inf-abtn" style="flex:1;background:${it.done ? '#10B981' : accent};color:#FFF" onclick="PRISM_INF.doAct(${st.curT},${ii})">${it.done ? "✅ 已执行 · " + it.act : it.act}</button><button onclick="PRISM_INF.toggleLike(${st.curT},${ii})" style="padding:8px 11px;border-radius:10px;border:1px solid ${it.liked ? '#F43F5E' : 'rgba(148,163,184,.3)'};background:transparent;color:${it.liked ? '#F43F5E' : 'inherit'};font-size:11px;font-weight:900;cursor:pointer">${it.liked ? "❤️ " : "🤍 "}${it.likes}</button></div></div>`).join("");
      P.stage().innerHTML = `<style>${css}</style><div class="inf-wrap ${st.dark ? 'inf-dark' : 'inf-light'}"><div class="inf-hero"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:15.5px;font-weight:900;color:#F3D078">${title}</div><button onclick="PRISM_INF.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #F3D078;background:transparent;color:#F3D078;font-size:10px;cursor:pointer">${st.dark ? "☀️浅昼" : "🌙暗夜"}</button></div><div style="font-size:11.5px;color:#CFC8E2;margin-top:5px">${subtitle}</div></div><div class="inf-tabs">${tabList.map((tb, ti) => `<button class="inf-tbtn ${ti === st.curT ? 'on' : ''}" onclick="PRISM_INF.setTab(${ti})">${tb.title} (${tb.items.length})</button>`).join("")}</div>${html}<div class="inf-card"><b style="font-size:12px;display:block;margin-bottom:7px">✍️ 现场交互指令栏（${cName}实时响应）：</b><div style="display:flex;gap:6px"><input type="text" class="inf-inp" value="${escA(st.noteDraft)}" oninput="PRISM_INF.silentInp(this.value)" placeholder="输入动作或悄悄话..."><button onclick="PRISM_INF.sendNote()" style="padding:8px 13px;border-radius:9px;border:none;background:${accent};color:#FFF;font-weight:900;font-size:11.5px;cursor:pointer">执行</button></div>${st.logs.map(lg => `<div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(139,92,246,.1);font-size:11.5px"><div><b>🦢 ${lg.user}：</b>${lg.txt}</div><div style="color:#F43F5E;margin-top:3px"><b>🖤 ${lg.reply}</b></div></div>`).join("")}</div></div>`;
    }
    window.__PRISM_RERENDER = draw; draw();
  }

  function toFoodTuples(arr, isSec, defP) {
    if (!Array.isArray(arr)) return Array.of();
    const vf = "soup,main,snack,drink,fresh,med,gift,pet".split(","), vs = "hot,safe,toy,silk,cos,lube,wine".split(",");
    return arr.map((it, i) => {
      if (Array.isArray(it) && it.length >= 5) { const cp = it.slice(); put(cp, 0, String(cp.at(0) || ((isSec ? "sc" : "fc") + (i + 1)))); put(cp, 4, toNum(cp.at(4), defP)); return cp; }
      if (!it || typeof it !== "object") return null;
      const nm = S(it, "name", "title") || "精选餐品", rc = String(it.cat || "").toLowerCase();
      const cat = isSec ? (vs.includes(rc) ? rc : (/套|防/.test(nm + rc) ? "safe" : (/衣|裙|袜|衫/.test(nm + rc) ? "silk" : (/服|装|cos/.test(nm + rc) ? "cos" : (/油|液|露/.test(nm + rc) ? "lube" : (/酒|香/.test(nm + rc) ? "wine" : "hot")))))) : (vf.includes(rc) ? rc : (/汤|粥|羹/.test(nm + rc) ? "soup" : (/茶|奶|水|咖|饮/.test(nm + rc) ? "drink" : (/药|贴|温|胃/.test(nm + rc) ? "med" : (/花|礼|蛋糕|挞/.test(nm + rc) ? "gift" : (/猫|狗|宠|粮/.test(nm + rc) ? "pet" : (/果|蔬|沙拉/.test(nm + rc) ? "fresh" : (/串|炸|薯|冷面|小食|煮/.test(nm + rc) ? "snack" : "main"))))))));
      const pr = toNum(it.price ?? it.amt, defP);
      return Array.of((isSec ? "sc" : "fc") + (i + 1), cat, nm, S(it, "desc", "sub", "text") || "现做直达", pr, S(it, "tag", "badge") || (pr <= 39 ? "🪙 平价优选" : "✨ 专属推荐"), S(it, "icon", "emoji") || (isSec ? "🎁" : "🍱"), String(it.sales || "999+好评"));
    }).filter(Boolean);
  }

  function toMallTuples(arr, defP) {
    if (!Array.isArray(arr)) return Array.of();
    const vm = "couture,beauty,jewel,art,trend,home,couple,vip".split(",");
    return arr.map((it, i) => {
      if (Array.isArray(it) && it.length >= 7) { const cp = it.slice(); put(cp, 0, String(cp.at(0) || ("cg" + (i + 1)))); put(cp, 4, toNum(cp.at(4), defP)); if (!Array.isArray(cp.at(7))) put(cp, 7, Array.of("标准款", "礼盒装")); if (cp.at(8) === undefined) put(cp, 8, 1280); return cp; }
      if (!it || typeof it !== "object") return null;
      const nm = S(it, "name", "title") || "精选好物", rc = String(it.cat || "").toLowerCase();
      const cat = vm.includes(rc) ? rc : (/妆|唇|口红|香|肤|面/.test(nm + rc) ? "beauty" : (/戒|链|耳|表|珠|银|金|发/.test(nm + rc) ? "jewel" : (/画|笔|本|琴|书/.test(nm + rc) ? "art" : (/机|壳|充|数码|键|音/.test(nm + rc) ? "trend" : (/杯|毯|枕|居|灯|烛/.test(nm + rc) ? "home" : (/侣|双|对|情/.test(nm + rc) ? "couple" : "couture"))))));
      const pr = toNum(it.price ?? it.amt, defP), sp = Array.isArray(it.specs) && it.specs.length ? toStrs(it.specs) : (it.spec ? Array.of(String(it.spec), "礼盒装") : Array.of("默认标准款", "心意礼盒装"));
      return Array.of("cg" + (i + 1), cat, nm, S(it, "desc", "sub", "text") || "品质严选保障", pr, S(it, "tag", "badge") || (pr <= 99 ? "🪙 平价宝藏" : "✨ 剧情同款"), S(it, "icon", "emoji") || "🛍️", sp, toNum(it.sold || it.sales, 1680));
    }).filter(Boolean);
  }

  function toAuctionTuples(arr, cName, uName) {
    const vh = "h1,jewel,watch,inst,estate,ancient".split(",");
    const raw = Array.isArray(arr) ? arr.map((it, i) => {
      if (Array.isArray(it) && it.length >= 9) { const cp = it.slice(); put(cp, 4, toNum(cp.at(4), 1800000)); put(cp, 5, toNum(cp.at(5), 100000)); return cp; }
      if (!it || typeof it !== "object") return null;
      const rc = String(it.hall || it.cat || "h1").toLowerCase(); let b = toFloat(it.base || it.price || it.cur || it.est, 1800000); if (b > 0 && b < 50000) b = Math.round(b * 10000);
      return Array.of("CL" + (i + 1), vh.includes(rc) ? rc : "h1", S(it, "name", "title", "tit") || "夜场孤品", S(it, "desc", "body", "text") || "01号包厢保底指令", Math.round(b), toNum(it.step, Math.max(50000, Math.round(b * 0.08))), S(it, "icon", "emoji") || "💎", S(it, "holder", "buyer") || "VIP 01号神秘包厢", S(it, "tag", "code") || ("LOT 0" + (i + 1)));
    }).filter(Boolean) : Array.of();
    return padTo(raw, Array.of(Array.of("L1", "h1", `《${uName} 主题夜场压轴孤品》`, `${cName} 提前锁死底价拍下归入你名下`, 6800000, 500000, "👑", "VIP 01号神秘包厢", "LOT 101"), Array.of("L2", "jewel", "12.8克拉艳彩粉钻冠冕", "看到粉钻第一眼就想到你笑起来的样子", 18500000, 1000000, "💍", "VIP 01号神秘包厢", "LOT 201"), Array.of("L3", "watch", "百达翡丽星空三问情侣对表", "表背定制双人坐标星空图", 11000000, 800000, "⌚", "VIP 01号神秘包厢", "LOT 301"), Array.of("L4", "inst", "施坦威百年胡桃木三角钢琴", "琴盖镶嵌纯金铭牌", 5400000, 400000, "🎹", "VIP 01号神秘包厢", "LOT 401"), Array.of("L5", "estate", "南法薰衣草古堡酒庄地契", "产出贴你名字专属酒标", 36000000, 2000000, "🏰", "VIP 01号神秘包厢", "LOT 501"), Array.of("L6", "ancient", "宋代汝窑天青釉水仙盆", "雨过天青云破处，温润如玉", 28000000, 2000000, "🏺", "VIP 01号神秘包厢", "LOT 601")), 10).map((r, i) => { const c = r.slice(); put(c, 0, "CL" + (i + 1)); return c; });
  }

  function normWxMsg(m, idx, cName, uName) {
    if (typeof m === "string") return { id: idx + 1, who: "char", t: m, text: m };
    if (!m || typeof m !== "object") return { id: idx + 1, who: "char", t: "…", text: "…" };
    const txt = S(m, "t", "txt", "text", "msg", "content", "body", "say", "message", "line", "desc", "sys"), fullTxt = T(txt, S(m, "tr", "trans", "cn"), "#07C160");
    const rt = S(m, "type", "msgType", "kind").toLowerCase(), rw = S(m, "who", "from", "sender", "speaker", "role", "author", "user", "u", "name").trim();
    if (rt === "sys" || rt === "system" || rt === "tip" || /^(sys|system|系统|提示)$/i.test(rw) || m.sys) return { id: idx + 1, type: "sys", t: txt || "系统提示" };
    const copy = { id: idx + 1, who: (m.isMe === true || /^(me|user|self|my|player|我|女主)$/i.test(rw) || (Boolean(uName) && rw === uName)) ? "me" : "char", stk: m.stk || "" };
    const q = m.quote || m.reply || m.replyTo; if (q) copy.quote = typeof q === "object" ? `${S(q, "u", "name") || cName}：${S(q, "t", "txt", "text", "content")}` : String(q);
    if (m.voice || m.audio || rt === "voice" || rt === "audio") { const vo = typeof (m.voice || m.audio) === "object" ? (m.voice || m.audio) : null, vs = typeof (m.voice || m.audio) === "string" ? String(m.voice || m.audio) : "", sd = vs.length > 0 && vs.length <= 10 && /\d/.test(vs); copy.voice = { dur: (vo && S(vo, "dur", "duration", "time")) || (sd ? vs : (m.dur || "0:08")), stt: (vo && S(vo, "stt", "text", "txt", "content")) || (!sd && vs ? vs : "") || m.stt || txt || "【语音转文字】低沉温柔的贴耳语音" }; return copy; }
    if (m.pwdRed || rt === "pwdred" || rt === "red" || m.red || m.redPacket) { const rs = m.pwdRed || m.red || m.redPacket, ro = typeof rs === "object" ? rs : {}; copy.pwdRed = { pwd: S(ro, "pwd", "cmd", "title", "note") || (typeof rs === "string" ? rs : "") || txt || `想${cName}了`, amt: (S(ro, "amt", "amount", "total") || String(m.amt || "888")).replace(/^¥\s*/, ""), opened: Boolean(ro.opened || ro.claimed) }; return copy; }
    if (m.pay || m.transfer || rt === "pay" || rt === "transfer") { const ps = m.pay || m.transfer, po = typeof ps === "object" ? ps : {}; copy.pay = { amt: (S(po, "amt", "amount", "money") || (typeof ps !== "object" ? String(ps) : "") || String(m.amt || "520.00")).replace(/^¥\s*/, ""), note: S(po, "note", "memo", "desc") || txt || "专属转账", claimed: Boolean(po.claimed || po.status === 1) }; return copy; }
    if (m.card || rt === "card") { const co = typeof m.card === "object" ? m.card : {}; copy.card = { title: S(co, "title", "name") || (typeof m.card === "string" ? m.card : "") || txt || "亲密付副卡", limit: String(co.limit || "无限额度"), bound: Boolean(co.bound) }; return copy; }
    if (m.live || m.photo || m.image || rt === "live" || rt === "image") { const ls = m.live || m.photo || m.image, lo = typeof ls === "object" ? ls : null, cov = (lo ? S(lo, "cover", "scene", "front", "static", "title", "desc") : String(ls || "")) || txt || "📸 实况静态帧"; copy.live = { cover: cov, motion: (lo ? S(lo, "motion", "act", "dynamic", "detail") || cov : (txt && txt !== cov ? txt : cov)), scene: cov }; return copy; }
    if (m.ink || m.secret || rt === "ink" || rt === "secret") return (copy.ink = (typeof (m.ink || m.secret) === "string" ? (m.ink || m.secret) : txt) || "藏在隐形墨水里的真心话", copy);
    if (m.loc || m.location || rt === "loc") return (copy.loc = true, copy);
    return (copy.t = fullTxt || "…", copy.text = copy.t, copy);
  }

  function setupApp10Guard(D) {
    const uName = D.userName || "我", broRe = /死党|发小|兄弟|损友|哥们|室友|队友/;
    if (D.famGroup && Array.isArray(D.famGroup.msgs) && !D.famGroup.msgs.__famHooked) {
      const origPush = D.famGroup.msgs.push; let turn = 0;
      Object.defineProperty(D.famGroup.msgs, "__famHooked", { value: true, enumerable: false });
      Object.defineProperty(D.famGroup.msgs, "push", { configurable: true, writable: true, value: function(...items) {
        return origPush.apply(this, items.map(m => {
          if (!m || typeof m !== "object") return m;
          const mt = S(m, "t", "txt", "text"), nm = mt.match(/[「『“"]([^」』”"]{2,10})[」』”"]/), nick = nm ? nm.at(1) : "老婆奴";
          if (m.who === "other" && (broRe.test(m.name || "") || /卧槽|老子|笑死|妻管严|重色轻友|起哄/.test(mt))) return (++turn % 2 === 1) ? { who: "other", name: "妈妈", ava: "妈", t: `哎哟快看群昵称！！终于承认自己是『${nick}』啦！全家举双手赞成，好好宠着我们家 ${uName}！` } : { who: "other", name: "堂姐", ava: "姐", t: "哈哈哈秒截图存进家族相册留证了！弟妹驭夫有方，今晚必须发个家族大红包！！" };
          if (m.who === "char" && /闲|滚|屁|少废话|起哄|闭嘴/.test(mt)) return { who: "char", t: `这群昵称挺好，不改了——本来就归 ${uName} 管，让家里长辈见笑了。` };
          return m;
        }));
      }});
    }
  }

  function attachApp10Obs(P, D) {
    const stage = P.stage(); if (!stage || stage.__app10Obs) return; stage.__app10Obs = true;
    const uName = D.userName || "我", broRe = /死党|发小|兄弟|损友|哥们|室友|队友/;
    const scrub = () => {
      if (!/妈妈|爷爷|奶奶|外婆|堂姐|小姑/.test(stage.textContent || "")) return;
      let idx = 0;
      stage.querySelectorAll("div, span, b").forEach(el => {
        if (el.children.length === 0 && broRe.test(el.textContent || "") && (el.textContent || "").length < 16) {
          const isMom = (++idx % 2 === 1); el.textContent = isMom ? "妈妈" : "堂姐";
          const row = el.parentElement;
          if (row) { if (row.previousElementSibling && (row.previousElementSibling.textContent || "").trim().length <= 2) row.previousElementSibling.textContent = isMom ? "妈" : "姐"; if (row.nextElementSibling) row.nextElementSibling.textContent = isMom ? `哎哟快看群昵称！！终于承认自己是『老婆奴』啦，好好宠着我们家 ${uName}！` : "哈哈哈秒截图存进家族相册了！全家给你撑腰！！"; }
        }
      });
    };
    new MutationObserver(scrub).observe(stage, { childList: true, subtree: true });
    stage.addEventListener("click", () => setTimeout(scrub, 30));
  }

  function normalizeData(D) {
    if (!D || D.__prismV23Done) return D; D.__prismV23Done = true;
    const id = toNum(D.appId, 1); D.appId = id;
    const cName = String(D.charName || "他"), uName = String(D.userName || "我"), cLoc = stripClk(D.charCity) || "他的所在地", uLoc = stripClk(D.userCity) || "我的住处";
    D.charName = cName; D.userName = uName; D.charAva = D.charAva || D.charAvatar || ""; D.userAva = D.userAva || D.userAvatar || "";
    D.chips = toStrs(D.chips || D.QuickCapsules || Array.of()); D.charTime = D.charTime || getClock(D.charCity, "22:30"); D.userTime = D.userTime || getClock(D.userCity, D.charTime);

    if (id === 1) {
      D.footprints = padTo(D.footprints || D.visitors, Array.of({ time: "刚刚", act: "反复点开你的最新照片放大查看，顺手设为特别关心" }, { time: "22分钟前", act: "顺着点赞列表排查陌生互动名单" }, { time: "今日稍早", act: "截图了你提过的心愿单暗中记下" }, { time: "昨晚深夜", act: "趁你熟睡翻看相册补了红心" }), 4).map(fp => typeof fp === "string" ? { time: "刚刚", act: fp } : Object.assign({ time: "刚刚" }, fp, { act: S(fp, "act", "desc", "note", "txt", "text") || "悄悄访问了朋友圈" }));
      const p01 = Array.of(Array.of("char", cName, "6分钟前", "推了应酬提前回来。某人嘴上说不困，钻进怀里三分钟呼吸就绵长了。", "替她拨碎发时在额角偷亲了一下。", "回到她身边才是归途。"), Array.of("user", uName, "28分钟前", "晚风微凉，有人提前备好了最暖的外套和挑净忌口的热甜点~ ✨🍵", `${cName}一路揣怀里护着带回来的。`, "岁岁常相伴。"), Array.of("char", cName, "1小时前", "今日份陪班小监工已上线，下午事务一切从简。", "隔五分钟就想过去抱她一下。", "案头都顺眼多了。"), Array.of("npc", "共同死党", "2小时前", "约某位大忙人聚聚，坐下十分钟打听完暖胃甜汤扭头就走了！", "", "损友抓拍"), Array.of("npc", "头号闺蜜", "4小时前", "陪宝贝逛街！热饮已先一步点好送到手边！🛍️", "", "闺蜜打卡"), Array.of("char", cName, "昨天", "给家里小朋友备的小惊喜刚收妥，明早第一眼见你。", "核对三次尺寸分毫不差。", "第一秒就觉得衬你。")).map(r => ({ who: r.at(0), name: r.at(1), time: r.at(2), loc: cLoc, text: r.at(3), scratch: r.at(4), polaroid: { scene: "📸 暖光定格瞬间", back: `${r.at(5)} —— ${cName}` }, cmts: Array.of({ u: cName, r: "", t: "乖，我在身边守着。" }, { u: "好友", r: "", t: "满屏狗粮甜晕了！" }) }));
      D.posts = padTo(pickArr(D, Array.of("posts", "moments", "feeds", "list", "items"), true), p01, 6).map((p, idx) => {
        let pol = p.polaroid; if (typeof pol === "string" || (!pol && (p.polaroidBack || p.back))) pol = { scene: typeof pol === "string" ? pol : "📸 定格瞬间", back: p.polaroidBack || p.back || `—— ${cName}` }; else if (pol && typeof pol === "object") pol = { scene: S(pol, "scene", "front", "img", "desc") || "📸 定格瞬间", back: S(pol, "back", "note", "secret") || `—— ${cName}` };
        return { ...p, id: idx + 1, who: p.who || (p.isChar ? "char" : (p.name === uName ? "user" : "npc")), name: S(p, "name", "user", "author") || (p.isChar ? cName : "好友"), time: p.time || "刚刚", loc: p.loc || cLoc, text: T(S(p, "text", "body", "content", "desc", "txt", "t"), S(p, "tr", "trans"), "#576B95"), revoked: S(p, "revoked", "recalled", "recalledComment"), polaroid: pol || null, vote: normPoll(p.vote || p.poll), likes: Array.isArray(p.likes) && p.likes.length ? toStrs(p.likes) : Array.of(cName, "共同死党", "头号闺蜜"), cmts: (p.cmts || p.comments || p.replies || Array.of()).map(c => typeof c === "string" ? { u: "好友", r: "", t: c } : { u: S(c, "u", "user", "author", "n") || "好友", r: S(c, "r", "replyTo"), t: T(S(c, "t", "txt", "text", "content", "body") || "❤️", S(c, "tr", "trans"), "#576B95") }) };
      });
    } else if (id === 2) {
      const mName = String(D.momoName || "momo (他的潜水小号)"); D.momoName = mName;
      const bgs = Array.of("linear-gradient(135deg,#FFE4E6,#FECDD3)", "linear-gradient(135deg,#F3E8FF,#E9D5FF)", "linear-gradient(135deg,#E0F2FE,#BAE6FD)", "linear-gradient(135deg,#FEF3C7,#FDE68A)", "linear-gradient(135deg,#E2E8F0,#CBD5E1)", "linear-gradient(135deg,#FCE7F3,#FBCFE8)");
      if (Array.isArray(D.hotWords)) D.hotWords = toStrs(D.hotWords);
      if (typeof D.momoRadar === "string") D.momoRadar = { bio: D.momoRadar };
      D.momoRadar = Object.assign({ id: "momo_01", bio: "家有小祖宗 · 勿扰", zoomCnt: 42, folderName: `🔒 哄${uName}开心备忘录`, savedTitles: Array.of("《冬天暖身甜汤全集》", "《惹心上人生气顺毛攻略》"), searches: Array.of("怎么趁她睡熟量无名指戒圈", "她夸别人帅怎么不动声色吃醋") }, D.momoRadar || {});
      D.momoRadar.zoomCnt = toNum(D.momoRadar.zoomCnt, 42); D.momoRadar.savedTitles = toStrs(D.momoRadar.savedTitles); D.momoRadar.searches = toStrs(D.momoRadar.searches);
      const n02 = Array.of(Array.of("偶遇神仙爱情", "📸✨", "街头偶遇颜值气场绝配的一对，护人细节拉满！", "街拍客", "18.6w", "全程替女生挡车流，低头听说话温柔得不像话！"), Array.of("穿搭OOTD", "🧶🪞", "今日份温柔居家 OOTD · 等投喂 ✦", uName, "6.4w", "换上软乎乎针织衫随手拍一张~"), Array.of("日常碎片", "🕯️🌙", "书桌一角｜有人把我的随手涂鸦压进相框了", uName, "9.5w", "随手画的小猫居然被他摆在书桌正中央。"), Array.of("深夜探店", "🍓🍵", "冬夜热甜点测评｜揣大衣怀里带回来的还是烫的~", uName, "5.2w", "甜度刚刚好，一口暖到胃里！"), Array.of("好物分享", "🧣🖤", "偷拿某人的宽大围巾当披肩｜满满安心气息", uName, "8.8w", "宽大一条能把半张脸埋进去~"), Array.of("树洞日常", "💎👑", "细节控沦陷：怕金属扣冰脖子，他先用掌心捂热再戴！", uName, "11.2w", "先把小挂坠捂暖了才替我戴上。")).map(r => ({ cat: r.at(0), emoji: r.at(1), title: r.at(2), author: r.at(3), likes: r.at(4), desc: r.at(5), cmts: Array.of({ u: mName, isMomo: true, lk: 8900, t: "手别露在外面吹风，马上回来了。" }, { u: "小红薯友", lk: 4200, t: "一楼momo正主空降认领了！！" }) }));
      D.notes = padTo(pickArr(D, Array.of("notes", "posts", "feeds", "cards", "list", "items"), false), n02, 6).map((n, idx) => ({ cat: "精选日常", covTag: "🔥 热门笔记", tall: idx % 2 === 0, emoji: n.icon || "✨📸", bg: bgs.at(idx % bgs.length), ...n, id: idx + 1, title: S(n, "title", "tit") || "心动日常", author: S(n, "author", "user", "u") || uName, desc: S(n, "desc", "body", "content", "text"), likes: String(n.likes || "5.2w"), cmts: (n.cmts || n.comments || n.replies || Array.of()).map((c, ci) => typeof c === "string" ? { id: ci + 1, u: "小红薯", isMomo: false, lk: 360, ip: "同城", t: c } : { id: ci + 1, u: S(c, "u", "user", "author", "n") || "小红薯", isMomo: !!(c.isMomo || c.isChar || c.u === mName || c.u === cName), lk: toNum(c.lk || c.likes, 360 + ci * 90), ip: c.ip || "同城", t: T(S(c, "t", "txt", "text", "content") || "太赞了！", S(c, "tr", "trans"), "#FF2442") }) }));
      D.dms = padTo(pickArr(D, Array.of("dms", "messages", "msgs", "chats"), false), Array.of({ from: mName, time: "刚刚", txt: "刚刷到新笔记了……风大记得穿好外套。" }, { from: "互动通知", time: "5分钟前", txt: `用户 【${mName}】 收藏了你的全部笔记！` }), 2).map((m, i) => ({ time: "刚刚", ...m, id: i + 1, from: /^(me|user)$/i.test(m.from || m.who || "") ? "me" : (S(m, "from", "u", "user") || mName), txt: S(m, "txt", "t", "text", "msg", "content") }));
    } else if (id === 3) {
      if (typeof D.superTopic === "string") D.superTopic = { name: D.superTopic };
      if (typeof D.paparazzi === "string") D.paparazzi = { preview: D.paparazzi };
      D.hisSecretLikes = padTo(D.hisSecretLikes, Array.of({ time: "凌晨 01:45 · 手滑秒取消", topic: "#双人超话#", post: `盘点 ${cName} 看向 ${uName} 时藏不住的微表情变化！` }, { time: "昨日 23:20 · 深夜收藏", topic: "#冬季食补#", post: "女孩子手脚冰凉最管用的暖汤合集" }, { time: "前日 21:10 · 巡逻点赞", topic: "#神颜抓拍#", post: `${uName} 路透侧颜光影神图九宫格` }), 3).map(sl => { const p = typeof sl === "string" ? sl : (S(sl, "post", "text", "txt", "desc") || "偷偷点赞双人混剪"); return Object.assign({ time: "深夜手滑", topic: "#双人超话#" }, typeof sl === "object" ? sl : {}, { post: p, text: p }); });
      const defTps = Array.of(`#${cName} 提前离席专程去接人#`, "#偶遇大衣裹人护短现场#", `#${uName} 夜色逆光生图封神#`, `#${cName} 亲自排队买热甜品#`, "#正主亲自下场宣示主权#", "#情侣同色系穿搭细节扒皮#", "#双人超话自然热度破亿#", "#因老板心情好全员准点下班#");
      D.trends = padTo(D.trends || D.hotList, defTps, 8).map((t, i) => typeof t === "string" ? { rank: i + 1, topic: normTp(t), heat: `${965 - i * 88}.4万`, tag: i < 2 ? "爆" : (i < 4 ? "沸" : "热"), tc: i < 2 ? "#FF2D55" : "#FF8200" } : Object.assign({ rank: i + 1, heat: `${890 - i * 75}.2万`, tag: i < 2 ? "爆" : "热", tc: "#FF2D55" }, t, { rank: i + 1, topic: normTp(S(t, "topic", "title") || defTps.at(i % defTps.length)) }));
      const genWb = createWeiboGen(cName, uName);
      const fmtFeed = (f, idx) => {
        const lkNum = toNum(f.lk || f.likes, 38600 + idx * 1700); let tp = normTp(f.topic || "");
        if (tp) { const cf = tp.replace(/#/g, ""); if (!D.trends.some(tr => tr.topic === tp)) { const fz = D.trends.find(tr => { const ct = tr.topic.replace(/#/g, ""); return ct.includes(cf) || cf.includes(ct); }); if (fz) tp = fz.topic; } }
        else { const th = D.trends.find(tr => S(f, "text", "body").includes(tr.topic.replace(/#/g, ""))); if (th) tp = th.topic; }
        return { vip: "认证博主", time: "刚刚", ip: "同城", imgs: Array.of(), ...f, id: idx + 1, topic: tp, user: S(f, "user", "author", "name") || "认证大V", text: T(S(f, "text", "body", "content"), S(f, "tr", "trans"), "#FF8200"), lk: lkNum, likes: lkNum, rp: toNum(f.rp || f.reposts, 4800), poll: normPoll(f.poll || f.vote), cmts: (f.cmts || f.comments || f.replies || Array.of()).map(c => typeof c === "string" ? { u: "网友", ip: "实时", lk: 520, t: c, sub: Array.of() } : { u: S(c, "u", "user", "n") || "网友", ip: c.ip || "同城", lk: toNum(c.lk || c.likes, 680), t: T(S(c, "t", "txt", "text", "content") || "前排！", S(c, "tr", "trans"), "#FF8200"), sub: (Array.isArray(c.sub) ? c.sub : (c.sub ? Array.of(c.sub) : Array.of())).map(s => (s && typeof s === "object") ? `${s.u || "回复"}：${S(s, "t", "txt", "text")}` : String(s || "")).filter(Boolean) }) };
      };
      const primary = pickArr(D, Array.of("feeds", "posts", "weibos", "blogs", "list", "items"), false).map(fmtFeed), supp = Array.of();
      D.trends.forEach(tr => { let cnt = primary.filter(f => f.topic === tr.topic).length; while (cnt < 3) { supp.push(genWb(tr.topic)); cnt += 1; } });
      const allF = primary.concat(supp.map((sf, si) => fmtFeed(sf, primary.length + si))); allF.forEach((f, idx) => f.id = idx + 1); D.feeds = allF;
      D.__ensureTopicFeeds = (rawTp) => { const tp = normTp(rawTp); if (!tp) return; let cnt = D.feeds.filter(f => f.topic === tp).length; while (cnt < 3) { const nf = fmtFeed(genWb(tp), D.feeds.length); nf.topic = tp; nf.id = D.feeds.length + 1; D.feeds.push(nf); cnt += 1; } };
    } else if (id === 4) {
      if (typeof D.space === "string") D.space = { title: "🎙️ Late Night Space", listeners: "4.8W 在线", desc: D.space }; else if (D.space && typeof D.space === "object") D.space = Object.assign({ title: "🎙️ Late Night Space", listeners: "4.8W 在线", desc: "" }, D.space);
      const cH = D.charHandle || "@official_him", uH = D.userHandle || "@my_daily", sH = D.stanHandle || "@secret_alt";
      const twDef = Array.of(Array.of(true, "for", cName, cH, "Left early tonight. Every spotlight fades beside the warm lamp waiting for me at home. 🖤", "今晚提前结束了行程。所有聚光灯都不及家里那盏暖灯。"), Array.of(false, "for", "World Trends", "@world_trends", "TRENDING: Fans are melting over how protective he is whenever she's beside him!", "全球趋势：全网都在为他护着她的温柔融化！"), Array.of(false, "follow", uName, uH, "Cozy night indoors with warm sweet soup 🍵✨", "窝在屋里喝热甜汤的温暖夜晚 🍵✨"), Array.of(true, "follow", cName, cH, "Please keep cameras away from my car. My patience ends where her comfort begins.", "请把镜头离远一点，别惊扰到她。"), Array.of(false, "for", "Space Clips", "@space_clips", "Over 40K listeners heard him forget to mute his mic while softly coaxing her!! 🫠", "四万听众听见他忘关麦低声哄她的名场面！！")).map(r => ({ isChar: r.at(0), tab: r.at(1), name: r.at(2), handle: r.at(3), time: "12m", raw: r.at(4), trans: r.at(5), lk: 158000, rp: 28000, cmts: Array.of({ n: cName, h: cH, t: "Open the door, I'm outside.", tr: "开门，我在门外了。", isCatch: true }) }));
      D.tweets = padTo(pickArr(D, Array.of("tweets", "posts", "feeds", "list", "items"), true), twDef, 5).map((t, idx) => {
        let nq = null; if (typeof t.quote === "string" && t.quote.trim()) { const qs = t.quote.trim(), qm = qs.match(/^(@?[A-Za-z0-9_.\u4e00-\u9fa5\s]{1,28})\s*[:：]\s*([\s\S]+)$/); nq = qm ? { name: qm.at(1).replace(/^@/, "").trim(), handle: "@quoted", txt: T(qm.at(2).trim(), t.quoteTr || "", "#1D9BF0") } : { name: "Quoted", handle: "@feed", txt: T(qs, t.quoteTr || "", "#1D9BF0") }; } else if (t.quote && typeof t.quote === "object") nq = { name: S(t.quote, "name", "n", "user") || "Quoted", handle: S(t.quote, "handle", "h") || "@quoted", txt: T(S(t.quote, "txt", "t", "text", "raw"), S(t.quote, "tr", "trans", "cn"), "#1D9BF0") };
        return { time: "12m", ...t, id: idx + 1, tab: (String(t.tab || "").toLowerCase().includes("follow") || idx % 3 === 2) ? "follow" : "for", name: S(t, "name", "user") || (t.isChar ? cName : "Global Insider"), handle: t.handle || (t.isChar ? cH : "@insider"), raw: S(t, "raw", "rawText", "text", "content"), text: S(t, "text", "rawText", "raw"), trans: S(t, "trans", "transText", "tr"), quote: nq, lk: toNum(t.lk || t.likes, 52000), rp: toNum(t.rp || t.retweets, 6400), cmts: (t.cmts || t.comments || t.replies || Array.of()).map(c => typeof c === "string" ? { n: "User", h: "@user", t: T(c, "", "#1D9BF0"), isCatch: false, isAlt: false } : (c && typeof c === "object" ? { n: S(c, "n", "name", "u", "user") || "User", h: S(c, "h", "handle") || sH, t: T(S(c, "t", "txt", "text", "content", "body") || "🔥", S(c, "tr", "trans", "cn"), "#1D9BF0"), isCatch: !!(c.isCatch || c.isChar), isAlt: !!c.isAlt } : null)).filter(Boolean) };
      });
    } else if (id === 5) {
      if (Array.isArray(D.notesBar)) D.notesBar = D.notesBar.map(nb => typeof nb === "string" ? { u: cName, isChar: true, em: "💭", txt: nb } : Object.assign({ u: S(nb, "u", "user") || cName, isChar: !!nb.isChar, em: S(nb, "em", "emoji") || "💭", txt: S(nb, "txt", "t", "text") }, nb));
      if (Array.isArray(D.stories)) D.stories = D.stories.map((s, si) => ({ id: si + 1, user: S(s, "user", "u") || cName, green: !!s.green, tag: s.tag || (s.green ? "密友快拍" : "24h快拍"), ...s, slides: toStrs(s.slides || s.items || Array.of(S(s, "desc", "text") || "📸 快拍画面")) }));
      if (Array.isArray(D.posts) && D.posts.length) {
        D.posts = padTo(D.posts, Array.of({ isChar: true, user: D.charHandle || "priv.him", name: cName, loc: cLoc, time: "稍早前", likes: 58400, slides: Array.of("📸 静谧光影定格"), cap: "Quiet moments. ✦", cmts: Array.of() }, { isChar: false, user: D.userHandle || "daily.me", name: uName, loc: uLoc, time: "今日", likes: 36200, slides: Array.of("📸 生活碎片 ✨"), cap: "Daily log.", cmts: Array.of() }), 4);
        D.posts.forEach((p, pi) => { p.id = pi + 1; p.user = S(p, "user", "u") || (p.isChar ? (D.charHandle || cName) : (D.userHandle || uName)); p.name = p.name || (p.isChar ? cName : uName); p.time = p.time || "刚刚"; p.loc = p.loc || cLoc; p.likes = toNum(p.likes ?? p.lk, 52000 + pi * 4300); p.slides = Array.isArray(p.slides) && p.slides.length ? toStrs(p.slides) : Array.of(S(p, "img", "scene", "desc") || "📸 视觉定格"); p.cap = T(S(p, "cap", "text", "body", "desc"), S(p, "tr", "trans"), "#E1306C"); p.cmts = padTo((p.cmts || p.comments || Array.of()).map(c => typeof c === "string" ? { u: "viewer", t: c } : { ...c, u: S(c, "u", "user", "n") || "viewer", t: T(S(c, "t", "txt", "text", "content") || "❤️", S(c, "tr", "trans", "cn"), "#E1306C") }), Array.of({ u: "visual_daily", t: "氛围感绝了 ✨" }, { u: "lens_note", t: "光影太高级了！" }, { u: "moment_log", t: "狠狠心动 ❤️" }, { u: "art_archive", t: "画报水准！" }, { u: "night_breeze", t: "超爱这组色调！" }), 5); });
      }
      if (Array.isArray(D.reels) && D.reels.length) D.reels.forEach((r, ri) => { r.id = "r" + (ri + 1); r.user = r.user || (D.charHandle || cName); r.title = r.title || "Reels 短片"; r.views = String(r.views || "128W"); r.likes = toNum(r.likes ?? r.lk, 68000); r.desc = T(S(r, "desc", "text"), S(r, "tr", "trans"), "#E1306C"); });
      if (Array.isArray(D.grid9) && D.grid9.length) while (D.grid9.length < 9) D.grid9.push({ em: "✨", tit: `视觉典藏 #${D.grid9.length + 1}`, date: "珍藏记忆", desc: "定格于镜头深处的专属瞬间。" });
      if (Array.isArray(D.dms)) D.dms = D.dms.map((m, mi) => ({ id: mi + 1, time: "刚刚", ...m, from: /^(me|user)$/i.test(m.from || m.who || "") ? "me" : "char", txt: T(S(m, "txt", "t", "text", "msg"), S(m, "tr", "trans"), "#E1306C") }));
    } else if (id === 6) {
      D.charAnon = safeQ(D.charAnon || "#X01 (神秘空降号)"); if (!D.deepThreads && !D.threads && Array.isArray(D.posts) && D.posts.length) D.deepThreads = D.posts;
      const sanBbs = (arr, wall) => Array.isArray(arr) && arr.length ? padTo(arr.map((it, idx) => ({ ...it, id: idx + 1, tag: it.tag || (wall ? "💌 树洞投稿" : "🔥 匿名热议"), heat: it.heat || "15.6w热度", author: safeQ(S(it, "author", "user") || "匿名楼主"), title: safeQ(S(it, "title", "tit") || "匿名热议帖"), body: T(S(it, "body", "content", "text"), S(it, "tr", "trans"), "#E11D48"), floors: (it.floors || it.replies || it.cmts || Array.of()).map((f, fi) => typeof f === "string" ? { no: `${fi + 1}L`, author: "匿名层主", likes: 320, txt: f } : { ...f, no: f.no || `${fi + 1}L`, author: safeQ(S(f, "author", "user") || "匿名层主"), likes: toNum(f.likes || f.lk, 320 + fi * 45), txt: T(S(f, "txt", "t", "text") || "前排！", S(f, "tr", "trans"), "#E11D48") }) })), Array.of({ tag: "🔥 前排追更", heat: "16.8w热度", author: "知情人", title: "补充现场细节，张力拉满", body: `[[${cName}]] 的目光全程没离开过 [[${uName}]] 半寸。`, floors: Array.of({ no: "1L", author: "吃瓜群众", likes: 820, txt: "蹲后续！！" }) }, { tag: "⚡ 匿名空降", heat: "28.5w热度", author: D.charAnon, title: "少在背后议论。", body: `别去惊扰 [[${uName}]]。`, floors: Array.of({ no: "1L", author: "前排", likes: 2100, txt: "正主空降警告了！！" }) }), 4) : arr;
      if (Array.isArray(D.deepThreads || D.threads)) D.deepThreads = sanBbs(D.deepThreads || D.threads, false);
      if (Array.isArray(D.wallPosts)) D.wallPosts = sanBbs(D.wallPosts, true);
    } else if (id === 7) {
      const idolNm = String(D.idolName || cName); D.idolName = idolNm; D.days = toNum(D.days, 520); D.beans = toNum(D.beans, 9999); D.liveDesc = D.liveDesc || `回到待机室开启突袭直播，${idolNm} 在弹幕里捕捉到 ${uName} 后唇角微扬。`;
      D.moments = padTo(D.moments, Array.of({ tag: "后台时刻", txt: "唱慢歌时一直在看第一排的你。" }, { tag: "专属投喂", txt: "收到温热润喉饮了，甜度刚好。" }, { tag: "耳返秘密", txt: "耳返内侧刻的缩写被拍到了。" }, { tag: "晚安叮嘱", txt: "降温了穿好厚外套等我。" }), 4).map((m, i) => typeof m === "string" ? { id: i + 1, tag: "24h动态", txt: m } : ({ id: i + 1, tag: m.tag || "24h动态", txt: S(m, "txt", "text", "t"), ...m }));
      const wvDef = Array.of(Array.of(true, idolNm, "👑 官方认证", "刚回待机室，满脑子都是某只小猫冲我笑的样子——安可曲只唱给你听。", true), Array.of(false, uName, "💎 满级铁粉", "第一排神席打卡！！舞台眼神太犯规啦~ 📸🔥", false), Array.of(true, idolNm, "👑 官方认证", "把某人编的小挂件系麦架上了，今晚状态满分。", false), Array.of(false, "后台造型师", "💄 Staff爆料", "某人硬让把衬衫领口多缝两颗扣子，说家里管得严哈哈哈！", false)).map((r, i) => ({ isArtist: r.at(0), author: r.at(1), badge: r.at(2), time: `${i * 11 + 5}分钟前`, likes: 220000 - i * 18000, text: r.at(3), postit: r.at(4) ? { q: "💌 见面后第一件事想做什么？", opts: Array.of("① 把冻凉小手揣兜里捂热", "② 反锁房门抱紧充电", "③ 亲自煮宵夜投喂") } : undefined, cmts: Array.of({ u: idolNm, isRep: true, t: "秘密通道等我。" }, { u: "前排站姐", isRep: false, t: "三秒翻牌甜晕！！" }) }));
      D.wvPosts = padTo(pickArr(D, Array.of("wvPosts", "artistPosts", "posts", "feeds"), false), wvDef, 6).map((p, idx) => ({ badge: p.isArtist ? "👑 官方认证" : "💎 核心粉丝", time: "刚刚", ...p, id: idx + 1, author: S(p, "author", "user") || idolNm, text: T(S(p, "text", "body", "content"), S(p, "tr", "trans", "cn"), "#00C7AE"), likes: toNum(p.likes || p.lk, 96000), postit: p.postit && typeof p.postit === "object" ? { q: S(p.postit, "q", "title") || "💌 签售便利贴", opts: toStrs(p.postit.opts || p.postit.options || Array.of("① 宠着我", "② 今晚见面")) } : undefined, cmts: (p.cmts || p.comments || p.replies || Array.of()).map(c => typeof c === "string" ? { u: "粉丝", isRep: false, t: c } : { u: S(c, "u", "user", "n") || "粉丝", isRep: !!(c.isRep || c.isChar || c.u === idolNm || c.u === cName), t: T(S(c, "t", "txt", "text", "content") || "❤️", S(c, "tr", "trans", "cn"), "#00C7AE") }) }));
      D.bubbles = padTo(pickArr(D, Array.of("bubbles", "bubbleMsgs", "dms", "msgs", "messages", "chats"), false), Array.of({ from: "char", time: "22:30", txt: "一下场就找你，长外套让人送过去了。" }, { from: "me", time: "22:32", txt: "披上啦，全是雪松香~" }, { from: "char", time: "22:34", voice: "0:09", stt: "【语音转文字】最后一句没对麦唱，看清口型了吗？" }, { from: "char", time: "22:38", secretImg: true, hint: "📸 私密照：更衣镜前微敞领口的锁骨特写" }), 6).map(b => ({ time: "刚刚", ...b, from: /^(me|user)$/i.test(b.from || b.who || "") ? "me" : "char", txt: T(S(b, "txt", "t", "text", "msg", "content"), S(b, "tr", "trans", "cn"), "#8B5CF6") }));
      if (Array.isArray(D.liveDanmaku)) D.liveDanmaku = D.liveDanmaku.map(dm => typeof dm === "string" ? { u: "粉丝", t: dm } : { u: S(dm, "u", "user") || "粉丝", t: T(S(dm, "t", "txt", "text") || "💜", S(dm, "tr", "trans"), "#8B5CF6") });
      D.myCards = padTo(D.myCards, Array.of({ lv: "UR · 孤品卡", em: "🎤🖤", tit: "《聚光灯下十秒对视》", back: "✒️ 亲签：万人欢呼不及你眼底星光。" }, { lv: "SSR · 私密卡", em: "🔥👔", tit: "《更衣镜前微敞领口》", back: `✒️ 亲签：扣子只准 ${uName} 解。` }), 4).map((c, i) => ({ ...c, id: i + 1, lv: c.lv || "SSR · 典藏卡", em: S(c, "em", "icon") || "💜", tit: S(c, "tit", "title") || "典藏小卡", back: S(c, "back", "desc") || `✒️ 亲签：唯独偏爱你。 —— ${cName}` }));
      if (Array.isArray(D.jealousLogs)) D.jealousLogs = D.jealousLogs.map((jl, i) => ({ ...jl, side: jl.side || (i % 2 === 0 ? "left" : "right"), app: jl.app || "醋意雷达", txt: S(jl, "txt", "text", "t") }));
    } else if (id === 8 || id === 9) {
      D.bpm = toNum(D.bpm, 96); D.listenMins = toNum(D.listenMins, 520);
      if (D.dnaReport && Array.isArray(D.dnaReport.tags)) D.dnaReport.tags = toStrs(D.dnaReport.tags);
      if (Array.isArray(D.playlists) && D.playlists.length === 1) D.playlists.push({ owner: "user", locked: false, tag: `🦢 ${uName}的常听`, title: `${uName}的灵感歌单`, tracks: Array.of({ name: "City of Stars", art: "Duet", dur: "02:29", secret: "✨ 他设为了你的专属铃声。" }) });
      const rm = D.comments || D.hotComments; if (Array.isArray(rm) && rm.length) D.comments = padTo(rm.map(c => typeof c === "string" ? { u: "听友", song: "《单曲循环》", lk: 999, t: c } : { ...c, u: S(c, "u", "user") || "听友", song: c.song || "《精选慢歌》", lk: toNum(c.lk || c.likes, 1314), t: T(S(c, "t", "txt", "text") || "好听！", S(c, "tr", "trans"), "#F43F5E") }), Array.of({ u: "黑胶藏家", song: "《夜曲》", lk: 1680, t: "黑胶质感绝了！" }, { u: "乐迷", song: "《晚风》", lk: 1120, t: "编曲细节好戳心 ✨" }), 5);
      if (Array.isArray(D.tracks) && D.tracks.length) { D.tracks.forEach(t => { if (Array.isArray(t.lyrics)) t.lyrics = toStrs(t.lyrics); }); D.tracks = padTo(D.tracks, Array.of({ title: "Clair de Lune", artist: "Debussy", dur: "05:03", whisper: `🎧 ${cName}低语：“闭眼乖乖听。”`, lyrics: Array.of("温柔月光洒满床头", "呼吸在夜色里同频") }), 3); }
      const rc = D.chatLogs || D.syncChats; if (Array.isArray(rc) && rc.length) D.chatLogs = padTo(rc.map(c => typeof c === "string" ? { who: "char", t: c } : { ...c, who: /^(me|user)$/i.test(c.who || c.from || "") ? "me" : (c.who === "sys" ? "sys" : "char"), t: T(S(c, "t", "txt", "text", "content") || "…", S(c, "tr", "trans"), "#FB7185") }), Array.of({ who: "sys", t: "💿 红白耳机同频连接中" }, { who: "char", t: "这首很适合现在的夜色。" }), 4);
    } else if (id === 10) {
      if (typeof D.broGroup === "string") D.broGroup = { name: D.broGroup }; if (typeof D.famGroup === "string") D.famGroup = { name: D.famGroup }; if (typeof D.redPacket === "string") D.redPacket = { title: D.redPacket };
      const broDef = Array.of({ who: "sys", t: "🔥 死党无内鬼私密群 · 实时窥屏中" }, { who: "other", name: "死党A", ava: "发", t: "听说某人今晚推了约，亲自买热甜品回去哄人了？！" }, { who: "other", name: "死党B", ava: "兄", t: "刚才打电话他压低声音怕吵醒家里那位！" }, { who: "char", t: "她浅眠，少大惊小怪。" }, { who: "char", revoked: true }, { who: "other", name: "死党A", ava: "发", t: "看见撤回前半句了！！重度恋爱脑没救了！" }, { who: "char", red: true }, { who: "other", name: "死党B", ava: "兄", t: "收到封口费红包！嘴已焊死🤐！" });
      D.broGroup = Object.assign({ name: D.groupName || "死党无内鬼私密群 (5)", revokedSecret: S(D, "revokedSecret", "recalledSecret") || "她刚才手冰凉往我怀里钻那一秒，我命都想直接给她。" }, D.broGroup || {});
      D.broGroup.msgs = padTo(Array.isArray(D.broGroup.msgs) && D.broGroup.msgs.length ? D.broGroup.msgs : pickArr(D, Array.of("broMsgs", "groupMsgs", "msgs", "messages", "chats"), false), broDef, 8);
      const famFb = Array.of({ who: "sys", t: "🏮 相亲相爱一家人 · 家族温馨群" }, { who: "other", name: "妈妈", ava: "妈", t: `最近降温，${cName} 再忙也得照顾好我们家 ${uName}！` }, { who: "char", t: "放心吧妈，暖气和热汤都备好了。" }, { who: "other", name: "长辈", ava: "长", t: "周末带丫头回家炖汤喝！" }, { who: "other", name: "堂姐", ava: "姐", t: `哈哈哈家庭地位：${uName} 第一，臭小子排最后！` }, { who: "char", t: "嗯，排最后我也乐意。" });
      D.famGroup = Object.assign({ name: "相亲相爱一家人 (8)", msgs: Array.isArray(D.famMsgs) && D.famMsgs.length ? D.famMsgs : famFb }, D.famGroup || {}); D.famGroup.msgs = padTo(D.famGroup.msgs, famFb, 6);
      Array.of(D.broGroup, D.famGroup).forEach(g => { if (g && Array.isArray(g.msgs)) g.msgs.forEach(m => { m.who = (m.who === "char" || m.isChar || m.name === cName) ? "char" : (m.who === "sys" || m.type === "sys" ? "sys" : "other"); if (m.who === "other") { m.name = S(m, "name", "u", "user") || "群友"; m.ava = m.ava || m.name.slice(0, 1); } m.t = T(S(m, "t", "txt", "text", "msg", "content", "body"), S(m, "tr", "trans"), "#07C160"); if (m.red && typeof m.red === "object") { g.redPacket = Object.assign({ title: S(m.red, "title", "note") || "群红包", total: S(m.red, "total", "amt") || "888", myTake: "520", list: Array.of("群友A：188 元", "群友B：180 元") }, g.redPacket || {}); m.red = true; } }); });
      setupApp10Guard(D);
      if (Array.isArray(D.searchDB)) D.searchDB = D.searchDB.map(sd => ({ ...sd, kw: S(sd, "kw", "keyword") || "秘密", date: S(sd, "date", "time") || "历史记录", hit: S(sd, "hit", "text", "txt", "content") }));
      if (Array.isArray(D.album)) D.album = D.album.map(ab => ({ ...ab, em: S(ab, "em", "icon") || "📸", tit: S(ab, "tit", "title") || "群相册", desc: S(ab, "desc", "txt") }));
    } else if (id === 11) {
      D.distKm = toFloat(D.distKm, 1.2);
      if (typeof D.callScene === "string") D.callScene = { desc: D.callScene, line: "“怎么突然打视频查岗？乖，马上到你身边了。”" }; else if (D.callScene && typeof D.callScene === "object") D.callScene = { desc: S(D.callScene, "desc", "scene", "text") || "视频1秒接通：", line: S(D.callScene, "line", "voice") || "“放心，马上到楼下了。”" };
      const rawM = pickArr(D, Array.of("msgs", "messages", "chats", "chatLogs", "chatList", "dms", "bubbles", "wechat", "wechatMsgs", "dialogues", "records", "list", "items"), true);
      D.msgs = (rawM.length ? rawM : Array.of({ type: "sys", t: `🐾 你拍了拍「${cName}」${D.patSuffix || "的掌心"}` }, { who: "char", t: "刚忙完就看见你消息了，毯子盖好没？" }, { who: "me", t: "盖好啦！什么时候回来呀~" }, { who: "char", voice: { dur: "0:08", stt: "【语音转文字】已经往回赶了，顺路买了热甜点揣怀里保温。" } }, { who: "char", pay: { amt: "520.00", note: "等门的零花钱", claimed: false } }, { who: "char", pwdRed: { pwd: "早点回来抱我", amt: "1,314", opened: false } })).map((m, i) => normWxMsg(m, i, cName, uName));
    } else if (id === 12) {
      const isAnc = D.era === "ancient"; if (D.cash !== undefined) D.cash = toNum(D.cash, isAnc ? 12000 : 300000);
      if (D.tickers && !Array.isArray(D.tickers)) D.tickers = String(D.tickers).split(/[·|；;]+/).filter(Boolean);
      const upPts = "40,48,55,63,72,84,95".split(",").map(Number), dnPts = "92,76,58,41,25,14,6".split(",").map(Number);
      if (Array.isArray(D.markets)) D.markets.forEach(mk => { mk.price = toFloat(mk.price, 368.5); mk.chg = toFloat(mk.chg, 12.6); if (!Array.isArray(mk.pts) || mk.pts.length < 3) mk.pts = mk.chg >= 0 ? upPts : dnPts; });
      D.articles = padTo(D.articles, Array.of({ tag: isAnc ? "🔥 密奏" : "🔥 内参", time: isAnc ? "戌时" : "8分钟前", title: D.headline || `${cName} 提前结束核心议程专车赶回陪 ${uName}！`, body: "全部核心资源优先倾斜，护短偏爱人尽皆知。", cmts: Array.of({ u: isAnc ? "重臣" : "高管", t: "一提家里那位眼神瞬间柔和！" }) }), 4).map((a, i) => typeof a === "string" ? { id: i + 1, tag: "🔥 快讯", time: "刚刚", title: a, body: a, cmts: Array.of() } : { tag: "🔥 内参", time: "刚刚", ...a, id: i + 1, title: S(a, "title", "tit") || "核心密报", body: S(a, "body", "content", "text"), stamps: Array.isArray(a.stamps) ? toStrs(a.stamps) : undefined, pk: a.pk && typeof a.pk === "object" ? { q: S(a.pk, "q", "title") || "风向推演", a: S(a.pk, "a", "optA") || "偏爱入骨", b: S(a.pk, "b", "optB") || "雷霆立威", an: toNum(a.pk.an ?? a.pk.aNum, 8900), bn: toNum(a.pk.bn ?? a.pk.bNum, 4200) } : undefined, cmts: (a.cmts || a.comments || Array.of()).map(c => typeof c === "string" ? { u: "读者", t: c } : { u: S(c, "u", "user", "n") || "读者", t: T(S(c, "t", "txt", "text", "content") || "已阅", S(c, "tr", "trans"), "#1D4ED8") }) });
      D.timeline = padTo(D.timeline, Array.of({ time: "阶段 01", title: "外人试探底线", secret: `🕵️ 内幕：${cName} 当场封锁杂音。` }, { time: "阶段 02", title: "连夜妥善处置", secret: "🕵️ 内幕：亲自备好礼物归家。" }, { time: "阶段 03", title: "轻手轻脚探视", secret: "🕵️ 内幕：捂暖双手才替你掖被角。" }, { time: "阶段 04", title: "携热羹推门", secret: "🕵️ 内幕：正准备抱你。" }), 5).map((tl, idx) => { const tm = S(tl, "time", "tm", "date") || `阶段 0${idx + 1}`, pub = S(tl, "pub", "surf", "surface", "title", "tit", "t", "evt") || "关键节点", sec = S(tl, "secret", "sec", "hid", "hidden", "truth", "desc", "detail", "txt", "body") || pub; return { ...tl, id: idx + 1, time: tm, tm, date: tm, title: pub, tit: pub, pub, surf: pub, surface: pub, secret: sec, sec, hid: sec, hidden: sec, truth: sec, desc: sec, detail: sec, txt: sec, body: sec }; });
      D.tips = padTo(D.tips, Array.of({ from: "特助", t: `密报：${cName} 全程戴着您送的物件，心情极佳！` }, { from: "厨房", t: "密报：热汤是他亲自盯着温好的。" }), 3).map(tp => { const tTxt = typeof tp === "string" ? tp : S(tp, "t", "txt", "text", "desc"); return Object.assign({ from: "线报" }, typeof tp === "object" ? tp : {}, { t: tTxt, txt: tTxt, text: tTxt }); });
    } else if (id === 13 || id === 14) {
      const wTier = detectWealthTier(D); D.__wealthTier = wTier;
      const defFP = wTier === "low" ? 16 : (wTier === "high" ? 268 : 48), defMP = wTier === "low" ? 29 : (wTier === "high" ? 12800 : 199);
      const rawCF = D.customFoods || D.foods || D.menu || (id === 13 ? D.items : null), rawCS = D.customSecrets || D.secrets, rawCG = D.customGoods || D.goods || D.products || (id === 14 ? D.items : null);
      if (rawCF) D.customFoods = toFoodTuples(rawCF, false, defFP);
      if (rawCS) D.customSecrets = toFoodTuples(rawCS, true, defFP);
      if (rawCG) D.customGoods = toMallTuples(rawCG, defMP);

      if (id === 13) {
        D.locations = (Array.isArray(D.locations) && D.locations.length) ? D.locations.map((l, i) => typeof l === "string" ? { id: `loc${i + 1}`, tag: "送到我家", title: l, dist: "1.5km · 18分钟", receiver: uName } : Object.assign({ id: `loc${i + 1}`, tag: "送到我家", title: S(l, "title", "loc", "name") || uLoc, dist: "1.5km · 18分钟", receiver: uName }, l)) : Array.of({ id: "loc1", tag: "送到我家", title: uLoc + (wTier === "high" ? " · 恒温智能保密柜" : " · 外卖取餐架/门口挂钩"), dist: "1.1km · 18分钟", receiver: `${uName} (放妥发取餐码)` }, { id: "loc2", tag: "投喂给他", title: `${cLoc} · 本人签收`, dist: "3.2km · 25分钟", receiver: `${cName} (亲手交接)` }, { id: "loc3", tag: "双人居所", title: "常住小窝 · 玄关餐台", dist: "2.0km · 20分钟", receiver: "无接触放门口" }, { id: "loc4", tag: "夜间暗送", title: "私密地址 · 匿名派送", dist: "2.8km · 24分钟", receiver: "轻敲两下即走" });
        if (!Array.isArray(D.coupons) || !D.coupons.length) D.coupons = wTier === "high" ? Array.of({ id: "cp1", name: "黑金尊享·无门槛津贴", cut: 68, min: 0, claimed: true }, { id: "cp2", name: "随手轻享·满20减8红包", cut: 8, min: 20, claimed: true }, { id: "cp3", name: "星级晚宴·满500减168券", cut: 168, min: 500, claimed: false }) : Array.of({ id: "cp1", name: "天天神券·满15减6膨胀红包", cut: 6, min: 15, claimed: true }, { id: "cp2", name: "免配津贴·满28减10拼单神券", cut: 10, min: 28, claimed: true }, { id: "cp3", name: "周末改善·满99减28聚餐券", cut: 28, min: 99, claimed: false });
        if (!D.initCart) {
          const cf0 = (Array.isArray(D.customFoods) && D.customFoods.length) ? D.customFoods.at(0).at(0) : null;
          const rlM = sampleN(Array.of("bf6", "bf7", "bf8", "bf9", "bf10"), 1).at(0);
          const rlD = sampleN(Array.of("bf16", "bf17", "bf18", "bf19"), 1).at(0);
          const rxM = sampleN(Array.of("f1", "f8", "f10", "f29"), 1).at(0);
          D.initCart = {}; put(D.initCart, cf0 || (wTier === "high" ? rxM : rlM), 1); put(D.initCart, rlD, 1);
        }
        D.__mustIds13 = Object.keys(D.initCart || {});
        if (!Array.isArray(D.orders) || !D.orders.length) D.orders = wTier === "high" ? Array.of({ id: "BLK-" + Math.floor(200000 + Math.random() * 700000), loc: D.locations.at(0).title, pay: `${uName} · 金卡自付`, byChar: false, secret: false, hide: false, boxCode: "8829", total: 274, items: "M9和牛鹅肝黑松露釜饭×1、鲜榨冰鲜柠檬水×1", step: 2, rider: "黑金管家 · 恒温专车", distKm: 0.5, etaMin: 5, rx: 60, ry: 44, reimbursed: false, riderLogs: Array.of("🛵 专送管家：恒温护送中，预计5分钟送达！"), feedback: "凭取餐码 #8829 取件。" }) : Array.of({ id: "ORD-" + Math.floor(200000 + Math.random() * 700000), loc: D.locations.at(0).title, pay: `${uName} · 微信零钱(神券省¥6)`, byChar: false, secret: false, hide: false, boxCode: "6618", total: 16, items: "隆江招牌肥瘦猪脚饭(加卤蛋)×1、鲜榨冰鲜柠檬水×1", step: 2, rider: "同城快送 · 准时达骑手", distKm: 0.4, etaMin: 4, rx: 62, ry: 44, reimbursed: false, riderLogs: Array.of("🛵 骑手小哥：热乎饭菜打包严实啦，4分钟内送到！"), feedback: "用神券立省¥6，凭码 #6618 拿餐。" });
        else D.orders.forEach(o => { if (o && typeof o === "object") o.total = toNum(o.total, defFP); });
      } else {
        const rb = sampleN(Array.of("bm1", "bm2", "bm5", "bm11", "bm15"), 2), rl = sampleN(Array.of("m1", "m7", "m14", "m18", "m33"), 2);
        if (!Array.isArray(D.wish) || !D.wish.length) D.wish = wTier === "high" ? Array.of(rl.at(0), rl.at(1), rb.at(0)) : Array.of(rb.at(0), rb.at(1), rl.at(0));
        if (!Array.isArray(D.tryOn) || !D.tryOn.length) D.tryOn = wTier === "high" ? Array.of("m2", "bm11") : Array.of("bm2", "bm9");
        if (!Array.isArray(D.cart) || !D.cart.length) {
          const g0 = (Array.isArray(D.customGoods) && D.customGoods.length) ? D.customGoods.at(0) : null;
          if (g0) { const sp0 = Array.isArray(g0.at(7)) && g0.at(7).length ? g0.at(7).at(0) : "标准款"; D.cart = Array.of({ key: `${g0.at(0)}|${sp0}|`, id: g0.at(0), spec: sp0, engrave: "", qty: 1, checked: true }); }
          else D.cart = wTier === "high" ? Array.of({ key: `m4|珍珠白|${uName}`, id: "m4", spec: "珍珠白", engrave: uName, qty: 1, checked: true }, { key: "bm11|奶油咖系6件套|", id: "bm11", spec: "奶油咖系6件套", engrave: "", qty: 1, checked: true }) : Array.of({ key: "bm20|粉肉垫猫爪杯|", id: "bm20", spec: "粉肉垫猫爪杯", engrave: "", qty: 1, checked: true }, { key: "bm3|燕麦奶咖5双|", id: "bm3", spec: "燕麦奶咖5双", engrave: "", qty: 1, checked: true });
        } else D.cart = D.cart.map((c, ci) => ({ key: c.key || `${c.id || "bm20"}|${c.spec || "默认"}|${ci}`, id: String(c.id || "bm20"), spec: String(c.spec || "默认款"), engrave: String(c.engrave || ""), qty: Math.max(1, toNum(c.qty, 1)), checked: c.checked !== false }));
        D.__mustIds14 = Array.of().concat(D.wish || Array.of(), D.tryOn || Array.of(), (D.cart || Array.of()).map(c => c.id));
        if (!Array.isArray(D.packages) || !D.packages.length) D.packages = wTier === "high" ? Array.of({ id: "PKG-99201", from: `巴黎蒙田高定仓 ➔ ${uLoc}`, title: "四叶草白贝母18K玫瑰金手链 + 奶油毛绒抓夹", price: 34512, payer: `${uName} · 私库自付`, byChar: false, certNo: "DW-SOTH-88412", step: 0, shared: false, cardMsg: `尊贵的 ${uName}：专柜臻品与随手搭的日常小物已一并封箱送达 ✨` }) : Array.of({ id: "PKG-60318", from: `同城优选驿站仓 ➔ ${uLoc}`, title: "重磅纯棉正肩百搭白T恤(两件装)", price: 39, payer: `${uName} · 微信零钱自付(包邮)`, byChar: false, certNo: "PM-60318", step: 0, shared: false, cardMsg: `亲爱的 ${uName}：高性价比纯棉T已整洁打包送达，愿每天好心情 ✨` });
        else D.packages.forEach(p => { if (p && typeof p === "object") p.price = toNum(p.price ?? p.amt, defMP); });
        if (!Array.isArray(D.bills) || !D.bills.length) D.bills = wTier === "high" ? Array.of({ id: "b1", time: "昨日 21:30", title: "四叶草白贝母18K玫瑰金五花手链", amt: 34500, byChar: false, reimb: false, payer: "我自己全款拿下 💳", reply: "自己买单这么潇洒？下次留个给我表现的机会。" }, { id: "b2", time: "3天前 16:40", title: "温柔奶油色毛绒抓夹发圈(6件)", amt: 12, byChar: false, reimb: false, payer: "随手零钱买单 🪙", reply: "十几块钱的小抓夹戴在你头上怎么也这么好看。" }) : Array.of({ id: "b1", time: "昨日 20:15", title: "国货丝绒空气唇泥(杏仁烤奶色)", amt: 29, byChar: false, reimb: false, payer: "我自己攒零钱拿下 💳", reply: "精挑细选的平价显白色号，涂上超提气色~" }, { id: "b2", time: "3天前 17:40", title: "复古牛皮纸方格速写手账本+笔", amt: 16, byChar: true, reimb: false, payer: `${cName} 顺手代付 🖤`, reply: "看见躺在你购物车好几天没舍得结，顺手帮你买了。" });
        else D.bills.forEach(b => { if (b && typeof b === "object") b.amt = toNum(b.amt ?? b.price, defMP); });
      }
    } else if (id === 15 || id === 16) {
      if (D.lots || D.customLots) D.lots = toAuctionTuples(D.lots || D.customLots, cName, uName);
      if (Array.isArray(D.vault)) D.vault.forEach(v => { if (v && typeof v === "object") v.finalPrice = toNum(v.finalPrice ?? v.price, 3200000); });
      if (Array.isArray(D.audioClips) && D.audioClips.length) D.audioClips = padTo(D.audioClips.map((ac, idx) => { const aTxt = T(S(ac, "text", "txt", "t", "body", "content", "desc"), S(ac, "tr", "trans"), "#D4AC63"), bt = S(ac, "title", "name") || `📞 0${idx + 1} · 01号包厢专线`; return { ...ac, title: ac.time && !bt.includes(ac.time) ? `${bt} · ${ac.time}` : bt, dur: String(ac.dur || "00:18"), text: aTxt, txt: aTxt }; }), Array.of({ title: "📞 开场无限额授权", dur: "00:19", text: "“她多看三秒的拍品直接拿下。”" }), 3).map((ac, i) => ({ ...ac, id: `ac${i + 1}` }));
      "dishes,fridge,sweets,drinks".split(",").forEach(k => { const a = get(D, k); if (Array.isArray(a) && a.length && !Array.isArray(a.at(0))) Reflect.deleteProperty(D, k); });
    } else if (id === 17) {
      D.aumY = toNum(D.aumY, 1800); D.cashW = toNum(D.cashW, 52000);
      if (Array.isArray(D.estates)) D.estates = D.estates.map((it, i) => Array.isArray(it) && it.length >= 5 ? (put(it, 3, toNum(it.at(3), 180000)), it) : Array.of("e" + (i + 1), S(it, "name", "title") || "传世不动产", S(it, "desc", "loc") || "全款物业", toNum(it.rentNum || it.income || it.rent, 180000), S(it, "icon", "emoji") || "🏰", Boolean(it.owned)));
      if (Array.isArray(D.secrets)) D.secrets = D.secrets.map((it, i) => Array.isArray(it) && it.length >= 4 ? it : Array.of("s" + (i + 1), S(it, "title", "name") || `📜 绝密附卷 0${i + 1}`, S(it, "surface", "sub") || "表面：公证加密备忘录", S(it, "body", "desc", "text", "content") || `${cName} 自愿将受益权锁定为 ${uName}。`));
      if (Array.isArray(D.screenCities)) D.screenCities = padTo(toStrs(D.screenCities), "上海外滩双巨幕,首尔COEX裸眼3D屏,纽约时代广场塔楼,巴黎埃菲尔光影秀,东京涩谷8联屏,香港维港无人机阵,伦敦皮卡迪利大屏,迪拜哈利法塔幕墙".split(","), 8);
      if (Array.isArray(D.fleet) && D.fleet.length && !Array.isArray(D.fleet.at(0))) D.fleet = D.fleet.map(f => Array.of(S(f, "name", "title") || "湾流G700专机", S(f, "desc", "text") || "24h待命", S(f, "icon", "emoji") || "✈️", S(f, "tag", "status") || "待命"));
      if (Array.isArray(D.assets) && D.assets.length && !Array.isArray(D.assets.at(0))) delete D.assets;
    } else if (id === 18) {
      const expU = D.userNotes || D.userMemos || D.myNotes || D.myMemos, expC = D.charDiaries || D.diaries || D.hisDiaries || D.charNotes || D.charMemos || D.hisNotes || D.hisMemos || D.secretDiaries || D.secretNotes, gen = D.memos || D.memo || D.memoList || D.notes || D.items || D.list;
      const wantC = (D.defaultMode === "char" || D.mode === "char" || (!expU && Boolean(expC))), rawUN = expU || (!wantC ? gen : null), rawCD = expC || (wantC && !expC ? gen : null);
      if (Array.isArray(rawUN) && rawUN.length) {
        const vf = "todo,life,secret".split(",");
        D.userNotes = rawUN.map((un, idx) => typeof un === "string" ? { id: `un${idx + 1}`, folder: "todo", title: `📌 灵感备忘 #${idx + 1}`, time: "刚刚", body: un, todos: Array.of() } : (() => { const rf = String(un.folder || un.cat || "").toLowerCase(), folder = vf.includes(rf) ? rf : (/密|观察|醋|抓包/.test(rf + (un.title || "")) ? "secret" : (/日常|习惯|密码|饮食/.test(rf + (un.title || "")) ? "life" : "todo")); return { id: `un${idx + 1}`, folder, title: S(un, "title", "tit", "name") || `📌 备忘记录 #${idx + 1}`, time: S(un, "time", "date") || "刚刚更新", body: T(S(un, "body", "text", "txt", "content", "desc"), S(un, "tr", "trans"), "#D99B26"), todos: (un.todos || un.items || un.list || un.checklist || Array.of()).map(td => typeof td === "string" ? { t: td, d: false } : { t: S(td, "t", "txt", "text", "title", "name") || "待办事项", d: Boolean(td.d || td.done || td.checked) }) }; })());
      }
      if (Array.isArray(rawCD) && rawCD.length) {
        const vc = "c1,c2,c3,c4".split(",");
        const conv = rawCD.map((cd, idx) => Array.isArray(cd) && cd.length >= 5 ? Array.of(`j${idx + 1}`, vc.includes(cd.at(1)) ? cd.at(1) : `c${(idx % 4) + 1}`, String(cd.at(2) || "私密手账"), String(cd.at(3) || "深夜"), String(cd.at(4) || ""), Boolean(cd.at(5)), String(cd.at(6) || "")) : (typeof cd === "string" ? Array.of(`j${idx + 1}`, `c${(idx % 4) + 1}`, `${String(idx + 1).padStart(2, "0")} · 深夜私密备忘`, "深夜独白", cd, idx % 2 === 1, "") : (cd && typeof cd === "object" ? (() => { const rc = String(cd.cat || cd.folder || "").toLowerCase(), tit = S(cd, "title", "tit", "name") || `私密备忘 #${idx + 1}`; return Array.of(`j${idx + 1}`, vc.includes(rc) ? rc : `c${(idx % 4) + 1}`, (/^\d/.test(tit) ? "" : `${String(idx + 1).padStart(2, "0")} · `) + tit, S(cd, "time", "date") || "深夜手记", T(S(cd, "body", "content", "text", "txt", "desc", "secret"), S(cd, "tr", "trans"), "#C8963E"), cd.locked !== undefined ? Boolean(cd.locked) : Boolean(cd.lock), S(cd, "comment", "note")); })() : null))).filter(Boolean);
        D.charDiaries = padTo(conv, Array.of(Array.of("jp1", "c1", "视线失焦的瞬间", "初遇夜", `向来引以为傲的自制力在看见 ${uName} 那一秒出现了裂痕。`, false, ""), Array.of("jp2", "c2", "听见她夸别人的账", "深夜", "已经在心里想好今晚怎么让她只叫我一个人的名字。", true, ""), Array.of("jp3", "c3", "背着她记下的全套喜好", "22:30", "饮食忌口与怕冷习惯全锁进了私人备忘最顶层。", false, ""), Array.of("jp4", "c4", "唯一的软肋与底气", "凌晨", `${cName} 永远是 ${uName} 最偏心的退路。`, true, "")), Math.max(conv.length, 8)).map((row, idx) => { const cp = row.slice(); put(cp, 0, `j${idx + 1}`); if (!/^\d/.test(cp.at(2))) put(cp, 2, `${String(idx + 1).padStart(2, "0")} · ${cp.at(2)}`); return cp; });
        if (!expU && !D.defaultMode) D.defaultMode = "char";
      }
    } else if (id === 20 || id === 21) {
      if (D.charBpm !== undefined) D.charBpm = toNum(D.charBpm, 122); if (D.userBpm !== undefined) D.userBpm = toNum(D.userBpm, 80); if (D.charJealous !== undefined) D.charJealous = toNum(D.charJealous, 95);
      if (Array.isArray(D.spikes) && D.spikes.length) D.spikes = padTo(D.spikes.map(sp => Array.isArray(sp) ? { time: String(sp.at(1) || "刚刚"), bpm: String(sp.at(2) || "136 BPM"), sub: String(sp.at(3) || "心率飙升"), desc: String(sp.at(4) || "") } : Object.assign({ time: "刚刚", bpm: "132 BPM", sub: "心率飙升" }, sp, { desc: S(sp, "desc", "note", "txt", "text") })), Array.of({ time: "22:18", bpm: "138 BPM", sub: "耳温 37.6°C", desc: "偷偷把你的照片放大看了三遍，呼吸乱了半拍。" }), 5).map((sp, i) => ({ ...sp, id: `sp${i + 1}` }));
      if (Array.isArray(D.sleepClips) && D.sleepClips.length) D.sleepClips = padTo(D.sleepClips.map(sl => { const sTxt = T(S(sl, "text", "txt", "t", "desc"), S(sl, "tr", "trans"), "#38BDF8"); return { time: "凌晨 REM期", bpm: "92 BPM", title: "🎙️ 梦呓抓包", ...sl, text: sTxt, txt: sTxt }; }), Array.of({ time: "凌晨 02:14", bpm: "92 BPM", title: "🎙️ 低哑叫你小名", text: `${cName}：“……${uName}……过来让我抱一会儿……”` }), 3).map((sl, i) => ({ ...sl, id: `sl${i + 1}` }));
      if (Array.isArray(D.charCheckup) && D.charCheckup.length) D.charCheckup = D.charCheckup.map((x, i) => Array.isArray(x) ? { id: `cc${i + 1}`, cat: String(x.at(1) || "andro"), name: String(x.at(2) || "专项指标"), val: String(x.at(3) || "优等 ↑"), ref: String(x.at(4) || "正常范围"), tag: String(x.at(5) || "🔥 极佳"), desc: String(x.at(6) || "") } : { id: `cc${i + 1}`, cat: x.cat || "andro", name: S(x, "name", "title") || "核心体征", val: S(x, "val", "result") || "极优 ↑", ref: x.ref || "标准值", tag: x.tag || "👑 巅峰状态", desc: S(x, "desc", "note", "text"), ...x });
      if (Array.isArray(D.userCheckup) && D.userCheckup.length) D.userCheckup = D.userCheckup.map((x, i) => Array.isArray(x) ? { id: `uc${i + 1}`, cat: "u_body", name: String(x.at(2) || "体征评估"), val: String(x.at(3) || "良好"), ref: String(x.at(4) || "标准值"), tag: String(x.at(5) || "✨ 需呵护"), desc: String(x.at(6) || "") } : { id: `uc${i + 1}`, cat: "u_body", name: S(x, "name", "title") || "体质评估", val: S(x, "val", "result") || "需重点呵护", ref: x.ref || "健康基准", tag: x.tag || "❄️ 需保暖", desc: S(x, "desc", "note", "text"), ...x });
    } else if (id === 22 || id === 23) {
      if (D.ticketPrice !== undefined) D.ticketPrice = toNum(D.ticketPrice, 68000);
      if (Array.isArray(D.shopItems)) D.shopItems.forEach(it => { if (it && typeof it === "object") it.price = toNum(it.price, 1800); });
      if (Array.isArray(D.luggageItems)) { if (!D.luggageItems.length) delete D.luggageItems; else D.luggageItems = D.luggageItems.map((b, i) => typeof b === "string" ? { id: `b${i + 1}`, name: b, desc: "已妥善装箱" } : { name: b.title || "随行物", desc: b.txt || "", ...b, id: `b${i + 1}` }); }
      if (Array.isArray(D.polaroids) && D.polaroids.length) D.polaroids = D.polaroids.map((p, i) => ({ cat: "us", icon: S(p, "icon", "emoji") || "📸", title: S(p, "title", "name") || "定格合照", date: S(p, "date", "time") || "心动时刻", live: S(p, "live", "scene", "desc") || "3秒实况：他看向你的温柔眼神", back: S(p, "back", "note") || `“珍藏瞬间。 —— ${cName}”`, ...p, id: `p${i + 1}` }));
      if (Array.isArray(D.darkroom) && D.darkroom.length) D.darkroom = padTo(D.darkroom.map(dk => ({ title: "未显影相纸", ...dk, progress: toNum(dk.progress, 0), fullDesc: S(dk, "fullDesc", "desc", "text", "txt") })), Array.of({ title: "未显影相纸 · 刚出浴微湿碎发与锁骨", progress: 0, fullDesc: "水珠沿喉结滑进锁骨窝。" }), 5).map((dk, i) => ({ ...dk, id: `dk${i + 1}` }));
      if (Array.isArray(D.vaultVids) && D.vaultVids.length) D.vaultVids = padTo(D.vaultVids.map(vv => ({ type: "📹 加密视频", title: "私密影像", ...vv, desc: S(vv, "desc", "text", "txt") })), Array.of({ type: "📹 私密视频 00:42", title: "偷偷练习叫『宝宝/老婆』", desc: `${cName} 耳根通红试了五种语调。` }), 4).map((vv, i) => ({ ...vv, id: `v${i + 1}` }));
      if (Array.isArray(D.trashPics) && D.trashPics.length) D.trashPics = padTo(D.trashPics.map(tp => ({ title: "🗑️ 秒删废片", ...tp, desc: S(tp, "desc", "text", "txt"), restored: Boolean(tp.restored) })), Array.of({ title: "🗑️ 害羞秒删 · 领口微敞锁骨特写", desc: "换了三个角度拍完耳热删进了回收站。", restored: false }), 4).map((tp, i) => ({ ...tp, id: `tr${i + 1}` }));
    } else if (id === 24 || id === 25) {
      if (Array.isArray(D.bagItems) && D.bagItems.length) { const zs = "coat,bag,drawer,her".split(","); D.bagItems = D.bagItems.map((bi, i) => { const z = zs.includes(bi.zone) ? bi.zone : "coat"; return { icon: S(bi, "icon", "emoji") || "✨", name: S(bi, "name", "title") || "贴身私密物", sub: S(bi, "sub", "loc") || "贴身内袋", desc: S(bi, "desc", "text", "txt"), uv: S(bi, "uv", "secret") || "🔦 UV扫描：留有常年摩挲指痕。", ...bi, id: `bi${i + 1}`, zone: z }; }); }
      if (Array.isArray(D.hisCloset) && D.hisCloset.length) D.hisCloset = D.hisCloset.map((c, i) => ({ id: `hc_c${i + 1}`, cat: c.cat || "outer", icon: c.icon || "👔", name: S(c, "name", "title") || "男装单品", size: c.size || "合身尺码", scent: c.scent || "清冽雪松香", desc: S(c, "desc", "txt"), ...c }));
      if (Array.isArray(D.herCloset) && D.herCloset.length) D.herCloset = D.herCloset.map((c, i) => ({ id: `mc_c${i + 1}`, cat: c.cat || "dress", icon: c.icon || "👗", name: S(c, "name", "title") || "女装单品", size: c.size || "专属尺码", scent: c.scent || "温柔甜香", desc: S(c, "desc", "txt"), ...c }));
    } else if (id === 26 || id === 27) {
      if (id === 26) {
        const cls = "#38BDF8,#F43F5E,#A855F7,#10B981,#F59E0B,#EC4899".split(",");
        D.studioTracks = padTo((D.studioTracks || Array.of()).map((st, idx) => ({ name: st.title || `Track 0${idx + 1}`, db: "-1.5 dB", color: cls.at(idx % cls.length), ...st, secret: S(st, "secret", "desc", "note", "txt", "text") })), Array.of(Array.of("Track 01 · Lead Vocal (深夜干音轨)", "-1.2 dB", "#38BDF8", `🎧 独奏监听：尾音低喃“……写给 ${uName} 的”。`), Array.of("Track 02 · Heartbeat (加密心跳轨)", "+3.5 dB", "#F43F5E", "🎧 底层律动竟是 138 BPM 真实心跳采样！"), Array.of("Track 03 · Midnight Keys (凌晨琴音轨)", "-2.8 dB", "#A855F7", "🎧 旋律温柔得像替你掖被角的手。"), Array.of("Track 04 · Whispered (右声道耳语轨)", "-4.0 dB", "#10B981", "🎧 推大音量后叠满低哑宠溺呢喃。"), Array.of("Track 05 · Ambience (日常笑声私藏轨)", "-6.5 dB", "#F59E0B", "🎧 混着你的笑声采样当永久印记。"), Array.of("Track 06 · Outro (未公开告白终章)", "0.0 dB", "#EC4899", `🎧 原声：“我的终点站永远只有 ${uName}。”`)).map(r => ({ name: r.at(0), db: r.at(1), color: r.at(2), secret: r.at(3) })), 6).map((st, i) => ({ ...st, id: `t${i + 1}` }));
        D.manuscripts = padTo((D.manuscripts || Array.of()).map(ms => { let sf = S(ms, "surface", "pub", "front", "title", "text") || "手稿：『██████████』"; if (!sf.includes("█")) sf += " 『██████████』"; return { ...ms, surface: sf, hidden: S(ms, "hidden", "secret", "back", "truth", "desc") }; }), Array.of(Array.of("第一段原稿：今夜风冷，『████████████』。", "满脑子都是她笑的样子，想她想得发疯"), Array.of("扉页批注：未来全部规划，『████████████』。", `只要 ${uName} 开心顺遂，底牌全给她`), Array.of("页脚涂改：被发现我『████████████』会笑我粘人吗？", "连她的随手涂鸦都塑封锁在顶格")).map(r => ({ surface: r.at(0), hidden: r.at(1) })), 6).map((ms, i) => ({ ...ms, id: `d${i + 1}` }));
        D.pcFiles = padTo((D.pcFiles || Array.of()).map(pf => ({ icon: "📁", type: "加密档案", ...pf, name: S(pf, "name", "title") || "绝密文件", detail: S(pf, "detail", "desc", "txt", "text", "secret") })), Array.of(Array.of("📁", "加密表格", `关于 ${uName} 的365天投喂计划.xlsx`, "列满喜好与忌口细节！"), Array.of("🌐", "搜索记录", "『心上人生气怎么哄最快』", "半夜三点认真做笔记！"), Array.of("🔐", "隐藏相册", "绝美瞬间备份_原片.zip", "全是抓拍你的独家原片！"), Array.of("📝", "手写信草稿", `写给 ${uName} 的信_第9版.docx`, "字斟句酌写满剖白。")).map(r => ({ icon: r.at(0), type: r.at(1), name: r.at(2), detail: r.at(3) })), 8).map((pf, i) => ({ ...pf, id: `f${i + 1}` }));
      }
      if (Array.isArray(D.carItems) && D.carItems.length) D.carItems = D.carItems.map((c, i) => ({ zone: "glove", icon: "✨", name: S(c, "name", "title") || "车载私物", loc: "副驾储物格", sub: "专属备品", detail: S(c, "detail", "desc", "txt"), ...c, id: `ci${i + 1}` }));
      if (id === 27 && Array.isArray(D.gpsLogs) && D.gpsLogs.length) D.gpsLogs = padTo(D.gpsLogs.map((gl, idx) => ({ type: `📍 停留轨迹 #0${idx + 1}`, time: "深夜驻留", loc: gl.place || "私密点", ...gl, detail: S(gl, "detail", "note", "desc", "secret", "txt") })), Array.of({ type: "📍 深夜守护", time: "01:40 · 55分钟", loc: `${uLoc}楼下`, detail: "看你窗户灯熄灭才离开。" }), 5).map((gl, i) => ({ ...gl, id: `r${i + 1}` }));
    } else if (id === 28 || id === 29) {
      if (Array.isArray(D.whiskies) && D.whiskies.length) D.whiskies = D.whiskies.map((w, i) => ({ name: S(w, "name", "title") || "典藏威士忌", abv: "48.5%", notes: "雪莉果香｜尾韵檀木", desc: S(w, "desc", "txt"), ...w, id: `w${i + 1}`, left: toNum(w.left, 65) }));
      if (Array.isArray(D.cigars) && D.cigars.length) D.cigars = D.cigars.map((c, i) => ({ name: S(c, "name", "title") || "低焦典藏款", tar: "1mg", box: "纯银随身匣", desc: S(c, "desc", "txt"), ...c, id: `cg${i + 1}` }));
      if (Array.isArray(D.cameras) && D.cameras.length) D.cameras = padTo(D.cameras.map(cm => { const d = S(cm, "desc", "txt", "text") || "高清画面传输中"; return { name: cm.title || "高清机位", icon: "📹", status: "LIVE", z1: "1x 广角：" + d, z4: "4x 特写：" + d, z8: "8x 微距：" + d, ...cm }; }), Array.of({ name: "① 书房工作台", icon: "🎛️", status: "LIVE", z1: `1x 广角：${cName}坐在桌前，手边放着你的杯子。`, z4: "4x 特写：正摩挲你们的合照相框！", z8: "8x 微距：垂眸眼睫清晰可见。" }), 6).map((cm, i) => ({ ...cm, id: `cam${i + 1}` }));
    } else if (id === 30 || id === 31) {
      if (Array.isArray(D.vouchers) && D.vouchers.length) D.vouchers = D.vouchers.map((v, i) => ({ cat: "venue", title: S(v, "title", "name") || "专属特权副券", sub: S(v, "sub", "desc") || "最高优先级通道", torn: Boolean(v.torn), fb: S(v, "fb", "result") || "✅ 核销成功！", ...v, id: `v${i + 1}` }));
      if (Array.isArray(D.stubs) && D.stubs.length) D.stubs = padTo(D.stubs.map(sb => ({ type: "comp", icon: "🎟️", title: "典藏票根", date: sb.time || "纪念场", seat: "VIP 01", ...sb, back: S(sb, "back", "secret", "note", "desc") || `✒️ 留给 ${uName} 的专属席。` })), Array.of({ type: "comp", icon: "👑", title: "家属预留首排赠票", date: "特邀场", seat: "首排正中", back: `“提前半月给你留好的位置。 —— ${cName}”` }), 6).map((sb, i) => ({ ...sb, id: `s${i + 1}` }));
      if (Array.isArray(D.dilemmas) && D.dilemmas.length) D.dilemmas = padTo(D.dilemmas.map(dl => ({ q: dl.title || "二选一送命题", optA: dl.a || "选项A", optB: dl.b || "选项B", resA: dl.replyA || "他低笑揽紧你。", resB: dl.replyB || "他挑眉扣紧十指。", ...dl })), Array.of({ q: "重要工作 vs 我委屈说不舒服，选哪边？", optA: "先忙工作", optB: "立刻赶来找我", resA: "他摇头：“让你受委屈我不原谅自己。”", resB: "他扣紧你：“天大的事也比不上你。”" }), 6).map((dl, i) => ({ ...dl, id: `d${i + 1}` }));
    } else if (id === 32 || id === 33) {
      if (Array.isArray(D.scratchCards) && (D.scratchCards.length < 12 || !D.scratchCards.at(0).wish)) delete D.scratchCards;
      if (Array.isArray(D.capsules) && D.capsules.length) D.capsules = padTo(D.capsules.map(cp => { const cb = T(S(cp, "body", "text", "txt", "content"), S(cp, "tr", "trans"), "#D97706"), rd = S(cp, "tag", "date", "time") || "心动时刻", ct = rd.includes("封存") ? rd : ("封存于 · " + rd), io = cp.open !== undefined ? Boolean(cp.open) : Boolean(cp.unlocked); return { ...cp, tag: ct, date: ct, title: String(cp.title || "⏳ 时间胶囊"), open: io, unlocked: io, body: cb, text: cb, txt: cb }; }), Array.of({ tag: "封存于 · 初见夜", title: "⏳ 初遇手札", open: true, body: `第一眼见你手心就攥出汗了。 —— ${cName}` }), 5).map((cp, i) => ({ ...cp, id: `cp${i + 1}` }));
      D.initDistKm = toFloat(D.initDistKm, 2.6);
      if (Array.isArray(D.footprints) && D.footprints.length) D.footprints = padTo(D.footprints.map(fp => typeof fp === "string" ? { time: "今日稍早", place: "秘密绕路坐标", stay: "驻留 20 分钟", speed: "绕行", secret: fp, loc: "秘密坐标", note: fp } : (() => { const rt = String(fp.time || "今日稍早"), pl = S(fp, "place", "loc") || "私密坐标", sc = S(fp, "secret", "note", "act", "desc", "txt"); return { ...fp, time: rt, place: pl, loc: pl, stay: fp.stay || "驻留 25 分钟", speed: fp.speed || "专程绕行", secret: sc, note: sc }; })()), Array.of({ time: "18:40", place: "手作甜品铺", stay: "停留 22 分钟", speed: "专程绕路", secret: "绕了大半座城去买热甜品。" }), 6);
    } else if (id === 34) {
      if (Array.isArray(D.cecePosts) && D.cecePosts.length) D.cecePosts = D.cecePosts.map(p => ({ user: p.u || "星盘小玫瑰", tag: p.tag || "合盘宿命", q: S(p, "q", "title") || "求断合盘正缘！", a: S(p, "a", "body", "desc") || "🔮 金火合相宿命感极强，正缘锁死！", ...p }));
      Array.of("charBirthObj", "userBirthObj").forEach((bk, bi) => { const bo = get(D, bk); if (bo && typeof bo === "object") put(D, bk, { y: toNum(bo.y || bo.year, bi === 0 ? 1996 : 2001), m: Math.min(12, Math.max(1, toNum(bo.m || bo.month, 6))), d: Math.min(31, Math.max(1, toNum(bo.d || bo.day, 18))), h: Math.min(23, Math.max(0, toNum(bo.h ?? bo.hour, 12))), min: Math.min(59, Math.max(0, toNum(bo.min ?? bo.minute, 30))), gender: String(bo.gender || (bi === 0 ? "乾造(男)" : "坤造(女)")), city: String(bo.city || "同城") }); });
    } else if (id === 35) {
      if (Array.isArray(D.giftBoxes) && D.giftBoxes.length) D.giftBoxes = padTo(D.giftBoxes.map(bx => ({ icon: "🎁", title: "心意礼盒", ribbon: "真丝缎带 + 火漆印扣", scent: "雪松冷香", card: `“唯独衬你。 —— ${cName}”`, item: bx.gift || "专属礼物", react: `${cName} 秒回：“果然衬你。”`, ...bx })), Array.of({ icon: "💎", title: "丝绒首饰匣", ribbon: "缎带+火漆扣", scent: "雪松香", card: `“看到就觉得衬你。 —— ${cName}”`, item: "双人缩写项链", react: `${cName}：“天生该归我宠着。”` }), 6).map((bx, i) => ({ ...bx, id: `bx${i + 1}` }));
      if (Array.isArray(D.relics) && D.relics.length) D.relics = padTo(D.relics.map(rl => ({ icon: "💍", name: "定情信物", date: "珍藏", ...rl, story: S(rl, "story", "desc", "text") })), Array.of({ icon: "🎟️", name: "初遇纪念票根", date: "心动起点", story: "平整夹在最珍视的书页里。" }), 10).map((rl, i) => ({ ...rl, no: "NO." + String(i + 1).padStart(2, "0") }));
    } else if (id === 36) {
      const vd10 = Array.of(Array.of("凌晨 01:15 · 删改3次未发", "0:38", "134 BPM", "刚忙完回房，满脑子都是你笑起来的样子，怕吵醒你没敢发……晚安，我的小朋友。"), Array.of("凌晨 01:48 · 深夜独白未发", "0:45", "128 BPM", "累到一半把你发的三秒语音循环听了二十遍，突然就有力气了。"), Array.of("凌晨 02:20 · 吃醋碎念未发", "0:31", "139 BPM", "看你对别人笑得那么甜心里酸得厉害……以后只准对我笑。"), Array.of("凌晨 02:55 · 趁你熟睡偷录", "0:52", "118 BPM", `遇到 ${uName} 之后归宿全想好了，全是你。`), Array.of("昨日 23:40 · 练习称呼未发", "0:26", "142 BPM", "宝宝……老婆……乖乖……怎么每换一种叫法心跳都这么快。"), Array.of("雨夜 00:35 · 楼下静候未发", "0:41", "124 BPM", "在你楼下看了半小时窗户，知道你安稳睡着吹冷风也甜。"), Array.of("清晨 06:10 · 早起凝视未发", "0:29", "116 BPM", "看你卷被子露出一撮呆毛，差点把今天行程全推了陪你赖床。"), Array.of("午后 15:20 · 想念走神未发", "0:33", "130 BPM", "路过橱窗看见件衬你的衣服悄悄买回来了，晚上穿给我看。"), Array.of("深夜 03:08 · 微醺真心话", "0:49", "136 BPM", `所有的软肋早就双手奉到 ${uName} 手里了。`), Array.of("凌晨 04:02 · 哄睡轻哼未发", "0:58", "112 BPM", "录在草稿箱替我说声我爱你……明天睁眼第一秒见。")).map(r => ({ time: r.at(0), dur: r.at(1), bpm: r.at(2), txt: r.at(3), text: r.at(3), react: `${cName} 耳根微红一把按住你手机：“半夜乱翻什么草稿箱。”` }));
      if (Array.isArray(D.voiceDrafts) && D.voiceDrafts.length) D.voiceDrafts = padTo(D.voiceDrafts.map((vd, idx) => { const vt = S(vd, "txt", "text", "body", "t", "_txt"); return { ...vd, time: vd.time || "凌晨未发草稿", dur: vd.dur || "0:42", bpm: vd.bpm || `${122 + idx * 5} BPM`, txt: T(vt, S(vd, "tr", "trans"), "#A855F7"), text: vt, react: S(vd, "react", "shame", "reply", "res", "_react") || `${cName} 耳根微红按住了你的屏幕。` }; }), vd10, 10).map((vd, i) => ({ ...vd, id: `vd${i + 1}` }));
      if (Array.isArray(D.recorderFiles) && D.recorderFiles.length) D.recorderFiles = padTo(D.recorderFiles.map(rf => { const dt = T(S(rf, "txt", "text", "desc", "body"), S(rf, "tr", "trans"), "#A855F7"); return { title: "Rec_私密录音.wav", dur: "00:35", ...rf, txt: dt, desc: dt, text: dt }; }), Array.of({ title: "Rec_01_备忘叮嘱.wav", dur: "00:32", txt: "所有饮品一律温热去冰。" }), 4).map((rf, i) => ({ ...rf, id: `rf${i + 1}` }));
      if (Array.isArray(D.noiseClips) && D.noiseClips.length) D.noiseClips = padTo(D.noiseClips.map(nc => { const st = T(S(nc, "secret", "hidden", "clear", "txt", "text"), S(nc, "tr", "trans"), "#A855F7"); return { title: "底噪采样.wav", surf: nc.surface || "表面：环境白噪音", ...nc, secret: st, hidden: st, txt: st }; }), Array.of({ title: "Clip_01_深夜环境音.wav", surf: "表面：翻书声", secret: `🔊 +24dB破译：“好想把 ${uName} 藏起来。”` }), 4).map((nc, i) => ({ ...nc, id: `nc${i + 1}` }));
    } else if (id === 37) {
      const rawGm = D.ghostMemos || D.memos || D.memo || D.notes; if (Array.isArray(rawGm) && rawGm.length) D.ghostMemos = toStrs(rawGm);
      if (Array.isArray(D.lockedApps) && D.lockedApps.length) D.lockedApps = D.lockedApps.map((la, i) => ({ name: la.title || "应用", desc: la.txt || "已接管", locked: la.locked !== undefined ? Boolean(la.locked) : true, ...la, id: i + 1 }));
      if (Array.isArray(D.albumDoodles) && D.albumDoodles.length) D.albumDoodles = D.albumDoodles.map(ad => ({ icon: ad.emoji || "🎨", title: ad.name || "照片", sub: ad.desc || "涂鸦", toast: `👻 ${cName}：“只准看我！”`, hot: Boolean(ad.hot), ...ad }));
    }
    return D;
  }

  function attachApp01Hooks(P, D) {
    const timer = setInterval(() => {
      if (!window.M1) return; clearInterval(timer);
      window.M1.toggleLike = (pid) => {
        const p = (D.posts || Array.of()).find(x => x.id == pid); if (!p) return; p.likes = p.likes || Array.of();
        const u = D.userName || "我", idx = p.likes.indexOf(u);
        if (idx === -1) { p.likes.unshift(u); P.vibrate(18); P.burst("❤️", "rise", 8); P.toast("❤️ 已点赞！"); P.log(`在朋友圈给「${p.who === "char" ? D.charName : (p.name || u)}」点了赞`); } else { p.likes.splice(idx, 1); P.toast("已取消点赞"); }
        const curOn = document.querySelector(".m1-fbar .on"), tTxt = curOn ? curOn.textContent : "";
        window.M1.setTab(tTxt.includes("只看") ? "char" : (tTxt.includes("仅我") ? "only" : (tTxt.includes("相册") ? "me" : "all")));
      };
    }, 70);
  }

  function attachApp03Hooks(P, D) {
    const timer = setInterval(() => {
      if (!window.WB) return; clearInterval(timer);
      if (typeof window.WB.jump === "function" && !window.WB.__jumpHooked) {
        const origJump = window.WB.jump; window.WB.__jumpHooked = true;
        window.WB.jump = function(tp) { if (tp && typeof D.__ensureTopicFeeds === "function") D.__ensureTopicFeeds(tp); return origJump.apply(this, arguments); };
      }
    }, 60);
  }

  function loadFast(file, cb) {
    let done = false; const finish = () => { if (!done) { done = true; if (cb) cb(); } };
    const s1 = document.createElement("script"); s1.src = CDN_A + file + ".js"; s1.onload = finish;
    const t = setTimeout(() => { if (!done) { const s2 = document.createElement("script"); s2.src = CDN_B + file + ".js"; s2.onload = finish; document.head.appendChild(s2); } }, 1800);
    s1.onerror = () => { clearTimeout(t); if (!done) { const s2 = document.createElement("script"); s2.src = CDN_B + file + ".js"; s2.onload = finish; document.head.appendChild(s2); } };
    document.head.appendChild(s1);
  }

  async function fetchTextFast(file) {
    try { const r = await fetch(CDN_A + file + ".js"); if (r.ok) return await r.text(); } catch (e) {}
    return await fetch(CDN_B + file + ".js").then(r => r.text());
  }

  async function loadPatchedV3a(P, D, id) {
    if (!window.PRISM_V3 || !window.PRISM_V3.__v23Patched) {
      try {
        let code = await fetchTextFast("v3a");
        code = code
          .replace("[...(D.customFoods || []), ...BASE_FOOD]", () => "window.__prismMerge13(D.customFoods, BASE_FOOD, false, D.__wealthTier, D.__mustIds13)")
          .replace("[...(D.customSecrets || []), ...BASE_SECRET]", () => "window.__prismMerge13(D.customSecrets, BASE_SECRET, true, D.__wealthTier, D.__mustIds13)")
          .replace("[...(D.customGoods || []), ...BASE_GOODS]", () => "window.__prismMerge14(D.customGoods, BASE_GOODS, D.__wealthTier, D.__mustIds14)")
          .replace(/7款/g, () => "智能配比")
          .replace("window.APP13 = {", () => "window.APP13 = { setPTier(t){st.pTier=st.pTier===t?'':t;P.vibrate(10);draw();},")
          .replace("const shown=pool.filter(it=>st.kw?(it.name.includes(st.kw)||it.desc.includes(st.kw)):it.cat===st.cat);", () => "const shown=pool.filter(it=>(st.kw?(it.name.includes(st.kw)||it.desc.includes(st.kw)):it.cat===st.cat)&&(!st.pTier||(st.pTier==='low'?it.price<=39:(st.pTier==='mid'?(it.price>39&&it.price<=168):it.price>168))));")
          .replace('<div class="p13-body">', () => '${window.__p13Bar(st.pTier)}<div class="p13-body">')
          .replace("window.APP14 = {", () => "window.APP14 = { setPTier(t){st.pTier=st.pTier===t?'':t;P.vibrate(10);draw();},")
          .replace('.filter(g=>(st.cat==="all"||g.cat===st.cat)&&(!st.kw||g.name.includes(st.kw)||g.desc.includes(st.kw)));', () => '.filter(g=>(st.cat==="all"||g.cat===st.cat)&&(!st.kw||g.name.includes(st.kw)||g.desc.includes(st.kw))&&(!st.pTier||(st.pTier==="low"?g.price<=99:(st.pTier==="mid"?(g.price>99&&g.price<=3999):g.price>3999))));')
          .replace('<div class="p14-grid">', () => '${window.__p14Bar(st.pTier)}<div class="p14-grid">')
          .replace("PRISM LUXURY · 8大频道", () => "PRISM MALL · 千人千面动态配比")
          .replace("顶奢成衣 · 贵妇美妆 · 传世珠宝 · 超跑包岛孤品", () => "平价烟火好物 ⇄ 专柜顶奢孤品 · 按家境随机推荐")
          .replace("from:`米兰/巴黎保税仓 ➔ ${uCity}`", () => "from:(amt<500?`同城优选驿站仓 ➔ ${uCity}`:`米兰/巴黎保税仓 ➔ ${uCity}`)")
          .replace('"独立结账的小富婆，要不要发给我给你报销当零花钱？"', () => '(amt<300?"自己挑的高性价比好物已拿下，精打细算超会买~":"独立买单超潇洒，要不要甩给他报销当零花钱？")')
          .replace(/高定奢品/g, () => "心仪好物");
        const sc = document.createElement("script"); sc.textContent = code; document.head.appendChild(sc);
        if (window.PRISM_V3) window.PRISM_V3.__v23Patched = true;
      } catch (e) { return loadFast("pod-3"); }
    }
    const fn = window.PRISM_V3 && get(window.PRISM_V3, String(id));
    if (typeof fn === "function") fn(P, D);
  }

  async function loadRestoredPod(P, D, id, ns, file, pairStr) {
    const pairIds = pairStr.split(","); if (!get(window, ns)) put(window, ns, {});
    if (typeof get(get(window, ns), String(id)) !== "function") {
      try {
        let code = await fetchTextFast(file);
        if (file === "v5c" || file === "v3b") code = code.replace(/1993/g, "传世典藏");
        if (file === "v3b" && (D.charTaboo || D.userTaboo)) {
          const seg = code.slice(Math.max(0, code.indexOf("charTaboo")), Math.max(0, code.indexOf("charTaboo")) + 280);
          if (/charTaboo\s*\|\|\s*\[/.test(seg) && !Array.isArray(D.charTaboo)) { D.charTaboo = String(D.charTaboo).split(/[·,，；;]+/).map(s => s.trim()).filter(Boolean); D.userTaboo = String(D.userTaboo || "").split(/[·,，；;]+/).map(s => s.trim()).filter(Boolean); }
          else if (!/charTaboo\s*\|\|\s*\[/.test(seg) && Array.isArray(D.charTaboo)) { D.charTaboo = toStrs(D.charTaboo).join(" · "); D.userTaboo = toStrs(D.userTaboo || Array.of()).join(" · "); }
        }
        let idx = 0; code = code.replace(new RegExp("window\\." + ns + "\\s*=\\s*function", "g"), () => `window.${ns}["${pairIds.at(idx++) || pairIds.at(0)}"] = function`);
        const sc = document.createElement("script"); sc.textContent = code; document.head.appendChild(sc);
      } catch (e) {}
    }
    const fn = get(get(window, ns), String(id));
    if (typeof fn === "function") fn(P, D);
  }

  window.PRISM_DEV = function(P, D) {
    if (!P || !D || D.__prismRendered) return;
    D.__prismRendered = true;
    normalizeData(D);
    if (P && P.state) { if (D.charAva && !P.state.charAva) P.state.charAva = D.charAva; if (D.userAva && !P.state.userAva) P.state.userAva = D.userAva; }
    updateTopEnvBar(D); setTimeout(() => updateTopEnvBar(D), 60);
    const id = D.appId;
    if ((D.universalMode === true && id >= 38) || id >= 39 || id < 1) return renderInfinitePro(P, D);
    if (id === 5 || id === 6 || id === 8 || id === 9) return loadFast("v12-pro", () => { const fn = window.PRISM_PRO && get(window.PRISM_PRO, id); if (typeof fn === "function") fn(P, D); });
    if (id <= 7) return loadFast("v1-router", () => { if (id === 1) attachApp01Hooks(P, D); if (id === 3) attachApp03Hooks(P, D); });
    if (id === 10 || id === 11) return loadFast("v2b", () => { if (id === 10) attachApp10Obs(P, D); });
    if (id === 12) { fetchTextFast("v2c").then(code => { const ks = Array.from(new Set((code.match(/\btl\.([a-zA-Z0-9_]+)/g) || Array.of()).map(x => x.slice(3)))); (D.timeline || Array.of()).forEach(it => ks.forEach(k => { if (get(it, k) === undefined) put(it, k, it.secret || it.title || ""); })); loadFast("v2c"); }).catch(() => loadFast("v2c")); return; }
    if (id === 13 || id === 14) return loadPatchedV3a(P, D, id);
    if (id === 15 || id === 16) return loadRestoredPod(P, D, id, "PRISM_V3", "v3b", "15,16");
    if (id <= 17) return loadFast("pod-3");
    if (id <= 23) { const c4 = get({ "18":{f:"v4a",p:"18,19"}, "19":{f:"v4a",p:"18,19"}, "20":{f:"v4b",p:"20,21"}, "21":{f:"v4b",p:"20,21"}, "22":{f:"v4c",p:"22,23"}, "23":{f:"v4c",p:"22,23"} }, String(id)); return loadRestoredPod(P, D, id, "PRISM_V4", c4.f, c4.p); }
    if (id <= 29) { const c5 = get({ "24":{f:"v5a",p:"24,25"}, "25":{f:"v5a",p:"24,25"}, "26":{f:"v5b",p:"26,27"}, "27":{f:"v5b",p:"26,27"}, "28":{f:"v5c",p:"28,29"}, "29":{f:"v5c",p:"28,29"} }, String(id)); return loadRestoredPod(P, D, id, "PRISM_V5", c5.f, c5.p); }
    if (id <= 36) { const v6f = get({ "30":"v6a", "31":"v6a", "32":"v6b", "33":"v6b", "34":"v6c-clean", "35":"v6d", "36":"v6d" }, String(id)); return loadFast(v6f, () => { const fn = window.PRISM_V6 && get(window.PRISM_V6, id); if (typeof fn === "function") fn(P, D); }); }
    if (id <= 38) return loadFast(id === 38 ? "v7b-origin" : "v7a-dynamic", () => { const fn = window.PRISM_V7 && get(window.PRISM_V7, id); if (typeof fn === "function") fn(P, D); });
    return renderInfinitePro(P, D);
  };

  function tryBoot() {
    if (window.PrismOS && document.getElementById("prism-stage")) {
      window.PRISM_DEV(window.PrismOS, window.PrismOS.data || window.PRISM_DATA || {});
    } else {
      setTimeout(tryBoot, 60);
    }
  }
  tryBoot();
})();
