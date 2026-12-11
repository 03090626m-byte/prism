window.PRISM_PRO = window.PRISM_PRO || {};

/* ==================== 终端 05：INS Vision 视觉快拍画廊完全体 ==================== */
window.PRISM_PRO[5] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const cHandle = D.charHandle || "private.archive_him", uHandle = D.userHandle || "daily.muse_me";
  const cLocBase = (D.charCity || "私人领地").split("·").at(0).trim();
  const uLocBase = (D.userCity || "温馨居所").split("·").at(0).trim();

  const NOTES = (Array.isArray(D.notesBar) && D.notesBar.length) ? D.notesBar.map((n, i) => ({
    id: i + 1, who: n.who || (i === 0 ? "char" : "npc"), user: n.user || (n.who === "char" ? cName : "好友"),
    note: n.note || n.t || "💭 正在想某人…",
    reply: n.reply || (n.who === "char" ? `你戳了戳 ${cName} 的状态气泡，他秒发私信：“抓到你查岗了，乖乖等我过来。”` : `已回应「${n.user || "好友"}」的想法气泡！`)
  })) : [
    { id: 1, who: "char", user: cName, note: `💭 刚忙完，在翻 @${uHandle} 的照片…`, reply: `你戳了戳 ${cName} 的状态气泡，他立刻发来私信：“抓到你查岗了，乖乖等我。”` },
    { id: 2, who: "user", user: uName, note: "✨ 心情超好的一天~", reply: `更新了你的今日状态气泡，${cName} 第一时间点了个赞。` },
    { id: 3, who: "npc", user: "共同死党", note: "🍋 又被某人暗戳戳秀了一脸恩爱", reply: "死党秒回你：管管你家那位吧，今天炫耀八百遍了！" },
    { id: 4, who: "npc", user: "头号闺蜜", note: "💎 坐等收你们的好消息！", reply: "闺蜜秒回：宝你最近气色绝美，被宠得太好啦！" }
  ];

  const STORIES = (Array.isArray(D.stories) && D.stories.length) ? D.stories.map((s, i) => ({
    id: i + 1, isChar: !!s.isChar, green: s.green !== undefined ? !!s.green : !!s.isChar,
    user: s.user || (s.isChar ? `${cName} (密友仅你可见)` : "好友动态"),
    tag: s.tag || (s.green || s.isChar ? "🟢 密友专属 · Close Friends" : "✨ 24h 限时快拍"),
    slides: (Array.isArray(s.slides) && s.slides.length) ? s.slides : [s.desc || s.text || "📸 限时快拍画面"]
  })) : [
    {
      id: 1, isChar: true, green: true, user: `${cName} (密友仅你可见)`, tag: "🟢 密友专属 · Close Friends",
      slides: [
        `🟢 [密友绿环快拍 1/3 · 仅${uName}可见]\n昏暗柔和的光线下，他修长手指勾着你落下的随身丝巾，配文：\n「落在我这儿了，正好当今晚登门找你的借口。」`,
        `🟢 [密友绿环快拍 2/3 · 仅${uName}可见]\n书桌旁摆着你上次随手留下的小物件与双人合照，配文：\n「走神第12次。手头的事一结束就过来抱你。」`,
        `🟢 [密友绿环快拍 3/3 · 仅${uName}可见]\n床头刚换好的一整束新鲜花束与温热饮品，配文：\n「全都按你喜欢的温度备好了，快回来。」`
      ]
    },
    {
      id: 2, isChar: false, green: false, user: `${uName} (${uHandle})`, tag: "✨ 我的24h日常快拍",
      slides: [
        `📸 [日常快拍 1/2]\n${uLocBase}窗边的温柔光影，无名指与腕间的细节闪闪发光 ✦`,
        `📸 [日常快拍 2/2]\n某人怕我累着，永远提前备好最软的靠垫和温热甜饮~`
      ]
    },
    {
      id: 3, isChar: false, green: false, user: "圈内死党", tag: "🍷 聚会前线快拍",
      slides: [
        `🍷 [聚会抓拍]\n空荡荡的主位——${cName} 坐了不到五分钟，接了个电话就嘴角上扬飞奔回去陪心上人了！`
      ]
    },
    {
      id: 4, isChar: false, green: false, user: "时尚生活志", tag: "💎 焦点快拍",
      slides: [
        `💎 [高光时刻]\n本场最登对同框剪影：@${uHandle} 与 @${cHandle} 氛围感直接封神！`
      ]
    }
  ];

  const DEFAULT_POSTS = [
    {
      id: 101, isChar: true, user: cHandle, name: cName, loc: cLocBase + " · 专属私享时刻", time: "15分钟前",
      likes: 84200, liked: false, saved: true, bg: "linear-gradient(135deg,#1E1B4B,#311042)",
      slides: [
        `📸 [Slide 1/3 · 胶片抓拍] 暮色微醺，${uName} 回头浅笑的侧影，肩头严严实实披着 ${cName} 的深色外套。`,
        `📸 [Slide 2/3 · 局部微距] 两只十指紧扣的手交叠在一起，指节分明与纤细白皙形成极致体型差。`,
        `📸 [Slide 3/3 · 背影剪影] 他低头替你拢起被夜风吹乱的耳边碎发，目光专注得近乎虔诚。`
      ],
      tags: [{ x: 22, y: 38, t: `@${uHandle} (唯一偏爱 ❤️)` }, { x: 52, y: 68, t: "💍 专属定情信物" }],
      cap: `My only harbor, tonight and forever. @${uHandle} ✦`,
      cmts: [
        { u: uHandle, t: "第二张什么时候偷拍的呀，我都没发现~" },
        { u: cHandle, isChar: true, t: `回复 @${uHandle}：从见到你的第一秒起，镜头和视线就没离开过你。` },
        { u: "bestie_friend (闺蜜)", t: "点开图片隐藏标签直接甜晕我了！！『唯一偏爱』是什么神仙告白！" },
        { u: "bro_squad (死党)", t: "万年私密号终于发帖了，一发就是暴击全场的九级狗粮！！" },
        { u: "visual_daily", t: "这组胶片氛围感绝了，体型差和眼神拉丝完全是电影海报级别！" },
        { u: "sweet_radar", t: "建议直接把账号名字改成专属摄影师算了，太宠了吧！" }
      ]
    },
    {
      id: 102, isChar: false, user: uHandle, name: uName, loc: uLocBase, time: "42分钟前",
      likes: 56500, liked: true, saved: true, bg: "linear-gradient(135deg,#4C1D95,#831843)",
      slides: [
        `📸 [Slide 1/2 · 日常一角] 桌案旁放着一碗挑干净所有忌口配料的温热甜汤与手写便签。`,
        `📸 [Slide 2/2 · 对镜自拍] 偷穿某人宽大的定制衬衫窝在沙发里，衣摆松松垮垮遮住膝头。`
      ],
      tags: [{ x: 30, y: 52, t: `@${cHandle} (专属投喂官兼衬衫主人)` }],
      cap: "深夜的投喂福利，借穿某人的大衬衫刚刚好~ 🥣👔",
      cmts: [
        { u: cHandle, isChar: true, t: "第二张只准设密友可见……别动，我现在过来抓人了。" },
        { u: "bestie_friend (闺蜜)", t: "哈哈哈哈某位醋王坐不住了！宝你今晚要被抓进怀里好好审问了！" },
        { u: "style_muse", t: "宽大男友衬衫配长发太纯欲了，谁看谁迷糊啊！" },
        { u: "bro_squad (死党)", t: "怪不得他刚才聊到一半突然起身走人，原来是赶回去抓小猫了😂" },
        { u: "night_owl", t: "连夜宵都是亲自挑净配料端到桌边的，细节控满分！" },
        { u: "cp_collector", t: "这就是传说中的顶级生理性喜欢吧，锁死！" }
      ]
    },
    {
      id: 103, isChar: true, user: cHandle, name: cName, loc: cLocBase + " · 私密收藏室", time: "3小时前",
      likes: 72000, liked: false, saved: false, bg: "linear-gradient(135deg,#064E3B,#1E3A8A)",
      slides: [
        `📸 [Slide 1/2 · 满室繁花] 专门为你布置好的私享空间，铺满了当季最新鲜的花材与暖光灯串。`,
        `📸 [Slide 2/2 · 专属铭牌] 定制礼匣内壁镌刻着只属于你们两人的姓名缩写与纪念日。`
      ],
      tags: [{ x: 38, y: 48, t: `👑 唯一女主人 @${uHandle}` }],
      cap: "Everything I build carries your name. 🌹✨",
      cmts: [
        { u: uHandle, t: "原来你最近神神秘秘准备的惊喜就是这个？！" },
        { u: cHandle, isChar: true, t: `回复 @${uHandle}：蓄谋已久，只等我家小朋友亲自过来验收。` },
        { u: "bestie_friend (闺蜜)", t: "天呐蓄谋已久的浪漫最为致命！！太会宠了吧！" },
        { u: "luxury_archive", t: "把所有的偏爱都刻进细节里，慕了慕了！" },
        { u: "bro_squad (死党)", t: "为了盯这个惊喜他亲自改了八版方案，心服口服。" },
        { u: "amour_note", t: "眼泪流进嘴里变成柠檬汁了，祝久久！" }
      ]
    },
    {
      id: 104, isChar: true, user: cHandle, name: cName, loc: cLocBase + " · 书房休息榻", time: "昨天",
      likes: 64800, liked: true, saved: true, bg: "linear-gradient(135deg,#0F172A,#334155)",
      slides: [
        `📸 [Slide 1/2 · 案头一角] 严肃厚重的文件正中央，端端正正摆着你随手送他的小挂件。`,
        `📸 [Slide 2/2 · 沙发抓拍] 休息榻上盖着他宽大的外套，露出一小截熟睡的发丝。`
      ],
      tags: [{ x: 35, y: 60, t: `💤 陪班小懒猫 @${uHandle}` }],
      cap: "All afternoon schedules muted while she naps beside me. 🤫🤍",
      cmts: [
        { u: uHandle, t: "明明是你非要拉我在旁边陪你的，还偷拍我睡觉！" },
        { u: cHandle, isChar: true, t: `回复 @${uHandle}：没露正脸，你的睡颜我锁在加密相册里独享。` },
        { u: "assistant_lin", t: "作证！全员已开启绝对静音模式，生怕吵醒您分毫！" },
        { u: "bro_squad (死党)", t: "一小时见不到人都心慌的黏人精实锤了！" },
        { u: "sweet_overload", t: "表面冷峻克制，私下把人揣在身边宠，太好磕了！" },
        { u: "lemon_club", t: "今天也是为绝美爱情流泪的一天！" }
      ]
    },
    {
      id: 105, isChar: false, user: uHandle, name: uName, loc: uLocBase + " · 雨夜街角", time: "2天前",
      likes: 69100, liked: false, saved: true, bg: "linear-gradient(135deg,#312E81,#1E1B4B)",
      slides: [
        `📸 [雨夜记录] 倾盆夜雨里完全倾向我这一侧的大黑伞，和某人湿了半边却依旧滚烫的肩膀。`
      ],
      tags: [{ x: 42, y: 46, t: `☔ 永远替我挡风遮雨的 @${cHandle}` }],
      cap: "伞面倾斜90度的安全感，手心一直是暖的 ☔🖤",
      cmts: [
        { u: cHandle, isChar: true, t: "你的鞋不能沾水。我淋点雨回你怀里暖一暖就好了。" },
        { u: "bestie_friend (闺蜜)", t: "『回你怀里暖一暖就好了』！！这是什么满级茶艺情话哈哈哈！" },
        { u: "street_snap", t: "爱不爱一个人看雨伞倾斜的角度就知道了，封神！" },
        { u: "cp_fan_01", t: "双向奔赴的细节真的戳死人了！" },
        { u: "night_poet", t: "风雨他挡，你只管安心被偏爱。" },
        { u: "bro_squad (死党)", t: "男德班满分毕业代表！" }
      ]
    }
  ];

  const POSTS = (Array.isArray(D.posts) && D.posts.length >= 4) ? D.posts.map((p, idx) => ({
    id: idx + 101,
    isChar: !!(p.isChar || p.who === "char"),
    user: p.user || (p.isChar ? cHandle : uHandle),
    name: p.name || p.user || (p.isChar ? cName : uName),
    loc: p.loc || cLocBase,
    time: p.time || "刚刚",
    likes: Number(p.likes || p.lk) || (52000 + idx * 8400),
    liked: !!p.liked,
    saved: !!p.saved,
    bg: p.bg || DEFAULT_POSTS.at(idx % DEFAULT_POSTS.length).bg,
    slides: (Array.isArray(p.slides) && p.slides.length) ? p.slides : [p.scene || p.text || p.cap || "📸 视觉动态画面"],
    tags: (Array.isArray(p.tags) && p.tags.length) ? p.tags : [{ x: 32, y: 48, t: `@${p.isChar ? uHandle : cHandle} ❤️` }],
    cap: p.cap || p.text || p.desc || "Special moment ✦",
    cmts: (Array.isArray(p.cmts || p.comments) && (p.cmts || p.comments).length >= 5)
      ? (p.cmts || p.comments).map(c => ({ u: c.u || c.user || "好友", isChar: !!c.isChar, t: c.t || c.txt || c.text || "❤️❤️" }))
      : DEFAULT_POSTS.at(idx % DEFAULT_POSTS.length).cmts
  })) : DEFAULT_POSTS;

  const REELS = (Array.isArray(D.reels) && D.reels.length) ? D.reels.map((r, i) => ({
    id: 201 + i, user: r.user || cHandle, views: r.views || "2.4M",
    likes: parseInt(String(r.likes || 280000).replace(/[^0-9]/g, ""), 10) || 285000,
    liked: !!r.liked, music: r.music || "🎵 Original Ambient BGM", desc: r.desc || r.text || "📹 高赞短视频画面"
  })) : [
    { id: 201, user: cHandle, views: "3.8M", likes: 428000, liked: false, music: "🎵 Young and Beautiful - Slowed", desc: `📹 [Reels 15s高赞慢镜] 夜雨街头车门推开，${cName} 撑着黑伞快步下车，伞面100%倾向跑向他的 ${uName}，自己半边肩头湿透，却单手稳稳将你托抱进副驾，低头吻了吻你的发顶。` },
    { id: 202, user: uHandle, views: "2.1M", likes: 285000, liked: true, music: "🎵 慵懒午后爵士曲", desc: `📹 [Reels 12s日常Vlog] 你在桌前专心忙手头的事，镜头一转，身后的 ${cName} 正挽着衬衫袖口，耐心地替你剥好一整碟鲜果推到手边。` },
    { id: 203, user: "vogue_spotlight", views: "2.9M", likes: 356000, liked: false, music: "🎵 晚宴弦乐四重奏", desc: `📹 [Reels 名场面直拍] 有人试图上前搭话，${cName} 不动声色上前一步揽紧你的腰挡在身后，对外眼神凌厉护短，低头看你时却一秒化为温柔春水。` },
    { id: 204, user: "friend_cam", views: "1.6M", likes: 194000, liked: false, music: "🎵 反差感卡点 BGM", desc: `📹 [Reels 死党抓拍实录] 前一秒还在冷脸谈正事的人，手机一亮看到 ${uName} 发来消息，嗓音瞬间降八度温柔低哄：“乖，想吃什么？我现在带回去喂你。”` }
  ];

  const GRID9 = (Array.isArray(D.grid9) && D.grid9.length === 9) ? D.grid9.map((g, i) => ({
    id: i + 1, em: g.em || "📸", tit: g.tit || g.title || ("典藏瞬间 #" + (i + 1)), date: g.date || "珍藏记忆", desc: g.desc || g.tit || "专属心动高光档案"
  })) : [
    { id: 1, em: "💍", tit: "专属定情信物", date: "珍藏 #01", desc: `${cName} 亲手为你戴上的专属信物，内壁镌刻着只属于你们两人的私密印记。` },
    { id: 2, em: "🌅", tit: "落日暮色同框", date: "珍藏 #02", desc: "漫天晚霞下十指紧扣的剪影，他在风口替你挡了整整一小时晚风。" },
    { id: 3, em: "🌹", tit: "蓄谋已久的花海", date: "珍藏 #03", desc: `他背着你悄悄筹备多时的浪漫领地，每一处细节都冠着 ${uName} 的名字。` },
    { id: 4, em: "👔", tit: "偷穿他的白衬衫", date: "珍藏 #04", desc: "偷穿他宽大衬衫的对镜抓拍，被他发现后霸道宣布只准穿给他一个人看。" },
    { id: 5, em: "🍲", tit: "挑净忌口的夜宵", date: "珍藏 #05", desc: "他挽起袖口亲自下厨，把你所有不爱吃的配料一丝不苟全部挑干净。" },
    { id: 6, em: "☔", tit: "雨夜倾斜的黑伞", date: "珍藏 #06", desc: "大雨里永远100%罩在你头顶的伞，上车第一件事是用掌心捂暖你的手。" },
    { id: 7, em: "🍓", tit: "贴身捂热的甜饮", date: "珍藏 #07", desc: "怕你喝凉的伤胃，被他揣在贴身大衣内袋里用胸膛体温捂热的饮品。" },
    { id: 8, em: "✍️", tit: "深夜环腰相伴", date: "珍藏 #08", desc: "推掉一切应酬留在灯下，从背后把你圈进怀里安安静静陪着你。" },
    { id: 9, em: "🔒", tit: "从不离身的羁绊", date: "珍藏 #09", desc: "你送他的小物件被他贴身戴在腕间，无论出席多重要的场合从未摘下。" }
  ];

  const DMS = (Array.isArray(D.dms) && D.dms.length) ? D.dms.map((m, i) => ({
    id: i + 1, from: (m.from === "me" || m.who === "me" || m.who === "user") ? "me" : "char",
    time: m.time || "刚刚", txt: m.txt || m.t || m.text || m.msg || "…", rep: m.rep || ""
  })) : [
    { id: 1, from: "char", time: "23:48", txt: "刚看到你更新的照片了。这么好看，害得我现在就想立刻瞬移到你面前。" },
    { id: 2, from: "me", time: "23:50", txt: "某人不是说今晚忙正事不准分心嘛~" },
    { id: 3, from: "char", time: "23:52", txt: "面对你哪有什么定力可言？手头的事已经全部推掉了，正在往你那边赶。", rep: "❤️" },
    { id: 4, from: "char", time: "23:55", txt: "对了，我刚发了3条绿环密友快拍，只设了你一个人可见，点顶部我的头像看看。" },
    { id: 5, from: "me", time: "23:56", txt: "看到啦！原来落下的东西是被你故意扣留当借口的！" },
    { id: 6, from: "char", time: "23:58", txt: "嗯，人证物证都在我手里。乖乖等我，马上推门进来抱你。", rep: "🔥" }
  ];

  const st = { dark: false, tab: "feed", tagsOpen: {}, slideIdx: {}, heartPop: null, storyOpen: null, storyStep: 0, storyReply: "", gridPick: 0, cmtDrafts: {}, dmDraft: "" };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.ig5-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:10px 11px 92px;box-sizing:border-box;transition:all .25s}
