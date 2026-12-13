(function() {
  const CDN_A = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const CDN_B = "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const POD_RE = /\/(v3b|v3c|v4a|v4b|v4c|v5a|v5b|v5c|v6a|v6b|v6c-clean|v6d)\.js(?:\?.*)?$/;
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

  function padUnique(arr, pool, min) {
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

  function T(rawTxt, transTxt, color) {
    const main = String(rawTxt || ""), tr = String(transTxt || "").trim();
    if (!tr || main.includes(tr)) return main;
    return `${main}<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${color || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${tr.replace(/^(?:🌐\s*)?(?:\[译\]|【译】|译文[:：]|译[:：])\s*/, "")}</div>`;
  }

  function toList(raw, fbArr) {
    if (Array.isArray(raw) && raw.length) return raw.map(x => typeof x === "string" ? x : S(x, "text", "txt", "name", "title")).filter(Boolean);
    if (typeof raw === "string" && raw.trim()) return raw.split(/[，,；;、\n|]+/).map(s => s.trim()).filter(Boolean);
    return fbArr.slice();
  }

  function parseBirth(raw, isMale) {
    if (!raw) return null;
    if (typeof raw === "object") return raw;
    const ns = (String(raw).match(/\d+/g) || Array.of()).map(Number);
    return ns.length >= 3 ? { y: ns.at(0) > 100 ? ns.at(0) : 1998, m: ns.at(1), d: ns.at(2), h: ns.at(3) ?? 12, min: ns.at(4) ?? 0, gender: isMale ? "乾造(男)" : "坤造(女)" } : null;
  }

  function isUltraRich(D) {
    const raw = String(D.priceTier || D.userWealth || D.wealth || D.tier || D.econ || D.userClass || "").toLowerCase();
    if (/low|budget|poor|civil|student|贫|穷|平民|拮据|打工|寒门|清贫|工薪|学生|省钱|兼职|普通家境/.test(raw)) return false;
    if (/high|rich|lux|vip|heiress|elite|billion|富|豪|千金|大小姐|财阀|顶奢|名媛|阔绰|优渥|世家/.test(raw)) return true;
    if (/庄园|别墅|半山|顶层|大平层|私宅|公馆|汉南洞|清潭洞|浅水湾|汤臣|古堡|总统套|海岛|游艇|停机坪/.test(String(D.userCity || ""))) return true;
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
  const ULTRA_FOOD = parse8(`uf1|soup|阿尔巴白松露炖百年老鳌黄鱼胶王|专机空运白松露现刨，拍卖级鱼胶原盅|38800|💎 财阀御膳|🍲|皇室私厨侍餐
uf2|soup|极品头期金丝血燕配藏红花金箔盅|特供盏王慢炖，24K食用纯金箔铺面|19800|💎 顶豪滋补|🥣|黑卡私享席
uf3|main|湾流冰鲜·蓝鳍金枪鱼大腹鱼子酱席|丰洲标王大腹配百年白鲟黄金鱼子酱|68000|💎 专机冷链|🍣|三星主厨现握
uf4|main|1982拉菲慢烩神户A5冠军雪花和牛皇|传奇名庄红酒封汁，霜降入口即化|48800|💎 奢宴天花板|🥩|纯银器皿免收
uf5|main|布列塔尼蓝龙虾配黑松露帝王蟹釜|白手套拆取蟹腿皇与龙虾钳专车护送|22800|💎 豪门夜宵|🦞|侍餐官摆盘
uf6|snack|里海百年白化鲟黄金鱼子酱(纯金罐)|24K纯金盒封装液体黄金配珍珠母贝勺|128000|💎 液体黄金|🥂|防弹恒温押运
uf7|snack|整颗白松露+60月伊比利亚黑标火腿皇|百年窖藏整腿，首席侍肉师上门现片|29800|💎 顶奢下酒|🍖|侍酒师同行
uf8|drink|1945传奇年份罗曼尼康帝+侍酒师专送|勃艮第酒王原瓶醒至巅峰配水晶器|288000|💎 酒中帝王|🍷|礼宾车直达
uf9|drink|武夷母树百年老枞水仙冷萃官燕露|拍卖级核心岩骨花香，复刻杯盛装|18800|💎 宗师私茶|🍵|润喉传世孤品
uf10|fresh|皇室拍卖级冈山晴王+夕张蜜瓜桐木箱|一藤一瓜极致糖度，清晨专机抵桌|26800|💎 皇室贡果|🍈|附纯金镶钻叉
uf11|fresh|塔斯马尼亚红宝石车厘子直升机直提|果径超38mm脆甜爆汁，停机坪直达|12800|💎 包机鲜果|🍒|冰川活水即食
uf12|med|瑞士蒙特勒24h私人医疗直升机特护箱|靶向焕活特调与院长级医护随行待命|98000|💎 财阀医疗|🩺|专机5分钟响应
uf13|gift|99999朵皇家碎冰蓝玫瑰十车庄园花海|十辆透明礼宾花车铺满庄园全城轰动|168000|💎 全城瞩目|💐|20名礼宾布场
uf14|gift|巴黎高定主厨飞抵现做九层香槟塔宴|手工糖艺皇冠配香槟瀑布花海晚宴|88000|💎 私宅盛宴|🎂|三星团队布景
uf15|pet|高珠18K白金满钻宠物项圈+全年和牛卡|满镶真钻刻名，主子全年吃A5和牛|88000|💎 顶豪宠主|👑|私人兽医包年`);

  const ULTRA_SEC = parse8(`us1|hot|18K玫瑰金镶VVS真钻天鹅绒束缚箱|高珠真金满钻锁扣，极软小羊皮内衬|168000|💎 顶豪禁锢|⛓️|指纹黑金箱
us2|safe|铂金超导零感深海鱼子玻尿酸奢享匣|微米工艺满载鱼子精华极致顺滑|9800|💎 财阀专供|👑|火漆纯银匣
us3|toy|瑞士声波共振24K纯金镶粉钻唤醒器|医用纯金恒温导热，随心率变频|118000|💎 高珠藏品|🌹|防窃听礼箱
us4|silk|巴黎百名绣娘缝制南洋珍珠真丝战袍|半年手工织造，薄如蝉翼缀满真珠|268000|💎 孤品战袍|👗|专机私密空运
us5|cos|萨维尔街手工金线刺绣禁欲制服孤品|皇家羊绒混桑蚕丝配纯金肩章皮带|88000|💎 皇室制服|✈️|双人尺码买断
us6|lube|格拉斯皇室古法大马士革玫瑰纯露油|十万朵晨露玫瑰萃一瓶留香七日|38800|💎 皇室侍寝|🌹|巴卡拉水晶瓶
us7|wine|1959传奇沙龙香槟王配皇室水晶对杯|苏富比酒窖粉金气泡附皇室对杯|158000|💎 微醺巅峰|🍾|侍酒师专送`);

  const ULTRA_MALL = parse9(`um1|couture|喜马拉雅鳄鱼皮18K白金满钻铂金包王|雪山渐变配245颗VVS真钻扣塔尖包王|3880000|💎 镇店包王|👜|25cm满钻孤品|3
um2|couture|巴黎高定压轴·五万粉钻星河拖尾礼服|手工缝制天然粉钻全球唯一尺码归档|5600000|💎 全球唯一|👗|总监飞抵量体|1
um3|couture|皇家巴尔古津野生银霜紫貂拖地大衣|皮草皇冠顶峰轻若云霞温暖入骨|2180000|💎 皇室御寒|🧥|银霜紫貂孤品|5
um4|beauty|LaPrairie铂金基因焕活全年专机冷链箱|按基因定制全年鲜活精粹专机直达|1680000|💎 基因定制|🫙|全年铂金冷链箱|12
um5|beauty|娇兰皇室巴卡拉1L纯金满钻买断孤品香|调香大师定制侍寝香永久买断配方|2400000|💎 买断配方|🧴|1L满钻水晶樽|2
um6|jewel|苏富比标王·32.8克拉艳彩粉钻皇室冠冕|GIA最高评级欧洲皇室国宝可拆项链|138000000|💎 1.38亿国宝|👑|冠冕项链双形态|1
um7|jewel|百达翡丽大师弦音铂金孤品双面表王|20项复杂功能雕花钟表界统治神作|68000000|💎 表界帝王|⌚|日内瓦专机亲送|1
um8|jewel|缅甸抹谷无烧皇家鸽血红满钻高珠套系|总重82克拉绝矿鸽血红全套高珠|42000000|💎 拍卖高珠|📿|金库红丝绒箱|2
um9|art|克劳德·莫奈《吉维尼晨雾睡莲》真迹|印象派巅峰旧藏附苏富比全套确权|185000000|💎 1.85亿真迹|🖼️|武装恒温画匣|1
um10|art|施坦威皇室琥珀24K纯金浮雕孤品三角琴|百年云杉纯金浮雕首席调律师随行|12800000|💎 殿堂孤品|🎹|鎏金典藏01号|3
um11|trend|24K纯金满镶粉钻01号私人加密星链手机|密镶680颗粉钻直连私人防窃听卫星|3200000|💎 顶豪通讯|📱|01号满粉钻版|5
um12|trend|维也纳金色大厅级24K纯金交响声学矩阵|纯金箔十二声道旗舰如乐团驻宅|2600000|💎 声学巅峰|💿|黄金旗舰矩阵|8
um13|home|曼哈顿中央公园顶层三层云端宫殿房契|俯瞰全城自带私人停机坪空中泳池|480000000|💎 4.8亿云宫|🏙️|永久产权即住|1
um14|home|海斯腾纯手工马尾毛皇室定制龙床|耗时600小时缝制云端零重力深睡|6800000|💎 皇室卧榻|🛏️|双人姓名刺绣|6
um15|couple|南太平洋斐济外海整座私人心形群岛契|120英亩白沙滩配机场可改岛名徽章|298000000|💎 2.98亿买岛|🏝️|永久双人共主|1
um16|couple|波尔多一级名庄百年古堡酒庄全资收购契|八百亩核心园与古堡头桶印双人名|160000000|💎 古堡庄主|🏰|全产权含酒窖|1
um17|vip|空客ACJ350私人跨洋双层『空中皇宫』专机|配双人真丝主卧高空SPA米其林舱|880000000|💎 8.8亿专机|✈️|家徽涂装直飞|1
um18|vip|摩纳哥港108米五层超级游艇『极光号』|双停机坪观景潜艇舱海底玻璃主卧|360000000|💎 3.6亿游艇|🛥️|皇室泊位现提|1
um19|vip|劳斯莱斯浮影全球限量三台孤品敞篷座驾|冰莓粉车漆蝴蝶尾舱藏香槟银餐具|195000000|💎 1.95亿座驾|🚘|限量现车直提|1`);

  /* ==================== 03号微博 28维统一游标众生相引擎 ==================== */
  function createUnified28WeiboGen(cName, uName) {
    let cur = 0;
    const M = `下班买烤红薯偶遇|微博会员 · 路人|同城|3分钟前|46200|5800|买烤红薯撞上「{K}」现场！！${cName} 气场超强，低头跟 ${uName} 说话嗓音软八度，还替她挡远光灯！|红薯局/江苏/红薯吓掉没哈哈哈！|路人甲/同城/真人骨相像建模！
商业棱镜内参|金V · 财经主编|上海|6分钟前|38900|6400|拆解「{K}」：原本有高层闭门局，掌权人压缩议程提前离场——谈判桌不如准点接 ${uName} 重要。|金融狗/北京/连机会成本都不算慕了。|老油条/香港/开会瞥三次表合着赶去哄人！
柠檬酸菜鱼本鱼|个人认证|湖南|9分钟前|9200|8900|就「{K}」也霸榜？？多半摆拍炒人设吧路人别太真情实感🙄|反黑队/北京/酸味溢出屏幕！以 ${cName} 地位用炒作？😂|摄影阿泽/同城/原图我长焦随手拍的还被提醒别晃着 ${uName}！
Haute秀场显微镜|金V · 买手总监|法国|12分钟前|51200|7300|扒「{K}」穿搭：男方胸口方巾跟 ${uName} 配饰同工坊色系呼应！暗戳戳情侣搭绝了！|穿搭簿/上海/难怪同框这么高级和谐！|买手店/法国/不经意呼应最高级！
满头问号的纯路人|轻享版用户|山东|15分钟前|27600|3100|刚通网满屏刷「{K}」，求课代表三句话科普什么神仙设定？|课代表/北京/①生人勿近大佬；②唯独对 ${uName} 护短黏人；③全网抓包双标现场！|素材库/福建/小说照进现实！
帧率拉片实验室|橙V · 微表情师|广东|18分钟前|63400|9200|「{K}」0.25倍速拉片：${cName} 右手0.1秒虚护 ${uName} 肩侧，步幅缩窄迁就她——肌肉记忆骗不了人。|细节控/江苏/缩窄步幅迁就身高差太戳了！|心理学/上海/领地伴侣无意识保护本能。
互联网嘴替段子手|金V · 幽默博主|四川|21分钟前|74500|11500|看完「{K}」看自己：人家外套裹怀里捂手，我冷风灌脖子+共享单车冰座垫哈哈哈🤣|退堂鼓/重庆/冰座垫过于真实！|锦鲤/广东/转发 ${cName} 级男友标准！
幕后执行统筹君|橙V · 制片人|同城|24分钟前|49800|6700|「{K}」幕后：冷峻的 ${cName} 唯独茶歇单红圈标『禁冰饮、甜点减糖去坚果』——见 ${uName} 进来全组秒懂！|会展人/上海/有她在场空调恒温24度！|糖分表/浙江/把她习惯当最高标准！
毒舌娱评老K|金V · 评论人|北京|27分钟前|43100|5200|刷完「{K}」正式滑跪——百炼钢化绕指柔，原来是以前没遇到让他甘愿卸甲的 ${uName}。|老粉/天津/毒舌老K都滑跪了！！|清冷控/上海/禁欲系动心比谁都疯！
深夜代驾老周|认证代驾师傅|同城|30分钟前|34200|4100|跑附近撞见「{K}」！后视镜见 ${cName} 全程把 ${uName} 的手揣自己兜里暖着，下车先试路面滑不滑！|司机群/同城/服务比五星代驾还到位哈哈哈！|小羊/浙江/先试路滑不滑太细了！
急诊夜班林医生|橙V · 主治医师|上海|33分钟前|41800|5200|医护刷到「{K}」，他护住 ${uName} 后颈防冷风灌入的手法极标准，秋冬护后颈最防受凉！|医学僧/北京/刷热搜还学到防寒知识😂|养生派/广东/细节全是关心！
VIP航站楼小地勤|民航从业者|北京|36分钟前|52600|6900|看「{K}」说个细节：保障贵宾厅时 ${cName} 公文包常备红糖姜茶和暖宝宝，今天对上号了！|飞人/上海/公文包揣暖宝宝反差萌杀疯！|磕糖线/江苏/全给家里那位备的！
光影构图美学馆|橙V · 摄影师|浙江|39分钟前|57900|8100|「{K}」夜色抓拍能进影展：冷调街灯切出宽肩，暖光落 ${uName} 眉眼宿命感封神！|美术生/四川/已拿平板画同人速写！|颜狗/上海/糊图挡不住骨相✨
海外趋势搬运bot|金V · 译制博|美国|42分钟前|48300|6300|「{K}」火上外网！万赞神评：He looks at her like she owns his entire world.|时差党/英国/室友问是不是电影路透！|跨国磕/加拿大/磕糖全球互通！
打工人摸鱼日报|橙V · 职场吐槽|广东|45分钟前|61200|7800|今天「{K}」老板心情极佳，全员下午茶免单准点下班！！血书求 ${uName} 天天视察😂🙏|牛马/北京/这是普度众生哈哈哈！|小透明/同城/来电话会议室变春风！
古董钟表修复师|金V · 制表匠人|香港|48分钟前|44900|5600|放大「{K}」看 ${cName} 手腕：平时不离身的金属表摘了，只系根怕硌着 ${uName} 的软编织绳！|腕表控/上海/怕抱她时表扣硌着她😭|显微镜/广东/把糖扒出花了！
气象台追风小编|蓝V · 气象科普|同城|50分钟前|62300|8400|【提示】虽然「{K}」让全网体感升至28°C，但室外仍降温，没 ${cName} 同款恒温大衣请穿秋裤🧥❄️|怕冷星/黑龙江/小编礼貌吗扎心了！|秋裤党/河北/我有羽绒服😭
同款拔草种草机|橙V · 探店达人|上海|52分钟前|33800|4100|扒出「{K}」他护怀里的保温袋是日限二十份手作暖甜品！同款已排到下个月了！|甜品控/同城/亲自提货揣怀里保温！|带货王/浙江/顺手把甜品铺干爆单！
电竞解说大嗓门|金V · 赛事解说|上海|54分钟前|54800|7100|连跪看「{K}」治愈！放赛场上 ${cName} 就是真神级辅助——闪现挡伤、安全感视野铺满！|野王/湖南/电竞解说乱入太贴切哈哈哈！|瑶妹/广东/满级护妻辅助哪领？
门卫大爷孙女|微博会员|同城|56分钟前|42900|5300|爷爷指着「{K}」说：这小伙子每次送姑娘回来都在楼下站半天，等楼上灯亮才走，真疼人！|大爷证/山东/门卫大爷火眼金睛盖章！|烟火气/河南/大爷视角最真最甜！
声乐系绝对音感|橙V · 音乐讲师|四川|58分钟前|39100|4600|听十遍「{K}」低哄原声：平时威慑胸腔低音，唯独喊 ${uName} 尾音上扬带三分气声！|声控社/江苏/尾音气声太苏了！|耳机党/北京/声学频谱都扒出来了！
酸葡萄种植大户|个人用户|广西|1小时前|6800|9100|天天刷屏「{K}」烦不烦？说不定私下各玩各的骗小姑娘罢了😅|护短队/北京/刚从醋缸捞出来？正主亲自护人打肿你脸😂|反矫人/上海/酸鸡跳脚说明甜到心梗！
高定婚纱Vera|金V · 礼服设计|法国|1小时前|47200|5900|看「{K}」肩颈比例气场契合度，连夜画完三张头纱草图！办好事求递设计稿💍✨|备婚族/浙江/婚纱师都卷起来了哈哈哈！|喜糖局/上海/份子钱备好！
流浪猫救助站长|橙V · 动保博主|同城|1小时前|38700|4800|借「{K}」感谢二位！上月收到匿名全额猫粮医疗捐款，落款缩写就是 ${cName} 和 ${uName}🐾❤️|铲屎官/四川/做公益都用两人名字捐！|小猫恩/江苏/值得最好偏爱✨
米其林侍酒师|金V · 主理人|上海|1小时前|31500|3700|曾接待二位看「{K}」一笑：${cName} 点单不看菜单，${uName} 忌口倒背如流，自己点无酒精开车送她。|老饕/广东/清醒护送回家安全感爆棚！|细节控/北京/口味刻进DNA！
法务合规观察猿|金V · 执业律师|上海|1小时前|37400|4400|看「{K}」感慨现实安全感——坦荡公开偏爱意味着底牌早已毫无保留向 ${uName} 倾斜。|法学生/北京/公开偏爱含金量硬核一万倍！|清醒派/深圳/满分答卷！
非遗苏绣小传人|橙V · 传统美学|江苏|1小时前|33400|3900|放大「{K}」袖口惊艳：暗纹是双丝同心结扣艺，寓意『同心永结、岁岁相依』！|国风控/浙江/中式暗纹浪漫顶级杀器！|收藏家/陕西/根本磕不完！
舆情数据雷达站|金V · 监测官博|上海|1小时前|35600|4900|📊【战报】{T} 自然阅读破亿创纪录！词云前三：『眼神拉丝』『满分护短』『天生一对』！|数据控/广东/全网活人团建！|见证官/江苏/纯路人盘爆火！`.trim().split("\n").map(l => l.split("|"));

    return (tpTag) => {
      const tp = normTp(tpTag), core = tp.replace(/#/g, ""), r = M.at(cur % M.length); cur += 1;
      const cmts = Array.of(r.at(7), r.at(8)).map((s, ci) => { const p = String(s).split("/"); return { u: p.at(0), ip: p.at(1), lk: 6200 - ci * 1800, t: p.at(2), sub: Array.of() }; });
      return { id: 8000 + cur, topic: tp, user: r.at(0), vip: r.at(1), ip: r.at(2), time: r.at(3), lk: Number(r.at(4)), likes: Number(r.at(4)), rp: Number(r.at(5)), imgs: Array.of(), text: String(r.at(6)).replace(/\{K\}/g, core).replace(/\{T\}/g, tp), poll: (cur % 5 === 0) ? { q: `围观完「${core}」第一反应？`, opts: Array.of({ t: "真情侣自然反应磕爆！", n: 8420 }, { t: "满分伴侣教科书！", n: 6910 }) } : undefined, cmts };
    };
  }

  /* ==================== 子舱入口净化锁 & 15~36号 零串味置顶融合器 ==================== */
  const MANAGED_POD_KEYS = "audioClips,fridge,sweets,drinks,assets,fleet,estates,secrets,spikes,sleepClips,userCheckup,charCheckup,shopItems,polaroids,darkroom,vaultVids,trashPics,bagItems,hisCloset,herCloset,studioTracks,manuscripts,pcFiles,carItems,gpsLogs,whiskies,wines,cigars,cameras,stubs,vouchers,dilemmas,scratchCards,capsules,footprints,cecePosts,giftBoxes,relics,voiceDrafts,recorderFiles,noiseClips".split(",");

  window.__prismPrePod = function(D) {
    if (!D || !D.__ai || D.__prePodDone) return;
    D.__prePodDone = true;
    const id = D.appId, ai = D.__ai;
    MANAGED_POD_KEYS.forEach(k => Reflect.deleteProperty(D, k));
    if (id === 15) { if (ai.directLots && ai.directLots.length) D.lots = ai.directLots; else Reflect.deleteProperty(D, "lots"); }
    if (id === 18) { if (D.__nativeSpreadDiaries && ai.charDiaries && ai.charDiaries.length) D.charDiaries = ai.charDiaries; else Reflect.deleteProperty(D, "charDiaries"); }
  };

  window.__prismHydrateOnce = function(D, sc) {
    if (!D || D.__aiHydrated || !D.__ai) return;
    D.__aiHydrated = true;
    const ai = D.__ai, cName = D.charName || "他", uName = D.userName || "我";

    function alignPrepend(targetArr, aiList, prefCatKey, idPfx, numFmt) {
      if (!Array.isArray(targetArr) || !Array.isArray(aiList) || !aiList.length) return;
      const sample = targetArr.at(0) || {};
      const catCands = Array.of(prefCatKey, "cat", "dept", "sub", "zone", "type", "folder").filter(Boolean);
      const realCatKey = catCands.find(k => Object.prototype.hasOwnProperty.call(sample, k)) || prefCatKey;
      const validCats = realCatKey ? Array.from(new Set(targetArr.map(x => x && get(x, realCatKey)).filter(Boolean))) : Array.of();

      const adapted = aiList.map((item, idx) => {
        const mainName = S(item, "name", "title", "tit", "wish", "q") || "专属藏品";
        const mainDesc = S(item, "desc", "doc", "detail", "brief", "body", "story", "fullDesc", "live", "text", "txt", "secret", "note") || `与 ${uName} 息息相关的私密细节。`;
        const baseClone = {};
        Object.keys(sample).forEach(k => {
          const sv = get(sample, k);
          put(baseClone, k, typeof sv === "boolean" ? false : (typeof sv === "number" ? sv : (Array.isArray(sv) ? Array.of() : "")));
        });
        const copy = Object.assign(baseClone, item);
        Array.of("name", "title", "wish", "q").forEach(nk => { if (nk in sample && !S(item, nk)) put(copy, nk, mainName); });
        Array.of("desc", "doc", "detail", "brief", "body", "story", "fullDesc", "text", "txt").forEach(dk => { if (dk in sample && !S(item, dk)) put(copy, dk, mainDesc); });
        if ("icon" in sample && !copy.icon) copy.icon = sample.icon || "✨";
        if ("tag" in sample && !copy.tag) copy.tag = "✦ 剧情焦点";
        if ("ref" in sample && !copy.ref) copy.ref = "标准参考值";
        if ("val" in sample && !copy.val) copy.val = "极优 ↑";
        if ("layer" in sample && !copy.layer) copy.layer = `🔎 翻看「${mainName}」夹层细节：${mainDesc}`;
        if ("smell" in sample && !copy.smell) copy.smell = `🌿 凑近轻嗅：萦绕着 ${cName} 熟悉的清冽冷香与体温。`;
        if ("play" in sample && !copy.play) copy.play = `🤏 把玩「${mainName}」时，${cName} 目光微暗低声问：“翻到什么了？拿来我看看。”`;
        if ("steal" in sample && !copy.steal) copy.steal = `🫣 你悄悄把「${mainName}」顺进自己兜里，${cName} 假装没看见却勾起了唇角。`;
        if ("uv" in sample && !copy.uv) copy.uv = `🔦 UV紫光显影：「${mainName}」内侧留有常年摩挲的指痕与你们的名字缩写。`;
        if (realCatKey && validCats.length) {
          const rawC = S(item, realCatKey, "cat", "dept", "sub", "zone", "type");
          put(copy, realCatKey, validCats.includes(rawC) ? rawC : validCats.at(idx % validCats.length));
        }
        if (idPfx) copy.id = idPfx + "_ai_" + (idx + 1);
        return copy;
      });
      targetArr.unshift(...adapted);
      if (numFmt === "no2") targetArr.forEach((x, i) => { if (x) x.no = String(i + 1).padStart(2, "0"); });
      if (numFmt === "NO.") targetArr.forEach((x, i) => { if (x) x.no = "NO." + String(i + 1).padStart(2, "0"); });
    }

    function adaptSmartTuples(targetArr, aiList, pfx) {
      if (!Array.isArray(targetArr) || !Array.isArray(aiList) || !aiList.length) return;
      const sample = targetArr.at(0);
      const conv = aiList.map((it, idx) => {
        if (Array.isArray(it)) return it;
        if (!Array.isArray(sample)) return typeof it === "object" ? it : { name: String(it) };
        const nm = typeof it === "string" ? it : (S(it, "name", "title") || "主厨严选鲜材甜饮");
        const ds = typeof it === "object" ? (S(it, "desc", "sub", "note", "text") || "按口味新鲜备妥") : "主厨新鲜备妥";
        const ic = typeof it === "object" ? S(it, "icon", "emoji") : "";
        const row = sample.slice(); put(row, 0, pfx + "_ai_" + (idx + 1));
        let txtSlot = 0;
        for (let k = 1; k < row.length; k++) {
          const sv = row.at(k); if (typeof sv !== "string") continue;
          const ts = sv.trim();
          if (/^[a-zA-Z_\d-]{1,12}$/.test(ts)) continue;
          if (ts.length <= 4 && /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(ts)) { if (ic) put(row, k, ic); continue; }
          if (txtSlot === 0) { put(row, k, nm); txtSlot = 1; } else if (txtSlot === 1) { put(row, k, ds); txtSlot = 2; }
        }
        return row;
      });
      targetArr.unshift(...conv);
    }

    function prependTuples(targetArr, aiList, pfx) {
      if (!Array.isArray(targetArr) || !Array.isArray(aiList) || !aiList.length) return;
      targetArr.unshift(...aiList);
      targetArr.forEach((r, i) => { if (Array.isArray(r)) put(r, 0, pfx + (i + 1)); });
    }

    alignPrepend(sc.AUDIO_CLIPS, ai.audioClips, "", "ac");
    adaptSmartTuples(sc.FRIDGE, ai.fridge, "fr"); adaptSmartTuples(sc.SWEETS, ai.sweets, "sw"); adaptSmartTuples(sc.DRINKS, ai.drinks, "dr");
    prependTuples(sc.ASSETS, ai.assets, "a"); prependTuples(sc.FLEET, ai.fleet, "f"); prependTuples(sc.ESTATES, ai.estates, "e"); prependTuples(sc.SECRETS, ai.secrets, "s");
    if (!D.__diariesInjected && !D.__nativeSpreadDiaries) prependTuples(sc.CHAR_DIARIES || sc.DIARIES || sc.BASE_DIARIES, ai.charDiaries, "j");

    alignPrepend(sc.SPIKES, ai.spikes, "", "sp"); alignPrepend(sc.SLEEP_CLIPS, ai.sleepClips, "", "sl");
    alignPrepend(sc.CHAR_ITEMS, ai.charCheckup, "dept", "cc"); alignPrepend(sc.USER_ITEMS, ai.userCheckup, "dept", "uc");
    alignPrepend(sc.SHOP_ITEMS, ai.shopItems, "cat", "sh"); alignPrepend(sc.POLAROIDS, ai.polaroids, "cat", "po");
    alignPrepend(sc.DARKROOM, ai.darkroom, "", "dk"); alignPrepend(sc.VAULT_VIDS, ai.vaultVids, "", "vv"); alignPrepend(sc.TRASH_PICS, ai.trashPics, "", "tr");
    alignPrepend(sc.ITEMS, ai.bagItems, "zone", "bi");
    alignPrepend(sc.HIS_CLOSET, ai.hisCloset, "sub", "hc"); alignPrepend(sc.HER_CLOSET, ai.herCloset, "sub", "mc");
    alignPrepend(sc.TRACKS, ai.studioTracks, "", "trk"); alignPrepend(sc.DRAFTS, ai.manuscripts, "", "ms"); alignPrepend(sc.PC_FILES, ai.pcFiles, "", "pf");
    alignPrepend(sc.CAR_ITEMS, ai.carItems, "zone", "ci"); alignPrepend(sc.GPS_LOGS, ai.gpsLogs, "", "gps");
    alignPrepend(sc.WHISKIES, ai.whiskies, "", "wh"); alignPrepend(sc.WINES, ai.wines, "", "wn"); alignPrepend(sc.CIGARS, ai.cigars, "", "cg");
    alignPrepend(sc.CAMS, ai.cameras, "", "cam"); alignPrepend(sc.STUBS, ai.stubs, "type", "stb"); alignPrepend(sc.VOUCHERS, ai.vouchers, "cat", "vc");
    alignPrepend(sc.DILEMMAS, ai.dilemmas, "", "dl"); alignPrepend(sc.CARDS, ai.scratchCards, "cat", "k", "no2"); alignPrepend(sc.CAPSULES, ai.capsules, "", "cp");
    alignPrepend(sc.FOOTPRINTS, ai.footprints33, "", "fp"); alignPrepend(sc.GIFT_BOXES, ai.giftBoxes, "", "bx"); alignPrepend(sc.RELICS, ai.relics, "", "rl", "NO.");
    alignPrepend(sc.DRAFTS_10, ai.voiceDrafts, "", "vd"); alignPrepend(sc.SONY_PCM, ai.recorderFiles, "", "rf"); alignPrepend(sc.DECODES, ai.noiseClips, "", "nc");

    if (sc.st && typeof sc.st === "object") {
      if (Array.isArray(sc.st.posts) && Array.isArray(ai.cecePosts) && ai.cecePosts.length) sc.st.posts.unshift(...ai.cecePosts);
      if (ai.charReply19 && sc.st.charReply) sc.st.charReply = ai.charReply19.startsWith("“") ? ai.charReply19 : `“${ai.charReply19}”`;
      if (sc.st.soloId && Array.isArray(sc.TRACKS) && sc.TRACKS.length && ai.studioTracks && ai.studioTracks.length) sc.st.soloId = sc.TRACKS.at(0).id;
      if (sc.st.ansId && Array.isArray(sc.DILEMMAS) && sc.DILEMMAS.length && ai.dilemmas && ai.dilemmas.length) sc.st.ansId = sc.DILEMMAS.at(0).id;
    }
  };

  const SCOPE_VARS = "AUDIO_CLIPS,FRIDGE,SWEETS,DRINKS,ASSETS,FLEET,ESTATES,SECRETS,CHAR_DIARIES,DIARIES,BASE_DIARIES,SPIKES,SLEEP_CLIPS,USER_ITEMS,CHAR_ITEMS,SHOP_ITEMS,POLAROIDS,DARKROOM,VAULT_VIDS,TRASH_PICS,ITEMS,HIS_CLOSET,HER_CLOSET,TRACKS,DRAFTS,PC_FILES,CAR_ITEMS,GPS_LOGS,WHISKIES,WINES,CIGARS,CAMS,STUBS,VOUCHERS,DILEMMAS,CARDS,CAPSULES,FOOTPRINTS,GIFT_BOXES,RELICS,DRAFTS_10,SONY_PCM,DECODES,st".split(",").map(v => `${v}:typeof ${v}!=="undefined"?${v}:null`).join(",");

  function instrumentPod(code) {
    const raw = String(code || "");
    const hasSpread = /\.\.\.\s*\(\s*D\.charDiaries/.test(raw);
    return raw
      .replace(/(function\s*\(\s*P\s*,\s*D\s*\)\s*\{|\(\s*P\s*,\s*D\s*\)\s*=>\s*\{)/g, `$1 D.__nativeSpreadDiaries=${hasSpread};window.__prismPrePod(D);`)
      .replace(/(\bBASE_DIARIES\s*=\s*\[)/, `$1...((!D.__diariesInjected&&D.__ai&&D.__ai.charDiaries&&(D.__diariesInjected=true,D.__ai.charDiaries))||[]),`)
      .replace(/(function\s+draw\s*\(\s*\)\s*\{)/g, `$1 window.__prismHydrateOnce(D,{${SCOPE_VARS}});`);
  }

  /* ==================== 前置无损暂存与全舱深度校准 ==================== */
  function stashAndPrepareV31(D) {
    if (!D || typeof D !== "object" || D.__v31PreDone) return;
    D.__v31PreDone = true;
    const id = toBigNum(D.appId, 1); D.appId = id;
    const cName = String(D.charName || "他"), uName = String(D.userName || "我");
    const uLoc = stripClk(D.userCity) || "我的住处", cLoc = stripClk(D.charCity) || "他的所在地";
    const ai = {}; D.__ai = ai;

    if (isUltraRich(D) && !D.priceTier) D.priceTier = "high";

    if (id === 12) {
      if (D.cash !== undefined) {
        const cs = String(D.cash).trim(), cn = parseFloat(cs.replace(/[^\d.-]/g, ""));
        if (!isNaN(cn)) D.cash = /[亿]/.test(cs) ? Math.round(cn * 10000) : (cn >= 100000 && !/[万wW]/.test(cs) ? Math.round(cn / 10000) : Math.round(cn));
      }
      if (Array.isArray(D.markets)) D.markets.forEach((mk, mi) => { if (mk && typeof mk === "object") { mk.name = S(mk, "name", "title", "code") || `核心指数0${mi + 1}`; mk.code = S(mk, "code", "name", "title"); } });
    }

    Array.of("customFoods", "foods", "menu", "customSecrets", "secrets", "customGoods", "goods", "products", "items", "orders", "packages", "bills").forEach(k => {
      const list = get(D, k);
      if (Array.isArray(list)) list.forEach(x => {
        if (Array.isArray(x) && x.length >= 5) put(x, 4, toBigNum(x.at(4), 58));
        else if (x && typeof x === "object") {
          if (x.price !== undefined) x.price = toBigNum(x.price, 58);
          if (x.amt !== undefined) x.amt = toBigNum(x.amt, 58);
          if (x.total !== undefined) x.total = toBigNum(x.total, 58);
        }
      });
    });

    if (id === 1) D.posts = padUnique(D.posts || D.moments || D.feeds, Array.of(
      { who: "char", name: cName, time: "6分钟前", loc: cLoc, text: "推了应酬提前回来。某人嘴上说不困，钻进怀里三分钟呼吸就绵长了。", scratch: "替她拨碎发时在额角偷亲了一下。", cmts: Array.of({ u: "共同死党", t: "怪不得聊一半急着走人，原来赶回去哄人了！" }, { u: cName, t: "少废话，家里有人等。" }) },
      { who: "user", name: uName, time: "28分钟前", loc: uLoc, text: "晚风微凉，有人提前备好了外套和挑净忌口的热甜点~ ✨🍵", scratch: `${cName}揣怀里带回来的。`, cmts: Array.of({ u: cName, t: "趁热吃，锅里还温着。" }, { u: "头号闺蜜", t: "特别关心24小时在线！" }) },
      { who: "char", name: cName, time: "1小时前", loc: cLoc, text: "今日份陪班小监工已上线，下午事务从简。", scratch: "隔五分钟就想抱她一下。", cmts: Array.of({ u: "首席特助", t: "今天汇报一路绿灯秒过！" }, { u: uName, t: "明明是你拉着我陪班~" }) },
      { who: "npc", name: "共同死党", time: "2小时前", loc: cLoc, text: "约大忙人聚聚，打听完哪家热甜汤最正宗扭头就走了！", cmts: Array.of({ u: cName, t: "地址发来，废话少说。" }, { u: "头号闺蜜", t: "男德满分毕业代表！" }) },
      { who: "npc", name: "头号闺蜜", time: "4小时前", loc: uLoc, text: "陪宝贝逛街！家属未到，热饮已先送到手边🛍️", cmts: Array.of({ u: cName, t: "多挑两件厚衣服记我账上。" }, { u: "头号闺蜜", t: "模范伴侣天花板！" }) },
      { who: "char", name: cName, time: "昨天", loc: cLoc, text: "给家里小朋友备的惊喜刚收妥，明早见。", scratch: "核对三次尺寸分毫不差。", cmts: Array.of({ u: uName, t: "早点休息别熬夜~" }, { u: "家中长辈", t: "周末带丫头回家吃饭！" }) }
    ), 6);

    if (id === 2) {
      const mNm = String(D.momoName || "momo (他的潜水小号)");
      D.notes = padUnique(D.notes || D.posts || D.feeds, Array.of(
        { cat: "偶遇爱情", emoji: "📸✨", title: "街头偶遇气场绝配的一对，护人细节拉满！", author: "街拍客", likes: "18.6w", desc: "全程替女生挡车流超温柔！", cmts: Array.of({ u: mNm, isMomo: true, lk: 8900, t: "麻烦把拍到侧脸那张打个码，谢谢。" }, { u: "吃瓜薯", lk: 4200, t: "正主momo空降护妻了！！" }) },
        { cat: "穿搭OOTD", emoji: "🧶🪞", title: "今日份温柔居家 OOTD · 等投喂 ✦", author: uName, likes: "6.4w", desc: "换上软乎乎针织衫拍一张~", cmts: Array.of({ u: mNm, isMomo: true, lk: 6300, t: "好看，领口微歪，等我上楼帮你理好。" }, { u: "穿搭控", lk: 2100, t: "配色巨显白！" }) },
        { cat: "日常碎片", emoji: "🕯️🌙", title: "随手涂鸦居然被他压进办公桌相框了", author: uName, likes: "9.5w", desc: "画的小猫摆在正中央。", cmts: Array.of({ u: mNm, isMomo: true, lk: 7400, t: "画得比名画顺眼，归我珍藏了。" }, { u: "细节控", lk: 3800, t: "把小事当珍宝太戳了！" }) },
        { cat: "深夜探店", emoji: "🍓🍵", title: "冬夜热甜点｜揣大衣里带回来还是烫的~", author: uName, likes: "5.2w", desc: "一口暖到胃里！", cmts: Array.of({ u: mNm, isMomo: true, lk: 5900, t: "跑腿费记得结——过来让我抱五分钟。" }, { u: "甜品迷", lk: 2900, t: "人形恒温箱实锤！" }) },
        { cat: "好物分享", emoji: "🧣🖤", title: "偷拿某人宽大围巾当披肩｜满满安心香", author: uName, likes: "8.8w", desc: "半张脸埋进去超暖~", cmts: Array.of({ u: mNm, isMomo: true, lk: 6800, t: "喜欢就归你，衣帽间那排全留给你。" }, { u: "路人薯", lk: 3100, t: "安全感溢出屏幕！" }) },
        { cat: "树洞日常", emoji: "💎👑", title: "怕金属扣冰脖子，他先用掌心捂热再戴！", author: uName, likes: "11.2w", desc: "捂暖了才替我扣上。", cmts: Array.of({ u: mNm, isMomo: true, lk: 9100, t: "你怕凉，分内之事。" }, { u: "磕学家", lk: 4600, t: "掌心捂热项链扣绝杀！" }) }
      ), 6);
    }

    if (id === 3) {
      const gen28 = createUnified28WeiboGen(cName, uName); D.__gen28 = gen28;
      const defTps = Array.of(`#${cName} 提前离席接人#`, "#偶遇大衣裹人护短现场#", `#${uName} 夜色逆光生图封神#`, `#${cName} 亲自买热甜品#`, "#正主亲自下场宣示主权#", "#情侣同色系穿搭细节扒皮#", "#双人超话自然热度破亿#", "#因老板心情好全员准点下班#");
      D.trends = padUnique(D.trends || D.hotList, defTps, 8).map((t, i) => typeof t === "string" ? { rank: i + 1, topic: normTp(t), heat: `${965 - i * 88}.4万`, tag: i < 2 ? "爆" : (i < 4 ? "沸" : "热"), tc: i < 2 ? "#FF2D55" : "#FF8200" } : Object.assign({ rank: i + 1, heat: `${890 - i * 75}.2万`, tag: i < 2 ? "爆" : "热", tc: "#FF2D55" }, t, { rank: i + 1, topic: normTp(S(t, "topic", "title") || defTps.at(i % defTps.length)) }));
      const rawF = (Array.isArray(D.feeds || D.posts || D.weibos) ? (D.feeds || D.posts || D.weibos) : Array.of()).map(f => {
        let tp = normTp(f && f.topic);
        if (tp && !D.trends.some(tr => tr.topic === tp)) { const cf = tp.replace(/#/g, ""), fz = D.trends.find(tr => { const ct = tr.topic.replace(/#/g, ""); return ct.includes(cf) || cf.includes(ct); }); if (fz) tp = fz.topic; }
        return Object.assign({}, f, { topic: tp });
      });
      const supp = Array.of();
      D.trends.forEach(tr => { let cnt = rawF.filter(f => f.topic === tr.topic).length; while (cnt < 3) { supp.push(gen28(tr.topic)); cnt += 1; } });
      D.feeds = rawF.concat(supp);
    }

    if (id === 4) {
      const cH = D.charHandle || "@official_him", uH = D.userHandle || "@my_daily";
      D.tweets = padUnique(D.tweets || D.posts || D.feeds, Array.of(
        { isChar: true, tab: "for", name: cName, handle: cH, time: "8m", raw: "Left early tonight. Every spotlight fades beside the warm lamp waiting at home. 🖤", trans: "今晚提前离场。所有聚光灯都不及家里那盏暖灯。", cmts: Array.of({ n: "Pop Base", h: "@popbase", t: "Rushed straight home to her!! 😭", tr: "一结束就直奔回家陪她了！！😭" }) },
        { isChar: false, tab: "for", name: "World Trends", handle: "@trends", time: "14m", raw: "TRENDING: Fans melt over how protective he is whenever she's beside him!", trans: "全球趋势：全网都在为他的护短温柔融化！", cmts: Array.of({ n: "Muse Clip", h: "@muse", t: "His eyes soften instantly! 🔥", tr: "看向她瞬间眼神软化！🔥" }) },
        { isChar: false, tab: "follow", name: uName, handle: uH, time: "19m", raw: "Cozy night indoors with warm sweet soup 🍵✨", trans: "窝屋里喝热甜汤的温暖夜晚 🍵✨", cmts: Array.of({ n: cName, h: cH, t: "Save half a cup for me. Keep your socks on.", tr: "留半杯给我，穿好袜子别受凉。", isCatch: true }) },
        { isChar: true, tab: "follow", name: cName, handle: cH, time: "25m", raw: "Keep cameras away from my car. My patience ends where her comfort begins.", trans: "请把镜头离远一点，别惊扰到她。", cmts: Array.of({ n: "ET Global", h: "@et_news", t: "Protective king!! 👑", tr: "护短天花板！！👑" }) },
        { isChar: false, tab: "for", name: "Space Clips", handle: "@clips", time: "32m", raw: "40K listeners heard him forget to mute his mic while softly coaxing her!! 🫠", trans: "四万听众听见他忘关麦低声哄她的名场面！！", cmts: Array.of({ n: cName, h: cH, t: "……Space closed.", tr: "……语音房已关。", isCatch: true }) }
      ), 5);
    }

    if (id === 5) {
      if (!D.posts && (D.igPosts || D.feeds || D.items)) D.posts = D.igPosts || D.feeds || D.items;
      if (Array.isArray(D.posts) && D.posts.length > 0) {
        D.posts = D.posts.map(p => Object.assign({}, p, {
          cap: S(p, "cap", "caption", "text", "body", "desc") || "Eyes on my only muse. ✦",
          slides: Array.isArray(p.slides || p.imgs || p.images) ? (p.slides || p.imgs || p.images) : Array.of(S(p, "img", "snap", "photo") || "📸 定格心动光影瞬间")
        }));
        if (D.posts.length < 4) D.posts = padUnique(D.posts, Array.of(
          { isChar: true, user: D.charHandle || "priv.him", name: cName, loc: cLoc, time: "稍早前", likes: 68400, slides: Array.of("📸 昏暗暖光下调试袖扣的侧影"), cap: "Heading back to where my heart stays. ✦" },
          { isChar: false, user: D.userHandle || "daily.me", name: uName, loc: uLoc, time: "今日", likes: 41200, slides: Array.of("📸 捧在掌心的温热甜汤与毛毯 ✨"), cap: "Warm winter nights." },
          { isChar: true, user: D.charHandle || "priv.him", name: cName, loc: cLoc, time: "昨日", likes: 75900, slides: Array.of("📸 副驾妥帖放好的鲜花与围巾"), cap: "Reserved seat. Always." }
        ), 4);
      }
      if (Array.isArray(D.grid9) && D.grid9.length > 0 && D.grid9.length !== 9) {
        const gPool = Array.of({ em: "🥂", desc: "微醺纪念夜" }, { em: "🌹", desc: "副驾专属花束" }, { em: "🕯️", desc: "卧室香薰暖光" }, { em: "🧣", desc: "同款羊绒围巾" }, { em: "✈️", desc: "双人登机牌" }, { em: "🐾", desc: "雪夜并肩脚印" }, { em: "🍰", desc: "手作减糖甜点" }, { em: "🎧", desc: "深夜同频歌单" }, { em: "💍", desc: "内侧刻字指环" });
        D.grid9 = padUnique(D.grid9.map(g => typeof g === "string" ? { em: "📸", desc: g } : g), gPool, 9).slice(0, 9);
      }
    }

    if (id === 6) {
      D.deepThreads = padUnique(D.deepThreads || D.threads || D.posts, Array.of(
        { tag: "🔥 前排追更", heat: "16.8w热度", author: "知情人", title: "补充现场细节，张力拉满", body: `[[${cName}]] 的目光全程没离开过 [[${uName}]] 半寸。`, floors: Array.of({ no: "1L", author: "吃瓜党", likes: 820, txt: "蹲后续！！" }) },
        { tag: "💎 圈层密闻", heat: "19.2w热度", author: "显微镜", title: "从未见他对别人破过例", body: `唯独面对 [[${uName}]] 时所有原则都可重写。`, floors: Array.of({ no: "1L", author: "层主", likes: 940, txt: "早就看出来了！" }) },
        { tag: "🤫 业内匿名", heat: "21.4w热度", author: "幕后兔", title: "说个保真小细节", body: `休息室甜点全是按 [[${uName}]] 口味备好的。`, floors: Array.of({ no: "1L", author: "磕到了", likes: 1150, txt: "细节骗不了人！" }) },
        { tag: "⚡ 匿名空降", heat: "28.5w热度", author: D.charAnon || "#X01 (神秘空降号)", title: "少在背后议论。", body: `别去惊扰 [[${uName}]]。`, floors: Array.of({ no: "1L", author: "前排", likes: 2100, txt: "正主空降警告了！！" }) }
      ), 4);
      D.wallPosts = padUnique(D.wallPosts, Array.of(
        { tag: "💌 匿名树洞", heat: "12.4w热度", author: "失眠小鹿", title: "被偏爱的人自带发光气场", body: `看 [[${cName}]] 望向 [[${uName}]] 的眼神彻底信真爱了。`, floors: Array.of({ no: "1L", author: "树洞君", likes: 620, txt: "接同款好运！" }) },
        { tag: "🍬 磕糖打卡", heat: "15.1w热度", author: "列文虎克", title: "整理了十个双标细节", body: `别人靠近三尺生寒，[[${uName}]] 靠近主动张开大衣。`, floors: Array.of({ no: "1L", author: "细节控", likes: 880, txt: "条条铁证！" }) },
        { tag: "🌙 深夜感慨", heat: "9.8w热度", author: "路人乙", title: "原来强者低头哄人是这种感觉", body: `平时果断的 [[${cName}]] 连尾音都变软了。`, floors: Array.of({ no: "1L", author: "夜猫子", likes: 540, txt: "反差感致命！" }) },
        { tag: "✨ 神仙眷侣", heat: "18.3w热度", author: "磕代表", title: "今日份高甜同框存档楼", body: `祝 [[${cName}]] 与 [[${uName}]] 岁岁锁死！`, floors: Array.of({ no: "1L", author: "团建队", likes: 1320, txt: "钥匙我吞了！" }) }
      ), 4);
    }

    if (id === 7) {
      const idolNm = String(D.idolName || cName);
      D.wvPosts = padUnique(D.wvPosts || D.artistPosts || D.posts || D.feeds, Array.of(
        { isArtist: true, author: idolNm, badge: "👑 官方认证", time: "5分钟前", likes: 228000, text: "刚回待机室，安可曲只唱给第一排那只小猫听。", cmts: Array.of({ u: idolNm, isRep: true, t: "秘密通道等我，马上出来接你。" }, { u: "站姐", isRep: false, t: "三秒翻牌甜晕！" }) },
        { isArtist: false, author: uName, badge: "💎 满级铁粉", time: "14分钟前", likes: 165000, text: "前排打卡！！舞台眼神太犯规啦~ 📸🔥", cmts: Array.of({ u: idolNm, isRep: true, t: "待机室温着柚子茶，快进来喝。" }, { u: "吃瓜粉", isRep: false, t: "家属视察哈哈哈！" }) },
        { isArtist: true, author: idolNm, badge: "👑 官方认证", time: "26分钟前", likes: 194000, text: "把某人编的小挂件系麦架上了，状态满分。", cmts: Array.of({ u: idolNm, isRep: true, t: "走哪儿带哪儿。" }, { u: "前排粉", isRep: false, t: "亲手系了三道结！" }) },
        { isArtist: false, author: "造型师", badge: "💄 幕后爆料", time: "38分钟前", likes: 142000, text: "某人硬让领口多缝暗扣，说『家里管得严』哈哈哈！", cmts: Array.of({ u: idolNm, isRep: true, t: "扣紧点守男德。" }, { u: "团粉", isRep: false, t: "自觉满分！" }) },
        { isArtist: true, author: idolNm, badge: "👑 官方认证", time: "1小时前", likes: 210000, text: "起风降温了，等我的小朋友先把围巾裹严实。", cmts: Array.of({ u: uName, isRep: false, t: "已乖乖裹成球啦~" }, { u: idolNm, isRep: true, t: "五分钟后见。" }) },
        { isArtist: false, author: "导播台", badge: "🎥 彩排花絮", time: "2小时前", likes: 136000, text: "彩排结束立刻握手机往VIP席跑，嘴角压不住！", cmts: Array.of({ u: "显微镜粉", isRep: false, t: "满眼偏爱！" }) }
      ), 6);
      D.bubbles = padUnique(D.bubbles || D.dms || D.messages, Array.of(
        { type: "txt", time: "22:10", raw: "刚下台就找你，冷不冷？" },
        { type: "voice", time: "22:12", dur: "0:09", trans: "（低哑笑音）刚才眨眼收到了吗？只给你的暗号。" },
        { type: "img", time: "22:15", snap: "📸 [私密照] 领口微松对镜自拍，锁骨贴着你送的小贴纸", raw: "只发给你看，不准外传。" },
        { type: "txt", time: "22:18", raw: "热奶茶揣怀里捂着呢，B2等你。" },
        { type: "txt", time: "22:20", raw: "今晚整个人都归你管。" },
        { type: "voice", time: "22:22", dur: "0:06", trans: "（贴耳低语）快过来，想抱你很久了。" }
      ), 6);
      D.myCards = padUnique(D.myCards, Array.of({ lv: "UR · 孤品卡", em: "🎤🖤", tit: "《聚光灯下十秒对视》", back: "✒️ 亲签：万人欢呼不及你眼底星光。" }, { lv: "SSR · 私密卡", em: "🔥👔", tit: "《更衣镜前微敞领口》", back: `✒️ 亲签：扣子只准 ${uName} 解。` }, { lv: "SSR · 日常卡", em: "🎧🎼", tit: "《单边耳机浅笑》", back: "✒️ 亲签：情歌与人都归你。" }, { lv: "SR · 冬夜卡", em: "❄️🧥", tit: "《张开大衣拥你入怀》", back: "✒️ 亲签：专属暖炉。" }), 4);
    }

    if (id === 8) {
      if (!D.playlists && (D.charPlaylists || D.songLists || D.lists)) D.playlists = D.charPlaylists || D.songLists || D.lists;
      D.comments = padUnique(D.comments || D.hotComments, Array.of({ u: "黑胶藏家", song: "《夜曲》", lk: 1680, t: "黑胶质感绝了！" }, { u: "失眠电台", song: "《晚风》", lk: 1320, t: "编曲细节戳心 ✨" }, { u: "声学控", song: "《月光》", lk: 980, t: "唱针底噪很有故事感。" }, { u: "深夜听友", song: "《私藏》", lk: 860, t: "满溢的温柔与偏爱。" }, { u: "乐评人", song: "《同频》", lk: 740, t: "循环整晚不腻。" }), 5);
    }

    if (id === 9) {
      if (D.bpm !== undefined) D.bpm = toBigNum(D.bpm, 96);
      if (D.listenMins !== undefined || D.mins !== undefined) D.listenMins = toBigNum(D.listenMins ?? D.mins, 520);
      D.tracks = padUnique(D.tracks || D.songs || D.playlist || D.items, Array.of(
        { title: "Clair de Lune", artist: "Debussy", dur: "05:03", whisper: `🎧 ${cName}低语：“闭眼乖乖听。”`, lyrics: Array.of("温柔月光洒满床头", "呼吸在夜色同频") },
        { title: "Midnight Vinyl", artist: cName, dur: "02:45", whisper: "🎧 “留给我们的同频时刻。”", lyrics: Array.of("红白耳机牵起温度", "心跳慢慢靠拢") },
        { title: "Warm Embrace", artist: "Acoustic", dur: "03:18", whisper: "🎧 “手伸过来我捂着。”", lyrics: Array.of("晚风吹不进屋檐", "好梦落在枕边") }
      ), 3);
      D.chatLogs = padUnique(D.chatLogs || D.syncChats || D.msgs || D.chats, Array.of({ who: "char", t: "左耳分你，前奏一响就想起你。" }, { who: "user", t: "耳机线牵在一起心跳都同步啦~" }, { who: "char", t: "手伸进我口袋里暖着。" }, { who: "char", t: "困了靠我肩上睡，歌单够播整晚。" }), 4);
    }

    if (id === 10) {
      if (!D.broGroup && (D.friendGroup || D.friendsGroup)) D.broGroup = D.friendGroup || D.friendsGroup;
      if (!D.famGroup && D.familyGroup) D.famGroup = D.familyGroup;
      if (!D.searchDB && (D.searchHistory || D.keywords)) D.searchDB = D.searchHistory || D.keywords;
    }

    if (id === 11) {
      const rawDist = D.distKm ?? D.dist ?? D.distance;
      if (rawDist !== undefined) { const pf = parseFloat(String(rawDist).replace(/[^\d.]/g, "")); if (!isNaN(pf)) D.distKm = pf; }
      if (!D.msgs && (D.messages || D.chats || D.chatLogs)) D.msgs = D.messages || D.chats || D.chatLogs;
      if (typeof D.callScene === "string") D.callScene = { desc: D.callScene, line: S(D, "callLine", "line") || "“怎么突然查岗？马上到你身边了。”" };
    }

    if (id === 12) {
      const isAnc = D.era === "ancient";
      D.articles = padUnique(Array.isArray(D.articles) ? D.articles : (D.headline ? Array.of(D.headline) : Array.of()), Array.of(
        { tag: isAnc ? "🔥 头等密奏" : "🔥 头版内参", time: isAnc ? "戌时" : "8分钟前", title: `${cName} 提前结束核心议程赶回陪 ${uName}！`, body: "核心资源优先倾斜，护短偏爱人尽皆知。", cmts: Array.of({ u: isAnc ? "重臣" : "董事", t: "一提家里那位眼神瞬间柔和！" }) },
        { tag: isAnc ? "🍵 庄园红契" : "💎 资产确权", time: isAnc ? "酉时" : "25分钟前", title: `核心庄园完成交割，受益权独归 ${uName}！`, body: "无条件划入名下全权养护。", cmts: Array.of({ u: isAnc ? "掌柜" : "行长", t: "账册已全改妥当！" }) },
        { tag: isAnc ? "⚡ 雷霆清场" : "⚡ 法务清场", time: isAnc ? "申时" : "45分钟前", title: "妄议杂音不到一刻钟即被雷霆清算！", body: "绝不容半句闲话惊扰到她。", cmts: Array.of({ u: isAnc ? "统领" : "主编", t: "护短速度创纪录！" }) },
        { tag: isAnc ? "🏮 专驾待命" : "✈️ 专机待命", time: isAnc ? "未时" : "2小时前", title: "专属车驾与鲜花甜点已备妥待命！", body: "恒温与茶点均按喜好布置完毕。", cmts: Array.of({ u: isAnc ? "管事" : "机长", t: "24小时随时出发！" }) }
      ), 4);
      D.timeline = padUnique(D.timeline, Array.of(
        { time: isAnc ? "戌时初" : "21:00", pub: "公开：因急务提前离席", sec: `真相：惦记 ${uName} 怕冷绕路买热甜羹赶回` },
        { time: isAnc ? "酉时末" : "19:30", pub: "公开：重金拍下压轴藏品", sec: `真相：看 ${uName} 多瞧了一眼秘密买断送入卧房` },
        { time: isAnc ? "申时半" : "16:20", pub: "公开：收紧核心通行权限", sec: `真相：将 ${uName} 设为唯一免检最高特权人` },
        { time: isAnc ? "未时初" : "14:00", pub: "公开：婉拒名流晚宴邀约", sec: `真相：在家陪 ${uName} 午睡追剧寸步不离` },
        { time: isAnc ? "午时正" : "12:15", pub: "公开：传召名厨闭门定制", sec: `真相：逐条核对 ${uName} 忌口单亲手试菜` }
      ), 5);
      D.tips = padUnique(D.tips, Array.of({ from: isAnc ? "暗卫统领" : "首席特助", t: `密报：${cName} 全程戴着您送的物件心情极佳！` }, { from: isAnc ? "小厨房" : "私厨", t: "密报：热甜羹是他亲自盯着火候温好的。" }, { from: isAnc ? "大掌柜" : "私行行长", t: "密报：最高私库已备案随时支取。" }), 3);
    }

    if ((id === 13 || id === 14) && isUltraRich(D)) {
      if (id === 13) {
        if (!Array.isArray(D.locations) || !D.locations.length) D.locations = Array.of({ id: "loc1", tag: "庄园停机坪", title: `${uLoc} · 私人停机坪/管家台`, dist: "专机 8分钟", receiver: `${uName} 殿下 (管家亲呈)` }, { id: "loc2", tag: "投喂给他", title: `${cLoc} · 专属VIP梯厅`, dist: "专车 15分钟", receiver: `${cName} (侍餐官交接)` }, { id: "loc3", tag: "私人游艇", title: "深水湾 · 01号超级游艇甲板", dist: "快艇 12分钟", receiver: "船长室签收" }, { id: "loc4", tag: "总统套房", title: "半岛顶层 · 皇家套房通道", dist: "专车 10分钟", receiver: "VIP贵宾" });
        if (!Array.isArray(D.coupons) || !D.coupons.length) D.coupons = Array.of({ id: "cp1", name: "瑞士私行百夫长·无门槛礼金", cut: 8888, min: 0, claimed: true }, { id: "cp2", name: "皇室专机空运·满10万减28888", cut: 28888, min: 100000, claimed: true }, { id: "cp3", name: "大小姐接地气·满6减5柠檬水券", cut: 5, min: 6, claimed: true });
        if (!D.initCart) { const hasCF = Array.isArray(D.customFoods || D.foods || D.menu || D.items) && (D.customFoods || D.foods || D.menu || D.items).length > 0; D.initCart = {}; if (hasCF) put(D.initCart, "fc1", 1); put(D.initCart, sampleN(Array.of("uf6", "uf8", "uf13"), 1).at(0), 1); put(D.initCart, "bf16", 1); }
        if (!Array.isArray(D.orders) || !D.orders.length) D.orders = Array.of({ id: "ROYAL-" + Math.floor(100000 + Math.random() * 899999), loc: D.locations.at(0).title, pay: `${uName} · 瑞士私行无限黑卡自付`, byChar: false, secret: false, hide: false, boxCode: "VIP01", total: 279118, items: "1945罗曼尼康帝+侍酒师专送×1、鲜榨冰柠檬水×1", step: 2, rider: "劳斯莱斯恒温礼宾车 · 侍酒官", distKm: 0.5, etaMin: 4, rx: 62, ry: 42, reimbursed: false, riderLogs: Array.of("🥂 侍酒官：28.8万的1945罗曼尼康帝已醒至巅峰，顺路买的6元冰柠檬水也用纯银冰桶镇好啦！"), feedback: "皇家礼宾护送免码直通。" });
      } else {
        const ru = sampleN(Array.of("um6", "um15", "um17", "um18", "um19"), 3);
        if (!Array.isArray(D.wish) || !D.wish.length) D.wish = Array.of(ru.at(0), ru.at(1), "um1", "bm11");
        if (!Array.isArray(D.tryOn) || !D.tryOn.length) D.tryOn = Array.of("um2", "um6", "bm11");
        if (!Array.isArray(D.cart) || !D.cart.length) {
          const rawCG = D.customGoods || D.goods || D.products || D.items;
          const bc = Array.of({ key: `um19|限量现车直提|${uName}`, id: "um19", spec: "限量现车直提", engrave: uName, qty: 1, checked: true }, { key: "bm11|奶油咖系6件套|", id: "bm11", spec: "奶油咖系6件套", engrave: "", qty: 1, checked: true });
          if (Array.isArray(rawCG) && rawCG.length > 0) { const fg = rawCG.at(0), sp0 = (fg && Array.isArray(fg.specs) && fg.specs.length) ? String(fg.specs.at(0)) : "默认标准款"; bc.unshift({ key: `cg1|${sp0}|`, id: "cg1", spec: sp0, engrave: "", qty: 1, checked: true }); }
          else bc.splice(1, 0, { key: "um1|25cm满钻孤品|", id: "um1", spec: "25cm满钻孤品", engrave: "", qty: 1, checked: true });
          D.cart = bc;
        }
        if (!Array.isArray(D.packages) || !D.packages.length) D.packages = Array.of({ id: "ROYAL-0001", from: `苏富比日内瓦专机 ➔ ${uLoc}`, title: "32.8克拉粉钻皇室冠冕 + 奶油毛绒抓夹(6件)", price: 138000012, payer: `${uName} · 家族信托黑卡秒付`, byChar: false, certNo: "SOTH-0001", step: 0, shared: false, cardMsg: `尊贵的 ${uName} 大小姐：1.38亿皇室粉钻冠冕与顺手凑单的12元抓夹已专机抵宅 ✨` });
        if (!Array.isArray(D.bills) || !D.bills.length) D.bills = Array.of({ id: "b1", time: "昨日 21:30", title: "南太平洋斐济整座私人心形群岛主权契", amt: 298000000, byChar: false, reimb: false, payer: "我刷家族黑卡全款买岛 💳", reply: "花近3个亿买下一整座群岛？岛主大人记得给我留张登岛证。" }, { id: "b2", time: "前日 15:20", title: "空客ACJ350双层私人宽体专机交割", amt: 880000000, byChar: false, reimb: false, payer: "我自己瑞士私行直付 ✈️", reply: "新专机主卧大床记得按我们俩尺寸留宽一点。" }, { id: "b3", time: "3天前 16:40", title: "奶油色毛绒抓夹大肠发圈(6件)", amt: 12, byChar: false, reimb: false, payer: "随手零钱买单 🪙", reply: "刚刷完十几个亿转头开心拆12块钱小抓夹，太可爱了。" });
      }
    }

    if (id === 15) {
      const rawL = D.lots || D.customLots || D.items;
      if (Array.isArray(rawL) && rawL.length) {
        const vh = "h1,jewel,watch,inst,estate,ancient".split(",");
        ai.directLots = rawL.map((it, i) => {
          if (Array.isArray(it) && it.length >= 9) { const cp = it.slice(); put(cp, 4, toBigNum(cp.at(4), 1800000)); put(cp, 5, toBigNum(cp.at(5), 100000)); return cp; }
          if (!it || typeof it !== "object") return null;
          const rc = String(it.hall || it.cat || "h1").toLowerCase(); let b = toBigNum(it.base ?? it.price ?? it.cur ?? it.est, 1800000); if (b > 0 && b < 50000) b *= 10000;
          return Array.of("CL" + (i + 1), vh.includes(rc) ? rc : "h1", S(it, "name", "title", "tit") || "夜场压轴孤品", S(it, "desc", "body", "text") || "01号包厢已下达保底指令", b, toBigNum(it.step, Math.max(50000, Math.round(b * 0.08))), S(it, "icon", "emoji") || "💎", S(it, "holder", "buyer") || "VIP 01号包厢", S(it, "tag", "code") || ("LOT 0" + (i + 1)));
        }).filter(Boolean);
        Reflect.deleteProperty(D, "lots"); Reflect.deleteProperty(D, "customLots");
      }
      if (Array.isArray(D.audioClips) && D.audioClips.length) { ai.audioClips = D.audioClips.map((ac, idx) => ({ title: S(ac, "title", "name") || `📞 0${idx + 1} · 包厢专线`, dur: String(ac.dur || "00:18"), text: S(ac, "text", "txt", "t", "body", "desc"), txt: S(ac, "text", "txt", "t", "body", "desc") })); Reflect.deleteProperty(D, "audioClips"); }
    }

    if (id === 16) {
      D.charTaboo = toList(D.charTaboo || D.hisTaboo, Array.of("不吃香菜与重甜腻奶油", "偏爱家乡私房菜与威士忌", "熬夜冰美式会被你没收换温茶"));
      D.userTaboo = toList(D.userTaboo || D.herTaboo || D.myTaboo, Array.of("生理期严禁碰冰水与生冷", "吃虾蟹懒得剥壳（主厨剥好喂）", "最爱甜品、剥壳甜虾与热汤锅"));
      const rawD = D.dishes || D.customDishes || D.recipes || D.menu || D.items;
      if (Array.isArray(rawD) && rawD.length) {
        const vc = "sig,cn,spicy,kr,west,jp,thai,bbq".split(",");
        D.dishes = rawD.map((d, i) => {
          if (Array.isArray(d) && d.length >= 8) { const cp = d.slice(); put(cp, 0, "cd" + (i + 1)); if (!vc.includes(cp.at(1))) put(cp, 1, "sig"); while (cp.length < 10) cp.push("第一口先喂给你尝。"); return cp; }
          if (typeof d === "string") return Array.of("cd" + (i + 1), "sig", d, `${cName} 亲手烹制`, "🍲", "剧情定制", "20分钟", "严选当日鲜材", "慢火细煨锁住原汁鲜香。", "吹凉了再吃。");
          const rc = String(d.cat || d.cuisine || "sig").toLowerCase();
          const ings = Array.isArray(d.ingredients || d.ings) ? (d.ingredients || d.ings).join("、") : (S(d, "ingredients", "ings", "material", "prep") || "主厨严选鲜材");
          const steps = Array.isArray(d.steps) ? d.steps.join("；") : (S(d, "steps", "recipe", "method", "cook", "body") || `${cName} 亲自掌控火候慢炖收汁。`);
          return Array.of("cd" + (i + 1), vc.includes(rc) ? rc : "sig", S(d, "name", "title", "dish") || "私房定制料理", S(d, "desc", "sub", "text") || "专属定制口味", S(d, "icon", "emoji") || "🍲", S(d, "tag", "badge") || "偏爱定制", S(d, "time", "dur") || "18分钟", ings, steps, S(d, "note", "loveNote", "whisper", "tip", "secret") || `第一碗先盛给 ${uName}。`);
        });
      }
      Array.of("fridge", "sweets", "drinks").forEach(k => { const v = get(D, k); if (Array.isArray(v) && v.length) { put(ai, k, v); Reflect.deleteProperty(D, k); } });
    }

    if (id === 17) {
      const ra = D.assets || D.customAssets || D.industries || D.companies;
      if (Array.isArray(ra) && ra.length) { ai.assets = ra.map((a, i) => Array.isArray(a) && a.length >= 6 ? a : (typeof a === "string" ? Array.of("a" + i, a, "核心绝对控股产业", "🏛️", "估值 ¥68亿", 680, `已将最高特权绑定至 ${uName}`) : Array.of("a" + i, S(a, "name", "title") || "核心控股集团", S(a, "desc", "sub", "text") || "最高收益权", S(a, "icon", "emoji") || "🏛️", (S(a, "val", "value", "worth") || "¥68亿").replace(/^(?!估值)/, "估值 "), toBigNum(a.income ?? a.rev, 680), S(a, "action", "reply", "act", "secret") || `本季收益已划入 ${uName} 账户`))); Reflect.deleteProperty(D, "assets"); }
      if (Array.isArray(D.fleet) && D.fleet.length) { ai.fleet = D.fleet.map((f, i) => Array.isArray(f) && f.length >= 5 ? f : (typeof f === "string" ? Array.of("f" + i, f, "全球24h待命", "🛩️", "热机待命") : Array.of("f" + i, S(f, "name", "title") || "湾流G700专机", S(f, "desc", "sub", "text") || "双人主卧直飞全球", S(f, "icon", "emoji") || "🛩️", S(f, "tag", "status", "loc") || "VIP机库待命"))); Reflect.deleteProperty(D, "fleet"); }
      if (Array.isArray(D.estates) && D.estates.length) { ai.estates = D.estates.map((it, i) => Array.isArray(it) && it.length >= 5 ? it : Array.of("e" + i, S(it, "name", "title") || "传世不动产", S(it, "desc", "loc") || "全款确权物业", toBigNum(it.rentNum ?? it.income ?? it.rent, 180000), S(it, "icon", "emoji") || "🏰", Boolean(it.owned))); Reflect.deleteProperty(D, "estates"); }
      if (Array.isArray(D.secrets) && D.secrets.length) { ai.secrets = D.secrets.map((it, i) => Array.isArray(it) && it.length >= 4 ? it : Array.of("s" + i, S(it, "title", "name") || `📜 绝密附卷 0${i + 1}`, S(it, "surface", "sub") || "表面：瑞士公证处加密备忘录", S(it, "body", "desc", "text", "content") || `${cName} 将全部受益权锁定为 ${uName}。`)); Reflect.deleteProperty(D, "secrets"); }
    }

    if (id === 18) {
      const expU = D.userNotes || D.userMemos || D.myNotes || D.myMemos;
      const cdAliases = Array.of("charDiaries", "diaries", "hisDiaries", "charNotes", "charMemos", "hisNotes", "hisMemos", "secretDiaries", "secretNotes");
      let rawCD = null;
      for (let i = 0; i < cdAliases.length; i++) { const v = get(D, cdAliases.at(i)); if (Array.isArray(v) && v.length) { rawCD = v; break; } }
      if (!rawCD && (D.defaultMode === "char" || D.mode === "char") && !expU) rawCD = D.memos || D.memo || D.notes || D.items || D.list;
      if (Array.isArray(rawCD) && rawCD.length > 0) {
        const vc = "c1,c2,c3,c4".split(",");
        ai.charDiaries = rawCD.map((cd, idx) => {
          if (Array.isArray(cd) && cd.length >= 5) return Array.of(`j_ai_${idx + 1}`, vc.includes(cd.at(1)) ? cd.at(1) : `c${(idx % 4) + 1}`, String(cd.at(2) || "私密手账"), String(cd.at(3) || "深夜"), String(cd.at(4) || ""), Boolean(cd.at(5)), String(cd.at(6) || ""));
          if (typeof cd === "string") return Array.of(`j_ai_${idx + 1}`, `c${(idx % 4) + 1}`, `0${idx + 1} · 深夜私密手记`, "深夜独白", cd, idx % 2 === 1, "");
          const rc = String(cd.cat || cd.folder || "").toLowerCase();
          return Array.of(`j_ai_${idx + 1}`, vc.includes(rc) ? rc : `c${(idx % 4) + 1}`, S(cd, "title", "tit", "name") || `私密备忘 #${idx + 1}`, S(cd, "time", "date") || "深夜手记", T(S(cd, "body", "content", "text", "txt", "desc", "secret"), S(cd, "tr", "trans"), "#C8963E"), cd.locked !== undefined ? Boolean(cd.locked) : Boolean(cd.lock), S(cd, "comment", "note"));
        });
        cdAliases.forEach(ak => Reflect.deleteProperty(D, ak));
        if (!expU) { Reflect.deleteProperty(D, "memos"); Reflect.deleteProperty(D, "notes"); if (!D.defaultMode) D.defaultMode = "char"; }
      }
    }

    if (id === 19) {
      const rm = D.dayMarks || D.marks || D.calendar;
      if (Array.isArray(rm)) { const dm = {}; rm.forEach(m => { if (m && m.date) put(dm, String(m.date).replace(/^20\d\d-/, ""), m.type || "period"); }); D.dayMarks = dm; } else if (rm && typeof rm === "object") D.dayMarks = rm;
      D.lastDate = S(D, "lastDate", "lastPeriod", "prevDate"); D.curStatus = S(D, "curStatus", "status", "phase", "periodStatus");
      D.cycleLen = String(S(D, "cycleLen", "cycle") || "28").replace(/天/g, "").trim();
      D.weightVal = String(S(D, "weightVal", "weight") || "").replace(/kg|公斤/gi, "").trim();
      D.tempVal = String(S(D, "tempVal", "temp", "bodyTemp") || "36.6").replace(/°C|℃/gi, "").trim();
      const rs = D.selected || D.symptoms || D.tags || D.careItems || D.items;
      if (Array.isArray(rs)) D.selected = rs.map(x => typeof x === "string" ? x : S(x, "t", "txt", "text", "name", "title")).filter(Boolean);
      ai.charReply19 = S(D, "charReply", "reply", "whisper");
    }

    const pickStash = (aliases, targetKey, mapFn) => {
      for (let i = 0; i < aliases.length; i++) {
        const k = aliases.at(i), raw = get(D, k);
        if (Array.isArray(raw) && raw.length > 0) {
          put(ai, targetKey, raw.map(mapFn).filter(Boolean));
          aliases.forEach(ak => Reflect.deleteProperty(D, ak));
          return;
        }
      }
    };

    if (id === 20) {
      if (D.charTemp !== undefined) D.charTemp = String(D.charTemp).replace(/°C|℃/gi, "").trim();
      Array.of("charBpm", "userBpm", "charJealous", "charDopa").forEach(nk => { if (get(D, nk) !== undefined) put(D, nk, toBigNum(get(D, nk), 92)); });
      pickStash(Array.of("spikes", "heartSpikes", "alerts", "logs"), "spikes", sp => Array.isArray(sp) ? { time: String(sp.at(1) || "刚刚"), bpm: String(sp.at(2) || "136 BPM"), sub: String(sp.at(3) || "心率飙升"), desc: String(sp.at(4) || "") } : { time: sp.time || "刚刚", bpm: sp.bpm || "134 BPM", sub: sp.sub || "心率飙升", desc: S(sp, "desc", "note", "txt", "text") });
      pickStash(Array.of("sleepClips", "dreams", "sleepLogs", "clips"), "sleepClips", sl => ({ time: sl.time || "凌晨 REM期", bpm: sl.bpm || "92 BPM", title: sl.title || "🎙️ 梦呓抓包", text: S(sl, "text", "txt", "t", "desc"), txt: S(sl, "text", "txt", "t", "desc") }));
    }
    if (id === 21) {
      pickStash(Array.of("charCheckup", "hisCheckup", "checkup", "items"), "charCheckup", x => Array.isArray(x) ? { dept: String(x.at(1) || "andro"), cat: String(x.at(1) || "andro"), name: String(x.at(2) || "专项指标"), val: String(x.at(3) || "极优 ↑"), ref: String(x.at(4) || "正常"), tag: String(x.at(5) || "🔥 巅峰"), doc: String(x.at(6) || ""), desc: String(x.at(6) || "") } : { dept: S(x, "dept", "cat") || "andro", cat: S(x, "cat", "dept") || "andro", name: S(x, "name", "title") || "核心体征", val: S(x, "val", "result") || "极优 ↑", ref: x.ref || "标准值", tag: x.tag || "👑 极佳", doc: S(x, "doc", "desc", "note", "text"), desc: S(x, "desc", "doc", "note", "text") });
      pickStash(Array.of("userCheckup", "myCheckup", "herCheckup"), "userCheckup", x => Array.isArray(x) ? { dept: "u_body", cat: "u_body", name: String(x.at(2) || "体质评估"), val: String(x.at(3) || "良好"), ref: String(x.at(4) || "标准"), tag: String(x.at(5) || "✨ 呵护"), doc: String(x.at(6) || ""), desc: String(x.at(6) || "") } : { dept: "u_body", cat: "u_body", name: S(x, "name", "title") || "体质评估", val: S(x, "val", "result") || "需呵护", ref: x.ref || "健康基准", tag: x.tag || "❄️ 重点保暖", doc: S(x, "doc", "desc", "note", "text"), desc: S(x, "desc", "doc", "note", "text") });
    }
    if (id === 22) {
      D.fromCity = S(D, "fromCity", "from", "origin", "dep"); D.toCity = S(D, "toCity", "to", "dest", "destination", "arr");
      D.tripCode = S(D, "tripCode", "flightNo", "trainNo", "code", "flight"); D.seatNo = S(D, "seatNo", "seat", "cabin"); D.tripTime = S(D, "tripTime", "depTime", "time", "date");
      pickStash(Array.of("shopItems", "dutyFree", "gifts"), "shopItems", it => Object.assign({ name: "免税臻品", icon: "🎁", desc: "旅途心意" }, it, { price: toBigNum(it.price, 1800) }));
    }
    if (id === 23) {
      pickStash(Array.of("polaroids", "photos", "album", "pics"), "polaroids", p => ({ cat: p.cat || "us", icon: S(p, "icon", "emoji") || "📸", title: S(p, "title", "name") || "定格合照", date: S(p, "date", "time") || "心动时刻", live: S(p, "live", "scene", "desc") || "[3秒实况原声] 他偏头看向你的温柔眼神。", back: S(p, "back", "note", "secret") || `“珍藏瞬间。 —— ${cName}”` }));
      pickStash(Array.of("darkroom", "undeveloped"), "darkroom", dk => ({ title: dk.title || "未显影相纸", progress: toBigNum(dk.progress, 0), fullDesc: S(dk, "fullDesc", "desc", "text", "txt") }));
      pickStash(Array.of("vaultVids", "videos", "secretVids"), "vaultVids", vv => ({ type: vv.type || "📹 加密视频", title: vv.title || "私密影像", desc: S(vv, "desc", "text", "txt") }));
      pickStash(Array.of("trashPics", "deletedPics", "trash"), "trashPics", tp => ({ title: tp.title || "🗑️ 秒删废片", desc: S(tp, "desc", "text", "txt"), restored: Boolean(tp.restored) }));
    }
    if (id === 24) {
      pickStash(Array.of("bagItems", "pocketItems", "items"), "bagItems", bi => {
        const nm = S(bi, "name", "title") || "贴身私密物", ds = S(bi, "brief", "desc", "text", "txt") || "被他贴身妥善收存的专属物件。";
        return { zone: S(bi, "zone", "cat") || "coat", icon: S(bi, "icon", "emoji") || "✨", name: nm, tag: S(bi, "tag", "sub", "loc") || "贴身内袋", sub: S(bi, "sub", "loc", "tag") || "贴身内袋", brief: ds, desc: ds, layer: S(bi, "layer", "detail") || `🔎 翻看「${nm}」内侧细节：${ds}`, smell: S(bi, "smell", "scent") || `🌿 萦绕着 ${cName} 熟悉的雪松冷香与体温`, play: S(bi, "play", "act") || `🤏 指尖摩挲「${nm}」时，${cName} 走近低笑：“翻到我的秘密了？”`, steal: S(bi, "steal", "take") || `🫣 你悄悄把「${nm}」塞进自己兜里，${cName} 纵容地替你拉好口袋。`, uv: S(bi, "uv", "secret") || `🔦 UV紫光扫描：「${nm}」留有常年摩挲指痕与专属印记。` };
      });
    }
    if (id === 25) {
      pickStash(Array.of("hisCloset", "charCloset", "closet"), "hisCloset", c => ({ sub: S(c, "sub", "cat") || "outer", cat: S(c, "cat", "sub") || "outer", icon: S(c, "icon", "emoji") || "👔", name: S(c, "name", "title") || "高定男装", size: c.size || "定制尺码", scent: c.scent || "雪松冷香", desc: S(c, "desc", "txt", "text") }));
      pickStash(Array.of("herCloset", "userCloset", "myCloset"), "herCloset", c => ({ sub: S(c, "sub", "cat") || "dress", cat: S(c, "cat", "sub") || "dress", icon: S(c, "icon", "emoji") || "👗", name: S(c, "name", "title") || "精选女装", size: c.size || "专属尺码", scent: c.scent || "温柔甜香", desc: S(c, "desc", "txt", "text") }));
    }
    if (id === 26) {
      const cls = "#38BDF8,#F43F5E,#A855F7,#10B981,#F59E0B,#EC4899".split(",");
      pickStash(Array.of("studioTracks", "tracks", "stems"), "studioTracks", (st, i) => ({ name: S(st, "name", "title") || `Track 0${i + 1}`, db: st.db || "-1.5 dB", color: st.color || cls.at(i % cls.length), secret: S(st, "secret", "desc", "note", "txt", "text") }));
      pickStash(Array.of("manuscripts", "drafts", "scripts"), "manuscripts", ms => { let sf = S(ms, "surface", "pub", "front", "title", "text") || "手稿：『██████████』"; if (!sf.includes("█")) sf += " 『██████████』"; return { surface: sf, hidden: S(ms, "hidden", "secret", "back", "truth", "desc") }; });
      pickStash(Array.of("pcFiles", "files", "folders"), "pcFiles", pf => ({ icon: pf.icon || "📁", type: pf.type || "加密档案", name: S(pf, "name", "title") || "绝密文件", detail: S(pf, "detail", "desc", "txt", "text", "secret") }));
    }
    if (id === 27) {
      pickStash(Array.of("carItems", "gloveItems", "items"), "carItems", c => ({ zone: c.zone || "glove", icon: S(c, "icon", "emoji") || "✨", name: S(c, "name", "title") || "车载私物", tag: S(c, "tag", "loc", "sub") || "副驾专属", loc: c.loc || "副驾储物格", sub: c.sub || "专属备品", desc: S(c, "desc", "detail", "txt", "text"), detail: S(c, "detail", "desc", "txt", "text") }));
      pickStash(Array.of("gpsLogs", "routes", "trips"), "gpsLogs", (gl, i) => ({ type: gl.type || `📍 停留轨迹 #0${i + 1}`, time: gl.time || "深夜驻留", loc: S(gl, "loc", "place") || "私密坐标", detail: S(gl, "detail", "note", "desc", "secret", "txt") }));
    }
    if (id === 28) {
      pickStash(Array.of("whiskies", "liquors", "spirits"), "whiskies", w => ({ name: S(w, "name", "title") || "私人典藏威士忌", abv: w.abv || "48.5%", left: toBigNum(w.left, 65), notes: w.notes || "雪莉果香｜尾韵檀木", desc: S(w, "desc", "txt", "text") }));
      pickStash(Array.of("wines", "sweetWines"), "wines", w => ({ name: S(w, "name", "title") || "名庄窖藏微醺酒", year: String(w.year || "典藏年份"), abv: w.abv || "13.5%", left: toBigNum(w.left, 80), notes: w.notes || "丝滑浆果｜玫瑰尾韵", desc: S(w, "desc", "txt", "text") }));
      pickStash(Array.of("cigars", "smokes"), "cigars", c => ({ name: S(c, "name", "title") || "低焦典藏款", tar: c.tar || "1mg", box: c.box || "纯银随身匣", desc: S(c, "desc", "txt", "text") }));
    }
    if (id === 29) pickStash(Array.of("cameras", "cams", "monitors", "feeds"), "cameras", cm => { const d = S(cm, "desc", "txt", "text") || "高清画面传输中"; return { name: S(cm, "name", "title") || "专属机位", icon: cm.icon || "📹", status: cm.status || "LIVE · 在线", z1: cm.z1 || ("1x 广角：" + d), z4: cm.z4 || ("4x 特写：" + d), z8: cm.z8 || ("8x 微距：" + d) }; });
    if (id === 30) {
      if (!D.loveDays && (D.days || D.togetherDays || D.annivDays)) D.loveDays = toBigNum(D.days || D.togetherDays || D.annivDays, 520);
      pickStash(Array.of("stubs", "tickets"), "stubs", sb => ({ type: sb.type || "comp", icon: sb.icon || "🎟️", title: S(sb, "title", "name") || "典藏票根", date: S(sb, "date", "time") || "纪念场", seat: sb.seat || "VIP 01", back: S(sb, "back", "secret", "note", "desc") || `✒️ 留给 ${uName} 的专属席。` }));
      pickStash(Array.of("vouchers", "coupons", "passes"), "vouchers", v => ({ cat: v.cat || "venue", title: S(v, "title", "name") || "专属特权副券", sub: S(v, "sub", "desc") || "最高优先级通道", torn: Boolean(v.torn), fb: S(v, "fb", "result") || "✅ 核销成功！" }));
    }
    if (id === 31) pickStash(Array.of("dilemmas", "questions", "choices"), "dilemmas", dl => ({ q: S(dl, "q", "title", "question") || "二选一送命题", optA: S(dl, "optA", "a") || "选项A", optB: S(dl, "optB", "b") || "选项B", resA: S(dl, "resA", "replyA") || "他低笑揽紧你。", resB: S(dl, "resB", "replyB") || "他挑眉扣紧十指。" }));
    if (id === 32) {
      pickStash(Array.of("scratchCards", "wishes", "wishList", "cards"), "scratchCards", c => typeof c === "string" ? { cat: "daily", wish: c, scratched: false, stamped: false } : { cat: c.cat || "daily", wish: S(c, "wish", "title", "text", "txt", "name") || "和他兑现专属心愿", scratched: Boolean(c.scratched || c.done), stamped: Boolean(c.stamped || c.done) });
      pickStash(Array.of("capsules", "letters", "timeCapsules"), "capsules", cp => { const rd = S(cp, "tag", "date", "time") || "心动时刻", ct = rd.includes("封存") ? rd : ("封存于 · " + rd), io = cp.open !== undefined ? Boolean(cp.open) : Boolean(cp.unlocked); return { tag: ct, date: ct, title: S(cp, "title", "name") || "⏳ 时间胶囊", open: io, unlocked: io, body: S(cp, "body", "text", "txt", "content"), text: S(cp, "body", "text", "txt", "content") }; });
    }
    if (id === 33) pickStash(Array.of("footprints", "tracks", "locations", "logs"), "footprints33", fp => typeof fp === "string" ? { time: "今日稍早", place: "秘密绕路点", loc: "秘密绕路点", stay: "驻留 20 分钟", speed: "专程绕行", secret: fp, note: fp } : { time: fp.time || "今日稍早", place: S(fp, "place", "loc") || "私密坐标", loc: S(fp, "place", "loc") || "私密坐标", stay: fp.stay || "驻留 25 分钟", speed: fp.speed || "专程绕行", secret: S(fp, "secret", "note", "act", "desc", "txt"), note: S(fp, "secret", "note", "act", "desc", "txt") });
    if (id === 34) {
      const ub = parseBirth(D.userBirthObj || D.userBirth || D.herBirth || D.myBirth, false), cb = parseBirth(D.charBirthObj || D.charBirth || D.hisBirth, true);
      if (ub) D.userBirthObj = Object.assign({ city: uLoc }, ub);
      if (cb) D.charBirthObj = Object.assign({ city: cLoc }, cb);
      pickStash(Array.of("cecePosts", "posts", "readings"), "cecePosts", p => ({ user: S(p, "user", "u") || "星盘小玫瑰", tag: p.tag || "合盘宿命", q: S(p, "q", "title") || "求断合盘正缘！", a: S(p, "a", "body", "desc") || "🔮 金火合相宿命正缘锁死！" }));
    }
    if (id === 35) {
      pickStash(Array.of("giftBoxes", "boxes", "gifts"), "giftBoxes", bx => ({ icon: bx.icon || "🎁", title: S(bx, "title", "name") || "高定心意礼盒", ribbon: bx.ribbon || "真丝缎带 + 火漆印扣", scent: bx.scent || "清冽雪松香", card: bx.card || `“唯独衬你。 —— ${cName}”`, item: S(bx, "item", "gift", "desc") || "专属定制礼物", react: bx.react || `${cName} 秒回：“果然衬你。”` }));
      pickStash(Array.of("relics", "keepsakes", "tokens"), "relics", rl => ({ icon: rl.icon || "💍", name: S(rl, "name", "title") || "定情信物", date: S(rl, "date", "time") || "珍藏记忆", story: S(rl, "story", "desc", "text", "txt") }));
    }
    if (id === 36) {
      pickStash(Array.of("voiceDrafts", "drafts", "voices"), "voiceDrafts", (vd, i) => ({ time: vd.time || "凌晨未发草稿", dur: vd.dur || "0:42", bpm: vd.bpm || `${126 + i * 4} BPM`, txt: S(vd, "txt", "text", "body", "t"), text: S(vd, "txt", "text", "body", "t"), react: S(vd, "react", "shame", "reply", "res") || `${cName} 耳根微红按住了你的手机屏幕。` }));
      pickStash(Array.of("recorderFiles", "recordings", "memos"), "recorderFiles", rf => ({ title: S(rf, "title", "name") || "Rec_私密备忘.wav", dur: rf.dur || "00:35", txt: S(rf, "txt", "text", "desc", "body"), desc: S(rf, "txt", "text", "desc", "body"), text: S(rf, "txt", "text", "desc", "body") }));
      pickStash(Array.of("noiseClips", "decodes", "whispers"), "noiseClips", nc => ({ title: S(nc, "title", "name") || "底噪采样.wav", surf: S(nc, "surf", "surface") || "表面：安静环境白噪音", secret: S(nc, "secret", "hidden", "clear", "txt", "text"), hidden: S(nc, "secret", "hidden", "clear", "txt", "text"), txt: S(nc, "secret", "hidden", "clear", "txt", "text") }));
    }
    if (id === 37) {
      D.sceneDesc = S(D, "sceneDesc", "scene", "desc"); D.initWhisper = S(D, "initWhisper", "whisper", "greeting");
      D.touchLine = S(D, "touchLine", "touchReply", "touch"); D.fogLine = S(D, "fogLine", "steamReply", "steam", "fog");
      D.shakeLine = S(D, "shakeLine", "shakeReply", "shake"); D.grabLine = S(D, "grabLine", "grabReply", "grab");
      if (D.initPower !== undefined || D.power !== undefined) D.initPower = toBigNum(D.initPower ?? D.power, 89);
    }
    if (id === 38) {
      const btsMap = { "金硕珍": "김석진", "闵玧其": "민윤기", "郑号锡": "정호석", "金南俊": "김남준", "朴智旻": "박지민", "金泰亨": "김태형", "田柾国": "전정국" };
      const hitKr = get(btsMap, cName), isBts = Boolean(hitKr) || /BTS|防弹|硕珍|玧其|号锡|南俊|智旻|泰亨|柾国/i.test(cName);
      D.__isBtsChar = isBts;
      if (!D.charKrName) D.charKrName = hitKr || D.charSubName || cName;
      if (!D.userKrVocative) D.userKrVocative = isBts ? "우리 애기" : uName;
      const bootDef = Array.of(
        { dist: "2.40m", temp: "16.2°C", bpm: 84, narr: "［Ⅰ·初醒：低沉管风琴在夜雾奏响，修长熟悉的影子停在门外。］", kr: isBts ? '"...문을 잠갔네. 근데 어쩌지?"' : '"……门锁上了？没用的。"', cn: `「……把门锁上了呀，${uName}。锁得住我吗？」` },
        { dist: "1.95m", temp: "12.8°C", bpm: 96, narr: "［Ⅱ·渗透：午夜钟声敲响第二下，室温肉眼可见往下掉。］", kr: isBts ? '"난 이미 네 방 안에 들어와 있는데."' : '"我早就在你房间里面了。"', cn: "「我早就已经在你房间里面了。」" },
        { dist: "1.40m", temp: "8.4°C", bpm: 110, narr: "［Ⅲ·凝视：黑暗轮廓愈发清晰，目光隔着夜雾落在你眉心。］", kr: isBts ? '"불 끄고 숨어도 다 보여."' : '"躲进被窝也全看得见。"', cn: "「就算关灯躲进被子里，我也全都看得见。」" },
        { dist: "0.95m", temp: "3.6°C", bpm: 124, narr: "［Ⅳ·逼近：极轻脚步声停在距离床沿不到一米处。］", kr: isBts ? `"숨소리가 떨리네... 무서워, ${D.userKrVocative}?"` : `"呼吸在抖呢……怕我吗，${uName}？"`, cn: `「呼吸都在抖呢……怕我吗，${uName}？」` },
        { dist: "0.55m", temp: "-0.8°C", bpm: 138, narr: "［Ⅴ·俯身：床垫边缘微陷，带着冷香的阴影笼罩下来。］", kr: isBts ? '"도망갈 생각 하지 마."' : '"别想逃，扣住脚踝就走不掉了。"', cn: "「别想往床下跑，被扣住脚踝就走不掉了。」" },
        { dist: "0.25m", temp: "-3.2°C", bpm: 165, narr: "［Ⅵ·掌印覆压：微凉发梢擦过脸侧，手掌骤然覆上镜面。］", kr: isBts ? '"자, 이제 눈앞의 문을 열어봐."' : '"乖，亲手推开眼前那扇门吧。"', cn: "「现在……亲手推开眼前那扇门吧。」" }
      );
      if (Array.isArray(D.bootScripts) && D.bootScripts.length) {
        D.bootScripts = padUnique(D.bootScripts.map((b, i) => { const fb = bootDef.at(i % 6); return typeof b === "string" ? Object.assign({}, fb, { narr: b }) : { dist: b.dist || fb.dist, temp: b.temp || fb.temp, bpm: toBigNum(b.bpm, fb.bpm), narr: S(b, "narr", "desc", "scene", "text") || fb.narr, kr: S(b, "kr", "sub", "whisper") || fb.kr, cn: S(b, "cn", "line", "reply") || fb.cn }; }), bootDef, 6).slice(0, 6);
      } else if (cName !== "郑号锡") D.bootScripts = bootDef;

      const relicDef = Array.of(
        { name: "冷银尾戒", found: false, narr: `［拾起冰凉银戒，内侧刻着 ${cName} 与 ${uName} 的专属缩写。］`, kr: isBts ? '"끼는 순간 절대 못 빼."' : '"戴上就一辈子摘不下来了。"', cn: `「捡到我的戒指了？戴上可就摘不下来了，${uName}。」` },
        { name: "03:33怀表", found: false, narr: "［停在03:33的古董银怀表，贴耳却能听见滚烫心跳声。］", kr: isBts ? '"내 심장은 너 때문에 계속 뛰잖아."' : '"时间停摆，心脏依然为你跳动。"', cn: "「就算时间停在三点半，心脏还是因为你在跳啊。」" },
        { name: "暗夜手稿", found: false, narr: "［床尾落着一页手写笺，字里行间写的全是你的名字。］", kr: isBts ? '"밤마다 네 생각 하면서 적었어."' : '"每个失眠深夜想着你写的。"', cn: "「每个深夜想着你写下的，想听我贴耳念给你吗？」" },
        { name: "半截红烛", found: false, narr: "［未燃尽的暗红蜡烛，残留微凉指印与冷香。］", kr: isBts ? '"촛불 끄지 마..."' : '"别吹灭蜡烛……灯灭我就抱紧你。"', cn: "「别吹灭蜡烛……灯一灭我就会立刻扑过去抱紧你。」" },
        { name: "私密磁带", found: false, narr: "［老旧微型磁带，沙沙声里传出极低哑温柔的深夜梦话。］", kr: isBts ? '"겁내지 마, 평생 지켜줄게."' : '"别怕，我会一辈子守着你。"', cn: `「我的 ${uName}……别怕，我会寸步不离守着你。」` }
      );
      if (Array.isArray(D.relicsData || D.relics) && (D.relicsData || D.relics).length) {
        D.relicsData = padUnique((D.relicsData || D.relics).map((r, i) => { const fb = relicDef.at(i % 5); return typeof r === "string" ? Object.assign({}, fb, { name: "秘藏信物 #" + (i + 1), narr: r }) : { name: S(r, "name", "title") || fb.name, found: Boolean(r.found), narr: S(r, "narr", "desc", "story", "text") || fb.narr, kr: S(r, "kr", "sub") || fb.kr, cn: S(r, "cn", "line", "reply") || fb.cn }; }), relicDef, 5).slice(0, 5);
      } else if (cName !== "郑号锡") D.relicsData = relicDef;
    }
  }

  function attachPostRenderFixes(P, D) {
    const id = D.appId;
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
    if (id === 3) {
      const t3 = setInterval(() => {
        if (!window.WB || typeof window.WB.jump !== "function") return;
        clearInterval(t3);
        const prevJump = window.WB.jump;
        window.WB.jump = function(tp) {
          const clean = normTp(tp); if (!clean) return;
          if (typeof D.__ensureTopicFeeds === "function") D.__ensureTopicFeeds(clean);
          return prevJump.call(this, clean);
        };
      }, 60);
      setTimeout(() => clearInterval(t3), 5000);
    }
    if (id === 38) {
      const t38 = setInterval(() => {
        const glyph = document.querySelector(".bts-glyph"); if (!glyph) return;
        clearInterval(t38);
        if (!D.__isBtsChar) {
          glyph.textContent = D.emblem || "03:33";
          const seamSub = document.querySelector(".seam-sub");
          if (seamSub) seamSub.innerHTML = D.seamSub || `管风琴的尾音在走廊尽头消散，门内响起了走音的发条八音盒……<br>“门没锁，${D.userName || "乖乖"}……自己推门进来。”`;
        }
        if (D.seamTitle) { const stEl = document.querySelector(".seam-title"); if (stEl) stEl.textContent = D.seamTitle; }
      }, 60);
      setTimeout(() => clearInterval(t38), 5000);
    }
  }

  /* ==================== 全通道统一拦截器（fetch + appendChild + insertBefore + 完整 load 事件派发） ==================== */
  const origFetch = window.fetch;
  async function fetchFast(fname) {
    for (const base of Array.of(CDN_A, CDN_B)) {
      const ctrl = new AbortController(), tid = setTimeout(() => ctrl.abort(), 2800);
      try {
        const r = await origFetch(base + fname, { signal: ctrl.signal });
        clearTimeout(tid);
        if (r.ok) return await r.text();
      } catch (e) { clearTimeout(tid); }
    }
    return "";
  }

  if (typeof origFetch === "function" && !origFetch.__v31Hooked) {
    const wf = async function(url) {
      const resp = await origFetch.apply(this, arguments);
      if (typeof url === "string" && POD_RE.test(url)) {
        return new Response(instrumentPod(await resp.text()), { status: resp.status, statusText: resp.statusText, headers: resp.headers });
      }
      return resp;
    };
    wf.__v31Hooked = true; window.fetch = wf;
  }

  const origNodeAppend = Node.prototype.appendChild;
  const origNodeInsert = Node.prototype.insertBefore;
  const injectedPods = new Set();

  function fireScriptLoad(node) {
    let called = false;
    const origOnload = node.onload;
    if (typeof origOnload === "function") node.onload = function(ev) { called = true; return origOnload.call(this, ev); };
    try { node.dispatchEvent(new Event("load")); } catch (e) {}
    if (!called && typeof origOnload === "function") origOnload.call(node);
  }

  function interceptScriptNode(node, fallbackMount) {
    if (node && node.tagName === "SCRIPT" && node.src && POD_RE.test(node.src) && !node.__v31Bypass) {
      const m = node.src.match(POD_RE), fname = m ? m.at(1) : "";
      if (injectedPods.has(fname)) { setTimeout(() => fireScriptLoad(node), 0); return true; }
      injectedPods.add(fname);
      (async () => {
        const txt = await fetchFast(fname + ".js");
        if (txt) {
          const inl = document.createElement("script"); inl.textContent = instrumentPod(txt);
          origNodeAppend.call(document.head || document.documentElement, inl);
          fireScriptLoad(node);
        } else {
          injectedPods.delete(fname); node.__v31Bypass = true; fallbackMount();
        }
      })();
      return true;
    }
    return false;
  }

  if (!origNodeAppend.__v31Hooked) {
    const wa = function(node) { return interceptScriptNode(node, () => origNodeAppend.call(this, node)) ? node : origNodeAppend.apply(this, arguments); };
    wa.__v31Hooked = true; Node.prototype.appendChild = wa;
  }
  if (!origNodeInsert.__v31Hooked) {
    const wi = function(node, ref) { return interceptScriptNode(node, () => origNodeInsert.call(this, node, ref)) ? node : origNodeInsert.apply(this, arguments); };
    wi.__v31Hooked = true; Node.prototype.insertBefore = wi;
  }

  const initD = (window.PrismOS && window.PrismOS.data) || window.PRISM_DATA;
  if (initD && typeof initD === "object" && !initD.__prismRendered) { initD.__prismRendered = true; initD.__v31Hold = true; }

  function installV31Hooks() {
    const baseDev = window.PRISM_DEV, baseM13 = window.__prismMerge13, baseM14 = window.__prismMerge14;

    window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) {
      const baseMix = typeof baseM13 === "function" ? baseM13(Array.of(), baseArr, isSec, tier, Array.of()) : (baseArr || Array.of());
      const uSrc = isSec ? ULTRA_SEC : ULTRA_FOOD, out = Array.isArray(customArr) ? customArr.slice() : Array.of();
      const isTop = (tier === "high" || tier === "lux"), isLow = (tier === "low");
      (isSec ? "hot,safe,toy,silk,cos,lube,wine" : "soup,main,snack,drink,fresh,med,gift,pet").split(",").forEach(cat => {
        const cBase = baseMix.filter(x => x.at(1) === cat), cUltra = shuffle(uSrc.filter(x => x.at(1) === cat));
        if (isTop) {
          const cheapOne = tier === "high" ? cBase.find(x => x.at(4) <= 55) : null;
          const merged = cUltra.concat(cBase.filter(x => x !== cheapOne).slice(0, 3));
          if (cheapOne) merged.splice(Math.min(2, merged.length), 0, cheapOne);
          merged.forEach(m => out.push(m));
        } else if (isLow) {
          const lowItems = cBase.filter(x => x.at(4) <= 59);
          (lowItems.length ? lowItems : cBase.slice(0, 2)).forEach(m => out.push(m));
        } else {
          cBase.forEach(m => out.push(m));
          if (cUltra.length && Math.random() > 0.45) out.push(cUltra.at(0));
        }
      });
      if (Array.isArray(mustIds)) { const full = uSrc.concat(baseMix); mustIds.forEach(mid => { if (!out.some(x => x.at(0) === mid)) { const h = full.find(x => x.at(0) === mid); if (h) out.unshift(h.slice()); } }); }
      return out;
    };

    window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) {
      const baseMix = typeof baseM14 === "function" ? baseM14(Array.of(), baseArr, tier, Array.of()) : (baseArr || Array.of()), out = Array.isArray(customArr) ? customArr.slice() : Array.of();
      const isTop = (tier === "high" || tier === "lux"), isLow = (tier === "low");
      "couture,beauty,jewel,art,trend,home,couple,vip".split(",").forEach(cat => {
        const cBase = baseMix.filter(x => x.at(1) === cat), cUltra = shuffle(ULTRA_MALL.filter(x => x.at(1) === cat));
        if (isTop) {
          const cheapOne = tier === "high" ? cBase.find(x => x.at(4) <= 99) : null;
          const merged = cUltra.concat(cBase.filter(x => x !== cheapOne).slice(0, 3));
          if (cheapOne) merged.splice(Math.min(2, merged.length), 0, cheapOne);
          merged.forEach(m => out.push(m));
        } else if (isLow) {
          const lowItems = cBase.filter(x => x.at(4) <= 129);
          (lowItems.length ? lowItems : cBase.slice(0, 2)).forEach(m => out.push(m));
        } else {
          cBase.forEach(m => out.push(m));
          if (cUltra.length && Math.random() > 0.5) out.push(cUltra.at(0));
        }
      });
      if (Array.isArray(mustIds)) { const full = ULTRA_MALL.concat(baseMix); mustIds.forEach(mid => { if (!out.some(x => x.at(0) === mid)) { const h = full.find(x => x.at(0) === mid); if (h) out.push(h.slice()); } }); }
      return out;
    };

    window.__p13Bar = (cur) => `<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${Array.of({ k: "", n: "🎲 家境智能配比" }, { k: "low", n: "🪙 平价烟火(≤¥39)" }, { k: "mid", n: "✨ 品质日常" }, { k: "lux", n: "💎 皇室专机御膳" }).map(x => `<span onclick="APP13.setPTier('${x.k}')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(cur || '') === x.k ? '#C69C53' : 'rgba(150,145,135,.16)'};color:${(cur || '') === x.k ? '#FFF' : 'inherit'}">${x.n}</span>`).join("")}</div>`;
    window.__p14Bar = (cur) => `<div style="display:flex;gap:6px;margin-bottom:9px;overflow-x:auto">${Array.of({ k: "", n: "🎲 家境智能配比" }, { k: "low", n: "🪙 平价宝藏(≤¥99)" }, { k: "mid", n: "✨ 轻奢品质" }, { k: "lux", n: "💎 千万/十亿财阀孤品" }).map(x => `<span onclick="APP14.setPTier('${x.k}')" style="padding:5px 10px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${(cur || '') === x.k ? '#FF4D2D' : 'rgba(145,150,165,.16)'};color:${(cur || '') === x.k ? '#FFF' : 'inherit'}">${x.n}</span>`).join("")}</div>`;

    window.PRISM_DEV = function(P, D) {
      if (D && D.__v31Hold) { Reflect.deleteProperty(D, "__v31Hold"); Reflect.deleteProperty(D, "__prismRendered"); }
      if (!P || !D || D.__prismRendered) return;
      if (!document.getElementById("prism-v31-css")) { const st = document.createElement("style"); st.id = "prism-v31-css"; st.textContent = `.p14-price{font-size:12.5px!important;letter-spacing:-.3px;word-break:break-all}`; document.head.appendChild(st); }
      stashAndPrepareV31(D);
      const res = typeof baseDev === "function" ? baseDev(P, D) : undefined;
      if (D.appId === 3 && D.__gen28) {
        D.__ensureTopicFeeds = (rawTp) => {
          const tp = normTp(rawTp); if (!tp) return;
          let cnt = (D.feeds || Array.of()).filter(f => f.topic === tp).length;
          while (cnt < 3) { D.feeds.push(D.__gen28(tp)); cnt += 1; }
        };
      }
      attachPostRenderFixes(P, D);
      return res;
    };

    function bootNow() {
      if (window.PrismOS && document.getElementById("prism-stage")) window.PRISM_DEV(window.PrismOS, window.PrismOS.data || window.PRISM_DATA || {});
      else setTimeout(bootNow, 60);
    }
    bootNow();
  }

  /* 单次确定性加载 prism-v23.js，彻底杜绝双源并发覆盖 */
  (async function loadBaseOnce() {
    const v23Txt = await fetchFast("prism-v23.js");
    if (v23Txt) {
      const s = document.createElement("script"); s.textContent = v23Txt;
      origNodeAppend.call(document.head || document.documentElement, s);
      installV31Hooks();
    } else {
      let done = false;
      const fin = () => { if (!done) { done = true; installV31Hooks(); } };
      const s1 = document.createElement("script"); s1.src = CDN_A + "prism-v23.js"; s1.onload = fin;
      s1.onerror = () => { const s2 = document.createElement("script"); s2.src = CDN_B + "prism-v23.js"; s2.onload = fin; origNodeAppend.call(document.head, s2); };
      origNodeAppend.call(document.head, s1);
    }
  })();
})();
