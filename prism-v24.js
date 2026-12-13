(function() {
  const CDN_A = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const CDN_B = "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);
  const put = (o, k, v) => { Reflect.set(o, k, v); return v; };

  function toBigNum(v, fb) {
    if (typeof v === "number" && !isNaN(v)) return Math.round(v);
    const s = String(v ?? "").trim(); if (!s) return fb;
    const n = parseFloat(s.replace(/[^0-9.-]/g, ""));
    if (isNaN(n)) return fb;
    if (/[亿]/.test(s) && n < 100000) return Math.round(n * 100000000);
    if (/[万wW]/.test(s) && n < 1000000) return Math.round(n * 10000);
    return Math.round(n);
  }

  function shuffle(arr) {
    const a = Array.isArray(arr) ? arr.map(x => Array.isArray(x) ? x.slice() : x) : Array.of();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a.at(i); put(a, i, a.at(j)); put(a, j, tmp);
    }
    return a;
  }
  const sampleN = (arr, n) => shuffle(arr).slice(0, Math.max(0, n));
  const stripClk = (s) => String(s || "").replace(new RegExp("\\b((?:0|1)?\\d|2(?:0|1|2|3)):(?:0|1|2|3|4|5)\\d\\b", "g"), "").replace(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/g, "").trim();

  function isUltraRich(D) {
    const raw = String(D.priceTier || D.userWealth || D.wealth || D.tier || D.econ || D.userClass || "").toLowerCase();
    if (/low|budget|poor|civil|student|贫|穷|平民|拮据|打工|寒门|清贫|工薪|学生|省钱|兼职|普通家境/.test(raw)) return false;
    if (/high|rich|lux|vip|heiress|elite|billion|富|豪门|千金|大小姐|财阀|顶奢|顶豪|神豪|首富|名媛|阔绰|优渥|世家/.test(raw)) return true;
    const uLoc = String(D.userCity || "");
    if (/庄园|别墅|半山|顶层|大平层|私宅|公馆|汉南洞|清潭洞|浅水湾|汤臣|古堡|总统套|海岛|游艇|停机坪/.test(uLoc)) return true;
    const ps = Array.of();
    Array.of(D.customFoods, D.foods, D.customGoods, D.goods, D.items, D.orders, D.bills).forEach(l => {
      if (Array.isArray(l)) l.forEach(x => ps.push(Array.isArray(x) ? toBigNum(x.at(4), 0) : (x && typeof x === "object" ? toBigNum(x.price ?? x.total ?? x.amt, 0) : 0)));
    });
    const vp = ps.filter(p => p > 0);
    return vp.length > 0 && (vp.reduce((a, b) => a + b, 0) / vp.length >= 260);
  }

  const parse8 = (str) => str.trim().split("\n").map(l => { const p = l.split("|"); put(p, 4, Number(p.at(4))); return p; });
  const parse9 = (str) => str.trim().split("\n").map(l => { const p = l.split("|"); put(p, 4, Number(p.at(4))); put(p, 7, String(p.at(7) || "").split("/")); put(p, 8, Number(p.at(8))); return p; });

  /* 13号外卖 · 万元～几十万级「皇室空运御膳池」 */
  const ULTRA_FOOD = parse8(`uf1|soup|阿尔巴极品白松露炖百年老鳌黄鱼胶王|湾流专机空运整颗白松露现刨，拍卖级老鳌鱼胶原盅|38800|💎 财阀御膳|🍲|皇室私厨随行侍餐
uf2|soup|极品头期金丝血燕配伊朗藏红花金箔盅|特供盏王文火慢炖，24K食用纯金箔铺面温养|19800|💎 顶豪滋补|🥣|全球仅12位黑卡席
uf3|main|湾流专机冰鲜·蓝鳍金枪鱼大腹鱼子酱全席|当日丰洲标王大腹，配里海百年白鲟黄金鱼子酱|68000|💎 专机冷链|🍣|米其林三星主厨现握
uf4|main|1982拉菲慢烩神户A5冠军雪花和牛皇|传奇名庄红酒封汁，大理石霜降入口即化|48800|💎 奢宴天花板|🥩|纯银恒温餐具免回收
uf5|main|整只布列塔尼蓝龙虾配黑松露帝王蟹拆肉釜|主厨白手套拆取蟹腿皇与龙虾钳，劳斯莱斯护送|22800|💎 豪门夜宵|🦞|专属侍餐官摆盘
uf6|snack|里海Almas百年白化鲟黄金鱼子酱(24K纯金罐)|纯金圆盒封装稀世液体黄金，配天然珍珠母贝勺|128000|💎 液体黄金|🥂|防弹恒温冰晶箱押运
uf7|snack|整颗意大利白松露+60月伊比利亚黑标火腿皇|百年橡果窖藏整腿，首席侍肉师上门现片刨松露|29800|💎 顶奢下酒|🍖|侍酒师随车同行
uf8|drink|1945传奇年份罗曼尼康帝+首席侍酒大师专送|勃艮第拍卖级酒王原瓶醒至巅峰，配巴卡拉水晶器|288000|💎 酒中帝王|🍷|武装礼宾车恒温直达
uf9|drink|武夷母树百年老枞水仙冷萃配陈皮官燕露|拍卖级三坑两流核心岩骨花香，成化复刻杯盛装|18800|💎 宗师私茶|🍵|润喉养神传世孤品
uf10|fresh|日本皇室拍卖级冈山晴王+夕张蜜瓜桐木箱|一藤一瓜极致糖度，清晨采摘私人专机午间抵桌|26800|💎 皇室贡果|🍈|附24K纯金镶钻果叉
uf11|fresh|塔斯马尼亚极品红宝石车厘子整箱直升机直提|果径超38mm脆甜爆汁，停机坪冷链直达餐桌|12800|💎 包机鲜果|🍒|冰川活水免洗即食
uf12|med|瑞士蒙特勒抗衰中心24h私人医疗直升机特护箱|含靶向焕活NAD+特调与院长级私人医护随行待命|98000|💎 财阀医疗|🩺|医疗专机5分钟响应
uf13|gift|99999朵厄瓜多尔皇家碎冰蓝玫瑰十车花海|十辆透明礼宾花车直送铺满整座庄园，全城轰动|168000|💎 全城瞩目|💐|20名黑衣礼宾官布场
uf14|gift|巴黎高定甜点主厨飞抵现做九层天鹅绒香槟塔|纯手工糖艺皇冠配香槟瀑布与全套法式花海晚宴|88000|💎 私宅盛宴|🎂|米其林团队上门布景
uf15|pet|高珠工坊18K白金满钻宠物项圈+全年和牛卡|手工满镶南非真钻刻名，主子全年顿顿吃A5和牛|88000|💎 顶豪宠主|👑|私人兽医营养师包年`);

  /* 13号私密馆 · 万元～二十万级「皇室高定私密池」 */
  const ULTRA_SEC = parse8(`us1|hot|18K玫瑰金镶VVS真钻天鹅绒束缚密码箱|瑞士高珠匠打造真金满钻锁扣，内衬极软小羊皮|168000|💎 顶豪禁锢|⛓️|指纹虹膜黑金箱
us2|safe|铂金定制超导热零感深海鱼子玻尿酸奢享匣|殿堂级微米工艺，满载深海鱼子精华极致顺滑|9800|💎 财阀专供|👑|火漆无字纯银匣
us3|toy|瑞士精密声波共振24K纯金镶粉钻唤醒器|医用纯金恒温40°C导热，随呼吸心率智能变频|118000|💎 高珠级藏品|🌹|静音防窃听礼箱
us4|silk|巴黎高定工坊百名绣娘缝制南洋珍珠真丝战袍|耗时半年手工织造，真丝薄如蝉翼缀满天然真珠|268000|💎 孤品战袍|👗|专机量体私密空运
us5|cos|萨维尔街全手工金线刺绣禁欲制服孤品箱|皇家羊绒混桑蚕丝立体剪裁，配纯金肩章鳄鱼皮带|88000|💎 皇室制服|✈️|双人尺码永久买断
us6|lube|格拉斯皇室古法大马士革头道晨露玫瑰纯露油|十万朵清晨玫瑰萃一瓶，全身SPA滑腻留香七日|38800|💎 皇室侍寝|🌹|巴卡拉水晶琉璃瓶
us7|wine|1959传奇年份沙龙香槟王配皇室金箔水晶对杯|苏富比酒窖直出粉金气泡，附两只法国皇室水晶杯|158000|💎 微醺巅峰|🍾|侍酒大师专车送达`);

  /* 14号商城 · 百万～8.8亿级「千亿财阀家族孤品池」 */
  const ULTRA_MALL = parse9(`um1|couture|喜马拉雅尼罗鳄鱼皮18K白金满钻铂金包王|全球配货金字塔尖拍卖级包王，雪山渐变配245颗VVS真钻锁扣|3880000|💎 镇店包王|👜|25cm喜马拉雅满钻孤品|3
um2|couture|巴黎高定周压轴孤品·五万颗粉钻星河拖尾礼服|手工缝制天然切割粉钻与铂金丝，全球唯一尺码改制归档|5600000|💎 全球唯一|👗|高定总监飞抵私宅量体|1
um3|couture|皇家巴尔古津野生银霜紫貂皮拖地长款大衣|皮草皇冠顶峰，轻若云霞流光溢彩温暖入骨|2180000|💎 皇室御寒|🧥|顶奢银霜紫貂孤品版|5
um4|beauty|瑞士LaPrairie铂金基因焕活全年专机冷链密码箱|瑞士实验室按你的基因定制全年鲜活精粹每月专机直达|1680000|💎 基因定制|🫙|全年铂金密码冷链箱|12
um5|beauty|娇兰皇室巴卡拉1L纯金满钻买断配方孤品香水|法国国宝调香师调制专属侍寝香并永久买断全球唯一配方权|2400000|💎 买断配方|🧴|1L纯金满钻水晶皇冠樽|2
um6|jewel|苏富比春拍标王·32.8克拉艳彩粉钻皇室传奇冠冕|GIA最高艳彩内部无瑕评级，欧洲古老皇室传世国宝可拆项链|138000000|💎 1.38亿国宝|👑|皇室冠冕+锁骨链双形态|1
um7|jewel|百达翡丽Grandmaster大师弦音铂金孤品双面表王|20项复杂功能手工雕花表壳，钟表界绝对统治级神作|68000000|💎 表界帝王|⌚|日内瓦总裁专机亲送交割|1
um8|jewel|缅甸抹谷无烧皇家鸽血红宝石满钻高珠全套礼箱|总重82克拉顶级绝矿鸽血红，含冠冕项链耳坠戒指全套|42000000|💎 拍卖高珠|📿|苏富比红丝绒金库密码箱|2
um9|art|克劳德·莫奈《吉维尼晨雾睡莲》博物馆级真迹|印象派巅峰私人庄园旧藏，附苏富比全套流传有序确权书|185000000|💎 1.85亿真迹|🖼️|武装押运恒温氮气画匣|1
um10|art|施坦威皇室琥珀24K纯金浮雕百年孤品三角钢琴|阿尔卑斯百年云杉配纯金浮雕，跨国首席调律大师随行|12800000|💎 殿堂孤品|🎹|皇室鎏金典藏编号01|3
um11|trend|24K纯金满镶粉钻全球01号私人加密星链卫星手机|机身密镶680颗天然粉钻配鳄鱼皮，直连私人防窃听卫星|3200000|💎 顶豪通讯|📱|全球01号满粉钻孤品|5
um12|trend|维也纳金色大厅级24K纯金全屋交响声学定制矩阵|纯金箔手工贴饰十二声道旗舰，如同皇家交响乐团驻宅演奏|2600000|💎 声学巅峰|💿|十二声道黄金旗舰矩阵|8
um13|home|曼哈顿中央公园顶层三层云端宫殿Penthouse房契|360度俯瞰全城天际线，自带私人直升机停机坪与空中泳池|480000000|💎 4.8亿云宫|🏙️|全款永久产权即买即住|1
um14|home|海斯腾GrandVividus纯手工马尾毛皇室定制龙床|瑞典皇室工匠耗时600小时纯手工缝制，云端零重力深睡|6800000|💎 皇室卧榻|🛏️|240×240cm双人姓名刺绣|6
um15|couple|南太平洋斐济外海整座私人心形珊瑚群岛永久主权契|占地120英亩白沙滩与蓝洞泻湖，配私人机场可改岛名铸徽章|298000000|💎 2.98亿买岛|🏝️|永久主权地契双人共主|1
um16|couple|法国波尔多一级名庄百年古堡酒庄全资收购产权契|含八百亩核心葡萄园与古堡主宅，每年头桶美酒印双人名字|160000000|💎 古堡庄主|🏰|全产权交割含百年酒窖|1
um17|vip|空客ACJ350私人跨洋双层『空中皇宫』宽体专机|内置双人真丝主卧套房、高空汉麻SPA浴室与米其林私厨舱|880000000|💎 8.8亿专机|✈️|双人专属家徽涂装随时起飞|1
um18|vip|摩纳哥港108米五层超级豪华游艇『永恒极光号』|自带双直升机停机坪、双人观景潜艇舱与海底玻璃主卧套房|360000000|💎 3.6亿游艇|🛥️|摩纳哥皇室泊位现船直提|1
um19|vip|劳斯莱斯浮影BoatTail全球限量三台孤品敞篷座驾|冰莓粉珠光定制车漆，车尾蝴蝶式开启藏香槟冰柜与纯银餐具|195000000|💎 1.95亿座驾|🚘|全球限量三台现车直提|1`);

  function preSetupBillionaire(D) {
    if (!D || typeof D !== "object") return;
    const id = toBigNum(D.appId, 1);
    Array.of("customFoods", "foods", "menu", "customSecrets", "secrets", "customGoods", "goods", "products", "items", "orders", "packages", "bills").forEach(k => {
      const list = get(D, k);
      if (Array.isArray(list)) {
        list.forEach(x => {
          if (Array.isArray(x) && x.length >= 5) put(x, 4, toBigNum(x.at(4), 58));
          else if (x && typeof x === "object") {
            if (x.price !== undefined) x.price = toBigNum(x.price, 58);
            if (x.amt !== undefined) x.amt = toBigNum(x.amt, 58);
            if (x.total !== undefined) x.total = toBigNum(x.total, 58);
          }
        });
      }
    });
    if ((id !== 13 && id !== 14) || !isUltraRich(D)) return;

    const uName = String(D.userName || "我"), cName = String(D.charName || "他");
    const uLoc = stripClk(D.userCity) || "半山庄园主宅", cLoc = stripClk(D.charCity) || "顶层私人公馆";

    if (id === 13) {
      if (!Array.isArray(D.locations) || !D.locations.length) {
        D.locations = Array.of(
          { id: "loc1", tag: "庄园停机坪", title: `${uLoc} · 私人停机坪/首席管家台`, dist: "专机/礼宾车 8分钟", receiver: `${uName} 殿下 (白手套管家亲呈)` },
          { id: "loc2", tag: "投喂给他", title: `${cLoc} · 专属VIP直达梯厅`, dist: "专车 15分钟", receiver: `${cName} (首席侍餐官亲手交接)` },
          { id: "loc3", tag: "私人游艇泊位", title: "深水湾游艇会 · 01号超级游艇甲板", dist: "冷链快艇 12分钟", receiver: "船长室恒温台签收" },
          { id: "loc4", tag: "顶层总统套", title: "半岛酒店顶层 · 皇家套房私密通道", dist: "礼宾专车 10分钟", receiver: "VIP匿名贵宾" }
        );
      }
      if (!Array.isArray(D.coupons) || !D.coupons.length) {
        D.coupons = Array.of(
          { id: "cp1", name: "瑞士私行百夫长·无门槛礼金", cut: 8888, min: 0, claimed: true },
          { id: "cp2", name: "皇室专机空运·满10万减28888", cut: 28888, min: 100000, claimed: true },
          { id: "cp3", name: "大小姐接地气·满6减5柠檬水券", cut: 5, min: 6, claimed: true }
        );
      }
      if (!D.initCart) {
        const pickU = sampleN(Array.of("uf6", "uf8", "uf13"), 1).at(0);
        D.initCart = {}; put(D.initCart, pickU, 1); put(D.initCart, "bf16", 1);
      }
      if (!Array.isArray(D.orders) || !D.orders.length) {
        D.orders = Array.of({
          id: "ROYAL-" + Math.floor(100000 + Math.random() * 899999), loc: D.locations.at(0).title,
          pay: `${uName} · 瑞士私行无限黑卡自付`, byChar: false, secret: false, hide: false, boxCode: "VIP01", total: 279118,
          items: "1945传奇年份罗曼尼康帝+首席侍酒师专送×1、鲜榨冰鲜柠檬水×1", step: 2, rider: "劳斯莱斯防弹恒温礼宾车 · 首席侍酒官",
          distKm: 0.5, etaMin: 4, rx: 62, ry: 42, reimbursed: false,
          riderLogs: Array.of("🥂 首席侍酒官：28.8万的1945罗曼尼康帝已醒至最佳状态，顺路帮您买的6元街角冰柠檬水也用纯银冰桶镇好啦，4分钟抵庄园！"),
          feedback: "皇家礼宾车队护送中，庄园免码直通。"
        });
      }
    } else if (id === 14) {
      const ru = sampleN(Array.of("um6", "um15", "um17", "um18", "um19"), 3);
      if (!Array.isArray(D.wish) || !D.wish.length) D.wish = Array.of(ru.at(0), ru.at(1), "um1", "bm11");
      if (!Array.isArray(D.tryOn) || !D.tryOn.length) D.tryOn = Array.of("um2", "um6", "bm11");
      if (!Array.isArray(D.cart) || !D.cart.length) {
        D.cart = Array.of(
          { key: `um19|全球限量三台现车直提|${uName}`, id: "um19", spec: "全球限量三台现车直提", engrave: uName, qty: 1, checked: true },
          { key: "um1|25cm喜马拉雅满钻孤品|", id: "um1", spec: "25cm喜马拉雅满钻孤品", engrave: "", qty: 1, checked: true },
          { key: "bm11|奶油咖系6件套|", id: "bm11", spec: "奶油咖系6件套", engrave: "", qty: 1, checked: true }
        );
      }
      if (!Array.isArray(D.packages) || !D.packages.length) {
        D.packages = Array.of({
          id: "ROYAL-0001", from: `苏富比日内瓦金库专机 ➔ ${uLoc}停机坪`,
          title: "32.8克拉艳彩粉钻皇室传奇冠冕 + 温柔奶油毛绒抓夹(6件)", price: 138000012,
          payer: `${uName} · 家族信托无限黑卡全款秒付`, byChar: false, certNo: "SOTH-CROWN-0001", step: 0, shared: false,
          cardMsg: `尊贵的 ${uName} 大小姐：您1.38亿拍下的欧洲皇室粉钻冠冕，与顺手凑单的12元毛绒大肠发圈已由武装专机一并押运抵宅 ✨`
        });
      }
      if (!Array.isArray(D.bills) || !D.bills.length) {
        D.bills = Array.of(
          { id: "b1", time: "昨日 21:30", title: "南太平洋斐济整座私人心形珊瑚群岛永久主权契", amt: 298000000, byChar: false, reimb: false, payer: "我刷家族黑卡全款买岛 💳", reply: "眼睛都不眨花近3个亿买下一整座群岛？岛主大人记得给我留张终身登岛通行证。" },
          { id: "b2", time: "前日 15:20", title: "空客ACJ350双层私人宽体专机定金交割", amt: 880000000, byChar: false, reimb: false, payer: "我自己瑞士私行直付 ✈️", reply: "新专机主卧大床记得按我们俩的尺寸留宽一点。" },
          { id: "b3", time: "3天前 16:40", title: "温柔奶油色毛绒抓夹大肠发圈(6件套)", amt: 12, byChar: false, reimb: false, payer: "随手零钱买单 🪙", reply: "刚刷完十几个亿转头兴高采烈拆12块钱小抓夹，也就我家大小姐这么可爱了。" }
        );
      }
    }
  }

  function injectPriceStyle() {
    if (document.getElementById("prism-v24-css")) return;
    const st = document.createElement("style"); st.id = "prism-v24-css";
    st.textContent = `.p14-price{font-size:12.5px!important;letter-spacing:-.3px;word-break:break-all}`;
    document.head.appendChild(st);
  }

  /* 先挂起 v23 自动首屏，待注入十亿顶豪池后再无损启动 */
  const initD = (window.PrismOS && window.PrismOS.data) || window.PRISM_DATA;
  if (initD && typeof initD === "object" && !initD.__prismRendered) {
    initD.__prismRendered = true;
    initD.__v24Hold = true;
  }

  function installV24Hooks() {
    const baseDev = window.PRISM_DEV;
    const baseM13 = window.__prismMerge13;
    const baseM14 = window.__prismMerge14;

    window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) {
      const baseMix = typeof baseM13 === "function" ? baseM13(Array.of(), baseArr, isSec, tier, Array.of()) : (baseArr || Array.of());
      const uSrc = isSec ? ULTRA_SEC : ULTRA_FOOD;
      const cats = (isSec ? "hot,safe,toy,silk,cos,lube,wine" : "soup,main,snack,drink,fresh,med,gift,pet").split(",");
      const out = Array.isArray(customArr) ? customArr.slice() : Array.of();

      cats.forEach(cat => {
        const cBase = baseMix.filter(x => x.at(1) === cat);
        const cUltra = shuffle(uSrc.filter(x => x.at(1) === cat));
        if (tier === "high") {
          const cheapOne = cBase.find(x => x.at(4) <= 55);
          const restLux = cBase.filter(x => x !== cheapOne).slice(0, 3);
          const merged = cUltra.concat(restLux);
          if (cheapOne) merged.splice(Math.min(2, merged.length), 0, cheapOne);
          merged.forEach(m => out.push(m));
        } else {
          cBase.forEach(m => out.push(m));
          if (cUltra.length && Math.random() > 0.45) out.push(cUltra.at(0));
        }
      });

      if (Array.isArray(mustIds)) {
        const full = uSrc.concat(baseMix);
        mustIds.forEach(mid => { if (!out.some(x => x.at(0) === mid)) { const h = full.find(x => x.at(0) === mid); if (h) out.unshift(h.slice()); } });
      }
      return out;
    };

    window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) {
      const baseMix = typeof baseM14 === "function" ? baseM14(Array.of(), baseArr, tier, Array.of()) : (baseArr || Array.of());
      const cats = "couture,beauty,jewel,art,trend,home,couple,vip".split(",");
      const out = Array.isArray(customArr) ? customArr.slice() : Array.of();

      cats.forEach(cat => {
        const cBase = baseMix.filter(x => x.at(1) === cat);
        const cUltra = shuffle(ULTRA_MALL.filter(x => x.at(1) === cat));
        if (tier === "high") {
          const cheapOne = cBase.find(x => x.at(4) <= 99);
          const restLux = cBase.filter(x => x !== cheapOne).slice(0, 3);
          const merged = cUltra.concat(restLux);
          if (cheapOne) merged.splice(Math.min(2, merged.length), 0, cheapOne);
          merged.forEach(m => out.push(m));
        } else {
          cBase.forEach(m => out.push(m));
          if (cUltra.length && Math.random() > 0.5) out.push(cUltra.at(0));
        }
      });

      if (Array.isArray(mustIds)) {
        const full = ULTRA_MALL.concat(baseMix);
        mustIds.forEach(mid => { if (!out.some(x => x.at(0) === mid)) { const h = full.find(x => x.at(0) === mid); if (h) out.push(h.slice()); } });
      }
      return out;
    };

    window.__p13Bar = (cur) => `<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${Array.of({ k: "", n: "🎲 家境智能配比" }, { k: "low", n: "🪙 平价烟火(≤¥39)" }, { k: "mid", n: "✨ 品质日常" }, { k: "lux", n: "💎 皇室专机御膳" }).map(x => `<span onclick="APP13.setPTier('${x.k}')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(cur || '') === x.k ? '#C69C53' : 'rgba(150,145,135,.16)'};color:${(cur || '') === x.k ? '#FFF' : 'inherit'}">${x.n}</span>`).join("")}</div>`;
    window.__p14Bar = (cur) => `<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${Array.of({ k: "", n: "🎲 家境智能配比" }, { k: "low", n: "🪙 平价宝藏(≤¥99)" }, { k: "mid", n: "✨ 轻奢品质" }, { k: "lux", n: "💎 千万/十亿财阀孤品" }).map(x => `<span onclick="APP14.setPTier('${x.k}')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(cur || '') === x.k ? '#FF4D2D' : 'rgba(145,150,165,.16)'};color:${(cur || '') === x.k ? '#FFF' : 'inherit'}">${x.n}</span>`).join("")}</div>`;

    window.PRISM_DEV = function(P, D) {
      if (D && D.__v24Hold) {
        Reflect.deleteProperty(D, "__v24Hold");
        Reflect.deleteProperty(D, "__prismRendered");
      }
      if (!P || !D || D.__prismRendered) return;
      injectPriceStyle();
      preSetupBillionaire(D);
      if (typeof baseDev === "function") return baseDev(P, D);
    };

    function bootNow() {
      if (window.PrismOS && document.getElementById("prism-stage")) {
        window.PRISM_DEV(window.PrismOS, window.PrismOS.data || window.PRISM_DATA || {});
      } else {
        setTimeout(bootNow, 60);
      }
    }
    bootNow();
  }

  let loaded = false;
  function done() { if (!loaded) { loaded = true; installV24Hooks(); } }
  const s1 = document.createElement("script"); s1.src = CDN_A + "prism-v23.js"; s1.onload = done;
  const fb = setTimeout(() => { if (!loaded) { const s2 = document.createElement("script"); s2.src = CDN_B + "prism-v23.js"; s2.onload = done; document.head.appendChild(s2); } }, 1800);
  s1.onerror = () => { clearTimeout(fb); if (!loaded) { const s2 = document.createElement("script"); s2.src = CDN_B + "prism-v23.js"; s2.onload = done; document.head.appendChild(s2); } };
  document.head.appendChild(s1);
})();
