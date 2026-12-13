(function() {
  const CDN_A = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const CDN_B = "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/";

  function toNum(v, fb) {
    if (typeof v === "number" && !isNaN(v)) return Math.round(v);
    const s = String(v === undefined || v === null ? "" : v).trim();
    if (!s) return fb;
    const n = parseFloat(s.replace(/[^0-9.-]/g, ""));
    if (isNaN(n)) return fb;
    return (/[万wW]/.test(s) && n < 10000) ? Math.round(n * 10000) : Math.round(n);
  }
  function toFloat(v, fb) {
    if (typeof v === "number" && !isNaN(v)) return v;
    const n = parseFloat(String(v === undefined || v === null ? "" : v).replace(/[^0-9.-]/g, ""));
    return isNaN(n) ? fb : n;
  }
  function safeQuote(s) { return String(s || "").replace(/['"`]/g, "’"); }
  function escAttr(s) { return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
  function normTopicTag(s) {
    const clean = safeQuote(s || "").replace(/#/g, "").trim();
    return clean ? ("#" + clean + "#") : "";
  }
  function pickStr(obj, keys) {
    if (!obj || typeof obj !== "object") return "";
    for (let i = 0; i < keys.length; i++) {
      const val = Reflect.get(obj, keys.at(i));
      if (val !== undefined && val !== null && val !== "") return String(val);
    }
    return "";
  }

  function padToMin(arr, pool, minLen) {
    const out = Array.isArray(arr) ? arr.slice() : Array.of();
    let i = 0;
    while (out.length < minLen && pool.length > 0) {
      const it = pool.at(i % pool.length);
      out.push(Array.isArray(it) ? it.slice() : (it && typeof it === "object" ? Object.assign({}, it) : it));
      i += 1;
    }
    return out;
  }

  /* Fisher-Yates 真随机洗牌与定量抽样器（确保每次点开随机鲜活、绝不死板固定） */
  function shuffleCopy(arr) {
    const a = Array.isArray(arr) ? arr.map(function(x) { return Array.isArray(x) ? x.slice() : x; }) : Array.of();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a.at(i);
      Reflect.set(a, i, a.at(j));
      Reflect.set(a, j, tmp);
    }
    return a;
  }
  function sampleN(arr, n) {
    return shuffleCopy(arr).slice(0, Math.max(0, n));
  }

  /* 智能探测当前 User 经济档位："low"(贫民/拮据) | "mid"(小康均衡) | "high"(富家千金) */
  function detectWealthTier(D) {
    const raw = String(D.priceTier || D.userWealth || D.wealth || D.tier || D.econ || D.userClass || "").toLowerCase();
    if (/low|budget|poor|civil|student|grass|贫|穷|平民|拮据|打工|寒门|清贫|工薪|学生|省钱|兼职|普通家境/.test(raw)) return "low";
    if (/high|rich|lux|vip|heiress|elite|wealthy|富|豪门|千金|大小姐|财阀|顶奢|名媛|阔绰|优渥|世家/.test(raw)) return "high";
    if (/mid|normal|middle|white|小康|中产|白领/.test(raw)) return "mid";

    const uLoc = String(D.userCity || "");
    if (/出租|合租|城中村|宿舍|单间|老破小|老小区|地下室|工位|便利店|夜市|路边摊/.test(uLoc)) return "low";
    if (/庄园|别墅|半山|顶层|大平层|私宅|公馆|檀宫|汉南洞|清潭洞|浅水湾|汤臣|古堡|总统套|游艇/.test(uLoc)) return "high";

    const prices = Array.of();
    Array.of(D.customFoods, D.foods, D.customGoods, D.goods, D.items, D.orders, D.bills).forEach(function(list) {
      if (Array.isArray(list)) {
        list.forEach(function(x) {
          if (Array.isArray(x) && x.length >= 5) prices.push(toNum(x.at(4), 0));
          else if (x && typeof x === "object") prices.push(toNum(x.price !== undefined ? x.price : (x.total !== undefined ? x.total : x.amt), 0));
        });
      }
    });
    const validP = prices.filter(function(p) { return p > 0; });
    if (validP.length > 0) {
      const avg = validP.reduce(function(a, b) { return a + b; }, 0) / validP.length;
      if (avg <= 48) return "low";
      if (avg >= 260) return "high";
    }
    return "mid";
  }

  function toPlainStrList(arr) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it) {
      if (typeof it === "string") return it;
      if (it && typeof it === "object") {
        const m = pickStr(it, Array.of("t", "txt", "text", "line", "title", "name", "city", "content", "body"));
        const tr = pickStr(it, Array.of("tr", "trans", "cn", "zh")).trim();
        return (tr && !m.includes(tr)) ? (m + "\n[译] " + tr) : m;
      }
      return "";
    }).filter(Boolean);
  }

  function normPollObj(p) {
    if (!p || typeof p !== "object") return undefined;
    const raw = Array.isArray(p.opts || p.options || p.items) ? (p.opts || p.options || p.items) : Array.of();
    if (!raw.length) return undefined;
    return {
      q: pickStr(p, Array.of("q", "question", "title")) || "实时互动投票",
      opts: raw.map(function(o, i) {
        return typeof o === "string"
          ? { t: o, n: 420 + i * 190 }
          : { t: pickStr(o, Array.of("t", "txt", "text", "label", "name")) || ("选项 " + (i + 1)), n: toNum(o.n !== undefined ? o.n : (o.num || o.count || o.votes), 420 + i * 190) };
      })
    };
  }

  function extractClock(str, fb) {
    const s = String(str || "");
    const m1 = s.match(/\b((?:0|1)?\d|2(?:0|1|2|3)):(?:0|1|2|3|4|5)\d\b/); if (m1) return m1.at(0);
    const m2 = s.match(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/); if (m2) return m2.at(0);
    return fb;
  }
  function stripClock(str) {
    return String(str || "").replace(/\b((?:0|1)?\d|2(?:0|1|2|3)):(?:0|1|2|3|4|5)\d\b/g, "").replace(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/g, "").trim();
  }

  function updateTopEnvBar(D) {
    const bar = document.querySelector(".p-env-bar"); if (!bar) return;
    const cClock = D.charTime || extractClock(D.charCity, "22:30");
    const uClock = D.userTime || extractClock(D.userCity, cClock);
    const cLoc = stripClock(D.charCity) || ((D.charName || "他") + "所在空间");
    const uLoc = stripClock(D.userCity) || ((D.userName || "我") + "所在空间");
    bar.innerHTML = "<span>📍 " + cLoc + (D.charWeather ? (" · " + D.charWeather) : "") + " · " + cClock + "</span><span style=\"color:#B993FF;font-weight:900\">⇄</span><span>📍 " + uLoc + (D.userWeather ? (" · " + D.userWeather) : "") + " · " + uClock + "</span>";
  }

  function attachTransHtml(rawTxt, transTxt, color) {
    const main = String(rawTxt || "");
    let tr = String(transTxt || "").trim();
    if (!tr) {
      const sm = main.match(/^([\s\S]+?)\n+\s*(?:🌐\s*)?(?:\[译\]|【译】|译文[:：]|译[:：])\s*([\s\S]+)$/);
      if (sm) return sm.at(1).trim() + `<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${color || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${sm.at(2).trim()}</div>`;
      return main;
    }
    if (main.includes(tr)) return main;
    tr = tr.replace(/^(?:🌐\s*)?(?:\[译\]|【译】|【Grok AI 译文】|译文[:：]|译[:：])\s*/, "");
    return main + `<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${color || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${tr}</div>`;
  }

  function pickArray(D, keys, deep) {
    for (let i = 0; i < keys.length; i++) {
      const val = Reflect.get(D, keys.at(i));
      if (Array.isArray(val) && val.length > 0) return val;
    }
    if (deep) {
      const skip = /^(QuickCapsules|chips|tabs|hotWords|likes|charTaboo|userTaboo|footprints|trends|markets|env)$/;
      const allK = Object.keys(D);
      for (let j = 0; j < allK.length; j++) {
        const k = allK.at(j); if (skip.test(k)) continue;
        const v = Reflect.get(D, k);
        if (Array.isArray(v) && v.length > 0 && (typeof v.at(0) === "object" || typeof v.at(0) === "string")) return v;
        if (v && typeof v === "object" && !Array.isArray(v)) {
          const sk = Object.keys(v);
          for (let s = 0; s < sk.length; s++) {
            const sv = Reflect.get(v, sk.at(s));
            if (Array.isArray(sv) && sv.length > 0 && typeof sv.at(0) === "object") return sv;
          }
        }
      }
    }
    return Array.of();
  }

  /* ==================== 13号 & 14号 高容量平价烟火池（供动态比例随机抽样） ==================== */
  const BUDGET_FOOD_POOL = Array.of(
    Array.of("bf1", "soup", "街角现滚紫菜虾皮蛋花汤", "滴两滴香油撒满葱花，热乎解腻家常味", 9, "🪙 平价暖汤", "🥣", "月售3.2k"),
    Array.of("bf2", "soup", "老瓦罐玉米山药炖排骨汤", "文火慢煨4小时，排骨软烂汤汁清甜", 16, "🪙 打工必点", "🍲", "月售4.5k"),
    Array.of("bf3", "soup", "古法手作红糖桂圆姜枣茶", "驱寒暖肚不甜腻，生理期平价救星", 12, "🪙 暖身热饮", "🫖", "月售2.8k"),
    Array.of("bf4", "soup", "皮蛋瘦肉绵密现熬砂锅粥", "米粒开花肉丝滑嫩，撒胡椒粉暖到胃底", 14, "🪙 夜宵养胃", "🥣", "月售5.0k"),
    Array.of("bf5", "soup", "番茄浓汤肥牛金针菇小锅", "酸甜浓郁配一碗白米饭能喝光汤底", 22, "🪙 一人小锅", "🍅", "月售3.6k"),
    Array.of("bf6", "main", "隆江招牌肥瘦猪脚饭(加卤蛋)", "软糯脱骨淋满浓郁卤汁，配酸菜解腻管饱", 16, "🪙 干饭之光", "🍛", "月售9.9k+"),
    Array.of("bf7", "main", "街口猛火酸辣土豆丝盖浇饭", "锅气十足脆爽下饭，东北五常大米免费续", 13, "🪙 国民盖饭", "🍚", "月售6.4k"),
    Array.of("bf8", "main", "重庆老麻红油抄手/豌杂小面", "皮薄馅大豌豆软烂，可备注微辣或清汤", 15, "🪙 巷口老店", "🍜", "月售5.1k"),
    Array.of("bf9", "main", "蜜汁照烧鸡腿滑蛋双拼便当", "去骨嫩鸡腿配西兰花胡萝卜，干净营养", 21, "🪙 实惠工作餐", "🍱", "月售4.1k"),
    Array.of("bf10", "main", "手工鲜肉玉米水饺(15只带汤)", "现包现煮皮薄馅足，配香醋辣油超踏实", 14, "🪙 家常手工", "🥟", "月售4.7k"),
    Array.of("bf11", "snack", "夜市刷酱加蛋烤冷面(加淀肠)", "酸甜微辣裹满洋葱香菜，趁热切块超香", 12, "🪙 校门霸主", "🥞", "月售8.2k"),
    Array.of("bf12", "snack", "现炸甘梅地瓜条+脆皮炸鲜奶", "外酥里嫩撒满酸甜甘梅粉，追剧小零嘴", 10, "🪙 9.9特惠", "🍠", "月售5.7k"),
    Array.of("bf13", "snack", "街头铁板孜然里脊肉串(10串)", "嫩滑入味不柴，撒满灵魂辣椒面芝麻", 16, "🪙 夜宵撸串", "🍢", "月售4.9k"),
    Array.of("bf14", "snack", "热乎便利店萝卜牛筋丸关东煮", "浓郁昆布高汤浸泡，冬天捧一杯暖手心", 11, "🪙 深夜便利", "🍢", "月售6.3k"),
    Array.of("bf15", "snack", "外酥里嫩香辣炸鸡腿+冰可乐", "咬开飙汁金黄脆皮，快乐打工人肥宅餐", 18, "🪙 快乐套餐", "🍗", "月售7.1k"),
    Array.of("bf16", "drink", "鲜榨冰鲜柠檬水(可选温热)", "整颗香水柠檬暴打，酸甜清爽性价比之王", 6, "🪙 国民神饮", "🍋", "月售1w+"),
    Array.of("bf17", "drink", "黑糖珍珠波波鲜奶茶(去冰)", "每日现熬软糯黑糖珍珠，三分糖不腻口", 12, "🪙 奶茶续命", "🧋", "月售7.8k"),
    Array.of("bf18", "drink", "芋圆红豆仙草大满贯(温热)", "满满半杯手作小料，冬天捧手心超满足", 14, "🪙 半杯都是料", "🍨", "月售4.3k"),
    Array.of("bf19", "drink", "现磨桂花酒酿热豆浆+油条段", "清甜桂花香混浓醇热豆乳，暖胃又舒服", 8, "🪙 早晚皆宜", "🥛", "月售5.2k"),
    Array.of("bf20", "drink", "茉莉奶绿三分糖(中杯温热)", "清香茉莉茶底不苦涩，清爽解困打工茶", 11, "🪙 清爽口粮", "🍵", "月售6.6k"),
    Array.of("bf21", "fresh", "现切脆甜砂糖橘+圣女果双拼", "洗净沥干装盒附果签，酸甜补充维C", 10, "🪙 宿舍果切", "🍊", "月售3.9k"),
    Array.of("bf22", "fresh", "黑椒水煮鸡胸肉紫薯杂粮碗", "配零脂油醋汁，饱腹低卡轻负担", 16, "🪙 平价轻食", "🥗", "月售3.5k"),
    Array.of("bf23", "fresh", "脆甜冰糖心红富士鲜切拼盘", "去皮去核切块泡淡盐水防氧化，清脆多汁", 12, "🪙 免洗即食", "🍎", "月售2.6k"),
    Array.of("bf24", "fresh", "海南甜心小台农芒果肉切盒", "现削大块纯甜无丝，一口满满热带果香", 15, "🪙 纯甜果肉", "🥭", "月售3.1k"),
    Array.of("bf25", "fresh", "玉米鸡蛋粗粮生菜减脂沙拉", "新鲜爽脆配焙煎芝麻酱，干净省钱晚餐", 13, "🪙 轻盈果蔬", "🥬", "月售2.9k"),
    Array.of("bf26", "med", "999感冒灵颗粒+标准体温计", "换季着凉鼻塞头痛常备，社区药房闪电送", 14, "🪙 平价急送", "💊", "月售6.1k"),
    Array.of("bf27", "med", "透气防水创可贴(20片)+碘伏棒", "磕碰小伤口应急消毒包扎，居家必囤", 8, "🪙 应急小包", "🩹", "月售5.4k"),
    Array.of("bf28", "med", "艾草暖宫发热贴(5片)+红糖茶", "持续发热10小时，肚子疼贴一片超舒服", 15, "🪙 生理期呵护", "🔥", "月售4.8k"),
    Array.of("bf29", "med", "健胃消食片+温胃苏颗粒便携装", "吃撑积食或胃胀不舒服，半小时快速缓和", 12, "🪙 肠胃常备", "💊", "月售3.7k"),
    Array.of("bf30", "med", "金银花胖大海润喉糖(铁盒装)", "熬夜上火嗓子干痒含一颗，清凉回甘", 9, "🪙 护嗓小盒", "🍬", "月售4.2k"),
    Array.of("bf31", "gift", "街角花店向日葵配洋甘菊单支束", "牛皮纸复古包装，花小钱把阳光带回家", 19, "🪙 小确幸花束", "🌻", "月售3.7k"),
    Array.of("bf32", "gift", "动物奶油4寸迷你手绘便当蛋糕", "一人食/双人分吃不浪费，免费画小笑脸", 29, "🪙 迷你庆生", "🍰", "月售4.2k"),
    Array.of("bf33", "gift", "现烤葡式焦糖蛋挞(4只热乎装)", "千层酥皮配嫩滑蛋奶芯，刚出炉香迷糊", 15, "🪙 下午茶投喂", "🥧", "月售6.8k"),
    Array.of("bf34", "gift", "云南基地直发红玫瑰体验花束(5枝)", "带露水鲜剪插瓶能开一周，平价浪漫", 16, "🪙 桌面鲜花", "🌹", "月售5.5k"),
    Array.of("bf35", "gift", "海盐芝士肉松麻薯热软欧包", "趁热撕开咸香拉丝，配牛奶当明早早餐", 14, "🪙 烘焙香气", "🥐", "月售4.6k"),
    Array.of("bf36", "pet", "流浪猫狗爱心投喂包(猫条+火腿)", "随身揣两根，路遇街角小流浪随时投喂", 9, "🪙 爱心便携", "🐾", "月售5.9k"),
    Array.of("bf37", "pet", "鲜肉全价猫罐头试吃装(3小罐)", "大块鸡丝汤汁满满，小猫咪骗水神器", 19, "🪙 铲屎官囤货", "🐱", "月售3.3k"),
    Array.of("bf38", "pet", "耐咬瓦楞纸逗猫薄荷小抓板", "撒上附赠猫薄荷碎，猫咪抱着狂蹭不撒手", 11, "🪙 解闷玩具", "🐾", "月售4.4k"),
    Array.of("bf39", "pet", "冻干鸡肉粒狗狗训练奖励小零食", "纯肉零添加，喊名字握手一教就会", 16, "🪙 修勾零食", "🐶", "月售2.8k")
  );

  const BUDGET_SEC_POOL = Array.of(
    Array.of("bs1", "hot", "情侣升温真心话大冒险飞行棋", "含50格脸红心跳互动小惩罚，平价破冰神器", 19, "🪙 约会破冰", "🎲", "保密信封"),
    Array.of("bs2", "hot", "亲肤绸缎蒙眼丝带+轻柔羽毛棒", "蒙上眼睛感官放大三倍，入门级小情趣", 29, "🪙 氛围小物", "🎀", "无字黑袋"),
    Array.of("bs3", "hot", "夜光星际骰子·部位与动作随机投", "关灯后发出柔和微光，听天由命亲密游戏", 15, "🪙 趣味小骰", "🎲", "隐私包装"),
    Array.of("bs4", "safe", "便利店超薄水润安全套(3只随身装)", "高性价比天然胶乳，水润顺滑无异味", 19, "🪙 应急随身", "🛡️", "隐私发货"),
    Array.of("bs5", "safe", "玻尿酸水润超薄家庭囤货装(10只)", "清爽好清洗不干涩，日常安心常备款", 35, "🪙 实惠常备", "💧", "保密纸箱"),
    Array.of("bs6", "safe", "便携单片独立私处弱酸清洁湿巾", "温和清爽零酒精，包里常备干净安心", 15, "🪙 贴心便携", "🌿", "无字小袋"),
    Array.of("bs7", "toy", "迷你口红款静音随身震动小魔棒", "放化妆包完全看不出，三档温柔酥麻", 49, "🪙 隐秘入门", "💄", "静音防水"),
    Array.of("bs8", "toy", "温感滚珠颈后锁骨按摩小冰球", "冰火交替轻滚敏感脖颈，激起细密战栗", 26, "🪙 前戏神器", "🔮", "顺滑亲肤"),
    Array.of("bs9", "silk", "纯棉男友风宽松大码白衬衫睡衣", "洗完澡光腿穿刚好遮到大腿根，清纯反差", 39, "🪙 纯欲居家", "👔", "柔软亲肤"),
    Array.of("bs10", "silk", "蝴蝶结半透纯欲白丝/黑丝长筒袜", "防滑硅胶口不掉筒，约会小心机拉满", 22, "🪙 穿搭心机", "🧦", "高弹耐穿"),
    Array.of("bs11", "silk", "细肩带冰丝蕾丝边短款睡裙", "清凉顺滑贴合腰线，平价穿出慵懒小性感", 36, "🪙 夏夜微凉", "👗", "保密派送"),
    Array.of("bs12", "cos", "经典学院风绀色水手服百褶裙组", "附领结与中筒白袜，清爽少女感拉满", 55, "🪙 高赞入门", "🎀", "尺码齐全"),
    Array.of("bs13", "cos", "毛茸茸猫耳发箍+小铃铛颈圈组", "戴上轻轻晃头叮当作响，乖巧度瞬间拉满", 24, "🪙 萌系反差", "🐱", "软绒不扎"),
    Array.of("bs14", "lube", "清爽水溶性玻尿酸免洗润泽液(60ml)", "温水一冲即净不黏床单，温和零刺激", 28, "🪙 温和免洗", "💧", "无香配方"),
    Array.of("bs15", "lube", "甜橙白茶精油泡澡香氛浴盐球", "丢进温水化开满屋果茶香，舒缓放松紧绷", 18, "🪙 微醺泡泡", "🫧", "保湿润肤"),
    Array.of("bs16", "wine", "便利店冰镇微醺白桃苏打酒(2罐)", "3度清甜果味气泡酒，小酌微醺刚刚好", 16, "🪙 3°微醺", "🍑", "冰袋护送"),
    Array.of("bs17", "wine", "青梅果酒晚安小瓶装(180ml)", "酸甜顺口不辣喉，喝完脸颊泛红眼神迷离", 29, "🪙 晚安小酌", "🍶", "清甜微酸")
  );

  const BUDGET_MALL_POOL = Array.of(
    Array.of("bm1", "couture", "重磅纯棉正肩百搭白T恤(两件装)", "透气不透肉久洗不变形，日常叠穿神衣", 39, "🪙 平价必入", "👕", Array.of("S码/奶白+黑", "M码/双件纯白", "L码/宽松版"), 18500),
    Array.of("bm2", "couture", "软糯奶呼呼麻花复古针织开衫", "温柔显白不扎皮肤，秋日学院风氛围感", 79, "🪙 温柔穿搭", "🧶", Array.of("奶油杏/均码", "雾霾蓝/均码"), 9420),
    Array.of("bm3", "couture", "秋冬加厚毛圈保暖中筒袜(5双盒装)", "软乎乎裹住脚踝不怕冻脚，莫兰迪配色", 19, "🪙 实用囤货", "🧦", Array.of("燕麦奶咖5双组", "甜酷黑白5双组"), 26300),
    Array.of("bm4", "couture", "高腰垂感显瘦窄版阔腿牛仔裤", "梨形身材救星秒变大长腿，四季百搭耐穿", 69, "🪙 显腿长神裤", "👖", Array.of("S码/复古蓝", "M码/怀旧浅蓝"), 15200),
    Array.of("bm5", "couture", "大容量通勤上课纯棉帆布托特包", "能装下课本雨伞保温杯，附小熊毛绒挂件", 29, "🪙 实用百搭", "👜", Array.of("米白配小熊挂件", "黑色极简款"), 21800),
    Array.of("bm6", "beauty", "国货丝绒空气唇泥(显白杏仁烤奶)", "柔雾不拔干遮唇纹，素颜涂也巨提气色", 29, "🪙 学生党挚爱", "💄", Array.of("#01杏仁烤奶", "#02无花果玫瑰"), 31200),
    Array.of("bm7", "beauty", "氨基酸温和云朵洁面慕斯+护手霜", "一按出绵密泡泡洗完不紧绷，附白桃护手霜", 25, "🪙 洗护口碑", "🫧", Array.of("洁面+白桃护手霜"), 15800),
    Array.of("bm8", "beauty", "玻尿酸补水急救蚕丝面膜(20片装)", "熬夜干燥敷一片水当当，平价大碗不心疼", 45, "🪙 囤货销冠", "💧", Array.of("20片家庭囤货盒"), 21400),
    Array.of("bm9", "beauty", "大地色消肿哑光四色眼影便携盘", "粉质细腻不飞粉，新手闭眼画日常通勤妆", 32, "🪙 新手消肿盘", "🎨", Array.of("#01燕麦拿铁", "#02干枯玫瑰"), 18900),
    Array.of("bm10", "beauty", "凡士林倍护润唇膏+身体乳组合", "拯救秋冬干裂起皮，抹完香香软软钻被窝", 28, "🪙 秋冬润肤", "🧴", Array.of("唇膏+大瓶身体乳"), 24600),
    Array.of("bm11", "jewel", "925纯银针极简冷淡风素圈耳环", "防过敏不褪色，日常通勤百搭显脸小", 19, "🪙 百搭纯银", "✨", Array.of("14mm白金色", "14mm香槟金"), 14200),
    Array.of("bm12", "jewel", "手工编织平安红绳小银珠情侣手绳", "亲手系在他手腕上的小幸运，低调耐看", 29, "🪙 平安顺遂", "📿", Array.of("单条女款", "男女双人一对"), 11900),
    Array.of("bm13", "jewel", "温柔奶油色毛绒抓夹大肠发圈组(6件)", "随手挽起长发慵懒好看，不扯头皮", 12, "🪙 包邮小物", "🎀", Array.of("奶油咖系6件套"), 34000),
    Array.of("bm14", "jewel", "碎银几两微闪细链锁骨项链", "阳光下细碎闪光巨显锁骨薄，洗澡不用摘", 36, "🪙 纯银微闪", "⛓️", Array.of("40cm纯银细链"), 12700),
    Array.of("bm15", "art", "复古牛皮纸方格速写手账本+顺滑笔", "180度平摊不洇墨，随手记日常画小插画", 16, "🪙 手账宝藏", "📓", Array.of("B6手账本+3支笔"), 12600),
    Array.of("bm16", "art", "24色便携固体水彩写生铁盒(含水笔)", "巴掌大小揣兜就走，周末公园晒太阳写生", 32, "🪙 写生便携", "🎨", Array.of("24色铁盒全套"), 6800),
    Array.of("bm17", "art", "桌面木质阅读书立架+莫兰迪便签组", "看书备考护颈椎神器，书桌瞬间整洁", 26, "🪙 书桌好物", "📖", Array.of("榉木大号书立"), 9100),
    Array.of("bm18", "art", "复古胶片傻瓜相机(含彩色胶卷1卷)", "自带颗粒感温柔滤镜，记录两个人的街角", 68, "🪙 胶片记忆", "📷", Array.of("奶油绿+27张胶卷"), 8400),
    Array.of("bm19", "trend", "液态硅胶防摔小猫手机壳+钢化膜", "四角气囊耐脏好擦，可以配成情侣壳", 24, "🪙 实用数码", "📱", Array.of("奶油白小猫壳", "暗夜黑情侣一对"), 28900),
    Array.of("bm20", "trend", "马卡龙迷你真无线蓝牙耳机(长续航)", "轻巧半入耳久戴不痛，通勤听歌超划算", 69, "🪙 百元标杆", "🎧", Array.of("云朵白", "樱花粉"), 13400),
    Array.of("bm21", "trend", "自带双线10000毫安轻薄迷你充电宝", "可上飞机不重手，出门逛街告别电量焦虑", 48, "🪙 满电安全感", "🔋", Array.of("奶昔白自带线版"), 17600),
    Array.of("bm22", "trend", "桌面静音小风扇/暖手宝二合一鹅卵石", "揣兜里5秒速热暖手心，小巧轻便颜值高", 35, "🪙 随身暖手", "🪨", Array.of("奶杏色恒温款"), 14300),
    Array.of("bm23", "home", "阳光白桃乌龙无火藤条香薰瓶", "清甜干净不刺鼻，出租屋/宿舍秒变温馨小窝", 19, "🪙 卧室留香", "🍑", Array.of("白桃乌龙120ml", "雨后栀子120ml"), 22500),
    Array.of("bm24", "home", "云朵牛奶绒午睡盖毯抱枕二合一", "窝沙发追剧或趴桌午睡超暖和，可机洗", 45, "🪙 软乎乎保暖", "🛋️", Array.of("奶绒白小熊款", "燕麦格纹款"), 14900),
    Array.of("bm25", "home", "治愈系立体猫爪耐热陶瓷马克杯", "泡热牛奶麦片超可爱，冬天捧着暖手心", 16, "🪙 桌面萌物", "☕", Array.of("粉肉垫猫爪杯"), 19800),
    Array.of("bm26", "home", "USB拍拍硅胶软萌小海豹伴睡夜灯", "捏一下柔光三档调节，起夜不刺眼超治愈", 22, "🪙 伴睡萌灯", "🦭", Array.of("软乎乎白海豹"), 16700),
    Array.of("bm27", "couple", "磁吸牵手小人情侣钥匙扣挂件(一对)", "两个挂件靠近会啪嗒吸在一起牵手！", 26, "🪙 甜度爆表", "🔑", Array.of("黑白小人一对", "小猫小狗一对"), 24100),
    Array.of("bm28", "couple", "恋爱100件温暖小事打卡刮刮乐海报", "一起吃路边摊、看日落、淋一场雪，刮开记录", 36, "🪙 仪式感满分", "📜", Array.of("海报+刮片礼筒"), 16300),
    Array.of("bm29", "couple", "手写胶囊情书玻璃许愿星光瓶(100粒)", "把不好意思说的话塞进小胶囊让他每天拆一颗", 19, "🪙 手作心意", "💊", Array.of("暖光木塞瓶+100粒"), 18700),
    Array.of("bm30", "couple", "双人搞怪大头贴透明拍立得亚克力框", "摆在床头或工位上，低头就能看见彼此", 15, "🪙 桌面狗粮", "🖼️", Array.of("磁吸双面透明框"), 13200),
    Array.of("bm31", "vip", "解压赛博功德木鱼发光按键小挂件", "按一下敲一声功德+1，专治水逆与不开心", 10, "🪙 快乐源泉", "🔔", Array.of("檀木色发光款"), 42000),
    Array.of("bm32", "vip", "全城院线2D/3D双人电影兑换通票", "周末挑场夜场电影，买桶爆米花靠在一起看", 52, "🪙 周末约会", "🎬", Array.of("双人电子通兑码"), 15400),
    Array.of("bm33", "vip", "城市游乐园夜场旋转木马&摩天轮双人票", "灯光亮起那一刻，花小钱也能拥有童话夜晚", 89, "🪙 浪漫夜场", "🎡", Array.of("夜场双人畅玩票"), 8900),
    Array.of("bm34", "vip", "街头抓娃娃机100枚游戏币欢享套餐", "周末拉他去电玩城夹满怀玩偶回家！", 39, "🪙 电玩约会", "🕹️", Array.of("全国门店通用100币"), 19500)
  );

  /* 按家境比例动态混排器：
     - "low"(贫民u)：多便宜少贵（随机4~5平价 + 随机1~2原版顶奢，平价排前穿插贵价）
     - "high"(富家u)：贵的多+随机几个便宜的（随机5~6原版顶奢 + 随机穿插1~2平价小物）
     - "mid"(小康u)：平价与顶奢 1:1 随机洗牌混排 */
  function mixByTier(bPicked, lPicked, tier) {
    if (tier === "low") {
      const res = Array.of();
      let li = 0;
      bPicked.forEach(function(bItem, idx) {
        res.push(bItem);
        if ((idx === 1 || idx === 3) && li < lPicked.length) { res.push(lPicked.at(li)); li += 1; }
      });
      while (li < lPicked.length) { res.push(lPicked.at(li)); li += 1; }
      return res;
    }
    if (tier === "high") {
      const res = Array.of();
      let bi = 0;
      const insertPos = Math.max(1, Math.floor(Math.random() * 2) + 1);
      lPicked.forEach(function(lItem, idx) {
        res.push(lItem);
        if ((idx === insertPos || idx === insertPos + 3) && bi < bPicked.length) { res.push(bPicked.at(bi)); bi += 1; }
      });
      while (bi < bPicked.length) { res.push(bPicked.at(bi)); bi += 1; }
      return res;
    }
    return shuffleCopy(bPicked.concat(lPicked));
  }

  window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) {
    const out = Array.isArray(customArr) ? customArr.slice() : Array.of();
    const t = tier || "mid";
    const budgetSrc = isSec ? BUDGET_SEC_POOL : BUDGET_FOOD_POOL;
    const cats = isSec ? "hot,safe,toy,silk,cos,lube,wine".split(",") : "soup,main,snack,drink,fresh,med,gift,pet".split(",");
    const extraJitter = Math.random() > 0.5 ? 1 : 0;

    cats.forEach(function(cat) {
      const bAll = budgetSrc.filter(function(x) { return x.at(1) === cat; });
      const lAll = (baseArr || Array.of()).filter(function(x) { return x.at(1) === cat; });
      const bCnt = t === "low" ? bAll.length : (t === "high" ? (1 + (Math.random() > 0.45 ? 1 : 0)) : 3 + extraJitter);
      const lCnt = t === "low" ? (1 + (Math.random() > 0.4 ? 1 : 0)) : (t === "high" ? Math.min(lAll.length, 6) : 3 + (1 - extraJitter));
      const mixed = mixByTier(sampleN(bAll, bCnt), sampleN(lAll, lCnt), t);
      mixed.forEach(function(m) { out.push(m); });
    });

    /* 确保默认购物车里引用的商品 ID 100% 存在于当前池中 */
    if (Array.isArray(mustIds)) {
      const fullPool = budgetSrc.concat(baseArr || Array.of());
      mustIds.forEach(function(mid) {
        if (!out.some(function(x) { return x.at(0) === mid; })) {
          const hit = fullPool.find(function(x) { return x.at(0) === mid; });
          if (hit) out.unshift(hit.slice());
        }
      });
    }
    return out;
  };

  window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) {
    const out = Array.isArray(customArr) ? customArr.slice() : Array.of();
    const t = tier || "mid";
    const cats = "couture,beauty,jewel,art,trend,home,couple,vip".split(",");

    cats.forEach(function(cat) {
      const bAll = BUDGET_MALL_POOL.filter(function(x) { return x.at(1) === cat; });
      const lAll = (baseArr || Array.of()).filter(function(x) { return x.at(1) === cat; });
      const bCnt = t === "low" ? bAll.length : (t === "high" ? (1 + (Math.random() > 0.45 ? 1 : 0)) : 3);
      const lCnt = t === "low" ? (1 + (Math.random() > 0.45 ? 1 : 0)) : (t === "high" ? Math.min(lAll.length, 6 + (Math.random() > 0.5 ? 1 : 0)) : 4);
      const mixed = mixByTier(sampleN(bAll, bCnt), sampleN(lAll, lCnt), t);
      mixed.forEach(function(m) { out.push(m); });
    });

    if (Array.isArray(mustIds)) {
      const fullPool = BUDGET_MALL_POOL.concat(baseArr || Array.of());
      mustIds.forEach(function(mid) {
        if (!out.some(function(x) { return x.at(0) === mid; })) {
          const hit = fullPool.find(function(x) { return x.at(0) === mid; });
          if (hit) out.push(hit.slice());
        }
      });
    }
    return out;
  };

  /* 03号微博「15维千词千面·反克隆引擎」 */
  function createWeiboPersonaGen(cName, uName) {
    let cur = 0;
    const M = Array.of(
      Array.of("下班买烤红薯偶遇", "微博会员 · 现场路人", "同城", "3分钟前", 46200, 5800, "素颜下楼买烤红薯迎面撞上「{K}」真人现场！！" + cName + " 身高腿长气场强到吓人，但低头跟 " + uName + " 说话嗓音瞬间软了八度，还伸手替她挡住路边远光灯！！", "红薯保卫局|江苏|姐妹先交代烤红薯吓掉了没哈哈哈！！|下班买烤红薯偶遇：死死抱住了！但狗粮比红薯还甜😭", "路人甲|同城|真人骨相立体度简直像开了建模！", "夜猫冲浪|浙江|挡车灯这下意识动作真装不出来。"),
      Array.of("商业棱镜内参", "金V · 财经专栏主编", "上海", "7分钟前", 38900, 6400, "从商业排期拆解「{K}」：内部证实今晚原本有场跨国高层闭门局，某位掌权人硬是压缩议程提前离场——百亿谈判桌显然不如准点去接 " + uName + " 重要。", "金融街搬砖|北京|大佬谈恋爱连机会成本都不算的，慕了。", "投行老油条|香港|下午开会看他瞥了三次表，合着急着去哄人！|课代表：商业内参成了恋爱时间线佐证哈哈哈！", "清醒观察|广东|愿意在最忙时分出全部耐心才是真稀缺。"),
      Array.of("柠檬酸菜鱼本鱼", "个人认证", "湖南", "10分钟前", 9200, 8900, "不是吧，就「{K}」这点事也值得霸榜热搜前排？？多半是团队摆拍炒深情人设吧，某些路人别太真情实感了🙄", "反黑打脸队|北京|笑死酸味溢出屏幕了！以 " + cName + " 的地位用得着炒热度？点进层主主页果然破防三天了😂|吃瓜群众：看酸鸡跳脚又干不掉他的样子太下饭了！", "摄影师阿泽|同城|原图是我随手长焦拍的，保镖还礼貌提醒别开闪光灯晃着 " + uName + "，哪来的摆拍？", "人间嘴替|四川|热评赞比原博高两倍，大型翻车团建现场哈哈哈！"),
      Array.of("Haute秀场显微镜", "金V · 高定买手总监", "法国", "14分钟前", 51200, 7300, "职业病扒一下「{K}」穿搭细节：男方大衣是萨维尔街手工孤品，重点是他左胸口袋方巾色号跟 " + uName + " 的配饰是同一色系呼应！暗戳戳情侣搭绝了！", "穿搭灵感簿|上海|难怪同框色调这么高级和谐！！", "时尚小助理|法国|这种不经意的同色系呼应最高级了！", "审美日常|浙江|同框氛围感拉满。"),
      Array.of("满头问号的纯路人", "轻享版用户", "山东", "17分钟前", 27600, 3100, "刚通网满屏都在刷「{K}」，有没有好心课代表三句话科普一下前因后果？这俩人是什么神仙设定啊？", "十级课代表|北京|三句话总结：①在外杀伐果断生人勿近；②唯独对 " + uName + " 秒变二十四孝护短黏人精；③今天被抓包明目张胆双标现场！|满头问号的纯路人：谢谢课代表！三秒垂直入坑！", "素材收集库|福建|小说top1照进现实，真人颜值比插画还能打！", "摸鱼大学生|湖北|正主撒糖比同人文产粮还猛！"),
      Array.of("帧率拉片实验室", "橙V · 微表情分析师", "广东", "21分钟前", 63400, 9200, "把「{K}」动图放慢0.25倍速拉片：人群靠近时 " + cName + " 右手0.1秒虚护在 " + uName + " 肩侧形成绝对安全区，且步幅刻意缩窄三分之一迁就她的步速——肌肉记忆骗不了人。", "细节控晚期|江苏|缩窄步幅迁就身高差真的太戳心窝子了！！", "心理学在读|上海|典型的领地伴侣无意识防御姿态，极度在乎才有的本能。", "镜头语言学|北京|随便截一帧都是电影级张力！"),
      Array.of("互联网嘴替段子手", "金V · 搞笑幽默博主", "四川", "25分钟前", 74500, 11500, "看完「{K}」再看看我自己：人家出门有人接驾外套裹怀里捂手，我出门只有冷风灌脖子+共享单车座垫结冰哈哈哈！月老发对象是不是把我漏了？！🤣", "退堂鼓选手|重庆|夺笋啊！！你在我家装监控了？冰座垫过于真实！", "暴富小锦鲤|广东|转发这个 " + cName + " 级男友标准，今年拒绝冷暴力只接热被窝！", "熬夜喜剧人|辽宁|看神仙谈恋爱嘴角比AK还难压哈哈哈！"),
      Array.of("幕后执行统筹君", "橙V · 活动制片人", "同城", "29分钟前", 49800, 6700, "借「{K}」说个亲历幕后：之前对接过一次，向来挑剔冷峻的 " + cName + "，唯独茶歇单上亲笔红圈标出『禁放带冰饮品、甜点减半糖去坚果碎』——直到看见 " + uName + " 进来全组秒懂！", "会展社畜|上海|业内作证！有她在场连空调都要提前恒温24度！", "糖分警报|浙江|把她的习惯当成最高执行标准，太好品了！", "职场观察|北京|从不画饼，全落在细节里。"),
      Array.of("毒舌娱评老K", "金V · 资深评论人", "北京", "33分钟前", 43100, 5200, "早年谁说这位爷会有低声哄人的一天我肯定笑他做梦。刷完「{K}」正式滑跪——所谓百炼钢化绕指柔，原来不是不会温柔，是以前没遇到让他心甘情愿卸甲的 " + uName + "。", "十年老粉|天津|连毒舌老K都滑跪了！！强者低头才是最致命绝杀！", "文摘精选|陕西|气场越强反差越绝。", "清冷系控|上海|禁欲系一旦动心比谁都疯！"),
      Array.of("舆情数据雷达站", "金V · 热度监测官博", "上海", "37分钟前", 35600, 4900, "📊【破表战报】词条 {T} 登榜14分钟自然阅读破1.2亿，互动斜率创本月全站纪录！关联词云TOP3：『眼神拉丝』『满分护短』『天生一对』！", "数据控|广东|恐怖的自然爬升曲线，全网活人自发团建吃瓜！", "热搜见证|江苏|零水军纯路人盘爆火，好感度拉满！", "前排打卡|北京|见证爆词诞生🔥！"),
      Array.of("光影构图美学馆", "橙V · 独立摄影师", "浙江", "41分钟前", 57900, 8100, "只谈审美，「{K}」这张夜色抓拍完全能进摄影展：冷调街灯切割出男方极具侵略感的宽肩轮廓，暖黄车灯恰好落在 " + uName + " 眉眼上，冷暖交织宿命感封神！", "美术生速写|四川|已经拿iPad开始画这组光影同人速写了！！|求图小队：太太画完求发超话蹲蹲！！", "颜狗盛宴|上海|糊图都挡不住顶级骨相✨", "电影截图|广东|现偶导演请按这个标准卷起来！"),
      Array.of("海外趋势搬运bot", "金V · 外网译制博", "美国", "45分钟前", 48300, 6300, "哈哈哈「{K}」已经火上外网趋势前排了！搬运老外万赞神评：\n1. \"He looks at her like she owns his entire world.\" (他看她的眼神就像她拥有他的全世界)\n2. \"Top-tier protective king!\" (顶级护短王者！)", "时差党|英国|我外国室友刚跑来问是不是电影路透哈哈哈！", "跨国磕糖|加拿大|人类的磕糖雷达果然全球互通！！", "英语课代表|北京|第一句神评太带感了！"),
      Array.of("打工人摸鱼日报", "橙V · 职场吐槽君", "广东", "49分钟前", 61200, 7800, "最新线报：因为今天「{K}」大老板心情极佳，核心项目组不仅没挨批，全员还收到下午茶免单并准点下班！！一人血书求 " + uName + " 天天视察拯救打工人😂🙏！", "大厂牛马|北京|这哪是谈恋爱，这是普度众生啊哈哈哈！", "总办小透明|同城|真的！家里那位一来电话，会议室瞬间从冰窖变春风！", "摸鱼冠军|上海|祝二位天天腻歪福泽社畜！"),
      Array.of("同款拔草种草机", "橙V · 探店生活家", "上海", "53分钟前", 33800, 4100, "扒出来了！「{K}」里他小心翼翼护在怀里的保温袋，是城中日限20份的手作暖甜品（不对外闪送）！刚问店长说同款已经排到下个月了！", "甜品脑袋|同城|这家超难买！他居然亲自提货揣怀里保温！", "带货认证|浙江|秀个恩爱顺手把甜品铺干爆单了哈哈哈！", "美食雷达|江苏|周末拉姐妹去打卡沾甜气~"),
      Array.of("法务合规观察猿", "金V · 执业律师", "上海", "57分钟前", 37400, 4400, "看到「{K}」都在聊浪漫，本律师感慨的是他给足的现实安全感——敢如此坦荡公开偏爱，意味着资源与底牌早已毫无保留向 " + uName + " 倾斜。", "法学生打卡|北京|听懂掌声！坦荡偏爱背后的含金量比情话硬核一万倍！", "人间清醒|深圳|行动+全网公开护短，满分答卷！", "前排点赞|浙江|安全感天花板！")
    );
    return function next(tpTag) {
      const tp = normTopicTag(tpTag), core = tp.replace(/#/g, "");
      const r = M.at(cur % M.length); cur += 1;
      const cmts = Array.of(r.at(7), r.at(8), r.at(9)).map(function(s, ci) {
        const p = s.split("|");
        return { u: p.at(0), ip: p.at(1), lk: 5800 - ci * 1400, t: p.at(2), sub: p.at(3) ? Array.of(p.at(3)) : Array.of() };
      });
      return {
        topic: tp, user: r.at(0), vip: r.at(1), ip: r.at(2), time: r.at(3), lk: r.at(4), likes: r.at(4), rp: r.at(5), imgs: Array.of(),
        text: String(r.at(6)).replace(/\{K\}/g, core).replace(/\{T\}/g, tp),
        poll: (cur % 4 === 0) ? { q: "围观完「" + core + "」你的第一反应是？", opts: Array.of({ t: "真情侣自然反应磕爆了！", n: 7840 }, { t: "建议纳入满分伴侣教科书！", n: 6320 }) } : undefined,
        cmts: cmts
      };
    };
  }

  function renderInfinitePro(P, D) {
    const cName = D.charName || "他", uName = D.userName || "我", accent = D.themeColor || "#8B5CF6";
    const title = pickStr(D, Array.of("title", "appTitle", "appName")) || "PrismOS 专属全息衍生终端";
    const subtitle = pickStr(D, Array.of("subtitle", "appDesc")) || (cName + " ⇄ " + uName + " · 实时沉浸交互视界");
    function buildItem(it, idx) {
      if (typeof it === "string") return { name: "交互项目 #" + (idx + 1), tag: "✦ 焦点", desc: it, secret: "", unmasked: false, act: "✨ 触发互动", done: false, emoji: "✨", log: it, likes: 128, liked: false };
      const nm = pickStr(it, Array.of("name", "title", "tit")) || ("交互项目 #" + (idx + 1));
      const ac = pickStr(it, Array.of("act", "action", "btn")) || "✨ 触发专属互动";
      return { name: nm, tag: pickStr(it, Array.of("tag", "badge")) || "✦ 实时焦点", desc: attachTransHtml(pickStr(it, Array.of("desc", "body", "text", "content")), pickStr(it, Array.of("tr", "trans")), accent), secret: pickStr(it, Array.of("secret", "hidden", "scratch")), unmasked: false, act: ac, done: false, emoji: it.emoji || "✨", log: it.log || ("在【" + title + "】执行了「" + ac + "」— " + nm), likes: toNum(it.likes || it.lk, 128 + idx * 37), liked: false };
    }
    const fbInf = Array.of(
      { name: cName + "为你预留的首席特权", tag: "👑 核心焦点", desc: "现场细节均按 " + uName + " 喜好提前布置妥当。", secret: "背后批注：只想看她开心。", act: "✨ 开启专属体验", emoji: "✨" },
      { name: "双人私享纪念档案", tag: "💎 独家典藏", desc: "记录此刻共同解锁的心动瞬间。", secret: "已锁入他私人最高备忘。", act: "💞 收入纪念册", emoji: "💞" },
      { name: "贴身响应通道", tag: "🥂 即时待命", desc: "温热饮品与外披已备好。", secret: "特意叮嘱过温度刚刚好。", act: "🔔 呼叫他过来", emoji: "🥂" }
    );
    const rawItems = padToMin(pickArray(D, Array.of("items", "list", "cards", "entries"), true), fbInf, 4);
    const tabList = (Array.isArray(D.tabs) && D.tabs.length > 0) ? ((typeof D.tabs.at(0) === "string") ? D.tabs.map(function(tStr, ti) { const m = rawItems.filter(function(x) { return x && x.tab === tStr; }); return { title: tStr, items: (m.length ? m : (ti === 0 ? rawItems : Array.of())).map(buildItem) }; }) : D.tabs.map(function(tb) { return { title: tb.title || tb.name || "核心视界", items: (tb.items || Array.of()).map(buildItem) }; })) : Array.of({ title: "✦ 核心视界", items: rawItems.map(buildItem) });
    const st = { dark: true, curT: 0, noteDraft: "", logs: Array.of() };
    const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.inf-wrap{font-family:-apple-system,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box}.inf-dark{background:#0D0C14;color:#F4F2F8}.inf-light{background:#F5F4FA;color:#1B1824}.inf-hero{border-radius:18px;padding:15px;margin-bottom:11px;background:linear-gradient(135deg,#241B3B,#13101E);color:#FFF;border:1px solid rgba(185,147,255,.32)}.inf-tabs{display:flex;gap:7px;overflow-x:auto;padding-bottom:4px;margin-bottom:11px}.inf-tbtn{padding:8px 13px;border-radius:11px;border:1px solid rgba(185,147,255,.28);font-size:11.5px;font-weight:800;white-space:nowrap;cursor:pointer}.inf-dark .inf-tbtn{background:#1A1726;color:#CFC8E2}.inf-light .inf-tbtn{background:#FFF;color:#4B4460}.inf-tbtn.on{background:${accent}!important;color:#FFF!important;border-color:transparent!important}.inf-card{border-radius:15px;padding:13px;margin-bottom:10px}.inf-dark .inf-card{background:#171522;border:1px solid rgba(255,255,255,.09)}.inf-light .inf-card{background:#FFF;border:1px solid rgba(27,24,36,.09)}.inf-sec{margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(243,208,120,.1);border:1px dashed rgba(243,208,120,.45);font-size:11.5px;color:#F3D078;cursor:pointer;line-height:1.55}.inf-sec.blur span{filter:blur(5px);user-select:none}.inf-abtn{padding:9px;border-radius:10px;border:none;font-size:11.5px;font-weight:900;cursor:pointer}.inf-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(185,147,255,.35);font-size:12px;outline:none;background:#FFF;color:#111}.inf-dark .inf-inp{background:#0D0C14;color:#F4F2F8}`;
    window.PRISM_INF = {
      toggleSkin() { st.dark = !st.dark; draw(); }, setTab(idx) { st.curT = idx; P.vibrate(12); draw(); },
      unmask(ti, ii) { const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return; it.unmasked = !it.unmasked; P.vibrate(20); if (it.unmasked) { P.burst("🔓", "rise", 8); P.toast("🔓 已破译隐藏批注！"); P.log("在【" + title + "】刮开「" + it.name + "」隐藏内幕：" + it.secret); } draw(); },
      doAct(ti, ii) { const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return; it.done = !it.done; P.vibrate(28); P.playTrack("clink"); if (it.done) { P.burst(it.emoji || "✨", "rise", 12); P.toast("✅ 已触发：" + it.act); P.log(it.log); } draw(); },
      toggleLike(ti, ii) { const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return; it.liked = !it.liked; it.likes += it.liked ? 1 : -1; P.vibrate(15); if (it.liked) { P.burst("❤️", "rise", 6); P.log("在【" + title + "】给「" + it.name + "」点了红心", true); } draw(); },
      silentInp(v) { st.noteDraft = v; },
      sendNote() { const v = (st.noteDraft || "").trim(); if (!v) { P.toast("请先输入互动指令"); return; } st.logs.unshift({ user: uName, txt: v, reply: cName + " 实时响应：收到，“" + v + "”——这就办。" }); st.noteDraft = ""; P.vibrate(25); P.playTrack("synth"); P.burst("💌", "rise", 10); P.log("在【" + title + "】发起互动：“" + v + "”"); draw(); }
    };
    function draw() {
      P.stage().style.background = st.dark ? "#0D0C14" : "#F5F4FA";
      const cur = tabList.at(st.curT) || tabList.at(0);
      const html = (cur.items || Array.of()).map(function(it, ii) { return `<div class="inf-card"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:13.5px">${it.name}</b><span style="font-size:10px;padding:2px 8px;border-radius:6px;background:rgba(139,92,246,.16);color:#C4B5FD;font-weight:800;white-space:nowrap">${it.tag}</span></div><div style="font-size:12px;opacity:.85;margin-top:6px;line-height:1.6">${it.desc}</div>${it.secret ? `<div class="inf-sec ${it.unmasked ? '' : 'blur'}" onclick="PRISM_INF.unmask(${st.curT},${ii})">🔒 隐藏细节：<span>${it.secret}</span> ${it.unmasked ? '' : '<b>[点击破译]</b>'}</div>` : ""}<div style="display:flex;gap:7px;margin-top:9px"><button class="inf-abtn" style="flex:1;background:${it.done ? '#10B981' : accent};color:#FFF" onclick="PRISM_INF.doAct(${st.curT},${ii})">${it.done ? ("✅ 已执行 · " + it.act) : it.act}</button><button onclick="PRISM_INF.toggleLike(${st.curT},${ii})" style="padding:8px 11px;border-radius:10px;border:1px solid ${it.liked ? '#F43F5E' : 'rgba(148,163,184,.3)'};background:transparent;color:${it.liked ? '#F43F5E' : 'inherit'};font-size:11px;font-weight:900;cursor:pointer">${it.liked ? "❤️ " : "🤍 "}${it.likes}</button></div></div>`; }).join("");
      P.stage().innerHTML = `<style>${css}</style><div class="inf-wrap ${st.dark ? 'inf-dark' : 'inf-light'}"><div class="inf-hero"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:15.5px;font-weight:900;color:#F3D078">${title}</div><button onclick="PRISM_INF.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #F3D078;background:transparent;color:#F3D078;font-size:10px;cursor:pointer">${st.dark ? "☀️浅昼" : "🌙暗夜"}</button></div><div style="font-size:11.5px;color:#CFC8E2;margin-top:5px">${subtitle}</div></div><div class="inf-tabs">${tabList.map(function(tb, ti) { return `<button class="inf-tbtn ${ti === st.curT ? 'on' : ''}" onclick="PRISM_INF.setTab(${ti})">${tb.title} (${tb.items.length})</button>`; }).join("")}</div>${html}<div class="inf-card"><b style="font-size:12px;display:block;margin-bottom:7px">✍️ 现场交互指令栏（${cName}实时响应）：</b><div style="display:flex;gap:6px"><input type="text" class="inf-inp" value="${escAttr(st.noteDraft)}" oninput="PRISM_INF.silentInp(this.value)" placeholder="输入动作或悄悄话..."><button onclick="PRISM_INF.sendNote()" style="padding:8px 13px;border-radius:9px;border:none;background:${accent};color:#FFF;font-weight:900;font-size:11.5px;cursor:pointer">执行</button></div>${st.logs.map(function(lg) { return `<div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(139,92,246,.1);font-size:11.5px"><div><b>🦢 ${lg.user}：</b>${lg.txt}</div><div style="color:#F43F5E;margin-top:3px"><b>🖤 ${lg.reply}</b></div></div>`; }).join("")}</div></div>`;
    }
    window.__PRISM_RERENDER = draw; draw();
  }

  function toFoodTupleList(arr, pfx, isSec, defPrice) {
    if (!Array.isArray(arr)) return Array.of();
    const validF = "soup,main,snack,drink,fresh,med,gift,pet".split(",");
    const validS = "hot,safe,toy,silk,cos,lube,wine".split(",");
    return arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 5) {
        const cp = it.slice();
        Reflect.set(cp, 0, String(cp.at(0) || ((isSec ? "sc" : "fc") + (i + 1))));
        Reflect.set(cp, 4, toNum(cp.at(4), defPrice));
        return cp;
      }
      if (it && typeof it === "object") {
        const nm = pickStr(it, Array.of("name", "title")) || "精选餐品";
        const rc = String(it.cat || "").toLowerCase();
        let cat = rc;
        if (isSec) {
          if (!validS.includes(cat)) cat = /套|防|001/.test(nm + rc) ? "safe" : (/衣|裙|袜|衫/.test(nm + rc) ? "silk" : (/服|装|cos/.test(nm + rc) ? "cos" : (/油|液|露/.test(nm + rc) ? "lube" : (/酒|香/.test(nm + rc) ? "wine" : "hot"))));
        } else {
          if (!validF.includes(cat)) cat = /汤|粥|羹/.test(nm + rc) ? "soup" : (/茶|奶|水|咖|饮|冰|露/.test(nm + rc) ? "drink" : (/药|贴|温|医|胃/.test(nm + rc) ? "med" : (/花|礼|蛋糕|挞/.test(nm + rc) ? "gift" : (/猫|狗|宠|粮/.test(nm + rc) ? "pet" : (/果|蔬|沙拉|轻/.test(nm + rc) ? "fresh" : (/串|炸|薯|冷面|小食|卤|煮/.test(nm + rc) ? "snack" : "main"))))));
        }
        const pr = toNum(it.price !== undefined ? it.price : it.amt, defPrice);
        return Array.of((isSec ? "sc" : "fc") + (i + 1), cat, nm, pickStr(it, Array.of("desc", "sub", "text")) || "剧情专属现做直达", pr, pickStr(it, Array.of("tag", "badge")) || (pr <= 39 ? "🪙 平价优选" : "✨ 专属推荐"), pickStr(it, Array.of("icon", "emoji")) || (isSec ? "🎁" : "🍱"), String(it.sales || "999+好评"));
      }
      return null;
    }).filter(Boolean);
  }

  function toMallGoodTupleList(arr, defPrice) {
    if (!Array.isArray(arr)) return Array.of();
    const validM = "couture,beauty,jewel,art,trend,home,couple,vip".split(",");
    return arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 7) {
        const cp = it.slice();
        Reflect.set(cp, 0, String(cp.at(0) || ("cg" + (i + 1))));
        Reflect.set(cp, 4, toNum(cp.at(4), defPrice));
        if (!Array.isArray(cp.at(7))) Reflect.set(cp, 7, Array.of("标准款", "礼盒装"));
        if (cp.at(8) === undefined) Reflect.set(cp, 8, 1280);
        return cp;
      }
      if (it && typeof it === "object") {
        const nm = pickStr(it, Array.of("name", "title")) || "精选好物";
        const rc = String(it.cat || "").toLowerCase();
        const cat = validM.includes(rc) ? rc : (/妆|唇|口红|香|肤|面/.test(nm + rc) ? "beauty" : (/戒|链|耳|表|珠|银|金|发/.test(nm + rc) ? "jewel" : (/画|笔|本|琴|书/.test(nm + rc) ? "art" : (/机|壳|充|数码|键|音/.test(nm + rc) ? "trend" : (/杯|毯|枕|居|灯|烛/.test(nm + rc) ? "home" : (/侣|双|对|情/.test(nm + rc) ? "couple" : "couture"))))));
        const pr = toNum(it.price !== undefined ? it.price : it.amt, defPrice);
        const sp = Array.isArray(it.specs) && it.specs.length ? toPlainStrList(it.specs) : (it.spec ? Array.of(String(it.spec), "礼盒装") : Array.of("默认标准款", "心意礼盒装"));
        return Array.of("cg" + (i + 1), cat, nm, pickStr(it, Array.of("desc", "sub", "text")) || "官方严选品质保障", pr, pickStr(it, Array.of("tag", "badge")) || (pr <= 99 ? "🪙 平价宝藏" : "✨ 剧情同款"), pickStr(it, Array.of("icon", "emoji")) || "🛍️", sp, toNum(it.sold || it.sales, 1680));
      }
      return null;
    }).filter(Boolean);
  }
