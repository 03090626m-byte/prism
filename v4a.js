window.PRISM_V4 = window.PRISM_V4 || {};

window.PRISM_V4[18] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const FOLDERS = [
    {id:"all",name:"📁 全部备忘"},{id:"todo",name:"✨ 心愿待办"},
    {id:"life",name:"🍵 日常习惯"},{id:"secret",name:"🤫 观察小本本"}
  ];
  const BASE_NOTES = [
    {id:"n1",folder:"todo",title:"📌 今年要和他一起完成的恋爱小事",time:"今日 21:15",body:"记下来的每一件都要监督他陪我打勾兑现：",todos:[{t:"窝在沙发裹同一条羊绒毯看一场老电影",d:true},{t:"去海边或者露台看一次完整的日出",d:true},{t:"微醺之夜逼他用低音炮录一段专属哄睡语音",d:false},{t:"亲手给他系领带并在衬衫内领留个唇印",d:false}]},
    {id:"n2",folder:"todo",title:"🧳 双人短途逃离计划清单",time:"昨日 19:40",body:"忙完这阵子就拉着他翘班私奔去度个假：",todos:[{t:"把他的工作手机静音锁进抽屉半天",d:true},{t:"带拍立得和两盒金边相纸拍满10张合照",d:false},{t:"泡私汤温泉喝温热的梅子酒",d:false}]},
    {id:"n3",folder:"todo",title:"🎁 纪念日惊喜筹备草稿",time:"3天前",body:"偷偷准备，绝对不能被他提前翻到这篇备忘录：",todos:[{t:"去高定工坊取刻好他名字缩写的袖扣",d:true},{t:"预订顶层私厨靠窗的夜景位",d:true},{t:"写一封加盖火漆印章的亲笔信塞进他大衣口袋",d:false}]},
    {id:"n4",folder:"todo",title:"🍰 深夜嘴馋必吃拔草清单",time:"5天前",body:"半夜饿了随时翻出来摇铃让他带我去吃或做给我：",todos:[{t:"现烤草莓舒芙蕾配温热鲜牛乳",d:true},{t:"剥好壳的花雕熟醉蟹与热黄酒",d:true},{t:"街头热乎乎的黑糖坚果流心糖饼",d:false}]},
    {id:"n5",folder:"life",title:"📝 家里智能门锁与暗格密码备忘",time:"上周",body:"怕自己健忘随手记一笔（虽然他全都设成了跟我有关的日子）：",todos:[{t:"玄关指纹锁备用密码：我的生日六位数",d:true},{t:"书房保险柜密码：我们初遇那天的日期",d:true},{t:"行李箱密码锁：双人名字首字母对应数字",d:true}]},
    {id:"n6",folder:"life",title:"☕ 他的饮食喜好与顺毛指南",time:"上周",body:"平时嘴上不说，其实很好哄：",todos:[{t:"熬夜工作时把他的冰美式偷偷换成温热护胃茶",d:true},{t:"他不爱吃太甜腻的奶油，做甜点要减半糖",d:true},{t:"应酬回来提前给他备好蜂蜜解酒水",d:false}]},
    {id:"n7",folder:"life",title:"🛍️ 换季衣帽间渗透计划",time:"10天前",body:"把我的东西一点点占领他的步入式衣帽间：",todos:[{t:"把他的真丝白衬衫顺走两件当睡衣穿",d:true},{t:"买同款雪松与白茶味的衣柜香氛挂袋",d:true},{t:"添置一对情侣羊绒围巾放玄关柜",d:false}]},
    {id:"n8",folder:"life",title:"🌙 睡眠与梦话小记录",time:"12天前",body:"昨晚半夜醒来抓包的事：",todos:[{t:"他睡着后手臂还是习惯性把我往怀里揽紧",d:true},{t:"凌晨三点给我掖了两次被角",d:true},{t:"早上起来赖床让他抱去洗漱台",d:false}]},
    {id:"n9",folder:"secret",title:`🕵️ ${cName} 口是心非抓包实录`,time:"昨日 23:50",body:"表面装得云淡风轻，其实占有欲藏都藏不住：",todos:[{t:"看到别人给我发消息，擦头发的动作停了三秒",d:true},{t:"嘴上说顺路，其实绕了半个城来买我爱吃的甜点",d:true},{t:"每次心虚或耳根发烫就会不自然地轻咳一声",d:true}]},
    {id:"n10",folder:"secret",title:"💓 心动瞬间碎片收集夹",time:"4天前",body:"留给以后吵架时翻出来当免死金牌用：",todos:[{t:"下雨天撑伞永远把伞面往我这边倾大半",d:true},{t:"在人群里自然而然牵住我的手塞进他温热大衣兜",d:true},{t:"低头替我整理围巾时温柔专注的眉眼",d:true}]},
    {id:"n11",folder:"secret",title:"🍋 某人吃醋时的微表情特征",time:"8天前",body:"一醋一个准，下次继续逗他：",todos:[{t:"下颌线微微绷紧，说话语气突然变得格外客气",d:true},{t:"眼神沉沉盯着我看，直到我主动凑过去哄他",d:true},{t:"当晚必定会在别的地方变本加厉讨回来",d:false}]},
    {id:"n12",folder:"secret",title:"✨ 他喝醉微醺后的反差萌",time:"半月前",body:"平时克制冷静，喝了酒之后简直像变了一个人：",todos:[{t:"下巴抵在我肩窝不肯撒手，呼吸烫得惊人",d:true},{t:"嗓音低哑一遍遍叫我的小名确认我在不在",d:true},{t:"清醒后死不承认昨晚有多黏人",d:true}]}
  ];
  const USER_NOTES = [...(D.userNotes || []), ...BASE_NOTES];

  const CHAR_CATS = [
    {id:"all",name:"🔐 全部手账(20)"},{id:"c1",name:"Ⅰ·初识失控(5)"},{id:"c2",name:"Ⅱ·吃醋占有(5)"},
    {id:"c3",name:"Ⅲ·暗中筹谋(5)"},{id:"c4",name:"Ⅳ·深夜独白(5)"}
  ];
  const BASE_DIARIES = [
    ["j1","c1","01 · 第一次视线失焦的瞬间","初遇那晚 · 23:42","原本只是例行公事的场合，直到看见那双眼睛望过来。向来引以为傲的自制力，在那一秒出现了第一道裂痕。",false,""],
    ["j2","c1","02 · 遗落在我车上的淡淡香气","第3天 · 01:15","送她回去后在车里多坐了二十分钟。副驾安全带上残留着一点很淡的甜香，鬼使神差地没有开窗散味。",true,""],
    ["j3","c1","03 · 刻意制造的所谓『偶遇』","第9天 · 22:08","她大概真的以为今天在街角碰见我是巧合。其实车在路口停了快一个小时，只为了顺理成章把刚出炉的甜点递给她。",true,""],
    ["j4","c1","04 · 存进私人号码的专属震频","第14天 · 00:30","把她的置顶聊天框设成了单独的震动频率。哪怕在开跨国会议，只要手机震两下，视线就会不受控制地偏过去。",false,""],
    ["j5","c1","05 · 第一次碰触指尖的温度","第21天 · 23:55","接过杯子时指腹擦过她微凉的指尖，她毫无防备地抬头笑了一下。喉结发紧，当时脑子里闪过的念头绝不算君子。",true,""],
    ["j6","c2","06 · 那个碍眼的旁人","第30天 · 02:10","今天有人站在她身边说了太久的话。表面维持着体面把人支走，回到家看着镜子才发现眼底压着多少戾气。她只能看我。",true,""],
    ["j7","c2","07 · 她随口夸别人帅的账","第36天 · 01:40","听见她对着屏幕随口夸了一句别人。没说话，但已经在心里把今晚怎么按着她一遍遍改口叫我名字的手段想好了。",true,""],
    ["j8","c2","08 · 改掉她乱吹冷风的坏毛病","第42天 · 23:18","天凉了还穿得这么单薄出来晃。把自己的大衣裹在她身上拉紧拉链的时候，顺势把人圈进怀里多停留了五秒。",false,""],
    ["j9","c2","09 · 手机里不能公开的加密相册","第49天 · 03:05","新建了一个双重密码相册，里面全是在她低头吃东西、犯困揉眼睛或者靠在副驾睡着时偷拍的侧脸。一张都不准外流。",true,""],
    ["j10","c2","10 · 听见她软糯撒娇的溃败","第55天 · 00:48","她轻轻拽着我袖口晃两下的时候，哪怕当时她要天上的月亮，我大概也会立刻让人去搭梯子。原则在她面前一文不值。",true,""],
    ["j11","c3","11 · 背着她记下的全套尺码与喜好","第63天 · 22:30","指圈号、鞋码、常穿的裙长、生理期大概的日子、不爱吃的配菜……全记在最顶上。照顾她这件事，绝不假他人之手。",false,""],
    ["j12","c3","12 · 副卡与瑞士信托的变更签字","第72天 · 01:20",`今天让律师把名下核心信托的第一受益人改成了 ${uName}。没打算现在告诉她吓着她，但属于我的所有退路，早就全交到她手里了。`,true,""],
    ["j13","c3","13 · 清理掉所有可能烦到她的杂音","第80天 · 02:35","有人不知死活想在背后搞小动作。下午直接让法务和风控断了对方全线资金链。我的小朋友只需要无忧无虑地开心。",true,""],
    ["j14","c3","14 · 把家里的布置一点点换成双人份","第88天 · 23:10","衣帽间腾出了一大半挂她的裙子，浴室换上了她喜欢的香氛，连冰箱里都塞满了她爱吃的水果。这里早就是女主人说了算。",false,""],
    ["j15","c3","15 · 藏在抽屉最底层的丝绒戒指盒","第95天 · 03:12","定制的戒圈已经送到了，内壁刻了我们两个人的缩写。每次打开抽屉看一眼，都在克制立刻套进她无名指的冲动。",true,""],
    ["j16","c4","16 · 她睡着后偷偷描摹的眉眼","前天 · 02:50","半夜醒来听见身边均匀轻浅的呼吸声，借着床头微弱的夜灯看了她很久。低头在她眉心印了一个很轻的吻，怕吵醒她。",true,""],
    ["j17","c4","17 · 绝不放手的偏执","昨日 · 01:15","有时候把她紧紧抱在怀里感受她的体温，才觉得真实。既然招惹了我，这辈子就别想再退回安全距离之外了。",true,""],
    ["j18","c4","18 · 生理期看她难受时的心疼","3天前 · 00:20","看她蜷在被子里脸色发白，恨不得替她疼。掌心搓热了一整晚贴在她小腹上，以后哪怕天塌下来也不许她再碰一口冰的。",false,""],
    ["j19","c4","19 · 欲言又止的那些深夜","5天前 · 03:40","有好几次话到了嘴边，最后还是咽回去化作拥抱。怕说得太重吓着她，又怕说得太轻，不够表达我有多贪恋她。",true,""],
    ["j20","c4","20 · 写给未来的唯一笃定","今晚 · 刚刚写下",`不管外面的世界怎么变，${cName} 永远是 ${uName} 最偏心的底气。只要她回头，我永远在她触手可及的地方。`,true,""]
  ];
  const CHAR_DIARIES = (D.charDiaries && D.charDiaries.length) ? D.charDiaries : BASE_DIARIES;

  const st = {
    dark:false, mode:D.defaultMode==="char"?"char":"user", folder:"all", activeNoteId:null,
    showAddNote:false, newTitle:"", newBody:"", newTodoTxt:"",
    charCat:"all", unlocked:{}, commentOpenId:null, commentDraft:""
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p18-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p18-light{background:#F6F5F0;color:#1C1B19}.p18-dark{background:#12131A;color:#EFECE6}.p18-top{border-radius:18px;padding:13px 14px;margin-bottom:10px;background:linear-gradient(135deg,#1E202B,#2D3142);color:#F7E7C8;box-shadow:0 6px 18px rgba(0,0,0,.14)}.p18-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p18-msw{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px}.p18-mbtn{padding:9px 8px;border-radius:12px;text-align:center;font-size:12px;font-weight:800;cursor:pointer;background:rgba(255,255,255,.08);color:#C5C8D4;border:1px solid rgba(255,255,255,.12);white-space:nowrap}.p18-mbtn.on{background:linear-gradient(135deg,#F2C97D,#C8963E);color:#1A1306;border-color:#FFE0A3}.p18-grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px}.p18-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.p18-pill{padding:8px 6px;border-radius:11px;font-size:11.5px;font-weight:800;text-align:center;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.p18-light .p18-pill{background:#FFF;color:#554E43;border:1px solid #E5DFD3}.p18-light .p18-pill.on{background:#D99B26;color:#FFF;border-color:#D99B26}.p18-dark .p18-pill{background:#1C1E28;color:#A5A8B5;border:1px solid #2D3142}.p18-dark .p18-pill.on{background:#E6B450;color:#111;border-color:#E6B450}.p18-card{border-radius:16px;padding:13px;margin-bottom:10px}.p18-light .p18-card{background:#FFF;border:1px solid #EAE4D7;box-shadow:0 3px 10px rgba(0,0,0,.03)}.p18-dark .p18-card{background:#1A1C26;border:1px solid #2B2F40}.p18-chk{width:20px;height:20px;border-radius:50%;border:2px solid #D99B26;display:inline-flex;align-items:center;justify-content:center;font-size:12px;cursor:pointer;flex-shrink:0}.p18-chk.on{background:#D99B26;color:#FFF}.p18-inp{width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:1px solid rgba(150,145,135,.35);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#111}.p18-dark .p18-inp{background:#12141C;color:#EEE;border-color:#32374A}.p18-btn{padding:8px 12px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}.p18-lockbox{border-radius:12px;padding:14px;background:repeating-linear-gradient(45deg,#171923,#171923 10px,#1F2230 10px,#1F2230 20px);color:#E8D2A6;text-align:center;cursor:pointer;border:1px dashed #C8963E;margin-top:6px}`;

  window.APP18 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setMode(m){st.mode=m;st.activeNoteId=null;st.dark=(m==="char");P.vibrate(15);P.toast(m==="user"?`📒 已切回：${uName} 的 iOS 三级灵感备忘录`:`🔒 已潜入：${cName} 的 ${CHAR_DIARIES.length} 篇暗夜指纹加密手账`);draw();},
    setFolder(f){st.folder=f;st.activeNoteId=null;draw();},
    openNote(id){st.activeNoteId=id;P.vibrate(10);draw();},
    closeNote(){st.activeNoteId=null;draw();},
    toggleAddNote(){st.showAddNote=!st.showAddNote;draw();},
    draftNew(k,v){st[k]=v;},
    createNote(){const t=st.newTitle.trim();if(!t){P.toast("请先输入备忘录标题");return;}const nid="un"+Date.now();USER_NOTES.unshift({id:nid,folder:st.folder==="all"?"todo":st.folder,title:"📌 "+t,time:"刚刚新建",body:st.newBody.trim()||"随手记录的新灵感与待办：",todos:[{t:"拉着他一起完成这件事",d:false}]});st.newTitle="";st.newBody="";st.showAddNote=false;st.activeNoteId=nid;P.vibrate(20);P.toast("✅ 新备忘录已创建！");P.log(`在iOS备忘录新建了笔记《${t}》`,true);draw();},
    toggleTodo(nid,idx,ev){if(ev)ev.stopPropagation();const n=USER_NOTES.find(x=>x.id===nid);if(!n||!n.todos[idx])return;n.todos[idx].d=!n.todos[idx].d;P.vibrate(15);P.playTone(720,"sine",0.06,0.05);if(n.todos[idx].d){P.burst("✨","rise",8);P.toast("✅ 已打勾完成一项待办！");P.log(`在备忘录《${n.title}》中打勾完成了：【${n.todos[idx].t}】`);}draw();},
    draftTodo(v){st.newTodoTxt=v;},
    addTodoItem(nid){const v=st.newTodoTxt.trim();if(!v){P.toast("请输入要添加的圆形待办项");return;}const n=USER_NOTES.find(x=>x.id===nid);if(!n)return;n.todos.push({t:v,d:false});st.newTodoTxt="";P.vibrate(15);P.toast("➕ 已新增待办项！");P.log(`在备忘录《${n.title}》新增待办：【${v}】`,true);draw();},
    shareNoteToHim(nid){const n=USER_NOTES.find(x=>x.id===nid);if(!n)return;const undone=n.todos.filter(x=>!x.d).map(x=>x.t).join("；")||"全部心愿";P.vibrate(25);P.burst("💌","rise",12);P.toast(`📲 已把《${n.title}》发给 ${cName} 督促兑现！`);P.log(`把我的备忘录清单《${n.title}》（待兑现项：${undone}）直接甩给${cName}要求他陪我完成`);},
    setCharCat(c){st.charCat=c;draw();},
    unlockOne(jid){st.unlocked[jid]=true;const d=CHAR_DIARIES.find(x=>x.at(0)===jid);P.vibrate(28);P.playTrack("heartbeat");P.burst("🔓","rise",10);P.toast("🫆 脉冲生物指纹匹配成功！暗夜密文已破译");if(d)P.log(`趁${cName}不注意按指纹破译了他的暗夜加密手账：【${d[2]}】`);draw();},
    unlockAllDiaries(){CHAR_DIARIES.forEach(r=>{st.unlocked[r.at(0)]=true;});P.vibrate(40);P.playTrack("synth");P.burst("🔓","rise",16);P.toast(`🔓 已一键全数破译他全部 ${CHAR_DIARIES.length} 篇暗夜手账！`);P.log(`一口气破译并偷看完了${cName}藏在手机暗格里的全部 ${CHAR_DIARIES.length} 篇第一人称暗恋与吃醋手账`);draw();},
    toggleCommentBox(jid){st.commentOpenId=(st.commentOpenId===jid)?null:jid;st.commentDraft="";draw();},
    draftComment(v){st.commentDraft=v;},
    saveDiaryMark(jid,preset){const d=CHAR_DIARIES.find(x=>x.at(0)===jid);if(!d)return;const txt=(preset||st.commentDraft||"").trim();if(!txt){P.toast("请输入或点选要留下的批注");return;}d[6]=txt;st.commentOpenId=null;st.commentDraft="";P.vibrate(25);P.burst("💋","rise",12);P.toast("💋 已在他的秘密日记末尾留下你的专属批注与唇印！");P.log(`在${cName}的私密手账《${d[2]}》末尾偷偷写下批注抓包他：“${txt}”`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#12131A":"#F6F5F0";
    let body="";
    if(st.mode==="user"){
      if(st.activeNoteId){
        const n=USER_NOTES.find(x=>x.id===st.activeNoteId);
        const doneCnt=n.todos.filter(x=>x.d).length;
        body=`<div class="p18-card"><div class="p18-row" style="margin-bottom:10px"><span onclick="APP18.closeNote()" style="font-size:12.5px;font-weight:800;color:#D99B26;cursor:pointer">‹ 返回备忘列表</span><span style="font-size:11px;opacity:.65">${n.time} · 已完成 ${doneCnt}/${n.todos.length}</span></div><div style="font-size:16px;font-weight:900;margin-bottom:6px">${n.title}</div><div style="font-size:12px;opacity:.8;line-height:1.5;margin-bottom:12px">${n.body}</div><div style="display:flex;flex-direction:column;gap:9px;margin-bottom:14px">${n.todos.map((td,idx)=>`<div onclick="APP18.toggleTodo('${n.id}',${idx},event)" style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:11px;background:rgba(217,155,38,.08);cursor:pointer"><span class="p18-chk ${td.d?'on':''}">${td.d?"✓":""}</span><span style="font-size:12.5px;font-weight:700;${td.d?'text-decoration:line-through;opacity:.55':''}">${td.t}</span></div>`).join("")}</div><div style="display:flex;gap:6px;margin-bottom:10px"><input class="p18-inp" placeholder="＋ 新增圆形待办心愿..." value="${st.newTodoTxt}" oninput="APP18.draftTodo(this.value)"><button class="p18-btn" onclick="APP18.addTodoItem('${n.id}')" style="background:#D99B26;color:#FFF">添加</button></div><button class="p18-btn" onclick="APP18.shareNoteToHim('${n.id}')" style="width:100%;padding:10px;background:#1E202B;color:#F7E7C8">💌 把这篇待办清单甩给 ${cName} 监督他兑现</button></div>`;
      } else {
        const list=USER_NOTES.filter(x=>st.folder==="all"||x.folder===st.folder);
        body=`<div class="p18-grid2">${FOLDERS.map(f=>`<div class="p18-pill ${st.folder===f.id?'on':''}" onclick="APP18.setFolder('${f.id}')">${f.name}</div>`).join("")}</div><div style="margin-bottom:10px"><button class="p18-btn" onclick="APP18.toggleAddNote()" style="width:100%;padding:9px;background:#D99B26;color:#FFF">${st.showAddNote?"▲ 收起新建面板":"✍️ ＋ 新建一篇我的灵感备忘录"}</button>${st.showAddNote?`<div class="p18-card" style="margin-top:8px;border:1.5px solid #D99B26"><input class="p18-inp" style="margin-bottom:7px" placeholder="输入备忘标题..." value="${st.newTitle}" oninput="APP18.draftNew('newTitle',this.value)"><input class="p18-inp" style="margin-bottom:8px" placeholder="输入正文导语..." value="${st.newBody}" oninput="APP18.draftNew('newBody',this.value)"><button class="p18-btn" onclick="APP18.createNote()" style="width:100%;background:#1E202B;color:#F7E7C8">✅ 保存至备忘录</button></div>`:""}</div>${list.map(n=>{const done=n.todos.filter(x=>x.d).length;return `<div class="p18-card" style="cursor:pointer" onclick="APP18.openNote('${n.id}')"><div class="p18-row" style="margin-bottom:4px"><b style="font-size:13.5px">${n.title}</b><span style="font-size:10.5px;padding:2px 7px;border-radius:99px;background:rgba(217,155,38,.15);color:#B87D14;font-weight:800;white-space:nowrap">✓ ${done}/${n.todos.length}</span></div><div style="font-size:11.5px;opacity:.72;margin-bottom:6px">${n.body}</div><div style="font-size:11px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">🔘 ${n.todos.map(t=>t.t).join(" · ")}</div></div>`;}).join("")}`;
      }
    } else {
      const list=CHAR_DIARIES.filter(r=>st.charCat==="all"||r[1]===st.charCat);
      body=`<div class="p18-grid3">${CHAR_CATS.map(c=>`<div class="p18-pill ${st.charCat===c.id?'on':''}" onclick="APP18.setCharCat('${c.id}')">${c.name}</div>`).join("")}<div class="p18-pill" style="background:linear-gradient(135deg,#7A283B,#4A1522);color:#FFE2E8;border:none" onclick="APP18.unlockAllDiaries()">🔓 一键全破译</div></div>${list.map(r=>{const id=r.at(0),locked=r[5]&&!st.unlocked[id],mark=r[6];return `<div class="p18-card"><div class="p18-row" style="margin-bottom:5px"><b style="font-size:13px;color:#F2C97D">${r[2]}</b><span style="font-size:10.5px;opacity:.65;white-space:nowrap">${r[3]}</span></div>${locked?`<div class="p18-lockbox" onclick="APP18.unlockOne('${id}')"><div style="font-size:22px;margin-bottom:4px">🫆</div><div style="font-size:12px;font-weight:800">此条为 ${cName} 暗夜加密心声 · 点击按指纹强行破译</div></div>`:`<div style="font-size:12px;line-height:1.6;opacity:.92;padding:8px 0">${r[4]}</div>${mark?`<div style="padding:7px 10px;border-radius:9px;background:rgba(230,100,130,.15);border-left:3px solid #FF6B8B;font-size:11.5px;color:#FFB8C9;margin-bottom:7px">💋 <b>${uName} 留下的抓包批注：</b>“${mark}”</div>`:""}<div style="display:flex;justify-content:flex-end"><button class="p18-btn" onclick="APP18.toggleCommentBox('${id}')" style="padding:5px 10px;background:rgba(242,201,125,.14);color:#F2C97D;font-size:11px">${st.commentOpenId===id?"▲ 收起":"✍️ 留唇印写批注抓包他"}</button></div>${st.commentOpenId===id?`<div style="margin-top:8px;padding:9px;border-radius:10px;background:rgba(0,0,0,.25)"><div style="margin-bottom:6px">${["已阅！原来你早就偷偷图谋不轨了💋","抓包某人嘴硬吃醋铁证！今晚老实交代","看到这篇心软了，今晚奖励抱抱你"].map(m=>`<span onclick="APP18.saveDiaryMark('${id}','${m}')" style="display:inline-block;padding:4px 8px;border-radius:99px;background:rgba(255,255,255,.1);font-size:10.5px;margin:2px 4px 2px 0;cursor:pointer">${m}</span>`).join("")}</div><div style="display:flex;gap:6px"><input class="p18-inp" placeholder="在他的秘密手账末尾写一行字..." value="${st.commentDraft}" oninput="APP18.draftComment(this.value)"><button class="p18-btn" onclick="APP18.saveDiaryMark('${id}')" style="background:#E6B450;color:#111">盖章</button></div></div>`:""}`}</div>`;}).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p18-wrap ${st.dark?'p18-dark':'p18-light'}"><div class="p18-top"><div class="p18-row"><span style="font-size:13px;font-weight:900">🧠 PRISM NOTES · 双模记忆与暗夜手账中枢</span><button onclick="APP18.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#F7E7C8;font-size:10.5px;cursor:pointer">${st.dark?"☀️浅色":"🌙暗夜"}</button></div><div class="p18-msw"><div class="p18-mbtn ${st.mode==='user'?'on':''}" onclick="APP18.setMode('user')">📒 我的三级备忘录 (${USER_NOTES.length}篇)</div><div class="p18-mbtn ${st.mode==='char'?'on':''}" onclick="APP18.setMode('char')">🔒 ${cName}的加密手账 (${CHAR_DIARIES.length}篇)</div></div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V4[19] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const GROUPS = [
    {id:"g1",title:"🌸 维度 1 · 周期阶段 & 流量颜色质地（可任意多选）",items:["🩸 经期来潮中","⏳ 经前综合征(PMS)","🌿 经后卵泡恢复期","🥚 排卵易孕高峰期","🛡️ 黄体绝对安全期","❓ 周期推迟还没来","💧 量少点滴","💧 正常顺畅","🌊 量多汹涌(需夜用)","🌸 浅粉鲜红","🍷 暗红浓稠","🍫 深褐收尾","🫧 伴随小血块","✨ 清透白带拉丝"]},
    {id:"g2",title:"🤕 维度 2 · 经期身体不适症状全库（22项完整覆盖·自由多选）",items:["⚡ 小腹坠胀隐痛","🔪 剧烈痉挛痛经(冒冷汗)","❄️ 手脚冰凉畏寒","🦴 腰骶酸软直不起腰","🍒 乳房胀痛敏感","💫 头晕低血糖眼花","🤕 太阳穴偏头痛","🤢 恶心反胃想吐","😴 绵软嗜睡没力气","🌙 失眠多梦易惊醒","🤐 毫无胃口厌食","🍫 极度嘴馋想吃甜辣","🫧 脸颊小腿水肿","🦵 膝盖关节酸冷","🚽 经期肠鸣腹泻","🫁 胸闷气短想叹气","🌡️ 经期微热低烧","🥺 皮肤敏感爆痘","😣 坐立难安想蜷着","🥀 全身骨头缝发懒","🌸 痛感减轻好转中","✨ 元气满满无不适"]},
    {id:"g3",title:"🥺 维度 3 · 今日心情与依恋状态（自由多选）",items:["🐱 极度黏人想挂他身上","💧 委屈脆弱想掉眼泪","💢 莫名烦躁想咬人","🫂 皮肤饥渴症发作(求抱)","😶‍🌫️ 敏感多疑缺安全感","🛌 只想缩被窝当小废柴","🍯 嘴软娇气想听好话","😤 看他顺眼又想欺负他","🌷 平静温柔心情好","🔥 荷尔蒙躁动想亲近"]},
    {id:"g4",title:"💞 维度 4 · 亲密互动与安全防护措施（自由多选）",items:["🚫 经期红灯禁欲(只准纯抱睡)","💋 边缘轻哄(只亲吻不越界)","🛡️ 全程安全套严密防护","💊 短效/事后避孕药记录","🔥 无防护深度契合(内射记录)","🚿 事后温水清洁护理","🕯️ 仅腿间/指尖温柔安抚","⏳ 禁欲多日等待解禁"]},
    {id:"g6",title:"🌡️ 维度 5&6 · 体温与体态体感标签（配合下方自由数值框）",items:["🌡️ 排卵双相体温微升(36.8°C+)","❄️ 基础体温偏低手冷","⚖️ 经期储水假性增重","✨ 经后黄金掉秤期","🔥 掌心耳根发烫","💤 睡眠深沉体温暖"]},
    {id:"g7",title:`🛎️ 维度 7 · 钦点 ${cName} 专属伴侣照料点单（多选直发）`,items:["🖐️ 搓热大掌隔着衣服揉小腹","🫖 亲手熬古法红糖姜枣水喂我","🔥 替我贴暖宫贴&灌热水袋","👣 打温水替我泡脚擦干暖被窝","🚫 替我没收所有冰饮生冷外卖","📖 把我抱怀里低声念书哄睡","💆‍♂️ 按摩酸痛后腰与太阳穴","🩲 跑腿去买日用/夜用安睡裤","🍲 下厨煮软烂暖胃热汤面","🤫 今晚全程顺毛绝不惹我生气"]}
  ];

  const st = {
    dark:false, month:12, markMode:"period",
    dayMarks:Object.assign({"12-8":"period","12-9":"period","12-10":"period","12-22":"ovul","12-25":"love"},D.dayMarks||{}),
    lastDate:D.lastDate||"", curStatus:D.curStatus||"", cycleLen:D.cycleLen||"28",
    weightVal:D.weightVal||"", tempVal:D.tempVal||"36.6",
    selected:D.selected?D.selected.slice():[], noteTxt:"",
    charReply:`“周期日历同步过来了。热水袋已经灌好塞进被窝，想勾选哪几项照料直接点，我今晚寸步不离守着你。”`
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p19-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 96px;box-sizing:border-box;transition:all .25s}.p19-light{background:#FDF8F9;color:#2B1E23}.p19-dark{background:#181216;color:#F7EBF0}.p19-hero{border-radius:18px;padding:14px;margin-bottom:10px;background:linear-gradient(135deg,#F7D4DE 0%,#FBE8EE 60%,#F5DCE8 100%);color:#4A2030;border:1px solid #F0B8C8;box-shadow:0 6px 18px rgba(210,110,140,.12)}.p19-dark .p19-hero{background:linear-gradient(135deg,#381C28,#24131B);color:#FCE4EC;border-color:#5E2E42}.p19-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p19-card{border-radius:16px;padding:13px;margin-bottom:10px}.p19-light .p19-card{background:#FFF;border:1px solid #F2DFE5;box-shadow:0 3px 10px rgba(180,100,120,.04)}.p19-dark .p19-card{background:#22191F;border:1px solid #3B2A34}.p19-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid rgba(200,140,160,.4);font-size:12px;outline:none;background:rgba(255,255,255,.92);color:#2B1E23}.p19-dark .p19-inp{background:#161014;color:#FCE4EC;border-color:#4A3240}.p19-months{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-bottom:8px}.p19-mpill{padding:5px 0;border-radius:8px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;background:rgba(220,120,150,.1);color:inherit}.p19-mpill.on{background:#E05A80;color:#FFF}.p19-days{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:6px}.p19-day{height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;cursor:pointer;border:1px solid rgba(200,150,165,.2);user-select:none}.p19-day.period{background:#E84A72;color:#FFF;border-color:#E84A72;box-shadow:0 2px 7px rgba(232,74,114,.35)}.p19-day.ovul{background:#9B59B6;color:#FFF;border-color:#9B59B6}.p19-day.love{background:#FF85A2;color:#FFF;border-color:#FF85A2}.p19-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}.p19-chip{padding:6px 11px;border-radius:99px;font-size:11.5px;font-weight:700;cursor:pointer;transition:all .15s;border:1px solid rgba(210,140,160,.3);white-space:nowrap}.p19-light .p19-chip{background:#FDF6F8;color:#5A3844}.p19-dark .p19-chip{background:#2C1F27;color:#E8C8D4}.p19-chip.on{background:linear-gradient(135deg,#E84A72,#C9325B)!important;color:#FFF!important;border-color:#E84A72!important;box-shadow:0 3px 9px rgba(232,74,114,.28)}.p19-dock{position:sticky;bottom:10px;z-index:30;margin-top:12px;border-radius:20px;padding:10px 13px;background:linear-gradient(135deg,#3A1C28,#241018);color:#FFE8F0;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.28)}`;

  window.APP19 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setMonth(m){st.month=m;draw();},
    setMarkMode(m){st.markMode=m;P.toast(m==="period"?"🩸 点击日期可染红标记【经期】":(m==="ovul"?"💜 点击日期可标记【排卵日】":"💕 点击日期可标记【亲密爱爱日】"));draw();},
    clickDay(d){const key=`${st.month}-${d}`;if(st.dayMarks[key]===st.markMode)delete st.dayMarks[key];else st.dayMarks[key]=st.markMode;P.vibrate(12);draw();},
    clearCalendar(){st.dayMarks={};P.toast("已清空日历标记，可完全重新点选");draw();},
    setField(k,v){st[k]=v;},
    toggleChip(item){const i=st.selected.indexOf(item);if(i>=0)st.selected.splice(i,1);else{st.selected.push(item);P.vibrate(12);P.playTone(680,"sine",0.05,0.04);}draw();},
    clearAllChips(){st.selected=[];P.toast("已重置全部多选胶囊，请自由点选");draw();},
    syncToChar(){
      const periodDays=Object.keys(st.dayMarks).filter(k=>st.dayMarks[k]==="period").map(k=>k.replace("-","月")+"日").join("、")||"未标记具体日期";
      const timeInfo=`[上月来潮:${st.lastDate||"未填"} | 本次区间/状态:${st.curStatus||"当面告知"} | 周期:${st.cycleLen}天 | 日历染红:${periodDays}]`;
      const bodyMetrics=`[体重:${st.weightVal||"保密"}kg | 基础体温:${st.tempVal||"36.6"}°C]`;
      const chipsStr=st.selected.length?st.selected.join("、"):"今日状态平稳";
      const noteStr=st.noteTxt.trim()?` | 私密随笔：“${st.noteTxt.trim()}”`:"";
      st.charReply=`“收到你的身心花园回执了！已记下【${chipsStr.slice(0,38)}...】，红糖姜枣水刚熬好，现在立刻过来抱你揉肚子。”`;
      P.vibrate(35);P.playTrack("heartbeat");P.burst("🌸","rise",14);
      P.toast(`💌 已将点选的 ${st.selected.length} 项身心状态同步给 ${cName}！`);
      P.log(`在【女性生理期身心花园】向${cName}同步了最新生理期档案：${timeInfo} ${bodyMetrics} ｜ 选中状态与照料点单：【${chipsStr}】${noteStr}`);
      draw();
    }
  };

  function draw(){
    P.stage().style.background=st.dark?"#181216":"#FDF8F9";
    const daysInMonth=[31,29,31,30,31,30,31,31,30,31,30,31][st.month-1]||30;
    let dayCells="";
    for(let d=1;d<=daysInMonth;d++){
      const mk=st.dayMarks[`${st.month}-${d}`]||"";
      dayCells+=`<div class="p19-day ${mk}" onclick="APP19.clickDay(${d})">${d}${mk==='period'?'🩸':(mk==='ovul'?'🥚':(mk==='love'?'💕':''))}</div>`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p19-wrap ${st.dark?'p19-dark':'p19-light'}"><div class="p19-hero"><div class="p19-row"><span style="font-size:13px;font-weight:900">🌸 CYCLE CARE · 女性生理周期 & 7维全多选花园</span><button onclick="APP19.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid rgba(150,70,95,.4);background:transparent;color:inherit;font-size:10.5px;font-weight:700;cursor:pointer">${st.dark?"☀️柔粉昼":"🌙暖夜皮"}</button></div><div style="font-size:11px;opacity:.85;margin-top:4px">✨ 100% 零固定预设 · 时间/日历/68项身心与伴侣照料胶囊全权由你自由点选</div></div><div class="p19-card"><div class="p19-row" style="margin-bottom:8px"><b style="font-size:13px">📅 1~12月周期日历 & 自主时间录入舱</b><span onclick="APP19.clearCalendar()" style="font-size:11px;color:#E05A80;cursor:pointer;font-weight:700">🔄 清空日历重选</span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:8px"><div><div style="font-size:10.5px;font-weight:700;margin-bottom:3px">上月来潮时间（自由填）：</div><input class="p19-inp" placeholder="如：上月10号 / 忘了" value="${st.lastDate}" oninput="APP19.setField('lastDate',this.value)"></div><div><div style="font-size:10.5px;font-weight:700;margin-bottom:3px">本次区间 / 来没来（自由填）：</div><input class="p19-inp" placeholder="如：刚来第1天 / 推迟5天没来" value="${st.curStatus}" oninput="APP19.setField('curStatus',this.value)"></div></div><div class="p19-months">${[1,2,3,4,5,6,7,8,9,10,11,12].map(m=>`<div class="p19-mpill ${st.month===m?'on':''}" onclick="APP19.setMonth(${m})">${m}月</div>`).join("")}</div><div style="display:flex;gap:6px;margin-bottom:6px"><span onclick="APP19.setMarkMode('period')" style="flex:1;padding:5px;border-radius:8px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;background:${st.markMode==='period'?'#E84A72':'rgba(232,74,114,.12)'};color:${st.markMode==='period'?'#FFF':'#E84A72'}">🩸 笔刷：标经期</span><span onclick="APP19.setMarkMode('ovul')" style="flex:1;padding:5px;border-radius:8px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;background:${st.markMode==='ovul'?'#9B59B6':'rgba(155,89,182,.12)'};color:${st.markMode==='ovul'?'#FFF':'#9B59B6'}">🥚 笔刷：标排卵</span><span onclick="APP19.setMarkMode('love')" style="flex:1;padding:5px;border-radius:8px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;background:${st.markMode==='love'?'#FF85A2':'rgba(255,133,162,.15)'};color:${st.markMode==='love'?'#FFF':'#D94B72'}">💕 笔刷：标亲密</span></div><div class="p19-days">${dayCells}</div></div><div class="p19-row" style="margin:4px 2px 8px"><span style="font-size:11.5px;font-weight:800">👇 点击下方任意胶囊自由多选（已选 <b style="color:#E84A72">${st.selected.length}</b> 项）：</span><span onclick="APP19.clearAllChips()" style="font-size:11px;color:#E05A80;font-weight:700;cursor:pointer">🗑️ 一键清空重选</span></div>${GROUPS.map(g=>`<div class="p19-card"><b style="font-size:12.5px;display:block">${g.title}</b>${g.id==="g6"?`<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px"><input class="p19-inp" placeholder="体重(kg)选填" value="${st.weightVal}" oninput="APP19.setField('weightVal',this.value)"><input class="p19-inp" placeholder="体温(°C)" value="${st.tempVal}" oninput="APP19.setField('tempVal',this.value)"><input class="p19-inp" placeholder="周期天数(28)" value="${st.cycleLen}" oninput="APP19.setField('cycleLen',this.value)"></div>`:""}<div class="p19-chips">${g.items.map(it=>{const on=st.selected.includes(it);return `<span class="p19-chip ${on?'on':''}" onclick="APP19.toggleChip('${it}')">${on?"✓ ":""}${it}</span>`;}).join("")}</div></div>`).join("")}<div class="p19-card"><b style="font-size:12.5px;display:block;margin-bottom:6px">✍️ 私密随笔 & 给 ${cName} 的撒娇悄悄话（自由打字）：</b><input class="p19-inp" style="margin-bottom:8px" placeholder="写下身体感受或想让他怎么哄你..." value="${st.noteTxt}" oninput="APP19.setField('noteTxt',this.value)"><div style="padding:9px 11px;border-radius:10px;background:rgba(232,74,114,.1);font-size:11.5px;line-height:1.5">💌 <b>${cName} 的实时照料回执：</b>${st.charReply}</div></div><div class="p19-dock"><div style="min-width:0"><div style="font-size:13px;font-weight:900">🌸 已勾选 ${st.selected.length} 项身心状态与点单</div><div style="font-size:10px;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${st.selected.join(" · ")||"点击上方任意胶囊多选你的真实感受"}</div></div><button onclick="APP19.syncToChar()" style="padding:9px 14px;border-radius:99px;border:none;font-weight:900;font-size:12px;cursor:pointer;background:linear-gradient(135deg,#FF7597,#E03E68);color:#FFF;white-space:nowrap">⚡ 一键同步给他照料</button></div></div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
