(function() {
  const CDN_A = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const CDN_B = "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);
  const put = (o, k, v) => { Reflect.set(o, k, v); return v; };

  function S(o, ...ks) {
    if (!o || typeof o !== "object") return "";
    for (let i = 0; i < ks.length; i++) {
      const v = get(o, ks.at(i));
      if (v !== undefined && v !== null && v !== "") return String(v);
    }
    return "";
  }

  function toBigNum(v, fb) {
    if (typeof v === "number" && !isNaN(v)) return Math.round(v);
    const s = String(v ?? "").trim(); if (!s) return fb;
    const n = parseFloat(s.replace(/[^\d.-]/g, ""));
    if (isNaN(n)) return fb;
    if (/[亿]/.test(s) && n < 100000) return Math.round(n * 100000000);
    if (/[万wW]/.test(s) && n < 1000000) return Math.round(n * 10000);
    return Math.round(n);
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
      const tmp = a.at(i); put(a, i, a.at(j)); put(a, j, tmp);
    }
    return a;
  }
  const sampleN = (arr, n) => shuffle(arr).slice(0, Math.max(0, n));
  const normTp = (s) => { const c = String(s || "").replace(/['"`#]/g, "").trim(); return c ? ("#" + c + "#") : ""; };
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

  /* ==================== 13号 & 14号 千亿财阀顶豪池 ==================== */
  const ULTRA_FOOD = parse8(`uf1|soup|阿尔巴极品白松露炖百年老鳌黄鱼胶王|湾流专机空运白松露现刨，拍卖级老鳌鱼胶原盅|38800|💎 财阀御膳|🍲|皇室私厨随行侍餐
uf2|soup|极品头期金丝血燕配伊朗藏红花金箔盅|特供盏王慢炖，24K食用纯金箔铺面温养|19800|💎 顶豪滋补|🥣|全球仅12位黑卡席
uf3|main|湾流专机冰鲜·蓝鳍金枪鱼大腹鱼子酱全席|当日丰洲标王大腹，配里海百年白鲟黄金鱼子酱|68000|💎 专机冷链|🍣|米其林三星主厨现握
uf4|main|1982拉菲慢烩神户A5冠军雪花和牛皇|传奇名庄红酒封汁，大理石霜降入口即化|48800|💎 奢宴天花板|🥩|纯银恒温餐具免回收
uf5|main|布列塔尼蓝龙虾配黑松露帝王蟹拆肉釜|白手套拆取蟹腿皇与龙虾钳，劳斯莱斯护送|22800|💎 豪门夜宵|🦞|专属侍餐官摆盘
uf6|snack|里海Almas百年白化鲟黄金鱼子酱(24K纯金罐)|纯金圆盒封装稀世液体黄金，配珍珠母贝勺|128000|💎 液体黄金|🥂|防弹恒温冰晶箱押运
uf7|snack|整颗意大利白松露+60月伊比利亚黑标火腿皇|百年橡果窖藏整腿，首席侍肉师上门现片刨松露|29800|💎 顶奢下酒|🍖|侍酒师随车同行
uf8|drink|1945传奇年份罗曼尼康帝+首席侍酒大师专送|勃艮第拍卖级酒王原瓶醒至巅峰配巴卡拉水晶器|288000|💎 酒中帝王|🍷|武装礼宾车恒温直达
uf9|drink|武夷母树百年老枞水仙冷萃配陈皮官燕露|拍卖级三坑两流核心岩骨花香，成化复刻杯盛装|18800|💎 宗师私茶|🍵|润喉养神传世孤品
uf10|fresh|日本皇室拍卖级冈山晴王+夕张蜜瓜桐木箱|一藤一瓜极致糖度，清晨采摘私人专机午间抵桌|26800|💎 皇室贡果|🍈|附24K纯金镶钻果叉
uf11|fresh|塔斯马尼亚极品红宝石车厘子直升机直提|果径超38mm脆甜爆汁，停机坪冷链直达餐桌|12800|💎 包机鲜果|🍒|冰川活水免洗即食
uf12|med|瑞士蒙特勒抗衰中心24h私人医疗直升机特护箱|含靶向焕活特调与院长级私人医护随行待命|98000|💎 财阀医疗|🩺|医疗专机5分钟响应
uf13|gift|99999朵厄瓜多尔皇家碎冰蓝玫瑰十车花海|十辆透明礼宾花车直送铺满整座庄园全城轰动|168000|💎 全城瞩目|💐|20名黑衣礼宾官布场
uf14|gift|巴黎高定主厨飞抵现做九层天鹅绒香槟塔|纯手工糖艺皇冠配香槟瀑布与法式花海晚宴|88000|💎 私宅盛宴|🎂|米其林团队上门布景
uf15|pet|高珠工坊18K白金满钻宠物项圈+全年和牛卡|满镶南非真钻刻名，主子全年顿顿吃A5神户和牛|88000|💎 顶豪宠主|👑|私人兽医营养师包年`);

  const ULTRA_SEC = parse8(`us1|hot|18K玫瑰金镶VVS真钻天鹅绒束缚密码箱|瑞士高珠匠打造真金满钻锁扣，内衬极软小羊皮|168000|💎 顶豪禁锢|⛓️|指纹虹膜黑金箱
us2|safe|铂金定制超导热零感深海鱼子玻尿酸奢享匣|殿堂级微米工艺，满载深海鱼子精华极致顺滑|9800|💎 财阀专供|👑|火漆无字纯银匣
us3|toy|瑞士精密声波共振24K纯金镶粉钻唤醒器|医用纯金恒温40°C导热，随呼吸心率智能变频|118000|💎 高珠级藏品|🌹|静音防窃听礼箱
us4|silk|巴黎高定工坊百名绣娘缝制南洋珍珠真丝战袍|耗时半年手工织造，真丝薄如蝉翼缀满天然真珠|268000|💎 孤品战袍|👗|专机量体私密空运
us5|cos|萨维尔街全手工金线刺绣禁欲制服孤品箱|皇家羊绒混桑蚕丝剪裁，配纯金肩章鳄鱼皮带|88000|💎 皇室制服|✈️|双人尺码永久买断
us6|lube|格拉斯皇室古法大马士革头道晨露玫瑰纯露油|十万朵清晨玫瑰萃一瓶，全身SPA滑腻留香七日|38800|💎 皇室侍寝|🌹|巴卡拉水晶琉璃瓶
us7|wine|1959传奇年份沙龙香槟王配皇室金箔水晶对杯|苏富比酒窖直出粉金气泡，附两只皇室水晶杯|158000|💎 微醺巅峰|🍾|侍酒大师专车送达`);

  const ULTRA_MALL = parse9(`um1|couture|喜马拉雅尼罗鳄鱼皮18K白金满钻铂金包王|全球配货金字塔尖包王，雪山渐变配245颗VVS真钻扣|3880000|💎 镇店包王|👜|25cm喜马拉雅满钻孤品|3
um2|couture|巴黎高定周压轴孤品·五万颗粉钻星河拖尾礼服|手工缝制天然粉钻与铂金丝，全球唯一尺码改制归档|5600000|💎 全球唯一|👗|高定总监飞抵私宅量体|1
um3|couture|皇家巴尔古津野生银霜紫貂皮拖地长款大衣|皮草皇冠顶峰，轻若云霞流光溢彩温暖入骨|2180000|💎 皇室御寒|🧥|顶奢银霜紫貂孤品版|5
um4|beauty|瑞士LaPrairie铂金基因焕活全年专机冷链密码箱|瑞士实验室按基因定制全年鲜活精粹每月专机直达|1680000|💎 基因定制|🫙|全年铂金密码冷链箱|12
um5|beauty|娇兰皇室巴卡拉1L纯金满钻买断配方孤品香水|国宝调香师调制专属侍寝香并永久买断全球唯一配方|2400000|💎 买断配方|🧴|1L纯金满钻水晶皇冠樽|2
um6|jewel|苏富比春拍标王·32.8克拉艳彩粉钻皇室传奇冠冕|GIA最高艳彩无瑕评级，欧洲皇室传世国宝可拆项链|138000000|💎 1.38亿国宝|👑|皇室冠冕+锁骨链双形态|1
um7|jewel|百达翡丽Grandmaster大师弦音铂金孤品双面表王|20项复杂功能手工雕花表壳，钟表界统治级神作|68000000|💎 表界帝王|⌚|日内瓦总裁专机亲送交割|1
um8|jewel|缅甸抹谷无烧皇家鸽血红宝石满钻高珠全套礼箱|总重82克拉绝矿鸽血红，含冠冕项链耳坠戒指全套|42000000|💎 拍卖高珠|📿|苏富比红丝绒金库密码箱|2
um9|art|克劳德·莫奈《吉维尼晨雾睡莲》博物馆级真迹|印象派巅峰私人庄园旧藏，附苏富比全套确权书|185000000|💎 1.85亿真迹|🖼️|武装押运恒温氮气画匣|1
um10|art|施坦威皇室琥珀24K纯金浮雕百年孤品三角钢琴|阿尔卑斯百年云杉配纯金浮雕，跨国首席调律师随行|12800000|💎 殿堂孤品|🎹|皇室鎏金典藏编号01|3
um11|trend|24K纯金满镶粉钻全球01号私人加密星链卫星手机|密镶680颗天然粉钻配鳄鱼皮，直连私人防窃听卫星|3200000|💎 顶豪通讯|📱|全球01号满粉钻孤品|5
um12|trend|维也纳金色大厅级24K纯金全屋交响声学定制矩阵|纯金箔贴饰十二声道旗舰，如同皇家交响乐团驻宅|2600000|💎 声学巅峰|💿|十二声道黄金旗舰矩阵|8
um13|home|曼哈顿中央公园顶层三层云端宫殿Penthouse房契|360度俯瞰全城天际线，自带私人停机坪与空中泳池|480000000|💎 4.8亿云宫|🏙️|全款永久产权即买即住|1
um14|home|海斯腾GrandVividus纯手工马尾毛皇室定制龙床|瑞典皇室工匠耗时600小时缝制，云端零重力深睡|6800000|💎 皇室卧榻|🛏️|240×240cm双人姓名刺绣|6
um15|couple|南太平洋斐济外海整座私人心形珊瑚群岛永久主权契|占地120英亩白沙滩泻湖，配私人机场可改岛名铸徽章|298000000|💎 2.98亿买岛|🏝️|永久主权地契双人共主|1
um16|couple|法国波尔多一级名庄百年古堡酒庄全资收购产权契|含八百亩核心葡萄园与古堡主宅，每年头桶印双人名|160000000|💎 古堡庄主|🏰|全产权交割含百年酒窖|1
um17|vip|空客ACJ350私人跨洋双层『空中皇宫』宽体专机|内置双人真丝主卧套房、高空SPA浴室与米其林私厨舱|880000000|💎 8.8亿专机|✈️|双人专属家徽涂装随时飞|1
um18|vip|摩纳哥港108米五层超级豪华游艇『永恒极光号』|自带双停机坪、双人观景潜艇舱与海底玻璃主卧套房|360000000|💎 3.6亿游艇|🛥️|摩纳哥皇室泊位现船直提|1
um19|vip|劳斯莱斯浮影BoatTail全球限量三台孤品敞篷座驾|冰莓粉珠光定制车漆，车尾蝴蝶开启藏香槟柜纯银餐具|195000000|💎 1.95亿座驾|🚘|全球限量三台现车直提|1`);

  /* 03号微博 · 额外15种全新行业视角人设（叠合v23共30种，确保10热搜×3篇=30篇 0%重复） */
  function createExtraWeiboGen(cName, uName) {
    let idx = 0;
    const EX = Array.of(
      Array.of("深夜代驾老周", "微博认证 · 五星代驾师傅", "同城", "4分钟前", 34200, 4100, `刚接单跑完附近路段撞见「{K}」！等红灯时透过后视镜看见 ${cName} 全程把 ${uName} 的手揣在自己大衣兜里暖着，下车前还先绕过去替她试了试路面滑不滑！`, "夜班司机群|同城|这服务意识比咱五星代驾还到位哈哈哈！", "失眠小羊|浙江|先试路面滑不滑也太细了吧！"),
      Array.of("急诊夜班林医生", "橙V · 三甲医院主治医师", "上海", "8分钟前", 41800, 5200, `医护狗摸鱼刷到「{K}」，职业本能看了一眼他护住 ${uName} 后颈防冷风灌入的手法——非常标准！秋冬寒风直吹颈椎最易头疼受凉，这位先生是真懂怎么疼人的。`, "医学僧背书|北京|好家伙刷个热搜还学到防寒知识点了😂", "养生少女|广东|细节里全是实打实的关心！"),
      Array.of("VIP航站楼小地勤", "微博会员 · 民航从业者", "北京", "12分钟前", 52600, 6900, `看到「{K}」忍住不泄密航班只说个小细节：之前保障贵宾厅时，${cName} 随身公文包里居然常备着独立包装的红糖姜茶和暖宝宝，当时还在猜是谁这么好命，今天对上号了！`, "空中飞人|上海|随身公文包揣暖宝宝！！反差萌杀疯了！", "磕糖一线|江苏|破案了全是给家里那位备着的！"),
      Array.of("传媒大四写论文中", "轻享版用户 · 新传学子", "湖北", "16分钟前", 29400, 3300, `本来在图书馆秃头写舆论传播论文，结果刷到「{K}」全馆女生都在憋笑互传手机！这种不靠通稿纯靠真情流露引爆全网的国民级好感度，简直是绝佳高分案例！`, "考研上岸鸭|山东|同在图书馆！隔壁桌姐妹嘴角已经咧到耳根了哈哈哈！", "学术吃瓜|北京|建议直接写进毕业论文致谢！"),
      Array.of("古董钟表修复师陈", "金V · 独立制表匠人", "香港", "20分钟前", 44900, 5600, `放大「{K}」高清图看了一眼 ${cName} 腕间：他平时出席大场合从不离身的孤品机械表今天居然摘了，手腕上只系着一根怕金属硌着 ${uName} 的软编织绳——铁汉柔情不过如此。`, "腕表藏家|上海|怕抱她的时候表扣硌着她！！这是什么神仙细节😭", "显微镜本镜|广东|今天各位列文虎克把糖扒出花来了！"),
      Array.of("流浪猫救助站长", "橙V · 公益动保博主", "同城", "24分钟前", 38700, 4800, `借着「{K}」热度实名感谢一下二位！上个月站里收到一笔匿名全额猫粮与医疗捐款，落款缩写就是 ${cName} 和 ${uName}！人美心善的神仙眷侣一定要稳稳幸福呀🐾❤️`, "铲屎官大队|四川|哇连做公益都是用两个人的名字一起捐的！！", "小猫报恩|江苏|善良的人值得全世界最好的偏爱✨"),
      Array.of("院线排片经理阿K", "橙V · 电影发行人", "北京", "28分钟前", 36100, 4200, `看完「{K}」这组同框路透，我宣布今年现偶爱情片全员危机感拉满！不用打光不用剧本，${cName} 低头看 ${uName} 那三秒钟的宿命张力直接吊打大银幕！`, "电影迷打卡|上海|真情侣的性张力确实演都演不出来！", "爆米花选手|浙江|球球导演照这个化学反应拍一部吧！"),
      Array.of("气象台追风小编", "蓝V · 城市气象科普", "同城", "32分钟前", 62300, 8400, `【温馨提示】虽然今晚「{K}」让全网体感温度飙升至28°C，但室外实际气温仍偏低且伴有夜风，没有 ${cName} 同款人形恒温大衣的朋友出门请老老实实穿秋裤🧥❄️！`, "怕冷星人|黑龙江|官博小编你礼貌吗哈哈哈哈扎心了！！", "秋裤守护者|河北|皮这一下很开心，没有对象我有羽绒服😭"),
      Array.of("米其林首席侍酒师", "金V · 餐饮主理人", "上海", "36分钟前", 31500, 3700, `作为曾接待过二位的侍酒师看到「{K}」会心一笑：${cName} 每次点单根本不用看菜单，${uName} 爱吃哪几道、连酱汁少放半勺盐都背得滚瓜烂熟，而他自己永远点0酒精饮品负责开车送她。`, "美食家老饕|广东|永远保持清醒亲自护送她回家，安全感爆棚！", "细节满分|北京|把她的口味刻进DNA里了！"),
      Array.of("电竞解说大嗓门", "金V · 游戏赛事解说", "上海", "40分钟前", 54800, 7100, `兄弟们我刚排位连跪破防，点开热搜看到「{K}」瞬间被治愈了！这波操作要是放在赛场上，${cName} 就是全场唯一真神级辅助——闪现挡伤害、经济全让、视野全铺满！！`, "峡谷野王|湖南|哈哈哈电竞解说乱入最为致命，形容得太贴切了！", "瑶妹本瑶|广东|这种满级护妻辅助哪里领？！"),
      Array.of("高定婚纱主理人Vera", "金V · 独立礼服设计师", "法国", "45分钟前", 47200, 5900, `看着「{K}」里两人的肩颈比例与气场契合度，本婚纱设计师灵感狂飙已经连夜画完三张头纱草图了！什么时候办好事求给个机会递设计稿💍✨！`, "备婚小仙女|浙江|连婚纱设计师都开始提前卷起来了哈哈哈！", "喜糖预订|上海|份子钱已备好坐等好消息！！"),
      Array.of("小区门卫张大爷孙女", "微博会员", "同城", "48分钟前", 42900, 5300, `哈哈哈我爷爷刚指着电视投屏上的「{K}」说：这小伙子眼熟得很，每次送姑娘回来都在楼下站老半天，等楼上灯亮了才肯走，一看就是打心眼里疼媳妇的实在人！`, "大爷认证|山东|连门卫大爷的火眼金睛都盖章认证了！！", "人间烟火气|河南|大爷视角往往是最真最甜的铁证！"),
      Array.of("声乐系绝对音感", "橙V · 音乐学院讲师", "四川", "52分钟前", 39100, 4600, `戴耳机听了十遍「{K}」现场流出的那句低哄原声：平时他公开讲话是极具威慑力的胸腔共鸣低音，唯独喊 ${uName} 时尾音上扬带了三分气声鼻音——声学上妥妥的撒娇哄人腔！`, "声控福利社|江苏|救命连声学频谱都被扒出来了，尾音气声太苏了！", "耳机党狂喜|北京|循环播放耳朵要怀孕了！"),
      Array.of("酸葡萄种植大户", "个人用户", "广西", "55分钟前", 6800, 9100, `天天刷屏「{K}」烦不烦啊？说不定私底下各玩各的呢，也就骗骗没见过世面的小姑娘罢了😅`, `护短冲锋队|北京|哟，楼上刚从醋缸里捞出来还没控干水分呢？人家正主刚亲自下场护人打肿你的脸😂|路人笑疯：评论区大型团建打脸现场！`, "反矫达人|上海|看酸鸡无能狂怒我就放心了，说明真情侣甜到他们心梗了！"),
      Array.of("非遗苏绣小传人", "橙V · 传统工艺美学博", "江苏", "59分钟前", 33400, 3900, `放大「{K}」袖口细节惊艳到了：隐约露出的暗纹竟是极考究的双丝同心结扣艺，寓意『同心永结、岁岁相依』，现代装里藏这种中式极致浪漫太绝了！`, "国风美学控|浙江|中式暗纹浪漫永远是最顶级的杀器！！", "细节收藏家|陕西|越扒越有，根本磕不完！")
    );
    return (tpTag) => {
      const tp = normTp(tpTag), core = tp.replace(/#/g, ""), r = EX.at(idx % EX.length); idx += 1;
      const cmts = Array.of(r.at(7), r.at(8)).map((s, ci) => { const p = String(s).split("|"); return { u: p.at(0), ip: p.at(1), lk: 6200 - ci * 1900, t: p.at(2), sub: p.at(3) ? Array.of(p.at(3)) : Array.of() }; });
      return { topic: tp, user: r.at(0), vip: r.at(1), ip: r.at(2), time: r.at(3), lk: r.at(4), likes: r.at(4), rp: r.at(5), imgs: Array.of(), text: String(r.at(6)).replace(/\{K\}/g, core).replace(/\{T\}/g, tp), cmts };
    };
  }

  /* ==================== 全量查漏补缺预处理引擎（16/17/19/32/38 + 03 + 13/14） ==================== */
  function preNormalizeV25(D) {
    if (!D || typeof D !== "object" || D.__v25PreDone) return;
    D.__v25PreDone = true;
    const id = toBigNum(D.appId, 1); D.appId = id;
    const cName = String(D.charName || "他"), uName = String(D.userName || "我");
    const uLoc = stripClk(D.userCity) || "我的住处", cLoc = stripClk(D.charCity) || "他的所在地";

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

    /* 03号：当热搜词条超过5条时，提前用第16~30号全新行业人设为第6~10条热搜配齐独立博文，杜绝二次轮回！ */
    if (id === 3) {
      const rawTrends = Array.isArray(D.trends || D.hotList) ? (D.trends || D.hotList) : Array.of();
      if (rawTrends.length > 5) {
        const extraGen = createExtraWeiboGen(cName, uName);
        const curFeeds = Array.isArray(D.feeds || D.posts || D.weibos) ? (D.feeds || D.posts || D.weibos).slice() : Array.of();
        rawTrends.slice(5).forEach(tr => {
          const tp = normTp(typeof tr === "string" ? tr : S(tr, "topic", "title"));
          if (!tp) return;
          let cnt = curFeeds.filter(f => normTp(f && f.topic) === tp).length;
          while (cnt < 3) { curFeeds.push(extraGen(tp)); cnt += 1; }
        });
        D.feeds = curFeeds;
      }
    }

    /* 13号 & 14号：十亿顶豪配置 + 修复 AI 代码自定义商品 100% 优先装入默认购物车 */
    if ((id === 13 || id === 14) && isUltraRich(D)) {
      if (id === 13) {
        if (!Array.isArray(D.locations) || !D.locations.length) {
          D.locations = Array.of(
            { id: "loc1", tag: "庄园停机坪", title: `${uLoc} · 私人停机坪/首席管家台`, dist: "专机/礼宾车 8分钟", receiver: `${uName} 殿下 (白手套管家亲呈)` },
            { id: "loc2", tag: "投喂给他", title: `${cLoc} · 专属VIP直达梯厅`, dist: "专车 15分钟", receiver: `${cName} (首席侍餐官交接)` },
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
          const hasCustomF = Array.isArray(D.customFoods || D.foods || D.menu || D.items) && (D.customFoods || D.foods || D.menu || D.items).length > 0;
          const pickU = sampleN(Array.of("uf6", "uf8", "uf13"), 1).at(0);
          D.initCart = {};
          if (hasCustomF) put(D.initCart, "fc1", 1);
          put(D.initCart, pickU, 1);
          put(D.initCart, "bf16", 1);
        }
        if (!Array.isArray(D.orders) || !D.orders.length) {
          D.orders = Array.of({
            id: "ROYAL-" + Math.floor(100000 + Math.random() * 899999), loc: D.locations.at(0).title,
            pay: `${uName} · 瑞士私行无限黑卡自付`, byChar: false, secret: false, hide: false, boxCode: "VIP01", total: 279118,
            items: "1945传奇年份罗曼尼康帝+首席侍酒师专送×1、鲜榨冰鲜柠檬水×1", step: 2, rider: "劳斯莱斯防弹恒温礼宾车 · 首席侍酒官",
            distKm: 0.5, etaMin: 4, rx: 62, ry: 42, reimbursed: false,
            riderLogs: Array.of("🥂 首席侍酒官：28.8万的1945罗曼尼康帝已醒至最佳状态，顺路买的6元街角冰柠檬水也用纯银冰桶镇好啦，4分钟抵庄园！"),
            feedback: "皇家礼宾车队护送中，庄园免码直通。"
          });
        }
      } else if (id === 14) {
        const ru = sampleN(Array.of("um6", "um15", "um17", "um18", "um19"), 3);
        if (!Array.isArray(D.wish) || !D.wish.length) D.wish = Array.of(ru.at(0), ru.at(1), "um1", "bm11");
        if (!Array.isArray(D.tryOn) || !D.tryOn.length) D.tryOn = Array.of("um2", "um6", "bm11");
        if (!Array.isArray(D.cart) || !D.cart.length) {
          const rawCG = D.customGoods || D.goods || D.products || D.items;
          const baseCart = Array.of(
            { key: `um19|全球限量三台现车直提|${uName}`, id: "um19", spec: "全球限量三台现车直提", engrave: uName, qty: 1, checked: true },
            { key: "bm11|奶油咖系6件套|", id: "bm11", spec: "奶油咖系6件套", engrave: "", qty: 1, checked: true }
          );
          if (Array.isArray(rawCG) && rawCG.length > 0) {
            const firstG = rawCG.at(0);
            const sp0 = (firstG && Array.isArray(firstG.specs) && firstG.specs.length) ? String(firstG.specs.at(0)) : "默认标准款";
            baseCart.unshift({ key: `cg1|${sp0}|`, id: "cg1", spec: sp0, engrave: "", qty: 1, checked: true });
          } else {
            baseCart.splice(1, 0, { key: "um1|25cm喜马拉雅满钻孤品|", id: "um1", spec: "25cm喜马拉雅满钻孤品", engrave: "", qty: 1, checked: true });
          }
          D.cart = baseCart;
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

    /* 16号(私厨冰箱)：将 AI 写的对象格式 dishes/recipes 无损转为 v3b 标准 10元数组，杜绝被 delete！ */
    if (id === 16) {
      const rawDishes = D.dishes || D.customDishes || D.recipes || D.menu || D.items;
      if (Array.isArray(rawDishes) && rawDishes.length > 0) {
        const validCuis = "sig,cn,spicy,kr,west,jp,thai,bbq".split(",");
        const convD = rawDishes.map((d, i) => {
          if (Array.isArray(d) && d.length >= 8) {
            const cp = d.slice(); put(cp, 0, "cd" + (i + 1));
            if (!validCuis.includes(cp.at(1))) put(cp, 1, "sig");
            while (cp.length < 10) cp.push("第一口先喂给你尝。");
            return cp;
          }
          if (typeof d === "string") return Array.of("cd" + (i + 1), "sig", d, `${cName} 按你的喜好亲手烹制`, "🍲", "剧情定制", "20分钟", "严选当日鲜材现配", "慢火细煨锁住原汁鲜香，盛入温热瓷碗。", "特意试过温度不烫嘴了，快来吃。");
          if (d && typeof d === "object") {
            const rc = String(d.cat || d.cuisine || "sig").toLowerCase();
            const cat = validCuis.includes(rc) ? rc : "sig";
            const ings = Array.isArray(d.ingredients || d.ings) ? (d.ingredients || d.ings).join("、") : (S(d, "ingredients", "ings", "material", "prep") || "主厨严选时令鲜材");
            const steps = Array.isArray(d.steps) ? d.steps.join("；") : (S(d, "steps", "recipe", "method", "cook", "body") || `由 ${cName} 亲自掌控火候慢炖收汁，剔除所有忌口配料。`);
            return Array.of("cd" + (i + 1), cat, S(d, "name", "title", "dish") || "私房定制料理", S(d, "desc", "sub", "text") || "按你的口味专属定制", S(d, "icon", "emoji") || "🍲", S(d, "tag", "badge") || "偏爱定制", S(d, "time", "dur") || "18分钟", ings, steps, S(d, "note", "loveNote", "whisper", "tip", "secret") || `第一碗先盛给 ${uName}，看着你吃完。`);
          }
          return null;
        }).filter(Boolean);
        D.customDishes = convD;
        D.dishes = convD;
      }
    }

    /* 17号(黑卡资产)：严格对齐 v3c 的 ASSETS(7元数组) 与 FLEET(5元数组)，修复4元错位与 delete 删数据！ */
    if (id === 17) {
      const rawAssets = D.assets || D.customAssets || D.industries || D.companies;
      if (Array.isArray(rawAssets) && rawAssets.length > 0 && !Array.isArray(rawAssets.at(0))) {
        const convA = rawAssets.map((a, i) => {
          if (typeof a === "string") return Array.of("a" + (i + 1), a, "核心绝对控股产业", "🏛️", "估值 ¥50亿", 520, `已动用最高控股权将全部资源向 ${uName} 倾斜`);
          const valRaw = S(a, "val", "value", "worth", "price") || "¥68亿";
          const valStr = valRaw.includes("估值") ? valRaw : ("估值 " + valRaw);
          return Array.of("a" + (i + 1), S(a, "name", "title") || "核心控股集团", S(a, "desc", "sub", "text") || "享有最高一票否决权与收益权", S(a, "icon", "emoji") || "🏛️", valStr, toBigNum(a.income ?? a.rev ?? a.profit, 680), S(a, "action", "reply", "act", "secret") || `已指令管理层将本季核心收益与最高特权绑定至 ${uName} 名下`);
        });
        const defA = Array.of(
          Array.of("ap1", "跨国文化传媒与院线母公司 (51%控股)", "掌控全球排片与顶刊封面决定权", "🎬", "估值 ¥285亿", 1800, "已全线撤下不实通稿并锁定顶级资源"),
          Array.of("ap2", "瑞士苏黎世联邦地下金库 · 12吨金砖", "999.9纯度家族硬通货压舱石", "🪙", "估值 ¥72亿", 650, "已调拨定制铭文金砖专机护送入宅"),
          Array.of("ap3", "南太平洋蓝宝石心形私人免税海岛", "含独立海关代码与白沙滩泻湖", "🏝️", "估值 ¥38亿", 260, "已清场封闭整座私人海岛迎接双人度假"),
          Array.of("ap4", "纽约曼哈顿第五大道整栋摩天大厦", "底层入驻全球顶奢旗舰店", "🏙️", "估值 ¥118亿", 920, "本季净租金已全额划入你的零花钱账户"),
          Array.of("ap5", "日内瓦私人当代美术馆与珍宝库", "馆藏百余件名画与皇室古董冠冕", "🖼️", "估值 ¥84亿", 410, "珍宝库虹膜锁已绑定为你们双人通行"),
          Array.of("ap6", "米兰与巴黎高定手工坊联合控股", "四大百年工坊随时为你赶制孤品", "👗", "估值 ¥63亿", 520, "首席裁缝团队已携孤品样衣登机飞来")
        );
        D.assets = padTo(convA, defA, Math.max(convA.length, 6)).map((r, i) => { const c = r.slice(); put(c, 0, "a" + (i + 1)); return c; });
      }
      if (Array.isArray(D.fleet) && D.fleet.length > 0 && !Array.isArray(D.fleet.at(0))) {
        const convF = D.fleet.map((f, i) => typeof f === "string"
          ? Array.of("f" + (i + 1), f, "全球24h待命随时出发", "✈️", "VIP机库热机待命")
          : Array.of("f" + (i + 1), S(f, "name", "title") || "湾流G700旗舰私人公务机", S(f, "desc", "sub", "text") || "航程直飞全球，配双人主卧套房", S(f, "icon", "emoji") || "🛩️", S(f, "tag", "status", "loc") || "随时起飞待命"));
        const defF = Array.of(
          Array.of("fp1", "湾流 G700 超远程旗舰私人公务机", "直飞全球配双人真丝主卧", "🛩️", "停靠VIP机库"),
          Array.of("fp2", "阿古斯塔双发行政直升机", "顶楼停机坪15分钟直达", "🚁", "热机待命"),
          Array.of("fp3", "劳斯莱斯幻影防弹礼宾车队(6辆)", "黑衣特卫护航配香槟柜", "🚘", "地库01车位待命"),
          Array.of("fp4", "118米四层甲板超级豪华游艇", "配无边泳池与海底餐厅", "🛥️", "深水泊位待命")
        );
        D.fleet = padTo(convF, defF, Math.max(convF.length, 4)).map((r, i) => { const c = r.slice(); put(c, 0, "f" + (i + 1)); return c; });
      }
    }

    /* 19号(生理周期与亲密照料日历)：补齐全部别名映射 */
    if (id === 19) {
      const rawMarks = D.dayMarks || D.marks || D.calendar;
      if (Array.isArray(rawMarks)) {
        const dm = {};
        rawMarks.forEach(m => { if (m && m.date) put(dm, String(m.date).replace(/^20\d\d-/, ""), m.type || "period"); });
        D.dayMarks = dm;
      } else if (rawMarks && typeof rawMarks === "object") {
        D.dayMarks = rawMarks;
      }
      D.lastDate = S(D, "lastDate", "lastPeriod", "prevDate");
      D.curStatus = S(D, "curStatus", "status", "phase", "periodStatus");
      D.cycleLen = S(D, "cycleLen", "cycle") || "28";
      D.weightVal = S(D, "weightVal", "weight");
      D.tempVal = S(D, "tempVal", "temp", "bodyTemp") || "36.6";
      const rawSel = D.selected || D.symptoms || D.tags || D.careItems || D.items;
      if (Array.isArray(rawSel)) D.selected = rawSel.map(x => typeof x === "string" ? x : S(x, "t", "txt", "text", "name", "title")).filter(Boolean);
    }

    /* 32号(恋爱刮刮乐)：废除不满12张就 delete 的旧逻辑，100% 置顶保留 AI 自定义心愿卡并补足16张！ */
    if (id === 32) {
      const rawSC = D.scratchCards || D.wishes || D.wishList || D.cards;
      if (Array.isArray(rawSC) && rawSC.length > 0) {
        const validCats = "daily,travel,night,life".split(",");
        const convSC = rawSC.map((c, i) => {
          if (typeof c === "string") return { id: "k" + (i + 1), cat: validCats.at(i % 4), no: String(i + 1).padStart(2, "0"), wish: c, scratched: i === 0, stamped: i === 0 };
          const rc = String(c.cat || c.type || "").toLowerCase();
          return {
            id: "k" + (i + 1),
            cat: validCats.includes(rc) ? rc : validCats.at(i % 4),
            no: String(i + 1).padStart(2, "0"),
            wish: S(c, "wish", "title", "text", "txt", "content", "name", "desc") || "和他一起兑现专属心动小事",
            scratched: Boolean(c.scratched || c.done || c.open),
            stamped: Boolean(c.stamped || c.done)
          };
        });
        const padPool = Array.of(
          { cat: "daily", wish: "下初雪的夜晚裹进他同一件大衣里接吻", scratched: false, stamped: false },
          { cat: "daily", wish: "一起逛深夜超市推着购物车把零食区扫荡一空", scratched: false, stamped: false },
          { cat: "daily", wish: "不舒服时被他寸步不离抱在怀里哄一整天", scratched: false, stamped: false },
          { cat: "travel", wish: "飞去芬兰玻璃穹顶木屋躺在被窝看漫天极光", scratched: false, stamped: false },
          { cat: "travel", wish: "关掉双方手机私奔去白沙滩海岛待三天", scratched: false, stamped: false },
          { cat: "travel", wish: "在京都红叶季独栋私汤庭院里边泡温泉边小酌", scratched: false, stamped: false },
          { cat: "night", wish: "偷穿他最挺括的白衬衫在落地镜前被他撞见", scratched: false, stamped: false },
          { cat: "night", wish: "微醺之夜用他的真丝领带蒙住眼睛玩感官猜谜", scratched: false, stamped: false },
          { cat: "night", wish: "同床听着他138 BPM剧烈加速的心跳声入眠", scratched: false, stamped: false },
          { cat: "life", wish: "共同收养一只小猫或小狗组成热闹三口之家", scratched: false, stamped: false },
          { cat: "life", wish: "在无名指上套牢内壁刻着彼此缩写的定制戒指", scratched: false, stamped: false },
          { cat: "life", wish: "每年纪念日重拍一张相同姿势合照攒够五十年", scratched: false, stamped: false }
        );
        D.scratchCards = padTo(convSC, padPool, Math.max(convSC.length, 14)).map((it, idx) => Object.assign({}, it, { id: "k" + (idx + 1), no: String(idx + 1).padStart(2, "0") }));
      }
    }

    /* 38号(03:33微恐溯源)：智能匹配防弹7人韩文名，非防弹角色严禁误出“郑号锡/BTS”！ */
    if (id === 38) {
      const btsMap = { "金硕珍": "김석진", "闵玧其": "민윤기", "郑号锡": "정호석", "金南俊": "김남준", "朴智旻": "박지민", "金泰亨": "김태형", "田柾国": "전정국" };
      const hitKr = get(btsMap, cName);
      D.__isBtsChar = Boolean(hitKr) || /BTS|防弹|硕珍|玧其|号锡|南俊|智旻|泰亨|柾国/i.test(cName);
      if (!D.charKrName) D.charKrName = hitKr || D.charSubName || cName;
      if (!D.userKrVocative) D.userKrVocative = D.__isBtsChar ? "우리 애기" : uName;
    }
  }

  /* ==================== DOM 运行时精修钩子（01点赞 + 16菜谱置顶 + 19回复 + 38防穿帮） ==================== */
  function attachPostRenderFixes(P, D) {
    const id = D.appId;

    /* 01号：完整恢复朋友圈动态右下角 🤍赞 / ❤️已赞 胶囊按钮 */
    if (id === 1) {
      const bindLikes = () => {
        if (!window.M1 || !window.M1.toggleLike) return;
        document.querySelectorAll(".m1-row").forEach(row => {
          const cmtBtn = row.querySelector("button.m1-btn[onclick*='M1.cmt']"); if (!cmtBtn) return;
          const m = (cmtBtn.getAttribute("onclick") || "").match(/M1\.cmt\(([^)]+)\)/); if (!m) return;
          const pid = m.at(1), p = (D.posts || Array.of()).find(x => x.id == pid); if (!p) return;
          const liked = (p.likes || Array.of()).includes(D.userName || "我");
          const lkLine = row.querySelector(".m1-lkline");
          if (lkLine && !lkLine.dataset.bound) { lkLine.dataset.bound = "1"; lkLine.style.cursor = "pointer"; lkLine.onclick = () => { window.M1.toggleLike(pid); setTimeout(bindLikes, 35); }; }
          const metaBox = row.querySelector(".m1-meta > div");
          if (metaBox && !metaBox.querySelector(".m1-like-pill")) {
            const btn = document.createElement("span"); btn.className = "m1-like-pill";
            btn.style.cssText = "padding:2px 8px;border-radius:6px;cursor:pointer;font-size:10.5px;font-weight:800;margin-right:4px;background:" + (liked ? "#FFE4E6" : "var(--sub)") + ";color:" + (liked ? "#E11D48" : "var(--lnk)");
            btn.innerHTML = liked ? "❤️ 已赞" : "🤍 赞";
            btn.onclick = () => { window.M1.toggleLike(pid); setTimeout(bindLikes, 35); };
            metaBox.prepend(btn);
          }
        });
      };
      const t1 = setInterval(() => { if (document.querySelector(".m1-row")) { clearInterval(t1); bindLikes(); } }, 80);
      P.stage().addEventListener("click", () => setTimeout(bindLikes, 45));
    }

    /* 19号：若 AI 写了专属 charReply 哄人语音回复，实时替换默认固定句 */
    if (id === 19 && (D.charReply || D.reply)) {
      const customRep = String(D.charReply || D.reply);
      const t19 = setInterval(() => {
        const stg = P.stage(); if (!stg) return;
        stg.querySelectorAll("div").forEach(el => {
          if (el.children.length === 0 && (el.textContent || "").includes("周期日历同步过来了")) {
            el.textContent = customRep.startsWith("“") ? customRep : `“${customRep}”`;
            clearInterval(t19);
          }
        });
      }, 90);
      setTimeout(() => clearInterval(t19), 5000);
    }

    /* 38号：非防弹角色自动将门缝 BTS 徽章与韩文默认词适配为当前角色，100% 杜绝穿帮 */
    if (id === 38) {
      const t38 = setInterval(() => {
        const glyph = document.querySelector(".bts-glyph");
        if (!glyph) return;
        clearInterval(t38);
        if (!D.__isBtsChar) {
          glyph.textContent = D.emblem || "03:33";
          const seamSub = document.querySelector(".seam-sub");
          if (seamSub && D.seamSub) seamSub.innerHTML = D.seamSub;
          else if (seamSub) seamSub.innerHTML = `管风琴的尾音在走廊尽头消散，门内响起了走音的发条八音盒……<br>“门没锁，${D.userName || "乖乖"}……自己推门进来。”`;
        }
        if (D.seamTitle) { const stEl = document.querySelector(".seam-title"); if (stEl) stEl.textContent = D.seamTitle; }
      }, 60);
      setTimeout(() => clearInterval(t38), 5000);
    }
  }

  function injectPriceStyle() {
    if (document.getElementById("prism-v25-css")) return;
    const st = document.createElement("style"); st.id = "prism-v25-css";
    st.textContent = `.p14-price{font-size:12.5px!important;letter-spacing:-.3px;word-break:break-all}`;
    document.head.appendChild(st);
  }

  const initD = (window.PrismOS && window.PrismOS.data) || window.PRISM_DATA;
  if (initD && typeof initD === "object" && !initD.__prismRendered) {
    initD.__prismRendered = true;
    initD.__v25Hold = true;
  }

  function installV25Hooks() {
    const baseDev = window.PRISM_DEV;
    const baseM13 = window.__prismMerge13;
    const baseM14 = window.__prismMerge14;

    window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) {
      const baseMix = typeof baseM13 === "function" ? baseM13(Array.of(), baseArr, isSec, tier, Array.of()) : (baseArr || Array.of());
      const uSrc = isSec ? ULTRA_SEC : ULTRA_FOOD;
      const cats = (isSec ? "hot,safe,toy,silk,cos,lube,wine" : "soup,main,snack,drink,fresh,med,gift,pet").split(",");
      const out = Array.isArray(customArr) ? customArr.slice() : Array.of();
      cats.forEach(cat => {
        const cBase = baseMix.filter(x => x.at(1) === cat), cUltra = shuffle(uSrc.filter(x => x.at(1) === cat));
        if (tier === "high") {
          const cheapOne = cBase.find(x => x.at(4) <= 55), restLux = cBase.filter(x => x !== cheapOne).slice(0, 3);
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
      const out = Array.isArray(customArr) ? customArr.slice() : Array.of();
      "couture,beauty,jewel,art,trend,home,couple,vip".split(",").forEach(cat => {
        const cBase = baseMix.filter(x => x.at(1) === cat), cUltra = shuffle(ULTRA_MALL.filter(x => x.at(1) === cat));
        if (tier === "high") {
          const cheapOne = cBase.find(x => x.at(4) <= 99), restLux = cBase.filter(x => x !== cheapOne).slice(0, 3);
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

    /* 16号私厨热补丁：确保 BASE_DISHES 置顶混入 D.customDishes，真正实现代码写啥菜预览第1道就出啥菜！ */
    const origFetch = window.fetch;
    if (typeof origFetch === "function" && !origFetch.__v25Hooked) {
      const wrappedFetch = async function(url, opts) {
        const resp = await origFetch.apply(this, arguments);
        if (typeof url === "string" && url.includes("v3b.js")) {
          const rawTxt = await resp.text();
          const patchedTxt = rawTxt.replace("const BASE_DISHES = [", "const BASE_DISHES = [...(D.customDishes||[]),");
          return new Response(patchedTxt, { status: resp.status, statusText: resp.statusText, headers: resp.headers });
        }
        return resp;
      };
      wrappedFetch.__v25Hooked = true;
      window.fetch = wrappedFetch;
    }

    window.PRISM_DEV = function(P, D) {
      if (D && D.__v25Hold) {
        Reflect.deleteProperty(D, "__v25Hold");
        Reflect.deleteProperty(D, "__prismRendered");
      }
      if (!P || !D || D.__prismRendered) return;
      injectPriceStyle();
      preNormalizeV25(D);
      const res = typeof baseDev === "function" ? baseDev(P, D) : undefined;
      attachPostRenderFixes(P, D);
      return res;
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
  function done() { if (!loaded) { loaded = true; installV25Hooks(); } }
  const s1 = document.createElement("script"); s1.src = CDN_A + "prism-v23.js"; s1.onload = done;
  const fb = setTimeout(() => { if (!loaded) { const s2 = document.createElement("script"); s2.src = CDN_B + "prism-v23.js"; s2.onload = done; document.head.appendChild(s2); } }, 1800);
  s1.onerror = () => { clearTimeout(fb); if (!loaded) { const s2 = document.createElement("script"); s2.src = CDN_B + "prism-v23.js"; s2.onload = done; document.head.appendChild(s2); } };
  document.head.appendChild(s1);
})();