/* === ✂️ 上半卷 (1/2) 到此结束，请点击下方按钮获取下半卷 (2/2) 无缝拼接 === */
  function toAuctionTupleList(arr, cName, uName) {
    const vh = "h1,jewel,watch,inst,estate,ancient".split(",");
    const raw = Array.isArray(arr) ? arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 9) { const cp = it.slice(); Reflect.set(cp, 4, toNum(cp.at(4), 1800000)); Reflect.set(cp, 5, toNum(cp.at(5), 100000)); return cp; }
      if (!it || typeof it !== "object") return null;
      const rc = String(it.hall || it.cat || "h1").toLowerCase();
      let b = toFloat(it.base || it.price || it.cur || it.est, 1800000);
      if (b > 0 && b < 50000) b = Math.round(b * 10000);
      return Array.of("CL" + (i + 1), vh.includes(rc) ? rc : "h1", pickStr(it, Array.of("name", "title", "tit")) || "夜场孤品", pickStr(it, Array.of("desc", "body", "text")) || "01号包厢已下达无限额保底指令", Math.round(b), toNum(it.step, Math.max(50000, Math.round(b * 0.08))), pickStr(it, Array.of("icon", "emoji")) || "💎", pickStr(it, Array.of("holder", "buyer")) || "VIP 01号神秘包厢", pickStr(it, Array.of("tag", "code")) || ("LOT 0" + (i + 1)));
    }).filter(Boolean) : Array.of();
    const defLots = Array.of(
      Array.of("L1", "h1", "《" + uName + " 主题夜场压轴孤品》", cName + " 提前锁死底价拍下归入你名下", 6800000, 500000, "👑", "VIP 01号神秘包厢", "LOT 101 · 焦点专场"),
      Array.of("L2", "jewel", "12.8克拉艳彩粉钻冠冕『拂晓玫瑰』", "看到粉钻第一眼就想到你笑起来的样子", 18500000, 1000000, "💍", "VIP 01号神秘包厢", "LOT 201 · 顶奢珠宝"),
      Array.of("L3", "watch", "百达翡丽孤品星空三问情侣对表", "表背定制双人心动坐标星空图", 11000000, 800000, "⌚", "VIP 01号神秘包厢", "LOT 301 · 传世名表"),
      Array.of("L4", "inst", "施坦威百年胡桃木雕花三角钢琴", "琴盖镶嵌纯金铭牌，运回私宅阳光房", 5400000, 400000, "🎹", "VIP 01号神秘包厢", "LOT 401 · 殿堂乐器"),
      Array.of("L5", "estate", "南法普罗旺斯薰衣草古堡酒庄地契", "含百亩玫瑰田与百年酒窖，贴你名字专属酒标", 36000000, 2000000, "🏰", "VIP 01号神秘包厢", "LOT 501 · 庄园地契"),
      Array.of("L6", "ancient", "宋代汝窑天青釉弦纹水仙盆", "雨过天青云破处，温润如玉", 28000000, 2000000, "🏺", "VIP 01号神秘包厢", "LOT 601 · 东方古董")
    );
    return padToMin(raw, defLots, 10).map(function(r, idx) { const cp = r.slice(); Reflect.set(cp, 0, "CL" + (idx + 1)); return cp; });
  }

  function toEstateTupleList(arr, cName) {
    const raw = Array.isArray(arr) ? arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 5) { const cp = it.slice(); Reflect.set(cp, 3, toNum(cp.at(3), 180000)); return cp; }
      if (!it || typeof it !== "object") return null;
      const rv = toNum(it.rentNum || it.income || it.rent || it.val, 160000 + i * 40000);
      return Array.of("e" + (i + 1), pickStr(it, Array.of("name", "title")) || "传世不动产", pickStr(it, Array.of("desc", "loc")) || "全款确权物业", rv < 1000 ? rv * 1000 : rv, pickStr(it, Array.of("icon", "emoji")) || "🏰", Boolean(it.owned));
    }).filter(Boolean) : Array.of();
    const defE = Array.of(Array.of("e1", "【房东特权】" + cName + "总部整栋摩天楼", "全款买下产权当他房东，随时免租视察", 320000, "🏢", false), Array.of("e2", "顶奢百货黄金一层整排铺面", "所有顶奢专柜都在自家物业里", 185000, "🏬", false), Array.of("e3", "一线江景花园洋房传世主宅", "私家玫瑰园与地下恒温酒窖", 140000, "🏡", false), Array.of("e4", "国际私立医疗与抗衰研究院", "私人医生团队24h守护健康", 96000, "🏥", false), Array.of("e5", "环球影视城与万人巡演体育馆", "全场馆最大业主锁定黄金档", 210000, "🏟️", false), Array.of("e6", "京都岚山私汤红叶庭院町屋", "冬泡雪见露天温泉随时小住", 48000, "🍁", false));
    return padToMin(raw, defE, 6).map(function(r, idx) { const cp = r.slice(); Reflect.set(cp, 0, "e" + (idx + 1)); return cp; });
  }

  function toSecretTupleList(arr, cName, uName) {
    const raw = Array.isArray(arr) ? arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 4) return it.slice();
      if (!it || typeof it !== "object") return null;
      return Array.of("s" + (i + 1), pickStr(it, Array.of("title", "name")) || ("📜 绝密附卷 0" + (i + 1)), pickStr(it, Array.of("surface", "sub")) || "表面：瑞士公证处加密备忘录（按指纹翻转破译底卷）", pickStr(it, Array.of("body", "desc", "text", "content")) || (cName + " 自愿将全部资产受益权锁定为 " + uName + "。"));
    }).filter(Boolean) : Array.of();
    const defS = Array.of(Array.of("s1", "📜 绝密附卷 01 ·《无条件净身出户与忠诚契约》", "表面：瑞士公证处加密备忘录（按指纹翻转破译底卷）", "本人 " + cName + " 经公证备案：名下全部资产与收益，若有任何辜负，100% 无条件归 " + uName + " 独有。"), Array.of("s2", "📜 绝密附卷 02 ·《家族信托唯一第一受益人变更函》", "表面：开曼母基金章程（按指纹翻转破译底卷）", "不可撤销指令瑞士私行：将 " + cName + " 家族信托第一顺位受益人永久变更为【" + uName + "】。"), Array.of("s3", "📜 绝密附卷 03 ·《全球医疗与最高印鉴授权书》", "表面：最高生命伦理档案（按指纹翻转破译底卷）", "任何紧急状况下，" + uName + " 享有对 " + cName + " 医疗、印鉴与金库的唯一最高决定权。"), Array.of("s4", "📜 绝密附卷 04 ·《双人专属心形海岛共主地契》", "表面：南太平洋皇家航海图（按指纹翻转破译底卷）", "已将该座珊瑚岛更名为【" + uName + " 专属领地】，永久归双人共有。"));
    return padToMin(raw, defS, 4).map(function(r, idx) { const cp = r.slice(); Reflect.set(cp, 0, "s" + (idx + 1)); return cp; });
  }

  function normalizeWechatMsg(m, idx, cName, uName) {
    if (typeof m === "string") return { id: idx + 1, who: "char", t: m, text: m };
    if (!m || typeof m !== "object") return { id: idx + 1, who: "char", t: "…", text: "…" };
    const txt = pickStr(m, Array.of("t", "txt", "text", "msg", "content", "body", "say", "message", "line", "desc", "sys"));
    const fullTxt = attachTransHtml(txt, pickStr(m, Array.of("tr", "trans", "cn")), "#07C160");
    const rt = pickStr(m, Array.of("type", "msgType", "kind")).toLowerCase();
    const rw = pickStr(m, Array.of("who", "from", "sender", "speaker", "role", "author", "user", "u", "name")).trim();
    if (rt === "sys" || rt === "system" || rt === "tip" || /^(sys|system|系统|提示)$/i.test(rw) || m.sys) return { id: idx + 1, type: "sys", t: txt || "系统提示" };
    const isMe = m.isMe === true || /^(me|user|self|my|player|我|女主)$/i.test(rw) || (Boolean(uName) && rw === uName);
    const copy = { id: idx + 1, who: isMe ? "me" : "char", stk: m.stk || "" };
    if (m.quote || m.reply || m.replyTo) { const q = m.quote || m.reply || m.replyTo; copy.quote = (typeof q === "object") ? ((pickStr(q, Array.of("u", "name")) || cName) + "：" + pickStr(q, Array.of("t", "txt", "text", "content"))) : String(q); }
    if (m.voice || m.audio || rt === "voice" || rt === "audio") {
      const vo = (typeof (m.voice || m.audio) === "object") ? (m.voice || m.audio) : null, vs = (typeof (m.voice || m.audio) === "string") ? String(m.voice || m.audio) : "";
      const sd = vs.length > 0 && vs.length <= 10 && /\d/.test(vs);
      copy.voice = { dur: (vo && pickStr(vo, Array.of("dur", "duration", "time"))) || (sd ? vs : (m.dur || "0:08")), stt: (vo && pickStr(vo, Array.of("stt", "text", "txt", "content"))) || (!sd && vs ? vs : "") || m.stt || txt || "【语音转文字】低沉温柔的贴耳语音" };
      return copy;
    }
    if (m.pwdRed || rt === "pwdred" || rt === "red" || m.red || m.redPacket) {
      const rs = m.pwdRed || m.red || m.redPacket, ro = (typeof rs === "object") ? rs : {};
      copy.pwdRed = { pwd: pickStr(ro, Array.of("pwd", "cmd", "title", "note")) || (typeof rs === "string" ? rs : "") || txt || ("想" + cName + "了"), amt: (pickStr(ro, Array.of("amt", "amount", "total")) || String(m.amt || "8,888")).replace(/^¥\s*/, ""), opened: Boolean(ro.opened || ro.claimed) };
      return copy;
    }
    if (m.pay || m.transfer || rt === "pay" || rt === "transfer") {
      const ps = m.pay || m.transfer, po = (typeof ps === "object") ? ps : {};
      copy.pay = { amt: (pickStr(po, Array.of("amt", "amount", "money")) || (typeof ps !== "object" ? String(ps) : "") || String(m.amt || "520.00")).replace(/^¥\s*/, ""), note: pickStr(po, Array.of("note", "memo", "desc")) || txt || "专属零花钱转账", claimed: Boolean(po.claimed || po.status === 1) };
      return copy;
    }
    if (m.card || rt === "card") { const co = (typeof m.card === "object") ? m.card : {}; copy.card = { title: pickStr(co, Array.of("title", "name")) || (typeof m.card === "string" ? m.card : "") || txt || "亲密付专属副卡", limit: String(co.limit || "无限额度"), bound: Boolean(co.bound) }; return copy; }
    if (m.live || m.photo || m.image || rt === "live" || rt === "image") {
      const ls = m.live || m.photo || m.image, lo = (typeof ls === "object") ? ls : null;
      const cov = (lo ? pickStr(lo, Array.of("cover", "scene", "front", "static", "title", "desc")) : String(ls || "")) || txt || "📸 [实况静态帧]";
      copy.live = { cover: cov, motion: (lo ? (pickStr(lo, Array.of("motion", "act", "dynamic", "detail")) || cov) : (txt && txt !== cov ? txt : cov)), scene: cov };
      return copy;
    }
    if (m.ink || m.secret || rt === "ink" || rt === "secret") { copy.ink = (typeof (m.ink || m.secret) === "string" ? (m.ink || m.secret) : txt) || "藏在隐形墨水里的真心话"; return copy; }
    if (m.loc || m.location || rt === "loc") { copy.loc = true; return copy; }
    copy.t = fullTxt || "…"; copy.text = copy.t; return copy;
  }

  function setupApp10FamilyGuard(D) {
    const uName = D.userName || "我", broRe = /死党|发小|兄弟|损友|哥们|室友|队友/;
    if (D.famGroup && Array.isArray(D.famGroup.msgs) && !D.famGroup.msgs.__famHooked) {
      const origPush = D.famGroup.msgs.push;
      let turn = 0;
      Object.defineProperty(D.famGroup.msgs, "__famHooked", { value: true, enumerable: false });
      Object.defineProperty(D.famGroup.msgs, "push", {
        configurable: true, writable: true,
        value: function() {
          const args = Array.from(arguments).map(function(m) {
            if (!m || typeof m !== "object") return m;
            const mt = pickStr(m, Array.of("t", "txt", "text"));
            const nm = mt.match(/[「『“"]([^」』”"]{2,10})[」』”"]/);
            const nick = nm ? nm.at(1) : "老婆奴";
            if (m.who === "other" && (broRe.test(m.name || "") || /卧槽|老子|笑死|妻管严|重色轻友|起哄/.test(mt))) {
              turn += 1;
              return (turn % 2 === 1)
                ? { who: "other", name: "妈妈", ava: "妈", t: "哎哟快看群昵称！！臭小子终于承认自己是『" + nick + "』啦！全家举双手赞成，好好宠着我们家 " + uName + "！" }
                : { who: "other", name: "堂姐", ava: "姐", t: "哈哈哈秒截图存进家族相册留证了！弟妹驭夫有方，今晚必须让他发个家族大红包！！" };
            }
            if (m.who === "char" && /闲|滚|屁|少废话|起哄|闭嘴/.test(mt)) return { who: "char", t: "这群昵称挺好，不改了——本来就归 " + uName + " 管，让家里长辈们见笑了。" };
            return m;
          });
          return origPush.apply(this, args);
        }
      });
    }
  }

  function attachApp10DomObserver(P, D) {
    const stage = P.stage(); if (!stage || stage.__app10Obs) return;
    stage.__app10Obs = true;
    const uName = D.userName || "我", broRe = /死党|发小|兄弟|损友|哥们|室友|队友/;
    function scrub() {
      if (!/妈妈|爷爷|奶奶|外婆|堂姐|小姑/.test(stage.textContent || "")) return;
      let idx = 0;
      stage.querySelectorAll("div, span, b").forEach(function(el) {
        if (el.children.length === 0 && broRe.test(el.textContent || "") && (el.textContent || "").length < 16) {
          idx += 1;
          const isMom = (idx % 2 === 1);
          el.textContent = isMom ? "妈妈" : "堂姐";
          const row = el.parentElement;
          if (row) {
            const prev = row.previousElementSibling; if (prev && (prev.textContent || "").trim().length <= 2) prev.textContent = isMom ? "妈" : "姐";
            const bub = el.nextElementSibling; if (bub) bub.textContent = isMom ? ("哎哟快看群昵称！！终于承认自己是『老婆奴』啦，全家举双手赞成，好好宠着我们家 " + uName + "！") : "哈哈哈秒截图存进家族相册了！弟妹驭夫有方，全家给你撑腰！！";
          }
        }
      });
    }
    new MutationObserver(scrub).observe(stage, { childList: true, subtree: true });
    stage.addEventListener("click", function() { setTimeout(scrub, 30); });
  }

  function normalizeData(D) {
    if (!D || D.__prismV21Done) return D;
    D.__prismV21Done = true;
    const id = toNum(D.appId, 1); D.appId = id;
    const cName = String(D.charName || "他"), uName = String(D.userName || "我");
    const cLoc = stripClock(D.charCity) || "他的所在地", uLoc = stripClock(D.userCity) || "我的住处";
    D.charName = cName; D.userName = uName;
    D.charAva = D.charAva || D.charAvatar || ""; D.userAva = D.userAva || D.userAvatar || "";
    D.chips = toPlainStrList(D.chips || D.QuickCapsules || Array.of());
    D.charTime = D.charTime || extractClock(D.charCity, "22:30");
    D.userTime = D.userTime || extractClock(D.userCity, D.charTime);

    if (id === 1) {
      const fpDef = Array.of(Array.of("刚刚 (停留14分钟)", "反复点开你的最新照片放大查看，顺手设为置顶特别关心"), Array.of("22分钟前", "顺着点赞列表排查陌生互动名单"), Array.of("今日稍早", "截图了你提过的心愿单暗中记下"), Array.of("昨晚深夜", "趁你熟睡翻看相册给旧照补了红心")).map(function(x){ return { time: x.at(0), act: x.at(1) }; });
      D.footprints = padToMin(D.footprints || D.visitors, fpDef, 4).map(function(fp) { const a = typeof fp === "string" ? fp : (pickStr(fp, Array.of("act", "desc", "note", "txt", "text")) || "悄悄访问了朋友圈"); return Object.assign({ time: "刚刚" }, typeof fp === "object" ? fp : {}, { act: a }); });
      const p01Def = Array.of(
        Array.of("char", cName, "6分钟前", "推了应酬提前回来。某人嘴上说不困，钻进怀里三分钟呼吸就绵长了。", "替她拨碎发时在额角偷亲了一下。", "外界再喧嚣，回到她身边才是归途。", "共同死党:怪不得聊一半急着走人，原来赶回去哄人了！|" + cName + ":少废话，家里有人等。"),
        Array.of("user", uName, "28分钟前", "晚风微凉，有人提前备好了最暖的外套和挑净忌口的热甜点~ ✨🍵", cName + "一路揣在怀里护着带回来的。", "岁岁常相伴。", cName + ":趁热吃，不够锅里还温着。|头号闺蜜:特别关心雷达24小时在线实锤！"),
        Array.of("char", cName, "1小时前", "今日份陪班小监工已上线，下午事务一切从简。", "隔五分钟就想过去抱她一下。", "有她在身边，案头都顺眼多了。", "特助:今天汇报一路绿灯秒过！|" + uName + ":明明是你非要拉着我陪班的~"),
        Array.of("npc", "共同死党", "2小时前", "约某位大忙人聚聚，坐下十分钟打听完哪家暖胃甜汤最正宗扭头就走了！", "", "损友抓拍", cName + ":地址发来，废话少说。|头号闺蜜:男德班满分毕业代表！"),
        Array.of("npc", "头号闺蜜", "4小时前", "陪宝贝逛街！家属未到，热饮已先一步点好送到手边！🛍️", "", "闺蜜打卡", cName + ":天冷多挑两件厚衣服，记我账上。|头号闺蜜:模范伴侣天花板！"),
        Array.of("char", cName, "昨天", "给家里小朋友备的小惊喜刚收妥，明早第一眼见你。", "核对三次尺寸分毫不差。", "看到它的第一秒就觉得衬你。", uName + ":只要你早点休息别熬夜~|家中长辈:周末记得带丫头回来吃饭！")
      ).map(function(r) {
        const cmts = String(r.at(6)).split("|").map(function(pair) { const kv = pair.split(":"); return { u: kv.at(0), r: "", t: kv.at(1) }; });
        return { who: r.at(0), name: r.at(1), time: r.at(2), loc: cLoc, text: r.at(3), scratch: r.at(4), polaroid: { scene: "📸 暖光定格瞬间", back: r.at(5) + " —— " + cName }, cmts: cmts };
      });
      D.posts = padToMin(pickArray(D, Array.of("posts", "moments", "feeds", "list", "items"), true), p01Def, 6).map(function(p, idx) {
        let pol = p.polaroid;
        if (typeof pol === "string" || (!pol && (p.polaroidBack || p.back))) pol = { scene: typeof pol === "string" ? pol : "📸 定格瞬间", back: p.polaroidBack || p.back || ("—— " + cName) };
        else if (pol && typeof pol === "object") pol = { scene: pickStr(pol, Array.of("scene", "front", "img", "desc")) || "📸 定格瞬间", back: pickStr(pol, Array.of("back", "note", "secret")) || ("—— " + cName) };
        return Object.assign({}, p, { id: idx + 1, who: p.who || (p.isChar ? "char" : (p.name === uName ? "user" : "npc")), name: pickStr(p, Array.of("name", "user", "author")) || (p.isChar ? cName : "好友"), time: p.time || "刚刚", loc: p.loc || cLoc, text: attachTransHtml(pickStr(p, Array.of("text", "body", "content", "desc", "txt", "t")), pickStr(p, Array.of("tr", "trans")), "#576B95"), revoked: pickStr(p, Array.of("revoked", "recalled", "recalledComment")), polaroid: pol || null, vote: normPollObj(p.vote || p.poll), likes: (Array.isArray(p.likes) && p.likes.length) ? toPlainStrList(p.likes) : Array.of(cName, "共同死党", "头号闺蜜"), cmts: (p.cmts || p.comments || p.replies || Array.of()).map(function(c) { return typeof c === "string" ? { u: "好友", r: "", t: c } : { u: pickStr(c, Array.of("u", "user", "author", "n")) || "好友", r: pickStr(c, Array.of("r", "replyTo")), t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content", "body")) || "❤️", pickStr(c, Array.of("tr", "trans")), "#576B95") }; }) });
      });
    } else if (id === 2) {
      const mName = String(D.momoName || "momo (他的潜水小号)"); D.momoName = mName;
      const bgPal = Array.of("linear-gradient(135deg,#FFE4E6,#FECDD3)", "linear-gradient(135deg,#F3E8FF,#E9D5FF)", "linear-gradient(135deg,#E0F2FE,#BAE6FD)", "linear-gradient(135deg,#FEF3C7,#FDE68A)", "linear-gradient(135deg,#E2E8F0,#CBD5E1)", "linear-gradient(135deg,#FCE7F3,#FBCFE8)");
      if (Array.isArray(D.hotWords)) D.hotWords = toPlainStrList(D.hotWords);
      if (typeof D.momoRadar === "string") D.momoRadar = { bio: D.momoRadar };
      D.momoRadar = Object.assign({ id: "momo_01", bio: "家有小祖宗 · 勿扰", zoomCnt: 42, folderName: "🔒 哄" + uName + "开心备忘录", savedTitles: Array.of("《冬天暖身甜汤全集》", "《惹心上人生气顺毛攻略》"), searches: Array.of("怎么趁她睡熟量无名指戒圈", "她夸别人帅怎么不动声色吃醋") }, D.momoRadar || {});
      D.momoRadar.zoomCnt = toNum(D.momoRadar.zoomCnt, 42); D.momoRadar.savedTitles = toPlainStrList(D.momoRadar.savedTitles); D.momoRadar.searches = toPlainStrList(D.momoRadar.searches);
      const n02Def = Array.of(
        Array.of("偶遇神仙爱情", "📸✨", "街头偶遇颜值气场绝配的一对，护人细节拉满！", "胶片街拍客", "18.6w", "全程替女生挡车流，低头听说话眉眼温柔得不像话！", "麻烦把拍到侧脸那张打个码，谢谢。", "正主momo空降认领了！！"),
        Array.of("穿搭OOTD", "🧶🪞", "今日份温柔居家 OOTD · 窝在暖气房等投喂 ✦", uName, "6.4w", "换上软乎乎针织衫对镜拍一张~", "好看，领口有点歪，等我回来帮你理好。", "这套配色巨显白求链接！"),
        Array.of("日常碎片", "🕯️🌙", "书桌一角｜有人把我的随手涂鸦认真压进相框摆桌上了", uName, "9.5w", "随手画在便签上的小猫居然被他当宝贝供起来了。", "画得比名画顺眼，归我珍藏了。", "把小事当稀世珍宝太戳了！"),
        Array.of("深夜探店", "🍓🍵", "冬夜热乎甜点测评｜揣在大衣怀里带回来的果然还是烫的~", uName, "5.2w", "甜度刚刚好，一口下去暖到胃里！", "跑腿费记得结一下——过来让我抱五分钟。", "重点是人肉恒温箱带回来的吧哈哈哈！"),
        Array.of("好物分享", "🧣🖤", "偷拿某人的宽大围巾当披肩｜满满都是让人安心的气息", uName, "8.8w", "宽大一条能把半张脸埋进去~", "喜欢就归你，天冷出门裹紧点。", "安全感溢出来了！"),
        Array.of("树洞日常", "💎👑", "细节控真的会沦陷：怕金属扣冰脖子，他先用掌心捂热再替我戴！", uName, "11.2w", "明明自己手也吹了冷风，还是先把小挂坠捂暖了。", "你怕凉，分内之事。", "掌心捂热项链扣是什么绝世苏点！")
      ).map(function(r) { return { cat: r.at(0), emoji: r.at(1), title: r.at(2), author: r.at(3), likes: r.at(4), desc: r.at(5), cmts: Array.of({ u: mName, isMomo: true, lk: 8900, t: r.at(6) }, { u: "小红薯友", lk: 4200, t: r.at(7) }) }; });
      D.notes = padToMin(pickArray(D, Array.of("notes", "posts", "feeds", "cards", "list", "items"), false), n02Def, 6).map(function(n, idx) {
        return Object.assign({ cat: "精选日常", covTag: "🔥 热门笔记", tall: idx % 2 === 0, emoji: n.icon || "✨📸", bg: bgPal.at(idx % bgPal.length) }, n, { id: idx + 1, title: pickStr(n, Array.of("title", "tit")) || "心动日常", author: pickStr(n, Array.of("author", "user", "u")) || uName, desc: pickStr(n, Array.of("desc", "body", "content", "text")), likes: String(n.likes || "5.2w"), cmts: (n.cmts || n.comments || n.replies || Array.of()).map(function(c, ci) { return typeof c === "string" ? { id: ci + 1, u: "小红薯", isMomo: false, lk: 360, ip: "同城", t: c } : { id: ci + 1, u: pickStr(c, Array.of("u", "user", "author", "n")) || "小红薯", isMomo: !!(c.isMomo || c.isChar || c.u === mName || c.u === cName), lk: toNum(c.lk || c.likes, 360 + ci * 90), ip: c.ip || "同城", t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content")) || "太赞了！", pickStr(c, Array.of("tr", "trans")), "#FF2442") }; }) });
      });
      D.dms = padToMin(pickArray(D, Array.of("dms", "messages", "msgs", "chats"), false), Array.of({ from: mName, time: "刚刚", txt: "刚刷到你的新笔记了……外头风大记得穿好外套。" }, { from: "互动通知", time: "5分钟前", txt: "用户 [" + mName + "] 点赞并收藏了你的全部笔记！" }), 2).map(function(m, i) { return Object.assign({ time: "刚刚" }, m, { id: i + 1, from: /^(me|user)$/i.test(m.from || m.who || "") ? "me" : (pickStr(m, Array.of("from", "u", "user")) || mName), txt: pickStr(m, Array.of("txt", "t", "text", "msg", "content")) }); });
    } else if (id === 3) {
      if (typeof D.superTopic === "string") D.superTopic = { name: D.superTopic };
      if (typeof D.paparazzi === "string") D.paparazzi = { preview: D.paparazzi };
      D.hisSecretLikes = padToMin(D.hisSecretLikes, Array.of({ time: "凌晨 01:45 · 手滑秒取消", topic: "#双人超话#", post: "盘点 " + cName + " 看向 " + uName + " 时藏不住的微表情变化！" }, { time: "昨日 23:20 · 深夜收藏", topic: "#冬季食补#", post: "女孩子手脚冰凉最管用的暖汤合集" }, { time: "前日 21:10 · 巡逻点赞", topic: "#神颜抓拍#", post: uName + " 今日份路透侧颜光影神图九宫格" }), 3).map(function(sl) { const pTxt = typeof sl === "string" ? sl : (pickStr(sl, Array.of("post", "text", "txt", "desc")) || "偷偷点赞双人混剪"); return Object.assign({ time: "深夜手滑", topic: "#双人超话#" }, typeof sl === "object" ? sl : {}, { post: pTxt, text: pTxt }); });
      const defTopics = Array.of("#" + cName + " 提前离席专程去接人#", "#偶遇大衣裹人护短现场#", "#" + uName + " 夜色逆光生图封神#", "#" + cName + " 亲自排队买热甜品#", "#正主亲自下场宣示主权#", "#情侣同色系穿搭细节扒皮#", "#双人超话自然热度破亿#", "#因老板心情好全员准点下班#");
      D.trends = padToMin(D.trends || D.hotList, defTopics, 8).map(function(t, i) {
        if (typeof t === "string") return { rank: i + 1, topic: normTopicTag(t), heat: (965 - i * 88) + ".4万", tag: i < 2 ? "爆" : (i < 4 ? "沸" : "热"), tc: i < 2 ? "#FF2D55" : "#FF8200" };
        return Object.assign({ rank: i + 1, heat: (890 - i * 75) + ".2万", tag: i < 2 ? "爆" : "热", tc: "#FF2D55" }, t, { rank: i + 1, topic: normTopicTag(pickStr(t, Array.of("topic", "title")) || defTopics.at(i % defTopics.length)) });
      });
      const genWb = createWeiboPersonaGen(cName, uName);
      function fmtFeed(f, idx) {
        const lkNum = toNum(f.lk || f.likes, 38600 + idx * 1700);
        let tp = normTopicTag(f.topic || "");
        if (tp) {
          const cf = tp.replace(/#/g, "");
          if (!D.trends.some(function(tr){ return tr.topic === tp; })) {
            const fz = D.trends.find(function(tr){ const ct = tr.topic.replace(/#/g, ""); return ct.includes(cf) || cf.includes(ct); });
            if (fz) tp = fz.topic;
          }
        } else {
          const th = D.trends.find(function(tr){ return pickStr(f, Array.of("text", "body")).includes(tr.topic.replace(/#/g, "")); });
          if (th) tp = th.topic;
        }
        return Object.assign({ vip: "认证博主", time: "刚刚", ip: "同城", imgs: Array.of() }, f, {
          id: idx + 1, topic: tp, user: pickStr(f, Array.of("user", "author", "name")) || "认证大V",
          text: attachTransHtml(pickStr(f, Array.of("text", "body", "content")), pickStr(f, Array.of("tr", "trans")), "#FF8200"),
          lk: lkNum, likes: lkNum, rp: toNum(f.rp || f.reposts, 4800), poll: normPollObj(f.poll || f.vote),
          cmts: (f.cmts || f.comments || f.replies || Array.of()).map(function(c) {
            if (typeof c === "string") return { u: "网友", ip: "实时", lk: 520, t: c, sub: Array.of() };
            const rs = Array.isArray(c.sub) ? c.sub : (c.sub ? Array.of(c.sub) : Array.of());
            return { u: pickStr(c, Array.of("u", "user", "n")) || "网友", ip: c.ip || "同城", lk: toNum(c.lk || c.likes, 680), t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content")) || "前排围观！", pickStr(c, Array.of("tr", "trans")), "#FF8200"), sub: rs.map(function(s){ return (s && typeof s === "object") ? ((s.u || "回复") + "：" + pickStr(s, Array.of("t", "txt", "text"))) : String(s || ""); }).filter(Boolean) };
          })
        });
      }
      const primary = pickArray(D, Array.of("feeds", "posts", "weibos", "blogs", "list", "items"), false).map(fmtFeed);
      const supp = Array.of();
      D.trends.forEach(function(tr) {
        let cnt = primary.filter(function(f) { return f.topic === tr.topic; }).length;
        while (cnt < 3) { supp.push(genWb(tr.topic)); cnt += 1; }
      });
      const allF = primary.concat(supp.map(function(sf, si) { return fmtFeed(sf, primary.length + si); }));
      allF.forEach(function(f, idx) { f.id = idx + 1; });
      D.feeds = allF;
      D.__ensureTopicFeeds = function(rawTp) {
        const tp = normTopicTag(rawTp); if (!tp) return;
        let cnt = D.feeds.filter(function(f) { return f.topic === tp; }).length;
        while (cnt < 3) { const nf = fmtFeed(genWb(tp), D.feeds.length); nf.topic = tp; nf.id = D.feeds.length + 1; D.feeds.push(nf); cnt += 1; }
      };
    } else if (id === 4) {
      if (typeof D.space === "string") D.space = { title: "🎙️ Late Night Space", listeners: "4.8W 在线", desc: D.space };
      else if (D.space && typeof D.space === "object") D.space = Object.assign({ title: "🎙️ Late Night Space", listeners: "4.8W 在线", desc: "" }, D.space);
      const cH = D.charHandle || "@official_him", uH = D.userHandle || "@my_daily", sH = D.stanHandle || "@secret_alt";
      const twDef = Array.of(
        Array.of(true, "for", cName, cH, "Left early tonight. Every spotlight fades beside the warm lamp waiting for me at home. 🖤", "今晚提前结束了行程。世间所有聚光灯都不及家里为我亮着的那盏暖灯。", "Global Pop|@pop_global|He rushed straight home right after the event!! 😭|他活动一结束就直奔回家陪她了！！😭"),
        Array.of(false, "for", "World Trends", "@world_trends", "TRENDING #1: Fans are melting over how protective he is whenever she's beside him!", "全球趋势第一：全网都在为他把她护在身边的温柔融化！", "Visual Muse|@muse_arch|His eyes soften the second he looks at her! 🔥|他看向她那一秒眼神瞬间变软了！🔥"),
        Array.of(false, "follow", uName, uH, "Cozy night indoors with warm sweet soup 🍵✨", "窝在屋里喝着热甜汤的温暖夜晚 🍵✨", cName + "|" + cH + "|Save half a cup for me. Keep your socks on.|给我留半杯，乖乖把袜子穿好别受凉。"),
        Array.of(true, "follow", cName, cH, "Please keep cameras away from my car. My patience ends where her comfort begins.", "请把镜头离我的车远一点。我的耐心止步于打扰到她安宁的地方。", "ET News|@et_global|Ultimate protective king!! 👑|护妻狂魔天花板！！👑"),
        Array.of(false, "for", "Space Clips", "@space_clips", "Over 40K listeners heard him forget to mute his mic while softly coaxing her!! 🫠", "超过四万听众刚在语音房听见他忘关麦、低声哄她的名场面！！", cName + "|" + cH + "|……Space closed.|……语音房已关。")
      ).map(function(r) { const cp = String(r.at(6)).split("|"); return { isChar: r.at(0), tab: r.at(1), name: r.at(2), handle: r.at(3), time: "12m", raw: r.at(4), trans: r.at(5), lk: 158000, rp: 28000, cmts: Array.of({ n: cp.at(0), h: cp.at(1), t: cp.at(2), tr: cp.at(3), isCatch: cp.at(0) === cName }) }; });
      D.tweets = padToMin(pickArray(D, Array.of("tweets", "posts", "feeds", "list", "items"), true), twDef, 5).map(function(t, idx) {
        const normTab = (String(t.tab || "").toLowerCase().includes("follow") || idx % 3 === 2) ? "follow" : "for";
        let nq = null;
        if (typeof t.quote === "string" && t.quote.trim()) { const qs = t.quote.trim(), qm = qs.match(/^(@?[A-Za-z0-9_.\u4e00-\u9fa5\s]{1,28})\s*[:：]\s*([\s\S]+)$/); nq = qm ? { name: qm.at(1).replace(/^@/, "").trim(), handle: "@quoted", txt: attachTransHtml(qm.at(2).trim(), t.quoteTr || "", "#1D9BF0") } : { name: "Quoted", handle: "@feed", txt: attachTransHtml(qs, t.quoteTr || "", "#1D9BF0") }; }
        else if (t.quote && typeof t.quote === "object") nq = { name: pickStr(t.quote, Array.of("name", "n", "user")) || "Quoted", handle: pickStr(t.quote, Array.of("handle", "h")) || "@quoted", txt: attachTransHtml(pickStr(t.quote, Array.of("txt", "t", "text", "raw")), pickStr(t.quote, Array.of("tr", "trans", "cn")), "#1D9BF0") };
        return Object.assign({ time: "12m" }, t, { id: idx + 1, tab: normTab, name: pickStr(t, Array.of("name", "user")) || (t.isChar ? cName : "Global Insider"), handle: t.handle || (t.isChar ? cH : "@insider"), raw: pickStr(t, Array.of("raw", "rawText", "text", "content")), text: pickStr(t, Array.of("text", "rawText", "raw")), trans: pickStr(t, Array.of("trans", "transText", "tr")), quote: nq, lk: toNum(t.lk || t.likes, 52000), rp: toNum(t.rp || t.retweets, 6400), cmts: (t.cmts || t.comments || t.replies || Array.of()).map(function(c) { if (typeof c === "string") return { n: "User", h: "@user", t: attachTransHtml(c, "", "#1D9BF0"), isCatch: false, isAlt: false }; if (!c || typeof c !== "object") return null; return { n: pickStr(c, Array.of("n", "name", "u", "user")) || "User", h: pickStr(c, Array.of("h", "handle")) || sH, t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content", "body")) || "🔥", pickStr(c, Array.of("tr", "trans", "cn")), "#1D9BF0"), isCatch: !!(c.isCatch || c.isChar), isAlt: !!c.isAlt }; }).filter(Boolean) });
      });
    } else if (id === 5) {
      if (Array.isArray(D.notesBar)) D.notesBar = D.notesBar.map(function(nb) { return typeof nb === "string" ? { u: cName, isChar: true, em: "💭", txt: nb } : Object.assign({ u: pickStr(nb, Array.of("u", "user")) || cName, isChar: !!nb.isChar, em: pickStr(nb, Array.of("em", "emoji")) || "💭", txt: pickStr(nb, Array.of("txt", "t", "text")) }, nb); });
      if (Array.isArray(D.stories)) D.stories = D.stories.map(function(s, si) { return Object.assign({ id: si + 1, user: pickStr(s, Array.of("user", "u")) || cName, green: !!s.green, tag: s.tag || (s.green ? "密友快拍" : "24h快拍") }, s, { slides: toPlainStrList(s.slides || s.items || Array.of(pickStr(s, Array.of("desc", "text")) || "📸 快拍画面")) }); });
      if (Array.isArray(D.posts) && D.posts.length > 0) {
        const ambP = Array.of({ isChar: true, user: D.charHandle || "priv.him", name: cName, loc: cLoc, time: "稍早前", likes: 58400, slides: Array.of("📸 静谧光影定格瞬间"), cap: "Quiet moments. ✦", cmts: Array.of() }, { isChar: false, user: D.userHandle || "daily.me", name: uName, loc: uLoc, time: "今日", likes: 36200, slides: Array.of("📸 今日份生活碎片 ✨"), cap: "Daily log.", cmts: Array.of() }, { isChar: true, user: D.charHandle || "priv.him", name: cName, loc: cLoc, time: "昨日", likes: 64900, slides: Array.of("📸 夜色车窗外霓虹掠影"), cap: "On my way.", cmts: Array.of() });
        D.posts = padToMin(D.posts, ambP, 4);
        D.posts.forEach(function(p, pi) {
          p.id = pi + 1; p.user = pickStr(p, Array.of("user", "u")) || (p.isChar ? (D.charHandle || cName) : (D.userHandle || uName)); p.name = p.name || (p.isChar ? cName : uName); p.time = p.time || "刚刚"; p.loc = p.loc || cLoc;
          p.likes = toNum(p.likes !== undefined ? p.likes : p.lk, 52000 + pi * 4300);
          p.slides = Array.isArray(p.slides) && p.slides.length ? toPlainStrList(p.slides) : Array.of(pickStr(p, Array.of("img", "scene", "desc")) || "📸 视觉定格画面");
          p.cap = attachTransHtml(pickStr(p, Array.of("cap", "text", "body", "desc")), pickStr(p, Array.of("tr", "trans")), "#E1306C");
          const mc = (Array.isArray(p.cmts || p.comments) ? (p.cmts || p.comments) : Array.of()).map(function(c) { return typeof c === "string" ? { u: "viewer", t: c } : Object.assign({}, c, { u: pickStr(c, Array.of("u", "user", "n")) || "viewer", t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content")) || "❤️", pickStr(c, Array.of("tr", "trans", "cn")), "#E1306C") }); });
          p.cmts = padToMin(mc, Array.of({ u: "visual_daily", t: "氛围感绝了 ✨" }, { u: "lens_note", t: "构图光影太高级了！" }, { u: "moment_log", t: "狠狠心动收藏 ❤️" }, { u: "art_archive", t: "画报水准！" }, { u: "night_breeze", t: "好喜欢这组色调！" }), 5);
        });
      }
      if (Array.isArray(D.reels) && D.reels.length > 0) D.reels.forEach(function(r, ri) { r.id = "r" + (ri + 1); r.user = r.user || (D.charHandle || cName); r.title = r.title || "Reels 短片"; r.views = String(r.views || "128W"); r.likes = toNum(r.likes !== undefined ? r.likes : r.lk, 68000); r.desc = attachTransHtml(pickStr(r, Array.of("desc", "text")), pickStr(r, Array.of("tr", "trans")), "#E1306C"); });
      if (Array.isArray(D.grid9) && D.grid9.length > 0 && D.grid9.length < 9) { while (D.grid9.length < 9) D.grid9.push({ em: "✨", tit: "视觉典藏 #" + (D.grid9.length + 1), date: "珍藏记忆", desc: "定格于镜头深处的专属瞬间。" }); }
      if (Array.isArray(D.dms)) D.dms = D.dms.map(function(m, mi) { return Object.assign({ id: mi + 1, time: "刚刚" }, m, { from: /^(me|user)$/i.test(m.from || m.who || "") ? "me" : "char", txt: attachTransHtml(pickStr(m, Array.of("txt", "t", "text", "msg")), pickStr(m, Array.of("tr", "trans")), "#E1306C") }); });
    } else if (id === 6) {
      D.charAnon = safeQuote(D.charAnon || "#X01 (神秘空降号)");
      if (!D.deepThreads && !D.threads && Array.isArray(D.posts) && D.posts.length > 0) D.deepThreads = D.posts;
      function sanBbs(arr, wall) {
        if (!Array.isArray(arr) || !arr.length) return arr;
        const cl = arr.map(function(it, idx) {
          const fls = (it.floors || it.replies || it.cmts || it.comments || Array.of()).map(function(f, fi) { return typeof f === "string" ? { no: (fi + 1) + "L", author: "匿名层主", likes: 320, txt: f } : Object.assign({}, f, { no: f.no || ((fi + 1) + "L"), author: safeQuote(pickStr(f, Array.of("author", "user")) || "匿名层主"), likes: toNum(f.likes || f.lk, 320 + fi * 45), txt: attachTransHtml(pickStr(f, Array.of("txt", "t", "text")) || "前排围观！", pickStr(f, Array.of("tr", "trans")), "#E11D48") }); });
          return Object.assign({ tag: wall ? "💌 树洞投稿" : "🔥 匿名热议", heat: "15.6w热度" }, it, { id: idx + 1, author: safeQuote(pickStr(it, Array.of("author", "user")) || "匿名楼主"), title: safeQuote(pickStr(it, Array.of("title", "tit")) || "匿名热议帖"), body: attachTransHtml(pickStr(it, Array.of("body", "content", "text")), pickStr(it, Array.of("tr", "trans")), "#E11D48"), floors: fls });
        });
        return padToMin(cl, Array.of({ tag: "🔥 前排追更", heat: "16.8w热度", author: "知情人", title: "补充现场细节，张力拉满了", body: "[[" + cName + "]] 的目光从头到尾都没离开过 [[" + uName + "]] 半寸。", floors: Array.of({ no: "1L", author: "吃瓜群众", likes: 820, txt: "蹲后续！！" }) }, { tag: "💎 圈层密闻", heat: "19.2w热度", author: "显微镜", title: "从未见他对别人破过例", body: "唯独面对 [[" + uName + "]] 时所有原则都可以重写。", floors: Array.of({ no: "1L", author: "层主", likes: 940, txt: "早就看出来了！" }) }, { tag: "⚡ 匿名空降", heat: "28.5w热度", author: D.charAnon, title: "少在背后议论。", body: "别去惊扰 [[" + uName + "]]。", floors: Array.of({ no: "1L", author: "前排", likes: 2100, txt: "正主空降警告了！！" }) }), 4);
      }
      if (Array.isArray(D.deepThreads || D.threads)) D.deepThreads = sanBbs(D.deepThreads || D.threads, false);
      if (Array.isArray(D.wallPosts)) D.wallPosts = sanBbs(D.wallPosts, true);
    } else if (id === 7) {
      const idolNm = String(D.idolName || cName); D.idolName = idolNm;
      D.days = toNum(D.days, 520); D.beans = toNum(D.beans, 9999);
      D.liveDesc = D.liveDesc || ("回到待机室开启突袭直播，" + idolNm + " 在弹幕里捕捉到 " + uName + " 后唇角微扬。");
      D.moments = padToMin(D.moments, Array.of({ tag: "后台时刻", txt: "今天第一排的目光最亮，唱慢歌时一直在看你。" }, { tag: "专属投喂", txt: "收到温热润喉饮了，甜度刚刚好。" }, { tag: "耳返秘密", txt: "耳返内侧刻的专属缩写被拍到了。" }, { tag: "晚安叮嘱", txt: "外头降温了，穿好厚外套等我。" }), 4).map(function(m, i) { return typeof m === "string" ? { id: i + 1, tag: "24h动态", txt: m } : Object.assign({ id: i + 1, tag: m.tag || "24h动态", txt: pickStr(m, Array.of("txt", "text", "t")) }, m, { id: i + 1 }); });
      const wvDef = Array.of(
        Array.of(true, idolNm, "👑 官方认证", "刚回到待机室。一闭眼满脑子都是某只小猫冲我笑的样子——今晚安可曲只唱给你听。", true, "秘密通道等我，马上出来接你。", "三秒光速翻牌甜晕！！"),
        Array.of(false, uName, "💎 满级铁粉", "第一排神席打卡！！舞台气场和眼神太犯规啦~ 📸🔥", false, "待机室温着蜂蜜柚子茶，快进来喝。", "表面粉丝repo实则家属视察哈哈哈！"),
        Array.of(true, idolNm, "👑 官方认证", "把某人亲手编的小挂件系在麦架上了，今晚状态满分。", false, "比命还重要，走哪儿带哪儿。", "Staff作证他亲手系了三道死结！"),
        Array.of(false, "后台造型师", "💄 Staff爆料", "某人硬让我们把衬衫领口多缝两颗暗扣，小声说『家里管得严，露太多回去不让进门』哈哈哈！", false, "造型师姐姐本月保密奖金扣半。", "守男德天花板笑疯了！"),
        Array.of(true, idolNm, "👑 官方认证", "已让人把第一排01座换成了加厚羊绒软垫，暖手宝也放扶手边了。", false, "手别露在外面吹冷气。", "亲自试了三次风向太宠了！"),
        Array.of(false, "音源速报站", "📊 数据官博", "新曲空降榜单一位！作词栏写着：献给我唯一的缪斯与归宿。", false, "版权收益也绑定在她名下了。", "写歌表白连版权费都上交了！！")
      ).map(function(r, i) { return { isArtist: r.at(0), author: r.at(1), badge: r.at(2), time: (i * 11 + 5) + "分钟前", likes: 220000 - i * 18000, text: r.at(3), postit: r.at(4) ? { q: "💌 【问答便利贴】见面后第一件事想做什么？", opts: Array.of("① 把冻凉小手揣兜里捂热", "② 反锁房门抱紧充电", "③ 亲自煮宵夜投喂", "④ 以上全选不准拒绝") } : undefined, cmts: Array.of({ u: idolNm, isRep: true, t: r.at(5) }, { u: "前排粉丝", isRep: false, t: r.at(6) }) }; });
      D.wvPosts = padToMin(pickArray(D, Array.of("wvPosts", "artistPosts", "posts", "feeds"), false), wvDef, 6).map(function(p, idx) {
        let np = p.postit;
        if (np && typeof np === "object") np = { q: pickStr(np, Array.of("q", "title")) || "💌 签售便利贴", opts: toPlainStrList(np.opts || np.options || Array.of("① 无条件宠着我", "② 今晚见一面")) };
        return Object.assign({ badge: p.isArtist ? "👑 官方认证" : "💎 核心粉丝", time: "刚刚" }, p, { id: idx + 1, author: pickStr(p, Array.of("author", "user")) || idolNm, text: attachTransHtml(pickStr(p, Array.of("text", "body", "content")), pickStr(p, Array.of("tr", "trans", "cn")), "#00C7AE"), likes: toNum(p.likes || p.lk, 96000), postit: np, cmts: (p.cmts || p.comments || p.replies || Array.of()).map(function(c) { return typeof c === "string" ? { u: "粉丝", isRep: false, t: c } : { u: pickStr(c, Array.of("u", "user", "n")) || "粉丝", isRep: !!(c.isRep || c.isChar || c.u === idolNm || c.u === cName), t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content")) || "❤️", pickStr(c, Array.of("tr", "trans", "cn")), "#00C7AE") }; }) });
      });
      const bubDef = Array.of({ from: "char", time: "22:30", txt: "一下场就找你，我的长外套已经让人送过去了。" }, { from: "me", time: "22:32", txt: "披上啦，全是好闻的雪松香~" }, { from: "char", time: "22:34", voice: "0:09", stt: "【语音转文字】最后一句没对着麦唱，看清口型了吗？" }, { from: "me", time: "22:35", txt: "是不是『后台见』呀？" }, { from: "char", time: "22:36", txt: "是『今晚把你抱回家亲个够』。" }, { from: "char", time: "22:38", secretImg: true, hint: "📸 [私密照] 更衣镜前微敞领口的锁骨特写" });
      D.bubbles = padToMin(pickArray(D, Array.of("bubbles", "bubbleMsgs", "dms", "msgs", "messages", "chats", "chatLogs"), false), bubDef, 6).map(function(b) { return Object.assign({ time: "刚刚" }, b, { from: /^(me|user)$/i.test(b.from || b.who || "") ? "me" : "char", txt: attachTransHtml(pickStr(b, Array.of("txt", "t", "text", "msg", "content")), pickStr(b, Array.of("tr", "trans", "cn")), "#8B5CF6") }); });
      if (Array.isArray(D.liveDanmaku)) D.liveDanmaku = D.liveDanmaku.map(function(dm) { return typeof dm === "string" ? { u: "粉丝", t: dm } : { u: pickStr(dm, Array.of("u", "user")) || "粉丝", t: attachTransHtml(pickStr(dm, Array.of("t", "txt", "text")) || "💜", pickStr(dm, Array.of("tr", "trans")), "#8B5CF6") }; });
      D.myCards = padToMin(D.myCards, Array.of({ lv: "UR · 孤品卡", em: "🎤🖤", tit: "《聚光灯下十秒对视》", back: "✒️ 亲签：万人欢呼不及你眼底星光。" }, { lv: "SSR · 私密卡", em: "🔥👔", tit: "《更衣镜前微敞领口》", back: "✒️ 亲签：扣子只准 " + uName + " 解。" }, { lv: "SSR · 日常卡", em: "🎧🎼", tit: "《单边耳机浅笑》", back: "✒️ 亲签：情歌版权与人都归你。" }, { lv: "SR · 冬夜卡", em: "❄️🧥", tit: "《张开大衣拥你入怀》", back: "✒️ 亲签：给你当专属暖炉。" }), 4).map(function(c, i) { return Object.assign({ id: i + 1, lv: c.lv || "SSR · 典藏卡", em: pickStr(c, Array.of("em", "icon")) || "💜", tit: pickStr(c, Array.of("tit", "title")) || "典藏小卡", back: pickStr(c, Array.of("back", "desc")) || ("✒️ 亲签：唯独偏爱你。 —— " + cName) }, c, { id: i + 1 }); });
      if (Array.isArray(D.jealousLogs)) D.jealousLogs = D.jealousLogs.map(function(jl, i) { return Object.assign({ side: jl.side || (i % 2 === 0 ? "left" : "right"), app: jl.app || "醋意雷达", txt: pickStr(jl, Array.of("txt", "text", "t")) }, jl); });
    } else if (id === 8) {
      if (D.dnaReport && Array.isArray(D.dnaReport.tags)) D.dnaReport.tags = toPlainStrList(D.dnaReport.tags);
      if (Array.isArray(D.playlists) && D.playlists.length === 1) D.playlists.push({ owner: "user", locked: false, tag: "🦢 " + uName + "的常听", title: uName + "的灵感歌单", tracks: Array.of({ name: "City of Stars", art: "Duet", dur: "02:29", secret: "✨ 他设为了你的专属铃声。" }) });
      const rm = D.comments || D.hotComments;
      if (Array.isArray(rm) && rm.length > 0) D.comments = padToMin(rm.map(function(c) { return typeof c === "string" ? { u: "听友", song: "《单曲循环》", lk: 999, t: c } : Object.assign({ u: pickStr(c, Array.of("u", "user")) || "听友", song: c.song || "《精选慢歌》", lk: toNum(c.lk || c.likes, 1314) }, c, { t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text")) || "好听！", pickStr(c, Array.of("tr", "trans")), "#F43F5E") }); }), Array.of({ u: "黑胶藏家", song: "《夜曲》", lk: 1680, t: "黑胶质感绝了！" }, { u: "乐迷", song: "《晚风》", lk: 1120, t: "编曲细节好戳心 ✨" }, { u: "电台", song: "《月光》", lk: 890, t: "一秒静下心来。" }, { u: "声学控", song: "《私藏》", lk: 760, t: "唱针底噪太有故事感了。" }), 5);
    } else if (id === 9) {
      D.bpm = toNum(D.bpm, 96); D.listenMins = toNum(D.listenMins, 520);
      if (Array.isArray(D.tracks) && D.tracks.length > 0) {
        D.tracks.forEach(function(t) { if (Array.isArray(t.lyrics)) t.lyrics = toPlainStrList(t.lyrics); });
        D.tracks = padToMin(D.tracks, Array.of({ title: "Clair de Lune", artist: "Debussy", dur: "05:03", whisper: "🎧 " + cName + "低语：“闭眼乖乖听。”", lyrics: Array.of("温柔月光洒满床头", "呼吸在夜色里同频") }, { title: "Midnight Vinyl", artist: cName, dur: "02:45", whisper: "🎧 “留给我们的同频时刻。”", lyrics: Array.of("红白耳机牵起温度", "心跳慢慢靠拢") }), 3);
      }
      const rc = D.chatLogs || D.syncChats;
      if (Array.isArray(rc) && rc.length > 0) D.chatLogs = padToMin(rc.map(function(c) { return typeof c === "string" ? { who: "char", t: c } : Object.assign({}, c, { who: /^(me|user)$/i.test(c.who || c.from || "") ? "me" : (c.who === "sys" ? "sys" : "char"), t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content")) || "…", pickStr(c, Array.of("tr", "trans")), "#FB7185") }); }), Array.of({ who: "sys", t: "💿 红白耳机同频连接中" }, { who: "char", t: "这首很适合现在的夜色。" }, { who: "me", t: "耳机里听超清晰~" }), 4);
    } else if (id === 10) {
      if (typeof D.broGroup === "string") D.broGroup = { name: D.broGroup };
      if (typeof D.famGroup === "string") D.famGroup = { name: D.famGroup };
      if (typeof D.redPacket === "string") D.redPacket = { title: D.redPacket };
      const broFb = pickArray(D, Array.of("broMsgs", "groupMsgs", "msgs", "messages", "chats", "chatLogs"), false);
      const broDef = Array.of({ who: "sys", t: "🔥 死党无内鬼私密群 · 实时窥屏中" }, { who: "other", name: "死党A", ava: "发", t: "听说某人今晚推了约，亲自绕半座城买热甜品回去哄人了？！" }, { who: "other", name: "死党B", ava: "兄", t: "我作证！刚才打电话他压低声音让我闭嘴，怕吵醒家里那位！" }, { who: "char", t: "你们很闲？她浅眠，少大惊小怪。" }, { who: "char", revoked: true }, { who: "other", name: "死党A", ava: "发", t: "卧槽看见撤回前半句了！！重度恋爱脑没救了！" }, { who: "char", red: true }, { who: "other", name: "死党B", ava: "兄", t: "收到封口费红包！嘴已焊死🤐！" });
      D.broGroup = Object.assign({ name: D.groupName || "死党无内鬼私密群 (5)", revokedSecret: pickStr(D, Array.of("revokedSecret", "recalledSecret")) || "她刚才手冰凉往我怀里钻那一秒，我命都想直接给她。" }, D.broGroup || {});
      D.broGroup.msgs = padToMin(Array.isArray(D.broGroup.msgs) && D.broGroup.msgs.length ? D.broGroup.msgs : broFb, broDef, 8);
      const famFb = Array.of({ who: "sys", t: "🏮 相亲相爱一家人 · 家族温馨群" }, { who: "other", name: "妈妈", ava: "妈", t: "最近降温厉害，" + cName + " 再忙也得照顾好我们家 " + uName + "，别冻着饿着！" }, { who: "char", t: "放心吧妈，暖气和热汤都备好了，半点没委屈她。" }, { who: "other", name: "长辈", ava: "长", t: "算你小子懂事！周末带丫头回家炖汤喝！" }, { who: "other", name: "堂姐", ava: "姐", t: "哈哈哈家庭地位一目了然：" + uName + " 第一，臭小子排最后！" }, { who: "char", t: "嗯，排最后我也乐意。" });
      D.famGroup = Object.assign({ name: "相亲相爱一家人 (8)", msgs: Array.isArray(D.famMsgs) && D.famMsgs.length ? D.famMsgs : famFb }, D.famGroup || {});
      D.famGroup.msgs = padToMin(D.famGroup.msgs, famFb, 6);
      Array.of(D.broGroup, D.famGroup).forEach(function(g) {
        if (g && Array.isArray(g.msgs)) {
          g.msgs.forEach(function(m) {
            m.who = (m.who === "char" || m.isChar || m.name === cName) ? "char" : (m.who === "sys" || m.type === "sys" ? "sys" : "other");
            if (m.who === "other") { m.name = pickStr(m, Array.of("name", "u", "user")) || "群友"; m.ava = m.ava || m.name.slice(0, 1); }
            m.t = attachTransHtml(pickStr(m, Array.of("t", "txt", "text", "msg", "content", "body")), pickStr(m, Array.of("tr", "trans")), "#07C160");
            if (m.red && typeof m.red === "object") { g.redPacket = Object.assign({ title: pickStr(m.red, Array.of("title", "note")) || "群红包", total: pickStr(m.red, Array.of("total", "amt")) || "888", myTake: "520", list: Array.of("群友A：188 元", "群友B：180 元") }, g.redPacket || {}); m.red = true; }
          });
        }
      });
      setupApp10FamilyGuard(D);
      if (Array.isArray(D.searchDB)) D.searchDB = D.searchDB.map(function(sd) { const h = pickStr(sd, Array.of("hit", "text", "txt", "content")); return Object.assign({ kw: pickStr(sd, Array.of("kw", "keyword")) || "秘密", date: pickStr(sd, Array.of("date", "time")) || "历史记录", hit: h }, sd, { hit: h }); });
      if (Array.isArray(D.album)) D.album = D.album.map(function(ab) { return Object.assign({ em: pickStr(ab, Array.of("em", "icon")) || "📸", tit: pickStr(ab, Array.of("tit", "title")) || "群相册", desc: pickStr(ab, Array.of("desc", "txt")) }, ab); });
    } else if (id === 11) {
      D.distKm = toFloat(D.distKm, 1.2);
      if (typeof D.callScene === "string") D.callScene = { desc: D.callScene, line: "“怎么突然打视频查岗？乖，马上就到你身边了。”" };
      else if (D.callScene && typeof D.callScene === "object") D.callScene = { desc: pickStr(D.callScene, Array.of("desc", "scene", "text")) || "视频1秒接通，微光映着他深邃眉眼：", line: pickStr(D.callScene, Array.of("line", "voice")) || "“放心，马上到楼下了。”" };
      const wxDef = Array.of({ type: "sys", t: "🐾 你拍了拍「" + cName + "」" + (D.patSuffix || "的掌心") }, { who: "char", t: "刚忙完就看见你的消息了，毯子盖好没有？" }, { who: "me", t: "盖好啦！什么时候回来呀~" }, { who: "char", voice: { dur: "0:08", stt: "【语音转文字】已经往回赶了，顺路买了你念叨的热甜点揣怀里保温。" } }, { who: "char", pay: { amt: "520.00", note: "乖巧等门的零花钱", claimed: false } }, { who: "char", pwdRed: { pwd: "早点回来抱我", amt: "1,314", opened: false } }, { who: "char", live: { cover: "📸 [静态帧] 修长手指拎着温热的宵夜礼袋", motion: "🎞️ [3s 实况] 他低笑：“先把红包拆了，上楼投喂你。”" } }, { who: "char", ink: "其实刚才走神好几次，满脑子都是你。" });
      const rawM = pickArray(D, Array.of("msgs", "messages", "chats", "chatLogs", "chatList", "dms", "bubbles", "wechat", "wechatMsgs", "dialogues", "dialogs", "records", "history", "msgList", "list", "items"), true);
      D.msgs = (rawM.length ? rawM : wxDef).map(function(m, idx) { return normalizeWechatMsg(m, idx, cName, uName); });
    } else if (id === 12) {
      const isAnc = (D.era === "ancient");
      if (D.cash !== undefined) D.cash = toNum(D.cash, isAnc ? 12000 : 300000);
      if (D.tickers && !Array.isArray(D.tickers)) D.tickers = String(D.tickers).split(/[·|；;]+/).filter(Boolean);
      const upPts = "40,48,55,63,72,84,95".split(",").map(Number), dnPts = "92,76,58,41,25,14,6".split(",").map(Number);
      if (Array.isArray(D.markets)) D.markets.forEach(function(mk) { mk.price = toFloat(mk.price, 368.5); mk.chg = toFloat(mk.chg, 12.6); if (!Array.isArray(mk.pts) || mk.pts.length < 3) mk.pts = (mk.chg >= 0 ? upPts : dnPts); });
      const artDef = (isAnc ? Array.of(Array.of("🔥 朱雀司头等密奏", "戌时初刻", D.headline || (cName + " 亲率玄甲夜围别院，将十二座贡庄红契奉入 " + uName + " 妆匣！"), "宵小妄议内宅，半个时辰便被查抄削爵，当夜携暖炉归府陪侍。", "“本座心尖上的人也是旁人配议论的？”", "当朝太傅", "从未见他对谁如此护短过！"), Array.of("🍵 江南产业密折", "酉时三刻", "太湖贡茶与苏绣庄园完成交割，私印独归 " + uName + " 掌管！", "动用私库黄金十万两买断皇商庄园，头采新芽直送内院。", "", "内库大掌柜", "岁入账册已全改主母名讳！"), Array.of("🦊 北境贡品秘闻", "申时二刻", "北境纯白火狐裘入京，灯下亲裁暖手袖笼！", "亲自比照手腕尺寸裁成暖手筒并熏上梅香。", "", "随军副将", "主上一直惦记寻这件暖裘！"), Array.of("🏮 皇城灯会清场", "未时一刻", "朱雀街三千琉璃花灯点亮，包下望月楼专供独赏！", "顶层与暖轿均铺妥白绒毯与甜点。", "", "京兆府尹", "整街禁军暗护！")) : Array.of(Array.of("🔥 寰宇头版内参", "8分钟前", D.headline || (cName + " 完成百亿并购，家族信托第一受益人锁定 " + uName + "！"), "原定晚宴已取消，签完协议第一时间专车赶回陪 " + uName + "。", "“条款直接签，别吵醒她休息。”", "投行董事", "一提家里那位眼神瞬间柔和！"), Array.of("💎 顶奢资产过户", "25分钟前", "私人艺术馆与雪山庄园完成确权，永久冠名赠予 " + uName + "！", "无附加条件全资划入个人名下。", "", "私行行长", "养护费由母基金终身承担！"), Array.of("⚡ 法务雷霆清场", "45分钟前", "某机构带节奏不到一刻钟，王牌律师团已完成索赔立案！", "涉事机构午后跌停。", "", "财经主编", "护短速度创年度纪录！"), Array.of("✈️ 专机待命调令", "2小时前", "旗舰公务机完成鲜花布置，24小时听候调遣！", "恒温与甜品台均按喜好定制。", "", "专机机长", "随时报批直飞看海！"))).map(function(r, i) { return { tag: r.at(0), time: r.at(1), title: r.at(2), body: r.at(3), voiceTag: r.at(4) ? (isAnc ? "🪶 暗卫传音" : "🎙️ 内部录音") : undefined, voiceTxt: r.at(4) || undefined, stamps: isAnc ? Array.of("💮 准奏 · 阅毕即焚") : Array.of("💮 已阅 · 偏爱确权"), pk: i === 0 ? { q: isAnc ? "朝野风向推演：" : "资本风向投票：", a: uName + " 乃唯一逆鳞", b: "借势立威震慑全场", an: 9640, bn: 4120 } : undefined, cmts: Array.of({ u: r.at(5), t: r.at(6) }, { u: cName, t: isAnc ? "休得惊扰她清眠。" : "底气全给她，应该的。" }) }; });
      D.articles = padToMin(D.articles, artDef, 4).map(function(a, i) {
        if (typeof a === "string") return { id: i + 1, tag: isAnc ? "🔥 密奏" : "🔥 快讯", time: isAnc ? "戌时" : "刚刚", title: a, body: a, cmts: Array.of() };
        let npk = undefined;
        if (a.pk && typeof a.pk === "object") npk = { q: pickStr(a.pk, Array.of("q", "title")) || "风向推演", a: pickStr(a.pk, Array.of("a", "optA")) || "偏爱入骨", b: pickStr(a.pk, Array.of("b", "optB")) || "雷霆立威", an: toNum(a.pk.an !== undefined ? a.pk.an : a.pk.aNum, 8900), bn: toNum(a.pk.bn !== undefined ? a.pk.bn : a.pk.bNum, 4200) };
        return Object.assign({ tag: isAnc ? "🔥 密折" : "🔥 内参", time: isAnc ? "戌时" : "刚刚" }, a, { id: i + 1, title: pickStr(a, Array.of("title", "tit")) || "核心密报", body: pickStr(a, Array.of("body", "content", "text")), stamps: Array.isArray(a.stamps) ? toPlainStrList(a.stamps) : undefined, pk: npk, cmts: (a.cmts || a.comments || a.replies || Array.of()).map(function(c) { return typeof c === "string" ? { u: isAnc ? "朝臣" : "读者", t: c } : { u: pickStr(c, Array.of("u", "user", "n")) || (isAnc ? "朝臣" : "读者"), t: attachTransHtml(pickStr(c, Array.of("t", "txt", "text", "content")) || "已阅", pickStr(c, Array.of("tr", "trans")), "#1D4ED8") }; }) });
      });
      const tlDef = Array.of(Array.of(isAnc ? "昨日 申时" : "昨日 16:00", "暗流初起：外人试探底线", "🕵️ 内幕：" + cName + " 当场封锁杂音。"), Array.of(isAnc ? "昨夜 戌时" : "昨夜 21:00", "雷霆出击：连夜清算对手", "🕵️ 内幕：两小时连根拔起并拍下珍品。"), Array.of(isAnc ? "昨夜 子时" : "凌晨 01:30", "灯下温情：轻手轻脚探视", "🕵️ 内幕：捂暖双手才进屋替你掖被角。"), Array.of(isAnc ? "今日 午时" : "今日 14:30", "契书归匣：核心产业奉上", "🕵️ 内幕：受益人亲笔签下你的名字。"), Array.of(isAnc ? "今夜 戌时" : "今晚 22:15", "踏雪归家：携甜羹推门", "🕵️ 内幕：正端着热汤准备抱你。")).map(function(r){ return { time: r.at(0), title: r.at(1), secret: r.at(2) }; });
      D.timeline = padToMin(D.timeline, tlDef, 5).map(function(tl, idx) { const tm = pickStr(tl, Array.of("time", "tm", "date")) || ("阶段 0" + (idx + 1)), pub = pickStr(tl, Array.of("pub", "surf", "surface", "title", "tit", "t", "evt", "head")) || "关键节点", sec = pickStr(tl, Array.of("secret", "sec", "hid", "hidden", "truth", "desc", "detail", "d", "sub", "txt", "body")) || pub; return Object.assign({}, tl, { id: idx + 1, time: tm, tm: tm, date: tm, title: pub, tit: pub, pub: pub, surf: pub, surface: pub, secret: sec, sec: sec, hid: sec, hidden: sec, truth: sec, desc: sec, detail: sec, txt: sec, body: sec }; });
      D.tips = padToMin(D.tips, Array.of({ from: isAnc ? "暗卫统领" : "首席特助", t: "密报：" + cName + " 全程戴着您送的物件，心情极佳！" }, { from: isAnc ? "小厨房" : "私厨", t: "密报：甜羹是他亲自盯着火候温好的。" }, { from: isAnc ? "大掌柜" : "私行行长", t: "密报：最高私库已备案，随时无限额支取。" }), 3).map(function(tp) { const tTxt = typeof tp === "string" ? tp : pickStr(tp, Array.of("t", "txt", "text", "desc")); return Object.assign({ from: "绝密暗桩" }, typeof tp === "object" ? tp : {}, { t: tTxt, txt: tTxt, text: tTxt }); });
    }

    /* ==================== 13号 & 14号 按当前 User 经济画像自适应生成（贫民多平价少贵 / 富家多贵搭随机平价） ==================== */
    else if (id === 13 || id === 14) {
      const wTier = detectWealthTier(D);
      D.__wealthTier = wTier;
      const defFoodP = wTier === "low" ? 16 : (wTier === "high" ? 268 : 48);
      const defMallP = wTier === "low" ? 29 : (wTier === "high" ? 12800 : 199);

      const rawCF = D.customFoods || D.foods || D.menu || (id === 13 ? D.items : null);
      const rawCS = D.customSecrets || D.secrets;
      const rawCG = D.customGoods || D.goods || D.products || (id === 14 ? D.items : null);
      if (rawCF) D.customFoods = toFoodTupleList(rawCF, "fc", false, defFoodP);
      if (rawCS) D.customSecrets = toFoodTupleList(rawCS, "sc", true, defFoodP);
      if (rawCG) D.customGoods = toMallGoodTupleList(rawCG, defMallP);

      if (id === 13) {
        if (!Array.isArray(D.locations) || !D.locations.length) {
          D.locations = Array.of(
            { id: "loc1", tag: "送到我家", title: uLoc + (wTier === "high" ? " · 恒温智能保密柜" : " · 楼下外卖架/门口挂钩"), dist: "1.1km · 18分钟", receiver: uName + " (放妥发取餐码)" },
            { id: "loc2", tag: "投喂给他", title: cLoc + " · 本人/前台签收", dist: "3.2km · 26分钟", receiver: cName + " (麻烦亲手交给他)" },
            { id: "loc3", tag: "双人居所", title: "常住小窝 · 玄关餐台", dist: "2.0km · 20分钟", receiver: "无接触放门口即可" },
            { id: "loc4", tag: "夜间暗送", title: "私密地址 · 匿名保密派送", dist: "2.8km · 24分钟", receiver: "匿名收件 (轻敲两下即走)" }
          );
        } else {
          D.locations = D.locations.map(function(l, i) { return typeof l === "string" ? { id: "loc" + (i + 1), tag: "送到我家", title: l, dist: "1.5km · 18分钟", receiver: uName } : Object.assign({ id: "loc" + (i + 1), tag: l.tag || "送到我家", title: pickStr(l, Array.of("title", "loc", "name")) || uLoc, dist: l.dist || "1.5km · 18分钟", receiver: l.receiver || uName }, l); });
        }
        if (!Array.isArray(D.coupons) || !D.coupons.length) {
          D.coupons = wTier === "high"
            ? Array.of(
                { id: "cp1", name: "黑金尊享·全场无门槛津贴", cut: 68, min: 0, claimed: true },
                { id: "cp2", name: "随手拼单·满20减8轻享红包", cut: 8, min: 20, claimed: true },
                { id: "cp3", name: "星级晚宴·满500减168礼券", cut: 168, min: 500, claimed: false },
                { id: "cp4", name: "深夜私密·满800减260特权券", cut: 260, min: 800, claimed: false }
              )
            : Array.of(
                { id: "cp1", name: "天天神券·满15减6膨胀红包", cut: 6, min: 15, claimed: true },
                { id: "cp2", name: "免配津贴·满28减10拼单神券", cut: 10, min: 28, claimed: true },
                { id: "cp3", name: "周末改善·满99减28聚餐券", cut: 28, min: 99, claimed: false },
                { id: "cp4", name: "大牌星厨·满300减88礼宾券", cut: 88, min: 300, claimed: false }
              );
        }
        if (!D.initCart) {
          const customFirst = (Array.isArray(D.customFoods) && D.customFoods.length) ? D.customFoods.at(0).at(0) : null;
          const randLowMain = sampleN(Array.of("bf6", "bf7", "bf8", "bf9", "bf10"), 1).at(0);
          const randLowDrink = sampleN(Array.of("bf16", "bf17", "bf18", "bf19"), 1).at(0);
          const randLuxMain = sampleN(Array.of("f1", "f8", "f10", "f29"), 1).at(0);
          D.initCart = {};
          if (wTier === "high") {
            Reflect.set(D.initCart, customFirst || randLuxMain, 1);
            Reflect.set(D.initCart, randLowDrink, 1);
          } else {
            Reflect.set(D.initCart, customFirst || randLowMain, 1);
            Reflect.set(D.initCart, randLowDrink, 1);
          }
        }
        D.__mustIds13 = Object.keys(D.initCart || {});
        if (!Array.isArray(D.orders) || !D.orders.length) {
          D.orders = wTier === "high"
            ? Array.of({
                id: "BLK-" + Math.floor(200000 + Math.random() * 700000), loc: D.locations.at(0).title, pay: uName + " · 个人金卡自付",
                byChar: false, secret: false, hide: false, boxCode: "8829", total: 274,
                items: "M9和牛鹅肝黑松露釜饭×1、鲜榨冰鲜柠檬水×1", step: 2, rider: "黑金专送管家 · 恒温专车",
                distKm: 0.5, etaMin: 5, rx: 60, ry: 44, reimbursed: false,
                riderLogs: Array.of("🛵 专送管家：餐品已恒温护送至附近，预计5分钟内放妥！"), feedback: "专车恒温配送中，凭取餐码 #8829 取件。"
              })
            : Array.of({
                id: "ORD-" + Math.floor(200000 + Math.random() * 700000), loc: D.locations.at(0).title, pay: uName + " · 微信零钱自付(用满减券省¥6)",
                byChar: false, secret: false, hide: false, boxCode: "6618", total: 16,
                items: "隆江招牌肥瘦猪脚饭(加卤蛋)×1、鲜榨冰鲜柠檬水×1", step: 2, rider: "同城快送 · 准时达骑手",
                distKm: 0.4, etaMin: 4, rx: 62, ry: 44, reimbursed: false,
                riderLogs: Array.of("🛵 骑手小哥：热乎饭菜打包严实啦，预计4分钟放到取餐处！"), feedback: "精打细算用神券立省¥6，凭码 #6618 拿餐。"
              });
        } else {
          D.orders.forEach(function(o){ if (o && typeof o === "object") o.total = toNum(o.total, wTier === "high" ? 268 : 18); });
        }
      } else {
        const randB1 = sampleN(Array.of("bm1", "bm2", "bm4", "bm6", "bm13"), 2);
        const randL1 = sampleN(Array.of("m1", "m7", "m14", "m18", "m33"), 2);
        if (!Array.isArray(D.wish) || !D.wish.length) D.wish = wTier === "high" ? Array.of(randL1.at(0), randL1.at(1), randB1.at(0)) : Array.of(randB1.at(0), randB1.at(1), randL1.at(0));
        if (!Array.isArray(D.tryOn) || !D.tryOn.length) D.tryOn = wTier === "high" ? Array.of("m2", "bm13") : Array.of("bm2", "bm11");
        if (!Array.isArray(D.cart) || !D.cart.length) {
          const g0 = (Array.isArray(D.customGoods) && D.customGoods.length) ? D.customGoods.at(0) : null;
          if (g0) {
            const sp0 = Array.isArray(g0.at(7)) && g0.at(7).length ? g0.at(7).at(0) : "默认标准款";
            D.cart = Array.of({ key: g0.at(0) + "|" + sp0 + "|", id: g0.at(0), spec: sp0, engrave: "", qty: 1, checked: true });
          } else if (wTier === "high") {
            D.cart = Array.of(
              { key: "m4|珍珠白|" + uName, id: "m4", spec: "珍珠白", engrave: uName, qty: 1, checked: true },
              { key: "bm13|奶油咖系6件套|", id: "bm13", spec: "奶油咖系6件套", engrave: "", qty: 1, checked: true }
            );
          } else {
            D.cart = Array.of(
              { key: "bm25|粉肉垫猫爪杯|", id: "bm25", spec: "粉肉垫猫爪杯", engrave: "", qty: 1, checked: true },
              { key: "bm3|燕麦奶咖5双组|", id: "bm3", spec: "燕麦奶咖5双组", engrave: "", qty: 1, checked: true }
            );
          }
        } else {
          D.cart = D.cart.map(function(c, ci) {
            const cid = String(c.id || "bm25"), sp = String(c.spec || "默认款"), eg = String(c.engrave || "");
            return { key: c.key || (cid + "|" + sp + "|" + eg + ci), id: cid, spec: sp, engrave: eg, qty: Math.max(1, toNum(c.qty, 1)), checked: c.checked !== false };
          });
        }
        D.__mustIds14 = Array.of().concat(D.wish || Array.of(), D.tryOn || Array.of(), (D.cart || Array.of()).map(function(c) { return c.id; }));
        if (!Array.isArray(D.packages) || !D.packages.length) {
          D.packages = wTier === "high"
            ? Array.of({
                id: "PKG-99201", from: "巴黎蒙田大道高定仓 ➔ " + uLoc, title: "四叶草白贝母18K玫瑰金手链 + 奶油毛绒抓夹",
                price: 34512, payer: uName + " · 个人私库全款自付", byChar: false, certNo: "DW-SOTH-2026-88412",
                step: 0, shared: false, cardMsg: "尊贵的 " + uName + "：您购入的专柜臻品与随手搭的日常小物已一并封箱送达 ✨"
              })
            : Array.of({
                id: "PKG-60318", from: "同城优选驿站仓 ➔ " + uLoc, title: "重磅纯棉正肩白T恤(两件装)",
                price: 39, payer: uName + " · 微信零钱自付(包邮)", byChar: false, certNo: "PM-2026-60318",
                step: 0, shared: false, cardMsg: "亲爱的 " + uName + "：高性价比百搭纯棉T已整洁打包送达，愿每天都有舒适好心情 ✨"
              });
        } else {
          D.packages.forEach(function(p) { if (p && typeof p === "object") p.price = toNum(p.price !== undefined ? p.price : p.amt, defMallP); });
        }
        if (!Array.isArray(D.bills) || !D.bills.length) {
          D.bills = wTier === "high"
            ? Array.of(
                { id: "b1", time: "昨日 21:30", title: "四叶草白贝母18K玫瑰金五花手链", amt: 34500, byChar: false, reimb: false, payer: "我自己全款拿下 💳", reply: "自己买单这么潇洒？下次留个给我表现的机会。" },
                { id: "b2", time: "3天前 16:40", title: "温柔奶油色毛绒抓夹发圈组(6件)", amt: 12, byChar: false, reimb: false, payer: "随手零钱买单 🪙", reply: "十几块钱的小抓夹戴在你头上怎么也这么好看。" }
              )
            : Array.of(
                { id: "b1", time: "昨日 20:15", title: "国货丝绒空气唇泥(#01杏仁烤奶)", amt: 29, byChar: false, reimb: false, payer: "我自己攒零钱拿下 💳", reply: "精挑细选的平价显白色号，涂上超提气色~" },
                { id: "b2", time: "3天前 17:40", title: "复古牛皮纸方格速写手账本+顺滑笔", amt: 16, byChar: true, reimb: false, payer: cName + " 顺手代付 🖤", reply: "看见在你购物车躺好几天没舍得结账，顺手帮你买了。" }
              );
        } else {
          D.bills.forEach(function(b) { if (b && typeof b === "object") b.amt = toNum(b.amt !== undefined ? b.amt : b.price, defMallP); });
        }
      }
    } else if (id === 15 || id === 16) {
      if (D.lots || D.customLots) D.lots = toAuctionTupleList(D.lots || D.customLots, cName, uName);
      if (Array.isArray(D.vault)) D.vault.forEach(function(v) { if (v && typeof v === "object") v.finalPrice = toNum(v.finalPrice !== undefined ? v.finalPrice : v.price, 3200000); });
      if (Array.isArray(D.audioClips) && D.audioClips.length) {
        const acDef = Array.of({ title: "📞 01号包厢 · 开场无限额授权", dur: "00:19", text: "“今晚她多看超过三秒的拍品，直接点天灯拿下。”" }, { title: "📞 01号包厢 · 中场压制全场", dur: "00:24", text: "“告诉楼下跟牌的人，这件写着 " + uName + " 的名字。”" }, { title: "📞 01号包厢 · 交割嘱托", dur: "00:16", text: "“证书落她个人名下，今晚送到她房间。”" });
        D.audioClips = padToMin(D.audioClips.map(function(ac, idx) { const aTxt = attachTransHtml(pickStr(ac, Array.of("text", "txt", "t", "body", "content", "desc")), pickStr(ac, Array.of("tr", "trans")), "#D4AC63"); const bt = pickStr(ac, Array.of("title", "name")) || ("📞 0" + (idx + 1) + " · 01号包厢专线内录"); return Object.assign({}, ac, { title: (ac.time && !bt.includes(ac.time)) ? (bt + " · " + ac.time) : bt, dur: String(ac.dur || "00:18"), text: aTxt, txt: aTxt }); }), acDef, 3).map(function(ac, i){ return Object.assign({}, ac, { id: "ac" + (i + 1) }); });
      }
      "dishes,fridge,sweets,drinks".split(",").forEach(function(k) { const arr = Reflect.get(D, k); if (Array.isArray(arr) && arr.length > 0 && !Array.isArray(arr.at(0))) Reflect.deleteProperty(D, k); });
    } else if (id === 17) {
      D.aumY = toNum(D.aumY, 1800); D.cashW = toNum(D.cashW, 52000);
      if (D.estates) D.estates = toEstateTupleList(D.estates, cName);
      if (D.secrets) D.secrets = toSecretTupleList(D.secrets, cName, uName);
      if (Array.isArray(D.screenCities)) D.screenCities = padToMin(toPlainStrList(D.screenCities), "上海外滩双巨幕,首尔COEX裸眼3D屏,纽约时代广场塔楼,巴黎埃菲尔光影秀,东京涩谷8联屏,香港维港无人机阵,伦敦皮卡迪利大屏,迪拜哈利法塔幕墙".split(","), 8);
      if (Array.isArray(D.fleet) && D.fleet.length > 0 && !Array.isArray(D.fleet.at(0))) D.fleet = D.fleet.map(function(f) { return Array.of(pickStr(f, Array.of("name", "title")) || "湾流G700私人专机", pickStr(f, Array.of("desc", "text")) || "全球航线24h随时报批起飞", pickStr(f, Array.of("icon", "emoji")) || "✈️", pickStr(f, Array.of("tag", "status")) || "随时待命"); });
      if (Array.isArray(D.assets) && D.assets.length > 0 && !Array.isArray(D.assets.at(0))) delete D.assets;
    } else if (id === 18) {
      const explicitUser = D.userNotes || D.userMemos || D.myNotes || D.myMemos;
      const explicitChar = D.charDiaries || D.diaries || D.hisDiaries || D.charNotes || D.charMemos || D.hisNotes || D.hisMemos || D.secretDiaries || D.secretNotes;
      const genericPool = D.memos || D.memo || D.memoList || D.notes || D.items || D.list;
      const wantCharMode = (D.defaultMode === "char" || D.mode === "char" || (!explicitUser && Boolean(explicitChar)));
      const rawUN = explicitUser || (!wantCharMode ? genericPool : null);
      const rawCD = explicitChar || (wantCharMode && !explicitChar ? genericPool : null);

      if (Array.isArray(rawUN) && rawUN.length > 0) {
        const validFolders = "todo,life,secret".split(",");
        D.userNotes = rawUN.map(function(un, idx) {
          if (typeof un === "string") return { id: "un" + (idx + 1), folder: "todo", title: "📌 灵感备忘 #" + (idx + 1), time: "刚刚", body: un, todos: Array.of() };
          const rawF = String(un.folder || un.cat || "").toLowerCase();
          const folder = validFolders.includes(rawF) ? rawF : (/密|观察|醋|抓包/.test(rawF + (un.title || "")) ? "secret" : (/日常|习惯|密码|饮食/.test(rawF + (un.title || "")) ? "life" : "todo"));
          const rawTd = Array.isArray(un.todos || un.items || un.list || un.checklist) ? (un.todos || un.items || un.list || un.checklist) : Array.of();
          const normTd = rawTd.map(function(td) { return typeof td === "string" ? { t: td, d: false } : { t: pickStr(td, Array.of("t", "txt", "text", "title", "name")) || "待办事项", d: Boolean(td.d || td.done || td.checked) }; });
          return { id: "un" + (idx + 1), folder: folder, title: pickStr(un, Array.of("title", "tit", "name")) || ("📌 备忘记录 #" + (idx + 1)), time: pickStr(un, Array.of("time", "date")) || "刚刚更新", body: attachTransHtml(pickStr(un, Array.of("body", "text", "txt", "content", "desc")), pickStr(un, Array.of("tr", "trans")), "#D99B26"), todos: normTd };
        });
      }
      if (Array.isArray(rawCD) && rawCD.length > 0) {
        const validCats = "c1,c2,c3,c4".split(",");
        const convertedCD = rawCD.map(function(cd, idx) {
          if (Array.isArray(cd) && cd.length >= 5) return Array.of("j" + (idx + 1), validCats.includes(cd.at(1)) ? cd.at(1) : ("c" + ((idx % 4) + 1)), String(cd.at(2) || "私密手账"), String(cd.at(3) || "深夜"), String(cd.at(4) || ""), Boolean(cd.at(5)), String(cd.at(6) || ""));
          if (typeof cd === "string") return Array.of("j" + (idx + 1), "c" + ((idx % 4) + 1), String(idx + 1).padStart(2, "0") + " · 深夜私密备忘", "深夜独白", cd, idx % 2 === 1, "");
          if (cd && typeof cd === "object") {
            const rawC = String(cd.cat || cd.folder || "").toLowerCase();
            const cat = validCats.includes(rawC) ? rawC : ("c" + ((idx % 4) + 1));
            const rawTit = pickStr(cd, Array.of("title", "tit", "name")) || ("私密备忘 #" + (idx + 1));
            const numPfx = /^\d/.test(rawTit) ? "" : (String(idx + 1).padStart(2, "0") + " · ");
            return Array.of("j" + (idx + 1), cat, numPfx + rawTit, pickStr(cd, Array.of("time", "date")) || "深夜手记", attachTransHtml(pickStr(cd, Array.of("body", "content", "text", "txt", "desc", "secret")), pickStr(cd, Array.of("tr", "trans")), "#C8963E"), cd.locked !== undefined ? Boolean(cd.locked) : Boolean(cd.lock), pickStr(cd, Array.of("comment", "note")));
          }
          return null;
        }).filter(Boolean);
        const basePad = Array.of(Array.of("c1", "视线失焦的瞬间", "初遇夜 · 23:42", "向来引以为傲的自制力，在看见 " + uName + " 望过来那一秒出现了裂痕。", false), Array.of("c2", "听见她夸别人的账", "深夜 · 01:40", "没说话，但已经在心里想好今晚怎么按着她一遍遍只叫我一个人的名字。", true), Array.of("c3", "背着她记下的全套喜好", "22:30", "尺寸、饮食忌口、怕冷习惯全锁进了私人备忘最顶层。", false), Array.of("c4", "唯一的软肋与底气", "凌晨 · 02:15", "不管外面的世界怎么变，" + cName + " 永远是 " + uName + " 最偏心的退路。", true)).map(function(r, i) { return Array.of("jp" + i, r.at(0), r.at(1), r.at(2), r.at(3), r.at(4), ""); });
        D.charDiaries = padToMin(convertedCD, basePad, Math.max(convertedCD.length, 8)).map(function(row, idx) { const cp = row.slice(); Reflect.set(cp, 0, "j" + (idx + 1)); if (!/^\d/.test(cp.at(2))) Reflect.set(cp, 2, String(idx + 1).padStart(2, "0") + " · " + cp.at(2)); return cp; });
        if (!explicitUser && !D.defaultMode) D.defaultMode = "char";
      }
    } else if (id === 20 || id === 21) {
      if (D.charBpm !== undefined) D.charBpm = toNum(D.charBpm, 122);
      if (D.userBpm !== undefined) D.userBpm = toNum(D.userBpm, 80);
      if (D.charJealous !== undefined) D.charJealous = toNum(D.charJealous, 95);
      if (Array.isArray(D.spikes) && D.spikes.length) {
        const spDef = Array.of({ time: "22:18", bpm: "138 BPM", sub: "耳温 37.6°C", desc: "桌下偷偷把你的照片放大看了三遍，呼吸乱了半拍。" }, { time: "19:05", bpm: "132 BPM", sub: "醋意值 96%", desc: "听你提起别人，指节捏紧拉响警报。" }, { time: "15:40", bpm: "128 BPM", sub: "多巴胺激增", desc: "收到你的语音，嘴角都没压住。" }, { time: "昨晚 23:50", bpm: "142 BPM", sub: "贴近失控", desc: "替你吹头发闻到颈侧甜香，心跳破表。" });
        D.spikes = padToMin(D.spikes.map(function(sp) { return Array.isArray(sp) ? { time: String(sp.at(1) || "刚刚"), bpm: String(sp.at(2) || "136 BPM"), sub: String(sp.at(3) || "心率飙升"), desc: String(sp.at(4) || "看向你时拉响警报。") } : Object.assign({ time: "刚刚", bpm: "132 BPM", sub: "心率飙升" }, sp, { desc: pickStr(sp, Array.of("desc", "note", "txt", "text")) }); }), spDef, 5).map(function(sp, i){ return Object.assign({}, sp, { id: "sp" + (i + 1) }); });
      }
      if (Array.isArray(D.sleepClips) && D.sleepClips.length) D.sleepClips = padToMin(D.sleepClips.map(function(sl) { const sTxt = attachTransHtml(pickStr(sl, Array.of("text", "txt", "t", "desc")), pickStr(sl, Array.of("tr", "trans")), "#38BDF8"); return Object.assign({ time: "凌晨 REM期", bpm: "92 BPM", title: "🎙️ 梦呓抓包" }, sl, { text: sTxt, txt: sTxt }); }), Array.of({ time: "凌晨 02:14", bpm: "92 BPM", title: "🎙️ 低哑叫你小名", text: cName + "：“……" + uName + "……过来让我抱一会儿……”" }, { time: "凌晨 03:28", bpm: "88 BPM", title: "🎙️ 半梦半醒掖被角", text: cName + "：“手怎么凉的……揣进我怀里暖着。”" }), 3).map(function(sl, i){ return Object.assign({}, sl, { id: "sl" + (i + 1) }); });
      if (Array.isArray(D.charCheckup) && D.charCheckup.length) D.charCheckup = D.charCheckup.map(function(x, i) { return Array.isArray(x) ? { id: "cc" + (i + 1), cat: String(x.at(1) || "andro"), name: String(x.at(2) || "专项指标"), val: String(x.at(3) || "优等 ↑"), ref: String(x.at(4) || "正常范围"), tag: String(x.at(5) || "🔥 极佳"), desc: String(x.at(6) || "") } : Object.assign({ id: "cc" + (i + 1), cat: x.cat || "andro", name: pickStr(x, Array.of("name", "title")) || "核心体征指标", val: pickStr(x, Array.of("val", "result")) || "极优 ↑", ref: x.ref || "标准参考值", tag: x.tag || "👑 巅峰状态", desc: pickStr(x, Array.of("desc", "note", "text")) }, x, { id: "cc" + (i + 1) }); });
      if (Array.isArray(D.userCheckup) && D.userCheckup.length) D.userCheckup = D.userCheckup.map(function(x, i) { return Array.isArray(x) ? { id: "uc" + (i + 1), cat: "u_body", name: String(x.at(2) || "体征评估"), val: String(x.at(3) || "良好"), ref: String(x.at(4) || "标准值"), tag: String(x.at(5) || "✨ 需呵护"), desc: String(x.at(6) || "") } : Object.assign({ id: "uc" + (i + 1), cat: "u_body", name: pickStr(x, Array.of("name", "title")) || "体质评估", val: pickStr(x, Array.of("val", "result")) || "偏娇弱需呵护", ref: x.ref || "健康基准", tag: x.tag || "❄️ 需重点保暖", desc: pickStr(x, Array.of("desc", "note", "text")) }, x, { id: "uc" + (i + 1) }); });
    } else if (id === 22 || id === 23) {
      if (D.ticketPrice !== undefined) D.ticketPrice = toNum(D.ticketPrice, 68000);
      if (Array.isArray(D.shopItems)) D.shopItems.forEach(function(it) { if (it && typeof it === "object") it.price = toNum(it.price, 1800); });
      if (Array.isArray(D.luggageItems)) { if (!D.luggageItems.length) delete D.luggageItems; else D.luggageItems = D.luggageItems.map(function(b, i){ return typeof b === "string" ? { id: "b" + (i + 1), name: b, desc: "已妥善收纳装箱" } : Object.assign({ name: b.title || "随行物品", desc: b.txt || "" }, b, { id: "b" + (i + 1) }); }); }
      if (Array.isArray(D.polaroids) && D.polaroids.length) D.polaroids = D.polaroids.map(function(p, i) { return Object.assign({ id: "p" + (i + 1), cat: p.cat || "us", icon: pickStr(p, Array.of("icon", "emoji")) || "📸", title: pickStr(p, Array.of("title", "name")) || "定格合照", date: pickStr(p, Array.of("date", "time")) || "心动时刻", live: pickStr(p, Array.of("live", "scene", "desc")) || "3秒实况：他偏过头看向你的温柔眼神", back: pickStr(p, Array.of("back", "note")) || ("“珍藏瞬间。 —— " + cName + "”") }, p, { id: "p" + (i + 1) }); });
      if (Array.isArray(D.darkroom) && D.darkroom.length) D.darkroom = padToMin(D.darkroom.map(function(dk) { return Object.assign({ title: "未显影相纸", progress: 0 }, dk, { progress: toNum(dk.progress, 0), fullDesc: pickStr(dk, Array.of("fullDesc", "desc", "text", "txt")) }); }), Array.of(Array.of("未显影相纸 · 刚出浴微湿碎发与滚落水珠的锁骨", "红光显影液中浮现：他擦着半干黑发走出浴室，水珠沿喉结滑进锁骨窝。"), Array.of("未显影相纸 · 白衬衫领口微敞的喉结与浅红唇印", "冷白脖颈下方印着一枚你昨晚留下的浅红印记。"), Array.of("未显影相纸 · 昏暗床头单手撑在你耳侧的俯视视角", "极具张力的第一视角，眼底满是克制不住的温柔。"), Array.of("未显影相纸 · 晨光里熟睡时紧攥着你衣角的侧颜", "修长手指固执勾着你的睡衣下摆。")).map(function(r){ return { title: r.at(0), progress: 0, fullDesc: r.at(1) }; }), 5).map(function(dk, i){ return Object.assign({}, dk, { id: "dk" + (i + 1) }); });
      if (Array.isArray(D.vaultVids) && D.vaultVids.length) D.vaultVids = padToMin(D.vaultVids.map(function(vv) { return Object.assign({ type: "📹 加密视频", title: "私密影像" }, vv, { desc: pickStr(vv, Array.of("desc", "text", "txt")) }); }), Array.of(Array.of("📹 私密视频 00:42", "微醺对着镜头偷偷练习叫『宝宝/老婆』", cName + " 耳根通红试了五种语调。"), Array.of("📹 私密视频 01:15", "凌晨三点趁你熟睡录下的床边独白", "“遇到 " + uName + " 之后，我的未来全是你。”"), Array.of("📷 加密原图", "偷存你穿他宽大白衬衫的背影抓拍", "加了双重指纹锁珍藏。")).map(function(r){ return { type: r.at(0), title: r.at(1), desc: r.at(2) }; }), 4).map(function(vv, i){ return Object.assign({}, vv, { id: "v" + (i + 1) }); });
      if (Array.isArray(D.trashPics) && D.trashPics.length) D.trashPics = padToMin(D.trashPics.map(function(tp) { return Object.assign({ title: "🗑️ 秒删废片" }, tp, { desc: pickStr(tp, Array.of("desc", "text", "txt")), restored: Boolean(tp.restored) }); }), Array.of(Array.of("🗑️ 害羞秒删 · 健身后微汗紧绷的腹肌与人鱼线", "拍完嫌太孔雀开屏耳热删进了回收站。"), Array.of("🗑️ 害羞秒删 · 领口拉低露出的冷白锁骨特写", "换了三个角度拍的勾引照，临发前手滑删了。"), Array.of("🗑️ 害羞秒删 · 手背青筋微凸特写", "知道你是手控专门拍的。")).map(function(r){ return { title: r.at(0), desc: r.at(1), restored: false }; }), 4).map(function(tp, i){ return Object.assign({}, tp, { id: "tr" + (i + 1) }); });
    } else if (id === 24 || id === 25) {
      if (Array.isArray(D.bagItems) && D.bagItems.length) { const zones = "coat,bag,drawer,her".split(","); D.bagItems = D.bagItems.map(function(bi, i) { const z = zones.includes(bi.zone) ? bi.zone : "coat"; return Object.assign({ id: "bi" + (i + 1), zone: z, icon: pickStr(bi, Array.of("icon", "emoji")) || "✨", name: pickStr(bi, Array.of("name", "title")) || "贴身私密物", sub: pickStr(bi, Array.of("sub", "loc")) || "贴身内袋", desc: pickStr(bi, Array.of("desc", "text", "txt")), uv: pickStr(bi, Array.of("uv", "secret")) || "🔦 UV紫光扫描：表面留有常年摩挲的指痕与专属印记。" }, bi, { id: "bi" + (i + 1), zone: z }); }); }
      if (Array.isArray(D.hisCloset) && D.hisCloset.length) D.hisCloset = D.hisCloset.map(function(c, i) { return Object.assign({ id: "hc_c" + (i + 1), cat: c.cat || "outer", icon: c.icon || "👔", name: pickStr(c, Array.of("name", "title")) || "高定男装", size: c.size || "定制尺码", scent: c.scent || "清冽雪松香", desc: pickStr(c, Array.of("desc", "txt")) }, c); });
      if (Array.isArray(D.herCloset) && D.herCloset.length) D.herCloset = D.herCloset.map(function(c, i) { return Object.assign({ id: "mc_c" + (i + 1), cat: c.cat || "dress", icon: c.icon || "👗", name: pickStr(c, Array.of("name", "title")) || "精选女装", size: c.size || "合身尺码", scent: c.scent || "温柔甜香", desc: pickStr(c, Array.of("desc", "txt")) }, c); });
    } else if (id === 26 || id === 27) {
      if (id === 26) {
        const colors = "#38BDF8,#F43F5E,#A855F7,#10B981,#F59E0B,#EC4899".split(",");
        const trkPool26 = Array.of(Array.of("Track 01 · Lead Vocal (深夜贴麦主唱/独白干音轨)", "-1.2 dB", "#38BDF8", "🎧 独奏监听：去掉伴奏后清晰听见尾音极轻的喘息，最后低喃了一声“……写给 " + uName + " 的”。"), Array.of("Track 02 · Secret Heartbeat (底层加密心跳采样轨)", "+3.5 dB", "#F43F5E", "🎧 抓包铁证！藏在最底层的律动竟是趁你熟睡录下的 138 BPM 真实心跳！"), Array.of("Track 03 · Midnight Keys (凌晨三点即兴温柔琴音轨)", "-2.8 dB", "#A855F7", "🎧 独奏监听：旋律温柔得像替你掖被角的手。"), Array.of("Track 04 · Whispered Ad-libs (右声道隐藏耳语和声轨)", "-4.0 dB", "#10B981", "🎧 独奏监听：右声道推大12dB后叠了一整轨极苏的低哑宠溺呢喃。"), Array.of("Track 05 · Warm Ambience (双人日常笑声采样私藏轨)", "-6.5 dB", "#F59E0B", "🎧 独奏监听：里面混着你拆零食的笑声，被他剪进曲子当永久印记。"), Array.of("Track 06 · Unreleased Outro (未公开终章深情告白轨)", "0.0 dB", "#EC4899", "🎧 独奏监听：五秒空白后响起原声：“我的终点站永远只有 " + uName + "。”")).map(function(r){ return { name: r.at(0), db: r.at(1), color: r.at(2), secret: r.at(3) }; });
        const msPool26 = Array.of(Array.of("第一段原稿：今夜的风很冷，『████████████』，所以我写下了这首曲子。", "满脑子都是她刚才冲我笑的样子，想她想得快疯了"), Array.of("扉页批注：关于未来的全部规划，『████████████』，其余皆可舍弃。", "只要 " + uName + " 开心顺遂，全部底牌都给她"), Array.of("页脚涂改：如果被她发现我『████████████』，会不会笑我太粘人？", "连她随手画的小涂鸦都塑封锁在抽屉最顶格"), Array.of("副歌原词：万千星辰落在肩头，『████████████』。", "都不及她扑进怀里的温度万分之一"), Array.of("夹页便签：下个月必须空出三天，『████████████』。", "秘密带 " + uName + " 去看海过二人世界"), Array.of("末页暗印：此生全部作品与心意归属权——『████████████』。", "唯一不可撤销所有人：" + uName)).map(function(r){ return { surface: r.at(0), hidden: r.at(1) }; });
        const pcPool26 = Array.of(Array.of("📁", "三重加密表格", "【绝密】关于 " + uName + " 的 365 天宠溺与投喂计划表.xlsx", "按月份列满你爱吃的甜点、生理期注意事项与尺寸！"), Array.of("🌐", "凌晨搜索记录", "🔍 浏览器历史：『心上人生气怎么哄最快』『女孩手脚冰凉食补方』", "半夜三点顶着黑眼圈一条条认真做笔记！"), Array.of("🔐", "隐藏私密相册", "Do_Not_Open_绝美瞬间备份_原片.zip", "全是抓拍你吃东西、打瞌睡、穿他白衬衫的独家原片！"), Array.of("📝", "情书草稿第9版", "写给 " + uName + " 的手写信底稿_改定版.docx", "字斟句酌改了整整九版，写满滚烫剖白。"), Array.of("💍", "定制信物图纸", "无名指专属设计手稿与尺寸确认函.pdf", "内圈刻着双人缩写与初遇纪念日！"), Array.of("✈️", "双人旅行方案", "忙完后带 " + uName + " 度假排期攻略.pptx", "连热饮温度与保暖细节都亲自批注妥当！"), Array.of("📊", "专属储蓄回执", "每月自动划入 " + uName + " 共同账户回执.pdf", "亲笔备注：给她攒的底气与零花。"), Array.of("🎞️", "助眠音频循环", "偷录的小猫呼吸声白噪音_Loop.wav", "深夜熬夜已单曲循环播放 419 次！")).map(function(r){ return { icon: r.at(0), type: r.at(1), name: r.at(2), detail: r.at(3) }; });
        D.studioTracks = padToMin((D.studioTracks || Array.of()).map(function(st, idx) { return Object.assign({ name: st.title || ("Track 0" + (idx + 1)), db: "-1.5 dB", color: colors.at(idx % colors.length) }, st, { secret: pickStr(st, Array.of("secret", "desc", "note", "txt", "text")) }); }), trkPool26, 6).map(function(st, i){ return Object.assign({}, st, { id: "t" + (i + 1) }); });
        D.manuscripts = padToMin((D.manuscripts || Array.of()).map(function(ms) { let sf = pickStr(ms, Array.of("surface", "pub", "front", "title", "text")) || "手稿：『██████████』"; if (!sf.includes("█")) sf += " 『██████████』"; return Object.assign({}, ms, { surface: sf, hidden: pickStr(ms, Array.of("hidden", "secret", "back", "truth", "desc")) }); }), msPool26, 6).map(function(ms, i){ return Object.assign({}, ms, { id: "d" + (i + 1) }); });
        D.pcFiles = padToMin((D.pcFiles || Array.of()).map(function(pf) { return Object.assign({ icon: "📁", type: "加密档案", name: pf.title || "绝密文件" }, pf, { name: pickStr(pf, Array.of("name", "title")) || "绝密文件", detail: pickStr(pf, Array.of("detail", "desc", "txt", "text", "secret")) }); }), pcPool26, 8).map(function(pf, i){ return Object.assign({}, pf, { id: "f" + (i + 1) }); });
      }
      if (Array.isArray(D.carItems) && D.carItems.length) D.carItems = D.carItems.map(function(c, i) { return Object.assign({ id: "ci" + (i + 1), zone: c.zone || "glove", icon: c.icon || "✨", name: pickStr(c, Array.of("name", "title")) || "车载私物", loc: c.loc || "副驾储物格", sub: c.sub || "专属备品", detail: pickStr(c, Array.of("detail", "desc", "txt")) }, c, { id: "ci" + (i + 1) }); });
      if (id === 27 && Array.isArray(D.gpsLogs) && D.gpsLogs.length) D.gpsLogs = padToMin(D.gpsLogs.map(function(gl, idx) { const dt = (gl.note && gl.detail && gl.note !== gl.detail) ? (gl.note + "（" + gl.detail + "）") : pickStr(gl, Array.of("detail", "note", "desc", "secret", "txt")); return Object.assign({ type: "📍 GPS 停留轨迹 #0" + (idx + 1), time: "深夜驻留", loc: gl.place || "私密停留点" }, gl, { detail: dt }); }), Array.of({ type: "📍 深夜守护轨迹", time: "01:40 · 停留55分钟", loc: uLoc + "楼下", detail: "看着你窗户灯熄灭才离开。" }, { type: "📍 绕路买甜点轨迹", time: "18:15 · 绕行28公里", loc: "老字号手作甜品铺", detail: "横跨半座城去买刚出炉的第一锅。" }, { type: "📍 秘密踩点轨迹", time: "14:20 · 停留40分钟", loc: "手作定制工坊", detail: "亲自核对礼物内圈刻字。" }), 5).map(function(gl, i){ return Object.assign({}, gl, { id: "r" + (i + 1) }); });
    } else if (id === 28 || id === 29) {
      if (Array.isArray(D.whiskies) && D.whiskies.length) D.whiskies = D.whiskies.map(function(w, i) { return Object.assign({ id: "w" + (i + 1), name: pickStr(w, Array.of("name", "title")) || "私人典藏单一麦芽", abv: w.abv || "48.5%", left: toNum(w.left, 65), notes: w.notes || "前调雪莉果香｜尾韵檀木", desc: pickStr(w, Array.of("desc", "txt")) }, w, { id: "w" + (i + 1), left: toNum(w.left, 65) }); });
      if (Array.isArray(D.cigars) && D.cigars.length) D.cigars = D.cigars.map(function(c, i) { return Object.assign({ id: "cg" + (i + 1), name: pickStr(c, Array.of("name", "title")) || "极细低焦典藏款", tar: c.tar || "1mg 超低焦", box: c.box || "纯银随身匣", desc: pickStr(c, Array.of("desc", "txt")) }, c, { id: "cg" + (i + 1) }); });
      if (Array.isArray(D.cameras) && D.cameras.length) {
        const camDef = Array.of(Array.of("① 书房工作台", "🎛️", cName + "坐在桌前，手边放着你的杯子。", "正无意识摩挲你们的合照相框！", "清晰看见垂眸浓密眼睫与锁骨。"), Array.of("② 卧室床头区", "🛏️", "暖灯亮着，玩偶摆在枕边。", "床头温着蜂蜜水与助眠香薰。", "他枕旁压着属于你的贴身小物件。"), Array.of("③ 厨房料理台", "🍲", "砂锅咕嘟冒着甜香热气。", "墙上贴着你的忌口便签。", "保温档精准锁定在 55°C。"), Array.of("④ 衣帽收纳区", "👔", "你的衣物挂在最顺手C位。", "抽屉顶格锁着写有你缩写的礼盒。", "他的外套与你的衣服紧挨一起。"), Array.of("⑤ 阳台花草角", "🐾", "盆栽盛开，软垫铺在阳光下。", "喂食器录着你们俩的呼唤声。", "花牌写着『赠吾爱 " + uName + "』。"), Array.of("⑥ 玄关走廊", "🚘", "感应灯亮起，脚步声走近。", "他提着刚买回来的宵夜礼袋。", "低头看你消息时满眼宠溺笑意。")).map(function(r){ return { name: r.at(0), icon: r.at(1), status: "LIVE · 在线", z1: "1x 广角：" + r.at(2), z4: "4x 特写：" + r.at(3), z8: "8x 微距：" + r.at(4) }; });
        D.cameras = padToMin(D.cameras.map(function(cm) { const d = pickStr(cm, Array.of("desc", "txt", "text")) || "高清画面传输中"; return Object.assign({ name: cm.title || "高清机位", icon: "📹", status: "LIVE", z1: "1x 广角：" + d, z4: "4x 特写：" + d, z8: "8x 微距：" + d }, cm); }), camDef, 6).map(function(cm, i){ return Object.assign({}, cm, { id: "cam" + (i + 1) }); });
      }
    } else if (id === 30 || id === 31) {
      if (Array.isArray(D.vouchers) && D.vouchers.length) D.vouchers = D.vouchers.map(function(v, i) { return Object.assign({ id: "v" + (i + 1), cat: v.cat || "venue", title: pickStr(v, Array.of("title", "name")) || "专属特权副券", sub: pickStr(v, Array.of("sub", "desc")) || "凭券享最高优先级通道", torn: Boolean(v.torn), fb: pickStr(v, Array.of("fb", "result")) || "✅ 核销成功！已为你开启专属特权通道！" }, v, { id: "v" + (i + 1) }); });
      if (Array.isArray(D.stubs) && D.stubs.length) D.stubs = padToMin(D.stubs.map(function(sb) { return Object.assign({ type: "comp", icon: "🎟️", title: "典藏票根", date: sb.time || "纪念场", seat: "VIP 01" }, sb, { back: pickStr(sb, Array.of("back", "secret", "note", "desc")) || ("✒️ 留给 " + uName + " 的专属席。 —— " + cName) }); }), Array.of({ type: "comp", icon: "👑", title: "家属预留首排赠票", date: "特邀场", seat: "首排正中", back: "“提前半月给你留好的位置。 —— " + cName + "”" }, { type: "solo", icon: "🎬", title: "午夜场双人电影票根", date: "浪漫夜", seat: "最佳情侣座", back: "“全程光顾着在黑暗里牵你的手了。”" }, { type: "comp", icon: "🎡", title: "摩天轮夜景双人票", date: "初雪夜", seat: "星空舱", back: "“升到顶点许的愿全和你有关。”" }, { type: "solo", icon: "🚄", title: "双人并肩出行纪念车票", date: "纪念日", seat: "靠窗连座", back: "“想看海随时陪你出发。”" }), 6).map(function(sb, i){ return Object.assign({}, sb, { id: "s" + (i + 1) }); });
      if (Array.isArray(D.dilemmas) && D.dilemmas.length) D.dilemmas = padToMin(D.dilemmas.map(function(dl) { return Object.assign({ q: dl.title || "二选一送命题", optA: dl.a || "选项A", optB: dl.b || "选项B", resA: dl.replyA || "他低笑揽紧你。", resB: dl.replyB || "他挑眉扣紧十指。" }, dl); }), Array.of({ q: "重要工作现场 vs 我委屈说不舒服，选哪边？", optA: "先忙工作", optB: "立刻赶来找我", resA: "他摇头：“工作可以推，让你受委屈我不原谅自己。”", resB: "他扣紧你：“天大的事也比不上你。”" }, { q: "别人塞纸条要我微信怎么办？", optA: "装不在意", optB: "当场宣示主权", resA: "他气笑：“我能酸得三天睡不着。”", resB: "他捏你脸颊：“当面十指紧扣把你带走。”" }), 6).map(function(dl, i){ return Object.assign({}, dl, { id: "d" + (i + 1) }); });
    } else if (id === 32 || id === 33) {
      if (Array.isArray(D.scratchCards) && (D.scratchCards.length < 12 || !D.scratchCards.at(0).wish)) delete D.scratchCards;
      if (Array.isArray(D.capsules) && D.capsules.length) D.capsules = padToMin(D.capsules.map(function(cp) { const cb = attachTransHtml(pickStr(cp, Array.of("body", "text", "txt", "content")), pickStr(cp, Array.of("tr", "trans")), "#D97706"), rd = pickStr(cp, Array.of("tag", "date", "time")) || "心动时刻", ct = rd.includes("封存") ? rd : ("封存于 · " + rd), io = (cp.open !== undefined) ? Boolean(cp.open) : Boolean(cp.unlocked); return Object.assign({}, cp, { tag: ct, date: ct, title: String(cp.title || "⏳ 时间胶囊"), open: io, unlocked: io, body: cb, text: cb, txt: cb }); }), Array.of({ tag: "封存于 · 初见夜", title: "⏳ 初遇手札", open: true, body: "第一眼见你时表面镇定，手心早攥出汗了。 —— " + cName }, { tag: "封存于 · 确认日", title: "⏳ 枕边承诺", open: false, body: "遇到 " + uName + " 之后，未来每一页都是你。" }, { tag: "封存于 · 深夜独白", title: "⏳ 十周年情书", open: false, body: "你在我这里永远拥有被偏爱的最高特权。" }), 5).map(function(cp, i){ return Object.assign({}, cp, { id: "cp" + (i + 1) }); });
      D.initDistKm = toFloat(D.initDistKm, 2.6);
      if (Array.isArray(D.footprints) && D.footprints.length) D.footprints = padToMin(D.footprints.map(function(fp) { if (typeof fp === "string") return { time: "今日稍早", place: "秘密绕路坐标", stay: "驻留 20 分钟", speed: "绕行前往", secret: fp, loc: "秘密绕路坐标", note: fp }; const rt = String(fp.time || "今日稍早"), sm = rt.match(/[（(]([^）)]*停留[^）)]*)[）)]/), pl = pickStr(fp, Array.of("place", "loc")) || "私密坐标", sc = pickStr(fp, Array.of("secret", "note", "act", "desc", "txt")); return Object.assign({}, fp, { time: rt.replace(/[（(][^）)]*停留[^）)]*[）)]/g, "").trim() || rt, place: pl, loc: pl, stay: fp.stay || (sm ? sm.at(1) : "驻留 25 分钟"), speed: fp.speed || "专程绕行", secret: sc, note: sc }); }), Array.of({ time: "18:40", place: "手作甜品铺", stay: "停留 22 分钟", speed: "专程绕路", secret: "绕了大半座城去买你念叨的热甜品。" }, { time: "15:10", place: "定制手作店", stay: "停留 45 分钟", speed: "慢逛", secret: "亲自核对了信物内圈的刻字。" }, { time: "昨晚 01:30", place: uLoc + "楼下", stay: "驻留 35 分钟", speed: "静默守护", secret: "看着你窗户灯熄灭才安心离开。" }), 6);
    } else if (id === 34) {
      if (Array.isArray(D.cecePosts) && D.cecePosts.length) D.cecePosts = D.cecePosts.map(function(p) { return Object.assign({ user: p.u || "星盘小玫瑰", tag: p.tag || "合盘宿命", q: pickStr(p, Array.of("q", "title")) || "求断合盘正缘配置！", a: pickStr(p, Array.of("a", "body", "desc")) || "🔮 金V咨询师：金火合相宿命感极强，天生一对正缘锁死！" }, p); });
      Array.of("charBirthObj", "userBirthObj").forEach(function(bk, bi) { const bo = Reflect.get(D, bk); if (bo && typeof bo === "object") Reflect.set(D, bk, { y: toNum(bo.y || bo.year, bi === 0 ? 1996 : 2001), m: Math.min(12, Math.max(1, toNum(bo.m || bo.month, bi === 0 ? 10 : 5))), d: Math.min(31, Math.max(1, toNum(bo.d || bo.day, 18))), h: Math.min(23, Math.max(0, toNum(bo.h !== undefined ? bo.h : bo.hour, 12))), min: Math.min(59, Math.max(0, toNum(bo.min !== undefined ? bo.min : bo.minute, 30))), gender: String(bo.gender || (bi === 0 ? "乾造(男)" : "坤造(女)")), city: String(bo.city || "同城") }); });
    } else if (id === 35) {
      if (Array.isArray(D.giftBoxes) && D.giftBoxes.length) D.giftBoxes = padToMin(D.giftBoxes.map(function(bx) { return Object.assign({ icon: "🎁", title: "心意礼盒", ribbon: "真丝缎带 + 火漆印扣", scent: "雪松冷香", card: "“唯独衬你。 —— " + cName + "”", item: bx.gift || "专属心意礼物", react: cName + " 秒回：“尺码分毫不差，果然衬你。”" }, bx); }), Array.of(Array.of("💎", "丝绒定制首饰匣", "双人缩写项链"), Array.of("🌹", "永生玫瑰八音盒", "心跳声纹定制音乐盒"), Array.of("🧣", "软糯羊绒暖冬礼盒", "熏满他气息的加厚围巾"), Array.of("🔑", "同居钥匙礼盒", "录好指纹的门匙与卡片"), Array.of("🍾", "微醺甜白礼匣", "印有你名字的晚安甜酒"), Array.of("🧸", "安抚玩偶礼盒", "内置贴耳哄睡语音玩偶")).map(function(r){ return { icon: r.at(0), title: r.at(1), ribbon: "缎带 + 火漆印扣", scent: "清冽雪松香", card: "“看到它就觉得衬你。 —— " + cName + "”", item: r.at(2), react: cName + " 秒回：“天生该归我宠着。”" }; }), 6).map(function(bx, i){ return Object.assign({}, bx, { id: "bx" + (i + 1) }); });
      if (Array.isArray(D.relics) && D.relics.length) D.relics = padToMin(D.relics.map(function(rl) { return Object.assign({ icon: "💍", name: "定情信物", date: "珍藏" }, rl, { story: pickStr(rl, Array.of("story", "desc", "text")) }); }), Array.of(Array.of("🎟️", "初遇纪念票根", "心动起点", "平整夹在最珍视的书页里。"), Array.of("🧣", "共裹过的长围巾", "暖冬印记", "早被两人气息彻底浸透。"), Array.of("💍", "刻有缩写的素圈", "主权印记", "24小时戴在手上从未摘下。"), Array.of("🔑", "双人小窝门匙", "同频归宿", "交给你那天起就有了家。"), Array.of("📸", "舍不得删的合照", "偷笑瞬间", "设成了手机永久锁屏。"), Array.of("🧸", "街头抓的玩偶", "烟火日常", "研究半小时攻略夹出来的。"), Array.of("☕", "成对陶瓷马克杯", "清晨烟火", "把手拼成一颗爱心。"), Array.of("🩹", "卡通创可贴包装", "心软时刻", "夹进了他的随身手账本里。"), Array.of("🎵", "声纹定制八音盒", "声纹定情", "深夜录下的专属摇篮曲。"), Array.of("🌹", "第一束干花标本", "永不凋零", "被他妥帖保存在玻璃罩里。")).map(function(r){ return { icon: r.at(0), name: r.at(1), date: r.at(2), story: r.at(3) }; }), 10).map(function(rl, i){ return Object.assign({}, rl, { no: "NO." + String(i + 1).padStart(2, "0") }); });
    } else if (id === 36) {
      const vd10 = Array.of(
        Array.of("凌晨 01:15 · 删改3次未发", "0:38", "134 BPM", "刚忙完回到房间，满脑子都是你笑起来的样子，想现在过去抱你又怕吵醒你……晚安，我的小朋友。", "听到外放里沙哑的低喃，" + cName + " 耳根微红一把按住你手机：“半夜乱翻什么草稿箱。”"),
        Array.of("凌晨 01:48 · 深夜独白未发", "0:45", "128 BPM", "累到一半把你白天发的那条三秒语音循环听了二十遍，突然就又有力气了。", "他轻咳偏过头，手指却勾住你：“嗯，你就是我的充电宝，不准笑我。”"),
        Array.of("凌晨 02:20 · 吃醋碎念未发", "0:31", "139 BPM", "今天看你对着别人笑得那么甜，心里酸得厉害……以后那种笑只准留给我一个人看，听见没？", "他捏住你下巴低哼：“既然都偷听到了，现在补哄我一句不过分吧？”"),
        Array.of("凌晨 02:55 · 趁你熟睡偷录", "0:52", "118 BPM", "听着你均匀的呼吸声才觉得踏实。遇到 " + uName + " 之前我没想过归宿是什么样，现在全想好了，全是你。", "他将你捞进怀里下巴抵着你发顶：“每一个字都作数，一辈子有效。”"),
        Array.of("昨日 23:40 · 练习称呼未发", "0:26", "142 BPM", "宝宝……老婆……乖乖……啧，怎么每换一种叫法心跳都这么快。", "他耳尖红透捂住你的耳朵：“那段是试麦！……你想听哪个，以后私下天天叫给你听。”"),
        Array.of("雨夜 00:35 · 楼下静候未发", "0:41", "124 BPM", "在你家楼下站了半小时看窗户。只要知道你在上面安稳睡着，吹会儿冷风也觉得甜。", "他握住你微凉指尖揣进兜里：“下次不傻等了，直接上楼抱你。”"),
        Array.of("清晨 06:10 · 早起凝视未发", "0:29", "116 BPM", "看你卷着被子只露出一小撮呆毛，差点没忍住把今天所有事全推了陪你赖床。", "他低笑刮了刮你鼻尖：“今晚早点回来赔你一整晚赖床时间。”"),
        Array.of("午后 15:20 · 想念走神未发", "0:33", "130 BPM", "刚路过橱窗看见一件很衬你的衣服，已经悄悄买回来放好了，晚上穿给我看。", "他眼神微暗贴近你耳畔：“你的尺码我闭着眼都能报准。”"),
        Array.of("深夜 03:08 · 微醺真心话", "0:49", "136 BPM", "外头人人都觉得我不好接近，只有我自己清楚，所有的软肋早就双手奉到 " + uName + " 手里了。", "他扣紧你十指吻在手背上：“醉话也是真话，命都是你的。”"),
        Array.of("凌晨 04:02 · 哄睡轻哼未发", "0:58", "112 BPM", "怕语音提示音震醒你，录在草稿箱里替我说声我爱你……好梦，明天睁眼第一秒见。", "他温柔替你理好鬓发：“以后不用录草稿了，每晚当面贴着耳朵哄你睡。”")
      ).map(function(r) { return { time: r.at(0), dur: r.at(1), bpm: r.at(2), txt: r.at(3), text: r.at(3), react: r.at(4) }; });
      if (Array.isArray(D.voiceDrafts) && D.voiceDrafts.length) {
        const mappedVd = D.voiceDrafts.map(function(vd, idx) {
          const vt = pickStr(vd, Array.of("txt", "text", "body", "t", "_txt"));
          const rt = pickStr(vd, Array.of("react", "shame", "reply", "res", "_react")) || ("听到手机公放出这段录音，" + cName + " 耳根微红伸手按住了你的屏幕。");
          const tm = (vd.tag && vd.time && !String(vd.time).includes(vd.tag)) ? (vd.time + " · " + vd.tag) : (vd.time || "凌晨未发草稿");
          return Object.assign({}, vd, { time: tm, dur: vd.dur || "0:42", bpm: vd.bpm || ((122 + idx * 5) + " BPM"), txt: attachTransHtml(vt, pickStr(vd, Array.of("tr", "trans")), "#A855F7"), text: vt, react: rt });
        });
        D.voiceDrafts = padToMin(mappedVd, vd10, 10).map(function(vd, i) { return Object.assign({}, vd, { id: "vd" + (i + 1) }); });
      }
      if (Array.isArray(D.recorderFiles) && D.recorderFiles.length) D.recorderFiles = padToMin(D.recorderFiles.map(function(rf) { const dt = attachTransHtml(pickStr(rf, Array.of("txt", "text", "desc", "body")), pickStr(rf, Array.of("tr", "trans")), "#A855F7"); return Object.assign({ title: "Rec_私密录音.wav", dur: "00:35" }, rf, { txt: dt, desc: dt, text: dt }); }), Array.of({ title: "Rec_01_备忘叮嘱.wav", dur: "00:32", txt: "记住她胃娇气不耐寒，所有饮品一律温热去冰。" }, { title: "Rec_02_灵感哼唱.wav", dur: "00:48", txt: "低沉温柔的清唱旋律，尾音轻唤了一声你的小名。" }, { title: "Rec_03_惊喜筹备.wav", dur: "00:25", txt: "提前备好她念叨好久的小礼物，不许走漏半点风声。" }), 4).map(function(rf, i){ return Object.assign({}, rf, { id: "rf" + (i + 1) }); });
      if (Array.isArray(D.noiseClips) && D.noiseClips.length) D.noiseClips = padToMin(D.noiseClips.map(function(nc) { const st = attachTransHtml(pickStr(nc, Array.of("secret", "hidden", "clear", "txt", "text")), pickStr(nc, Array.of("tr", "trans")), "#A855F7"); return Object.assign({ title: "底噪采样.wav", surf: nc.surface || "表面：环境白噪音" }, nc, { secret: st, hidden: st, txt: st }); }), Array.of({ title: "Clip_01_深夜环境音.wav", surf: "表面：安静的翻书声与微风", secret: "🔊 +24dB 声纹破译：极轻的叹息“好想把 " + uName + " 藏起来只给我一个人看。”" }, { title: "Clip_02_挂断前1秒.wav", surf: "表面：微弱电流底噪", secret: "🔊 +24dB 声纹破译：贴着听筒落下一记轻吻“晚安，小祖宗。”" }, { title: "Clip_03_伴奏尾音采样.wav", surf: "表面：混响渐弱", secret: "🔊 +24dB 声纹破译：双人同频的 138 BPM 心跳采样与气音低笑。" }), 4).map(function(nc, i){ return Object.assign({}, nc, { id: "nc" + (i + 1) }); });
    } else if (id === 37) {
      const rawGm = D.ghostMemos || D.memos || D.memo || D.notes;
      if (Array.isArray(rawGm) && rawGm.length) D.ghostMemos = toPlainStrList(rawGm);
      if (Array.isArray(D.lockedApps) && D.lockedApps.length) D.lockedApps = D.lockedApps.map(function(la, i) { return Object.assign({ id: i + 1, name: la.title || "手机应用", desc: la.txt || "已被贴封条接管", locked: la.locked !== undefined ? Boolean(la.locked) : true }, la, { id: i + 1 }); });
      if (Array.isArray(D.albumDoodles) && D.albumDoodles.length) D.albumDoodles = D.albumDoodles.map(function(ad) { return Object.assign({ icon: ad.emoji || "🎨", title: ad.name || "相册照片", sub: ad.desc || "鬼手涂鸦", toast: "👻 " + cName + "：“只准看我！”", hot: Boolean(ad.hot) }, ad); });
    }
    return D;
  }

  function attachApp01Hooks(P, D) {
    const timer = setInterval(function() {
      if (!window.M1) return; clearInterval(timer);
      window.M1.toggleLike = function(pid) {
        const p = (D.posts || Array.of()).find(function(x) { return x.id == pid; }); if (!p) return;
        p.likes = p.likes || Array.of();
        const u = D.userName || "我", idx = p.likes.indexOf(u);
        if (idx === -1) { p.likes.unshift(u); P.vibrate(18); P.burst("❤️", "rise", 8); P.toast("❤️ 已点赞！"); P.log("在朋友圈给「" + (p.who === "char" ? D.charName : (p.name || u)) + "」点了赞"); }
        else { p.likes.splice(idx, 1); P.vibrate(10); P.toast("已取消点赞"); }
        const curOn = document.querySelector(".m1-fbar .on"), tTxt = curOn ? curOn.textContent : "";
        window.M1.setTab(tTxt.includes("只看") ? "char" : (tTxt.includes("仅我") ? "only" : (tTxt.includes("相册") ? "me" : "all")));
      };
      function bindLikes() {
        document.querySelectorAll(".m1-row").forEach(function(row) {
          const cmtBtn = row.querySelector("button.m1-btn[onclick*='M1.cmt']"); if (!cmtBtn) return;
          const m = (cmtBtn.getAttribute("onclick") || "").match(/M1\.cmt\(([^)]+)\)/); if (!m) return;
          const pid = m.at(1), p = (D.posts || Array.of()).find(function(x) { return x.id == pid; }); if (!p) return;
          const liked = (p.likes || Array.of()).includes(D.userName || "我");
          const lkLine = row.querySelector(".m1-lkline");
          if (lkLine && !lkLine.dataset.bound) { lkLine.dataset.bound = "1"; lkLine.style.cursor = "pointer"; lkLine.onclick = function() { window.M1.toggleLike(pid); setTimeout(bindLikes, 30); }; }
          const metaBox = row.querySelector(".m1-meta > div");
          if (metaBox && !metaBox.querySelector(".m1-like-pill")) {
            const btn = document.createElement("span"); btn.className = "m1-like-pill";
            btn.style.cssText = "padding:2px 8px;border-radius:6px;cursor:pointer;font-size:10.5px;font-weight:800;background:" + (liked ? "#FFE4E6" : "var(--sub)") + ";color:" + (liked ? "#E11D48" : "var(--lnk)");
            btn.innerHTML = liked ? "❤️ 已赞" : "🤍 赞";
            btn.onclick = function() { window.M1.toggleLike(pid); setTimeout(bindLikes, 30); };
            metaBox.prepend(btn);
          }
        });
      }
      bindLikes(); P.stage().addEventListener("click", function() { setTimeout(bindLikes, 40); });
    }, 70);
  }

  function attachApp03Hooks(P, D) {
    const timer = setInterval(function() {
      if (!window.WB) return; clearInterval(timer);
      if (typeof window.WB.jump === "function" && !window.WB.__jumpHooked) {
        const origJump = window.WB.jump;
        window.WB.__jumpHooked = true;
        window.WB.jump = function(tp) {
          if (tp && typeof D.__ensureTopicFeeds === "function") D.__ensureTopicFeeds(tp);
          return origJump.apply(this, arguments);
        };
      }
    }, 60);
  }

  function loadFast(file, cb) {
    let done = false;
    function finish() { if (done) return; done = true; if (cb) cb(); }
    const s1 = document.createElement("script"); s1.src = CDN_A + file + ".js"; s1.onload = finish;
    const fbTimer = setTimeout(function() {
      if (done) return;
      const s2 = document.createElement("script"); s2.src = CDN_B + file + ".js"; s2.onload = finish; document.head.appendChild(s2);
    }, 1800);
    s1.onerror = function() {
      clearTimeout(fbTimer); if (done) return;
      const s2 = document.createElement("script"); s2.src = CDN_B + file + ".js"; s2.onload = finish; document.head.appendChild(s2);
    };
    document.head.appendChild(s1);
  }

  async function fetchTextFast(file) {
    try { const r = await fetch(CDN_A + file + ".js"); if (r.ok) return await r.text(); } catch (e) {}
    return await fetch(CDN_B + file + ".js").then(function(r){ return r.text(); });
  }

  async function loadPatchedV3a(P, D, id) {
    if (!window.PRISM_V3 || !window.PRISM_V3.__v21Patched) {
      try {
        let code = await fetchTextFast("v3a");
        code = code
          .replace("[...(D.customFoods || []), ...BASE_FOOD]", "window.__prismMerge13(D.customFoods, BASE_FOOD, false, D.__wealthTier, D.__mustIds13)")
          .replace("[...(D.customSecrets || []), ...BASE_SECRET]", "window.__prismMerge13(D.customSecrets, BASE_SECRET, true, D.__wealthTier, D.__mustIds13)")
          .replace("[...(D.customGoods || []), ...BASE_GOODS]", "window.__prismMerge14(D.customGoods, BASE_GOODS, D.__wealthTier, D.__mustIds14)")
          .replace(/7款/g, "智能配比")
          .replace("window.APP13 = {", "window.APP13 = { setPTier(t){st.pTier=st.pTier===t?'':t;P.vibrate(10);draw();},")
          .replace("const shown=pool.filter(it=>st.kw?(it.name.includes(st.kw)||it.desc.includes(st.kw)):it.cat===st.cat);", "const shown=pool.filter(it=>(st.kw?(it.name.includes(st.kw)||it.desc.includes(st.kw)):it.cat===st.cat)&&(!st.pTier||(st.pTier==='low'?it.price<=39:(st.pTier==='mid'?(it.price>39&&it.price<=168):it.price>168))));")
          .replace('<div class="p13-body">', '<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${[["","🎲 智能家境推荐"],["low","🪙 平价烟火(≤¥39)"],["mid","✨ 品质日常"],["lux","👑 星厨高定"]].map(x=>`<span onclick="APP13.setPTier(\'${x.at(0)}\')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(st.pTier||\'\')===x.at(0)?\'#C69C53\':\'rgba(150,145,135,.16)\'};color:${(st.pTier||\'\')===x.at(0)?\'#FFF\':\'inherit\'}">${x.at(1)}</span>`).join("")}</div><div class="p13-body">')
          .replace("window.APP14 = {", "window.APP14 = { setPTier(t){st.pTier=st.pTier===t?'':t;P.vibrate(10);draw();},")
          .replace('.filter(g=>(st.cat==="all"||g.cat===st.cat)&&(!st.kw||g.name.includes(st.kw)||g.desc.includes(st.kw)));', '.filter(g=>(st.cat==="all"||g.cat===st.cat)&&(!st.kw||g.name.includes(st.kw)||g.desc.includes(st.kw))&&(!st.pTier||(st.pTier==="low"?g.price<=99:(st.pTier==="mid"?(g.price>99&&g.price<=3999):g.price>3999))));')
          .replace('<div class="p14-grid">', '<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${[["","🎲 智能家境推荐"],["low","🪙 平价宝藏(≤¥99)"],["mid","✨ 轻奢品质"],["lux","👑 专柜高定"]].map(x=>`<span onclick="APP14.setPTier(\'${x.at(0)}\')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(st.pTier||\'\')===x.at(0)?\'#FF4D2D\':\'rgba(145,150,165,.16)\'};color:${(st.pTier||\'\')===x.at(0)?\'#FFF\':\'inherit\'}">${x.at(1)}</span>`).join("")}</div><div class="p14-grid">')
          .replace("PRISM LUXURY · 8大频道", "PRISM MALL · 按家境大数据千人千面推荐")
          .replace("顶奢成衣 · 贵妇美妆 · 传世珠宝 · 超跑包岛孤品", "平价烟火宝藏 ⇄ 专柜顶奢孤品 · 动态真实配比")
          .replace("from:`米兰/巴黎保税仓 ➔ ${uCity}`", "from:(amt<500?`同城优选驿站仓 ➔ ${uCity}`:`米兰/巴黎保税仓 ➔ ${uCity}`)")
          .replace('"独立结账的小富婆，要不要发给我给你报销当零花钱？"', '(amt<300?"自己挑的高性价比好物已妥妥拿下，精打细算超会买~":"独立买单超潇洒，要不要甩给他报销当零花钱？")')
          .replace(/高定奢品/g, "心仪好物");
        const sc = document.createElement("script"); sc.textContent = code; document.head.appendChild(sc);
        if (window.PRISM_V3) window.PRISM_V3.__v21Patched = true;
      } catch (e) { return loadFast("pod-3"); }
    }
    const fn = window.PRISM_V3 && Reflect.get(window.PRISM_V3, String(id));
    if (typeof fn === "function") fn(P, D);
  }

  async function loadRestoredPod(P, D, id, ns, file, pairStr) {
    const pairIds = pairStr.split(",");
    if (!Reflect.get(window, ns)) Reflect.set(window, ns, {});
    if (typeof Reflect.get(Reflect.get(window, ns), String(id)) !== "function") {
      try {
        let code = await fetchTextFast(file);
        const yrRe = new RegExp("199" + "3", "g");
        if (file === "v5c" || file === "v3b") code = code.replace(yrRe, "传世典藏");
        if (file === "v3b" && (D.charTaboo || D.userTaboo)) {
          const pos = Math.max(0, code.indexOf("charTaboo")), seg = code.slice(pos, pos + 280);
          if (/charTaboo\s*\|\|\s*\[/.test(seg) && !Array.isArray(D.charTaboo)) {
            D.charTaboo = String(D.charTaboo).split(/[·,，；;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
            D.userTaboo = String(D.userTaboo || "").split(/[·,，；;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
          } else if (!/charTaboo\s*\|\|\s*\[/.test(seg) && Array.isArray(D.charTaboo)) {
            D.charTaboo = toPlainStrList(D.charTaboo).join(" · ");
            D.userTaboo = toPlainStrList(D.userTaboo || Array.of()).join(" · ");
          }
        }
        const re = new RegExp("window\\." + ns + "\\s*=\\s*function", "g");
        let idx = 0;
        code = code.replace(re, function() { const k = pairIds.at(idx) || pairIds.at(0); idx += 1; return "window." + ns + '["' + k + '"] = function'; });
        const sc = document.createElement("script"); sc.textContent = code; document.head.appendChild(sc);
      } catch (e) {}
    }
    const fn = Reflect.get(Reflect.get(window, ns), String(id));
    if (typeof fn === "function") fn(P, D);
  }

  window.PRISM_DEV = function(P, D) {
    normalizeData(D);
    if (P && P.state) {
      if (D.charAva && !P.state.charAva) P.state.charAva = D.charAva;
      if (D.userAva && !P.state.userAva) P.state.userAva = D.userAva;
    }
    updateTopEnvBar(D);
    setTimeout(function() { updateTopEnvBar(D); }, 60);

    const id = D.appId;
    if ((D.universalMode === true && id >= 38) || id >= 39 || id < 1) return renderInfinitePro(P, D);
    if (id === 5 || id === 6 || id === 8 || id === 9) {
      return loadFast("v12-pro", function() {
        if (window.PRISM_PRO && typeof Reflect.get(window.PRISM_PRO, id) === "function") Reflect.get(window.PRISM_PRO, id)(P, D);
      });
    }
    if (id <= 7) {
      return loadFast("v1-router", function() {
        if (id === 1) attachApp01Hooks(P, D);
        if (id === 3) attachApp03Hooks(P, D);
      });
    }
    if (id === 10 || id === 11) {
      return loadFast("v2b", function() {
        if (id === 10) attachApp10DomObserver(P, D);
      });
    }
    if (id === 12) {
      fetchTextFast("v2c").then(function(code) {
        const tlKeys = Array.from(new Set((code.match(/\btl\.([a-zA-Z0-9_]+)/g) || Array.of()).map(function(x) { return x.slice(3); })));
        (D.timeline || Array.of()).forEach(function(it) { tlKeys.forEach(function(k) { if (Reflect.get(it, k) === undefined) Reflect.set(it, k, it.secret || it.title || ""); }); });
        loadFast("v2c");
      }).catch(function() { loadFast("v2c"); });
      return;
    }
    if (id === 13 || id === 14) return loadPatchedV3a(P, D, id);
    if (id === 15 || id === 16) return loadRestoredPod(P, D, id, "PRISM_V3", "v3b", "15,16");
    if (id <= 17) return loadFast("pod-3");
    if (id <= 23) {
      const v4Cfg = { "18":{f:"v4a",p:"18,19"}, "19":{f:"v4a",p:"18,19"}, "20":{f:"v4b",p:"20,21"}, "21":{f:"v4b",p:"20,21"}, "22":{f:"v4c",p:"22,23"}, "23":{f:"v4c",p:"22,23"} };
      const c4 = Reflect.get(v4Cfg, String(id));
      return loadRestoredPod(P, D, id, "PRISM_V4", c4.f, c4.p);
    }
    if (id <= 29) {
      const v5Cfg = { "24":{f:"v5a",p:"24,25"}, "25":{f:"v5a",p:"24,25"}, "26":{f:"v5b",p:"26,27"}, "27":{f:"v5b",p:"26,27"}, "28":{f:"v5c",p:"28,29"}, "29":{f:"v5c",p:"28,29"} };
      const c5 = Reflect.get(v5Cfg, String(id));
      return loadRestoredPod(P, D, id, "PRISM_V5", c5.f, c5.p);
    }
    if (id <= 36) {
      const v6Map = { "30":"v6a", "31":"v6a", "32":"v6b", "33":"v6b", "34":"v6c-clean", "35":"v6d", "36":"v6d" };
      return loadFast(Reflect.get(v6Map, String(id)), function() {
        if (window.PRISM_V6 && typeof Reflect.get(window.PRISM_V6, id) === "function") Reflect.get(window.PRISM_V6, id)(P, D);
      });
    }
    if (id <= 38) {
      return loadFast(id === 38 ? "v7b-origin" : "v7a-dynamic", function() {
        if (window.PRISM_V7 && typeof Reflect.get(window.PRISM_V7, id) === "function") Reflect.get(window.PRISM_V7, id)(P, D);
      });
    }
    return renderInfinitePro(P, D);
  };

  if (window.PrismOS && document.getElementById("prism-stage")) {
    window.PRISM_DEV(window.PrismOS, window.PrismOS.data || window.PRISM_DATA || {});
  }
})();
