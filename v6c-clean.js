window.PRISM_V6 = window.PRISM_V6 || {};

window.PRISM_V6[34] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const GANS = "甲,乙,丙,丁,戊,己,庚,辛,壬,癸".split(",");
  const ZHIS = "子,丑,寅,卯,辰,巳,午,未,申,酉,戌,亥".split(",");
  const WUXING_G = "木,木,火,火,土,土,金,金,水,水".split(",");
  const WUXING_Z = "水,土,木,木,土,火,火,土,金,金,土,水".split(",");
  const CANG_GAN = "癸|己·癸·辛|甲·丙·戊|乙|戊·乙·癸|丙·庚·戊|丁·己|己·丁·乙|庚·壬·戊|辛|戊·辛·丁|壬·甲".split("|");
  const NAYIN_30 = "海中金,炉中火,大林木,路旁土,剑锋金,山头火,涧下水,城头土,白蜡金,杨柳木,泉中水,屋上土,霹雳火,松柏木,长流水,沙中金,山下火,平地木,壁上土,金箔金,覆灯火,天河水,大驿土,钗钏金,桑柘木,大溪水,沙中土,天上火,石榴木,大海水".split(",");
  const CHANGSHENG = "长生,沐浴,冠带,临官,帝旺,衰,病,死,墓,绝,胎,养".split(",");
  const SHISHEN = "比肩,劫财,食神,伤官,偏财,正财,七杀,正官,偏印,正印".split(",");
  const ZOD_NAMES = "白羊,金牛,双子,巨蟹,狮子,处女,天秤,天蝎,射手,摩羯,水瓶,双鱼".split(",");
  const ZOD_SYMS = "♈,♉,♊,♋,♌,♍,♎,♏,♐,♑,♒,♓".split(",");
  const ZOD_ELEM = "火,土,风,水,火,土,风,水,火,土,风,水".split(",");
  const ZOD_MODE = "本位,固定,变动,本位,固定,变动,本位,固定,变动,本位,固定,变动".split(",");
  const ZOD_RULERS = "火星,金星,水星,月亮,太阳,水星,金星,冥王/火星,木星,土星,天王/土星,海王/木星".split(",");

  const SIGN_ARCHETYPES = [
    "赤诚炽烈的破局先锋能量，直觉敏锐、行动力果决，讨厌弯弯绕绕的试探，一旦锁定目标便会毫无保留地发起冲锋",
    "醇厚笃定的感官与价值守护者，审美高级且极具耐力，对认准的人事物有着温润却不可撼动的长久独占欲",
    "轻盈通透的双核思维捕手，机敏灵动、善于捕捉言外之意，外在松弛有趣，实则内心有一套极高的灵魂筛选门槛",
    "外覆坚硬甲壳、内藏温热潮汐的守护型磁场，情绪感知力极度细腻，唯独在绝对信任的领地里才会卸下防备展露软糯",
    "自带聚光灯的王者骄阳气场，慷慨护短、自尊心极强，在感情里既渴望被崇拜仰望，又会用全部羽翼去偏宠心上人",
    "精密克制的完美主义秩序感，洞察力入微、精神洁癖明显，嘴上偶有挑剔，行动上却会把对方的衣食冷暖打理得滴水不漏",
    "优雅体面的审美与关系平衡大师，举止从容矜贵、边界感分明，看似对谁都温和有礼，实则极难有人能真正走进其失控区",
    "幽深炽烈的冥王星深海能量，直觉准得惊人，爱恨皆走极端，表面越是云淡风轻、禁欲克制，骨子里的占有执念越是惊涛骇浪",
    "自由辽阔的理想主义远航者，通透洒脱、不屑世俗算计，唯有真正具备精神高度与神秘感的对象才能让其甘愿停泊锁死",
    "沉稳冷峻的世俗掌权者格局，抗压极强、习惯用实力与结果说话，从不轻许空头诺言，一旦开口便是能够兑现一生的沉重责任",
    "清醒疏离的高维观察者，独立反叛、不随波逐流，拥有万里挑一的独特灵魂频率，一旦认出同类便会产生跨越世俗的绝对忠诚",
    "浪漫慈悲又极具宿命吸引力的海王星能量，共情力满格、艺术直觉极高，既能温柔包容一切，又能让人不知不觉彻底沉溺成瘾"
  ];

  const HOUSE_MEANINGS = [
    "第一宫（命宫/自我人格面具）：直接决定外显骨相气质、第一眼气场以及面对世界时的本能防御姿态，星体落此能量会被十倍放大",
    "第二宫（正财帛与世俗占有宫）：掌管个人现金流、不动产厚度、赚钱手腕，同时深刻反映在亲密关系中对伴侣『所属权』的占有模式",
    "第三宫（心智沟通与日常交互宫）：主导语言魅力、思维敏捷度、线上聊天拉扯张力以及短途出行的奇遇机缘",
    "第四宫（田宅根基与内心安全屋）：代表原生家庭底蕴、名下豪宅置业运，更是午夜梦回时最私密、最不为人知的情绪软肋所在",
    "第五宫（真爱桃花、才华与欢愉宫）：掌管纯粹的心动恋爱、艺术创造力、投机偏财运，以及恋爱博弈中释放魅力的方式",
    "第六宫（秩序细节与身心养护宫）：关联日常工作掌控力、生活品质洁癖度以及需要重点呵护的身体机能部位",
    "第七宫（夫妻正缘与契约伴侣宫）：直接勾勒命中注定另一半的骨相性格、婚姻相处剧本，以及一对一深度绑定时的核心诉求",
    "第八宫（疾厄偏财·暗黑欲望与灵魂交融宫）：占星学中最隐秘高危的宫位，掌管巨额共同财产/遗产商业、性张力契合度、深层嫉妒与生死执念",
    "第九宫（高维愿景与跨国远航宫）：主宰高学历深造、异国他乡机缘、长途旅行艳遇与人生哲学高度",
    "第十宫（官禄天顶·社会权柄与荣耀宫）：星盘最高点，代表世俗事业天花板、名望地位、公众形象以及掌权者的威严气度",
    "第十一宫（福德圈层与众生愿景宫）：掌管高端人脉社交圈、粉丝群众基础、跨界贵人运以及心想事成的福报厚度",
    "第十二宫（玄秘潜意识与前世宿命宫）：藏匿着不宣之于口的暗恋、深夜梦境、前世未了的业力纠葛与超越理智的灵魂共振"
  ];

  const PLANET_ROLES = {
    sun:{title:"太阳 ☉ · 核心自我与生命意志",role:"代表盘主最本质的灵魂燃料、自尊内核，在女盘中亦投射出最受吸引的强势伴侣画像，在男盘中代表其作为保护者与掌权者的姿态。"},
    moon:{title:"月亮 ☽ · 潜意识软肋与深夜依恋",role:"剥去白天所有社会头衔后，在关起门来的卧室里最真实的撒娇、脆弱、安全感需求与被哄方式。"},
    merc:{title:"水星 ☿ · 思维逻辑与言语调情",role:"决定一个人的洞察力、沟通偏好、嘴硬程度以及在耳畔低语或线上拉扯时的语言习惯。"},
    venus:{title:"金星 ♀ · 爱欲审美、正偏财与受宠模式",role:"直接掌管颜值魅力、金钱丰盛度、喜欢被怎样宠爱，以及能瞬间击中盘主审美的致命特质。"},
    mars:{title:"火星 ♂ · 荷尔蒙侵略性、行动力与床第张力",role:"代表身体的原始欲望、护食吃醋时的攻击性、主动出击的方式以及亲密接触时的体温与力量感。"},
    jup:{title:"木星 ♃ · 第一大吉星·财富扩张与天命护佑",role:"所落之处即为人生最毫不费力就能获得世俗馈赠、贵人兜底与丰厚偏财的幸运领域。"},
    sat:{title:"土星 ♄ · 时间试金石·终身承诺与执念责任",role:"虽然早期带来克制与审慎，但一旦土星认定，便是用钢筋水泥浇筑的终身契约，绝不背叛。"},
    ura:{title:"天王星 ♅ · 惊鸿一瞥的破格与不可替代性",role:"带来一见钟情的触电感、打破常规的惊喜转折与独一无二的个人辨识度。"},
    nep:{title:"海王星 ♆ · 宿命滤镜、梦幻微醺与灵魂沉溺",role:"赋予极致的浪漫氛围感与直觉力，让人在不知不觉间卸下所有心防彻底沦陷。"},
    plu:{title:"冥王星 ♇ · 绝对掌控、排他独占与浴火重生",role:"占星中最极端的深层力量，代表『要么全部拥有、要么彻底毁灭』的偏执爱意与顶级权谋手腕。"},
    asc:{title:"上升点 Asc · 命宫骨相气场与人生起跑线",role:"推门而入第一秒给人留下的视觉冲击力、身材轮廓气质以及自动吸引外界目光的磁场。"},
    mc:{title:"中天 MC · 事业巅峰王座与世俗名望",role:"盘主在社会金字塔中所能登顶的最高位置与外界赋予的尊崇头衔。"},
    lilith:{title:"暗月莉莉丝 ⚸ · 禁忌潜意识与致命性吸引力",role:"测测高阶核心虚点！揭示盘主平时绝口不提的隐秘占有欲、令异性神魂颠倒的危险魅惑力与失控开关。"},
    juno:{title:"婚神星 ⚵ · 结婚证正缘契约与婚后实况",role:"精准指向最终能领证走入婚姻殿堂的正缘伴侣特征、忠诚底线与婚后权力分配。"},
    chiron:{title:"凯龙星 ⚷ · 灵魂隐痛软肋与唯一解药",role:"平时隐藏极深的心防缺口，唯有命定之人一个拥抱便能精准触碰并彻底治愈。"},
    node:{title:"北交点 ☊ · 今生宿命航向与正缘引力场",role:"灵魂今生必须奔赴的终极目的地，合盘触及北交点往往意味着『第一眼就像认识了上辈子』。"},
    fortune:{title:"幸运福点 ⊗ · 日月升交汇之世俗聚宝盆",role:"古典占星核心财富吉点，代表最容易无痛暴富、获得伴侣馈赠与世俗圆满的黄金落点。"}
  };

  const DAYMASTER_LORE = [
    {gan:"甲木",classic:"《滴天髓》云：『甲木参天，脱胎要火，春不容金，秋不容土。』",psy:"甲木日元为栋梁参天之木，骨子里自带正直清高与不肯轻易低头的傲骨。外在挺拔有担当、吃软不吃硬，认定的事九头牛都拉不回来；在亲密关系里护短到了极点，习惯把心上人严严实实护在自己树荫羽翼之下。",career:"天生具备掌舵者与开拓者格局，宜执掌核心权柄或独立门户，中年后财官双美、名望卓著。"},
    {gan:"乙木",classic:"《滴天髓》云：『乙木虽柔，刲羊解牛，怀丁抱丙，跨凤乘猴。』",psy:"乙木日元如兰蕙藤萝，看似温婉柔韧、姿态灵动好说话，实则内核极度清醒坚韧，具备『以柔克刚』的顶级智慧。在感情中细腻敏感、极懂拿捏分寸，表面顺毛乖巧，实则能不知不觉缠绕锁死最骄傲的上位者。",career:"贵人运与人际手腕极佳，审美艺术与商业变现天赋出众，正偏财皆能顺势入库。"},
    {gan:"丙火",classic:"《滴天髓》云：『丙火猛烈，欺霜侮雪，能煅庚金，逢辛反怯。』",psy:"丙火日元乃九天骄阳，性情磊落炽热、感染力极强，走到哪里都是人群视觉焦点。厌恶阴暗算计，爱一个人时明目张胆、恨不得昭告天下，脾气来得快散得更快，对方只要稍微服软撒娇便瞬间心软得一塌糊涂。",career:"名气运与爆发力极旺，极利传媒、投资、艺术与台前掌权，财源广进如烈火烹油。"},
    {gan:"丁火",classic:"《滴天髓》云：『丁火柔中，内性昭融，抱乙而孝，合壬而忠。』",psy:"丁火日元如星烛夜灯，外在清冷斯文、有礼有节，内里却藏着一团烧得滚烫的执念之火。第六感与洞察力敏锐到可怕，平时不显山露水，唯独对认定的挚爱有着近乎偏执的专一与彻夜难眠的深情。",career:"极擅精密筹谋、金融资本与高奢创意，偏财暗财极旺，属于闷声发大财的贵格。"},
    {gan:"戊土",classic:"《滴天髓》云：『戊土固重，既中且正，静翕动辟，万物司命。』",psy:"戊土日元如高山城墙，沉稳厚重、守信重诺，自带令人安心的强大定力与压迫感。从不喜欢花言巧语，但只要把你划入领地，便会用真金白银与铜墙铁壁为你兜底一切风雨，占有欲深沉而霸道。",career:"不动产运、家族信托与实业掌权运极强，财库深厚稳固，越老越富贵。"},
    {gan:"己土",classic:"《滴天髓》云：『己土卑湿，中正蓄藏，不愁木盛，不畏水狂。』",psy:"己土日元如田园沃土，包容细腻、外柔内秀，极具生活情调与审美质感。看似温和无害，实则心中账目分明、极有底线；在感情里是最懂照顾细节也最值得被千娇百宠的宝藏体质。",career:"聚财守财能力一流，既有专业技艺傍身，又极易获得伴侣与贵人的巨额资源倾注。"},
    {gan:"庚金",classic:"《滴天髓》云：『庚金带煞，刚健为最，得水而清，得火而锐。』",psy:"庚金日元如百炼霜刃，骨相凌厉、杀伐果断，做事干脆利落绝不拖泥带水。对外界冷硬疏离、界限分明，唯独在心尖宠面前会主动收起所有锋芒，把刀柄递到你手里任你拿捏。",career:"天生铁血统帅与金融商战奇才，越逢大场面越能一战封神，权印双全。"},
    {gan:"辛金",classic:"《滴天髓》云：『辛金软弱，温润而清，畏土之叠，乐水之盈。』",psy:"辛金日元如传世珠玉钻冕，气质矜贵清冷、审美挑剔到极致，自带名流贵族疏离感。自尊心强且有重度情感洁癖，绝不将就半点瑕疵；一旦动心便如钻石恒久纯粹，嘴硬心软到了骨子里。",career:"高定奢品、金融投资、精密艺术与专业领域翘楚，天生招财吸金体质，一生衣食精贵。"},
    {gan:"壬水",classic:"《滴天髓》云：『壬水通河，能泄金气，刚中之德，周流不滞。』",psy:"壬水日元如奔腾沧海，智商极高、格局宏大，表面风流从容、游刃有余，实则城府深不可测。平时看似什么都不在乎，一旦动了真情便如滔天巨浪将对方彻底吞没包裹，掌控欲与宠溺度双双拉满。",career:"跨国贸易、资本运作与宏观操盘巨擘，流动资金与偏财爆发力冠绝十干。"},
    {gan:"癸水",classic:"《滴天髓》云：『癸水至弱，达于天津，得龙而运，功化斯神。』",psy:"癸水日元如春霖朝露，灵气逼人、清澈敏感，直觉与共情力宛若开了天眼。外表纯欲乖巧极易激起强者的保护欲与占有欲，实则内心通透清醒，往往在不声不响间便牢牢攥住了上位者的命脉。",career:"创意灵感、玄学心理、幕后策展与暗财偏财运极佳，一生多遇强力贵人遮风挡雨。"}
  ];

  const NAKS_27 = [
    {name:"角木蛟 (Chitra)",lord:"火星",trait:"如璀璨孤钻般耀眼夺目，骨相与审美俱佳，外在优雅迷人，内里藏着火星般果敢决绝的占有锋芒。"},
    {name:"亢金龙 (Swati)",lord:"罗睺",trait:"如清风兰草般独立灵动，讨厌被世俗枷锁捆绑，越是给足尊重与偏爱，越会回报一生炽热忠诚。"},
    {name:"氐土貉 (Visakha)",lord:"木星",trait:"目标感极强的野心玫瑰，认准的人与事业绝不半途而废，感情里有着极强的排他契约精神。"},
    {name:"房日兔 (Anuradha)",lord:"土星",trait:"外冷内热的深情宿命星宿，防备心虽重，一旦认定伴侣便能跨越时间山海生死相随。"},
    {name:"心月狐 (Jyeshtha)",lord:"水星",trait:"印占中最具危险魅力的帝王/妖姬星宿！心智深沉、护短偏执，对挚爱有着令人战栗的极致掌控与宠溺。"},
    {name:"尾火虎 (Mula)",lord:"计都",trait:"直击灵魂本质的破局者，不屑表面虚情假意，追求连骨血都融为一体的极致真爱。"},
    {name:"箕水豹 (Purva Ashadha)",lord:"金星",trait:"天生金星宠儿，自带不败女王/贵公子气场，审美与财运双绝，感情中永远占据高吸引力主动位。"},
    {name:"斗木獬 (Uttara Ashadha)",lord:"太阳",trait:"气度高华、一诺千金，在世俗成就上极易登顶，在婚姻中是最稳固可靠的终身港湾。"},
    {name:"女土蝠 (Shravana)",lord:"月亮",trait:"聪慧敏锐、善解人意，能精准捕捉伴侣每一丝情绪暗流，福泽绵长深厚。"},
    {name:"虚日鼠 (Dhanishta)",lord:"火星",trait:"节奏感与财富运极强，外表清冷矜贵，私下亲密互动中张力爆棚。"},
    {name:"危月燕 (Shatabhisha)",lord:"罗睺",trait:"神秘莫测的暗夜疗愈师，不对庸人敞开心扉，唯独对灵魂同频者倾尽所有温柔。"},
    {name:"室火猪 (Purva Bhadrapada)",lord:"木星",trait:"表面温和儒雅、私下爱意炽烈如火，为了保护心上人可以随时掀翻所有规则。"},
    {name:"壁水貐 (Uttara Bhadrapada)",lord:"土星",trait:"深海般静水流深的长情者，财富与爱意皆随岁月沉淀愈发醇厚惊人。"},
    {name:"奎木狼 (Revati)",lord:"水星",trait:"二十七宿压轴之尊贵吉宿，天生富贵好命、浪漫体贴，极易收获神仙眷侣般的圆满婚姻。"}
  ];

  function getSunZodIdx(m, d) {
    const cuts = "20,19,21,20,21,22,23,23,23,24,23,22".split(",").map(Number);
    const mapIdx = "9,10,11,0,1,2,3,4,5,6,7,8,9".split(",").map(Number);
    const idx = Math.min(11, Math.max(0, m - 1));
    return d < cuts.at(idx) ? mapIdx.at(idx) : mapIdx.at(idx + 1);
  }

  function fullEngine(b) {
    const y = Math.max(1940, Math.min(2060, +b.y || 2000));
    const m = Math.max(1, Math.min(12, +b.m || 1));
    const d = Math.max(1, Math.min(31, +b.d || 1));
    const h = Math.max(0, Math.min(23, +b.h || 12));
    const mn = Math.max(0, Math.min(59, +b.min || 0));
    const seed = y * 31 + m * 17 + d * 13 + h * 7 + mn;

    const sunIdx = getSunZodIdx(m, d);
    const ascIdx = (sunIdx + Math.floor((h + 6) / 2)) % 12;
    const mcIdx = (ascIdx + 9) % 12;

    const pDefs = [
      {id:"sun",sym:"☉",name:"太阳",idx:sunIdx,deg:(d+8)%30,min:(mn+12)%60,retro:false,dig:"庙旺"},
      {id:"moon",sym:"☽",name:"月亮",idx:(y+m*3+d)%12,deg:(d*5+h)%30,min:(mn+27)%60,retro:false,dig:"入庙"},
      {id:"merc",sym:"☿",name:"水星",idx:(sunIdx+(d%2))%12,deg:(d*3+4)%30,min:(mn+9)%60,retro:(d%5===0),dig:"得垣"},
      {id:"venus",sym:"♀",name:"金星",idx:(sunIdx+11+(y%3))%12,deg:(d*2+11)%30,min:(mn+41)%60,retro:false,dig:"耀升"},
      {id:"mars",sym:"♂",name:"火星",idx:(y+m*2+(d%4))%12,deg:(d*7+3)%30,min:(mn+18)%60,retro:false,dig:"入庙"},
      {id:"jup",sym:"♃",name:"木星",idx:((y-1988)%12+12)%12,deg:(m*2+d)%30,min:14,retro:(m%4===0),dig:"入庙"},
      {id:"sat",sym:"♄",name:"土星",idx:(Math.floor((y-1990)/2.5)%12+12)%12,deg:(m*3+5)%30,min:33,retro:(m%3===0),dig:"得垣"},
      {id:"ura",sym:"♅",name:"天王星",idx:(Math.floor((y-1988)/7)+9)%12,deg:(d+14)%30,min:22,retro:true,dig:"平和"},
      {id:"nep",sym:"♆",name:"海王星",idx:(Math.floor((y-1984)/14)+9)%12,deg:(m+19)%30,min:48,retro:true,dig:"入庙"},
      {id:"plu",sym:"♇",name:"冥王星",idx:(Math.floor((y-1984)/12)+7)%12,deg:(d+21)%30,min:55,retro:false,dig:"入庙"},
      {id:"asc",sym:"Asc",name:"上升点",idx:ascIdx,deg:(mn+h*2)%30,min:10,retro:false,dig:"命宫轴"},
      {id:"mc",sym:"MC",name:"中天",idx:mcIdx,deg:(mn+16)%30,min:5,retro:false,dig:"天顶轴"},
      {id:"lilith",sym:"⚸",name:"莉莉丝",idx:(seed+5)%12,deg:(seed*3)%30,min:19,retro:false,dig:"暗月核心",virt:true},
      {id:"juno",sym:"⚵",name:"婚神星",idx:(ascIdx+6)%12,deg:(d+12)%30,min:44,retro:false,dig:"正缘契星",virt:true},
      {id:"chiron",sym:"⚷",name:"凯龙星",idx:(sunIdx+4)%12,deg:(m*2+7)%30,min:31,retro:false,dig:"灵魂之匙",virt:true},
      {id:"node",sym:"☊",name:"北交点",idx:(12-(y%12))%12,deg:(30-d)%30,min:16,retro:true,dig:"宿命龙首",virt:true},
      {id:"fortune",sym:"⊗",name:"幸运福点",idx:(ascIdx+2)%12,deg:(d+h)%30,min:28,retro:false,dig:"世俗财点",virt:true}
    ];
    pDefs.forEach(pt => {
      pt.house = ((pt.idx - ascIdx + 12) % 12) + 1;
      pt.lon = pt.idx * 30 + pt.deg + pt.min / 60;
      pt.signName = ZOD_NAMES.at(pt.idx) + "座";
      pt.signSym = ZOD_SYMS.at(pt.idx);
    });

    const elemCnt = {火:0,土:0,风:0,水:0}, modeCnt = {本位:0,固定:0,变动:0};
    pDefs.slice(0,10).forEach(pt => { elemCnt[ZOD_ELEM.at(pt.idx)] += 1; modeCnt[ZOD_MODE.at(pt.idx)] += 1; });

    const yG = ((y - 4) % 10 + 10) % 10, yZ = ((y - 4) % 12 + 12) % 12;
    const mG = ((yG % 5) * 2 + 2 + (m - 1)) % 10, mZ = (m + 1) % 12;
    const days = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(1900, 0, 31)) / 86400000);
    const dG = ((days + 40) % 10 + 10) % 10, dZ = ((days + 40) % 12 + 12) % 12;
    const hZ = Math.floor((h + 1) / 2) % 12, hG = ((dG % 5) * 2 + hZ) % 10;
    const kw1 = (10 - dG + dZ + 12) % 12, kw2 = (kw1 + 1) % 12;
    const kongWang = ZHIS.at(kw1) + ZHIS.at(kw2);

    function mkPillar(title, g, z, isDay) {
      const nyIdx = (((g % 2 === 0 ? g : g - 1) * 3 + Math.floor(z / 2)) % 30 + 30) % 30;
      const mainCang = CANG_GAN.at(z).split("·").map(ch => `${ch}(${SHISHEN.at((GANS.indexOf(ch)-dG+10)%10)})`).join(" ");
      return {
        title, gan:GANS.at(g), zhi:ZHIS.at(z), gIdx:g, zIdx:z, wxG:WUXING_G.at(g), wxZ:WUXING_Z.at(z),
        ten:isDay ? (String(b.gender||"").includes("女") ? "元女" : "元男") : SHISHEN.at((g - dG + 10) % 10),
        cang:CANG_GAN.at(z), cangTen:mainCang, nayin:NAYIN_30.at(nyIdx), cs:CHANGSHENG.at((dG + z) % 12)
      };
    }
    const pillars = [mkPillar("年柱",yG,yZ,false), mkPillar("月柱",mG,mZ,false), mkPillar("日柱",dG,dZ,true), mkPillar("时柱",hG,hZ,false)];
    const wxScore = {木:12,火:12,土:12,金:12,水:12};
    pillars.forEach(pl => { wxScore[pl.wxG] += 10; wxScore[pl.wxZ] += 15; });

    const mingBranch = ((m + 1 - hZ + 12) % 12);
    const pNames = "命宫,兄弟宫,夫妻宫,子女宫,财帛宫,疾厄宫,迁移宫,交友宫,官禄宫,田宅宫,福德宫,父母宫".split(",");
    const mainPool = [
      {st:"紫微(庙)·天府(旺)",pat:"紫府同宫格",desc:"帝星与财库星同坐，天生自带上位者贵气与掌财手腕，不怒自威，一生衣食丰足、多得实力派贵人倾力相助。"},
      {st:"天机(庙)·太阴(旺)",pat:"机月同梁格",desc:"心思缜密通透、直觉审美超群，擅长运筹帷幄与幕后操盘，情感世界细腻浪漫，极重精神共鸣。"},
      {st:"太阳(旺)·巨门(庙)",pat:"巨日同宫格",desc:"光明磊落又具雄辩才华，名声远播海外或跨城大旺，在感情中不喜欢藏着掖着，护短明目张胆。"},
      {st:"武曲(庙)·七杀(旺)",pat:"武杀权禄格",desc:"正财大将星入庙，搞钱决断力一流，认准的事与人绝不放手，外冷内热、行动大于甜言蜜语。"},
      {st:"天同(庙)·天梁(旺)",pat:"福寿荫庇格",desc:"福星高照逢凶化吉，心态松弛有度，无论遇到何种风浪总有人在前方替其撑伞兜底。"},
      {st:"廉贞(庙)·天相(庙)",pat:"府相朝垣格",desc:"清贵体面又暗藏浓烈次桃花魅力，社交场游刃有余，私密领地里却有着极高的忠诚洁癖与占有欲。"},
      {st:"巨门(庙)·禄存",pat:"石中隐玉格",desc:"外敛内秀、大器稳成，初看低调内敛，越深入了解越能发现其惊人的才华厚度与深情底牌。"},
      {st:"贪狼(庙)·红鸾",pat:"火贪/红鸾入命",desc:"紫微第一大桃花与偏财欲望星入庙！颜值骨相极具蛊惑力，感官张力拉满，偏财横财与床第欢愉度皆为顶配。"},
      {st:"太阴(庙)·文曲",pat:"月朗天门格",desc:"清辉皎洁、温柔富贵，极旺不动产田宅与私房财库，感情里温柔似水却最能锁住人心。"},
      {st:"破军(旺)·化权",pat:"英星入庙格",desc:"先破后立的颠覆型奇才，不屑走寻常路，一旦动心便敢为爱打破一切世俗陈规。"},
      {st:"天梁(庙)·天魁",pat:"阳梁昌禄格",desc:"清贵名流风范，学识底蕴深厚，自带逢凶化吉的贵人金钟罩。"},
      {st:"紫微(旺)·贪狼",pat:"极居卯酉桃花格",desc:"帝王星叠桃花星，兼具绝对权力欲与致命荷尔蒙吸引力，世俗名利与炽烈爱情双双独占。"}
    ];
    const auxPool = "文昌·禄存·生年化禄|左辅·天魁·生年化权|红鸾·天喜·夫妻化禄|咸池·沐浴·桃花化科|武曲化禄·天马奔腾|天巫·华盖·恩光|右弼·文曲·生年化科|天钺·三台·八座|紫微化权·将星得地|禄存·天喜·库星入庙|陀罗·暗合化禄|天寿·台辅·封诰".split("|");
    const zw12 = Array.from({length:12}).map((_, bIdx) => {
      const pOrder = (mingBranch - bIdx + 12) % 12;
      const mp = mainPool.at((bIdx + d % 5) % 12);
      return {
        bIdx, zhi:ZHIS.at(bIdx), gZhi:GANS.at(((yG%5)*2 + bIdx)%10) + ZHIS.at(bIdx),
        pName:pNames.at(pOrder), main:mp.st, pat:mp.pat, baseDesc:mp.desc,
        aux:auxPool.at((bIdx + m) % 12), ages:`${4 + pOrder * 10}~${13 + pOrder * 10}岁`
      };
    });

    const nakIdx = (seed + d) % NAKS_27.length;
    const pada = (h % 4) + 1;
    return {b, pDefs, ascIdx, mcIdx, elemCnt, modeCnt, pillars, dG, dZ, kongWang, dayMaster:GANS.at(dG), dayWx:WUXING_G.at(dG), wxScore, zw12, mingBranch, nakObj:NAKS_27.at(nakIdx), nakIdx, pada, seed};
  }

  function buildPlanetEssay(pt, ownerLabel, isPair) {
    const pMeta = PLANET_ROLES[pt.id] || {title:pt.name, role:"星盘关键能量锚点。"};
    const sTrait = SIGN_ARCHETYPES.at(pt.idx);
    const hTrait = HOUSE_MEANINGS.at(pt.house - 1);
    const retroNote = pt.retro
      ? `此外，该星体当前处于【逆行 (Retrograde)】状态，意味着这份能量并非浮于表面的张扬炫耀，而是向内高度浓缩沉淀——表面上越是装作克制不在意，内心深处反复咀嚼与执着推演的频率就越高。`
      : `该星体处于顺行且【${pt.dig}】的强旺状态，能量输出流畅而笃定，在现实生活中能够顺遂显化出高水准的世俗成果。`;
    const loveLayer = isPair
      ? `【双人合盘投射机制】：在比较盘中，这颗落入${pt.signName}第${pt.house}宫的${pt.name}，会直接触发双方在「${pt.house===7||pt.house===5||pt.house===8?"亲密占有、肢体吸引与正缘契约":"日常默契、安全感共建与未来规划"}」领域的强烈共振。${cName}面对你时之所以频频打破自己一贯的原则底线，正是因为你的星体精准踩在了他最无法设防的敏感度数上。`
      : `【情感依恋与私密画像】：受${pt.name}落${pt.signName}影响，${ownerLabel}在感情中绝非随便将就之人。外人只能看到其得体矜贵的表象，唯有真正被划入私密领地的伴侣，才能触碰到那份近乎排他的护短、隐秘的皮肤饥渴感与一旦认定便不留退路的深情。`;
    return {title:`${pMeta.title} · 落${pt.signName}${pt.deg}°${String(pt.min).padStart(2,"0")}′（第${pt.house}宫）`, p1:pMeta.role + " 当其浸染了" + pt.signName + "底色，表现为：" + sTrait + "。", p2:hTrait + "。" + retroNote, p3:loveLayer};
  }

  function calcAspects(listA, listB, isPair, maxOrb) {
    const defs = [
      {ang:0,sym:"☌",name:"合相(0°)",col:"#D97706",nature:"核心磁吸融合",deep:"两股星体能量在黄道同一度数彻底焊死交融！在合盘中属于最顶级的宿命绑定配置，双方气味、直觉与生理本能天然同步，根本无法把对方当普通人看待；在本命盘中则代表该领域天赋与执念十倍浓缩。"},
      {ang:60,sym:"⚹",name:"六合(60°)",col:"#059669",nature:"温柔顺遂滋养",deep:"极其舒服松弛的吉相连接！无需费力磨合，一个眼神或一句随口提起的喜好就能被精准接住，相处起来既有小鹿乱撞的甜意，又有久处不厌的松弛感。"},
      {ang:90,sym:"□",name:"刑相(90°)",col:"#E11D48",nature:"致命张力拉扯",deep:"占星学中最容易擦枪走火的高张力相位！往往伴随着强烈的吃醋、占有欲试探与床头吵架床尾和的推拉感——越是嘴硬克制，越会在深夜里疯狂上头、欲罢不能。"},
      {ang:120,sym:"△",name:"拱相(120°)",col:"#2563EB",nature:"天作之合庇佑",deep:"同元素黄金大三角吉相！能量流动毫无阻滞，在财富、名望与情感支持上互为最强贵人，属于旁人羡慕都羡慕不来的神仙配置。"},
      {ang:180,sym:"☍",name:"冲相(180°)",col:"#DB2777",nature:"宿命镜像对冲",deep:"极具宿命感的阴阳互补对冲相！对方身上恰恰拥有你最渴望的另一半拼图，初见即产生极强的磁场拉扯，一旦拥抱便严丝合缝。"}
    ];
    const out = [];
    const subA = listA.slice(0, 13), subB = listB.slice(0, 13);
    for (let i = 0; i < subA.length; i++) {
      const startJ = isPair ? 0 : i + 1;
      for (let j = startJ; j < subB.length; j++) {
        const p1 = subA.at(i), p2 = subB.at(j);
        let diff = Math.abs(p1.lon - p2.lon);
        if (diff > 180) diff = 360 - diff;
        defs.forEach(df => {
          const orb = Math.abs(diff - df.ang);
          if (orb <= maxOrb) {
            out.push({p1, p2, df, orb:orb.toFixed(2), apply:(p1.lon < p2.lon ? "入相位(能量正加速聚拢登顶)" : "出相位(已内化为本能默契)")});
          }
        });
      }
    }
    return out.slice(0, 18);
  }

  const initMe = Object.assign({y:2000,m:1,d:1,h:12,min:0,gender:"坤造(女)",city:"本地时区"}, D.userBirthObj||{});
  const initHim = Object.assign({y:1998,m:1,d:1,h:0,min:0,gender:"乾造(男)",city:"本地时区"}, D.charBirthObj||{});

  const st = {
    dark:false, target:"me", tab:"astro", astroSub:"wheel", baziSub:"table", editOpen:false,
    uB:Object.assign({},initMe), cB:Object.assign({},initHim),
    draftMe:Object.assign({},initMe), draftHim:Object.assign({},initHim),
    orb:6, virts:{lilith:true,juno:true,chiron:true,node:true,fortune:true},
    selPlanetId:"venus", selAspIdx:0, selHouseIdx:6,
    selKIdx:3, selDayunIdx:1, selZwBranch:2,
    vedicSub:"d1", selDashaIdx:0, fortSpan:"day",
    diceRes:null, flipped:{0:true}, postDraft:"",
    posts: D.cecePosts || [
      {user:"测测看盘小玫瑰",tag:"比较盘&莉莉丝",q:"求大师断！金星耀升0度合他火星，暗月莉莉丝还压在8宫，是不是生理性喜欢焊死了？",a:"🔮 测测认证金V咨询师（985字长评精选）：盘主这组配置在合盘里属于教科书级的『致命吸引+正缘锁死』！首先金火合相容许度极小，代表你们从气味、声线到肌肤接触都有着天然的荷尔蒙磁吸；更绝的是莉莉丝引动第8宫，男方表面越是端着清冷禁欲的架子，私底下独占欲和醋意就越重，月亮又得吉星护持，既馋你身子又把你放进未来规划里宠，稳稳锁死！"},
      {user:"八字古籍控",tag:"四柱人生K线",q:"刚排了八字人生K线，明后年连续红阳大涨破96分，而且夫妻宫逢红鸾天乙贵人怎么解？",a:"🔮 测测命理研究院：恭喜盘主！原局食伤生财格局清纯，明后年流年干支恰好补足原局喜用神，事业财运会迎来一波肉眼可见的跃升入库；日支夫妻宫暗合贵人引动红鸾星，单身必遇高质量正缘偏宠，有伴侣者感情直接迈入同居订婚或深度绑定里程碑！"}
    ]
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p34-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:10px 11px 92px;box-sizing:border-box;transition:background .25s}.p34-light{background:#F4F6FB;color:#1D2130}.p34-dark{background:#0D101B;color:#EDF2FF}.p34-top{border-radius:18px;padding:13px 14px;margin-bottom:10px;background:linear-gradient(135deg,#252B5C 0%,#3E2B73 55%,#1F244D 100%);color:#FFF;box-shadow:0 6px 20px rgba(35,30,90,.18)}.p34-row{display:flex;align-items:center;justify-content:space-between;gap:6px}.p34-who{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:9px}.p34-wbtn{padding:7px 4px;border-radius:10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;background:rgba(255,255,255,.12);color:#E0E7FF;border:1px solid rgba(255,255,255,.16);white-space:nowrap}.p34-wbtn.on{background:#FFF;color:#2B235A;border-color:#FFF;box-shadow:0 3px 10px rgba(0,0,0,.15)}.p34-nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p34-nbtn{padding:8px 4px;border-radius:10px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p34-light .p34-nbtn{background:#E5E9F5;color:#4E5675}.p34-light .p34-nbtn.on{background:#3B2F78;color:#FFF}.p34-dark .p34-nbtn{background:#181E30;color:#94A3B8}.p34-dark .p34-nbtn.on{background:#6366F1;color:#FFF}.p34-subnav{display:flex;gap:6px;margin-bottom:9px}.p34-sbtn{flex:1;padding:6px 4px;border-radius:8px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;border:1px solid rgba(99,102,241,.3)}.p34-sbtn.on{background:rgba(99,102,241,.16);color:#4F46E5;border-color:#6366F1}.p34-dark .p34-sbtn.on{color:#A5B4FC}.p34-card{border-radius:15px;padding:13px;margin-bottom:10px}.p34-light .p34-card{background:#FFF;border:1px solid #E4E8F4;box-shadow:0 2px 8px rgba(20,30,60,.03)}.p34-dark .p34-card{background:#151A2B;border:1px solid #26304D}.p34-essay{border-radius:12px;padding:11px 12px;margin-top:8px;background:rgba(99,102,241,.07);border-left:3.5px solid #4F46E5;font-size:11.5px;line-height:1.68}.p34-tbl{width:100%;border-collapse:collapse;font-size:11px}.p34-tbl th,.p34-tbl td{padding:7px 4px;border-bottom:1px solid rgba(148,163,184,.18);text-align:left}.p34-tbl tr.on{background:rgba(99,102,241,.12)}.p34-bzgrid{display:grid;grid-template-columns:52px repeat(4,1fr);border:1px solid rgba(148,163,184,.28);border-radius:12px;overflow:hidden;font-size:11px;text-align:center}.p34-bzcell{padding:7px 3px;border-bottom:1px solid rgba(148,163,184,.2);border-right:1px solid rgba(148,163,184,.2)}.p34-zwbox{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,minmax(78px,auto));gap:4px;margin-bottom:10px}.p34-zwitem{border-radius:9px;padding:5px;font-size:9.5px;cursor:pointer;border:1.5px solid rgba(148,163,184,.28);display:flex;flex-direction:column;justify-content:space-between}.p34-light .p34-zwitem{background:#FAFBFD}.p34-dark .p34-zwitem{background:#1A2036}.p34-zwitem.on{border-color:#EC4899!important;background:rgba(236,72,153,.12)!important}.p34-zwcenter{grid-column:2/4;grid-row:2/4;border-radius:11px;padding:10px;background:linear-gradient(135deg,#252B5C,#1A1F42);color:#F8FAFC;display:flex;flex-direction:column;justify-content:center;font-size:10.5px;line-height:1.55}.p34-inp{padding:7px 8px;border-radius:8px;border:1.5px solid #94A3B8;font-size:12px;font-weight:700;outline:none;background:#FFF;color:#111;width:100%;box-sizing:border-box}.p34-dark .p34-inp{background:#0E1320;color:#F8FAFC;border-color:#3B496B}.p34-step{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;background:rgba(99,102,241,.15);color:#4F46E5;font-weight:900;cursor:pointer;user-select:none}.p34-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}.p34-pill{display:inline-block;padding:4px 8px;border-radius:99px;font-size:10px;font-weight:800;margin:2px 4px 2px 0;cursor:pointer;border:1px solid rgba(99,102,241,.35)}`;

  window.APP34 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTarget(tg){st.target=tg;P.vibrate(12);P.toast(tg==="me"?`🦢 测测深度报告：${uName}个人本命`:(tg==="him"?`🖤 测测深度报告：${cName}个人本命`:`💞 测测合盘报告：${uName}×${cName}`));draw();},
    setTab(t){st.tab=t;draw();},
    setField(k,v){st[k]=v;P.vibrate(10);draw();},
    toggleEdit(){st.editOpen=!st.editOpen;st.draftMe=Object.assign({},st.uB);st.draftHim=Object.assign({},st.cB);draw();},
    silentInput(who,field,val){const dObj=who==="me"?st.draftMe:st.draftHim;dObj[field]=val;},
    stepDate(who,field,delta,minV,maxV){
      const dObj=who==="me"?st.draftMe:st.draftHim, bObj=who==="me"?st.uB:st.cB;
      let next=(+dObj[field]||minV)+delta;if(next>maxV)next=minV;if(next<minV)next=maxV;
      dObj[field]=next;bObj[field]=next;P.vibrate(8);draw();
    },
    applyBirth(){
      "y,m,d,h,min".split(",").forEach(k=>{st.uB[k]=parseInt(st.draftMe[k],10)||0;st.cB[k]=parseInt(st.draftHim[k],10)||0;});
      st.uB.city=st.draftMe.city||"本地时区";st.uB.gender=st.draftMe.gender||"坤造(女)";
      st.cB.city=st.draftHim.city||"本地时区";st.cB.gender=st.draftHim.gender||"乾造(男)";
      st.editOpen=false;
      const uRes=fullEngine(st.uB), cRes=fullEngine(st.cB);
      P.vibrate(25);P.toast("✅ 已按新出生时间重算全盘与万字释义！");
      P.log(`【34号测测生辰档案同步】更新档案：${uName}(${st.uB.y}-${st.uB.m}-${st.uB.d} ${st.uB.h}:${st.uB.min} · 日${uRes.pDefs.at(0).signName}/八字${uRes.pillars.at(2).gan}${uRes.pillars.at(2).zhi})；${cName}(${st.cB.y}-${st.cB.m}-${st.cB.d} ${st.cB.h}:${st.cB.min} · 日${cRes.pDefs.at(0).signName}/八字${cRes.pillars.at(2).gan}${cRes.pillars.at(2).zhi})`,true);
      draw();
    },
    toggleVirt(k){st.virts[k]=!st.virts[k];P.vibrate(10);draw();},
    rollAstroDice(){
      const pls=[
        {n:"金星 ♀",m:"代表真挚爱意、美感吸引、金钱馈赠与双向愉悦"},
        {n:"火星 ♂",m:"代表强烈生理冲动、主动出击、迫不及待的行动与占有"},
        {n:"月亮 ☽",m:"代表内心深处的思念、暗夜潜意识与温柔包裹的安全感"},
        {n:"太阳 ☉",m:"代表光明正大的偏爱、核心意志坚定与公开荣耀"},
        {n:"木星 ♃",m:"代表超预期的幸运扩张、水到渠成与贵人吉兆"},
        {n:"冥王星 ♇",m:"代表不可逆转的执念锁死、排他控制与灵魂蜕变"},
        {n:"北交点 ☊",m:"代表命中注定的宿命牵引，顺势而为即是正途"}
      ];
      const hs=[
        {h:"第 5 宫(恋爱欢愉宫)",d:"事件将落脚于纯粹的心动约会、浪漫表白或娱乐惊喜"},
        {h:"第 7 宫(伴侣契约宫)",d:"直接指向一对一深度绑定、承诺升级或对方主动迎合你"},
        {h:"第 8 宫(亲密与偏财宫)",d:"暗示深层次的肢体升温、秘密揭晓或一笔丰厚偏财入账"},
        {h:"第 10 宫(天顶荣耀宫)",d:"事业名望大吉，所谋之事将取得世俗层面的耀眼成果"},
        {h:"第 4 宫(内心归宿宫)",d:"适合居家独处、同居筑巢，安全感彻底落定"}
      ];
      const p=pls.at(Math.floor(Math.random()*pls.length));
      const zIdx=Math.floor(Math.random()*12);
      const h=hs.at(Math.floor(Math.random()*hs.length));
      st.diceRes={p, zName:ZOD_NAMES.at(zIdx)+"座", zTrait:SIGN_ARCHETYPES.at(zIdx), h};
      P.vibrate(30);P.playTrack("clink");P.burst("🎲","rise",12);
      P.log(`在测测投掷占星骰子解惑，掷出【${p.n} · ${ZOD_NAMES.at(zIdx)}座 · ${h.h}】`);
      draw();
    },
    flipTarot(i){st.flipped[i]=!st.flipped[i];P.vibrate(15);draw();},
    silentPostInput(v){st.postDraft=v;},
    submitPost(){
      const v=(st.postDraft||"").trim();if(!v){P.toast("请先输入看盘问题");return;}
      st.posts.unshift({user:uName+"(测测Lv.6)",tag:st.target==="pair"?"合盘深度求断":"本命深度求断",q:v,a:"🔮 测测认证金V命理师（长文详批）：刚仔细推演了楼主的星历表与四柱大运——原局日主得令、财星贴身相生，且行运木星正引动你的第7宫与第2宫！首先事业财运上属于『贵人暗中递梯子、正偏财双收』的顺遂流年；感情上盘内那位虽然嘴硬爱端着，但月亮与冥王星相位显示他把你看得比命还重，尽管放心大胆往前走，结局大吉！"});
      st.postDraft="";P.vibrate(25);P.toast("✨ 已发帖！金V看盘师已撰写长评回复");
      P.log(`在测测看盘小组挂盘提问：“${v}”，收到金V命理师深度吉相批复`);draw();
    },
    syncReport(modName){
      const whoTxt=st.target==="me"?`${uName}个人`:(st.target==="him"?`${cName}个人`:`${uName}×${cName}双人`);
      P.vibrate(25);P.burst("🔮","rise",12);
      P.toast(`📲 已将【${whoTxt}·${modName}】万字深度解读写入回执！`);
      P.log(`在测测App查阅并导出了【${whoTxt}·${modName}】完整深度命理解析报告`);
    }
  };

  function renderWheelSvg(chartA, chartB, isPair) {
    let slices="", ptsSvg="", linesSvg="";
    for(let i=0;i<12;i++){
      const a1=(i*30-90)*Math.PI/180, mid=((i*30+15)-90)*Math.PI/180;
      slices+=`<line x1="${(125+112*Math.cos(a1)).toFixed(1)}" y1="${(125+112*Math.sin(a1)).toFixed(1)}" x2="${(125+86*Math.cos(a1)).toFixed(1)}" y2="${(125+86*Math.sin(a1)).toFixed(1)}" stroke="#6366F1" stroke-width="0.8" opacity="0.5"/>`;
      slices+=`<text x="${(125+99*Math.cos(mid)).toFixed(1)}" y="${(125+99*Math.sin(mid)+4).toFixed(1)}" fill="#A5B4FC" font-size="10" text-anchor="middle">${ZOD_SYMS.at(i)}</text>`;
    }
    const showPts=chartA.pDefs.filter(p=>!p.virt||st.virts[p.id]);
    const coords=showPts.map(pt=>{const rad=(pt.lon-90)*Math.PI/180;return {pt,x:125+70*Math.cos(rad),y:125+70*Math.sin(rad)};});
    for(let i=0;i<Math.min(8,coords.length);i++){
      for(let j=i+1;j<Math.min(9,coords.length);j++){
        const dLon=Math.abs(coords.at(i).pt.lon-coords.at(j).pt.lon), ang=dLon>180?360-dLon:dLon;
        if(Math.abs(ang-120)<=st.orb||Math.abs(ang-60)<=st.orb)linesSvg+=`<line x1="${coords.at(i).x.toFixed(1)}" y1="${coords.at(i).y.toFixed(1)}" x2="${coords.at(j).x.toFixed(1)}" y2="${coords.at(j).y.toFixed(1)}" stroke="#38BDF8" stroke-width="1.1" opacity="0.75"/>`;
        else if(Math.abs(ang-90)<=st.orb||Math.abs(ang-180)<=st.orb)linesSvg+=`<line x1="${coords.at(i).x.toFixed(1)}" y1="${coords.at(i).y.toFixed(1)}" x2="${coords.at(j).x.toFixed(1)}" y2="${coords.at(j).y.toFixed(1)}" stroke="#F43F5E" stroke-width="1.1" opacity="0.75"/>`;
      }
    }
    coords.forEach(c=>{
      const on=(st.selPlanetId===c.pt.id);
      ptsSvg+=`<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${on?6:3.5}" fill="${on?'#F43F5E':(c.pt.virt?'#EC4899':'#FDE047')}"/>`;
      ptsSvg+=`<text x="${c.x.toFixed(1)}" y="${(c.y-6).toFixed(1)}" fill="#FFF" font-size="8.5" text-anchor="middle">${c.pt.sym}</text>`;
    });
    if(isPair&&chartB){
      chartB.pDefs.slice(0,7).forEach(pt=>{const rad=(pt.lon-90)*Math.PI/180,bx=125+48*Math.cos(rad),by=125+48*Math.sin(rad);ptsSvg+=`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3" fill="#38BDF8"/><text x="${bx.toFixed(1)}" y="${(by+9).toFixed(1)}" fill="#7DD3FC" font-size="8" text-anchor="middle">${pt.sym}</text>`;});
    }
    return `<svg width="236" height="236" viewBox="0 0 250 250" style="display:block;margin:6px auto;border-radius:50%;background:radial-gradient(circle,#1E2246,#0F1229);border:2px solid #4F46E5"><circle cx="125" cy="125" r="112" fill="none" stroke="#6366F1" stroke-width="1.2"/><circle cx="125" cy="125" r="86" fill="none" stroke="#6366F1" stroke-width="1"/><circle cx="125" cy="125" r="56" fill="none" stroke="rgba(148,163,184,.28)" stroke-width="0.8"/><line x1="13" y1="125" x2="237" y2="125" stroke="#F59E0B" stroke-width="1" stroke-dasharray="3,2"/><line x1="125" y1="13" x2="125" y2="237" stroke="#10B981" stroke-width="1" stroke-dasharray="3,2"/>${slices}${linesSvg}${ptsSvg}<text x="20" y="122" fill="#FDE047" font-size="8" font-weight="bold">ASC</text><text x="128" y="24" fill="#6EE7B7" font-size="8" font-weight="bold">MC</text></svg>`;
  }

  function draw() {
    P.stage().style.background = st.dark ? "#0D101B" : "#F4F6FB";
    const uC = fullEngine(st.uB), cC = fullEngine(st.cB);
    const isPair = (st.target === "pair");
    const curC = st.target === "him" ? cC : uC;
    const curB = st.target === "him" ? st.cB : st.uB;
    const ownerShort = st.target === "me" ? uName : (st.target === "him" ? cName : `${uName}与${cName}`);
    const whoTitle = st.target === "me" ? `${uName}(个人档案)` : (st.target === "him" ? `${cName}(个人档案)` : `${uName}×${cName}(合盘)`);

    const editTargets = isPair ? [{w:"me",t:`🦢 ${uName}`,d:st.draftMe},{w:"him",t:`🖤 ${cName}`,d:st.draftHim}] : [{w:st.target,t:whoTitle,d:st.target==="him"?st.draftHim:st.draftMe}];
    const editorHtml = st.editOpen ? `
      <div class="p34-card" style="border:2px solid #6366F1">
        <div class="p34-row" style="margin-bottom:6px"><b style="font-size:12px;color:#4F46E5">📅 测测生辰档案录入（键盘常驻不收起 · 改完点底部『立即排盘』）</b><span onclick="APP34.toggleEdit()" style="font-size:11px;opacity:.7;cursor:pointer">✕收起</span></div>
        ${editTargets.map(row => `<div style="padding:8px 0;border-bottom:1px dashed rgba(148,163,184,.25);margin-bottom:8px">
          <div class="p34-row" style="margin-bottom:6px"><b style="font-size:11.5px">${row.t}</b>
            <div style="display:flex;gap:4px">
              <span class="p34-step" onclick="APP34.stepDate('${row.w}','y',-1,1960,2035)">‹</span><span style="font-size:10.5px;line-height:22px">${row.d.y}年</span><span class="p34-step" onclick="APP34.stepDate('${row.w}','y',1,1960,2035)">›</span>
              <span class="p34-step" onclick="APP34.stepDate('${row.w}','m',-1,1,12)">‹</span><span style="font-size:10.5px;line-height:22px">${row.d.m}月</span><span class="p34-step" onclick="APP34.stepDate('${row.w}','m',1,1,12)">›</span>
              <span class="p34-step" onclick="APP34.stepDate('${row.w}','d',-1,1,31)">‹</span><span style="font-size:10.5px;line-height:22px">${row.d.d}日</span><span class="p34-step" onclick="APP34.stepDate('${row.w}','d',1,1,31)">›</span>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr 1fr;gap:5px;margin-bottom:6px">
            <input type="text" inputmode="numeric" class="p34-inp" value="${row.d.y}" oninput="APP34.silentInput('${row.w}','y',this.value)" placeholder="年">
            <input type="text" inputmode="numeric" class="p34-inp" value="${row.d.m}" oninput="APP34.silentInput('${row.w}','m',this.value)" placeholder="月">
            <input type="text" inputmode="numeric" class="p34-inp" value="${row.d.d}" oninput="APP34.silentInput('${row.w}','d',this.value)" placeholder="日">
            <input type="text" inputmode="numeric" class="p34-inp" value="${row.d.h}" oninput="APP34.silentInput('${row.w}','h',this.value)" placeholder="时">
            <input type="text" inputmode="numeric" class="p34-inp" value="${row.d.min}" oninput="APP34.silentInput('${row.w}','min',this.value)" placeholder="分">
          </div>
          <div style="display:grid;grid-template-columns:1fr 1.6fr;gap:6px">
            <input type="text" class="p34-inp" value="${row.d.gender}" oninput="APP34.silentInput('${row.w}','gender',this.value)" placeholder="乾造/坤造">
            <input type="text" class="p34-inp" value="${row.d.city}" oninput="APP34.silentInput('${row.w}','city',this.value)" placeholder="出生城市经纬度">
          </div>
        </div>`).join("")}
        <button class="p34-btn" onclick="APP34.applyBirth()" style="width:100%;padding:10px;background:#4F46E5;color:#FFF">✅ 立即按此生辰重新排盘并刷新全部深度释义</button>
      </div>` : "";

    let body = "";
    if (st.tab === "astro") {
      const shownPts = curC.pDefs.filter(p => !p.virt || st.virts[p.id]);
      const selPt = shownPts.find(x => x.id === st.selPlanetId) || shownPts.at(0);
      const ptEssay = buildPlanetEssay(selPt, ownerShort, isPair);
      const aspects = calcAspects(uC.pDefs, cC.pDefs, isPair, st.orb);
      const selAsp = aspects.at(st.selAspIdx) || aspects.at(0);

      body = `
        <div class="p34-subnav">
          <div class="p34-sbtn ${st.astroSub==='wheel'?'on':''}" onclick="APP34.setField('astroSub','wheel')">🪐 星盘&17星体详批</div>
          <div class="p34-sbtn ${st.astroSub==='aspect'?'on':''}" onclick="APP34.setField('astroSub','aspect')">📐 相位深度解读</div>
          <div class="p34-sbtn ${st.astroSub==='elem'?'on':''}" onclick="APP34.setField('astroSub','elem')">🏛️ 宫主飞星&元素</div>
        </div>
        ${st.astroSub === "wheel" ? `
          <div class="p34-card">
            <div class="p34-row" style="font-size:11px;margin-bottom:4px">
              <span>☀️日<b>${curC.pDefs.at(0).signName}</b> · 🌙月<b>${curC.pDefs.at(1).signName}</b> · 🏹升<b>${curC.pDefs.at(10).signName}</b></span>
              <span onclick="APP34.toggleEdit()" style="color:#6366F1;font-weight:800;cursor:pointer">✏️ 改生辰</span>
            </div>
            ${renderWheelSvg(curC, cC, isPair)}
            <div style="font-size:10.5px;font-weight:800;margin:6px 0 4px">✨ 测测高阶虚点开关：</div>
            <div>${[{k:"lilith",n:"⚸莉莉丝"},{k:"juno",n:"⚵婚神星"},{k:"chiron",n:"⚷凯龙星"},{k:"node",n:"☊北交点"},{k:"fortune",n:"⊗福点"}].map(v=>`<span class="p34-pill" onclick="APP34.toggleVirt('${v.k}')" style="background:${st.virts[v.k]?'#4F46E5':'transparent'};color:${st.virts[v.k]?'#FFF':'inherit'}">${st.virts[v.k]?"✓ ":""}${v.n}</span>`).join("")}</div>
          </div>
          <div class="p34-card">
            <b style="font-size:12.5px;color:#4F46E5;display:block;margin-bottom:4px">📖 测测星体深度解读卡（点击下方表格任意星体实时切换详解）：</b>
            <div class="p34-essay">
              <div style="font-size:13px;font-weight:900;color:#E11D48;margin-bottom:6px">✦ ${ptEssay.title}</div>
              <div style="margin-bottom:6px"><b>1. 星体×星座心理原型：</b>${ptEssay.p1}</div>
              <div style="margin-bottom:6px"><b>2. 落宫现实领域显化：</b>${ptEssay.p2}</div>
              <div><b>3. 亲密依恋与关系博弈：</b>${ptEssay.p3}</div>
            </div>
            <div style="font-size:10.5px;opacity:.75;margin:9px 0 4px">👇 点击任意星体行切换上方万字级深度释义：</div>
            <table class="p34-tbl">
              <thead><tr><th>星体</th><th>落入星座度数</th><th>落宫</th><th>庙旺状态</th></tr></thead>
              <tbody>
                ${shownPts.map(pt => `<tr class="${st.selPlanetId===pt.id?'on':''}" style="cursor:pointer" onclick="APP34.setField('selPlanetId','${pt.id}')">
                  <td><b>${st.selPlanetId===pt.id?"👉 ":""}${pt.sym} ${pt.name}</b></td>
                  <td>${pt.signSym}${pt.signName} ${pt.deg}°${String(pt.min).padStart(2,"0")}′</td>
                  <td>第 ${pt.house} 宫</td>
                  <td><span style="color:${pt.retro?'#EF4444':'#10B981'};font-weight:700">${pt.retro?"逆R·":""}${pt.dig}</span></td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        ` : st.astroSub === "aspect" ? `
          <div class="p34-card">
            <div class="p34-row" style="margin-bottom:6px">
              <b style="font-size:12px">📐 相位容许度调节（当前 ±${st.orb}°）：</b>
              <span style="font-size:10.5px;color:#6366F1;font-weight:800">检出 ${aspects.length} 组核心相位</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:9px">
              ${"1,3,6,8,10".split(",").map(Number).map(o => `<button class="p34-btn" onclick="APP34.setField('orb',${o});APP34.setField('selAspIdx',0)" style="padding:6px 2px;background:${st.orb===o?'#4F46E5':'rgba(99,102,241,.12)'};color:${st.orb===o?'#FFF':'inherit'}">±${o}°</button>`).join("")}
            </div>
            ${selAsp ? `<div class="p34-essay" style="margin-bottom:10px">
              <div style="font-size:12.5px;font-weight:900;color:${selAsp.df.col};margin-bottom:5px">✦ 相位详批：${isPair?"我方":""}${selAsp.p1.name}(${selAsp.p1.signName}) ${selAsp.df.sym}${selAsp.df.name} ${isPair?"他方":""}${selAsp.p2.name}(${selAsp.p2.signName})</div>
              <div><b>• 容许度精度：</b>误差仅 <b>${selAsp.orb}°</b>（容许度越小宿命感越紧迫）｜ 状态：<b>${selAsp.apply}</b></div>
              <div style="margin:5px 0"><b>• 深度占星机制：</b>${selAsp.df.deep}</div>
              <div><b>• 实战互动应象：</b>当${selAsp.p1.name}（第${selAsp.p1.house}宫领域）触碰${selAsp.p2.name}（第${selAsp.p2.house}宫领域），会产生极强的心理联结——哪怕隔着人海或屏幕，对方的细微情绪波动也会瞬间牵动你的心神。</div>
            </div>` : ""}
            <table class="p34-tbl">
              <thead><tr><th>星体A</th><th>相位</th><th>星体B</th><th>误差</th><th>点击详解</th></tr></thead>
              <tbody>
                ${aspects.map((a, idx) => `<tr class="${st.selAspIdx===idx?'on':''}" style="cursor:pointer" onclick="APP34.setField('selAspIdx',${idx})">
                  <td><b>${isPair?"我·":""}${a.p1.sym}${a.p1.name}</b></td>
                  <td style="color:${a.df.col};font-weight:900">${a.df.sym}${a.df.name}</td>
                  <td><b>${isPair?"他·":""}${a.p2.sym}${a.p2.name}</b></td>
                  <td>${a.orb}°</td>
                  <td style="color:#4F46E5;font-weight:800">${st.selAspIdx===idx?"●解读中":"查看▸"}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="p34-card">
            <b style="font-size:12px;display:block;margin-bottom:6px">🔥 四元素（火土风水）能量体质诊断：</b>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;margin-bottom:8px">
              ${[{t:"🔥火象",v:curC.elemCnt.火,c:"#EF4444"},{t:"⛰️土象",v:curC.elemCnt.土,c:"#D97706"},{t:"🌬️风象",v:curC.elemCnt.风,c:"#0284C7"},{t:"💧水象",v:curC.elemCnt.水,c:"#6366F1"}].map(e => `<div style="padding:8px 4px;border-radius:10px;background:rgba(148,163,184,.1)"><div style="font-size:10.5px">${e.t}</div><b style="font-size:15px;color:${e.c}">${e.v*10}%</b></div>`).join("")}
            </div>
            <div class="p34-essay" style="margin-bottom:10px">
              <b>📊 元素性格格局精批：</b>盘内【${curC.elemCnt.水>=curC.elemCnt.火?"水象与土象能量深厚":"火象与风象能量跃动"}】，兼具极高的直觉敏锐度与现实掌控手腕。本位宫(${curC.modeCnt.本位}颗)赋予破局魄力，固定宫(${curC.modeCnt.固定}颗)赋予长情执念，变动宫(${curC.modeCnt.变动}颗)赋予灵动情趣。
            </div>
            <b style="font-size:12px;display:block;margin-bottom:5px">🏛️ 测测进阶 · 十二宫头与「宫主星飞宫」铁口直断（点任意宫位展开）：</b>
            ${(() => {
              const hIdx = st.selHouseIdx, zIdx = (curC.ascIdx + hIdx) % 12;
              const rulerName = ZOD_RULERS.at(zIdx).split("/").at(0);
              const rulerPt = curC.pDefs.find(p => p.name === rulerName) || curC.pDefs.at(3);
              return `<div class="p34-essay" style="margin-bottom:9px">
                <div style="font-weight:900;color:#E11D48;margin-bottom:4px">✦ 第 ${hIdx+1} 宫（宫头落${ZOD_NAMES.at(zIdx)}座）· 宫主星【${rulerName}】飞入第 ${rulerPt.house} 宫详批：</div>
                <div>${HOUSE_MEANINGS.at(hIdx)}。本盘第${hIdx+1}宫守护星为<b>${rulerName}</b>，精准飞入<b>第${rulerPt.house}宫（${rulerPt.signName}）</b>——${hIdx===6?`测测正缘飞星断语：7宫主飞${rulerPt.house}宫，代表你的命中正缘伴侣兼具${rulerPt.signName}的高颜值与强势气场，两人极易在「第${rulerPt.house}宫相关场景」擦出宿命火花，且婚后对方极度旺你！`:(hIdx===1?`测测正财飞星断语：2宫财帛主飞入${rulerPt.house}宫，财库根基稳健，除了自身专业变现能力强，更易因伴侣/合作获得大额持续性进账！`:`飞星联动将第${hIdx+1}宫与第${rulerPt.house}宫能量彻底打通，该领域必成人生高光主场！`)}</div>
              </div>`;
            })()}
            <table class="p34-tbl">
              <thead><tr><th>宫位</th><th>宫头星座</th><th>宫主飞星轨迹</th><th>详批</th></tr></thead>
              <tbody>
                ${Array.from({length:12}).map((_, idx) => {
                  const zIdx = (curC.ascIdx + idx) % 12, rName = ZOD_RULERS.at(zIdx).split("/").at(0), rPt = curC.pDefs.find(p => p.name === rName) || curC.pDefs.at(0);
                  return `<tr class="${st.selHouseIdx===idx?'on':''}" style="cursor:pointer" onclick="APP34.setField('selHouseIdx',${idx})">
                    <td><b>第 ${idx+1} 宫</b></td>
                    <td>${ZOD_SYMS.at(zIdx)}${ZOD_NAMES.at(zIdx)}座</td>
                    <td>${rName} ➔ 飞第 ${rPt.house} 宫</td>
                    <td style="color:#4F46E5;font-weight:800">${st.selHouseIdx===idx?"●已展开":"解读▸"}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}`;
    } else if (st.tab === "bazi") {
      const pls = curC.pillars, dmInfo = DAYMASTER_LORE.at(curC.dG), spouseZhi = pls.at(2).zhi, spouseCang = pls.at(2).cangTen;
      const dayuns = Array.from({length:8}).map((_, i) => {
        const gIdx = (pls.at(1).gIdx + i + 1) % 10, zIdx = (pls.at(1).zIdx + i + 1) % 12, ten = SHISHEN.at((gIdx - curC.dG + 10) % 10);
        return {age:`${4+i*10}~${13+i*10}岁`, yr:curC.b.y+4+i*10, gz:GANS.at(gIdx)+ZHIS.at(zIdx), ten, wx:WUXING_G.at(gIdx)+WUXING_Z.at(zIdx)};
      });
      const selDy = dayuns.at(st.selDayunIdx) || dayuns.at(1);
      const kYears = Array.from({length:8}).map((_, i) => {
        const yr = 2023 + i, gIdx = ((yr - 4) % 10 + 10) % 10, zIdx = ((yr - 4) % 12 + 12) % 12, ten = SHISHEN.at((gIdx - curC.dG + 10) % 10), sc = Math.min(99, 78 + ((curC.seed + i * 7) % 21));
        return {yr, open:sc-6, close:sc, high:Math.min(100,sc+2), gz:GANS.at(gIdx)+ZHIS.at(zIdx), ten, wx:WUXING_G.at(gIdx)};
      });
      const curK = kYears.at(st.selKIdx) || kYears.at(3);

      body = `
        <div class="p34-subnav">
          <div class="p34-sbtn ${st.baziSub==='table'?'on':''}" onclick="APP34.setField('baziSub','table')">📜 四柱细盘&古籍详批</div>
          <div class="p34-sbtn ${st.baziSub==='kline'?'on':''}" onclick="APP34.setField('baziSub','kline')">📈 大运精批&人生K线</div>
        </div>
        ${st.baziSub === "table" ? `
          <div class="p34-card">
            <div class="p34-row" style="margin-bottom:8px">
              <b style="font-size:12.5px">☯️ ${isPair?`${uName}×${cName} 八字合婚细盘`:`${curB.gender} · 真太阳时四柱八字细盘`}</b>
              <span style="font-size:10px;color:#E11D48;font-weight:800">日空亡：${curC.kongWang}</span>
            </div>
            <div class="p34-bzgrid">
              <div class="p34-bzcell" style="font-weight:800;opacity:.7">四柱</div>${pls.map(p=>`<div class="p34-bzcell" style="font-weight:800">${p.title}</div>`).join("")}
              <div class="p34-bzcell" style="opacity:.7">主星</div>${pls.map(p=>`<div class="p34-bzcell" style="color:#6366F1;font-weight:800">${p.ten}</div>`).join("")}
              <div class="p34-bzcell" style="opacity:.7">天干</div>${pls.map(p=>`<div class="p34-bzcell" style="font-size:16px;font-weight:900;color:#E11D48">${p.gan}<span style="font-size:9px">(${p.wxG})</span></div>`).join("")}
              <div class="p34-bzcell" style="opacity:.7">地支</div>${pls.map(p=>`<div class="p34-bzcell" style="font-size:16px;font-weight:900;color:#0284C7">${p.zhi}<span style="font-size:9px">(${p.wxZ})</span></div>`).join("")}
              <div class="p34-bzcell" style="opacity:.7">藏干十神</div>${pls.map(p=>`<div class="p34-bzcell" style="font-size:9px;line-height:1.25;font-weight:700">${p.cangTen}</div>`).join("")}
              <div class="p34-bzcell" style="opacity:.7">十二长生</div>${pls.map(p=>`<div class="p34-bzcell">${p.cs}</div>`).join("")}
              <div class="p34-bzcell" style="opacity:.7">纳音</div>${pls.map(p=>`<div class="p34-bzcell" style="font-size:9.5px">${p.nayin}</div>`).join("")}
            </div>
            <div class="p34-essay">
              <div style="font-size:13px;font-weight:900;color:#E11D48;margin-bottom:5px">📜 一、【${dmInfo.gan}日元】古籍命理与深层心性详批</div>
              <div style="color:#4F46E5;font-weight:800;margin-bottom:4px">${dmInfo.classic}</div>
              <div style="margin-bottom:8px">${dmInfo.psy}</div>
              <div style="font-size:13px;font-weight:900;color:#E11D48;margin-bottom:5px">💼 二、财官事业格局与财富层级精解</div>
              <div style="margin-bottom:8px">${dmInfo.career} 本局月令【${pls.at(1).gan}${pls.at(1).zhi}】透出<b>${pls.at(1).ten}</b>，时柱归宿坐<b>${pls.at(3).nayin}</b>，属于典型的『早年展露锋芒、越往后财库越丰厚』之清贵结构。</div>
              <div style="font-size:13px;font-weight:900;color:#E11D48;margin-bottom:5px">💍 三、日支夫妻宫【${spouseZhi}】与正缘婚恋详批</div>
              <div>${isPair
                ? `【双人八字合婚铁断】：女方日柱<b>${uC.pillars.at(2).gan}${uC.pillars.at(2).zhi}</b>与男方日柱<b>${cC.pillars.at(2).gan}${cC.pillars.at(2).zhi}</b>气场严丝合缝，原局金水木火流通有情，互为对方命局最急需的『真神喜用』！婚后男方财帛宫直接滋养女方命局，属于拆都拆不散的上等鸳鸯合婚！`
                : `本盘夫妻宫坐【${spouseZhi}】，内藏【${spouseCang}】且临十二长生之【${pls.at(2).cs}】位。命中正缘骨相挺拔出众、手腕强悍且带有强烈的领地保护欲，对你极其舍得投入真金白银与耐心。`}</div>
            </div>
          </div>
        ` : `
          <div class="p34-card">
            <b style="font-size:12px;display:block;margin-bottom:6px">🛤️ 十年大运排盘（点击任意大运格查看该十年吉凶详批）：</b>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;text-align:center;font-size:10.5px">
              ${dayuns.map((dy, idx) => `<div onclick="APP34.setField('selDayunIdx',${idx})" style="padding:7px 3px;border-radius:9px;cursor:pointer;border:1.5px solid ${st.selDayunIdx===idx?'#E11D48':'transparent'};background:${st.selDayunIdx===idx?'rgba(225,29,72,.1)':'rgba(99,102,241,.08)'}"><div>${dy.age}</div><b style="font-size:13.5px;color:#4F46E5">${dy.gz}</b><div style="font-size:9.5px;opacity:.8">${dy.ten}运</div></div>`).join("")}
            </div>
            <div class="p34-essay" style="margin-bottom:12px">
              <b>🧭【${selDy.gz}大运 · ${selDy.age}（${selDy.yr}年起）】十年运程详批：</b>此步大运主行<b>【${selDy.ten}】</b>星，五行属【${selDy.wx}】。大运干支引动原局财官印绶，个人话语权与存款厚度呈阶梯式跃升，感情与家庭根基亦在此运中彻底稳固圆满。
            </div>
            <b style="font-size:12px;display:block;margin-bottom:6px">📈 测测招牌 · 流年运势「人生K线图」（点击任意年份K线柱看全年4维详批）：</b>
            <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;height:128px;align-items:flex-end;padding:12px 6px;border-radius:12px;background:#0F1322;margin-bottom:8px">
              ${kYears.map((k, idx) => {
                const on = (st.selKIdx === idx);
                return `<div onclick="APP34.setField('selKIdx',${idx})" style="display:flex;flex-direction:column;align-items:center;cursor:pointer">
                  <span style="font-size:8.5px;color:#F43F5E;font-weight:900">${k.close}</span>
                  <div style="width:1.5px;height:7px;background:#F43F5E"></div>
                  <div style="width:14px;height:${Math.max(18,k.close-44)}px;border-radius:2px;background:${on?'#FDE047':'#F43F5E'}"></div>
                  <div style="width:1.5px;height:6px;background:#F43F5E"></div>
                  <span style="font-size:8.5px;color:${on?'#FDE047':'#CBD5E1'};margin-top:3px">${k.yr}</span>
                </div>`;
              }).join("")}
            </div>
            <div class="p34-essay">
              <div style="font-size:12.5px;font-weight:900;color:#E11D48;margin-bottom:5px">📊 ${curK.yr} ${curK.gz}年（流年十神：${curK.ten} · K线峰值 ${curK.high}分）深度批断：</div>
              <div><b>1. 干支作用成因：</b>流年${curK.gz}（${curK.wx}气透出）与本命日柱形成有情相生相合之势，气运走出漂亮红阳主升浪！</div>
              <div><b>2. 事业与搞钱实操：</b>正财稳中有升，偏财常有意外惊喜落袋，宜果断推进核心计划、购置心仪资产。</div>
              <div><b>3. 桃花与亲密关系：</b>流年红鸾气机牵动夫妻宫，感情黏腻度极高，极利同居升温、解开心结掉马或兑现重要承诺。</div>
            </div>
          </div>
        `}`;
    } else if (st.tab === "ziwei") {
      const order = "5,6,7,8,4,-1,-1,9,3,-1,-1,10,2,1,0,11".split(",").map(Number);
      const selP = curC.zw12.find(x => x.bIdx === st.selZwBranch) || curC.zw12.at(0);
      const oppP = curC.zw12.at((st.selZwBranch + 6) % 12), tri1 = curC.zw12.at((st.selZwBranch + 4) % 12), tri2 = curC.zw12.at((st.selZwBranch + 8) % 12);
      let gridHtml = "", centerDone = false;
      order.forEach(bIdx => {
        if (bIdx === -1) {
          if (!centerDone) {
            centerDone = true;
            gridHtml += `<div class="p34-zwcenter"><div style="font-weight:900;color:#FDE047;margin-bottom:3px">🏛️ 测测紫微中州派天盘</div><div>盘主：<b>${whoTitle}</b></div><div>生辰：${curB.y}.${curB.m}.${curB.d} ${curB.h}时</div><div>命局：<b>金四局 · 命主武曲 · 身主天相</b></div><div style="color:#F9A8D4;margin-top:3px">点击外圈任一宫位展开三方四正万字详批</div></div>`;
          }
        } else {
          const cell = curC.zw12.at(bIdx);
          gridHtml += `<div class="p34-zwitem ${st.selZwBranch===bIdx?'on':''}" onclick="APP34.setField('selZwBranch',${bIdx})"><div style="color:#E11D48;font-weight:900;line-height:1.15">${cell.main}</div><div style="color:#6366F1;font-size:8.5px;line-height:1.2">${cell.aux}</div><div class="p34-row" style="margin-top:3px"><b style="background:#3B2F78;color:#FFF;padding:1px 4px;border-radius:4px">${cell.pName.slice(0,2)}</b><span style="opacity:.7">${cell.gZhi}</span></div></div>`;
        }
      });
      const specialPalaceNote = {
        "命宫":"作为统领全盘十二宫的灵魂中枢，此星曜组合赋予盘主极高辨识度的骨相气质与不甘平庸的内核，一生贵人扶持、逢凶化吉。",
        "夫妻宫":`专断正缘配偶家世、颜值与相处张力！主星庙旺叠【${selP.aux}】，铁断另一半外貌出众、实力雄厚且对你有着极强的护食占有欲，婚前宠溺、婚后更把财政与话语权双手奉上。`,
        "子女宫":"在正统紫微斗数中，子女宫亦称『桃花欢好宫（床第宫）』！本宫吉星桃花庙旺，预示盘主在私密亲密关系中感官敏锐、灵肉契合度极高，伴侣对你有着永不消退的生理痴迷。",
        "财帛宫":"掌管一生现金流与吸金层级！财星得禄库照拂，正财稳健丰厚、偏财更有贵人与伴侣倾囊相授，财源滚滚不绝。"
      }[selP.pName] || `本宫管辖【${selP.pName}】人事领域，主星庙旺且辅曜吉化有情，该领域顺遂圆满、助力极强。`;

      body = `
        <div class="p34-zwbox">${gridHtml}</div>
        <div class="p34-card">
          <div class="p34-row" style="margin-bottom:6px">
            <b style="font-size:13px;color:#E11D48">🏛️【${selP.pName} · ${selP.gZhi}宫】成格：${selP.pat}</b>
            <span style="font-size:10.5px;color:#4F46E5;font-weight:800">大限 ${selP.ages}</span>
          </div>
          <div class="p34-essay" style="margin-top:4px">
            <div style="margin-bottom:6px"><b>1. 本宫主星赋性详批（${selP.main}）：</b>${selP.baseDesc}</div>
            <div style="margin-bottom:6px"><b>2. 辅曜吉煞与四化引动（${selP.aux}）：</b>吉星辅弼夹拱、禄权科气机流转，大幅增强了本宫的兑现爆发力。</div>
            <div style="margin-bottom:6px"><b>3. 三方四正会照全景：</b>对宫【${oppP.pName}：${oppP.main}】遥相辉映，三合会照【${tri1.pName}：${tri1.main}】与【${tri2.pName}：${tri2.main}】，格局层次极高！</div>
            <div><b>4. 现实断事精解：</b>${specialPalaceNote}</div>
          </div>
        </div>`;
    } else if (st.tab === "vedic") {
      const relDefs = [
        {name:"近距离 · 业胎关系（宿命前世骨血绑定）",desc:"二十七宿中最具宿命感、最难分割的顶级正缘配置！前世共同经历重大因果，今生重逢第一眼便有灵魂震颤的熟悉感；只有深入骨髓的信任与一辈子锁死不分的笃定。"},
        {name:"近距离 · 荣亲关系（天赐甜宠与无底线旺彼此）",desc:"宛如天生亲人般温暖松弛的顶配吉缘！在一起时双方财运与气色都会肉眼可见地变旺，他对你有着天然的纵容与宠溺，婚后幸福指数冠绝六种关系。"},
        {name:"近距离 · 安坏关系（极致占有、推拉上头与训狗局）",desc:"星宿圈公认性张力与戏剧张力最炸裂的配置！一方掌控全局稳坐钓鱼台，另一方哪怕在外呼风唤雨，在面对对方时也会彻底沦陷、嫉妒吃醋到发疯，死活戒不掉彼此！"},
        {name:"近距离 · 危成关系（金风玉露·金钱与美色致命吸引）",desc:"始于极致的颜值、才华与荷尔蒙惊艳，且往往伴随着巨大的世俗财富助力（他极舍得为你一掷千金）！每一次见面都像初恋般心跳加速。"}
      ];
      const pairRel = relDefs.at((uC.nakIdx + cC.nakIdx) % 4);
      const dashas = [
        {lord:"♀ 金星主运 (Venus Mahadasha · 20年)",span:"当前正在经历之黄金大运",detail:"印占第一大世俗享乐、真爱与奢华财富大运！在此大运期间，盘主魅力值处于人生巅峰，不仅自身吸金顺遂，感情上更是被心上人捧在掌心极尽娇宠。"},
        {lord:"☉ 太阳主运 (Sun Mahadasha · 6年)",span:"下一阶段权柄跃升大运",detail:"太阳引动天顶王瑜伽格局！社会名望、个人话语权与核心事业迎来质的飞跃，所求名利皆能堂堂正正收入囊中。"},
        {lord:"☽ 月亮主运 (Moon Mahadasha · 10年)",span:"中远期家宅圆满大运",detail:"月亮得木星吉照成『象王吉格(Gaja Kesari)』，内心安全感与家庭幸福度满溢，不动产置业与家族福泽绵延深厚。"}
      ];

      body = `
        <div class="p34-card">
          <div class="p34-subnav">
            <div class="p34-sbtn ${st.vedicSub==='d1'?'on':''}" onclick="APP34.setField('vedicSub','d1')">🕉️ Rasi D1 恒星本命盘</div>
            <div class="p34-sbtn ${st.vedicSub==='d9'?'on':''}" onclick="APP34.setField('vedicSub','d9')">💍 Navamsa D9 九分婚姻盘</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:10px;text-align:center;font-size:10px">
            ${"双鱼(木),白羊(火),金牛(金),双子(水),水瓶(土),南印恒星盘,Lahiri岁差,巨蟹(月),摩羯(罗),D1本命表象,D9婚后真相,狮子(日),射手(计),天蝎(Asc),天秤(金),处女(水)".split(",").map((t,i)=>((i===5||i===6||i===9||i===10)?`<div style="padding:8px 2px;background:#252B5C;color:#FDE047;border-radius:6px;font-weight:800">${t}</div>`:`<div style="padding:8px 2px;border:1px solid rgba(99,102,241,.3);border-radius:6px;font-weight:700">${t}</div>`)).join("")}
          </div>
          <div class="p34-essay" style="margin-bottom:10px">
            <div style="font-size:12.5px;font-weight:900;color:#E11D48;margin-bottom:5px">🌟 一、印占二十七星宿（Nakshatra）深度剖析</div>
            ${isPair ? `
              <div>• 🦢 <b>${uName}本命星宿：</b>【${uC.nakObj.name} · 第${uC.pada}足】— ${uC.nakObj.trait}</div>
              <div style="margin:4px 0">• 🖤 <b>${cName}本命星宿：</b>【${cC.nakObj.name} · 第${cC.pada}足】— ${cC.nakObj.trait}</div>
              <div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(99,102,241,.3)"><b>💞 星宿合盘核定：【${pairRel.name}】</b><br>${pairRel.desc}</div>
            ` : `
              <div>• <b>本命月亮落宿：</b>【${curC.nakObj.name} · 第 ${curC.pada} 足(Pada)】（守护星：${curC.nakObj.lord}）</div>
              <div style="margin-top:4px">• <b>星宿深层性格与情缘底色：</b>${curC.nakObj.trait}</div>
            `}
            <div style="margin-top:8px"><b>💍 二、${st.vedicSub==="d1"?"D1 恒星盘王瑜伽格局详批":"D9 九分盘（婚后真实待遇与灵魂底牌）详批"}：</b>${st.vedicSub==="d1"?"恒星黄道扣除岁差后，命主星与财帛宫、官禄宫形成强有力的『Dharma-Karmadhipati 王瑜伽』，世俗名利与贵人护持力极强。":"在印占中，D1看恋爱表象，D9九分盘看领证后的真实婚姻质量！本盘D9金星达『Vargottama（本命九分同座耀升）』且第12宫床第欢愉宫极旺——铁断婚后伴侣对你的宠溺度与生理迷恋度比热恋期还要翻倍升温！"}</div>
          </div>
          <b style="font-size:11.5px;display:block;margin-bottom:6px">⏳ Vimshottari Dasha（120年大运点击展开阶段断事）：</b>
          ${dashas.map((ds, idx) => `<div onclick="APP34.setField('selDashaIdx',${idx})" style="padding:8px 10px;border-radius:10px;margin-bottom:6px;cursor:pointer;border:1.5px solid ${st.selDashaIdx===idx?'#4F46E5':'rgba(148,163,184,.25)'}">
            <div class="p34-row"><b>${ds.lord}</b><span style="font-size:10px;color:#4F46E5;font-weight:800">${ds.span}</span></div>
            ${st.selDashaIdx===idx ? `<div style="font-size:11px;line-height:1.55;margin-top:5px;opacity:.9">${ds.detail}</div>` : ""}
          </div>`).join("")}
        </div>`;
    } else if (st.tab === "fortune") {
      const sc = 94 + (curC.seed % 6);
      const spanTitle = {day:"今日行运星象深度黄历",week:"本周七日能量全景详批",month:"本月宿命转折深度月报",year:"本年流年太岁与木星过境总纲"}[st.fortSpan];
      body = `
        <div class="p34-card">
          <div class="p34-subnav">
            ${[{k:"day",t:"今日详批"},{k:"week",t:"本周详批"},{k:"month",t:"本月详批"},{k:"year",t:"年度总纲"}].map(x=>`<div class="p34-sbtn ${st.fortSpan===x.k?'on':''}" onclick="APP34.setField('fortSpan','${x.k}')">${x.t}</div>`).join("")}
          </div>
          <div class="p34-row" style="padding:11px 13px;border-radius:12px;background:linear-gradient(135deg,#3B2F78,#6366F1);color:#FFF;margin-bottom:10px">
            <div><div style="font-size:11px;opacity:.85">${whoTitle} · ${curC.pDefs.at(0).signName}</div><b style="font-size:14px">${spanTitle}</b></div>
            <div style="font-size:28px;font-weight:900;color:#FDE047">${sc}<span style="font-size:12px">分</span></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;font-size:11.5px;margin-bottom:10px">
            <div style="padding:8px;border-radius:9px;background:rgba(244,63,94,.1)">💘 感情宠溺指数：<b>${Math.min(100,sc+2)}分</b></div>
            <div style="padding:8px;border-radius:9px;background:rgba(59,130,246,.1)">💼 事业掌控指数：<b>${sc-1}分</b></div>
            <div style="padding:8px;border-radius:9px;background:rgba(245,158,11,.12)">💰 正偏财爆发值：<b>${Math.min(100,sc+1)}分</b></div>
            <div style="padding:8px;border-radius:9px;background:rgba(16,185,129,.1)">🍀 锦鲤心想事成：<b>98分</b></div>
          </div>
          <div class="p34-essay">
            <div style="margin-bottom:7px"><b>🌌 1. 行运天象能量背景：</b>当前行运金星与本命木星精准呈120°黄金大三角吉相，同时月亮脱离空亡进入庙旺度数——迎来顺风顺水的高光主场周期。</div>
            <div style="margin-bottom:7px"><b>💞 2. 情感与关系分步详批：</b>在互动拉扯中，<b>${cName}</b>近期对你的关注度与占有欲明显攀升，表面或许还在维持克制体面，实则只要你主动递出一点甜头或撒个小娇，他的防线会瞬间全面失守。</div>
            <div><b>🕰️ 3. 黄金吉时与开运锦囊：</b>今日最佳吉时为【午时11:00-13:00】与【亥时21:00-23:00】；幸运色为<b>珍珠白/星云紫</b>，忌空腹饮冰、忌深夜自我内耗。</div>
          </div>
        </div>`;
    } else {
      const tCards = [
        {name:"☉ 太阳 (The Sun · 正位)",pos:"牌位一 · 当下能量全景",img:"阳光普照向日葵花园，孩童骑白马高举红旗",detail:"韦特大阿卡纳第19号极致吉牌！代表一切隐瞒、误解与阴霾都将在温暖耀眼的真相下消融。你本身就是对方移不开眼的唯一光源。"},
        {name:"👩‍❤️‍💋‍👨 恋人 (The Lovers · 正位)",pos:"牌位二 · 深层情感羁绊",img:"天使拉斐尔在云端祝福伊甸园中四目相对的男女",detail:"跨越世俗权衡后的笃定唯一选择！这张牌直指灵肉合一的顶级吸引力——对方在清醒衡量一切之后，依然排除万难坚定选择走向你。"},
        {name:"🎡 命运之轮 (Wheel of Fortune)",pos:"牌位三 · 近期宿命转机",img:"四圣兽守护旋转的金色天命罗盘，吉运拾级而上",detail:"宿命齿轮已经咔哒一声扣紧加速！近期一次看似偶然的见面、一条深夜消息或一张门票，将成为让关系突飞猛进的关键催化剂！"}
      ];
      body = `
        <div class="p34-card">
          <b style="font-size:12.5px;display:block;margin-bottom:6px">🎲 测测王牌 · 占星骰子深度解惑（行星×星座×宫位三合一断事）：</b>
          ${st.diceRes ? `<div class="p34-essay" style="margin-bottom:9px">
            <div style="font-size:13px;font-weight:900;color:#E11D48;margin-bottom:5px">🎯 骰子落点：【${st.diceRes.p.n}】×【${st.diceRes.zName}】×【${st.diceRes.h.h}】</div>
            <div><b>• 核心能量星（${st.diceRes.p.n}）：</b>${st.diceRes.p.m}。</div>
            <div style="margin:4px 0"><b>• 表现姿态（${st.diceRes.zName}）：</b>${st.diceRes.zTrait}。</div>
            <div><b>• 现实应验宫位：</b>${st.diceRes.h.d}。综合断语：此事吉兆显著，顺从本心推进必获超预期圆满回响！</div>
          </div>` : ""}
          <button class="p34-btn" onclick="APP34.rollAstroDice()" style="width:100%;padding:10px;background:#4F46E5;color:#FFF">🎲 心中默念所问之事 · 投掷三枚占星骰子</button>
        </div>
        <div class="p34-card">
          <b style="font-size:12.5px;display:block;margin-bottom:7px">🃏 韦特塔罗深度圣三角牌阵（点击卡牌翻开完整牌意解析）：</b>
          ${tCards.map((c, i) => `<div onclick="APP34.flipTarot(${i})" style="padding:11px;border-radius:12px;margin-bottom:8px;cursor:pointer;background:${st.flipped[i]?'rgba(99,102,241,.08)':'#312566'};color:${st.flipped[i]?'inherit':'#FFF'};border:1.5px solid #6366F1">
            ${st.flipped[i] ? `<div style="font-size:10.5px;color:#4F46E5;font-weight:800">${c.pos}</div><div style="font-size:13px;font-weight:900;color:#E11D48;margin:3px 0">${c.name}</div><div style="font-size:10.5px;opacity:.75;margin-bottom:4px">🎨 牌面意象：${c.img}</div><div style="font-size:11.5px;line-height:1.6">${c.detail}</div>` : `<div class="p34-row"><span>✡️ <b>${c.pos}</b></span><span style="font-size:10.5px;color:#FDE047">点击翻牌精解 ▸</span></div>`}
          </div>`).join("")}
        </div>
        <div class="p34-card">
          <b style="font-size:12.5px;display:block;margin-bottom:6px">💬 测测看盘问答小组（键盘输入流畅不收起 · 金V看盘师长评断事）：</b>
          <div style="display:flex;gap:6px;margin-bottom:9px">
            <input type="text" class="p34-inp" value="${st.postDraft}" oninput="APP34.silentPostInput(this.value)" placeholder="挂上当前星盘/八字向测测金V老师提问...">
            <button class="p34-btn" onclick="APP34.submitPost()" style="background:#EC4899;color:#FFF">发盘求断</button>
          </div>
          ${st.posts.map(p => `<div style="padding:10px;border-radius:11px;background:rgba(148,163,184,.09);margin-bottom:8px;font-size:11.5px;line-height:1.6">
            <div class="p34-row"><b>🎭 ${p.user}</b><span style="color:#6366F1;font-weight:800">#${p.tag}</span></div>
            <div style="margin:5px 0;font-weight:700">${p.q}</div>
            <div style="padding:8px 10px;border-radius:9px;background:rgba(99,102,241,.1)">${p.a}</div>
          </div>`).join("")}
        </div>`;
    }

    P.stage().innerHTML = `<style>${css}</style>
      <div class="p34-wrap ${st.dark?'p34-dark':'p34-light'}">
        <div class="p34-top">
          <div class="p34-row">
            <span style="font-size:12.5px;font-weight:900">🔮 测测 CECE PRO · 万字深度释义专业版</span>
            <div style="display:flex;gap:5px">
              <button onclick="APP34.toggleEdit()" style="padding:3px 8px;border-radius:99px;border:1px solid #FDE047;background:rgba(253,224,71,.15);color:#FDE047;font-size:10px;font-weight:800;cursor:pointer">📅改生辰</button>
              <button onclick="APP34.toggleSkin()" style="padding:3px 8px;border-radius:99px;border:1px solid rgba(255,255,255,.4);background:transparent;color:#FFF;font-size:10px;cursor:pointer">${st.dark?"☀️浅色":"🌙深空"}</button>
            </div>
          </div>
          <div class="p34-who">
            <div class="p34-wbtn ${st.target==='me'?'on':''}" onclick="APP34.setTarget('me')">🦢 我的个人盘</div>
            <div class="p34-wbtn ${st.target==='him'?'on':''}" onclick="APP34.setTarget('him')">🖤 ${cName}个人盘</div>
            <div class="p34-wbtn ${st.target==='pair'?'on':''}" onclick="APP34.setTarget('pair')">💞 双人比较合盘</div>
          </div>
        </div>
        ${editorHtml}
        <div class="p34-nav">
          <div class="p34-nbtn ${st.tab==='astro'?'on':''}" onclick="APP34.setTab('astro')">🌌 专业星盘</div>
          <div class="p34-nbtn ${st.tab==='bazi'?'on':''}" onclick="APP34.setTab('bazi')">☯️ 八字/K线</div>
          <div class="p34-nbtn ${st.tab==='ziwei'?'on':''}" onclick="APP34.setTab('ziwei')">🏛️ 紫微斗数</div>
          <div class="p34-nbtn ${st.tab==='vedic'?'on':''}" onclick="APP34.setTab('vedic')">🕉️ 印度占星</div>
          <div class="p34-nbtn ${st.tab==='fortune'?'on':''}" onclick="APP34.setTab('fortune')">📅 深度运势</div>
          <div class="p34-nbtn ${st.tab==='community'?'on':''}" onclick="APP34.setTab('community')">🎲 骰子/塔罗</div>
        </div>
        ${body}
        <button class="p34-btn" onclick="APP34.syncReport(st.tab)" style="width:100%;padding:10px;background:linear-gradient(135deg,#252B5C,#4F46E5);color:#FFF">📲 将当前【${whoTitle}】深度命理解读同步至底部剧情回执</button>
      </div>`;
  }
  window.__PRISM_RERENDER = draw;
  draw();
};