.ig5-light{background:#FAFAFA;color:#18181B}.ig5-dark{background:#090A0F;color:#F4F4F5}
.ig5-top{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:14px;margin-bottom:8px;background:linear-gradient(135deg,#833AB4,#FD1D1D,#FCB045);color:#FFF}
.ig5-notes{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:9px}
.ig5-ncard{padding:7px 6px;border-radius:12px;font-size:10px;line-height:1.35;cursor:pointer;border:1px solid rgba(148,163,184,.28)}
.ig5-light .ig5-ncard{background:#FFF}.ig5-dark .ig5-ncard{background:#141722}
.ig5-stories{display:flex;gap:12px;overflow-x:auto;padding:4px 2px 10px;margin-bottom:8px;border-bottom:1px solid rgba(148,163,184,.2)}
.ig5-stitem{display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;flex-shrink:0}
.ig5-ring{width:56px;height:56px;border-radius:50%;padding:2.5px;background:linear-gradient(45deg,#F09433,#E6683C,#DC2743,#CC2366,#BC1888)}
.ig5-ring.grn{background:linear-gradient(135deg,#10B981,#059669)!important;box-shadow:0 0 12px rgba(16,185,129,.45)}
.ig5-rin{width:100%;height:100%;border-radius:50%;background:#18181B;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;border:2px solid #FFF}
.ig5-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}
.ig5-nbtn{padding:8px 4px;border-radius:10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;border:1px solid rgba(148,163,184,.28)}
.ig5-light .ig5-nbtn{background:#FFF;color:#3F3F46}.ig5-dark .ig5-nbtn{background:#141722;color:#D4D4D8}
.ig5-nbtn.on{background:linear-gradient(135deg,#E1306C,#833AB4)!important;color:#FFF!important;border-color:transparent!important}
.ig5-card{border-radius:16px;overflow:hidden;margin-bottom:12px}
.ig5-light .ig5-card{background:#FFF;border:1px solid #E4E4E7;box-shadow:0 3px 10px rgba(0,0,0,.03)}
.ig5-dark .ig5-card{background:#12151F;border:1px solid #27272A}
.ig5-stage{position:relative;min-height:190px;padding:18px 16px;color:#FFF;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;user-select:none}
.ig5-tag{position:absolute;background:rgba(0,0,0,.82);color:#FFF;padding:4px 9px;border-radius:8px;font-size:10.5px;font-weight:800;border:1px solid rgba(255,255,255,.35)}
.ig5-grid9{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
.ig5-gcell{aspect-ratio:1/1;border-radius:12px;padding:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;cursor:pointer;border:2px solid transparent}
.ig5-light .ig5-gcell{background:#F4F4F5}.ig5-dark .ig5-gcell{background:#181B28}
.ig5-gcell.on{border-color:#E1306C;background:rgba(225,48,108,.12)!important}
.ig5-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.4);font-size:12px;outline:none;background:#FFF;color:#111}
.ig5-dark .ig5-inp{background:#090A0F;color:#F4F4F5;border-color:#3F3F46}
.ig5-btn{padding:8px 12px;border-radius:9px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP05 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;P.vibrate(12);draw();},
    tapNote(id){
      const n = NOTES.find(x => x.id === id); if (!n) return;
      P.vibrate(18); P.playTone(760,"sine",0.05,0.04); P.toast("💭 " + n.reply);
      P.log(`在INS点击了「${n.user}」的顶部状态气泡：【${n.note}】`);
    },
    openStory(id){
      st.storyOpen = id; st.storyStep = 0; P.vibrate(20); P.playTrack("synth");
      const s = STORIES.find(x => x.id === id);
      if (s) P.log(`点开浏览了「${s.user}」的24h限时快拍（${s.tag}）`);
      draw();
    },
    stepStory(dir){
      const s = STORIES.find(x => x.id === st.storyOpen); if (!s) return;
      const next = st.storyStep + dir;
      if (next < 0) st.storyStep = 0; else if (next >= s.slides.length) st.storyOpen = null; else st.storyStep = next;
      P.vibrate(12); draw();
    },
    closeStory(){ st.storyOpen = null; draw(); },
    likeStory(){
      const s = STORIES.find(x => x.id === st.storyOpen);
      P.vibrate(25); P.burst("❤️","rise",12);
      P.toast(`❤️ 已给 ${s ? s.user : cName} 的快拍发送爱心共振！`);
      P.log(`给「${s ? s.user : cName}」的密友快拍点了红心`);
    },
    silentStoryInp(v){ st.storyReply = v; },
    sendStoryReply(){
      const v = (st.storyReply || "").trim(); if (!v) { P.toast("请先输入快拍回复"); return; }
      const s = STORIES.find(x => x.id === st.storyOpen);
      DMS.push({ id: Date.now(), from: "me", time: "刚刚", txt: `[回复快拍] ${v}` });
      DMS.push({ id: Date.now()+1, from: "char", time: "刚刚", txt: `看到你回我密友快拍了：“${v}”——专门拍给你一个人看的，等我过来兑现。`, rep: "❤️" });
      st.storyReply = ""; st.storyOpen = null; st.tab = "dm";
      P.vibrate(28); P.playTrack("clink"); P.toast("✈️ 已回复快拍并转入 DM 私信箱！");
      P.log(`回复了「${s ? s.user : cName}」的密友快拍：“${v}”，收到他的私信秒回`); draw();
    },
    stepSlide(pid, dir){
      const p = POSTS.find(x => x.id === pid); if (!p) return;
      st.slideIdx[pid] = ((st.slideIdx[pid] || 0) + dir + p.slides.length) % p.slides.length;
      P.vibrate(10); draw();
    },
    togTags(pid){
      st.tagsOpen[pid] = !(st.tagsOpen[pid] !== undefined ? st.tagsOpen[pid] : true);
      P.vibrate(14); draw();
    },
    likePost(pid, forceLike){
      const p = POSTS.find(x => x.id === pid); if (!p) return;
      if (forceLike && p.liked) { st.heartPop = pid; P.vibrate(20); P.burst("❤️","rise",10); draw(); setTimeout(() => { st.heartPop = null; draw(); }, 700); return; }
      p.liked = forceLike ? true : !p.liked;
      p.likes += p.liked ? 1 : -1;
      if (p.liked) {
        st.heartPop = pid; P.vibrate(22); P.burst("❤️","rise",10);
        P.toast(`❤️ 点赞成功！当前 ${p.likes.toLocaleString()} 赞`);
        P.log(`在INS给「${p.name}」的动态点了红心（赞数+1升至${p.likes}）`);
        setTimeout(() => { st.heartPop = null; draw(); }, 700);
      }
      draw();
    },
    savePost(pid){
      const p = POSTS.find(x => x.id === pid); if (!p) return;
      p.saved = !p.saved; P.vibrate(15); P.toast(p.saved ? "🔖 已收入私密收藏夹！" : "已移出收藏夹"); draw();
    },
    silentCmt(pid, val){ st.cmtDrafts[pid] = val; },
    sendCmt(pid){
      const v = (st.cmtDrafts[pid] || "").trim(); if (!v) { P.toast("请先输入评论内容"); return; }
      const p = POSTS.find(x => x.id === pid); if (!p) return;
      p.cmts.push({ u: uHandle, t: v });
      p.cmts.push({ u: cHandle, isChar: true, t: `回复 @${uHandle}：抓到你来评论了，乖乖等我过来抱你。` });
      st.cmtDrafts[pid] = ""; P.vibrate(25); P.playTrack("clink"); P.burst("💬","rise",10);
      P.toast("✨ 评论已发布！他 1 秒跟评回复了你！");
      P.log(`在INS动态下评论：“${v}”，收到${cName}秒回`); draw();
    },
    likeReel(rid){
      const r = REELS.find(x => x.id === rid); if (!r) return;
      r.liked = !r.liked; r.likes += r.liked ? 1 : -1; P.vibrate(18);
      if (r.liked) { P.burst("🔥","rise",10); P.toast(`❤️ Reels 点赞 +1（${r.likes.toLocaleString()}）！`); P.log(`给INS短视频点了赞`); }
      draw();
    },
    pickGrid(idx){ st.gridPick = idx; P.vibrate(15); draw(); },
    silentDm(v){ st.dmDraft = v; },
    sendDm(){
      const v = (st.dmDraft || "").trim(); if (!v) { P.toast("请先输入私信内容"); return; }
      DMS.push({ id: Date.now(), from: "me", time: "刚刚", txt: v });
      DMS.push({ id: Date.now()+1, from: "char", time: "刚刚", txt: `（秒回 Seen）听见了，“${v}”——等我过来当面抱紧你兑现。`, rep: "❤️" });
      st.dmDraft = ""; P.vibrate(28); P.playTrack("clink"); P.burst("✈️","rise",10);
      P.toast("✈️ 私信已送达，他秒回并给你的消息双击点了❤️！");
      P.log(`在INS私信发给${cName}：“${v}”，收到他的秒回`); draw();
    }
  };

  function draw() {
    P.stage().style.background = st.dark ? "#090A0F" : "#FAFAFA";
    const curStory = STORIES.find(x => x.id === st.storyOpen);
    let mainBody = "";
    if (st.tab === "feed") {
      mainBody = POSTS.map(p => {
        const sIdx = (st.slideIdx[p.id] || 0) % p.slides.length;
        const showTags = (st.tagsOpen[p.id] !== undefined) ? st.tagsOpen[p.id] : true;
        return `<div class="ig5-card">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px">
            <div><div style="font-size:12.5px;font-weight:900">${p.isChar?"🖤":"🦢"} ${p.user} <span style="color:#3897F0">✔</span></div><div style="font-size:10px;opacity:.68">📍 ${p.loc}</div></div>
            <span style="font-size:10.5px;opacity:.65">${p.time}</span>
          </div>
          <div class="ig5-stage" style="background:${p.bg}" ondblclick="APP05.likePost(${p.id},true)" onclick="APP05.togTags(${p.id})">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="background:rgba(0,0,0,.55);padding:3px 9px;border-radius:99px;font-size:10px;font-weight:800">📷 ${sIdx+1} / ${p.slides.length}</span>
              <span style="background:rgba(0,0,0,.55);padding:3px 9px;border-radius:99px;font-size:10px;font-weight:800">🏷️ ${showTags?"隐藏标签":"显示@标签"}</span>
            </div>
            <div style="font-size:12.5px;line-height:1.6;font-weight:700;margin:18px 0;text-shadow:0 2px 6px rgba(0,0,0,.6)">${p.slides.at(sIdx)}</div>
            ${showTags ? (p.tags||[]).map(tg => `<span class="ig5-tag" style="left:${tg.x||30}%;top:${tg.y||50}%">${tg.t}</span>`).join("") : ""}
            ${st.heartPop===p.id ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:64px;pointer-events:none">❤️</div>` : ""}
            ${p.slides.length > 1 ? `<div style="display:flex;justify-content:space-between;align-items:center" onclick="event.stopPropagation()">
              <button onclick="APP05.stepSlide(${p.id},-1)" style="padding:4px 10px;border-radius:8px;border:none;background:rgba(255,255,255,.22);color:#FFF;font-weight:900;cursor:pointer">◀ 上一张</button>
              <button onclick="APP05.stepSlide(${p.id},1)" style="padding:4px 10px;border-radius:8px;border:none;background:rgba(255,255,255,.22);color:#FFF;font-weight:900;cursor:pointer">下一张 ▶</button>
            </div>` : `<div></div>`}
          </div>
          <div style="padding:11px 12px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px">
              <div style="display:flex;gap:8px;align-items:center">
                <button onclick="APP05.likePost(${p.id},false)" style="padding:5px 11px;border-radius:99px;border:1px solid ${p.liked?'#E1306C':'rgba(148,163,184,.35)'};background:${p.liked?'rgba(225,48,108,.12)':'transparent'};color:${p.liked?'#E1306C':'inherit'};font-size:11.5px;font-weight:900;cursor:pointer">${p.liked?"❤️ 已赞":"🤍 点赞"} ${p.likes.toLocaleString()}</button>
                <button onclick="APP05.togTags(${p.id})" style="padding:5px 10px;border-radius:99px;border:1px solid rgba(148,163,184,.35);background:transparent;color:inherit;font-size:11px;font-weight:800;cursor:pointer">🏷️ 圈人标签</button>
              </div>
              <button onclick="APP05.savePost(${p.id})" style="padding:5px 10px;border-radius:99px;border:1px solid ${p.saved?'#833AB4':'rgba(148,163,184,.35)'};background:${p.saved?'rgba(131,58,180,.14)':'transparent'};color:${p.saved?'#C084FC':'inherit'};font-size:11px;font-weight:800;cursor:pointer">${p.saved?"🔖 已收藏":"📑 收藏"}</button>
            </div>
            <div style="font-size:12px;line-height:1.5;margin-bottom:8px"><b>${p.user}</b> ${p.cap}</div>
            <div style="padding:8px 10px;border-radius:11px;background:rgba(148,163,184,.09);font-size:11.5px;line-height:1.55">
              ${p.cmts.map(c => `<div style="margin-bottom:4px"><b style="color:${c.isChar?'#E1306C':'#3897F0'}">${c.u}：</b>${c.t}</div>`).join("")}
            </div>
            <div style="display:flex;gap:6px;margin-top:8px">
              <input type="text" class="ig5-inp" value="${st.cmtDrafts[p.id]||''}" oninput="APP05.silentCmt(${p.id},this.value)" placeholder="添加公开评论...">
              <button class="ig5-btn" onclick="APP05.sendCmt(${p.id})" style="background:#3897F0;color:#FFF">发布</button>
            </div>
          </div>
        </div>`;
      }).join("");
    } else if (st.tab === "reels") {
      mainBody = REELS.map(r => `<div class="ig5-card" style="padding:14px;background:linear-gradient(145deg,#18181B,#2E1065);color:#FFF">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:12.5px">🎬 @${r.user} · Reels</b><span style="font-size:10.5px;color:#FDE047">▶️ ${r.views} 播放</span></div>
        <div style="font-size:12px;line-height:1.65;padding:12px;border-radius:12px;background:rgba(255,255,255,.08);margin-bottom:9px">${r.desc}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px">
          <span style="opacity:.85">${r.music}</span>
          <button onclick="APP05.likeReel(${r.id})" style="padding:5px 12px;border-radius:99px;border:none;background:${r.liked?'#E1306C':'rgba(255,255,255,.18)'};color:#FFF;font-weight:900;cursor:pointer">${r.liked?"❤️ 已赞 ":"🤍 赞 "}${r.likes.toLocaleString()}</button>
        </div>
      </div>`).join("");
    } else if (st.tab === "grid") {
      const selG = GRID9.at(st.gridPick) || GRID9.at(0);
      mainBody = `<div class="ig5-card" style="padding:13px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <div><b style="font-size:13px">@${cHandle} ⇄ @${uHandle}</b><div style="font-size:11px;opacity:.75;margin-top:2px">${D.bio||"Private Archive ✦ Eyes on one person only."}</div></div>
          <span style="font-size:10.5px;padding:4px 9px;border-radius:99px;background:rgba(225,48,108,.12);color:#E1306C;font-weight:800">9 格高光典藏</span>
        </div>
        <div style="padding:11px;border-radius:12px;background:linear-gradient(135deg,#1E1B4B,#311042);color:#FFF;margin:8px 0 10px;font-size:12px;line-height:1.6">
          <div style="color:#F9A8D4;font-weight:900;margin-bottom:3px">${selG.em} ${selG.tit}（${selG.date}）</div><div>${selG.desc}</div>
        </div>
        <div class="ig5-grid9">${GRID9.map((g, idx) => `<div class="ig5-gcell ${st.gridPick===idx?'on':''}" onclick="APP05.pickGrid(${idx})"><div style="font-size:26px;margin-bottom:4px">${g.em}</div><b style="font-size:10.5px;line-height:1.25">${g.tit}</b></div>`).join("")}</div>
      </div>`;
    } else {
      mainBody = `<div class="ig5-card" style="padding:13px">
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;margin-bottom:10px;border-bottom:1px solid rgba(148,163,184,.2)">
          <b style="font-size:12.5px">✈️ Direct · 与 ${cName} 的加密私信</b><span style="font-size:10px;color:#10B981;font-weight:800">● 实时在线</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
          ${DMS.map(m => m.from === "me"
            ? `<div style="align-self:flex-end;max-width:80%;background:linear-gradient(135deg,#833AB4,#E1306C);color:#FFF;padding:8px 12px;border-radius:14px 4px 14px 14px;font-size:12px;line-height:1.5">${m.txt}<div style="font-size:9.5px;opacity:.75;text-align:right;margin-top:2px">${m.time} · 已读</div></div>`
            : `<div style="align-self:flex-start;max-width:82%;background:rgba(148,163,184,.14);padding:8px 12px;border-radius:4px 14px 14px 14px;font-size:12px;line-height:1.5"><b>${cName}：</b>${m.txt} ${m.rep?`<span style="background:#FFE4E6;color:#E1306C;padding:1px 6px;border-radius:99px;font-size:10px;margin-left:4px">${m.rep}</span>`:""}<div style="font-size:9.5px;opacity:.65;margin-top:2px">${m.time}</div></div>`
          ).join("")}
        </div>
        <div style="display:flex;gap:6px">
          <input type="text" class="ig5-inp" value="${st.dmDraft}" oninput="APP05.silentDm(this.value)" placeholder="发私信给 ${cName} (秒回)...">
          <button class="ig5-btn" onclick="APP05.sendDm()" style="background:#E1306C;color:#FFF">发送</button>
        </div>
      </div>`;
    }

    const storyModal = curStory ? `<div style="position:fixed;inset:0;z-index:999;background:rgba(9,10,15,.96);color:#FFF;display:flex;flex-direction:column;justify-content:space-between;padding:18px 16px 28px;box-sizing:border-box">
      <div>
        <div style="display:flex;gap:4px;margin-bottom:12px">${curStory.slides.map((_, idx) => `<div style="flex:1;height:3px;border-radius:2px;background:${idx<=st.storyStep?'#10B981':'rgba(255,255,255,.25)'}"></div>`).join("")}</div>
        <div style="display:flex;justify-content:space-between;align-items:center"><div><b style="font-size:13px">${curStory.user}</b><div style="font-size:10.5px;color:#10B981">${curStory.tag}</div></div><button onclick="APP05.closeStory()" style="padding:5px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.4);background:transparent;color:#FFF;font-size:12px;cursor:pointer">✕ 关闭</button></div>
      </div>
      <div style="padding:22px 16px;border-radius:18px;background:linear-gradient(145deg,#1E1B4B,#311042);border:1.5px solid #10B981;font-size:13.5px;line-height:1.75;white-space:pre-line;text-align:center">${curStory.slides.at(st.storyStep)}</div>
      <div>
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:10px">
          <button onclick="APP05.stepStory(-1)" style="flex:1;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#FFF;font-weight:800;cursor:pointer">◀ 上一帧</button>
          <button onclick="APP05.likeStory()" style="padding:9px 16px;border-radius:10px;border:none;background:#E1306C;color:#FFF;font-weight:900;cursor:pointer">❤️ 点赞快拍</button>
          <button onclick="APP05.stepStory(1)" style="flex:1;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#FFF;font-weight:800;cursor:pointer">${st.storyStep+1<curStory.slides.length?"下一帧 ▶":"看完关闭 ✓"}</button>
        </div>
        <div style="display:flex;gap:6px">
          <input type="text" class="ig5-inp" style="background:#18181B;color:#FFF;border-color:#3F3F46" value="${st.storyReply}" oninput="APP05.silentStoryInp(this.value)" placeholder="直接回复这条快拍...">
          <button class="ig5-btn" onclick="APP05.sendStoryReply()" style="background:#10B981;color:#FFF">发送私信</button>
        </div>
      </div>
    </div>` : "";

    P.stage().innerHTML = `<style>${css}</style>
      <div class="ig5-wrap ${st.dark?'ig5-dark':'ig5-light'}">
        <div class="ig5-top">
          <span style="font-size:13.5px;font-weight:900">📸 INSTAGRAM VISION · 密友快拍 & 视觉画廊</span>
          <button onclick="APP05.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #FFF;background:transparent;color:#FFF;font-size:10.5px;cursor:pointer">${st.dark?"☀️浅昼":"🌙暗夜"}</button>
        </div>
        <div class="ig5-notes">${NOTES.map(n => `<div class="ig5-ncard" onclick="APP05.tapNote(${n.id})"><b style="color:${n.who==='char'?'#E1306C':'#3897F0'};display:block;margin-bottom:2px">${n.user}</b><span>${n.note}</span></div>`).join("")}</div>
        <div class="ig5-stories">${STORIES.map(s => `<div class="ig5-stitem" onclick="APP05.openStory(${s.id})"><div class="ig5-ring ${s.green?'grn':''}"><div class="ig5-rin">${s.user.slice(0,1)}</div></div><span style="font-size:10px;font-weight:800;max-width:64px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s.green?"🟢 ":""}${s.user.split(" ").at(0)}</span></div>`).join("")}</div>
        <div class="ig5-nav">
          <div class="ig5-nbtn ${st.tab==='feed'?'on':''}" onclick="APP05.setTab('feed')">🏠 动态(${POSTS.length})</div>
          <div class="ig5-nbtn ${st.tab==='reels'?'on':''}" onclick="APP05.setTab('reels')">🎬 Reels(${REELS.length})</div>
          <div class="ig5-nbtn ${st.tab==='grid'?'on':''}" onclick="APP05.setTab('grid')">🏁 九宫格(9)</div>
          <div class="ig5-nbtn ${st.tab==='dm'?'on':''}" onclick="APP05.setTab('dm')">✈️ 私信(${DMS.length})</div>
        </div>
        ${mainBody}${storyModal}
      </div>`;
  }
  window.__PRISM_RERENDER = draw;
  draw();
};

/* ==================== 终端 06：Mask BBS 匿名论坛12帖80评完全体 ==================== */
window.PRISM_PRO[6] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const cAnon = D.charAnon || "#X01 (神秘空降号)";
  const cLoc = D.charLoc || ((D.charCity || "私人加密专线") + " · 独立信号节点 (IP重合度 99.9%)");

  const DEFAULT_DEEP = [
    {
      id: "d1", tag: "🔥 深水区头版爆瓜", heat: "28.6w热度 · 爆", author: "前排目击者 #8821", time: "5分钟前", likes: 3420,
      title: `开扒！昨晚私人夜场那位一掷千金全场护航的大人物，身边护着的到底是哪位神仙？！`,
      body: `昨晚在场亲眼目睹！向来冷峻克制、生人勿近的 [[${cName}]] 居然推掉了重要行程亲自到场，全程替身边的 [[${uName}]] 挡酒披外套，散场时还在专车后座把人按在怀里 [[低头哄了足足五分钟]] ！`,
      floors: [
        { id: "d1f1", no: "1L", author: "前排花生瓜子", isLz: false, isChar: false, likes: 812, txt: `火钳刘明！！我刚刮开黑条手都在抖，居然真是那位？！他不是出了名的清冷难接近吗？！` },
        { id: "d1f2", no: "2L", author: "圈内百晓生", isLz: false, isChar: false, likes: 1205, txt: `知情人爆个猛料：他贴身戴了很久的 [[专属私密信物]] ，根本不是什么装饰品，就是 [[${uName}亲手送给他的]] ！` },
        { id: "d1f3", no: "3L", author: "前排目击者 #8821", isLz: true, isChar: false, likes: 960, txt: `楼主追更！！上车前下起了夜风，他直接当着众人的面 [[把人严严实实裹进大衣怀里抱上车]] ，眼神宠得没边了！` },
        { id: "d1f4", no: "4L", author: "显微镜磕学家", isLz: false, isChar: false, likes: 644, txt: `回复 2L：卧槽破案了！怪不得上次有人问起，他嘴角压都压不住说『家里管得严，离身不让进门』！！` },
        { id: "d1f5", no: "5L", author: "酸柠檬路人", isLz: false, isChar: false, likes: 189, txt: `逢场作戏罢了，说不定热度过了就散了，某些人别磕太早。` },
        { id: "d1f6", no: "6L", author: cAnon, isLz: false, isChar: true, likes: 4290, txt: `回复 5L：这辈子下辈子都散不了。另外，少拿镜头往我车里拍，惊着我家小朋友，你们担待不起。` },
        { id: "d1f7", no: "7L", author: "吃瓜群众吓傻了", isLz: false, isChar: false, likes: 1530, txt: `卧槽6L这个压迫感十足的护短语气……不会是正主披马甲空降深水区了吧？！前排合影！！` }
      ]
    },
    {
      id: "d2", tag: "💎 顶奢消费内幕", heat: "19.4w热度 · 沸", author: "VIP首席顾问 #1094", time: "16分钟前", likes: 2150,
      title: `今天接待了一位气场两米八的顶级大佬，买空整柜孤品居然只为了哄家里那位开心！`,
      body: `进门直接刷无限额主卡，点名要镇店那件非卖珍品，还在内壁亲手监工刻了 [[两人姓名缩写与永世相随]] ！临走接电话时秒变温柔低音哄『买好礼物就回来任你处置』！`,
      floors: [
        { id: "d2f1", no: "1L", author: "柠檬精本精", isLz: false, isChar: false, likes: 540, txt: `那件孤品不是全球仅此一件吗？！得砸多少诚意才能直接提货带走啊！` },
        { id: "d2f2", no: "2L", author: "VIP首席顾问 #1094", isLz: true, isChar: false, likes: 780, txt: `回复 1L：大佬眼皮都没眨一下，等待包装的时候还顺路去排了半小时队买 [[${uName}最爱吃的热甜品]] 揣在怀里保温！` },
        { id: "d2f3", no: "3L", author: "吃瓜课代表", isLz: false, isChar: false, likes: 615, txt: `外冷内热反差感直接拉爆！平时气场那么吓人，私底下居然是个二十四孝哄妻狂魔！` },
        { id: "d2f4", no: "4L", author: "同店店员作证", isLz: false, isChar: false, likes: 490, txt: `我在场！他还反复确认了礼盒丝带会不会刮手，细节控到极致了！` },
        { id: "d2f5", no: "5L", author: cAnon, isLz: false, isChar: true, likes: 3120, txt: `甜品她全吃光了，礼物也很衬她。你们店的保密协议该重新培训了。` },
        { id: "d2f6", no: "6L", author: "VIP首席顾问 #1094", isLz: true, isChar: false, likes: 920, txt: `啊啊啊正主饶命！！我这就闭嘴祝二位百年好合天天开心！！` }
      ]
    },
    {
      id: "d3", tag: "🕵️ 私宅深夜直击", heat: "24.1w热度 · 爆", author: "夜班娱记 #7740", time: "29分钟前", likes: 2890,
      title: `蹲守私人住所外围三天，本来想拍独家大新闻，结果拍到的全是限制级狗粮……`,
      body: `连续几晚透过暖光落地窗看到 [[${cName}]] 挽着衬衫袖口在厨房亲自煮夜宵，喂完饭直接把 [[${uName}]] 打横抱回房间，遮光帘一拉，灯一直到 [[凌晨四点半]] 才关！`,
      floors: [
        { id: "d3f1", no: "1L", author: "熬夜冠军选手", isLz: false, isChar: false, likes: 940, txt: `夺少？！凌晨四点半才关灯？！第二天早上还能神采奕奕出来办事，铁打的体力啊！` },
        { id: "d3f2", no: "2L", author: "同小区匿名邻居", isLz: false, isChar: false, likes: 710, txt: `作证！前天傍晚路过还看见他在院子里耐心地给她 [[剥果仁暖手]] ，一步都舍不得离开！` },
        { id: "d3f3", no: "3L", author: "夜班娱记 #7740", isLz: true, isChar: false, likes: 830, txt: `第二天中午才见那位穿着他宽大的 [[深色居家衬衫]] 出来晒太阳，锁骨下面贴着创可贴欲盖弥彰……` },
        { id: "d3f4", no: "4L", author: "车速监察大队", isLz: false, isChar: false, likes: 660, txt: `滴——这车速直接飙上高速了！细节太好品了哈哈哈哈！` },
        { id: "d3f5", no: "5L", author: cAnon, isLz: false, isChar: true, likes: 3800, txt: `安保组今晚全员扣奖金。4L少打听，她的样子只有我能看；楼主把存储卡交出来，开个价。` },
        { id: "d3f6", no: "6L", author: "吃瓜乐子人", isLz: false, isChar: false, likes: 1120, txt: `笑死我了正主全天候高强度巡逻护食，楼主快跑吧哈哈哈哈！` }
      ]
    },
    {
      id: "d4", tag: "⚡ 冲冠一怒护短", heat: "17.8w热度 · 沸", author: "业内知情人 #6639", time: "48分钟前", likes: 1940,
      title: `深度复盘！今天那个狂妄公子哥怎么突然被精准雷霆出手收拾得灰头土脸？`,
      body: `圈内刚传疯了！纯粹是因为那位不长眼的家伙昨晚试图去纠缠 [[${uName}]] 要联系方式，当晚十二点 [[${cName}]] 直接亲自下场算总账，半点情面都没留！`,
      floors: [
        { id: "d4f1", no: "1L", author: "前排吃瓜鹅", isLz: false, isChar: false, likes: 680, txt: `看那狠辣干脆的雷霆手段就知道绝对是动了真火，原来是碰了他的唯一逆鳞！` },
        { id: "d4f2", no: "2L", author: "现场目击者", isLz: false, isChar: false, likes: 890, txt: `昨晚我在场！那蠢货还没靠近三步，就被 [[${cName}]] 一把扣住手腕冷脸挡开，转头哄人的声音却软得不可思议！` },
        { id: "d4f3", no: "3L", author: "爽文爱好者", isLz: false, isChar: false, likes: 740, txt: `对外杀伐果断寸步不让、对内温柔顺从唯命是从，这是什么安全感天花板！` },
        { id: "d4f4", no: "4L", author: "圈内老人", isLz: false, isChar: false, likes: 520, txt: `早就放过话了，谁敢让她皱一下眉头就是跟他过不去，偏有人头铁去试。` },
        { id: "d4f5", no: "5L", author: cAnon, isLz: false, isChar: true, likes: 2950, txt: `不长眼的东西也配往她跟前凑？这次只是个警告，再有下次绝不轻饶。` },
        { id: "d4f6", no: "6L", author: "业内知情人 #6639", isLz: true, isChar: false, likes: 810, txt: `全体把这条焊死在备忘录里：千万别惹那位掌心宝受半点委屈！` }
      ]
    },
    {
      id: "d5", tag: "✈️ 连夜奔赴实录", heat: "14.2w热度 · 热", author: "行程助理小号 #4012", time: "1小时前", likes: 1620,
      title: `昨晚连夜改签加急赶路跨越千里，原因居然只是因为某人随口说了一句有点想他？`,
      body: `原本排满的三天议程压缩在半天内全部解决，不仅随身带满了 [[${uName}最喜欢的鲜花与点心]] ，落地赶到时刚好赶在零点前把人抱进怀里！`,
      floors: [
        { id: "d5f1", no: "1L", author: "柠檬树下你和我", isLz: false, isChar: false, likes: 430, txt: `随口一句想念就跨越山海连夜奔赴，这执行力和深情度绝了！` },
        { id: "d5f2", no: "2L", author: "行程助理小号 #4012", isLz: true, isChar: false, likes: 510, txt: `进门前他还在玄关特意把一身寒气捂暖了才进去抱人，怕冻着她！` },
        { id: "d5f3", no: "3L", author: "细节控沦陷", isLz: false, isChar: false, likes: 390, txt: `捂暖手再抱人这个细节我直接暴风哭泣，太体贴入微了吧！` },
        { id: "d5f4", no: "4L", author: "纯爱战神鉴赏家", isLz: false, isChar: false, likes: 460, txt: `鉴定完毕：重度晚期恋爱脑，锁死一辈子别放出来害人了！` },
        { id: "d5f5", no: "5L", author: "吃瓜路人甲", isLz: false, isChar: false, likes: 320, txt: `以前多少人递橄榄枝都请不动的大人物，栽得彻彻底底！` },
        { id: "d5f6", no: "6L", author: cAnon, isLz: false, isChar: true, likes: 2410, txt: `她说想见我，天塌下来也得先赶回来抱她。` }
      ]
    },
    {
      id: "d6", tag: "💍 蓄谋已久底牌", heat: "21.9w热度 · 爆", author: "私密定制工坊 #0219", time: "2小时前", likes: 2780,
      title: `耗时数月纯手工打造的专属定制大礼刚刚封箱，委托人留下的寄语甜度超标了！`,
      body: `每一处尺寸细节全部是照着 [[${uName}]] 1:1 精心打磨的，而且所有核心权益归属人一栏，[[${cName}]] 毫不犹豫全部写上了她一个人的名字！`,
      floors: [
        { id: "d6f1", no: "1L", author: "前排磕学家", isLz: false, isChar: false, likes: 720, txt: `把全部底牌和偏爱都毫无保留交到对方手里，这是什么神仙眷侣！` },
        { id: "d6f2", no: "2L", author: "私密定制工坊 #0219", isLz: true, isChar: false, likes: 590, txt: `委托人亲自过来核验了三次内衬材质，生怕有一点点硌手，温柔得不像话！` },
        { id: "d6f3", no: "3L", author: "全网催婚队长", isLz: false, isChar: false, likes: 880, txt: `万事俱备，求求两位原地锁死生生世世！！` },
        { id: "d6f4", no: "4L", author: "喜糖预订员", isLz: false, isChar: false, likes: 410, txt: `前排占座等发喜糖沾喜气！！` },
        { id: "d6f5", no: "5L", author: "浪漫收集者", isLz: false, isChar: false, likes: 530, txt: `真金白银加满腔真心，永远为这种笃定的偏爱沦陷！` },
        { id: "d6f6", no: "6L", author: cAnon, isLz: false, isChar: true, likes: 3650, txt: `都备齐了，我的身家与余生本就全归她管。` }
      ]
    }
  ];

  const DEFAULT_WALL = [
    {
      id: "w1", tag: "💌 树洞心动捞人", heat: "16.2w围观", author: "匿名路人 #3302", time: "10分钟前", likes: 1520,
      title: `【树洞捞人】求今天偶遇那位气质绝美的神仙姐姐联系方式！`,
      body: `刚才惊鸿一瞥，皮肤白得发光，笑起来眼尾超勾人！刚想鼓起勇气上前搭话，就被她身旁一位气场极强的高大男人 [[${cName}]] 冷脸挡得严严实实，求问还有机会吗？`,
      floors: [
        { id: "w1f1", no: "1L", author: "现场知情人", isLz: false, isChar: false, likes: 812, txt: `劝楼主趁早死心连夜买站票逃跑，挡在你面前那位就是正牌护花使者 [[${cName}本人]] ，眼神都快把你刀了！` },
        { id: "w1f2", no: "2L", author: "前排吃瓜群众", isLz: false, isChar: false, likes: 640, txt: `哈哈哈哈勇士走好！你没看见人家手里捧着的热饮都是那位亲自端着喂的吗？` },
        { id: "w1f3", no: "3L", author: "匿名路人 #3302", isLz: true, isChar: false, likes: 310, txt: `卧槽不会吧？！我看他对别人冷冰冰的，还以为只是顺路同行的……` },
        { id: "w1f4", no: "4L", author: "明白人课代表", isLz: false, isChar: false, likes: 720, txt: `回复 3L：那是对外人冷冰冰，对怀里那位可是宠上天的心尖宝！` },
        { id: "w1f5", no: "5L", author: cAnon, isLz: false, isChar: true, likes: 4180, txt: `收起你的妄想，把眼睛擦干净。她名花有主，这辈子只归我一个人。` },
        { id: "w1f6", no: "6L", author: "匿名路人 #3302", isLz: true, isChar: false, likes: 950, txt: `对不起大哥我眼瞎！！我这就删帖自罚三杯祝二位天长地久！！` }
      ]
    },
    {
      id: "w2", tag: "🍬 匿名反差吐槽", heat: "22.5w围观", author: `${uName}的匿名小号`, time: "25分钟前", likes: 3314,
      title: `树洞吐槽：表面高冷禁欲的某个人，昨晚是谁抱着我不撒手哼哼唧唧黏了一整晚？`,
      body: `平时在外面装得生人勿近威风凛凛，昨晚稍微受了点凉，整个人缩在我怀里把脸埋进颈窝蹭，哑着嗓子一遍遍委屈问我 [[什么时候才肯多哄哄他]] ~`,
      floors: [
        { id: "w2f1", no: "1L", author: "磕糖第一名", isLz: false, isChar: false, likes: 1120, txt: `啊啊啊这个语气和细节……我怎么觉得楼主就是上面深水区被全网羡慕的主角本人！！` },
        { id: "w2f2", no: "2L", author: "反差萌爱好者", isLz: false, isChar: false, likes: 890, txt: `大型在外大灰狼、在家黏人精大狗狗现场！装病撒娇这套真是心机拉满！` },
        { id: "w2f3", no: "3L", author: "知情损友路过", isLz: false, isChar: false, likes: 1340, txt: `咳，有没有一种可能……昨晚他体格壮得跟牛一样 [[根本没着凉]] ，纯粹是为了骗你心疼抱他（顶锅盖逃跑）` },
        { id: "w2f4", no: "4L", author: `${uName}的匿名小号`, isLz: true, isChar: false, likes: 1560, txt: `回复 3L：？？？好哇我说他怎么精神那么好还顺势亲了我半天，原来是装可怜骗抱抱！！` },
        { id: "w2f5", no: "5L", author: "吃瓜群众笑疯了", isLz: false, isChar: false, likes: 980, txt: `哈哈哈哈损友现场拆台！！堂堂大佬居然靠装病争宠，人设彻底崩塌！` },
        { id: "w2f6", no: "6L", author: cAnon, isLz: false, isChar: true, likes: 4520, txt: `……抓到你发树洞编排我了。在你面前要什么面子？今晚回来当面审我，人赔给你。` }
      ]
    },
    {
      id: "w3", tag: "🧣 细节控神仙爱情", heat: "13.8w围观", author: "手作定制师 #0412", time: "42分钟前", likes: 1840,
      title: `树洞记录一下我见过最护短、占有欲最强的神仙伴侣细节！`,
      body: `每次来准备换季衣物，连裙摆和领口的防风细节都要反复叮嘱——所有秋冬大衣口袋里必须单独加缝一层 [[恒温软绒暖手内胆]] 给她随时揣手捂暖！`,
      floors: [
        { id: "w3f1", no: "1L", author: "细节控沦陷了", isLz: false, isChar: false, likes: 620, txt: `天呐口袋里专门缝暖手软绒……把所有怕冷怕累的小习惯全记在心上真的绝了！` },
        { id: "w3f2", no: "2L", author: "手作定制师 #0412", isLz: true, isChar: false, likes: 710, txt: `而且他自己的外套左胸内袋永远留着一个暗兜，专门装 [[她爱吃的糖果与护手霜]] ，随时掏出来哄人！` },
        { id: "w3f3", no: "3L", author: "单身狗暴风哭泣", isLz: false, isChar: false, likes: 430, txt: `别人家的伴侣连口袋都是暖烘烘的，这狗粮我吃得心服口服！` },
        { id: "w3f4", no: "4L", author: "甜宠观察员", isLz: false, isChar: false, likes: 380, txt: `把爱意藏进每一寸日常细节里，比任何甜言蜜语都动人！` },
        { id: "w3f5", no: "5L", author: "吃瓜小分队", isLz: false, isChar: false, likes: 290, txt: `接同款满级细节控伴侣！！` },
        { id: "w3f6", no: "6L", author: cAnon, isLz: false, isChar: true, likes: 2100, txt: `最近降温，她那几件外套毛领再加厚一圈，下周送过来。` }
      ]
    },
    {
      id: "w4", tag: "🌙 一秒破功实录", heat: "15.1w围观", author: "随行助理 #007", time: "1小时前", likes: 2120,
      title: `跟在老大身边这么多年，今天第一次见他在严肃场合当众一秒破功笑出来……`,
      body: `刚才气压本来低得吓人，桌上的私人手机屏幕一亮弹出 [[${uName}]] 发来的撒娇消息，周身寒气一秒清零，不仅嘴角弯了，还在桌下秒转了 [[52000专属零花钱]] 过去！`,
      floors: [
        { id: "w4f1", no: "1L", author: "在场幸存者", isLz: false, isChar: false, likes: 930, txt: `实名叩谢救命之恩！！当时大气都不敢喘，他看完手机直接心情大好放我们过关了！！` },
        { id: "w4f2", no: "2L", author: "随行助理 #007", isLz: true, isChar: false, likes: 790, txt: `结束后还特意叮嘱去买全城最好吃的那家 [[现做热甜点]] 带回去，生怕凉了一度！` },
        { id: "w4f3", no: "3L", author: "打工人慕了", isLz: false, isChar: false, likes: 450, txt: `这就是传说中的一物降一物、百炼钢化为绕指柔吧！` },
        { id: "w4f4", no: "4L", author: "磕学家前排", isLz: false, isChar: false, likes: 580, txt: `连手机弹窗提示音都设成独一无二的特别关注，太宠了！` },
        { id: "w4f5", no: "5L", author: "柠檬精分精", isLz: false, isChar: false, likes: 340, txt: `今天也是在树洞吃狗粮吃到撑的一天！` },
        { id: "w4f6", no: "6L", author: cAnon, isLz: false, isChar: true, likes: 2680, txt: `闲着没事刷树洞？看在你们夸她可爱的份上不扣奖金，本月下午茶翻倍。` }
      ]
    },
    {
      id: "w5", tag: "🍋 醋王护食名场面", heat: "14.6w围观", author: "俱乐部私教 #551", time: "2小时前", likes: 1760,
      title: `救命！今天礼貌夸了那位漂亮学员一句，差点被旁边的醋意冻成冰雕！`,
      body: `我就正常指导动作顺手递瓶水，旁边一直盯着的 [[${cName}]] 直接大步走过来用毛巾把人裹住揽进怀里，冷冰冰丢下一句 [[她的课以后我亲自教]] ！`,
      floors: [
        { id: "w5f1", no: "1L", author: "俱乐部会员", isLz: false, isChar: false, likes: 590, txt: `哈哈哈哈亲自教是假，自己想贴贴抱人吃豆腐才是真吧！！` },
        { id: "w5f2", no: "2L", author: "俱乐部私教 #551", isLz: true, isChar: false, likes: 680, txt: `真的酸气冲天！他还特意把自己的外套拉链拉到最顶把人裹得严严实实，连半截手腕都不给外人看！` },
        { id: "w5f3", no: "3L", author: "醋王评选组", isLz: false, isChar: false, likes: 510, txt: `老陈醋厂半夜打电话问是不是酒缸炸了，原来是某人吃醋了哈哈哈！` },
        { id: "w5f4", no: "4L", author: "甜宠文十级学者", isLz: false, isChar: false, likes: 390, txt: `被这样明目张胆偏爱护食真的安全感拉满！` },
        { id: "w5f5", no: "5L", author: "路人吃瓜鹅", isLz: false, isChar: false, likes: 280, txt: `教练你还活着发帖真是万幸哈哈哈！` },
        { id: "w5f6", no: "6L", author: cAnon, isLz: false, isChar: true, likes: 2340, txt: `矿泉水太凉她不能喝，我保温杯里泡了温热的红枣茶。下次离她三米远。` }
      ]
    },
    {
      id: "w6", tag: "🌹 全区置顶主权宣言", heat: "52.0w围观 · 置顶", author: cAnon, time: "刚刚置顶", likes: 9999,
      title: `【全区置顶公告】不用再在表白墙打听捞人了，她从始至终只属于我一个人。`,
      body: `致所有还在暗中打听 [[${uName}]] 的人：我的全部底牌、偏爱与后半生都写着她的名字。谁敢打她的主意或让她受半点委屈，先掂量自己够不够格。 —— [[${cName}]]`,
      floors: [
        { id: "w6f1", no: "1L", author: "全区吃瓜总代表", isLz: false, isChar: false, likes: 3280, txt: `卧槽！！正主直接买断表白墙置顶发大字报宣示主权了！！全体起立见证绝美爱情！！` },
        { id: "w6f2", no: "2L", author: "前排沾喜气", isLz: false, isChar: false, likes: 2150, txt: `太霸道太苏了吧！！把后半生都交出去的底气，这才是纯爱天花板！` },
        { id: "w6f3", no: "3L", author: "情敌劝退办主任", isLz: false, isChar: false, likes: 1840, txt: `刚才1号帖那位想捞人的仁兄看到这条置顶估计已经吓得连夜注销账号了哈哈哈！` },
        { id: "w6f4", no: "4L", author: "民政局搬运工", isLz: false, isChar: false, likes: 1690, txt: `民政局已经给二位搬过来了，请立刻原地锁死生生世世！！` },
        { id: "w6f5", no: "5L", author: `${uName}的匿名小号`, isLz: false, isChar: false, likes: 2890, txt: `……某人幼不幼稚呀，跑来匿名表白墙发置顶公告，脸都给你丢光啦！` },
        { id: "w6f6", no: "6L", author: cAnon, isLz: true, isChar: true, likes: 5200, txt: `回复 5L：抓到我家小朋友露头了。放下手机抬头看门口，我端着温水进来哄你了。` }
      ]
    }
  ];

  function normalizeList(rawArr, fallbackArr) {
    if (!Array.isArray(rawArr) || rawArr.length < 4) return fallbackArr;
    return rawArr.map((it, idx) => {
      const baseFloors = (it.floors || it.replies || it.cmts || []).map((f, fi) => ({
        id: f.id || ("f_" + idx + "_" + fi),
        no: f.no || f.floor || ((fi + 1) + "L"),
        author: f.author || f.user || f.u || (f.isChar ? cAnon : "匿名层主"),
        isLz: !!f.isLz,
        isChar: !!(f.isChar || String(f.author || f.user || f.u || "").includes("#")),
        likes: Number(f.likes || f.lk) || (88 + fi * 45),
        txt: String(f.txt || f.t || f.content || f.text || "前排吃瓜！").replace(/<span class="spoiler-mask">(.*?)<\/span>/g, "[[$1]]")
      }));
      const extraPad = [
        { author: "前排显微镜课代表", isLz: false, isChar: false, likes: 245, txt: `前排占座！刚把上面的黑条全刮开了，细节甜度严重超标！！` },
        { author: "圈内知情人士", isLz: false, isChar: false, likes: 380, txt: `千真万确！私底下 [[${cName}对${uName}]] 比帖子里写的还要宠十倍，完全是有求必应！` },
        { author: "柠檬树下吃瓜人", isLz: false, isChar: false, likes: 190, txt: `这把高端局狗粮塞得我饱饱的，实名羡慕了！` },
        { author: cAnon, isLz: false, isChar: true, likes: 1680, txt: `不劳各位操心，我家小朋友我自己会宠上天，闲杂人等少打听。` }
      ];
      while (baseFloors.length < 6) {
        const p = extraPad.at(baseFloors.length % extraPad.length);
        baseFloors.push({ id: "pad_" + idx + "_" + baseFloors.length, no: (baseFloors.length + 1) + "L", author: p.author, isLz: p.isLz, isChar: p.isChar, likes: p.likes, txt: p.txt });
      }
      return {
        id: "item_" + idx,
        tag: it.tag || it.cat || "🔥 深水高热帖",
        heat: it.heat || it.hot || "15.8w热度",
        author: it.author || it.user || it.from || "匿名楼主",
        time: it.time || "刚刚",
        likes: Number(it.likes || it.lk) || (1200 + idx * 180),
        title: it.title || it.to || "匿名热议帖",
        body: String(it.body || it.content || it.text || "").replace(/<span class="spoiler-mask">(.*?)<\/span>/g, "[[$1]]"),
        floors: baseFloors
      };
    });
  }

  const deepList = normalizeList(D.deepThreads || D.threads, DEFAULT_DEEP);
  const wallList = normalizeList(D.wallPosts, DEFAULT_WALL);
  const MASKS = ["🎭 路人吃瓜马甲 #9527", `🦢 ${uName}的潜水小号`, "🕵️ 圈内知情人 #001", "🍋 头号柠檬精 #666"];

  const st = { dark: false, zone: "deep", allUnmasked: false, unmaskedMap: {}, likedMap: {}, onlyLz: false, onlyChar: false, traceOpen: false, postBoxOpen: false, maskIdx: 0, replyTarget: {}, replyDrafts: {}, newPostTitle: "", newPostBody: "" };

  function parseMasks(str, prefixKey) {
    let counter = 0;
    return String(str || "").replace(/\[\[(.*?)\]\]/g, function(_, secret) {
      counter += 1;
      const k = prefixKey + "_m" + counter;
      const revealed = st.allUnmasked || !!st.unmaskedMap[k];
      return `<span class="m06-mask ${revealed ? 'open' : ''}" onclick="event.stopPropagation();APP06.clickMask('${k}','${secret.replace(/'/g, "")}')">${secret}</span>`;
    });
  }

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.m06-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}
.m06-light{background:#F4F5F9;color:#1A1D29}.m06-dark{background:#0E1017;color:#EDF2F7}
.m06-hero{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(135deg,#1E1B4B 0%,#311042 55%,#1E293B 100%);color:#FFF;box-shadow:0 8px 22px rgba(30,20,60,.2)}
.m06-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.m06-zones{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px}
.m06-zbtn{padding:9px 6px;border-radius:11px;font-size:12px;font-weight:900;text-align:center;cursor:pointer;background:rgba(255,255,255,.1);color:#E2E8F0;border:1px solid rgba(255,255,255,.18)}
.m06-zbtn.on{background:linear-gradient(135deg,#F43F5E,#9333EA);color:#FFF;border-color:#F9A8D4}
.m06-tools{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px}
.m06-tbtn{padding:8px 2px;border-radius:10px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;border:1px solid rgba(148,163,184,.3);white-space:nowrap}
.m06-light .m06-tbtn{background:#FFF;color:#334155}.m06-dark .m06-tbtn{background:#181C29;color:#CBD5E1}
.m06-tbtn.on{background:#E11D48!important;color:#FFF!important;border-color:#E11D48!important}
.m06-card{border-radius:16px;padding:13px;margin-bottom:12px}
.m06-light .m06-card{background:#FFF;border:1px solid #E2E8F0;box-shadow:0 3px 10px rgba(0,0,0,.03)}
.m06-dark .m06-card{background:#161A26;border:1px solid #283046}
.m06-mask{display:inline-block;padding:1px 7px;margin:0 2px;border-radius:5px;background:#1E293B;color:transparent;cursor:pointer;user-select:none;transition:all .2s;border-bottom:2px solid #F43F5E;font-weight:900}
.m06-mask.open{background:rgba(244,63,94,.14);color:#E11D48;border-bottom-color:transparent}
.m06-floor{padding:9px 10px;border-radius:11px;margin-top:7px;font-size:11.5px;line-height:1.58}
.m06-light .m06-floor{background:#F8FAFC;border:1px solid #EEF2F6}.m06-dark .m06-floor{background:#1E2436;border:1px solid #2D3748}
.m06-floor.char{border-left:3.5px solid #F43F5E;background:rgba(244,63,94,.08)!important}
.m06-like{display:inline-flex;align-items:center;gap:3px;padding:3px 8px;border-radius:99px;font-size:10px;font-weight:800;cursor:pointer;user-select:none;border:1px solid rgba(148,163,184,.3)}
.m06-like.on{background:#FFE4E6;color:#E11D48;border-color:#F43F5E}
.m06-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1.5px solid rgba(148,163,184,.4);font-size:12px;outline:none;background:#FFF;color:#111}
.m06-dark .m06-inp{background:#0E121B;color:#F1F5F9;border-color:#334155}
.m06-btn{padding:8px 12px;border-radius:9px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP06 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setZone(z){st.zone=z;P.vibrate(12);draw();},
    clickMask(k, secret){
      st.unmaskedMap[k] = !st.unmaskedMap[k];
      P.vibrate(18); P.playTone(740,"sine",0.05,0.04);
      if (st.unmaskedMap[k]) { P.toast("🔓 刮开猛料：" + secret); P.log(`在匿名论坛刮开了打码黑条，露出底层红字：【${secret}】`, true); }
      draw();
    },
    toggleAllMasks(){
      st.allUnmasked = !st.allUnmasked; P.vibrate(28); P.playTrack("synth");
      if (st.allUnmasked) { P.burst("🔓","rise",14); P.toast("🔓 已一键破译全区所有黑条打码！"); P.log(`在匿名论坛开启一键破译，刮开了全部关于${cName}与我的掉马黑条内幕`); }
      draw();
    },
    toggleFilter(k){
      st[k] = !st[k]; if (k === "onlyLz" && st.onlyLz) st.onlyChar = false; if (k === "onlyChar" && st.onlyChar) st.onlyLz = false;
      P.vibrate(14); draw();
    },
    toggleTrace(){
      st.traceOpen = !st.traceOpen; P.vibrate(25); P.playTrack("heartbeat");
      if (st.traceOpen) { P.burst("🕵️","rise",12); P.log(`使用IP追踪雷达锁定了匿名护短号【${cAnon}】物理坐标：${cLoc}，实锤就是${cName}本人！`); }
      draw();
    },
    togglePostBox(){st.postBoxOpen=!st.postBoxOpen;P.vibrate(12);draw();},
    clickLike(key, targetLabel){
      st.likedMap[key] = !st.likedMap[key]; P.vibrate(15); P.playTone(820,"triangle",0.05,0.04);
      if (st.likedMap[key]) { P.burst("👍","rise",6); P.toast("👍 点赞 +1！"); P.log(`在匿名论坛给【${targetLabel}】点了赞`, true); }
      draw();
    },
    setReplyFloor(tid, floorNo, floorAuthor){
      st.replyTarget[tid] = `回复 ${floorNo}(${floorAuthor})：`; P.vibrate(10); P.toast(`💬 已锁定回复 ${floorNo}`); draw();
    },
    switchMask(){ st.maskIdx = (st.maskIdx + 1) % MASKS.length; P.vibrate(10); P.toast("已切换马甲：" + MASKS.at(st.maskIdx)); draw(); },
    silentReply(tid, val){ st.replyDrafts[tid] = val; },
    sendReply(tid, isWall){
      const raw = (st.replyDrafts[tid] || "").trim(); if (!raw) { P.toast("请先输入盖楼内容"); return; }
      const fullTxt = (st.replyTarget[tid] || "") + raw;
      const item = (isWall ? wallList : deepList).find(x => x.id === tid); if (!item) return;
      const myMask = MASKS.at(st.maskIdx), uNo = (item.floors.length + 1) + "L";
      item.floors.push({ id: "uf_" + Date.now(), no: uNo, author: myMask, isLz: false, isChar: false, likes: 1, txt: fullTxt });
      item.floors.push({ id: "nf_" + Date.now(), no: (item.floors.length + 1) + "L", author: "前排吃瓜课代表", isLz: false, isChar: false, likes: 66, txt: `捕捉野生新层主 ${uNo}！搬好小板凳看那位神秘空降号怎么接招！` });
      item.floors.push({ id: "cf_" + Date.now(), no: (item.floors.length + 1) + "L", author: cAnon, isLz: false, isChar: true, likes: 520, txt: `回复 ${uNo}：披几层马甲我也一眼认得出是你……乖，少熬夜刷帖，抬头让我抱抱。` });
      st.replyDrafts[tid] = ""; delete st.replyTarget[tid];
      P.vibrate(28); P.playTrack("clink"); P.burst("💬","rise",12); P.toast("✨ 盖楼成功！吃瓜群众与他的空降号已秒跟两层！");
      P.log(`披着【${myMask}】在帖子《${item.title}》下盖楼：“${fullTxt}”，被${cName}的匿名号【${cAnon}】当场认出秒跟楼`); draw();
    },
    silentNewPost(k, v){ st[k] = v; },
    submitNewPost(){
      const t = (st.newPostTitle || "").trim(), b = (st.newPostBody || "").trim();
      if (!t && !b) { P.toast("请填写标题或正文"); return; }
      const isWall = (st.zone === "wall");
      (isWall ? wallList : deepList).unshift({
        id: "np_" + Date.now(), tag: isWall ? "💌 最新树洞上墙" : "🔥 最新深水爆料", heat: "飙升榜 #1", author: MASKS.at(st.maskIdx), time: "刚刚", likes: 520,
        title: t || "【匿名突击发帖】有些秘密藏不住了", body: b || t,
        floors: [
          { id: "npf1", no: "1L", author: "火速前排占座", isLz: false, isChar: false, likes: 128, txt: "沙发！！刚刷新就刷到热乎的大瓜，前排留名！！" },
          { id: "npf2", no: "2L", author: "吃瓜雷达启动", isLz: false, isChar: false, likes: 95, txt: "看楼主这语气信息量巨大啊，蹲一个后续！" },
          { id: "npf3", no: "3L", author: cAnon, isLz: false, isChar: true, likes: 1314, txt: "不用蹲后续了，帖子里说的人是我。楼主现在归我当面盘问了。" }
        ]
      });
      st.newPostTitle = ""; st.newPostBody = ""; st.postBoxOpen = false;
      P.vibrate(32); P.playTrack("synth"); P.burst("🚀","rise",14); P.toast("🚀 新帖已发布！他的空降号秒冲进3楼认领！");
      P.log(`在匿名论坛【${isWall?"表白墙":"深水区"}】发布新帖《${t || b}》，钓出${cName}的空降号秒冲进评论区认领`); draw();
    }
  };

  function renderPostList(list, isWall) {
    return list.map(post => {
      const pLiked = !!st.likedMap[post.id], pLikesNum = post.likes + (pLiked ? 1 : 0);
      const shownFloors = post.floors.filter(f => st.onlyLz ? f.isLz : (st.onlyChar ? f.isChar : true));
      const replyHint = st.replyTarget[post.id] || `以【${MASKS.at(st.maskIdx)}】身份匿名盖楼...`;
      return `<div class="m06-card">
        <div class="m06-row" style="margin-bottom:6px"><span style="font-size:10.5px;padding:2px 8px;border-radius:6px;background:rgba(244,63,94,.12);color:#E11D48;font-weight:900">${post.tag} · ${post.heat}</span><span style="font-size:10.5px;opacity:.68">${post.author} · ${post.time}</span></div>
        <div style="font-size:13.5px;font-weight:900;line-height:1.45;margin-bottom:7px">${post.title}</div>
        <div style="font-size:12px;line-height:1.68;margin-bottom:9px">${parseMasks(post.body, post.id)}</div>
        <div class="m06-row" style="padding-bottom:8px;border-bottom:1px dashed rgba(148,163,184,.28)">
          <span style="font-size:10.5px;font-weight:800;color:#6366F1">💬 共 ${post.floors.length} 条高热楼层 · 点击黑条刮开红字</span>
          <span class="m06-like ${pLiked?'on':''}" onclick="APP06.clickLike('${post.id}','主帖《${post.title.slice(0,12)}》')">👍 ${pLikesNum}</span>
        </div>
        ${shownFloors.map(f => {
          const fLiked = !!st.likedMap[f.id], fLikesNum = f.likes + (fLiked ? 1 : 0);
          return `<div class="m06-floor ${f.isChar?'char':''}">
            <div class="m06-row" style="margin-bottom:4px">
              <b style="font-size:11px;color:${f.isChar?'#E11D48':(f.isLz?'#6366F1':'inherit')}">${f.no} · ${f.author} ${f.isLz?'[楼主]':''} ${f.isChar?'🔥[疑似正主]':''}</b>
              <div style="display:flex;gap:5px;align-items:center">
                <span onclick="APP06.setReplyFloor('${post.id}','${f.no}','${f.author}')" style="font-size:10px;color:#6366F1;font-weight:800;cursor:pointer">回复</span>
                <span class="m06-like ${fLiked?'on':''}" onclick="APP06.clickLike('${f.id}','${f.no}·${f.author}')">👍 ${fLikesNum}</span>
              </div>
            </div>
            <div>${parseMasks(f.txt, f.id)}</div>
          </div>`;
        }).join("")}
        <div style="display:flex;gap:6px;margin-top:9px">
          <input type="text" class="m06-inp" value="${st.replyDrafts[post.id]||''}" oninput="APP06.silentReply('${post.id}',this.value)" placeholder="${replyHint}">
          <button class="m06-btn" onclick="APP06.sendReply('${post.id}',${isWall})" style="background:#311042;color:#F9A8D4">盖楼</button>
        </div>
      </div>`;
    }).join("");
  }

  function draw() {
    P.stage().style.background = st.dark ? "#0E1017" : "#F4F5F9";
    const isWall = (st.zone === "wall");
    P.stage().innerHTML = `<style>${css}</style>
      <div class="m06-wrap ${st.dark?'m06-dark':'m06-light'}">
        <div class="m06-hero">
          <div class="m06-row">
            <span style="font-size:13px;font-weight:900;color:#F9A8D4">🎭 MASK BBS PRO · 深水区八卦 ⇄ 圈层表白墙</span>
            <div style="display:flex;gap:5px">
              <button onclick="APP06.togglePostBox()" style="padding:3px 9px;border-radius:99px;border:none;background:#F43F5E;color:#FFF;font-size:10px;font-weight:900;cursor:pointer">➕发帖/投稿</button>
              <button onclick="APP06.toggleSkin()" style="padding:3px 8px;border-radius:99px;border:1px solid #F9A8D4;background:transparent;color:#F9A8D4;font-size:10px;cursor:pointer">${st.dark?"☀️":"🌙"}</button>
            </div>
          </div>
          <div class="m06-row" style="margin-top:7px;font-size:11px;color:#FDE047"><span>当前马甲：<b>${MASKS.at(st.maskIdx)}</b></span><span onclick="APP06.switchMask()" style="text-decoration:underline;cursor:pointer">↻ 切换马甲</span></div>
          <div class="m06-zones">
            <div class="m06-zbtn ${!isWall?'on':''}" onclick="APP06.setZone('deep')">🔥 深水吃瓜区 (${deepList.length}帖·每帖6+评)</div>
            <div class="m06-zbtn ${isWall?'on':''}" onclick="APP06.setZone('wall')">💌 圈层表白墙 (${wallList.length}帖·每帖6+评)</div>
          </div>
        </div>
        <div class="m06-tools">
          <div class="m06-tbtn ${st.allUnmasked?'on':''}" onclick="APP06.toggleAllMasks()">${st.allUnmasked?"🔒恢复黑条":"🔓全刮开"}</div>
          <div class="m06-tbtn ${st.onlyLz?'on':''}" onclick="APP06.toggleFilter('onlyLz')">👁️只看楼主</div>
          <div class="m06-tbtn ${st.onlyChar?'on':''}" onclick="APP06.toggleFilter('onlyChar')">🔥只看他</div>
          <div class="m06-tbtn ${st.traceOpen?'on':''}" onclick="APP06.toggleTrace()">🕵️查IP</div>
        </div>
        ${st.traceOpen ? `<div class="m06-card" style="background:linear-gradient(135deg,#1E1B4B,#0F172A);color:#6EE7B7;border:1.5px solid #F43F5E;font-size:11.5px;line-height:1.6"><div style="color:#F43F5E;font-weight:900;margin-bottom:3px">📡 匿名信号源 IP 穿透抓包报告：</div><div>• 锁定账号：<b>${cAnon}</b></div><div>• 物理基站：<b>${cLoc}</b></div><div style="color:#FDE047;margin-top:3px">💡 实锤结论：100% 就是 <b>${cName}</b> 本人披着匿名马甲高强度巡逻护短！</div></div>` : ""}
        ${st.postBoxOpen ? `<div class="m06-card" style="border:2px solid #E11D48"><b style="font-size:12px;color:#E11D48;display:block;margin-bottom:6px">✍️ 在【${isWall?"圈层表白墙":"深水吃瓜区"}】匿名发布新帖：</b><input type="text" class="m06-inp" style="margin-bottom:6px" value="${st.newPostTitle}" oninput="APP06.silentNewPost('newPostTitle',this.value)" placeholder="输入标题..."><div style="display:flex;gap:6px"><input type="text" class="m06-inp" value="${st.newPostBody}" oninput="APP06.silentNewPost('newPostBody',this.value)" placeholder="输入正文（可用 [[文字]] 给重点打黑条）..."><button class="m06-btn" onclick="APP06.submitNewPost()" style="background:linear-gradient(135deg,#E11D48,#9333EA);color:#FFF">🚀发布</button></div></div>` : ""}
        ${renderPostList(isWall ? wallList : deepList, isWall)}
      </div>`;
  }
  window.__PRISM_RERENDER = draw;
  draw();
};

/* ==================== 终端 08：云端黑胶音乐馆 Pro 完全体 ==================== */
window.PRISM_PRO[8] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const cLocBase = (D.charCity || "深夜书房").split("·").at(0).trim();
  const uLocBase = (D.userCity || "卧室窗边").split("·").at(0).trim();

  const DEFAULT_PLS = [
    {
      id: "pl1", owner: "char", locked: false, tag: `🖤 ${cName}的公开常听`, title: "深夜归途 · 副驾有她的微醺慢歌",
      tracks: [
        { id: "t1", name: "Nocturne in E-Flat Major (夜曲)", art: "Chopin · 黑胶原声", dur: "04:18", notes: [261.6,329.6,392,523.2], secret: `✒️ ${cName}的听歌批注：“初见 ${uName} 那晚空气里流淌的旋律，从第一眼起就没想过放手。”` },
        { id: "t2", name: "La Vie En Rose (玫瑰人生)", art: "Louis Armstrong", dur: "03:25", notes: [293.6,369.9,440,587.3], secret: `✒️ ${cName}的听歌批注：“每次看到她弯起眼睛冲我笑，满脑子都是这首曲子。”` },
        { id: "t3", name: "Fly Me To The Moon", art: "Frank Sinatra", dur: "02:28", notes: [329.6,415.3,493.8,659.2], secret: `✒️ ${cName}的听歌批注：“吹晚风时她靠在我肩头轻轻哼过的爵士，百听不厌。”` },
        { id: "t4", name: "Clair de Lune (月光曲)", art: "Debussy", dur: "05:03", notes: [246.9,311.1,369.9,493.8], secret: `✒️ ${cName}的听歌批注：“哄家里浅眠的小朋友入睡专用的大提琴与钢琴二重奏。”` }
      ]
    },
    {
      id: "pl2", owner: "char", locked: true, tag: "🔒 他的深夜私密歌单", title: `【仅自己可见】想把${uName}藏进怀里的第1001夜`,
      tracks: [
        { id: "t5", name: "Voice #01 · 深夜贴耳低喃清唱", art: `${cName} (未公开私录)`, dur: "02:18", notes: [220,277.1,329.6,440], secret: `🎧 [私密录音内容] 微醺后贴着麦克风低哑清唱的哄睡曲，尾音带着一声极轻的吻：“晚安，我的全世界。”` },
        { id: "t6", name: "Earned It (午夜偏执版)", art: "The Weeknd", dur: "04:37", notes: [196,246.9,293.6,392], secret: `✒️ [绝密批注] “看她偷穿我那件宽大衬衫时脑子里循环的旋律……今晚回去不准她脱。”` },
        { id: "t7", name: "Heartbeat 138 BPM · 拥吻实录采样", art: `${cName} Exclusive`, dur: "01:45", notes: [174.6,220,261.6,349.2], secret: `🎧 [私密录音内容] 把你抱在怀里深吻时偷偷录下的双人心跳交叠声与温热呼吸。` },
        { id: "t8", name: "I Love You 3000 (Acoustic)", art: "Stephanie Poetri", dur: "03:29", notes: [261.6,329.6,392,493.8], secret: `✒️ [绝密批注] “趁她在副驾熟睡时，偷偷十指紧扣听了一整路的歌。”` }
      ]
    },
    {
      id: "pl3", owner: "user", locked: false, tag: `🦢 ${uName}的最爱歌单`, title: `${uName}的日常灵感 · 微醺收藏夹`,
      tracks: [
        { id: "t9", name: "City of Stars (星光之城)", art: "Duet Version", dur: "02:29", notes: [293.6,349.2,440,587.3], secret: `✨ 互动记录：${cName} 昨晚偷偷把这首歌设为了你的专属来电铃声。` },
        { id: "t10", name: "Lover (First Dance)", art: "Taylor Swift", dur: "03:41", notes: [329.6,392,493.8,659.2], secret: `✨ 互动记录：${cName} 在这首歌底下偷偷点了 99 次红心。` },
        { id: "t11", name: "Mystery of Love", art: "Sufjan Stevens", dur: "04:08", notes: [261.6,311.1,392,523.2], secret: `✨ 互动记录：雨天窝在一起看书听雨时的首选背景曲。` }
      ]
    }
  ];

  const rawPls = D.playlists || D.charPlaylists;
  const PLAYLISTS = (Array.isArray(rawPls) && rawPls.length >= 2) ? rawPls.map((pl, pi) => ({
    id: "pl_" + pi, owner: pl.owner || (pi < 2 ? "char" : "user"), locked: !!pl.locked,
    tag: pl.tag || (pl.locked ? "🔒 他的私密歌单" : `💿 精选歌单`),
    title: pl.title || pl.name || "私人黑胶歌单",
    tracks: (Array.isArray(pl.tracks) && pl.tracks.length) ? pl.tracks.map((t, ti) => ({
      id: "trk_" + pi + "_" + ti, name: t.name || t.title || "典藏曲目", art: t.art || t.artist || cName,
      dur: t.dur || "03:45", notes: [261.6,329.6,392,523.2], secret: t.secret || t.note || `✒️ ${cName}的听歌心事批注`
    })) : DEFAULT_PLS.at(pi % DEFAULT_PLS.length).tracks
  })) : DEFAULT_PLS;

  const rawCmts = D.comments || D.hotComments;
  const COMMENTS = (Array.isArray(rawCmts) && rawCmts.length >= 5) ? rawCmts.map((c, i) => ({
    id: i + 1, pin: !!(c.pin || c.isPin || i === 0), isChar: !!(c.isChar || c.u === cName),
    u: c.u || c.user || "云村听友", loc: c.coord || c.loc || cLocBase, time: c.time || "深夜",
    lk: Number(c.lk || c.likes) || (1200 + i * 350), liked: false, song: c.song || "《夜曲》", t: c.t || c.txt || c.text || "好听！",
    reply: Array.isArray(c.sub) ? c.sub.at(0) : (c.reply || "")
  })) : [
    { id: 1, pin: true, isChar: true, u: cName, loc: cLocBase, time: "凌晨 02:15", lk: 9999, liked: false, song: "《Nocturne (夜曲)》", t: `第一眼看到 ${uName} 的时候耳边放的就是这首曲子。当时就在心里笃定，哪怕把世界掀过来，也一定要把她护在怀里一辈子。`, reply: `${uName} 回复 ${cName}：原来你从那么早就在偷偷惦记我啦！` },
    { id: 2, pin: false, isChar: true, u: cName, loc: cLocBase, time: "昨天 23:40", lk: 5200, liked: false, song: "《Clair de Lune (月光曲)》", t: "家里小朋友浅眠怕吵。今晚外头风大，已经把行程全部提前处理完，赶在零点前回去抱紧她睡。" },
    { id: 3, pin: false, isChar: false, u: uName, loc: uLocBase, time: "昨天 21:10", lk: 3410, liked: true, song: "《La Vie En Rose》", t: "有人嘴上催我早点休息，结果自己坐在旁边安安静静陪了我一整晚，还剥了一满碟果仁~", reply: `${cName} 回复 ${uName}：不守着你，谁给你捂冰凉的手脚？` },
    { id: 4, pin: false, isChar: false, u: "圈内死党", loc: cLocBase, time: "前天", lk: 1890, liked: false, song: "《深夜归途歌单》", t: "破案了！上次坐他的车想切首摇滚，车载屏幕直接弹窗警告『专属歌单禁止切换』，差点被他半路赶下车！" },
    { id: 5, pin: false, isChar: false, u: "云村磕学家", loc: "星河漫游", time: "3天前", lk: 2650, liked: false, song: "《Nocturne (夜曲)》", t: "救命，在黑胶评论区磕到了绝美神仙爱情！字里行间全是藏不住的偏爱与占有欲！" },
    { id: 6, pin: false, isChar: true, u: cName, loc: cLocBase, time: "上周", lk: 6120, liked: false, song: "《Lover》", t: "这首曲子我已经偷偷练熟了，等下次纪念日亲手弹给女主人验收。" }
  ];

  const st = { dark: true, tab: "vinyl", curPlId: PLAYLISTS.at(0).id, curTrk: PLAYLISTS.at(0).tracks.at(0), playing: false, unlocked: false, cmtDraft: "" };
  let audioTimer = null, audioCtx = null;
  function toggleAudioEngine(play, notes) {
    clearInterval(audioTimer); if (!play) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      let step = 0;
      const playNote = () => {
        if (!st.playing) return;
        const freq = (notes || [261.6,329.6,392,523.2]).at(step % 4);
        const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        g.gain.setValueAtTime(0.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.75);
        osc.connect(g); g.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + 0.78); step++;
      };
      playNote(); audioTimer = setInterval(playNote, 850);
    } catch (e) {}
  }

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.v8-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}
.v8-dark{background:#0B0D13;color:#F3F4F6}.v8-light{background:#F7F5F0;color:#1F2937}
.v8-deck{border-radius:20px;padding:15px;margin-bottom:11px;background:linear-gradient(145deg,#181824,#0D0E15);color:#FFF;border:1px solid rgba(243,208,120,.25);box-shadow:0 10px 28px rgba(0,0,0,.45);position:relative;overflow:hidden}
.v8-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.v8-disc-wrap{position:relative;width:156px;height:156px;margin:12px auto;display:flex;align-items:center;justify-content:center;cursor:pointer}
.v8-disc{width:150px;height:150px;border-radius:50%;background:repeating-radial-gradient(circle,#111 0px,#111 4px,#222 5px,#151515 8px);border:3px solid #2A2A35;display:flex;align-items:center;justify-content:center}
.v8-disc.spin{animation:v8Spin 4.5s linear infinite}@keyframes v8Spin{to{transform:rotate(360deg)}}
.v8-core{width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#E11D48,#9333EA);display:flex;align-items:center;justify-content:center;font-size:20px;border:3px solid #FDE047}
.v8-arm{position:absolute;top:-6px;right:12px;width:54px;height:80px;border-right:3.5px solid #D4AF37;border-bottom:3.5px solid #D4AF37;border-radius:0 0 18px 0;transform-origin:top right;transform:rotate(-28deg);transition:transform .4s;pointer-events:none}
.v8-arm.down{transform:rotate(6deg)}
.v8-nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
.v8-nbtn{padding:8px 4px;border-radius:10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;border:1px solid rgba(243,208,120,.28)}
.v8-dark .v8-nbtn{background:#151824;color:#9CA3AF}.v8-light .v8-nbtn{background:#FFF;color:#4B5563}
.v8-nbtn.on{background:linear-gradient(135deg,#E11D48,#BE123C)!important;color:#FFF!important;border-color:transparent!important}
.v8-card{border-radius:15px;padding:13px;margin-bottom:10px}
.v8-dark .v8-card{background:#141722;border:1px solid #252A3D}.v8-light .v8-card{background:#FFF;border:1px solid #E5E7EB}
.v8-trk{padding:9px 10px;border-radius:10px;margin-top:6px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;border:1px solid transparent}
.v8-dark .v8-trk{background:#1B2030}.v8-light .v8-trk{background:#F9FAFB}
.v8-trk.on{border-color:#E11D48;background:rgba(225,29,72,.14)!important}
.v8-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.35);font-size:12px;outline:none;background:#FFF;color:#111}
.v8-dark .v8-inp{background:#0B0D13;color:#F3F4F6;border-color:#374151}
.v8-btn{padding:8px 12px;border-radius:9px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP08 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;P.vibrate(12);draw();},
    togglePlay(){
      st.playing = !st.playing; P.vibrate(20); toggleAudioEngine(st.playing, st.curTrk.notes);
      if (st.playing) { P.burst("🎵","rise",10); P.toast(`💿 唱针已压盘：《${st.curTrk.name}》`); P.log(`在黑胶音乐馆压下唱针播放《${st.curTrk.name}》`); }
      draw();
    },
    pickPlaylist(plId){
      const pl = PLAYLISTS.find(x => x.id === plId); if (!pl) return;
      if (pl.locked && !st.unlocked) {
        st.unlocked = true; P.vibrate([30,40,30]); P.playTrack("synth"); P.burst("🔓","rise",14);
        P.toast(`🔓 密码破译成功！已解锁 ${cName} 的深夜私密歌单！`);
        P.log(`破译密码打开了${cName}设为『仅自己可见』的深夜私密歌单《${pl.title}》`);
      }
      st.curPlId = plId; st.curTrk = pl.tracks.at(0); st.playing = true; toggleAudioEngine(true, st.curTrk.notes); draw();
    },
    playTrack(plId, trkId){
      const pl = PLAYLISTS.find(x => x.id === plId), trk = pl && pl.tracks.find(x => x.id === trkId); if (!trk) return;
      st.curPlId = plId; st.curTrk = trk; st.playing = true; P.vibrate(18); P.burst("🎶","rise",8); toggleAudioEngine(true, trk.notes);
      P.log(`在黑胶音乐馆点播《${trk.name}》，查看批注：【${trk.secret}】`, true); draw();
    },
    likeComment(cid){
      const c = COMMENTS.find(x => x.id === cid); if (!c) return;
      c.liked = !c.liked; c.lk += c.liked ? 1 : -1; P.vibrate(15); P.playTone(780,"triangle",0.05,0.04);
      if (c.liked) { P.burst("❤️","rise",6); P.toast(`❤️ 乐评点赞 +1（${c.lk}）！`); P.log(`给「${c.u}」的乐评点了赞`, true); }
      draw();
    },
    silentCmt(v){ st.cmtDraft = v; },
    sendCmt(){
      const v = (st.cmtDraft || "").trim(); if (!v) { P.toast("请先输入乐评内容"); return; }
      COMMENTS.unshift({ id: Date.now(), pin: false, isChar: false, u: uName, loc: uLocBase, time: "刚刚", lk: 520, liked: true, song: `《${st.curTrk.name}》`, t: v, reply: `${cName} 秒回：抓到我家小朋友深夜写乐评了。这首歌以后每次响起，我都在你身边。` });
      st.cmtDraft = ""; P.vibrate(25); P.playTrack("clink"); P.burst("💿","rise",12); P.toast("✨ 乐评已发布！他 1 秒跟评回复了你！");
      P.log(`在《${st.curTrk.name}》下写下乐评：“${v}”，收到${cName}的秒回`); draw();
    }
  };

  function draw() {
    P.stage().style.background = st.dark ? "#0B0D13" : "#F7F5F0";
    let subHtml = "";
    if (st.tab === "vinyl") {
      subHtml = PLAYLISTS.map(pl => {
        const isCur = (pl.id === st.curPlId), isLocked = (pl.locked && !st.unlocked);
        return `<div class="v8-card" style="border:${isCur?'1.5px solid #E11D48':''}">
          <div class="v8-row" onclick="APP08.pickPlaylist('${pl.id}')" style="cursor:pointer">
            <div><span style="font-size:10px;padding:2px 7px;border-radius:6px;background:rgba(225,29,72,.15);color:#F43F5E;font-weight:900">${pl.tag}</span><div style="font-size:13px;font-weight:900;margin-top:4px">${pl.title}</div></div>
            <button class="v8-btn" style="background:${isLocked?'#F59E0B':(isCur?'#E11D48':'rgba(148,163,184,.2)')};color:#FFF">${isLocked?"🔓 破译解锁":(isCur?"● 展开中":"展开歌单")}</button>
          </div>
          ${(!isLocked && isCur) ? `<div style="margin-top:8px">${pl.tracks.map((t, idx) => `<div class="v8-trk ${st.curTrk.id===t.id?'on':''}" onclick="APP08.playTrack('${pl.id}','${t.id}')"><div><div style="font-size:12px;font-weight:800">${st.curTrk.id===t.id?(st.playing?"🔊 ":"▶️ "):`0${idx+1}. `}${t.name}</div><div style="font-size:10.5px;opacity:.68;margin-top:2px">${t.art} · ${t.dur}</div></div><span style="font-size:11px;font-weight:900;color:#F43F5E">${st.curTrk.id===t.id?(st.playing?"播放中":"已选中"):"点播 ▸"}</span></div>`).join("")}</div>` : ""}
        </div>`;
      }).join("");
    } else if (st.tab === "dna") {
      subHtml = `<div class="v8-card" style="background:linear-gradient(135deg,#1E1B4B,#311042);color:#FFF">
        <div class="v8-row"><div><div style="font-size:11px;color:#F9A8D4">🧬 双人黑胶声波共鸣报告</div><b style="font-size:15px">灵魂听歌契合度：99.9%</b></div><span style="font-size:26px">👩‍❤️‍👨</span></div>
        <p style="font-size:12px;line-height:1.65;margin:10px 0;opacity:.92">${(D.dnaReport&&D.dnaReport.desc)||`监测到 ${cName} 在过去 365 个深夜里，与你同时收听同一首慢歌的重合时长高达 1,420 小时。每当你失眠切歌，他的私人账号都在后台同步跟着你切换。`}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${((D.dnaReport&&D.dnaReport.tags)||["深夜旋律同频","慢歌偏爱","低音控","专属哄睡频率","100%听歌默契"]).map(tg => `<span style="padding:4px 9px;border-radius:99px;background:rgba(255,255,255,.14);font-size:10.5px;font-weight:800">✦ ${tg}</span>`).join("")}</div>
      </div>`;
    } else {
      subHtml = `<div class="v8-card"><b style="font-size:12.5px;display:block;margin-bottom:7px">✍️ 在《${st.curTrk.name}》下写下深夜乐评：</b><div style="display:flex;gap:6px"><input type="text" class="v8-inp" value="${st.cmtDraft}" oninput="APP08.silentCmt(this.value)" placeholder="写下听歌心情..."><button class="v8-btn" onclick="APP08.sendCmt()" style="background:#E11D48;color:#FFF">发布乐评</button></div></div>` +
      COMMENTS.map(c => `<div class="v8-card" style="${c.pin?'border:1.5px solid #F43F5E':''}"><div class="v8-row" style="margin-bottom:5px"><div><b style="font-size:12px;color:${c.isChar?'#F43F5E':'inherit'}">${c.pin?"📌 [置顶热评] ":""}${c.u}</b><div style="font-size:10px;opacity:.65">📍 ${c.loc} · ${c.time} · 评 ${c.song}</div></div><button onclick="APP08.likeComment(${c.id})" style="padding:4px 10px;border-radius:99px;border:1px solid ${c.liked?'#E11D48':'rgba(148,163,184,.35)'};background:${c.liked?'rgba(225,29,72,.14)':'transparent'};color:${c.liked?'#F43F5E':'inherit'};font-size:10.5px;font-weight:900;cursor:pointer">${c.liked?"❤️ 已赞 ":"🤍 赞 "}${c.lk}</button></div><div style="font-size:12px;line-height:1.62">${c.t}</div>${c.reply ? `<div style="margin-top:7px;padding:7px 10px;border-radius:9px;background:rgba(225,29,72,.09);font-size:11.5px;color:#F43F5E;font-weight:700">${c.reply}</div>` : ""}</div>`).join("");
    }
    P.stage().innerHTML = `<style>${css}</style><div class="v8-wrap ${st.dark?'v8-dark':'v8-light'}"><div class="v8-deck"><div class="v8-row"><span style="font-size:12.5px;font-weight:900;color:#FDE047">💿 VINYL ARCHIVE · 24Bit 黑胶唱针压盘音乐馆</span><button onclick="APP08.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #FDE047;background:transparent;color:#FDE047;font-size:10px;cursor:pointer">${st.dark?"☀️暖昼":"🌙黑金"}</button></div><div class="v8-disc-wrap" onclick="APP08.togglePlay()"><div class="v8-disc ${st.playing?'spin':''}"><div class="v8-core">🎵</div></div><div class="v8-arm ${st.playing?'down':''}"></div></div><div style="text-align:center"><div style="font-size:14px;font-weight:900">${st.curTrk.name}</div><div style="font-size:11px;color:#9CA3AF;margin-top:2px">${st.curTrk.art} · ${st.curTrk.dur}</div><div style="margin:8px 0;padding:8px 11px;border-radius:10px;background:rgba(255,255,255,.07);font-size:11.5px;line-height:1.55;color:#FDE047">${st.curTrk.secret}</div><button onclick="APP08.togglePlay()" class="v8-btn" style="background:linear-gradient(135deg,#E11D48,#9333EA);color:#FFF;padding:8px 22px;border-radius:99px">${st.playing?"⏸️ 抬起唱针暂停":"▶️ 压下唱针播放真音轨"}</button></div></div><div class="v8-nav"><div class="v8-nbtn ${st.tab==='vinyl'?'on':''}" onclick="APP08.setTab('vinyl')">📀 双人歌单(${PLAYLISTS.length})</div><div class="v8-nbtn ${st.tab==='dna'?'on':''}" onclick="APP08.setTab('dna')">🧬 共鸣DNA(99.9%)</div><div class="v8-nbtn ${st.tab==='cmts'?'on':''}" onclick="APP08.setTab('cmts')">💬 深夜乐评(${COMMENTS.length})</div></div>${subHtml}</div>`;
  }
  window.__PRISM_RERENDER = draw;
  draw();
};

/* ==================== 终端 09：网易云红白同频听歌房 Pro 完全体 ==================== */
window.PRISM_PRO[9] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";

  const DEFAULT_TRACKS = [
    {
      id: 1, title: "City of Stars (双人同频慢享版)", artist: "Duet Acoustic", dur: "03:45", notes: [261.6,329.6,392,523.2],
      whisper: `🎧 ${cName}耳畔低语：“听到这句钢琴前奏就想抱紧你……乖，耳机戴稳，我马上就到你身边了。”`,
      lyrics: [
        "City of stars, are you shining just for me?",
        "漫天星光，是否只为我们两人闪耀？",
        `🌆 [${cName}同步调柔了你的左声道音量，低沉呼吸声顺着耳机传来]`,
        "直到在人海里握住你微凉的指尖 · 心跳彻底同频",
        `💍 [他在耳机那头轻笑了一声：“故事没有尾声，我们是一辈子。”]`
      ]
    },
    {
      id: 2, title: "La Vie En Rose (微醺爵士版)", artist: "Louis Armstrong", dur: "03:25", notes: [293.6,369.9,440,587.3],
      whisper: `🎧 ${cName}耳畔低语：“满室星光都不及你朝我笑的那一眼。”`,
      lyrics: [
        "Hold me close and hold me fast",
        "The magic spell you cast, this is la vie en rose",
        "当你靠近我怀里，整个世界都化作了玫瑰色",
        `🌹 [${cName}在听歌房为你点亮了漫天玫瑰花瓣特效]`,
        "When you press me to your heart, I'm in a world apart"
      ]
    },
    {
      id: 3, title: "Clair de Lune (月光助眠曲)", artist: "Debussy · Cello & Piano", dur: "05:03", notes: [349.2,440,523.2,698.4],
      whisper: `🎧 ${cName}耳畔低语：“无论窗外是什么天气，只要你在身边，四季都是暖的。”`,
      lyrics: [
        "清澈温柔的钢琴泛音如月光洒满床头",
        `🍂 [他隔着连麦通道低声跟着哼唱了一段温柔旋律]`,
        "夜风轻拂窗纱 · 呼吸在静谧夜色里交织缠绕",
        "闭上眼睛，今夜好梦有我守着你"
      ]
    },
    {
      id: 4, title: "Lover (First Dance Remix)", artist: "Taylor Swift", dur: "03:41", notes: [246.9,311.1,369.9,493.8],
      whisper: `🎧 ${cName}耳畔低语：“这首歌已经加入我们的专属纪念曲库了，喜欢吗？”`,
      lyrics: [
        "Can I go where you go?",
        "Can we always be this close forever and ever?",
        "我们能永远像此刻一样亲密无间吗？",
        "🕯️ [他轻轻敲了敲麦克风，示意你听这一句]",
        "Take me out, and take me home. You're my Lover."
      ]
    },
    {
      id: 5, title: `${cName}未公开私录 · 深夜贴耳晚安低哄`, artist: `${cName} (Exclusive)`, dur: "03:00", notes: [220,277.1,329.6,440],
      whisper: `🎧 ${cName}耳畔低语：“专门录给你一个人听的助眠音轨，闭上眼睛乖乖听完。”`,
      lyrics: [
        "🎙️ [00:00 · 极轻的衣料摩挲声，随后是低沉沙哑的贴耳低语]",
        `“${uName}，这么晚还不睡，是不是又在被窝里偷偷玩手机？”`,
        "“把被子往上拉一点盖住肩膀，别着凉。”",
        "“今天累坏了吧……乖，闭上眼睛，数到十我就过来抱紧你睡。”"
      ]
    }
  ];

  const TRACKS = (Array.isArray(D.tracks) && D.tracks.length >= 3) ? D.tracks.map((t, i) => ({
    id: i + 1, title: t.title || t.name || "同频曲目", artist: t.artist || t.art || cName, dur: t.dur || "03:40",
    notes: DEFAULT_TRACKS.at(i % DEFAULT_TRACKS.length).notes,
    whisper: t.hisWhisper || t.whisper || `🎧 ${cName}耳畔低语：“耳机分你一半，心跳也分你一半。”`,
    lyrics: (Array.isArray(t.lyrics) && t.lyrics.length) ? t.lyrics : DEFAULT_TRACKS.at(i % DEFAULT_TRACKS.length).lyrics
  })) : DEFAULT_TRACKS;

  const rawChats = D.chatLogs || D.syncChats;
  const CHATS = (Array.isArray(rawChats) && rawChats.length >= 4) ? rawChats.map(c => ({
    who: c.who || "char", t: c.t || c.txt || c.text || "…"
  })) : [
    { who: "sys", t: `💿 双人红白耳机已连接 · 当前同频收听达 ${D.listenMins || 520} 分钟` },
    { who: "char", t: "看你还在线，就知道我家小猫还没睡，拉你进听歌房哄你休息。" },
    { who: "me", t: "明明是你自己也没睡，还在忙呢~" },
    { who: "char", t: "已经收尾往回赶了。怕你一个人觉得安静，先用耳机陪着你。" },
    { who: "me", t: "我把听歌房里的白噪音也打开啦，听着超安心~" },
    { who: "char", t: "嗯，我还偷偷往列表最后一首塞了一条专门录给你的晚安音轨，切过去听听看？" },
    { who: "sys", t: `💓 双方心率在 ${D.bpm || 96} BPM 触发完美共振！` },
    { who: "char", t: "耳机别摘，等我推门进来直接从背后抱住你。" }
  ];

  const st = { dark: true, trkIdx: 0, lyricIdx: 0, playing: true, bpm: Number(D.bpm) || 96, mins: Number(D.listenMins) || 520, noises: { rain: true, fire: true, wave: false, breath: true }, chatDraft: "" };
  let bgmTimer = null, actx = null;
  function syncSound() {
    clearInterval(bgmTimer); if (!st.playing) return;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      let step = 0;
      const tick = () => {
        if (!st.playing) return;
        const freq = (TRACKS.at(st.trkIdx).notes || [261.6,329.6,392,523.2]).at(step % 4);
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(freq, actx.currentTime);
        g.gain.setValueAtTime(0.06, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.8);
        o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.82); step++;
      };
      tick(); bgmTimer = setInterval(tick, 950);
    } catch (e) {}
  }

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.l9-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}
.l9-dark{background:#0D0F18;color:#F3F4F6}.l9-light{background:#FFF5F5;color:#1F2937}
.l9-hero{border-radius:20px;padding:15px;margin-bottom:11px;background:linear-gradient(145deg,#2A0815,#111424);color:#FFF;border:1px solid rgba(244,63,94,.3)}
.l9-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.l9-ear-box{display:flex;align-items:center;justify-content:space-around;margin:12px 0;padding:10px;border-radius:14px;background:rgba(255,255,255,.06)}
.l9-cord{flex:1;height:2.5px;background:linear-gradient(90deg,#F43F5E,#FFF,#38BDF8);margin:0 10px;position:relative;cursor:pointer}
.l9-card{border-radius:15px;padding:13px;margin-bottom:10px}
.l9-dark .l9-card{background:#151928;border:1px solid #262D42}.l9-light .l9-card{background:#FFF;border:1px solid #FECDD3}
.l9-lyric{padding:7px 10px;border-radius:9px;margin:4px 0;font-size:12px;text-align:center;cursor:pointer;transition:all .2s}
.l9-lyric.on{background:rgba(244,63,94,.18);color:#FB7185;font-weight:900}
.l9-nbtn{padding:8px 6px;border-radius:10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;border:1px solid rgba(148,163,184,.3)}
.l9-nbtn.on{background:#E11D48;color:#FFF;border-color:#E11D48}
.l9-trk{padding:8px 10px;border-radius:9px;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;font-size:11.5px;cursor:pointer}
.l9-dark .l9-trk{background:#1C2236}.l9-light .l9-trk{background:#FFF1F2}
.l9-trk.on{border:1.5px solid #F43F5E;background:rgba(244,63,94,.15)!important}
.l9-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.35);font-size:12px;outline:none;background:#FFF;color:#111}
.l9-dark .l9-inp{background:#0D0F18;color:#F3F4F6;border-color:#374151}
.l9-btn{padding:8px 12px;border-radius:9px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP09 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    togglePlay(){ st.playing = !st.playing; P.vibrate(18); syncSound(); draw(); },
    pickTrack(idx){
      st.trkIdx = idx; st.lyricIdx = 0; st.playing = true;
      const t = TRACKS.at(idx); P.vibrate(20); P.burst("🎧","rise",10); syncSound();
      P.log(`在同频听歌房切歌至《${t.title}》，${cName}低语：${t.whisper}`); draw();
    },
    tapLyric(lIdx){
      st.lyricIdx = lIdx; const line = TRACKS.at(st.trkIdx).lyrics.at(lIdx);
      P.vibrate(15); P.playTone(660,"sine",0.06,0.04); P.toast(`💬 歌词共鸣：“${line}”`);
      P.log(`在同频听歌房点击歌词「${line}」与${cName}触发共鸣`, true); draw();
    },
    pullCord(){
      st.bpm = Math.min(148, st.bpm + 12);
      CHATS.push({ who: "sys", t: `⚡ ${uName} 轻轻拽了一下红白耳机线，双方心率飙升至 ${st.bpm} BPM！` });
      CHATS.push({ who: "char", t: "别拽耳机线撩我……再拽等会儿见面直接按进怀里吻你。" });
      P.vibrate([40,50,60]); P.playTrack("heartbeat"); P.burst("💓","rise",14);
      P.toast(`💓 拽耳机线成功！他的心率飙升至 ${st.bpm} BPM！`);
      P.log(`在同频听歌房轻轻拽了拽红白耳机线，引得${cName}心率飙升至${st.bpm}BPM`); draw();
    },
    toggleNoise(k, label){
      st.noises[k] = !st.noises[k]; P.vibrate(14); P.playTone(520,"sine",0.05,0.04);
      P.toast(`${st.noises[k]?"🔊 已开启":"🔇 已关闭"}环境伴音：【${label}】`); draw();
    },
    silentChat(v){ st.chatDraft = v; },
    sendChat(){
      const v = (st.chatDraft || "").trim(); if (!v) { P.toast("请先输入伴听私语"); return; }
      CHATS.push({ who: "me", t: v });
      CHATS.push({ who: "char", t: `（耳机里传来他低沉温柔的轻笑）听见了，“${v}”——乖乖把被子盖好等我。` });
      st.chatDraft = ""; P.vibrate(25); P.playTrack("clink"); P.burst("💌","rise",10);
      P.log(`在同频听歌房私语舱对${cName}说：“${v}”，收到他的温柔秒回`); draw();
    }
  };

  function draw() {
    P.stage().style.background = st.dark ? "#0D0F18" : "#FFF5F5";
    const curT = TRACKS.at(st.trkIdx);
    P.stage().innerHTML = `<style>${css}</style>
      <div class="l9-wrap ${st.dark?'l9-dark':'l9-light'}">
        <div class="l9-hero">
          <div class="l9-row"><span style="font-size:13px;font-weight:900;color:#FB7185">🎧 LIVE VINYL SYNC · 红白双人同频听歌房</span><button onclick="APP09.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #FB7185;background:transparent;color:#FB7185;font-size:10px;cursor:pointer">${st.dark?"☀️樱粉":"🌙暗夜"}</button></div>
          <div class="l9-ear-box"><div style="text-align:center"><div style="font-size:24px">🎧🔴</div><b style="font-size:11.5px">${uName} (左耳 L)</b></div><div class="l9-cord" onclick="APP09.pullCord()"><div style="position:absolute;top:-18px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:10px;color:#FDE047;font-weight:900">💓 ${st.bpm} BPM · 点此拽耳机线</div></div><div style="text-align:center"><div style="font-size:24px">🔵🎧</div><b style="font-size:11.5px">${cName} (右耳 R)</b></div></div>
          <div style="text-align:center;margin-bottom:8px"><div style="font-size:14px;font-weight:900">${curT.title}</div><div style="font-size:11px;opacity:.75;margin-top:2px">${curT.artist} · 已同频陪伴 ${st.mins} 分钟</div></div>
          <div style="padding:8px 11px;border-radius:10px;background:rgba(244,63,94,.16);border-left:3px solid #F43F5E;font-size:11.5px;line-height:1.55;margin-bottom:10px">${curT.whisper}</div>
          <div style="padding:8px;border-radius:12px;background:rgba(0,0,0,.35);margin-bottom:10px"><div style="font-size:10px;color:#9CA3AF;text-align:center;margin-bottom:4px">👇 点击任意歌词触发双人声波共鸣：</div>${curT.lyrics.map((line, li) => `<div class="l9-lyric ${st.lyricIdx===li?'on':''}" onclick="APP09.tapLyric(${li})">${line}</div>`).join("")}</div>
          <div class="l9-row">
            <button onclick="APP09.pickTrack(${(st.trkIdx-1+TRACKS.length)%TRACKS.length})" class="l9-btn" style="background:rgba(255,255,255,.14);color:#FFF">⏮️ 上一首</button>
            <button onclick="APP09.togglePlay()" class="l9-btn" style="flex:1;background:linear-gradient(135deg,#E11D48,#9333EA);color:#FFF">${st.playing?"⏸️ 同步暂停 (真音轨奏鸣中)":"▶️ 开启双人同频真音轨"}</button>
            <button onclick="APP09.pickTrack(${(st.trkIdx+1)%TRACKS.length})" class="l9-btn" style="background:rgba(255,255,255,.14);color:#FFF">下一首 ⏭️</button>
          </div>
        </div>
        <div class="l9-card"><b style="font-size:12px;display:block;margin-bottom:7px">🌧️ 双人助眠环境白噪音混音台：</b><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px">${[{k:"rain",n:"🌧️ 窗外淅沥夜雨"},{k:"fire",n:"🔥 暖阁壁炉柴火"},{k:"wave",n:"🌊 远处温柔潮汐"},{k:"breath",n:`🫁 ${cName}贴耳呼吸`}].map(item => `<div class="l9-nbtn ${st.noises[item.k]?'on':''}" onclick="APP09.toggleNoise('${item.k}','${item.n}')">${st.noises[item.k]?"🔊 ":"🔇 "}${item.n}</div>`).join("")}</div></div>
        <div class="l9-card"><b style="font-size:12px;display:block;margin-bottom:7px">📀 同频待播曲库（共 ${TRACKS.length} 首）：</b>${TRACKS.map((t, idx) => `<div class="l9-trk ${st.trkIdx===idx?'on':''}" onclick="APP09.pickTrack(${idx})"><div><b>0${idx+1}. ${t.title}</b><div style="font-size:10px;opacity:.68">${t.artist}</div></div><span style="color:#F43F5E;font-weight:900">${st.trkIdx===idx?"● 同频中":"切歌 ▸"}</span></div>`).join("")}</div>
        <div class="l9-card">
          <div class="l9-row" style="margin-bottom:8px"><b style="font-size:12px">💬 伴听私语舱（共 ${CHATS.length} 条耳语）</b><span onclick="APP09.pullCord()" style="font-size:10.5px;color:#E11D48;font-weight:900;cursor:pointer">⚡ 拽耳机线撩他</span></div>
          <div style="display:flex;flex-direction:column;gap:7px;max-height:260px;overflow-y:auto;margin-bottom:9px">
            ${CHATS.map(c => c.who === "sys" ? `<div style="text-align:center;font-size:10px;color:#F59E0B;padding:3px 0;font-weight:700">${c.t}</div>` : (c.who === "me" ? `<div style="align-self:flex-end;max-width:80%;background:#E11D48;color:#FFF;padding:7px 11px;border-radius:13px 3px 13px 13px;font-size:11.5px">${c.t}</div>` : `<div style="align-self:flex-start;max-width:82%;background:rgba(148,163,184,.15);padding:7px 11px;border-radius:3px 13px 13px 13px;font-size:11.5px"><b>${cName}：</b>${c.t}</div>`)).join("")}
          </div>
          <div style="display:flex;gap:6px"><input type="text" class="l9-inp" value="${st.chatDraft}" oninput="APP09.silentChat(this.value)" placeholder="隔着耳机跟他说悄悄话..."><button class="l9-btn" onclick="APP09.sendChat()" style="background:#E11D48;color:#FFF">发送耳语</button></div>
        </div>
      </div>`;
  }
  syncSound();
  window.__PRISM_RERENDER = draw;
  draw();
};
