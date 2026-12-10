window.PRISM_V5 = window.PRISM_V5 || {};

window.PRISM_V5[24] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  function it(id, zone, icon, name, tag, brief, layer, smell, play, steal, uv) {
    return {id, zone, icon, name, tag, brief, layer, smell, play, steal, uv: uv || "🔦 UV紫光灯扫描：表面留有他高频摩挲的指印轨迹，可见平时没事就拿出来看。"};
  }

  const BASE_ITEMS = [
    it("c1","coat","👛","手工鳄鱼皮短款钱夹","贴身左胸袋","皮革被体温焐得微热，折角平整","🔍 拆开最内层夹层：没有放银行卡，严丝合缝夹着一张你多年前的单人小照，背面被指腹摩挲得微微起毛。","👃 凑近轻嗅：清冽雪松古龙水混合着他胸口温热的体温。","🖐️ 拿在手里晃晃：他擦着头发走出浴室，眼神一紧伸手想拿回，耳根微热：“怎么翻到这个了……不许抽出来。”","🤫 顺走藏起：把照片连同皮夹揣进你兜里，等他出门摸空口袋找你。","🔦 UV紫光扫描：照片透明覆膜上有无数次夜间指腹轻抚与亲吻留下的微痕。"),
    it("c2","coat","🍬","半盒柠檬海盐软糖 & 暖手宝","大衣右侧兜","他从不吃甜食，口袋里却常年揣着","🔍 翻看包装底部：全是你最喜欢的牌子，每颗糖纸边缘都被他提前剪了小口方便你撕开。","👃 凑近轻嗅：清甜微酸柠檬果香，带着羊绒大衣的暖意。","🖐️ 剥一颗塞进他嘴里：他微怔后顺势含住你的指尖轻吮：“专门给你备防低血糖的，倒喂起我来了？”","🤫 全部没收吃光：把整盒糖揣进自己兜里。","🔦 UV紫光扫描：铁盒内侧用极细记号笔写着你上次低血糖头晕的日期提醒。"),
    it("c3","coat","🔥","S.T.Dupont 纯银朗声打火机 & 烟匣","大衣左侧兜","纯银机身镌刻暗纹，开盖清脆『叮』声","🔍 打开烟匣内盖：20支1mg细支烟只抽了2支，内侧夹着你写的『少抽烟』便签，他每次想抽看到就合上了。","👃 凑近轻嗅：极淡的薄荷烟草混合冷冽银器质感。","🖐️ 把玩清脆开合声：火苗跳起，他走过来握住你的手吹熄：“小心烫手，听你的，这周一口没抽。”","🤫 当场没收禁烟：直接把烟匣和打火机全数没收充公！","🔦 UV紫光扫描：打火机底部刻着隐秘的戒烟倒计时划痕。"),
    it("c4","coat","🎀","你上周弄丢的小珍珠真丝发圈","西装暗袋","你以为掉车里了，原来被他藏在心口","🔍 仔细检视：发圈洗得干干净净，还套在一枚定制纯银素戒上贴着左胸放着。","👃 凑近轻嗅：残留着你的洗发水甜香与他的木质调气息。","🖐️ 拎起发圈质问他：他喉结微滚，坦然接过去绕在自己手腕上：“捡到了就是我的战利品，不退。”","🤫 抢回来绑头发：从他胸口顺回来扎起马尾。","🔦 UV紫光扫描：珍珠表面一尘不染，被他每天贴身擦拭保养。"),
    it("c5","coat","🔑","迈巴赫车钥匙 & 双人私宅主匙","随身钥匙包","沉甸甸金属钥匙扣，挂着一只小玩偶","🔍 翻转钥匙扣背面：挂件是你随手夹娃娃送他的，金属扣内侧激光刻着你的紧急电话。","👃 凑近轻嗅：微凉金属与小牛皮气息。","🖐️ 抛着车钥匙玩：他顺手接住塞回你掌心：“车库所有车都录了你的指纹，想开哪辆随时开。”","🤫 藏起他的车钥匙：今天不准他出门应酬，锁在家里陪我！","🔦 UV紫光扫描：钥匙柄挂绳处有他开会无聊时摩挲玩偶耳朵的痕迹。"),
    it("c6","coat","📱","贴了防窥膜的私人备用手机","公文包内侧","全黑机身只有一个置顶联系人","🔍 指纹唤醒屏幕：锁屏壁纸竟然是你睡着露出一截白皙肩头的侧影！备忘录记满几百条你的喜好。","👃 凑近轻嗅：机身微温，带着他指腹干净的气息。","🖐️ 举着屏幕晃晃：他呼吸一滞，大步过来单手把你圈在怀里抢手机：“……密码怎么试出来的？”","🤫 偷偷换壁纸：在他的私人机里塞满十张我的自拍。","🔦 UV紫光扫描：屏幕只有你的聊天框区域和相册放大区有密集触控指印！"),
    it("c7","coat","🖋️","万宝龙镀铂金149签字钢笔","公文包笔槽","签过无数上亿合同的御用钢笔","🔍 旋开笔帽观察：笔夹内侧极隐蔽处，刻着你们两个人的姓名缩写。","👃 凑近轻嗅：淡淡的松烟蓝黑墨水书卷香。","🖐️ 拔开笔帽在他手背画小猫：他纵容地伸着手腕任你乱画：“明天开董事会我就顶着这个去。”","🤫 顺走拿去写手账：征用他的御用签字笔。","🔦 UV紫光扫描：笔尖金片保养极佳，墨水囊刚换上你喜欢的蓝黑色。"),
    it("c8","coat","💊","铝箔胃药片 & 卡通防水创可贴","公文包暗袋","胃药少了三粒，创可贴却是可爱的兔子图案","🔍 查看药盒背面：胃药是他熬夜加班偷偷吃的，卡通创可贴是怕你穿新鞋磨脚备着的。","👃 凑近轻嗅：清淡薄荷药香。","🖐️ 拿着胃药片皱眉看他：他立刻心虚摸鼻尖：“前两天忙忘点吃饭，今晚喝了你的汤已经不疼了。”","🤫 没收冰咖啡卡并押他去吃饭。","🔦 UV紫光扫描：药盒角落写着『别让她看见担心』六个小字。"),
    it("c9","coat","🎫","两张今晚午夜场的私人影院包厢票","西装右侧袋","刚托人取出来的烫金实体票","🔍 查看座位号：私密影厅 01号双人情侣躺椅包厢，散场时间是凌晨两点。","👃 凑近轻嗅：烫金卡纸的香气。","🖐️ 抖出影院票逗他居心不良：他低头抵着你额头轻笑：“醉翁之意不在电影，敢不敢跟我去？”","🤫 揣进兜里今晚准时拉他去！","🔦 UV紫光扫描：票根背面有防伪暗纹与双人香槟套餐预定码。"),
    it("c10","coat","🧤","黑色小羊皮加绒男士手套(单只)","大衣外兜","怎么只有左手一只手套？","🔍 翻看大衣另一侧：右手手套内衬被他拆改加厚了软绒，专门留着冬天把你的手一起揣进同一个兜里握着。","👃 凑近轻嗅：顶级意大利软羊皮香。","🖐️ 把手伸进他的大手套里比大小：空荡荡大了一圈，他直接把手伸进来与你十指相扣填满。","🤫 顺走当我的暖手捂子。","🔦 UV紫光扫描：掌心处留着上次雪夜牵你手走了两条街的折痕。"),
    it("c11","coat","💳","无字纯黑瑞士私人银行本票夹","公文包底夹","夹着三张已签好名的空白支票","🔍 抽出细看：付款人已签好他的大名并加盖印鉴，收款人与金额栏全空着留给你随便填。","👃 凑近轻嗅：瑞士银行特种防伪纸张味。","🖐️ 扬起空白支票威胁要把他填破产：他眉眼弯弯把笔递给你：“填多少都行，连人带钱一起赔给你。”","🤫 抽走一张填上『罚亲我一百下』收好。","🔦 UV紫光扫描：防伪荧光水印显现出你的名字缩写。"),
    it("c12","coat","🎧","定制黑金主动降噪耳机盒","随身小兜","保护壳内侧贴着防丢贴纸","🔍 打开蓝牙连接记录：最近播放列表全是你平时爱听的歌，他为了和你有共同话题偷偷单曲循环了几百遍。","👃 凑近轻嗅：干爽洁净的随身气息。","🖐️ 分一只耳机塞进自己耳朵：他顺势揽过你的肩把头靠过来陪你一起听。","🤫 把他的蓝牙设备名改成『专属男宠』。","🔦 UV紫光扫描：耳机盒内盖有极小的你的Q版贴纸印。"),

    it("s1","safe","💍","丝绒暗盒 · 尚未送出的高定粉钻戒","书房双层暗格","输入你的生日秒开，丝绒盒静静躺着","🔍 掀开顶盖检视：10克拉粉钻折射璀璨火彩，铂金戒圈内壁刻着『Forever Yours』与精确到毫米的你的指圈号。","👃 凑近轻嗅：高级丝绒礼盒与法国封箱冷香。","🖐️ 直接戴在无名指上伸到他面前：他瞳孔微缩，单膝跪地握紧你的手：“本来想等纪念日……现在套上了就不准摘了。”","🤫 原样放回看他哪天正式求婚。","🔦 UV紫光扫描：钻石腰棱激光防伪码正是你们初遇的日期。"),
    it("s2","safe","📂","牛皮纸绝密档案袋(火漆未拆)","暗格底层","封口盖着私人律师事务所钢印","🔍 挑开绕线偷看内页：全是他名下不动产、股权与私人岛屿的《无条件赠与公证协议》，受益人全签好了你的名字。","👃 凑近轻嗅：厚重棉浆档案纸与火漆蜂蜡味。","🖐️ 拍拍档案袋问他这是什么：他从身后抱住你下巴抵在你肩上：“给你的安全感兜底，全归你管。”","🤫 盖上我的私章收好。","🔦 UV紫光扫描：每页骑缝章下都有他亲手按下的生物红指印。"),
    it("s3","safe","🎟️","泛黄塑封的初遇票根/小票","楠木记忆匣","随手可丢的纸片，却被真空塑封保存","🔍 翻转看塑封背面：用极细钢笔字写着当天的日期、天气，以及『今天第一次听见她叫我名字』。","👃 凑近轻嗅：木匣里的白檀香木气息。","🖐️ 拿出来逗他什么时候这么矫情：他耳尖泛红轻咳：“记性不好，留个物证不行？”","🤫 放进双人纪念册珍藏。","🔦 UV紫光扫描：塑封袋背面有一滴当年他写字时不小心晕开的墨迹。"),
    it("s4","safe","📼","未命名的黑色微型录音磁带","暗格防潮箱","贴着『深夜禁听』手写标签","🔍 插入播放器试听：沙沙电流声后，传来他某次微醺失眠时低哑深情的独白，把不敢当面说的占有欲全录在了里面。","👃 凑近轻嗅：复古磁带微凉塑料味。","🖐️ 当着他的面按下公放键：他脸色微变，一个箭步过来按住暂停键把你抵在桌沿：“……谁允许你翻这个暗格的？”","🤫 转录进我手机当睡前哄睡音频！","🔦 UV紫光扫描：磁带B面还录着一段你睡着时的绵长呼吸声。"),
    it("s5","safe","🩺","被他藏起来的旧伤复查X光片","暗格文件夹","平时嘴硬说早就全好了的手腕旧片","🔍 对着灯光细看医嘱：写着『阴雨天易酸痛，忌过度用力提重物』，他怕你担心一直锁在最底下。","👃 凑近轻嗅：医院胶片微凉干净的气息。","🖐️ 握住他的右手腕心疼地揉按：他反手把你拉进怀里亲了亲发顶：“真不疼了，我家小朋友吹两下早就痊愈了。”","🤫 抽走片子列入重点护理名单。","🔦 UV紫光扫描：胶片袋上记着他每次背着你去做理疗的时间。"),
    it("s6","safe","💌","厚厚一沓你随手写给他的便签纸","丝带束扎盒","从『记得热牛奶』到画的小猪头全攒着","🔍 按时间顺序翻看：连你生气时写的『今晚不理你了』字条都被他压平收藏，旁边批注『哄了半小时哄好了』。","👃 凑近轻嗅：淡淡纸墨香与干玫瑰花瓣香。","🖐️ 一张张翻出来念给他听：他靠在书桌边眼底全是纵容笑意：“你写的每一个字都是文物级别。”","🤫 在最上面新添一张『今天也很喜欢你』。","🔦 UV紫光扫描：每一张便签都被他喷过防虫抗氧化保护喷雾。"),
    it("s7","safe","📿","开过光的平安羊脂白玉扣","锦缎小囊","成色极润的白玉，红绳编得一丝不苟","🔍 看锦囊内侧小笺：是他亲自去山顶古寺一步一阶求回来保你岁岁平安的，红绳是他笨手笨脚亲手编的。","👃 凑近轻嗅：清幽沉静的寺庙檀香。","🖐️ 让他亲手给我戴在脖子上：温润白玉贴上锁骨，他低头吻在玉扣旁：“平平安安，长命百岁。”","🤫 贴身戴进衣领里再也不摘。","🔦 UV紫光扫描：红绳结扣处原本编错了三次拆开重编的痕迹清晰可见。"),
    it("s8","safe","🔑","全球三处秘密安全屋/海岛钥匙","暗格铜环","分别刻着海边、雪山与江南经纬坐标","🔍 查看附带产权卡：全是只登记了你们两个人生物虹膜的私密度假屋，随时可以逃离全世界。","👃 凑近轻嗅：黄铜微涩的金属气息。","🖐️ 晃响铜钥匙选下一站去哪：他挑眉揽住你：“周末就翘班带你飞过去？”","🤫 挑一把海边木屋钥匙揣兜里。","🔦 UV紫光扫描：钥匙柄上用隐形墨水标着各处保险箱密码。"),
    it("s9","safe","🎞️","未洗印的徕卡黑白胶卷(3卷)","恒温防潮格","标签写着『她的四季』","🔍 抽出一小段底片迎光看：全是他平时不声不响抓拍你的笑脸、背影与发脾气鼓腮帮子的瞬间。","👃 凑近轻嗅：复古银盐胶片的味道。","🖐️ 晃着胶卷要求今晚一起去暗房洗出来：他欣然应允：“洗出来贴满整面墙。”","🤫 拿去暗房显影！","🔦 UV紫光扫描：胶卷暗盒上标着精确到秒的拍摄参数。"),
    it("s10","safe","🖋️","一本锁着的纯黑皮面手写账本","暗格夹层","不是公司财报，而是『偏爱流水账』","🔍 翻开内页：记录着从认识第一天起送你的每一件礼物、你随口提过的每一个愿望，已完成打勾，未完成标红。","👃 凑近轻嗅：意大利头层牛皮香。","🖐️ 指着未完成那一栏让他现在兑现：他低笑合上本子把你抱上书桌：“现在就给你打勾。”","🤫 在本子上偷加十条霸王条款。","🔦 UV紫光扫描：空白页写着一行荧光密语：『此生所求，唯她而已』。"),
    it("s11","safe","🍷","你出生年份的罗曼尼康帝火漆封瓶","暗格恒温槽","高价从苏富比拍回来的传世年份酒","🔍 查看酒标手写签：写着『留待大婚/金婚之夜与她共饮』。","👃 凑近轻嗅：百年橡木塞与深邃酒香。","🖐️ 抱起酒瓶问他什么时候开封：他眼神炽热：“只要你点头，今晚就能喝交杯酒。”","🤫 贴上我的专属封条。","🔦 UV紫光扫描：苏富比溯源防伪编码100%真品。"),
    it("s12","safe","🫆","双人泥金手印与一缕缠绕的发丝","紫檀小盒","红丝线把两个人的头发丝系成同心结","🔍 掀开盒盖：趁你熟睡剪下的一小缕发丝，与他的黑发死死缠绕打成结，古人『结发为夫妻』的执念。","👃 凑近轻嗅：沉水香木与发丝清香。","🖐️ 拿着结发红绳笑他占有欲入骨：他坦然认罪吻你唇角：“这辈子下辈子都绑死了，解不开的。”","🤫 再剪一缕系得更紧。","🔦 UV紫光扫描：紫檀木盒内壁刻着八字合婚上上签。"),

    it("b1","bed","👕","塞在他枕头底下的你的真丝睡裙","他的枕头正下方","怪不得这件睡衣在衣柜找了三天没找到！","🔍 掀开羽绒枕抓包：你的香槟色真丝吊带裙被叠得整整齐齐压在他枕芯下，他独自睡前都要闻着你的味道入眠。","👃 凑近轻嗅：你的甜香与他霸道的雪松荷尔蒙彻底交融。","🖐️ 拎起睡裙当场人赃并获：他罕见地僵了一秒，破罐破摔把你拉倒在床铺上：“你不陪我睡的时候，还不准我留个念想？”","🤫 拿走睡裙换成我刚喷了香水的手帕。","🔦 UV紫光扫描：睡裙领口处有他昨晚把脸埋进去深呼吸的明显褶皱。"),
    it("b2","bed","📦","床头柜最底层 · 黑丝绒上锁暗匣","床头暗抽屉","磨砂黑盒，打开后空气瞬间变得暧昧滚烫","🔍 挑开暗扣查看：整整齐齐码着大阔度001铂金装（已拆封少了三只）、免洗水润精华，还有一条天鹅绒细手腕带。","👃 凑近轻嗅：极淡的大马士革玫瑰精油暗香。","🖐️ 指尖勾起那条丝绒腕带挑眉看他：他眸色瞬间暗得吓人，反手扣住你的腕骨压进床垫：“既然自己翻出来了……今晚试试松紧？”","🤫 脸红心跳地顺走藏起那条腕带！","🔦 UV紫光扫描：丝绒腕带内衬竟然已经调节到了刚好贴合你手腕围度的卡扣！"),
    it("b3","bed","🧴","白茶与雪松助眠推拿精油","床头柜二层","玻璃瓶身还剩大半瓶，滴管温润","🔍 查看瓶身刻度：每次你喊腰酸背痛或生理期小腹坠胀时，他都倒在掌心搓热了替你揉按半小时。","👃 凑近轻嗅：温暖治愈的白茶木质芳疗香。","🖐️ 把精油塞进他手里趴在床上哼哼：他无奈失笑，挽起睡衣袖口覆上你的后腰：“遵命，这就上岗。”","🤫 今晚换我倒精油给他按肩颈。","🔦 UV紫光扫描：瓶身上留着他满手精油握瓶时的清晰掌印。"),
    it("b4","bed","📖","翻到一半的书 & 夹着的偷拍拍立得","床头夜灯旁","看似深奥的原版书，书签却大有玄机","🔍 抽出书签细看：是你窝在沙发咬着吸管发呆的抓拍照，背面写着『老婆真可爱』。","👃 凑近轻嗅：好闻的纸张油墨香与床头香薰味。","🖐️ 抽走他的拍立得书签：他伸长手臂把你捞进被窝：“书哪有书签好看。”","🤫 换一张我更美的新照片夹进去。","🔦 UV紫光扫描：书本停留在第52页已经三天没翻页了，光顾着看书签了。"),
    it("b5","bed","🌡️","耳温枪、退烧贴与止痛暖宫包","床头医药格","触手可及的第一顺位抽屉，随时应对半夜突发","🔍 查看有效日期：每个月都被他定期更换最新批次，连温水杯都24小时恒温在52°C放在床头。","👃 凑近轻嗅：干净安心的气息。","🖐️ 摸摸52°C恒温杯壁：心里软成一团，转身抱住他的腰蹭了蹭。","🤫 乖乖喝两口温水润嗓子。","🔦 UV紫光扫描：药盒分类标签全是他亲手贴的夜光贴纸，方便摸黑给你拿药。"),
    it("b6","bed","🎧","单只睡眠降噪耳机 & 助眠音频","枕畔托盘","连接着他的手机，循环播放着同一条音频","🔍 塞进耳朵偷听：里面循环播放的根本不是白噪音，而是某次连麦你睡着后均匀轻浅的呼吸声与一句模糊梦话！","👃 凑近轻嗅：带着他耳廓余温。","🖐️ 戴上一只耳机歪头看他：他伸手替你把碎发别到耳后，声音低柔：“听着你的呼吸声，才不会做噩梦。”","🤫 以后每晚真人在他怀里陪他睡。","🔦 UV紫光扫描：播放器统计显示这条呼吸录音已累计循环播放 1,420 小时。"),
    it("b7","bed","⌚","摘在丝绒盘里的机械表与素圈戒","床头首饰盘","睡前刚摘下，表背还留着他手腕余温","🔍 微距观察素圈戒内壁：内圈刻着你们相爱那天的罗马数字，被长期佩戴摩挲得温润发亮。","👃 凑近轻嗅：冷冽精钢与他手腕脉搏处的木质淡香。","🖐️ 把他宽大的男戒套进我大拇指比划：他握住你的手低笑：“这么喜欢？明早带你去挑一对新的。”","🤫 偷偷戴走他的手表感受尺寸差。","🔦 UV紫光扫描：表盘蓝宝石玻璃下折射出精细机芯律动。"),
    it("b8","bed","🕯️","低温大豆蜡玫瑰侍寝香薰烛","床头香氛台","融化的蜡油只有40°C温润不烫肤","🔍 查看底部铭牌：这是专柜隐藏款低温芳疗烛，融化后可直接滴在后背与腰窝当温热按摩精油推开。","👃 凑近轻嗅：靡丽馥郁的夜玫瑰与琥珀麝香。","🖐️ 点燃烛芯看火光摇曳：他眼神微暗走过来吹灭主灯：“点火的人，今晚可得负责灭火。”","🤫 藏进床头柜最深处留着纪念日用。","🔦 UV紫光扫描：烛杯壁上有上次半夜打翻留下的暧昧蜡滴痕。"),
    it("b9","bed","🧸","被他塞在床头怀里的你的伴睡玩偶","大床内侧","你不在家时他居然抱着你的玩偶睡","🔍 捏捏玩偶耳朵：玩偶脖子上还系着你的一条丝巾，上面喷满了你的同款香水。","👃 凑近轻嗅：满满都是你的香水味混着他的雪松香。","🖐️ 抱起玩偶笑话他幼不幼稚：他面不改色把玩偶丢开，一把将你本人捞进怀里抱紧：“正主回来了，替代品下岗。”","🤫 把玩偶放在我们两个枕头中间。","🔦 UV紫光扫描：玩偶被他手臂圈抱的位置明显凹陷下去一块。"),
    it("b10","bed","📓","床头压着的《梦境碎片速记本》","床头柜夹缝","半夜醒来随手记下的潦草字迹","🔍 翻开最新一页：凌晨03:15写着『梦到她哭着说不要我了，醒来一身冷汗，摸到她在怀里才敢继续睡』。","👃 凑近轻嗅：深夜微凉的纸张味。","🖐️ 捧着他的脸亲亲他眼尾安抚：他闭上眼把掌心覆在你手背上，声音沙哑：“嗯，抓紧了，永远不放手。”","🤫 在那一页下面重重写上『永远不会离开你』。","🔦 UV紫光扫描：那一页纸角有一滴极淡的冷汗浸痕。"),

    it("bt1","bath","👔","脏衣篓顶上 · 领口带浅牙印的白衬衫","浴室脏衣篓","他刚换下来还没来得及让管家送洗","🔍 拎起领口微距检视：左侧锁骨对应的衬衫内领上，蹭着半枚暧昧的口红印，第二颗纽扣线都快被扯松了。","👃 凑近轻嗅：浓郁滚烫的男性荷尔蒙混合着微醺酒气与你的脂粉香。","🖐️ 抖开这件罪证衬衫拿给他看：他倚在浴室玻璃门边擦着腹肌水珠低笑：“谁昨晚挂在我脖子上扯扣子的，忘了？”","🤫 偷偷拿去洗干净收进我的偷穿衣柜！","🔦 UV紫光扫描：衬衫后背肩胛骨处还有两道你情急之下抓出的深折痕！"),
    it("bt2","bath","🪒","德国博朗黑金往复式剃须刀 & 须后水","洗手台镜柜","刚用过还带着温热水珠","🔍 打开镜柜下层：须后水特意换成了你不觉得刺鼻的无酒精温和柑橘木质款，怕扎你脸每天早晚刮两次胡子。","👃 凑近轻嗅：清爽干净的佛手柑与薄荷剃须泡沫香。","🖐️ 伸手摸摸他刚刮完胡子光滑冷白的下巴：他顺势偏头用下颌蹭了蹭你的掌心：“还扎不扎人？”","🤫 拿剃须泡沫在他下巴画白胡子玩。","🔦 UV紫光扫描：镜柜玻璃内侧贴着你的护肤品使用顺序便签。"),
    it("bt3","bath","🫧","少了三分之一的你的水蜜桃沐浴露","淋浴房壁龛","明明旁边放着他的冷冽雪松沐浴露","🔍 拿起瓶身对比：他嘴上嫌你的水蜜桃味太甜，结果刚才洗澡偷偷按了两泵你的沐浴露洗全身！","👃 凑近轻嗅：他刚出浴的皮肤上果然在冷冽雪松底下透着一股清甜水蜜桃香！","🖐️ 凑到他胸口猛吸一口拆穿他偷用我沐浴露：他耳廓微红，一把将你抱上洗手台：“染上你的味道，省得做梦找不到你。”","🤫 以后干脆把他的沐浴露全换成情侣同款。","🔦 UV紫光扫描：你的沐浴露按压泵头上全是他的大拇指印。"),
    it("bt4","bath","🪥","嘴对嘴靠在一起的情侣电动牙刷","大理石洗漱架","一黑一白两支刷头紧挨着像在接吻","🔍 查看摆放角度：每次你随手乱放，他刷完牙都会强迫症似地把两只牙刷的刷头转成面对面贴在一起。","👃 凑近轻嗅：清凉的白桃薄荷牙膏味。","🖐️ 故意把他的黑牙刷转过去背对我：他走过来面无表情又给转回来贴紧你的白牙刷：“不准冷战。”","🤫 给他的牙刷柄贴上一颗粉色小爱心。","🔦 UV紫光扫描：洗漱杯底座刻着『早安吻 & 晚安吻』。"),
    it("bt5","bath","🛁","恒温按摩大浴缸里的玫瑰浴盐球","浴室浴缸边","温水正在缓缓注入，浮着绵密奶泡","🔍 查看浴缸控制屏：水温精准调在最舒服的 39.5°C，旁边冰桶里还镇着两杯微甜起泡酒与草莓。","👃 凑近轻嗅：满室氤氲的大马士革玫瑰蒸汽。","🖐️ 伸手试了试水温回头看他：他解开浴袍系带朝你伸出手：“专门给你放好的热水，一起泡？”","🤫 把浴球全丢进去制造满缸泡泡！","🔦 UV紫光扫描：浴缸枕垫早已按你的身高调好了最舒适的弧度。"),
    it("bt6","bath","💨","金箔吹风机(调在柔和护发档)","镜柜挂架","风温档位永远固定在中温柔风","🔍 查看风嘴：上面吸附着专门吹顺长发的防飞翘风嘴，他每天晚上最享受坐在床边一缕缕帮你把长发吹干。","👃 凑近轻嗅：护发精油的栀子花暖香。","🖐️ 举着吹风机喊手酸让他帮我吹头发：他自然接过吹风机插上电，手指温柔穿过你的发丝：“坐好别动。”","🤫 吹完头发顺便让他帮我做头皮按摩。","🔦 UV紫光扫描：手柄握持处全是他修长手指的习惯握痕。"),
    it("bt7","bath","⚖️","被他调慢了3公斤的智能体脂秤","浴室角落","站上去永远比实际体重轻6斤","🔍 翻转体脂秤底部：原来他怕你天天焦虑减肥不肯好好吃饭，偷偷在后台App里设了『-3.0kg 哄老婆专属偏移量』！","👃 凑近轻嗅：钢化玻璃的微凉气息。","🖐️ 发现了体重秤后台秘密找他算账：他忍俊不禁把你抱起来颠了颠：“本来就轻得像没吃饱的小猫，多吃两口怎么了？”","🤫 罚他今晚多吃两碗饭陪我一起长肉！","🔦 UV紫光扫描：后台日志显示他每天都在看你的营养达标曲线。"),
    it("bt8","bath","🧖‍♂️","挂在暖毛巾架上的50°C烘热大浴巾","智能加热架","蓬松得像云朵一样暖烘烘","🔍 展开浴巾：只要你一进浴室洗澡，他就会提前按开加热键，确保你出浴第一秒裹上的是50°C的温暖。","👃 凑近轻嗅：阳光曝晒后的埃及长绒棉皂香。","🖐️ 张开手臂让他用热浴巾把我包成春卷抱回床上：他连人带浴巾打横抱起，低头亲在你湿漉漉的鼻尖上。","🤫 把他也一起裹进同一条超大浴巾里。","🔦 UV紫光扫描：浴巾边角绣着双人专属家徽。"),

    it("h1","her","👜","我的高定小羊皮随身手袋","梳妆台C位","柔软细腻皮质，锁扣闪着温润金光","🔍 拉开内袋检查：除了气垫口红，居然多了一张他今早悄悄塞进来的百夫长无限额黑金副卡！","👃 凑近轻嗅：你最爱的少女花果沙龙香。","🖐️ 抽出那张多出来的黑卡晃给他看：他系着袖扣神色自然：“包太空了压不住阵，拿去随便刷。”","🤫 心安理得收进卡包待会儿去逛街！","🔦 UV紫光扫描：黑卡背面签名栏写着『凭此卡可支取持卡人全部身家』。"),
    it("h2","her","💄","丝绒正红口红(管身刻着我名字)","化妆包首层","斩男本命色号，膏体顺滑馥郁","🔍 旋出膏体：今天约会刚涂过，待会儿可以在他白衬衫内领或喉结上盖个专属印章。","👃 凑近轻嗅：高级玫瑰脂粉甜香。","🖐️ 捏住他下巴在他唇角涂了一道红痕：他也不躲，顺势低头吻上来把口红印染回你唇上：“礼尚往来。”","🤫 揣进兜里随时补妆留唇印。","🔦 UV紫光扫描：管身刻字是由他亲自手写体激光复刻的。"),
    it("h3","her","🧴","护手霜(蜜桃乌龙香型)","随身侧兜","水润不黏腻，每次涂完他都爱捏你手指","🔍 挤出膏体：质地轻盈丝滑。","👃 凑近轻嗅：清甜多汁的水蜜桃混着清雅乌龙茶香。","🖐️ 挤多了直接抹在他冷白修长的手背上帮他揉开：他十指穿过你的指缝一起涂匀：“现在我们手上是同一个味道了。”","🤫 收好随身滋润指尖。","🔦 UV紫光扫描：铝管尾部被他贴心卷得整整齐齐方便你挤。"),
    it("h4","her","🪞","贝母镶嵌随身双面小圆镜","手袋夹层","精致浮雕镜盒，开合清脆","🔍 打开放大镜：映出此刻眼尾微弯、气色红润的自己。","👃 凑近轻嗅：包里的淡雅香粉气。","🖐️ 举起小镜子把他也照进小小的镜框里：他在镜子里偏头亲了亲你的发丝。","🤫 合上镜子妥善收好。","🔦 UV紫光扫描：镜盒内圈藏着一圈微缩情话雕文。"),
    it("h5","her","🍬","水蜜桃味接吻润喉糖(铁盒装)","手袋小暗袋","清凉酸甜，约会小心机必备","🔍 摇晃小铁盒沙沙作响：心形粉色小糖粒。","👃 凑近轻嗅：浓郁清甜的白桃薄荷香。","🖐️ 自己含一颗在舌尖，仰头拽他领带示意他自己来尝：他眸光骤沉，扣住你后脑勺深深吻下来抢走那颗糖：“……真甜。”","🤫 藏好剩下的糖果留着下次撩他。","🔦 UV紫光扫描：糖盒里混进了一颗他偷偷放进去的求婚戒糖！"),
    it("h6","her","🗝️","他亲手交给你保管的私宅/金库总钥匙","真丝钥匙包","所有对旁人设防的禁地，对你全部敞开","🔍 细看钥匙齿纹：连他最私密的保险库副匙都在这一串上。","👃 凑近轻嗅：真丝袋的淡淡幽香。","🖐️ 晃着钥匙串宣布家里归我接管：他俯身吻你指尖：“连我都是你的，何况房子。”","🤫 稳稳锁进我的随身包。","🔦 UV紫光扫描：每把钥匙柄都为你标了可爱的房间小图标。"),
    it("h7","her","📱","我的手机(置顶全是他的秒回消息)","随身手里","刚响了两声特别关心提示音","🔍 点开屏幕：哪怕同在一个屋檐下，他在浴室里还用手机给你发了条『帮我拿件睡袍进来，或者你进来也行』。","👃 凑近轻嗅：手机壳上的奶油甜香。","🖐️ 拿着手机敲响浴室玻璃门：里面水声骤停，磨砂玻璃门从里面拉开一条缝伸出他微湿的手臂把你拉进去！","🤫 把他的备注改成『二十四孝专属饲养员』。","🔦 UV紫光扫描：屏幕钢化膜还是他昨晚戴着眼镜替你贴的，零气泡。"),
    it("h8","her","💌","口袋里还没来得及寄出的火漆贺卡","手袋内袋","你亲手写了半页的纪念日草稿","🔍 展开卡片：写着平时害羞说不出口的喜欢。","👃 凑近轻嗅：金粉火漆蜡的甜香。","🖐️ 藏在身后不让他提前偷看：他挑眉举起双手后退半步：“好，我留着悬念等零点正式拆。”","🤫 待会儿悄悄塞进他枕头下。","🔦 UV紫光扫描：纸张里织入了星光银丝。"),
    it("h9","her","🎀","蕾丝蝴蝶结抓夹 & 珍珠耳骨夹","首饰小袋","刚才摘下来随手放包里的","🔍 检视耳骨夹：小巧精致。","👃 凑近轻嗅：耳后残留的体香。","🖐️ 让他帮我别回耳朵上：他高大身躯俯下来，指腹温热擦过你敏感耳垂，呼吸喷洒在颈侧。","🤫 顺便让他帮我把头发挽起来。","🔦 UV紫光扫描：天然海水珍珠泛着柔润虹彩。"),
    it("h10","her","🧿","双人去寺庙求的姻缘合欢御守","包柄挂饰","金丝织锦小香囊，内装合欢花与符纸","🔍 捏捏香囊内部：里面除了姻缘上上签，还塞着一张他亲笔写的生辰八字庚帖。","👃 凑近轻嗅：安神合欢花草香。","🖐️ 晃晃御守保佑我们岁岁年年：他握住你的手一起合十：“所愿皆成真。”","🤫 贴身系在包上寸步不离。","🔦 UV紫光扫描：符纸朱砂印在紫光下泛着微红金光。")
  ];
  const ITEMS = [...(D.bagItems || []), ...BASE_ITEMS];

  const SLIP_GIFTS = [
    {id:"g1",icon:"💋",name:"印着我鲜红唇印的真丝手帕",desc:"等他在严肃会议上伸手摸手帕时，当场看到这枚暧昧唇印呼吸乱拍"},
    {id:"g2",icon:"🍬",name:"写着『想我就吃一颗』的水蜜桃糖",desc:"塞进他大衣口袋，让他每次插兜指尖都能碰到这份甜"},
    {id:"g3",icon:"💌",name:"折成心形的喷香手写小情书",desc:"悄悄夹进他待会儿要看的文件夹第一页，给他措手不及的心动"},
    {id:"g4",icon:"🎀",name:"带着我体温的真丝蕾丝细带",desc:"极其大胆地塞进他西装内袋或枕头下，看他发现后怎么眼神发暗找你算账"},
    {id:"g5",icon:"🩹",name:"暖胃贴与『不许喝冰咖啡』警告签",desc:"贴在他保温杯壁上，霸道接管他的身体健康"},
    {id:"g6",icon:"🎟️",name:"手绘『无条件哄我/亲亲兑换券』",desc:"藏进他钱夹夹层，随时生效永不过期"},
    {id:"g7",icon:"📸",name:"我穿他宽大白衬衫的拍立得私房照",desc:"反扣在他办公笔记本键盘上，让他一掀开电脑就瞳孔地震"},
    {id:"g8",icon:"🌹",name:"喷满我侍寝香水的干玫瑰花瓣",desc:"撒进他今晚出差的行李箱底层，让整箱衣服全染上你的味道"},
    {id:"g9",icon:"💍",name:"用红丝线系着的指圈测量纸条",desc:"暗示意味拉满地塞进他首饰盒"},
    {id:"g10",icon:"🔑",name:"写着『今晚门没锁』的主卧备用房卡",desc:"悄悄滑进他西装裤兜里，极致暧昧邀约"},
    {id:"g11",icon:"🐾",name:"盖在便签纸上的红色小猫爪印章",desc:"贴满他的手机背面与车钥匙"},
    {id:"g12",icon:"🎧",name:"录了一句软糯『早点回来抱我』的录音笔",desc:"放进他车载扶手箱，上车即自动播放"}
  ];

  const st = {
    dark:true, zone:"coat", selId:ITEMS.at(0).id, actResult:"", stolen:{},
    imgMap:Object.assign({},D.imgMap||{}), imgEdit:false, imgDraft:"",
    slipTarget:"他贴身西装左胸内袋", customSlip:"", slippedLogs:[]
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p24-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p24-dark{background:#121110;color:#F3ECE1}.p24-light{background:#F6F3EC;color:#1F1B16}.p24-pod{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(145deg,#1C1917,#29231E);color:#F7E7CE;border:1px solid #574632;box-shadow:0 8px 24px rgba(0,0,0,.25)}.p24-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p24-actgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}.p24-abtn{padding:8px 4px;border-radius:10px;border:1px solid rgba(235,195,125,.35);background:rgba(255,255,255,.06);color:#F7DCA4;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;transition:all .15s}.p24-abtn:active{transform:scale(.97);background:#D4A755;color:#111}.p24-zones{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p24-zbtn{padding:8px 4px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p24-dark .p24-zbtn{background:#1F1C19;color:#A69B8D;border:1px solid #332D26}.p24-dark .p24-zbtn.on{background:linear-gradient(135deg,#D4A755,#A6792B);color:#141008;border-color:#F2CE85}.p24-light .p24-zbtn{background:#EAE4D7;color:#5C5245}.p24-light .p24-zbtn.on{background:#29231E;color:#F5D28B}.p24-list{display:grid;grid-template-columns:1fr 1fr;gap:8px}.p24-item{border-radius:14px;padding:10px;cursor:pointer;transition:all .15s;position:relative}.p24-dark .p24-item{background:#1C1917;border:1px solid #2E2924}.p24-light .p24-item{background:#FFF;border:1px solid #E5DEC9}.p24-item.on{border:1.5px solid #D4A755!important;box-shadow:0 4px 14px rgba(212,167,85,.22)}.p24-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(180,155,115,.4);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#111}.p24-dark .p24-inp{background:#161412;color:#F3ECE1;border-color:#453A2C}`;

  window.APP24 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setZone(z){st.zone=z;st.actResult="";if(z!=="slip"){const first=ITEMS.find(x=>x.zone===z);if(first)st.selId=first.id;}P.vibrate(12);draw();},
    pickItem(id){st.selId=id;st.actResult="";st.imgEdit=false;P.vibrate(12);P.playTone(640,"sine",0.04,0.04);draw();},
    doAct(type){
      const cur=ITEMS.find(x=>x.id===st.selId);if(!cur)return;
      P.vibrate(25);
      if(type==="layer"){st.actResult=cur.layer;P.playTone(760,"triangle",0.07,0.05);P.log(`在搜证台拆解检视了【${cur.name}】的隐藏夹层：${cur.layer}`);}
      else if(type==="smell"){st.actResult=cur.smell;P.playTrack("breath");P.log(`拿起【${cur.name}】凑近鼻端轻嗅气息：${cur.smell}`);}
      else if(type==="play"){st.actResult=cur.play;P.playTrack("heartbeat");P.burst("✨","rise",10);P.log(`拿着翻出来的【${cur.name}】当着${cName}的面晃晃把玩互动：${cur.play}`);}
      else if(type==="uv"){st.actResult=cur.uv;P.playTrack("synth");P.burst("🔦","rise",8);P.log(`打开UV紫光灯照射检视【${cur.name}】：${cur.uv}`);}
      else if(type==="confront"){st.actResult=`📸 咔嚓！已拍下【${cur.name}】的高清微距证据照直接举到 ${cName} 眼前质问，他视线一顿，喉结微滚走上前把你圈进怀里老实招供！`;P.burst("📸","rise",12);P.log(`拍下翻出来的【${cur.name}】证据照当面质问${cName}，逼他老实交代`);}
      else if(type==="steal"){st.stolen[cur.id]=!st.stolen[cur.id];st.actResult=st.stolen[cur.id]?`🤫 已顺走没收进你的口袋！${cur.steal}`:"已悄悄放回原处假装无事发生。";P.playTrack("clink");P.burst("🤫","rise",10);if(st.stolen[cur.id])P.log(`趁${cName}不注意偷偷顺走没收了他的【${cur.name}】：${cur.steal}`);}
      draw();
    },
    toggleImgEdit(){st.imgEdit=!st.imgEdit;st.imgDraft=st.imgMap[st.selId]||"";draw();},
    draftImg(v){st.imgDraft=v;},
    saveImg(){const cur=ITEMS.find(x=>x.id===st.selId);if(!cur)return;if(st.imgDraft.trim()){st.imgMap[cur.id]=st.imgDraft.trim();P.log(`【24号翻包藏品真图永久同步指令】物品(${cur.name})配图设为 ${st.imgDraft.trim()}，请AI保留`,true);P.toast("🖼️ 藏品微距真图已保存");}else delete st.imgMap[cur.id];st.imgEdit=false;draw();},
    setSlipTarget(t){st.slipTarget=t;draw();},
    draftCustomSlip(v){st.customSlip=v;},
    slipItem(name,desc){const giftName=(name||st.customSlip||"").trim();if(!giftName){P.toast("请先输入或点选要偷偷塞给他的私密物件");return;}st.slippedLogs.unshift(`🎁 已悄悄将【${giftName}】塞进了【${st.slipTarget}】！（等他伸手摸到时心跳骤停）`);if(!name)st.customSlip="";P.vibrate(32);P.playTrack("heartbeat");P.burst("💝","rise",14);P.toast(`🤫 成功塞入 ${st.slipTarget}！`);P.log(`趁${cName}不注意，偷偷把【${giftName}】藏进了他的【${st.slipTarget}】里${desc?`（${desc}）`:""}`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#121110":"#F6F3EC";
    const cur=ITEMS.find(x=>x.id===st.selId)||ITEMS.at(0);
    const cuImg=cur?st.imgMap[cur.id]:"";
    const topPod = st.zone!=="slip" && cur ? `<div class="p24-pod"><div class="p24-row" style="margin-bottom:8px"><span style="font-size:10.5px;color:#E8C27A;font-weight:900;letter-spacing:.6px">🔬 HOLOGRAPHIC MACRO · 全息微距6维检视舱</span><span onclick="APP24.toggleImgEdit()" style="font-size:10.5px;color:#E8C27A;cursor:pointer">🖼️ 换物品真图</span></div>${st.imgEdit?`<div style="display:flex;gap:6px;margin-bottom:8px"><input class="p24-inp" value="${st.imgDraft}" oninput="APP24.draftImg(this.value)" placeholder="粘贴物品真图URL..."><button onclick="APP24.saveImg()" style="padding:7px 12px;border-radius:8px;border:none;background:#D4A755;color:#111;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap">保存</button></div>`:""}<div style="display:flex;gap:12px;align-items:center"><div style="width:66px;height:66px;border-radius:15px;background:radial-gradient(circle,#3A3024,#171411);border:1px solid #6E583B;display:flex;align-items:center;justify-content:center;font-size:34px;flex-shrink:0;overflow:hidden">${cuImg?`<img src="${cuImg}" style="width:100%;height:100%;object-fit:cover">`:cur.icon}</div><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;margin-bottom:3px"><span style="font-size:10px;padding:1.5px 7px;border-radius:6px;background:rgba(212,167,85,.2);color:#F2CE85;font-weight:800;white-space:nowrap">${cur.tag}</span>${st.stolen[cur.id]?`<span style="font-size:10px;color:#FB7185;font-weight:800">🤫 已顺走没收</span>`:""}</div><div style="font-size:14px;font-weight:900;margin-bottom:3px">${cur.name}</div><div style="font-size:11px;opacity:.8;line-height:1.4">${cur.brief}</div></div></div>${st.actResult?`<div style="margin-top:10px;padding:9px 11px;border-radius:11px;background:rgba(212,167,85,.14);border-left:3px solid #E8C27A;font-size:11.5px;line-height:1.55;color:#FFF5E4">${st.actResult}</div>`:""}<div class="p24-actgrid"><button class="p24-abtn" onclick="APP24.doAct('layer')">🔍 拆解隐藏夹层</button><button class="p24-abtn" onclick="APP24.doAct('smell')">👃 凑近鼻端轻嗅</button><button class="p24-abtn" onclick="APP24.doAct('uv')">🔦 UV紫光灯扫描</button><button class="p24-abtn" onclick="APP24.doAct('play')">🖐️ 当面晃晃把玩</button><button class="p24-abtn" onclick="APP24.doAct('confront')">📸 拍下罪证质问</button><button class="p24-abtn" onclick="APP24.doAct('steal')">${st.stolen[cur.id]?"↩️ 放回原处":"🤫 顺走没收"}</button></div></div>` : "";

    let body="";
    if(st.zone==="slip"){
      const targets=["他贴身西装左胸内袋","他今晚睡的羽绒枕头下","他的公文包夹层里","他大衣插手口袋里","他的皮夹最内层","他出差的行李箱底层"];
      body=`<div class="p24-pod"><b style="font-size:13px;color:#F2CE85;display:block;margin-bottom:6px">📍 1. 选择你要悄悄藏匿信物的位置：</b><div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px">${targets.map(t=>`<span onclick="APP24.setSlipTarget('${t}')" style="padding:5px 9px;border-radius:99px;font-size:11px;font-weight:700;cursor:pointer;background:${st.slipTarget===t?'#D4A755':'rgba(255,255,255,.1)'};color:${st.slipTarget===t?'#111':'#E5D9C5'}">${t}</span>`).join("")}</div><b style="font-size:13px;color:#F2CE85;display:block;margin-bottom:6px">✍️ 2. 自由输入任何想偷偷塞给他的私密小物件：</b><div style="display:flex;gap:6px"><input class="p24-inp" value="${st.customSlip}" oninput="APP24.draftCustomSlip(this.value)" placeholder="如：我的蕾丝颈带 / 写着今晚等你的房卡..."><button onclick="APP24.slipItem()" style="padding:8px 12px;border-radius:9px;border:none;background:#D4A755;color:#111;font-weight:900;font-size:11.5px;cursor:pointer;white-space:nowrap">🤫 塞进去</button></div>${st.slippedLogs.length?`<div style="margin-top:9px;padding:8px 10px;border-radius:9px;background:rgba(0,0,0,.35);font-size:11px;color:#A7F3D0;line-height:1.55">${st.slippedLogs.map(l=>`<div>${l}</div>`).join("")}</div>`:""}</div><div style="font-size:11.5px;font-weight:800;opacity:.8;margin-bottom:7px">🎁 或者点击下方 ${SLIP_GIFTS.length} 款预设私密信物一键塞进【${st.slipTarget}】：</div>${SLIP_GIFTS.map(g=>`<div class="p24-item" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px" onclick="APP24.slipItem('${g.name}','${g.desc}')"><div style="display:flex;gap:10px;align-items:center;min-width:0"><span style="font-size:26px">${g.icon}</span><div style="min-width:0"><div style="font-size:12.5px;font-weight:800">${g.name}</div><div style="font-size:11px;opacity:.72">${g.desc}</div></div></div><span style="padding:6px 10px;border-radius:8px;background:#D4A755;color:#111;font-size:11px;font-weight:900;white-space:nowrap">塞入</span></div>`).join("")}`;
    } else {
      const list=ITEMS.filter(x=>x.zone===st.zone);
      body=`<div class="p24-list">${list.map(x=>{const on=(st.selId===x.id),stole=!!st.stolen[x.id],cu=st.imgMap[x.id];return `<div class="p24-item ${on?'on':''}" onclick="APP24.pickItem('${x.id}')"><div class="p24-row" style="margin-bottom:6px"><div style="width:40px;height:40px;border-radius:10px;background:rgba(212,167,85,.14);display:flex;align-items:center;justify-content:center;font-size:22px;overflow:hidden">${cu?`<img src="${cu}" style="width:100%;height:100%;object-fit:cover">`:x.icon}</div><span style="font-size:9.5px;padding:2px 6px;border-radius:5px;background:rgba(212,167,85,.15);color:#C8963E;font-weight:800;white-space:nowrap">${stole?"🤫已没收":x.tag}</span></div><div style="font-size:12.5px;font-weight:800;line-height:1.3;margin-bottom:3px">${x.name}</div><div style="font-size:10.5px;opacity:.7;line-height:1.35">${x.brief}</div></div>`;}).join("")}</div>`;
    }
    const stolenCount=Object.keys(st.stolen).filter(k=>st.stolen[k]).length;
    P.stage().innerHTML=`<style>${css}</style><div class="p24-wrap ${st.dark?'p24-dark':'p24-light'}"><div class="p24-row" style="margin-bottom:9px"><div><b style="font-size:14px">🕵️ WHAT'S IN BAG · 全息翻包与暗格搜证台 (${ITEMS.length+SLIP_GIFTS.length}件)</b><div style="font-size:10.5px;opacity:.7">6大空间全平铺 ｜ 已顺走没收 ${stolenCount} 件 ｜ 已偷塞 ${st.slippedLogs.length} 件</div></div><button onclick="APP24.toggleSkin()" style="padding:5px 10px;border-radius:99px;border:1px solid #C8963E;background:transparent;color:#C8963E;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap">${st.dark?"☀️浅米金":"🌙黑金夜"}</button></div><div class="p24-zones"><div class="p24-zbtn ${st.zone==='coat'?'on':''}" onclick="APP24.setZone('coat')">🧥 大衣随身包(12)</div><div class="p24-zbtn ${st.zone==='safe'?'on':''}" onclick="APP24.setZone('safe')">🗄️ 密码暗格(12)</div><div class="p24-zbtn ${st.zone==='bed'?'on':''}" onclick="APP24.setZone('bed')">🛏️ 枕下床头(10)</div><div class="p24-zbtn ${st.zone==='bath'?'on':''}" onclick="APP24.setZone('bath')">🛁 浴室脏衣篓(8)</div><div class="p24-zbtn ${st.zone==='her'?'on':''}" onclick="APP24.setZone('her')">👜 我的手袋(10)</div><div class="p24-zbtn ${st.zone==='slip'?'on':''}" onclick="APP24.setZone('slip')">🎁 偷偷塞信物(12)</div></div>${topPod}${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V5[25] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  function cl(id, sub, icon, name, size, scent, desc) { return {id, sub, icon, name, size, scent, desc}; }

  const HIS_CLOSET = D.hisCloset || [
    cl("hc1","outer","👔","高定重磅海岛棉纯白正装衬衫","肩宽51 / 领围40","雪松皂感冷香","剪裁挺括利落，你偷穿时下摆刚好遮到大腿根，袖口要挽三折"),
    cl("hc2","outer","🧥","萨维尔街全手工定制三件套黑西装","52L 宽肩收腰","乌木与檀香","穿上极具禁欲压迫感，左胸内袋贴着心口的位置常年放着你的东西"),
    cl("hc3","outer","🧥","黑色双面羊绒长款廓形大衣","衣长118cm","冬夜寒风与暖意","冬天他最爱拉开这件大衣把你整个人裹进怀里只露出一双眼睛"),
    cl("hc4","outer","👕","炭灰色水洗软棉连帽宽松卫衣","XL 男友廓形","干净阳光棉草香","居家或私下出行常穿，帽绳被你咬出过一个小牙印他一直没换"),
    cl("hc5","outer","🧶","高领黑色美利奴细羊毛针织衫","修身显胸肌轮廓","温暖体香","极衬他修长脖颈与锋利下颌线，抱起来软糯不扎脸"),
    cl("hc6","outer","👘","墨绿暗纹22姆米重磅真丝睡袍","宽松系带款","沐浴露与荷尔蒙","洗完澡松松垮垮系在腰间，走动时大片紧实胸膛若隐若现"),
    cl("hc7","outer","🧥","复古做旧小羊皮机车夹克","挺括宽肩版","冷冽皮革香","难得一见的野性凌厉穿搭，后座载你兜风时挡风力满分"),
    cl("hc8","outer","👔","暗酒红法式双叠袖真丝衬衫","微敞领口款","微醺琥珀尾调","晚宴微醺之夜的杀器，扣子解开两颗时性张力拉满"),
    cl("ha1","acc","👔","斜纹真丝暗花领带(藏青)","宽7cm 手工卷边","淡淡古龙水","每天早上最喜欢低着头站在镜前，等你踮起脚尖帮他打温莎结"),
    cl("ha2","acc","⌚","百达翡丽铂金月相鳄鱼皮机械表","40mm 表带余温","手腕脉搏温度","表扣内侧留着日夜贴合他手腕骨节的温度，戴在你腕上松松垮垮能滑到小臂"),
    cl("ha3","acc","🔘","黑曜石镶嵌18K白金刻字袖扣","内刻双人缩写","冰凉贵金属","你送他的纪念礼，重要场合他必戴在腕间"),
    cl("ha4","acc","👓","半框金丝平光防蓝光眼镜","极轻纯钛镜架","斯文败类感MAX","深夜看文件时一戴上这副眼镜，禁欲斯文感瞬间让人腿软"),
    cl("ha5","acc","ベルト","意大利小牛皮金属暗扣腰带","窄腰73cm专属孔位","硬朗皮革质感","金属扣解开时那一声清脆的『咔哒』声，总让人莫名耳根发烫"),
    cl("ha6","acc","💎","古董矢车菊蓝宝石西装翻领胸针","铂金镶钻","矜贵冷冽","别在他西装左襟，与你的晚礼服耳坠正好配成一对"),
    cl("ha7","acc","🧣","双面纯山羊绒雪松灰长围巾","200×70cm","交融的双人香","上面早就分不清是他的木质香还是你的甜香了"),
    cl("ha8","acc","💍","铂金素圈情侣男戒(日常贴身戴)","指圈19号","永恒体温","除了洗手做饭怕刮花，几乎24小时焊在他修长的无名指根"),
    cl("hu1","under","🩲","高支莫代尔暗黑宽边平角内裤(7条装)","L/XL 高弹饱满","刚烘干的洁净皂香","整整齐齐码在樟木暗格最底层，宽边弹力腰封极具男性荷尔蒙张力"),
    cl("hu2","under","🎽","贴身剪裁纯黑罗纹肌理背心","紧贴胸腹肌线条","干爽荷尔蒙气息","居家健身时单穿，汗水浸湿后能清晰透出八块腹肌轮廓"),
    cl("hu3","under","🧦","高定长绒棉黑色商务绅士长袜","配西装吊袜夹","一尘不染","西裤微提坐下时露出一截紧致脚踝与禁欲感黑袜"),
    cl("hu4","under","🩳","深海蓝真丝居家宽松短裤","松紧抽绳款","慵懒睡前气息","被你顺走当睡裤穿时，裤腰大得必须打死结才不会掉"),
    cl("hu5","under","🩹","重磅桑蚕丝暗夜黑助眠眼罩","双面真丝","危险暧昧记忆","原本是助眠用的，但某几个失控的夜晚曾被他覆在你的眼睛上"),
    cl("hu6","under","🧴","他的私人木质调沙龙香水(乌木雪松)","半瓶余量","前调清冷后调灼热","他身上的本命味道来源，喷一点在枕头上能秒睡"),
    cl("hu7","under","📏","衣帽间专属高定黄铜裁缝软尺","150cm 双面刻度","量体专属道具","每次换季高定工坊上门量体用，今天归你亲手拿来量他全身"),
    cl("hu8","under","🏋️","黑色真皮健身护腕与止汗带","紧实腕部","微热运动气息","私人健身房刚用完洗净烘好"),
    cl("hs1","suit","⛓️","英伦绅士弹力衬衫束腿夹(Shirt Stays)","大腿环扣款","极致禁欲杀器","一端夹住白衬衫下摆，一端环扣在他结实大腿上，确保他无论怎么抬手衬衫都绷得一丝不苟"),
    cl("hs2","suit","🦺","修身掐腰五粒扣黑丝绒西装马甲","后背金属调节扣","斯文禁欲巅峰","脱掉西装外套只穿白衬衫配黑马甲挽袖口时，荷尔蒙直接爆表"),
    cl("hs3","suit","🎗️","复古Y字型小牛皮金属夹绅士背带","越过宽肩胸肌","古典贵族张力","两条黑色皮质背带紧贴着他宽厚的胸肌与肩背线条延伸至西裤腰际"),
    cl("hs4","suit","🧤","黑色极薄贴肤小羊皮驾驶手套","腕口银扣","禁锢感拉满","戴着这副黑皮手套单手扶方向盘或捏住你下巴时，触感让人头皮发麻"),
    cl("hs5","suit","✈️","高定航空机长白衬衫与黑金肩章套组","私藏制服专柜","制服诱惑","你上次随口说想看，他真的让人按他的尺码定做了一整套挂在暗柜里"),
    cl("hs6","suit","🩺","纯白挺括修身白大褂与金属听诊器","私密角色格","冰凉与滚烫","衣摆随着他走动带风，听诊器金属头被他焐热了才贴上你胸口"),
    cl("hs7","suit","🎀","维也纳晚宴手打黑色真丝蝴蝶领结","暗扣调节","矜贵公子感","扯开领结一端就能把整条丝带抽下来绑在手腕上"),
    cl("hs8","suit","🧥","军装风双排金属扣立领大衣","宽肩窄腰收束","凛冽压迫感","扣到最上面一颗风纪扣时的冷峻气场无人敢近身")
  ];

  const HER_CLOSET = D.herCloset || [
    cl("mc1","dress","👗","香槟金重磅真丝露背鱼尾晚礼服","高定34码","格拉斯玫瑰香","他亲自拍下挂进衣帽间C位的战袍，腰侧剪裁贴合每一寸曲线"),
    cl("mc2","dress","🧥","奶白色纯山羊绒双面呢大衣","温柔富家千金风","暖甜奶香","挂在他的黑色大衣正旁边，一黑一白天生一对"),
    cl("mc3","dress","👚","法式方领泡泡袖碎花茶歇连衣裙","掐腰显瘦款","春日白桃香","约会穿这件时，他的视线平均每三分钟就要往你锁骨上飘一次"),
    cl("mc4","dress","🧥","偷藏在我这边的他的旧连帽卫衣","超大号Oversize","满满他的味道","早就被你光明正大据为己有挂进了你的衣橱专区"),
    cl("mc5","dress","👚","小香风金丝粗花呢珍珠扣短外套裙装","名媛高定款","山茶花幽香","衬得双腿笔直修长，娇贵千金感十足"),
    cl("mc6","dress","🧣","软糯兔绒露肩一字领慵懒毛衣","纯欲微露肩","温暖香草味","一歪头就会滑落露出一侧圆润白皙的肩头"),
    cl("mc7","dress","🪭","改良苏绣水墨真丝高开叉旗袍","手工珍珠盘扣","江南桂花冷香","一粒粒盘扣从领口排到腰侧，他最喜欢亲手替你一颗颗解开"),
    cl("mc8","dress","🧥","英伦风复古格纹百褶短裙套装","掐腰学院风","清爽皂香","青春灵动，转圈时裙摆飞扬"),
    cl("ms1","silk","👙","酒红19姆米桑蚕丝细吊带睡裙","侧腰高开叉","侍寝微醺香","轻若无物如水滑过冷白肌肤，他最抵抗不了的一件睡衣"),
    cl("ms2","silk","🎀","法式白色睫毛蕾丝半透软钢圈内衣组","前扣一秒解开","纯洁又靡丽","藏在丝绒内衣格最里面，每次洗完都是他耳根微红帮你烘干收好"),
    cl("ms3","silk","🖤","超薄1D雾黑天鹅绒蕾丝防滑长筒袜","硅胶花边束腿","腿控绝杀","自带朦胧透肉光泽感"),
    cl("ms4","silk","👘","珍珠白双人刺绣真丝浴袍(女款)","袖口绣着你小名","浴后水蜜桃香","与他的墨绿睡袍成对挂在浴室门边"),
    cl("ms5","silk","✨","裸粉色缎面蝴蝶结系带睡裤套装","软糯亲肤","甜梦牛奶香","乖巧居家日常款"),
    cl("ms6","silk","🦋","香槟粉鸵鸟羽毛滚边真丝抹胸晨袍","电影女主角风","馥郁牡丹香","清晨拉开窗帘阳光洒在羽毛边上美得发光"),
    cl("ms7","silk","⛓️","珍珠细链镂空无痕真丝丁字裤","细若游丝系带","禁忌私藏","锁在丝绒暗格最深处的小秘密"),
    cl("ms8","silk","🐰","重工天鹅绒鱼骨收腰兔女郎连体衣","附毛绒小尾","午夜限定战袍","他上次在闪送账单里看见后一直念念不忘的那件"),
    cl("mj1","jewel","👠","红底细高跟水晶鞋","36码 7cm跟","足尖女王气场","他单膝跪在波斯地毯上握着你的脚踝替你穿上的水晶鞋"),
    cl("mj2","jewel","🩰","芭蕾风真丝绑带方头平底玛丽珍鞋","36码 娇小玲珑","小羊皮软香","摆在他43码的牛津皮鞋旁边，体型差萌得让人心化"),
    cl("mj3","jewel","👜","爱马仕雾面大象灰凯莉包 & 真丝Twilly","25cm 稀有皮","顶奢矜贵","衣帽间玻璃恒温柜里的C位宠儿"),
    cl("mj4","jewel","👑","古董蕾丝矢车菊蓝宝石钻石冠冕","皇室拍卖孤品","璀璨星光","他说你在家里随时想戴着王冠吃早餐都行"),
    cl("mj5","jewel","📿","澳白南洋珍珠配粉钻流苏锁骨链","极强冷光","衬托天鹅颈","冰凉珍珠贴在温热锁骨窝里美得惊心动魄"),
    cl("mj6","jewel","⛓️","18K玫瑰金细钻脚链(带一枚极小铃铛)","走动微响","一步一怜","系在你白皙纤细的脚踝骨上，走动时发出极轻微的清脆声响")
  ];

  const INTIMATE_ACTS = [
    {id:"ia1",icon:"👔",title:"01 · 踮起脚尖替他打温莎结系领带",res:`你双手绕过他的脖颈慢条斯理打着领带结，${cName} 顺从地微微曲膝迁就你的身高，垂眸看着你近在咫尺的唇瓣，手掌自然扶住你的后腰：“系这么紧……想谋杀亲夫？”`},
    {id:"ia2",icon:"🔓",title:"02 · 指尖勾开他衬衫领口两颗扣子",res:`微凉指尖擦过他滚烫的喉结，啪嗒解开最上面两颗纽扣露出一截冷白锁骨。${cName} 呼吸陡然沉了半分，一把捉住你作乱的指尖按在唇边咬了一下。`},
    {id:"ia3",icon:"💋",title:"03 · 在他明天开会的白衬衫内领印唇印",res:`你涂好正红口红，踮脚在他挺括衬衫内领贴近脖颈处重重亲了一枚鲜红唇印。他挑眉看着镜子里的罪证低笑：“行，明天穿这件去董事会，只有我知道贴着皮肤的是你的吻。”`},
    {id:"ia4",icon:"🧴",title:"04 · 把我的甜香香水喷在他手腕与锁骨上",res:`细密香雾落在他冷冽的脉搏与颈窝，将你的甜香霸道盖在他身上。${cName} 抬起手腕轻嗅了一下，眼底笑意纵容：“盖好气味章了？今晚出去保证方圆三米没人敢近身。”`},
    {id:"ia5",icon:"📏",title:"05 · 拿黄铜软尺亲手量他的宽肩与窄腰",res:`软尺绕过他51cm的宽阔双肩，再贴着衬衫滑下收紧在73cm的精悍窄腰上。你贴在他胸前读刻度时，他低头在你耳边哑声问：“肩宽腰围量完了……还有哪里想亲自量尺寸的？”`},
    {id:"ia6",icon:"⛓️",title:"06 · 蹲下身替他扣紧大腿上的禁欲衬衫夹",res:`你指尖微颤替他将弹力衬衫夹一端夹住白衬衫下摆，另一端环扣在他紧实有力的西裤大腿上。啪嗒扣紧的瞬间，头顶传来他极力克制的低哑抽气声，一把将你拉起来按进怀里。`},
    {id:"ia7",icon:"👠",title:"07 · 坐在首饰中岛台上让他单膝跪地替我穿鞋",res:`你晃着白皙小腿坐在丝绒中岛台上，${cName} 单膝点地，温热大掌轻轻握住你纤巧的脚踝，替你穿上高跟鞋并低头在你脚背印下一吻。`},
    {id:"ia8",icon:"🎗️",title:"08 · 用他的真丝领带蒙住他的眼睛偷亲他",res:`你抽下他的藏青色真丝领带覆在他眼前系好，视觉被剥夺令他的听觉与触觉敏锐了十倍。你凑近轻吻他滚动的喉结，被他凭着气息一把精准扣住后腰反客为主！`},
    {id:"ia9",icon:"💪",title:"09 · 仔细替他挽起三折衬衫袖口露小臂青筋",res:`你将他的法式袖口折得一丝不苟，并替他扣上刻着你们缩写的黑曜石袖扣，露出线条流畅分明的小臂。`},
    {id:"ia10",icon:"🪭",title:"10 · 穿旗袍/拉链裙假装够不到后背让他帮我拉",res:`你背对他站在试衣镜前软声喊他帮忙拉后背拉链。他高大身躯贴近你身后，温热指节沿着你的蝴蝶骨缓缓滑下，拉链拉到一半却故意停住，低头吻在你后颈上。`},
    {id:"ia11",icon:"👓",title:"11 · 摘下他的金丝眼镜架在我自己鼻梁上",res:`你伸手摘走他鼻梁上的金丝平光镜戴在自己脸上晃脑袋，他失笑捏了捏你的脸颊：“小狐狸装斯文？把我的魂都勾走了。”`},
    {id:"ia12",icon:"🤫",title:"12 · 霸道没收他领口太低的暗酒红真丝衬衫",res:`你把那件过于招蜂引蝶的暗红真丝衬衫锁进最底层抽屉：“这件以后只准在卧室穿给我一个人看！” ${cName} 举手投降：“遵命，管家婆。”`},
    {id:"ia13",icon:"🧥",title:"13 · 在衣帽间把两个人一起裹进他同一件羊绒大衣",res:`你钻进他敞开的黑色长款大衣怀里，他顺势将大衣两侧拢紧把你严丝合缝包裹在胸前，低头与你在幽暗衣帽间里鼻尖相抵。`},
    {id:"ia14",icon:"🪞",title:"14 · 被他抱坐在衣帽间水晶首饰柜台上抵镜深吻",res:`身下是冰凉的水晶台面，身后是映出两人交缠身影的落地试衣镜，他单手护着你的后脑勺吻得你浑身发软。`}
  ];

  const st = {
    dark:false, tab:"his", hisSub:"outer", herSub:"dress",
    topWear:"hc1", botWear:"下衣失踪(光着两条白皙修长小腿)", accWear:"ha4",
    poseWear:"领口微滑露出一侧冷白香肩，赤脚踩在波斯地毯上",
    mirrorLog:"", actLog:"", imgMap:Object.assign({},D.imgMap||{}), imgEditId:null, imgDraft:""
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p25-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p25-light{background:#F7F5F0;color:#1E1B18}.p25-dark{background:#131110;color:#F4EDE4}.p25-hero{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(135deg,#231E1A,#382E25);color:#F7E7CE;border:1px solid #5C4B3B;box-shadow:0 6px 18px rgba(30,20,10,.16)}.p25-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p25-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}.p25-tab{padding:8px 3px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p25-light .p25-tab{background:#EAE4D8;color:#5C5246}.p25-light .p25-tab.on{background:#26201B;color:#F2CE85}.p25-dark .p25-tab{background:#211D1A;color:#A39788}.p25-dark .p25-tab.on{background:#D4A755;color:#141008}.p25-subs4{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px}.p25-subs3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p25-sub{padding:8px 4px;border-radius:9px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;border:1px solid rgba(180,150,100,.3);white-space:nowrap}.p25-sub.on{background:#C8963E;color:#FFF;border-color:#C8963E}.p25-card{border-radius:15px;padding:12px;margin-bottom:9px}.p25-light .p25-card{background:#FFF;border:1px solid #EAE2D3;box-shadow:0 2px 8px rgba(0,0,0,.03)}.p25-dark .p25-card{background:#1D1916;border:1px solid #332C25}.p25-mirror{border-radius:20px;padding:16px;margin-bottom:10px;background:linear-gradient(160deg,#2A2420 0%,#1A1614 55%,#2E251D 100%);color:#F7E8D0;border:2px solid #C8963E;box-shadow:inset 0 0 30px rgba(200,150,62,.15),0 8px 24px rgba(0,0,0,.22)}.p25-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP25 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setTab(t){st.tab=t;draw();},
    setHisSub(s){st.hisSub=s;draw();},
    setHerSub(s){st.herSub=s;draw();},
    openImgEdit(id){st.imgEditId=id;st.imgDraft=st.imgMap[id]||"";draw();},
    draftImg(v){st.imgDraft=v;},
    saveImg(){const id=st.imgEditId;if(!id)return;if(st.imgDraft.trim()){st.imgMap[id]=st.imgDraft.trim();P.log(`【25号衣帽间真图永久同步指令】服饰(${id})配图设为 ${st.imgDraft.trim()}，请AI保留`,true);P.toast("🖼️ 服饰真图已挂载并同步回执");}else delete st.imgMap[id];st.imgEditId=null;draw();},
    closeImgEdit(){st.imgEditId=null;draw();},
    stealWear(id){const it=HIS_CLOSET.find(x=>x.id===id);if(!it)return;if(it.sub==="acc")st.accWear=id;else st.topWear=id;st.tab="mirror";P.vibrate(22);P.playTone(700,"sine",0.06,0.05);P.toast(`🪞 已偷拿他的【${it.name}】换上站在试衣镜前！`);P.log(`打开${cName}的衣帽间偷拿了他的【${it.name}】套在自己身上，站在全身落地镜前比划体型差`,true);draw();},
    wearMine(id){const it=HER_CLOSET.find(x=>x.id===id);if(!it)return;P.vibrate(25);P.playTrack("heartbeat");P.burst("👗","rise",12);P.toast(`✨ 已换上【${it.name}】走出衣帽间给他看！`);P.log(`在步入式衣帽间换上了【${it.name}】（${it.desc}），推门走到${cName}面前转了一圈问他好不好看`);},
    setMirrorOpt(k,v){st[k]=v;P.vibrate(10);draw();},
    mirrorEvent(mode){
      const topObj=HIS_CLOSET.find(x=>x.id===st.topWear)||HIS_CLOSET.at(0);
      const accObj=HIS_CLOSET.find(x=>x.id===st.accWear)||HIS_CLOSET[8];
      P.vibrate(35);P.playTrack("heartbeat");P.burst("🔥","rise",14);
      if(mode==="caught"){
        st.mirrorLog=`🚪 咔哒一声衣帽间木门被推开！${cName} 一眼看见你正【${st.poseWear}】，身上偷穿着他宽大的【${topObj.name}】配【${accObj.name}】。他眸光骤暗反手落锁，一步步逼近镜前从背后掐住你的腰：“偷穿我的衣服照镜子？这么大……腰这儿得我亲手帮你收紧点。”`;
        P.toast(`🔥 推门被 ${cName} 当场撞见！`);
        P.log(`在衣帽间全身落地镜前偷穿${cName}宽大的【${topObj.name}】（搭配：${st.botWear} + ${accObj.name}，状态：${st.poseWear}），正照镜子时被推门进来的${cName}当场撞见抵在试衣镜前`);
      } else {
        st.mirrorLog=`📸 咔嚓！对镜拍下你穿着他宽大【${topObj.name}】（${st.poseWear}）的照片私发过去——3秒后门外响起急促脚步声！`;
        P.toast(`📸 试衣镜偷穿自拍已发给 ${cName}！`);
        P.log(`偷穿${cName}的【${topObj.name}】（${st.botWear}，${st.poseWear}），对着落地试衣镜拍下极具冲击力的体型差自拍发给他勾引他`);
      }
      draw();
    },
    doIntimate(id){const act=INTIMATE_ACTS.find(x=>x.id===id);if(!act)return;st.actLog=act.res;P.vibrate(28);P.playTrack("breath");P.burst("💋","rise",12);P.toast(`✨ 已触发衣帽间互动：${act.title}`);P.log(`在步入式衣帽间里与${cName}贴身互动：【${act.title}】——${act.res}`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#131110":"#F7F5F0";
    const imgModal=st.imgEditId?`<div class="p25-card" style="border:2px solid #C8963E"><div style="font-size:12px;font-weight:800;margin-bottom:6px">🖼️ 挂载高定服饰真图直链</div><input style="width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:1px solid #CCC;margin-bottom:8px;font-size:12px" placeholder="粘贴图片URL..." value="${st.imgDraft}" oninput="APP25.draftImg(this.value)"><div style="display:flex;gap:8px"><button class="p25-btn" onclick="APP25.saveImg()" style="flex:1;background:#C8963E;color:#FFF">✅ 保存并同步回执</button><button class="p25-btn" onclick="APP25.closeImgEdit()" style="background:rgba(150,150,150,.2);color:inherit">取消</button></div></div>`:"";
    let body="";
    if(st.tab==="his"){
      const list=HIS_CLOSET.filter(x=>x.sub===st.hisSub);
      body=`<div class="p25-subs4"><div class="p25-sub ${st.hisSub==='outer'?'on':''}" onclick="APP25.setHisSub('outer')">👔 1.挺括外装(8)</div><div class="p25-sub ${st.hisSub==='acc'?'on':''}" onclick="APP25.setHisSub('acc')">⌚ 2.腕表配饰(8)</div><div class="p25-sub ${st.hisSub==='under'?'on':''}" onclick="APP25.setHisSub('under')">🩲 3.底层私物(8)</div><div class="p25-sub ${st.hisSub==='suit'?'on':''}" onclick="APP25.setHisSub('suit')">⛓️ 4.禁欲制服暗格(8)</div></div>${imgModal}${list.map(it=>{const cu=st.imgMap[it.id];return `<div class="p25-card"><div style="display:flex;gap:11px;align-items:center"><div onclick="APP25.openImgEdit('${it.id}')" style="width:54px;height:54px;border-radius:12px;background:rgba(200,150,62,.14);display:flex;align-items:center;justify-content:center;font-size:27px;flex-shrink:0;overflow:hidden;cursor:pointer">${cu?`<img src="${cu}" style="width:100%;height:100%;object-fit:cover">`:it.icon}</div><div style="flex:1;min-width:0"><div class="p25-row" style="margin-bottom:3px"><span style="font-size:10px;padding:1.5px 7px;border-radius:6px;background:rgba(200,150,62,.16);color:#B87D14;font-weight:800;white-space:nowrap">${it.size}</span><span style="font-size:10px;opacity:.7;white-space:nowrap">🌲 ${it.scent}</span></div><div style="font-size:13px;font-weight:900;margin-bottom:3px">${it.name}</div><div style="font-size:11px;opacity:.75;line-height:1.4;margin-bottom:7px">${it.desc}</div><button class="p25-btn" onclick="APP25.stealWear('${it.id}')" style="width:100%;background:#26201B;color:#F2CE85">🪞 偷拿这件去落地试衣镜套在身上试穿</button></div></div></div>`;}).join("")}`;
    } else if(st.tab==="hers"){
      const list=HER_CLOSET.filter(x=>x.sub===st.herSub);
      body=`<div class="p25-subs3"><div class="p25-sub ${st.herSub==='dress'?'on':''}" onclick="APP25.setHerSub('dress')">👗 高定礼服(8)</div><div class="p25-sub ${st.herSub==='silk'?'on':''}" onclick="APP25.setHerSub('silk')">🎀 真丝私密(8)</div><div class="p25-sub ${st.herSub==='jewel'?'on':''}" onclick="APP25.setHerSub('jewel')">👠 鞋履冠冕(6)</div></div>${imgModal}${list.map(it=>{const cu=st.imgMap[it.id];return `<div class="p25-card"><div style="display:flex;gap:11px;align-items:center"><div onclick="APP25.openImgEdit('${it.id}')" style="width:54px;height:54px;border-radius:12px;background:rgba(225,29,72,.1);display:flex;align-items:center;justify-content:center;font-size:27px;flex-shrink:0;overflow:hidden;cursor:pointer">${cu?`<img src="${cu}" style="width:100%;height:100%;object-fit:cover">`:it.icon}</div><div style="flex:1;min-width:0"><div class="p25-row" style="margin-bottom:3px"><span style="font-size:10px;padding:1.5px 7px;border-radius:6px;background:rgba(225,29,72,.12);color:#BE123C;font-weight:800">${it.size}</span><span style="font-size:10px;opacity:.7">🌸 ${it.scent}</span></div><div style="font-size:13px;font-weight:900;margin-bottom:3px">${it.name}</div><div style="font-size:11px;opacity:.75;line-height:1.4;margin-bottom:7px">${it.desc}</div><button class="p25-btn" onclick="APP25.wearMine('${it.id}')" style="width:100%;background:linear-gradient(135deg,#BE123C,#9F1239);color:#FFF">✨ 换上这件走出衣帽间穿给 ${cName} 看</button></div></div></div>`;}).join("")}`;
    } else if(st.tab==="mirror"){
      const topObj=HIS_CLOSET.find(x=>x.id===st.topWear)||HIS_CLOSET.at(0), accObj=HIS_CLOSET.find(x=>x.id===st.accWear)||HIS_CLOSET[8];
      const botOpts=["下衣失踪(光着两条白皙修长小腿)","只露出酒红真丝睡裙的一截蕾丝边","大腿扣着他的弹力衬衫束腿夹","搭配雾黑1D天鹅绒蕾丝长筒袜"];
      const poseOpts=["领口微滑露出一侧冷白香肩，赤脚踩在波斯地毯上","跪坐在试衣镜前的羊绒软垫上正在扣他宽大的袖扣","背对镜子回头看，宽大衬衫下摆随着弯腰微微上移"];
      body=`<div class="p25-mirror"><div class="p25-row" style="margin-bottom:8px"><span style="font-size:11px;color:#F2CE85;font-weight:900">🪞 FULL-LENGTH MIRROR · 三面落地试衣镜体型差换装舱</span><span style="font-size:10px;opacity:.8">4维混搭已就绪</span></div><div style="padding:12px;border-radius:14px;background:rgba(255,255,255,.06);font-size:12px;line-height:1.65;margin-bottom:10px"><div>👕 <b>1.上身偷穿他的：</b><span style="color:#FDE68A">${topObj.name}</span></div><div>🦵 <b>2.下装心机搭配：</b><span style="color:#FDA4AF">${st.botWear}</span></div><div>👓 <b>3.禁欲配饰点缀：</b><span style="color:#BAE6FD">${accObj.name}</span></div><div>✨ <b>4.镜前此刻姿态：</b><span style="color:#A7F3D0">${st.poseWear}</span></div></div>${st.mirrorLog?`<div style="padding:10px;border-radius:11px;background:rgba(225,29,72,.2);border:1px solid #FB7185;font-size:11.5px;line-height:1.55;margin-bottom:10px">${st.mirrorLog}</div>`:""}<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="p25-btn" onclick="APP25.mirrorEvent('caught')" style="padding:10px;background:linear-gradient(135deg,#F2CE85,#C8963E);color:#141008">🚪 推门声！被他当场撞见</button><button class="p25-btn" onclick="APP25.mirrorEvent('photo')" style="padding:10px;background:#E11D48;color:#FFF">📸 对镜拍偷穿照发给他</button></div></div><div class="p25-card"><b style="font-size:12px;display:block;margin-bottom:6px">👕 切换偷穿他的上装/制服：</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:10px">${HIS_CLOSET.filter(x=>x.sub==='outer'||x.sub==='suit').slice(0,8).map(x=>`<div onclick="APP25.setMirrorOpt('topWear','${x.id}')" style="padding:6px 8px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;border:1px solid ${st.topWear===x.id?'#C8963E':'rgba(150,150,150,.25)'};background:${st.topWear===x.id?'rgba(200,150,62,.15)':'transparent'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.icon} ${x.name}</div>`).join("")}</div><b style="font-size:12px;display:block;margin-bottom:6px">🦵 切换下装纯欲搭配：</b><div style="display:flex;flex-direction:column;gap:5px;margin-bottom:10px">${botOpts.map(b=>`<div onclick="APP25.setMirrorOpt('botWear','${b}')" style="padding:7px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;background:${st.botWear===b?'rgba(225,29,72,.12)':'rgba(150,150,150,.08)'};color:${st.botWear===b?'#BE123C':'inherit'}">${st.botWear===b?"✓ ":"○ "}${b}</div>`).join("")}</div><b style="font-size:12px;display:block;margin-bottom:6px">✨ 切换试衣镜前姿势：</b><div style="display:flex;flex-direction:column;gap:5px">${poseOpts.map(p=>`<div onclick="APP25.setMirrorOpt('poseWear','${p}')" style="padding:7px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;background:${st.poseWear===p?'rgba(200,150,62,.15)':'rgba(150,150,150,.08)'}">${st.poseWear===p?"✓ ":"○ "}${p}</div>`).join("")}</div></div>`;
    } else {
      body=`${st.actLog?`<div class="p25-card" style="background:linear-gradient(135deg,#2B1E1A,#1E1412);color:#FDE68A;border:1px solid #C8963E;font-size:12px;line-height:1.6">💞 <b>衣帽间实时暧昧升温：</b><br>${st.actLog}</div>`:""}<div style="font-size:11.5px;font-weight:800;opacity:.78;margin-bottom:7px">✨ 点击触发衣帽间贴身侍衣、留唇印与软尺量体互动（${INTIMATE_ACTS.length}项全覆盖）：</div>${INTIMATE_ACTS.map(a=>`<div class="p25-card" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px" onclick="APP25.doIntimate('${a.id}')"><div style="display:flex;align-items:center;gap:10px;min-width:0"><span style="font-size:24px">${a.icon}</span><b style="font-size:12px;line-height:1.35">${a.title}</b></div><span style="padding:6px 10px;border-radius:8px;background:#26201B;color:#F2CE85;font-size:11px;font-weight:800;white-space:nowrap">触发</span></div>`).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p25-wrap ${st.dark?'p25-dark':'p25-light'}"><div class="p25-hero"><div class="p25-row"><span style="font-size:12.5px;font-weight:900;color:#F2CE85">👔 WALK-IN CLOSET · 步入式衣帽间与试衣镜中枢 (${HIS_CLOSET.length+HER_CLOSET.length}件)</span><button onclick="APP25.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #F2CE85;background:transparent;color:#F2CE85;font-size:10.5px;cursor:pointer">${st.dark?"☀️暖羊绒":"🌙胡桃木"}</button></div><div style="font-size:11px;opacity:.85;margin-top:4px">他衣橱4区(${HIS_CLOSET.length}件) ⇄ 我衣橱3区(${HER_CLOSET.length}件) ｜ 4维偷穿试衣镜 ｜ 14项侍衣留唇印</div></div><div class="p25-tabs"><div class="p25-tab ${st.tab==='his'?'on':''}" onclick="APP25.setTab('his')">👔 他衣橱(${HIS_CLOSET.length})</div><div class="p25-tab ${st.tab==='hers'?'on':''}" onclick="APP25.setTab('hers')">👗 我衣橱(${HER_CLOSET.length})</div><div class="p25-tab ${st.tab==='mirror'?'on':''}" onclick="APP25.setTab('mirror')">🪞 偷穿试衣镜</div><div class="p25-tab ${st.tab==='act'?'on':''}" onclick="APP25.setTab('act')">✨ 侍衣互动(14)</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
