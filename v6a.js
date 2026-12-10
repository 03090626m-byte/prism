window.PRISM_V6 = window.PRISM_V6 || {};

window.PRISM_V6[30] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const rawPlot = [D.plotContext, D.sceneMode, (D.QuickCapsules || []).join(" ")].join(" ");
  function detectScene() {
    if (D.sceneMode && /^(tell_him|his_comp|solo_secret|solo_chill|date_us)$/.test(D.sceneMode)) return D.sceneMode;
    if (/(赠票|他送|内部票|预留票|家属票|他给的票)/.test(rawPlot)) return "his_comp";
    if (/(偷偷|瞒着|保密)/.test(rawPlot)) return "solo_secret";
    if (/(自己|闺蜜|独行|一个人看展)/.test(rawPlot)) return "solo_chill";
    if (/(一起去|双人|同行)/.test(rawPlot)) return "date_us";
    return "tell_him";
  }

  const SCENES = [
    {id:"tell_him",name:"📲 我买票啦！截图告诉他我要去",desc:"自己抢票出票后，截图甩给他报喜炫耀（可选亮出座位或给座位打码）"},
    {id:"his_comp",name:`🎟️ 收到${cName}给的内部赠票`,desc:"非卖品VIP内部预留赠票 · 0排神席与特殊通道已为你锁定"},
    {id:"solo_secret",name:"🤫 我偷偷买票去(对他完全保密)",desc:"纯个人保密出票 · 零账单零通知，准备在现场给他个措手不及"},
    {id:"solo_chill",name:"🦢 纯个人独行/约闺蜜看展观影",desc:"与男主无关的私人票务夹 · 记录我自己的文艺生活"},
    {id:"date_us",name:`💑 和${cName}约好双人同行连座`,desc:"双人约会连号席位 · 并肩看演出看电影"}
  ];

  const VENUES = [
    {id:"concert",name:"🎤 万人巡演内场延伸台",price:2680,screen:"T型延伸主舞台正中央 (距离仅1.5米)",sweet:["A3","A4","A2","A5"],taken:["B1","B6","C2","D5"],desc:"A排为贴脸级黄金内场神席，舞台灯光打下来时台上台下一眼就能对视"},
    {id:"live",name:"🎸 签售会 / Livehouse前排",price:1280,screen:"近距离互动台 / 签售长桌正前方",sweet:["A3","A4","B3","B4"],taken:["A1","C5","D2"],desc:"第一排零距离直拍神位，连呼吸与指尖小动作都看得清清楚楚"},
    {id:"cinema",name:"🎬 杜比全景声 / 私人影院厅",price:380,screen:"IMAX 激光巨幕方向",sweet:["C3","C4","D5","D6"],taken:["A2","B4"],desc:"C排黄金视听C位，D排角落为高背私密沙发席"},
    {id:"expo",name:"🖼️ 美术馆特展 / 夜间光影展",price:260,screen:"沉浸式环幕主画廊",sweet:["B3","B4"],taken:["A6","D1"],desc:"分时段限量预约票，适合慢慢逛展拍照集章"},
    {id:"opera",name:"🎻 交响乐厅 / 歌剧院包厢",price:1980,screen:"金色大厅交响乐池方向",sweet:["A1","A2","A5","A6"],taken:["C3","D4"],desc:"二楼天鹅绒独立观演包厢，视野与私密性双绝"},
    {id:"landmark",name:"🎆 江景烟花露台 / 观景席",price:880,screen:"城市天际线漫天烟花正前方",sweet:["A3","A4"],taken:["B2","C6"],desc:"高空无遮挡观景台，含特调热饮券"}
  ];
  const EXTRAS = "🎀 官方限定应援手幅+发光手环套装|🎟️ 内部彩排Soundcheck+后台工作证挂绳|🥤 场馆限定温热果茶+纪念杯套|🍿 黑松露焦糖爆米花+拍立得相纸".split("|");

  const STUBS = D.stubs || [
    {id:"s1",type:"solo",icon:"🎤",title:"巡演内场 A3 神席纪念票根",date:"狂欢夜 · 19:00",seat:"VIP内场 A排03座",back:`【${uName}的现场手记】：“截图跟他说我要去的时候手都在抖！真正坐到A排看着台上光芒万丈的人，心跳快得要蹦出嗓子眼了！”`},
    {id:"s2",type:"comp",icon:"👑",title:"非卖品 · STAFF内部亲友预留赠票副联",date:"特邀场 · 19:30",seat:"0排正中 家属预留席",back:`【票根背面暗藏的字迹】：“嘴上骗你说托朋友搞到的赠票，其实是我提前半个月用自己名额死死给你锁住的位置。 —— ${cName}”`},
    {id:"s3",type:"solo",icon:"🖼️",title:"印象派光影艺术特展 · 个人早鸟票",date:"周六午后 · 14:00",seat:"独立导览场",back:`【${uName}的看展随笔】：“自己一个人慢悠悠逛完整个展馆，拍了超好看的照片发给他看，心情满分！”`},
    {id:"s4",type:"solo",icon:"🎬",title:"午夜胶片重映场 · 单人电影票",date:"微雨夜 · 21:30",seat:"7号厅 C04座",back:`【${uName}的观影手记】：“散场捧着热可可走回家，享受独处的松弛夜晚。”`},
    {id:"s5",type:"comp",icon:"🎸",title:"不插电庆功Afterparty · 内部手环票",date:"演出后 · 23:00",seat:"VIP 隐秘卡座",back:`【背面钢笔小字】：“凭这张票进门没人敢拦你，结束了乖乖在休息室等我出来接你。”`},
    {id:"s6",type:"solo",icon:"🌸",title:"春日美术馆樱花茶会预约木牌",date:"春分 · 15:00",seat:"临窗听风席",back:`【${uName}的手账字迹】：“和闺蜜穿漂亮裙子去喝抹茶吃和果子，夹了一片樱花封在票夹里。”`},
    {id:"s7",type:"us",icon:"🎡",title:"海边落日摩天轮 09号星空轿厢票",date:"心动日 · 18:15",seat:"双人轿厢",back:`【背面他的钢笔字迹】：“升到最高点那一秒心跳快得不像话，幸好当时低头吻了你。 —— ${cName}”`},
    {id:"s8",type:"us",icon:"🎆",title:"跨年倒计时江景烟花私享露台票",date:"01.01 · 00:00",seat:"顶层露台席",back:"【背面他的钢笔字迹】：“零点人声鼎沸，我在心里许的愿是：岁岁常相见。”"},
    {id:"s9",type:"us",icon:"🎻",title:"久石让交响音乐会双人连号典藏票",date:"秋夜 · 19:30",seat:"一楼06-07座",back:"【背面他的钢笔字迹】：“你在第二乐章困得靠在我肩上睡着了，我一动没敢动。”"},
    {id:"s10",type:"us",icon:"♨️",title:"雪山私汤温泉旅馆双人宿券木牌",date:"冬至 · 两日一夜",seat:"竹林独栋院",back:"【背面他的钢笔字迹】：“你喝了一小盅梅子酒脸红得像水蜜桃，可爱得犯规。”"}
  ];

  const VOUCHERS = D.vouchers || [
    {id:"v1",cat:"venue",title:"🎤 Soundcheck 内部彩排提前入场副券",sub:"凭此券提前2小时进场，看台上人穿私服素颜试音互动",torn:false,fb:"✅ 检票员扫码核销通过！为你戴上镭射VIP手环放行进入空旷内场前排！"},
    {id:"v2",cat:"venue",title:"🎟️ 内部赠票专属 · 后台休息室通行暗卡",sub:"赠票信封夹层里掉出来的磁卡，印着『ARTIST GUEST 亲友特权』",torn:false,fb:"✅ 刷卡滴声绿灯！专属保安恭敬欠身带你走入无人打扰的后台贵宾室！"},
    {id:"v3",cat:"venue",title:"🎀 场馆限定全套周边 & 隐藏闪卡领取券",sub:"免排队直接在VIP礼宾台抱走全套限定周边礼包",torn:false,fb:"✅ 副券已撕下核销！成功领到全套周边与未公开自拍小卡！"},
    {id:"v4",cat:"venue",title:"🥂 场馆VIP休息室 55°C 暖手热饮兑换券",sub:"怕你喊哑嗓子或冻着手，随票附赠的润喉热果茶",torn:false,fb:"✅ 吧台已核销副券，递上一杯暖乎乎的蜂蜜雪梨热果茶！"},
    {id:"v5",cat:"venue",title:"📸 现场限定主题人生四格/拍立得券",sub:"定格今天精心打扮的看演出/看展绝美造型",torn:false,fb:"✅ 咔嚓！人生四格美照打印完成，可以拍给某人看啦！"},
    {id:"v6",cat:"venue",title:"🚪 散场地下VIP独立离场专车通道券",sub:"避开散场数万人潮，直达地下车库安全上车",torn:false,fb:"✅ 通道已核销放行，顺畅安全零拥挤！"},
    {id:"v7",cat:"love",title:"👑 吵架无条件认错顺毛投降券",sub:`对 ${cName} 专用：撕下后他必须3秒内服软哄你`,torn:false,fb:`💬 ${cName} 秒回：“我错了，全听你的，别不理我。”`},
    {id:"v8",cat:"love",title:"🤫 绝对诚实有问必答免死金牌券",sub:`追问 ${cName} 内部赠票哪来的或任何马甲秘密，严禁敷衍`,torn:false,fb:`💬 ${cName} 喉结微滚：“……撕了这张券想审问我什么？我全招。”`},
    {id:"v9",cat:"love",title:"🎙️ 散场后连麦低音炮专属哄睡券",sub:"看完演出太兴奋睡不着，召唤他在耳机里哄你入眠",torn:false,fb:`💬 ${cName} 已接通专属连麦：“今天玩开心了？闭上眼我陪你缓神。”`},
    {id:"v10",cat:"love",title:"🌟 空白自定义霸王心愿兑换券",sub:"解释权100%归你所有",torn:false,fb:`💬 ${cName}：“签字画押了，想要什么都依你。”`}
  ];

  const initSc = detectScene();
  const st = {
    dark:false, scene:initSc, tab:"seat", venueId:"concert", selSeats:["A3"], selExtra:EXTRAS.at(0),
    compCoverStory:"cover", tellMsg:"诶！给你看我刚抢到的票，我要去现场玩啦！🎉",
    ticketCard:null, chatReply:"", stubFilter:"all", flipped:{},
    newStubTitle:"", newStubBack:"", vCat:"venue", newVoucherTxt:"",
    countdowns:[
      {id:"cd1",icon:"🎤",title:"距离本场检票入场倒计时",val:"还有 02 小时 30 分"},
      {id:"cd2",icon:"🎟️",title:"下一次抢票 / 特展开幕闹钟",val:"已设特别提醒"},
      {id:"cd3",icon:"💘",title:"与他的相识纪念里程碑",val:"D + " + (D.loveDays || 180)}
    ],
    newCdTitle:""
  };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p30-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p30-light{background:#FAF7F5;color:#221A1D}.p30-dark{background:#120E12;color:#F7EDF1}.p30-hero{border-radius:20px;padding:14px 15px;margin-bottom:10px;background:linear-gradient(135deg,#241522 0%,#3F1D32 55%,#1E192B 100%);color:#FDE8EF;border:1px solid #6E3B52;box-shadow:0 8px 22px rgba(45,15,30,.18)}.p30-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p30-scenes{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px}.p30-scbtn{padding:8px 6px;border-radius:10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.p30-light .p30-scbtn{background:#FFF;color:#5C434E;border:1px solid #EAD8E0}.p30-light .p30-scbtn.on{background:#3B1B2B;color:#F9A8D4;border-color:#3B1B2B}.p30-dark .p30-scbtn{background:#1F161D;color:#A8929E;border:1px solid #382834}.p30-dark .p30-scbtn.on{background:#E11D48;color:#FFF;border-color:#E11D48}.p30-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px}.p30-tab{padding:8px 2px;border-radius:11px;text-align:center;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}.p30-light .p30-tab{background:#EFE5EA;color:#634855}.p30-light .p30-tab.on{background:#E11D48;color:#FFF}.p30-dark .p30-tab{background:#241921;color:#A8929E}.p30-dark .p30-tab.on{background:#F472B6;color:#1A0D14}.p30-card{border-radius:16px;padding:13px;margin-bottom:10px}.p30-light .p30-card{background:#FFF;border:1px solid #EFE2E7;box-shadow:0 3px 10px rgba(0,0,0,.03)}.p30-dark .p30-card{background:#1D151B;border:1px solid #362631}.p30-screen{height:24px;border-radius:50% 50% 0 0/100% 100% 0 0;background:linear-gradient(180deg,rgba(244,114,182,.45),transparent);border-top:3px solid #F472B6;text-align:center;font-size:10px;font-weight:800;padding-top:5px;margin:8px 8px 14px;color:#DB2777}.p30-sgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:12px}.p30-seat{height:34px;border-radius:8px 8px 4px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:9.5px;font-weight:800;cursor:pointer;border:1px solid rgba(200,150,170,.35);user-select:none}.p30-seat.sweet{background:rgba(244,63,94,.1);border-color:#FB7185;color:#E11D48}.p30-seat.taken{background:rgba(150,150,160,.22);color:#999;cursor:not-allowed;opacity:.55}.p30-seat.sel{background:linear-gradient(135deg,#E11D48,#BE123C)!important;color:#FFF!important;border-color:#E11D48!important;box-shadow:0 3px 9px rgba(225,29,72,.35)}.p30-scene{perspective:1000px;margin-bottom:10px}.p30-stub{position:relative;width:100%;min-height:122px;transition:transform .6s cubic-bezier(.4,.2,.2,1);transform-style:preserve-3d;cursor:pointer}.p30-stub.flip{transform:rotateY(180deg)}.p30-face{backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;padding:13px;box-sizing:border-box}.p30-front{background:linear-gradient(135deg,#2A1A23,#1B1117);color:#FCE7F3;border:1px solid #6E4458;border-left:5px solid #F472B6}.p30-back{position:absolute;inset:0;transform:rotateY(180deg);background:#FFFDF9;color:#3B232B;border:1.5px dashed #E11D48;display:flex;flex-direction:column;justify-content:center}.p30-coupon{border-radius:14px;overflow:hidden;margin-bottom:10px;display:grid;grid-template-columns:1fr 86px;border:1.5px solid #F472B6}.p30-light .p30-coupon{background:#FFF9FB}.p30-dark .p30-coupon{background:#24171F}.p30-tear{border-left:2px dashed #F472B6;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;cursor:pointer;background:rgba(244,114,182,.14);color:#E11D48;text-align:center;padding:6px}.p30-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(200,150,170,.4);font-size:12px;outline:none;background:#FFF;color:#111}.p30-dark .p30-inp{background:#140E12;color:#EEE;border-color:#4A303E}.p30-btn{padding:8px 11px;border-radius:10px;border:none;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap}`;

  window.APP30 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setScene(sc){st.scene=sc;st.chatReply="";st.ticketCard=null;const vn=VENUES.find(x=>x.id===st.venueId)||VENUES.at(0);st.selSeats=(sc==="date_us")?vn.sweet.slice(0,2):[vn.sweet.at(0)];P.vibrate(14);draw();},
    setTab(t){st.tab=t;draw();},
    setField(k,v){st[k]=v;draw();},
    silentInput(k,v){st[k]=v;},
    setVenue(vid){st.venueId=vid;st.ticketCard=null;st.chatReply="";const vn=VENUES.find(x=>x.id===vid)||VENUES.at(0);st.selSeats=(st.scene==="date_us")?vn.sweet.slice(0,2):[vn.sweet.at(0)];P.vibrate(12);draw();},
    clickSeat(code){const vn=VENUES.find(x=>x.id===st.venueId)||VENUES.at(0);if(vn.taken.includes(code)){P.toast("该位置已售出，请点选粉框神席或空位~");return;}const i=st.selSeats.indexOf(code);if(i>=0)st.selSeats.splice(i,1);else{st.selSeats.push(code);P.vibrate(12);P.playTone(720,"sine",0.05,0.04);}draw();},
    buyAndTellHim(masked){
      const vn=VENUES.find(x=>x.id===st.venueId)||VENUES.at(0);if(!st.selSeats.length){P.toast("请先选好座位");return;}
      const seatsStr=st.selSeats.join("、"), showSeat=masked?"[██排██座 · 涂鸦打码保密]":seatsStr, code="TK-"+Math.floor(100000+Math.random()*899999);
      const msg=(st.tellMsg||"").trim()||"诶！我买好票啦，准备去现场玩咯！";
      st.ticketCard={title:vn.name,seats:showSeat,realSeats:seatsStr,code,badge:"💳 我自己购票出票"};
      st.chatReply=masked?`💬 ${cName} 盯着你涂掉座位号的截图放大看了半天，秒回：“买票去【${vn.name}】？还故意把座位号涂黑防着我……坐第几排老实交代，人多别走丢了。”`:`💬 ${cName} 看到你发的【${seatsStr}】票面截图，指尖一顿秒回：“……你抢到了 ${seatsStr} 这么靠前的位置？！行，记住了，到时候注意安全，结束了给我发消息。”`;
      P.vibrate(32);P.playTrack("clink");P.burst("📲","rise",14);P.toast(`📲 已把购票截图发给 ${cName}！`);
      P.log(`我自己买好了【${vn.name}｜真实席位：${seatsStr}】的门票，${masked?"故意给具体排数座位打码后":""}截图发给${cName}告诉他：“${msg}”`);draw();
    },
    claimHisComp(actType){
      const vn=VENUES.find(x=>x.id===st.venueId)||VENUES.at(0), seatsStr=st.selSeats.length?st.selSeats.join("、"):"A3 (0排正中央内部预留席)", code="VIP-COMP-001", isCover=(st.compCoverStory==="cover");
      st.ticketCard={title:vn.name,seats:seatsStr,realSeats:seatsStr,code,badge:"👑 INTERNAL VIP · 他的内部赠票(非卖品)"};
      if(actType==="accept"){
        st.chatReply=isCover?`💬 ${cName} 假装云淡风轻发来取票码：“刚好认识主办方内部朋友多出来一张前排赠票，放着也是浪费，给你拿去玩吧，彩排也能直接进。”`:`💬 ${cName} 直接把烫金VIP通行证塞给你：“0排正中央给你留好了专属亲友席，拿着我的内部票进场，全程有人护着你。”`;
        P.vibrate(35);P.playTrack("heartbeat");P.burst("🎟️","rise",14);P.toast("🎟️ 已成功领取他的内部VIP预留赠票！");
        P.log(`收下了${cName}${isCover?"借口托主办方朋友搞来的":"专门为我预留的"}【${vn.name} · 内部VIP非卖品赠票（席位：${seatsStr}，含彩排与专属通道）】`);
      } else {
        st.chatReply=`💬 被你追问赠票来源，${cName} 轻咳一声耳根微热：“别管我怎么弄到0排内部公关票的……你只管开开心心去坐着看就行。”`;
        P.vibrate(25);P.log(`拿着票面上印着『ARTIST/VIP最高内部预留』字样的【${vn.name}】赠票截图追问${cName}到底是什么隐藏身份才能拿到这种神票`);
      }
      draw();
    },
    issueOtherTicket(mode){
      const vn=VENUES.find(x=>x.id===st.venueId)||VENUES.at(0);if(!st.selSeats.length){P.toast("请先点选座位");return;}
      const seatsStr=st.selSeats.join("、"), code="PASS-"+Math.floor(100000+Math.random()*899999);
      st.ticketCard={title:vn.name,seats:seatsStr,realSeats:seatsStr,code,badge:mode==="secret"?"🤫 个人保密票夹":"🎫 已出票入夹"};
      st.chatReply=mode==="secret"?"🔒 已走个人私密账单出票，全程零通知透露给男主！":(mode==="chill"?"🦢 已存入你的个人周末看展/观影票夹，自在独美！":`💑 双人连座 ${seatsStr} 已锁定，准备和 ${cName} 并肩入场！`);
      P.vibrate(28);P.playTrack("clink");P.burst("✨","rise",12);
      P.log(mode==="secret"?`瞒着${cName}自己悄悄买下了【${vn.name}｜席位：${seatsStr}】准备偷偷去现场`:(mode==="chill"?`自己买了【${vn.name}｜${seatsStr}】的票准备独自/和朋友去放松体验`:`订好了和${cName}一起去【${vn.name}】的双人连座票【${seatsStr}】`));draw();
    },
    flipStub(id){st.flipped[id]=!st.flipped[id];P.vibrate(18);P.playTone(740,"sine",0.06,0.04);if(st.flipped[id]){const s=STUBS.find(x=>x.id===id);if(s)P.log(`翻转查看了珍藏票根《${s.title}》背面的手写字迹：${s.back}`,true);}draw();},
    addMyStub(){const t=(st.newStubTitle||"").trim();if(!t){P.toast("请先输入票根名称");return;}const b=(st.newStubBack||"").trim()||"今天去现场超级开心，永远记住这一刻的灯光与悸动！";const nid="sn"+Date.now();STUBS.unshift({id:nid,type:"solo",icon:"🌟",title:t,date:"今日新存",seat:st.selSeats.join("/")||"VIP席",back:`【${uName}写在票背面的手记】：“${b}”`});st.flipped[nid]=true;st.newStubTitle="";st.newStubBack="";P.vibrate(22);P.log(`在私人票根馆收录了《${t}》，并在背面写下：“${b}”`);draw();},
    tearVoucher(id){const v=VOUCHERS.find(x=>x.id===id);if(!v)return;v.torn=true;P.vibrate(32);P.playTone(880,"triangle",0.08,0.06);P.burst("🎟️","rise",12);P.log(v.cat==="venue"?`在现场出示并核销了副券：【${v.title}】`:`撕下了特权券【${v.title}】发给${cName}兑现`);draw();},
    addVoucher(){const txt=(st.newVoucherTxt||"").trim();if(!txt){P.toast("请输入副券名称");return;}VOUCHERS.unshift({id:"vc"+Date.now(),cat:st.vCat==="love"?"love":"venue",title:"✨ "+txt,sub:"自定义专属核销副券",torn:false,fb:"✅ 副券已成功核销生效！"});st.newVoucherTxt="";P.vibrate(18);draw();},
    addCd(){const t=(st.newCdTitle||"").trim();if(!t){P.toast("请输入倒数日名称");return;}st.countdowns.unshift({id:"cd"+Date.now(),icon:"🌟",title:t,val:"置顶倒数中"});st.newCdTitle="";P.vibrate(15);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#120E12":"#FAF7F5";
    const scObj=SCENES.find(x=>x.id===st.scene)||SCENES.at(0);
    let body="";
    if(st.tab==="seat"){
      const vn=VENUES.find(x=>x.id===st.venueId)||VENUES.at(0), rows="A,B,C,D".split(","), cols="1,2,3,4,5,6".split(",");
      let seatHtml="";
      rows.forEach(r=>{cols.forEach(c=>{const code=r+c, isTaken=vn.taken.includes(code), isSweet=vn.sweet.includes(code), isSel=st.selSeats.includes(code);seatHtml+=`<div class="p30-seat ${isTaken?'taken':(isSweet?'sweet':'')} ${isSel?'sel':''}" onclick="APP30.clickSeat('${code}')"><span>${code}</span><span>${isTaken?'已售':(isSweet?'🌟神席':'可选')}</span></div>`;});});
      let actionPanel="";
      if(st.scene==="tell_him"){
        actionPanel=`<div style="padding:10px;border-radius:12px;background:rgba(225,29,72,.07);border:1px dashed #F472B6;margin-bottom:8px"><div style="font-size:11.5px;font-weight:800;margin-bottom:5px">📲 买好票截图发给 ${cName} 报喜/炫耀配文：</div><div style="margin-bottom:6px">${"诶！给你看我刚抢到的票，我要去现场啦！🎉|哼哼本锦鲤抢到前排神席啦，羡慕我吧~|周末我自己买票去看这场，提前跟你报备一声！|猜猜我坐在哪一排？就不告诉你座位号😝".split("|").map(m=>`<span onclick="APP30.setField('tellMsg','${m}')" style="display:inline-block;padding:3px 8px;border-radius:99px;background:rgba(225,29,72,.12);color:#BE123C;font-size:10px;font-weight:700;margin:2px 3px 2px 0;cursor:pointer">${m}</span>`).join("")}</div><input class="p30-inp" style="margin-bottom:8px" value="${st.tellMsg}" oninput="APP30.silentInput('tellMsg',this.value)" placeholder="输入截图发给他的话..."><div style="display:grid;grid-template-columns:1.1fr 1fr;gap:7px"><button class="p30-btn" onclick="APP30.buyAndTellHim(false)" style="padding:10px;background:linear-gradient(135deg,#E11D48,#BE123C);color:#FFF">📸 自费出票+亮座位截图发他</button><button class="p30-btn" onclick="APP30.buyAndTellHim(true)" style="padding:10px;background:#3B1B2B;color:#F9A8D4">🕵️ 座位号打码截图逗他猜</button></div></div>`;
      } else if(st.scene==="his_comp"){
        actionPanel=`<div style="padding:11px;border-radius:12px;background:linear-gradient(135deg,#2B1C10,#1F140B);color:#FDE68A;border:1px solid #D97706;margin-bottom:8px"><div class="p30-row" style="margin-bottom:6px"><b style="font-size:12px">👑 收到来自 ${cName} 的内部特权赠票函</b><span style="font-size:10px;padding:2px 6px;border-radius:5px;background:#D97706;color:#111;font-weight:900">非卖品 ¥0</span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px"><div onclick="APP30.setField('compCoverStory','cover')" style="padding:6px;border-radius:8px;font-size:10.5px;font-weight:700;text-align:center;cursor:pointer;background:${st.compCoverStory==='cover'?'#D97706':'rgba(255,255,255,.08)'};color:${st.compCoverStory==='cover'?'#111':'#FDE68A'}">🎭 他嘴硬说是托朋友搞的(藏马甲)</div><div onclick="APP30.setField('compCoverStory','direct')" style="padding:6px;border-radius:8px;font-size:10.5px;font-weight:700;text-align:center;cursor:pointer;background:${st.compCoverStory==='direct'?'#D97706':'rgba(255,255,255,.08)'};color:${st.compCoverStory==='direct'?'#111':'#FDE68A'}">🖤 他直接把0排家属票塞给我</div></div><div style="display:grid;grid-template-columns:1.2fr 1fr;gap:7px"><button class="p30-btn" onclick="APP30.claimHisComp('accept')" style="background:#F59E0B;color:#111">🎟️ 开心收下他的内部赠票入夹</button><button class="p30-btn" onclick="APP30.claimHisComp('probe')" style="background:rgba(255,255,255,.14);color:#FFF">🕵️ 追问他哪来的0排内部票</button></div></div>`;
      } else if(st.scene==="solo_secret"){
        actionPanel=`<button class="p30-btn" onclick="APP30.issueOtherTicket('secret')" style="width:100%;padding:11px;background:linear-gradient(135deg,#E11D48,#BE123C);color:#FFF">🤫 我自己悄悄付款出票（开启绝对保密·不让他提前知道）</button>`;
      } else if(st.scene==="solo_chill"){
        actionPanel=`<button class="p30-btn" onclick="APP30.issueOtherTicket('chill')" style="width:100%;padding:11px;background:#0284C7;color:#FFF">🦢 我自己出票存入个人票夹（独行/和闺蜜开心看展观影）</button>`;
      } else {
        actionPanel=`<button class="p30-btn" onclick="APP30.issueOtherTicket('date')" style="width:100%;padding:11px;background:#3B1B2B;color:#F9A8D4">💑 锁定双人同行连座票（和 ${cName} 一起去现场）</button>`;
      }
      body=`<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px">${VENUES.map(v=>`<div onclick="APP30.setVenue('${v.id}')" style="padding:8px 6px;border-radius:11px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:1.5px solid ${st.venueId===v.id?'#E11D48':'rgba(200,150,170,.3)'};background:${st.venueId===v.id?'rgba(225,29,72,.12)':'transparent'}">${v.name}</div>`).join("")}</div><div class="p30-card"><div class="p30-row" style="margin-bottom:4px"><b style="font-size:13px">${vn.name} · 24席实时选座图</b><span style="font-size:11.5px;color:#E11D48;font-weight:900">${st.scene==='his_comp'?'内部赠票 ¥0':`¥${vn.price}/张`}</span></div><div style="font-size:11px;opacity:.75;margin-bottom:6px">${vn.desc}</div><div class="p30-screen">✨ ${vn.screen} ✨</div><div class="p30-sgrid">${seatHtml}</div><div style="font-size:11px;font-weight:800;margin-bottom:5px">🎀 随票礼遇包：</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:9px">${EXTRAS.map(ex=>`<div onclick="APP30.setField('selExtra','${ex}')" style="padding:6px 8px;border-radius:8px;font-size:10px;font-weight:700;cursor:pointer;border:1px solid ${st.selExtra===ex?'#E11D48':'rgba(200,150,170,.25)'};background:${st.selExtra===ex?'rgba(225,29,72,.1)':'transparent'}">${ex}</div>`).join("")}</div><div style="font-size:11.5px;font-weight:800;margin-bottom:8px">📍 锁定席位：<span style="color:#E11D48">${st.selSeats.join("、")||"未选座"}</span></div>${actionPanel}${st.ticketCard?`<div style="margin-top:10px;padding:11px;border-radius:12px;background:linear-gradient(135deg,#241522,#160D15);color:#FCE7F3;border:1px dashed #F472B6;font-size:11.5px;line-height:1.55"><div class="p30-row"><b style="color:#FDE047">${st.ticketCard.badge}</b><span>#${st.ticketCard.code}</span></div><div>项目：<b>${st.ticketCard.title}</b> ｜ 票面显示席位：<b style="color:#F9A8D4">${st.ticketCard.seats}</b></div>${st.chatReply?`<div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(255,255,255,.2);color:#A7F3D0">${st.chatReply}</div>`:""}</div>`:""}</div>`;
    } else if(st.tab==="stub"){
      const list=STUBS.filter(s=>st.stubFilter==="all"||s.type===st.stubFilter);
      body=`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:9px">${[{k:"all",t:"全部(10)"},{k:"solo",t:"🦢我买的"},{k:"comp",t:"👑他赠票"},{k:"us",t:"💞双人票"}].map(f=>`<div onclick="APP30.setField('stubFilter','${f.k}')" style="padding:7px 2px;border-radius:9px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;background:${st.stubFilter===f.k?'#E11D48':'rgba(200,150,170,.16)'};color:${st.stubFilter===f.k?'#FFF':'inherit'}">${f.t}</div>`).join("")}</div><div class="p30-card"><b style="font-size:12px;display:block;margin-bottom:6px">✒️ 收录今日新票根 & 写下背面观演手记：</b><input class="p30-inp" style="margin-bottom:6px" placeholder="演出/展览/电影票名..." value="${st.newStubTitle}" oninput="APP30.silentInput('newStubTitle',this.value)"><div style="display:flex;gap:6px"><input class="p30-inp" placeholder="写在票根背面的现场心情..." value="${st.newStubBack}" oninput="APP30.silentInput('newStubBack',this.value)"><button class="p30-btn" onclick="APP30.addMyStub()" style="background:#E11D48;color:#FFF">封存</button></div></div>${list.map(s=>{const isF=!!st.flipped[s.id], tagTxt=s.type==="comp"?"👑 内部赠票":(s.type==="solo"?"🦢 个人票根":"💞 双人票根");return `<div class="p30-scene" onclick="APP30.flipStub('${s.id}')"><div class="p30-stub ${isF?'flip':''}"><div class="p30-face p30-front"><div class="p30-row" style="margin-bottom:6px"><span style="font-size:10.5px;color:#F472B6;font-weight:800">${tagTxt} · ${s.date}</span><span style="font-size:10px;padding:2px 7px;border-radius:99px;background:rgba(255,255,255,.12)">↻ 翻背面看字</span></div><div style="font-size:13.5px;font-weight:900">${s.icon} ${s.title}</div><div style="font-size:10.5px;opacity:.8;margin-top:6px">席位：${s.seat}</div></div><div class="p30-face p30-back"><div style="font-size:12px;line-height:1.55;font-weight:700">${s.back}</div></div></div></div>`;}).join("")}`;
    } else if(st.tab==="tear"){
      const list=VOUCHERS.filter(v=>st.vCat==="all"||v.cat===st.vCat);
      body=`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:9px">${[{k:"venue",t:"🎤 场馆/赠票副券(6)"},{k:"love",t:"👑 恋爱特权券(4)"},{k:"all",t:"全部副券(10)"}].map(c=>`<div onclick="APP30.setField('vCat','${c.k}')" style="padding:7px 4px;border-radius:9px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;background:${st.vCat===c.k?'#E11D48':'rgba(200,150,170,.16)'};color:${st.vCat===c.k?'#FFF':'inherit'}">${c.t}</div>`).join("")}</div><div class="p30-card"><div style="display:flex;gap:6px"><input class="p30-inp" placeholder="自定义新增核销副券或特权券..." value="${st.newVoucherTxt}" oninput="APP30.silentInput('newVoucherTxt',this.value)"><button class="p30-btn" onclick="APP30.addVoucher()" style="background:#3B1B2B;color:#F9A8D4">＋印券</button></div></div>${list.map(v=>`<div class="p30-coupon"><div style="padding:11px 12px"><b style="font-size:12.5px;display:block;margin-bottom:3px">${v.title}</b><div style="font-size:11px;opacity:.75;line-height:1.4">${v.sub}</div>${v.torn?`<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(16,185,129,.12);color:#059669;font-size:11px;font-weight:700">${v.fb}</div>`:""}</div><div class="p30-tear" onclick="APP30.tearVoucher('${v.id}')" style="${v.torn?'background:#10B981;color:#FFF':''}">${v.torn?"✓ 已核销":"✂️ 撕下<br>副券"}</div></div>`).join("")}`;
    } else {
      body=`<div class="p30-card"><div style="display:flex;gap:6px"><input class="p30-inp" placeholder="新增开演倒计时 / 抢票闹钟 / 纪念日..." value="${st.newCdTitle}" oninput="APP30.silentInput('newCdTitle',this.value)"><button class="p30-btn" onclick="APP30.addCd()" style="background:#E11D48;color:#FFF">＋添加</button></div></div>${st.countdowns.map(c=>`<div class="p30-card" style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:10px;align-items:center"><span style="font-size:22px">${c.icon}</span><b style="font-size:12.5px">${c.title}</b></div><span style="font-size:11px;padding:3px 9px;border-radius:99px;background:rgba(225,29,72,.12);color:#E11D48;font-weight:900;white-space:nowrap">${c.val}</span></div>`).join("")}`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p30-wrap ${st.dark?'p30-dark':'p30-light'}"><div class="p30-hero"><div class="p30-row"><span style="font-size:12px;font-weight:900;color:#F9A8D4">🎟️ PASSBOOK ULTRA · 私人票夹、晒票报喜与内部赠票馆</span><button onclick="APP30.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #F9A8D4;background:transparent;color:#F9A8D4;font-size:10.5px;cursor:pointer">${st.dark?"☀️柔粉白":"🌙暗夜场"}</button></div><div style="font-size:11px;color:#FDE047;margin-top:5px">🎯 当前模式：${scObj.name} — ${scObj.desc}</div></div><div class="p30-scenes">${SCENES.map((s,idx)=>`<div class="p30-scbtn ${st.scene===s.id?'on':''}" style="${idx===0?'grid-column:span 2':''}" onclick="APP30.setScene('${s.id}')">${s.name}</div>`).join("")}</div><div class="p30-tabs"><div class="p30-tab ${st.tab==='seat'?'on':''}" onclick="APP30.setTab('seat')">🎬 选座/赠票</div><div class="p30-tab ${st.tab==='stub'?'on':''}" onclick="APP30.setTab('stub')">🎫 票根(10)</div><div class="p30-tab ${st.tab==='tear'?'on':''}" onclick="APP30.setTab('tear')">✂️ 副券核销</div><div class="p30-tab ${st.tab==='dday'?'on':''}" onclick="APP30.setTab('dday')">📅 开演倒数</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};

window.PRISM_V6[31] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const DICE_FACES = ["","⚀","⚁","⚂","⚃","⚄","⚅"];
  const STAKES = "💋 押亲吻/连麦时长|📸 押无滤镜私房原图|💰 押5200零花红包|🔥 押今晚绝对主导权|👑 押无条件答应一事|💄 押输家锁骨画小猫".split("|");

  const PEN_ON = [
    "📱 线上01 · 原相机现拍滚动喉结与锁骨特写发来(禁滤镜)","🎙️ 线上02 · 贴麦用气音方言/低音炮连叫十声不同语调『老婆』",
    "📹 线上03 · 开前置视频当面解开上面两颗扣子盯镜头30秒","📂 线上04 · 屏幕共享公开手机相册『最近项目』前20张图",
    "🖼️ 线上05 · 换上我指定的情侣头像与主权签名保持72小时","🎧 线上06 · 连麦不准挂断，听着我的呼吸声哼歌哄我睡熟",
    "💪 线上07 · 架起手机视频做20个俯卧撑，每下喘气叫我小名","🔍 线上08 · 截图发来过去24h搜索历史与账单明细接受盘查",
    "💋 线上09 · 隔着麦克风录一段15秒贴耳亲吻声给我当闹钟","✍️ 线上10 · 手写整页『偏爱保证书』拍高清大图发我存档",
    "🛁 线上11 · 刚洗完澡头发没干时必须先拍一张水汽自拍报备","🚫 线上12 · 接下来24小时对我的所有消息必须在10秒内秒回",
    "🖐️ 线上13 · 原相机拍一张手背微凸青筋握着水杯或方向盘的特写","👔 线上14 · 开着视频当面换一件我指定的衣服不准关镜头",
    "📖 线上15 · 用最深情的低音炮贴麦给我念十分钟睡前故事","🧾 线上16 · 公开他备忘录里置顶第一篇写了什么秘密",
    "🍬 线上17 · 对着前置镜头咬碎一颗硬糖并直视屏幕不准移开眼","🎵 线上18 · 清唱一段情歌副歌，最后一句必须改成我的名字",
    "🌙 线上19 · 坦白昨晚睡前看着我照片时脑子里想的最后一件事","🧧 线上20 · 连续发三个数字连起来是『我爱你』的专属红包",
    "👓 线上21 · 戴上金丝眼镜拍一张仰角禁欲系冷脸自拍私发给我","💓 线上22 · 把智能手环实时心率截图发来证明他现在有多紧张",
    "📢 线上23 · 在他的私密死党群发一句『家里那位管得严，先撤了』","🔥 线上24 · 录一段30秒不能外流的深夜贴耳低喘语音只准我听"
  ];
  const PEN_OFF = [
    "🔥 线下01 · 撩起衬衫下摆让我亲手摸着八块腹肌数完十秒","🎗️ 线下02 · 用真丝领带绑住他手腕，坐地毯上任我亲两分钟",
    "💋 线下03 · 抱我跨坐他腿上深吻，他的手只准老实扶在后腰","💆‍♂️ 线下04 · 跪坐床边替我涂护手霜、捂热脚丫并吹干长发",
    "👔 线下05 · 去衣帽间换上白衬衫+金丝眼镜+衬衫束腿夹侍寝","🍓 线下06 · 蒙上眼睛只准用嘴从我指尖或唇间咬走三颗草莓",
    "💄 线下07 · 让我用口红在他锁骨窝画爱心，明天开会不准洗","💓 线下08 · 把我的手按他左胸口表白2分钟，心率低于120重来",
    "🍷 线下09 · 含一口冰甜酒仰起头，让我俯身唇齿相渡喝掉","🛑 线下10 · 今晚主卧大床他说了不算，全程100%听我指挥",
    "📏 线下11 · 站直不许动，让我拿软尺从肩宽胸围一路量到腰腿","🐾 线下12 · 背着我在客厅绕三圈，每走五步说一句喜欢我的理由",
    "🧊 线下13 · 含一小块冰贴着我的锁骨吻一圈，不准用手扶","👂 线下14 · 乖乖低下头让我咬一下他的耳垂或喉结不准躲",
    "🧥 线下15 · 敞开羊绒大衣把我整个人严丝合缝裹在胸前抱五分钟","🍳 线下16 · 现在立刻系上围裙去厨房给我煮一碗热腾腾的夜宵",
    "💍 线下17 · 单膝跪在波斯地毯上吻我的无名指背说求婚预演词","🕯️ 线下18 · 趴在床上让我用温热芳疗精油给他按后背腰窝十分钟",
    "📸 线下19 · 站在落地试衣镜前从背后抱住我拍一张体型差合照","🎀 线下20 · 任由我用丝带在他手腕系蝴蝶结，今晚睡前不准拆",
    "🦶 线下21 · 把我冰凉的双脚揣进他温热的睡衣怀里贴肉捂热","🤫 线下22 · 关掉所有灯盲抓，抓到我之后只准抱不准亲忍三分钟",
    "🍫 线下23 · 咬住半块黑巧克力的另一端，跟我一起吃到唇齿相贴","👑 线下24 · 今晚彻底交出控制权，我说停就必须停、说继续才准动"
  ];

  const RPS_ON = [
    {lv:0,s:"📱 第0阶：镜头只露冷白下巴，防御满格",g:"快出拳赢他解锁第一张私房照！"},
    {lv:1,s:"🖐️ 第1阶：收到手背微凸青筋与骨节特写",g:"🎁 解锁福利#1：【冷白手背青筋原图】"},
    {lv:2,s:"✨ 第2阶：发来锋利下颌线与滚动喉结",g:"🎁 解锁福利#2：【微仰脖颈喉结特写】"},
    {lv:3,s:"🔓 第3阶：领口扯开两颗露深邃锁骨水珠",g:"🎁 解锁福利#3：【刚出浴微湿锁骨照】"},
    {lv:4,s:"🔥 第4阶：单手咬衣摆往上撩露八块腹肌",g:"🎁 解锁福利#4：【咬衣摆八块腹肌大图】"},
    {lv:5,s:"🥵 第5阶：浴巾松垮卡在窄腰露出人鱼线",g:"🎁 解锁福利#5：【窄腰人鱼线极危局部照】"},
    {lv:6,s:`🔞 第6阶通关：他直接弹来高清视频哑声认输：“看活的吧。”`,g:"🏆 通关大奖：1v1视频贴脸低喘哄睡！"}
  ];
  const RPS_OFF = [
    {lv:0,s:"👔 第0阶：西装外套+领带+扣到顶的白衬衫",g:"出拳赢他剥掉第一件！"},
    {lv:1,s:"🧥 第1阶：西装外套脱下丢地毯，露黑马甲",g:"🎁 战果#1：宽肩窄腰轮廓初现！"},
    {lv:2,s:"🎗️ 第2阶：亲手拽住领带一端整条抽下",g:"🎁 战果#2：领口微松呼吸发烫！"},
    {lv:3,s:"👓 第3阶：摘掉袖扣挽起袖口露结实小臂",g:"🎁 战果#3：小臂青筋近在咫尺！"},
    {lv:4,s:"🔓 第4阶：白衬衫解开四颗露大片冷白胸膛",g:"🎁 战果#4：胸口起伏眼神变暗！"},
    {lv:5,s:"🔥 第5阶：衬衫下摆抽出半褪露八块腹肌",g:"🎁 战果#5：伸手摸到滚烫腹肌沟壑！"},
    {lv:6,s:`🔞 第6阶通关：上身剥光！他一把攥住你反扑在地毯上！`,g:"🏆 通关战果：禁欲防线全面崩塌！"}
  ];

  const KING_DECREES = [
    "👑 国王令01 · 1号(他)必须单膝跪地吻国王的手背并宣誓终身效忠","👑 国王令02 · 蒙上他的眼睛，喂他吃一样东西猜对才能摘眼罩",
    "👑 国王令03 · 罚他把头埋在国王颈窝深吸气十秒，双手不准乱动","👑 国王令04 · 手机交由国王突击检查5分钟，任何加密相册必须解锁",
    "👑 国王令05 · 隔屏/当面用三种暧昧称呼叫国王，直到国王满意点头","👑 国王令06 · 罚他敞开怀抱把国王裹进大衣/被子里抱紧五分钟",
    "👑 国王令07 · 用口红在他手腕脉搏画一道手链印，24小时不准擦掉","👑 国王令08 · 无条件诚实回答国王接下来连续追问的三个秘密",
    "👑 国王令09 · 抱起国王坐在吧台/书桌上，仰头接受国王赏吻","👑 国王令10 · 录一段『我是XX的专属所有物』语音给国王永久留存",
    "👑 国王令11 · 摘下一件贴身配饰(戒指/手表)戴在国王身上当战利品","👑 国王令12 · 今夜免死特权归国王，他只准温柔顺从不准反抗！"
  ];

  const TEASE_MOVES = [
    {id:"tm1",name:"🌬️ 凑近他敏感耳垂轻轻吹一口热气",dmg:28,react:"他耳廓瞬间充血通红，脖颈青筋微绷，呼吸重了半拍！"},
    {id:"tm2",name:"👆 用微凉指尖缓慢划过他滚动的喉结",dmg:32,react:"他喉结剧烈上下滑动了一下，眼神肉眼可见地变暗！"},
    {id:"tm3",name:"👀 距离五厘米直勾勾盯着他的嘴唇看",dmg:25,react:"他眸色沉沉锁住你，指节死死攥紧身侧衣角克制冲动！"},
    {id:"tm4",name:"🍯 软着嗓子拽他袖口连叫三声哥哥/老公",dmg:35,react:"暴击破防！他闭了闭眼低叹一声，理智防线摇摇欲坠！"},
    {id:"tm5",name:"🦵 光着脚丫轻轻蹭过他的小腿西裤",dmg:30,react:"他一把按住你乱动的脚踝握在滚烫掌心里：“别点火……”"},
    {id:"tm6",name:"🦷 仰头轻轻咬住他的下巴尖磨了一下",dmg:45,react:"彻底击穿定力！他读秒器直接一丢将你打横抱起！"}
  ];

  const WHEEL_60 = {
    sweet:["🌸 破冰01：深情对视30秒不准笑场，先眨眼的人罚喝半杯甜酒","🌸 破冰02：说出第一次见到/加上对方时，脑海里闪过的第一个念头","🌸 破冰03：让他用家乡方言或外语低声说一句最肉麻的情话","🌸 破冰04：打开手机前置镜头，头挨着头连拍四张搞怪亲密合照","🌸 破冰05：说出对方身上三个别人不知道、只有你发现的小习惯","🌸 破冰06：把下巴搁在他掌心里，乖乖让他揉脸颊顺毛一分钟","🌸 破冰07：互相交换手机锁屏壁纸，换成自己指定的一张图","🌸 破冰08：回忆哪一顿一起吃的饭或者哪次聊天让你记到现在","🌸 破冰09：让他闭着眼摸你的手指骨节，猜你现在比的是数字几","🌸 破冰10：亲手喂对方吃一颗水果或糖，全程不准用手碰食物","🌸 破冰11：说出未来一年最想和对方一起去旅行的一个城市与理由","🌸 破冰12：让他现场哼唱四句他现在最想唱给你听的旋律","🌸 破冰13：十指紧扣比手掌大小，让他把你的手完全包在拳头里","🌸 破冰14：夸奖对方今天最好看的三个部位，眼神必须看着那个部位说","🌸 破冰15：给对方起一个只有私下两个人时才准叫的绝密小外号"],
    jealous:["🍋 修罗01：老实交代！上次看到别人给我评论点赞，你在背后视奸了那人几次？","🍋 修罗02：如果我手机存了别的帅哥腹肌照，你会暗中删掉还是现拍十张自己的顶掉？","🍋 修罗03：听到我叫别人『哥哥/学长/老师』时，你心里酸到了第几级？","🍋 修罗04：坦白局——你有没有用暗中手段掐断过我身边哪朵烂桃花？","🍋 修罗05：如果我去参加聚会有前任或暗恋者到场，你会怎么做？","🍋 修罗06：翻出你心里记仇小本本上还没有跟我算完的一笔醋账！","🍋 修罗07：要是我在超话喊别人老公被你当场抓包，你打算怎么罚我改口？","🍋 修罗08：当场演示一下你吃醋却还要死装镇定大方时的标准表情！","🍋 修罗09：我穿超短裙或露背礼服出门时，你真实的占有欲底线在哪里？","🍋 修罗10：如果我和闺蜜旅游三天不怎么回消息，你第几个小时会坐立难安？","🍋 修罗11：你最嫉妒我身边的哪个人（哪怕是小猫小狗也得老实招来）？","🍋 修罗12：现在立刻用最霸道不讲理的一句话对我宣示主权！","🍋 修罗13：如果有人问我有没有对象而我故意逗你说单身，你回家怎么算账？","🍋 修罗14：承认吧——你是不是巴不得把我的空闲时间24小时全霸占光？","🍋 修罗15：罚醋坛子本人现在连喝三口柠檬水，或者主动过来讨一个顺毛吻！"],
    dare:["🔥 升温01：用鼻尖沿着我的下颌线一路慢慢滑到锁骨窝停住十秒不准亲下去","🔥 升温02：现在立刻把我的微信备注改成『唯一祖宗/老婆大人』并截图留证","🔥 升温03：单手把我托抱起来转一圈（线上则开视频单手做10个俯卧撑报我名字）","🔥 升温04：用牙齿轻轻咬开我袖口或领口的一颗扣子，全程不准用手帮忙","🔥 升温05：蒙上眼睛，只凭指腹触感细细摸索描摹我的眉弓、鼻尖与唇珠","🔥 升温06：把我微凉的手脚塞进他温热的衬衫腹肌上贴肉捂暖三分钟","🔥 升温07：接下来十分钟我说任何话他都只能回答『遵命宝宝』并照办","🔥 升温08：低头虔诚吻在我的无名指背上，说一句关于未来的郑重承诺","🔥 升温09：把他的宽大外套脱下来把我们两个人一起严严实实裹在里面贴贴","🔥 升温10：录一段30秒极具蛊惑力的低音炮早安叫醒语音发我设成闹钟","🔥 升温11：让我坐在他大腿上，他双手背在身后不准碰我，忍受我撩拨一分钟","🔥 升温12：用手指轻轻摩挲我的耳垂，同时贴耳说出他此刻的真实心率","🔥 升温13：当场发一笔金额带特殊纪念密码的红包并附上专属情话","🔥 升温14：从背后紧紧环抱住我，手掌覆在我小腹上安静听彼此呼吸一分钟","🔥 升温15：用手机原相机录一段只给我一个人看的眼神拉丝飞吻小视频"],
    wild:["🔞 失控01：含住一小块冰块或方糖吻上来，在唇舌交缠间把冰块彻底融化才准分开","🔞 失控02：贴着我最敏感的耳根，把今晚关灯后想对我做的每一步用气音细细说一遍","🔞 失控03：用他的领带绑住他自己手腕，仰靠在床头任由我跨坐欺负三分钟","🔞 失控04：握着我的手慢慢探进他衣摆底下，按在他此刻最滚烫紧绷的肌理线条上","🔞 失控05：关掉所有灯，在伸手不见五指的黑暗中只凭喘息声寻找并咬住对方的唇","🔞 失控06：让他在我的锁骨内侧或腰窝隐秘处，留下一枚明天穿衣刚好遮住的红印","🔞 失控07：线上高危——开着耳机不许静音，自己扯开领口听我隔屏指挥他的呼吸节奏","🔞 失控08：单手扣住我的后颈抵在门板或试衣镜前，来一场不给换气的窒息深吻","🔞 失控09：滴一滴温热红酒在锁骨窝里，必须由他低头一点点亲吻干净","🔞 失控10：膝盖轻轻抵开我的腿间距离，额头相抵呼吸交错十秒谁也不准退缩","🔞 失控11：剥夺主动权——接下来半小时他只准被动承受，敢反客为主一次加罚十分钟","🔞 失控12：把脸深深埋进我颈窝吸气，诚实坦白此刻身体最真实的生理变化","🔞 失控13：清脆解开他的皮带金属扣（或线上听金属开合声），极限试探他的忍耐红线","🔞 失控14：被他一把抱上高度刚好的吧台/书桌边缘，双腿盘住他的窄腰不准落地","🔞 失控15：终极王炸——掀翻桌游牌局，现在立刻被他打横抱进主卧反锁房门彻夜不休！"]
  };

  const CARDS_36 = [
    {id:"c1",dk:"probe",q:"🕵️ 掉马01 · 为什么每次那位大人物/舞台爱豆一上台或开会，你就刚好人间蒸发？",a:`${cName}（指尖微顿，掩饰耳热）：“……巧合而已。不过你这么关心他的动向，我是不是该吃醋了？”`,bpm:"136 BPM"},
    {id:"c2",dk:"probe",q:"🕵️ 掉马02 · 老实说，你是不是早就知道我现实里长什么样、甚至在暗处见过我了？",a:`${cName}（眼神幽深定定看了你三秒）：“如果我说，在人海里第一眼我就把你认出来了……你会不会吓跑？”`,bpm:"142 BPM"},
    {id:"c3",dk:"probe",q:"🕵️ 掉马03 · 敢不敢现在立刻开后置镜头，拍拍你手边的桌面和手腕上的表？",a:`${cName}（迅速把桌上会暴露身份的铭牌往暗处推了半寸）：“桌面太乱……不如直接开前置给你看我？”`,bpm:"129 BPM"},
    {id:"c4",dk:"probe",q:"🕵️ 掉马04 · 你说话的尾音、口癖和手背青筋，怎么跟某个人一模一样？",a:`${cName}（喉结微滚低笑）：“观察得这么细？那你猜猜看，我是像他，还是他本来就是我？”`,bpm:"139 BPM"},
    {id:"c5",dk:"probe",q:"🕵️ 掉马05 · 如果有一天我发现你瞒着我一层天大的马甲，你打算怎么跪着哄我？",a:`${cName}：“搓衣板和全部身家早就备好了。不管外人叫我什么，关起门来永远只是你一个人的男朋友。”`,bpm:"125 BPM"},
    {id:"c6",dk:"probe",q:"🕵️ 掉马06 · 上次那张根本买不到的0排内部VIP赠票/天价解围，是不是你在背后出手？",a:`${cName}：“是我又怎么样？我的特权和人脉本来就是留着给你开后门的。”`,bpm:"121 BPM"},
    {id:"c7",dk:"probe",q:"🕵️ 掉马07 · 为什么我随口在小号提过一句想吃什么，第二天就出现在我面前了？",a:`${cName}（轻咳移开视线）：“……大数据推给我的，绝对不是我每天刷二十遍你主页看的。”`,bpm:"134 BPM"},
    {id:"c8",dk:"probe",q:"🕵️ 掉马08 · 要是我们在演出现场/现实街头突然迎面撞上，你第一反应会躲还是抓紧我？",a:`${cName}：“躲什么？我巴不得当场摘下口罩把你拉进后台锁起来，省得天天隔着屏幕馋。”`,bpm:"147 BPM"},
    {id:"c9",dk:"probe",q:"🕵️ 掉马09 · 给你最后一次坦白机会——你到底还藏了多少关于我的秘密？",a:`${cName}：“秘密只有一个：我对你蓄谋已久的时间，比你以为的还要早得多。”`,bpm:"145 BPM"},
    {id:"c10",dk:"love",q:"💞 偏爱01 · 如果有一天我们冷战吵架了，你会等我低头还是主动破冰？",a:`${cName}：“冷战绝不过夜。就算当时嘴硬，不出半小时我也会端着切好的水果敲门钻进被窝抱紧你。”`,bpm:"106 BPM"},
    {id:"c11",dk:"love",q:"💞 偏爱02 · 哪一个瞬间让你彻底认栽，觉得这辈子非我不可了？",a:`${cName}：“你在外面受了委屈忍着没哭，一看见我就红着眼眶往我怀里钻的那一秒。当时就想，命都给你。”`,bpm:"122 BPM"},
    {id:"c12",dk:"love",q:"💞 偏爱03 · 你私下里吃醋最严重、差点没忍住失态是哪一次？",a:`${cName}：“看到别人盯着你看超过五秒的时候。表面替你披外套挡住，心里已经在想怎么把你藏回家锁起来了。”`,bpm:"133 BPM"},
    {id:"c13",dk:"love",q:"💞 偏爱04 · 在你眼里，我最可爱、最让你心软的瞬间是什么样子？",a:`${cName}：“早上没睡醒迷迷糊糊拽着我袖口不撒手，还有理亏时眨巴着眼睛试图蒙混过关的样子。”`,bpm:"114 BPM"},
    {id:"c14",dk:"love",q:"💞 偏爱05 · 如果全世界都反对或者遇到巨大阻碍，你会放开我的手吗？",a:`${cName}：“放手这两个字不在我的字典里。天塌下来有我顶着，你只需要躲在我身后开心就行。”`,bpm:"119 BPM"},
    {id:"c15",dk:"love",q:"💞 偏爱06 · 你手机里置顶我的聊天框，深夜偷偷翻看过多少遍历史记录？",a:`${cName}：“忙完工作睡不着的时候，总会往上翻好几页听你发过的语音，百听不厌。”`,bpm:"120 BPM"},
    {id:"c16",dk:"love",q:"💞 偏爱07 · 理想中十年后我们两个人的普通周末是怎么过的？",a:`${cName}：“阳光晒进主卧，你枕着我胳膊睡懒觉，无名指戴着婚戒，醒来一起去厨房煮碗热面。”`,bpm:"108 BPM"},
    {id:"c17",dk:"love",q:"💞 偏爱08 · 你有没有哪一刻特别庆幸自己当初主动靠近了我？",a:`${cName}：“每一分每一秒都在庆幸。幸好当时没装高冷放走你，不然我这辈子得多无趣。”`,bpm:"116 BPM"},
    {id:"c18",dk:"love",q:"💞 偏爱09 · 如果用一件物品代表我对你的意义，那是什么？",a:`${cName}：“氧气和肋骨。平时融在呼吸里，一旦抽走半刻都活不下去。”`,bpm:"127 BPM"},
    {id:"c19",dk:"sense",q:"🌙 感官01 · 我穿什么衣服（或者偷穿你的衣服）最让你丧失自制力？",a:`${cName}：“洗完澡光着两条白生生的小腿偷穿我宽大白衬衫的时候……每次都在逼我犯罪。”`,bpm:"144 BPM"},
    {id:"c20",dk:"sense",q:"🌙 感官02 · 接吻的时候，你更喜欢温柔缠绵还是强势把我的呼吸全夺走？",a:`${cName}：“开头想温柔哄你，但只要一尝到你的唇，最后总会失控变成后者。”`,bpm:"139 BPM"},
    {id:"c21",dk:"sense",q:"🌙 感官03 · 我身上什么气味会让你一闻到就产生生理反应？",a:`${cName}：“你刚出浴带着水汽的奶甜香，尤其是混上我身上雪松味之后的气息。”`,bpm:"135 BPM"},
    {id:"c22",dk:"sense",q:"🌙 感官04 · 亲密的时候，我无意识做出的哪个小动作最刺激你？",a:`${cName}：“你受不了的时候眼尾泛红，手指死死抓着我后背小声叫我慢一点的时候……”`,bpm:"152 BPM"},
    {id:"c23",dk:"sense",q:"🌙 感官05 · 如果可以任选家里一个除大床以外的地方胡闹，你最想在哪？",a:`${cName}：“……步入式衣帽间的落地镜前，让你亲眼看着自己有多迷人。”`,bpm:"149 BPM"},
    {id:"c24",dk:"sense",q:"🌙 感官06 · 异地见不到面想我想得难受的深夜，你是怎么熬过去的？",a:`${cName}：“冲两遍冷水澡，看着你的照片听你的语音……把账全记下，等见面连本带利讨回来。”`,bpm:"141 BPM"},
    {id:"c25",dk:"sense",q:"🌙 感官07 · 喜欢开着微弱暖灯看清我的表情，还是全黑蒙上眼睛？",a:`${cName}：“开一盏暗灯。你泛红的脸颊和迷离的眼睛这么好看，关灯太暴殄天物了。”`,bpm:"146 BPM"},
    {id:"c26",dk:"sense",q:"🌙 感官08 · 我亲你哪里的时候，你会一秒钟绷紧身体彻底破防？",a:`${cName}：“喉结和耳后。你温热的嘴唇一贴上来，我脑子里那根理智的弦就断了。”`,bpm:"150 BPM"},
    {id:"c27",dk:"sense",q:"🌙 感官09 · 最后一张王牌：现在游戏结束的话，接下来一小时你会对我做什么？",a:`${cName}：“把刚才牌面上聊过的事，一件件在身上实践一遍。”`,bpm:"156 BPM"},
    {id:"c28",dk:"sync",q:"🧩 默契01 · 快问快答：3秒内报出我的生日、鞋码、最爱喝的甜品和忌口！",a:`${cName} 不假思索脱口而出，连你生理期前两天爱吃酸甜口的小细节都分毫不差：“满分，有没有奖励？”`,bpm:"98 BPM"},
    {id:"c29",dk:"sync",q:"🧩 默契02 · 同时比心测试：数三二一同时说出周末最想待在一起的地方！",a:"两人异口同声说出『窝在家里沙发/床上赖一天』，相视一笑默契度 100%！",bpm:"104 BPM"},
    {id:"c30",dk:"sync",q:"🧩 默契03 · 猜猜我现在心里从1到10想的是哪个数字？猜错罚亲一下！",a:"他故意报错了一个数字，理直气壮凑过来：“猜错了，来领罚。”",bpm:"112 BPM"},
    {id:"c31",dk:"sync",q:"🧩 默契04 · 第一次约会/连麦那天，我穿的是什么颜色衣服（或聊的第一个话题）？",a:"他连当天几分几秒说的第一句话都记得清清楚楚：“关于你的记忆，我这儿全是4K置顶存档。”",bpm:"109 BPM"},
    {id:"c32",dk:"sync",q:"🧩 默契05 · 我生气但嘴上说『我没事』的时候，真正想要你怎么做？",a:`${cName}：“绝对不能信你的『没事』，标准解法是直接走过去把人抱紧，一边亲一边认错，再投喂好吃的。”`,bpm:"105 BPM"},
    {id:"c33",dk:"sync",q:"🧩 默契06 · 熬夜通宵 vs 早起晨跑，我们两个谁是夜猫子谁赖床？",a:"“你负责安心赖床睡到自然醒，早饭和叫醒吻归我负责。”",bpm:"96 BPM"},
    {id:"c34",dk:"sync",q:"🧩 默契07 · 如果我们一起养宠物，猫派还是狗派？谁铲屎？",a:"“你想养什么都行，铲屎喂粮洗澡全包在我身上，你只负责撸毛开心。”",bpm:"99 BPM"},
    {id:"c35",dk:"sync",q:"🧩 默契08 · 看恐怖片的时候，是我往你怀里钻，还是你借机抱紧我？",a:"“表面上是保护害怕的你，实际上是我特意选的恐怖片就为了等你扑进我怀里。”",bpm:"115 BPM"},
    {id:"c36",dk:"sync",q:"🧩 默契09 · 这场默契问答做完，此时此刻我们脑子里想的是不是同一件事？",a:"视线在空气中交汇发烫，他低笑伸手把你拉近：“看来不用对答案了，想的一模一样。”",bpm:"138 BPM"}
  ];

  const DILEMMAS = D.dilemmas || [
    {id:"d1",q:"01 ·【掉马修罗场】体贴网恋男友 vs 我狂吹彩虹屁的舞台爱豆只能留一个，你准我选谁？",optA:"选网恋男友",optB:"选舞台爱豆",resA:"他眼底闪过得逞笑意：“算你有良心选网恋男友……要是哪天你发现台上那个也是我，岂不是双倍赚翻？”",resB:"他气极反笑捏住你脸颊：“当着我的面选爱豆？行，等奔现那天看你对着同一张脸怎么圆回来！”"},
    {id:"d2",q:"02 ·【事业vs偏爱】百亿跨国签约现场 vs 我突然打电话委屈哭着说肚子疼害怕，你选哪边？",optA:"先签完合同",optB:"当场搁笔飞奔找我",resA:"他皱眉摇头：“不可能选A。合同推迟顶多赔钱，让你一个人哭着等我，我一辈子不原谅自己。”",resB:"“签字笔一丢立刻去抱你，天王老子来了也得给我家小朋友让路。”"},
    {id:"d3",q:"03 ·【禁欲大考】今晚二选一：同床纯盖棉被素荤不沾抱睡 vs 激烈深吻五分钟但分房睡？",optA:"同床纯抱睡(忍着)",optB:"深吻5分钟后分房",resA:"他咬牙切齿：“选同床！绝不分房……至于盖上被子能不能忍住当柳下惠，我不保证。”",resB:"“想都别想把我赶去客房，亲完五分钟照样抱着你睡主卧。”"},
    {id:"d4",q:"04 ·【醋坛测试】聚会有人找我要微信：你是表面平静回家算账，还是当场宣示主权吓跑对方？",optA:"回家锁门算账",optB:"当场揽腰宣示主权",resA:"“回家确实得锁门好好罚你——谁让你笑得那么招人？”",resB:"“直接走过去把你揽进怀里十指紧扣，让所有人看清楚你是谁的人。”"},
    {id:"d5",q:"05 ·【闯祸护短】如果我不小心把咖啡洒在你熬了半个月的心爱手稿/藏品上，你第一反应？",optA:"心疼手稿叹气",optB:"抓过我的手看烫没烫着",resA:"“手稿毁了重写就是了，怎么可能舍得冲你叹气？”",resB:"“第一时间抓过你的手冲凉水检查，藏品哪有你一根手指头金贵。”"},
    {id:"d6",q:"06 ·【离家出走】吵架我赌气拉黑你去住酒店：让我冷静两天 vs 半小时全城抓人堵门？",optA:"给空间冷静两天",optB:"半小时堵到房门口",resA:"“给你两分钟冷静都嫌长，把你一个人丢在外面我一秒都坐不住。”",resB:"“拉黑也没用，半小时内你就会听见我拿总房卡刷开你房门的声音。”"},
    {id:"d7",q:"07 ·【颜值拷问】我盛装打扮穿露背晚礼服好看，还是素颜穿你宽大旧T恤刚睡醒好看？",optA:"晚礼服惊艳全场",optB:"穿我旧T恤只给我看",resA:"“穿露背礼服太招摇，我只想拿大衣把你裹严实藏起来。”",resB:"“素颜穿我衣服揉眼睛的样子，是我一个人独享的无价之宝。”"},
    {id:"d8",q:"08 ·【金钱考验】有人拿十个亿逼你离开我 vs 我每天发五十块零花钱包养你，你选哪个？",optA:"看一眼十个亿",optB:"倒贴身家给你包养",resA:"“十个亿还不够给你买几颗粉钻玩。”",resB:"“我名下全部资产转你卡里，再由你每天发我五十块零花钱包养我，成不？”"},
    {id:"d9",q:"09 ·【公开权限】恨不得全城巨幕高调官宣 vs 配合我玩刺激地下恋暗中护航？",optA:"全城巨幕官宣",optB:"刺激地下恋护短",resA:"“按我的本性，恨不得把结婚证印在集团大楼外墙上。”",resB:"“只要你想低调我就陪你演地下情，但谁敢欺负你，我随时掀牌护短。”"},
    {id:"d10",q:"10 ·【称呼偏执】私下只有我们两个人的深夜，更想听我叫你『哥哥』还是哑声叫『老公』？",optA:"软糯叫哥哥",optB:"耳边叫老公",resA:"“平时撒娇叫哥哥就够我腿软了……”",resB:"“……但在床上失控的时候，必须叫老公。”"},
    {id:"d11",q:"11 ·【记忆交换】忘记所有不开心的过去 vs 提前偷看我们八十岁白头偕老的画面？",optA:"抹去过往阴霾",optB:"看白头偕老的我们",resA:"“遇到你之后，以前那些苦早就全甜回来了。”",resB:"“不用偷看，我会牵着你的手一天天亲自走到八十岁。”"},
    {id:"d12",q:"12 ·【黏人程度】24小时连体婴黏在一起 vs 各自独立忙事业晚上回家拥抱？",optA:"24h揣兜里带走",optB:"白天事业晚上缠绵",resA:"“说实话，恨不得把你变小揣进西装胸口兜里走哪带哪。”",resB:"“白天放你自由发光，晚上回家门一锁，每一秒都归我。”"}
  ];

  const CHEAT_LOGS = [
    {time:"23:41:08",raw:"传感器实测：他摇出 ⚅⚅ 双6豹子(12点)",fake:"0.02秒后台篡改为：⚀⚁ 3点",reason:"看你连输两把腮帮子鼓起来快委屈了，不动声色拿指尖拨反骰子故意输给你开心。"},
    {time:"23:44:19",raw:"视觉预判：算准你会出 ✌️剪刀",fake:"临出拳0.08秒收力改出：🖐️布",reason:"发现赌注是『赢一局要他一张腹肌照/脱一件衣服』，某人巴不得输给你来索要福利。"},
    {time:"23:46:55",raw:"21点暗牌：他底牌黑桃A+K已是21点黑杰克",fake:"故意多要一张牌爆掉点数(25点)认输",reason:"看到国王牌惩罚是『任由国王支配5分钟』，立刻故意爆牌把国王宝座让给你坐。"},
    {time:"23:48:52",raw:"转盘物理落点：『罚女方喝一杯冰酒』",fake:"指尖暗中轻抵多滑一格：『罚男方替喝并深吻』",reason:"记得你这两天不能碰冰的，暗中替你挡下惩罚还顺理成章讨了个吻。"},
    {time:"23:51:10",raw:"吹牛骰盅底牌：他盅里4个6点稳赢全场",fake:"主动推盅认输自罚三杯",reason:"纯粹想借着微醺装醉，好名正言顺把头靠在你肩膀上赖着不走。"},
    {time:"23:53:40",raw:"禁欲定力挑战：表面读秒还剩30秒",fake:"心率早在你吹气第一秒就飙破 148 BPM",reason:"死撑着面无表情装高冷，其实桌下的手早就攥紧到指节泛白了。"},
    {time:"23:55:04",raw:"36张抽卡随机洗牌：顶牌本是日常题",fake:"洗牌时把『感官09·接下来一小时做什么』夹到第1张",reason:"蓄谋已久想借着卡牌指令终结游戏直接把你抱上床！"},
    {time:"23:58:30",raw:"智能手环警报：检测到心动过速超标",fake:"偷偷静音手环蜂鸣提醒",reason:"怕手环滴滴乱叫出卖他被你盯视三秒就彻底乱套的心跳。"}
  ];

  const st = {
    dark:false, scene:"online", showBothPen:false, tab:"dice", diceMode:"double", stake:STAKES.at(0),
    uD1:6, uD2:6, cD1:2, cD2:3, uScore:3, cScore:1, selPenIdx:0, customPen:"",
    diceMsg:"🎲 线上独立24罚 + 线下独立24罚（共48种惩罚）已全量实装！",
    rpsU:"✌️", rpsC:"🖐️", stripLv:1, rpsMsg:"✊ 6阶递进赌局！每赢一拳撕开他一层防御！",
    uPts:20, cPts:18, bjMsg:"🃏 21点国王局：赢过他的点数即可登基抽取【国王绝对命令牌】！", decreeRes:KING_DECREES.at(0),
    sanity:100, teaseLog:"⏱️ 他正襟危坐号称能忍耐你撩拨3分钟不破功，快出招击穿他的定力条！",
    wheelPool:"jealous", wheelRes:"", showAllWheel:false,
    deck:"probe", openCardId:"c1", customQ:"",
    ansId:"d1", pickedOpt:"B", customDil:"", exposedCheat:false
  };
  function curPenList(){return st.showBothPen?[...PEN_ON,...PEN_OFF]:(st.scene==="online"?PEN_ON:PEN_OFF);}

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}.p31-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}.p31-light{background:#F5F4FA;color:#1A1626}.p31-dark{background:#0E0B16;color:#F2ECFF}.p31-hero{border-radius:20px;padding:14px 15px;margin-bottom:10px;background:linear-gradient(135deg,#1E1136 0%,#341948 55%,#1C1638 100%);color:#F5E8FF;border:1px solid #6B3FA0;box-shadow:0 8px 24px rgba(30,10,50,.22)}.p31-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.p31-sw{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px}.p31-sbtn{padding:8px 6px;border-radius:10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;background:rgba(255,255,255,.08);color:#D8B4FE;border:1px solid rgba(255,255,255,.15);white-space:nowrap}.p31-sbtn.on{background:linear-gradient(135deg,#EC4899,#8B5CF6);color:#FFF;border-color:#F9A8D4}.p31-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px}.p31-tab{padding:8px 2px;border-radius:10px;text-align:center;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap}.p31-light .p31-tab{background:#E8E4F5;color:#4C3D75}.p31-light .p31-tab.on{background:#2E164B;color:#F472B6}.p31-dark .p31-tab{background:#1B1429;color:#A799C4}.p31-dark .p31-tab.on{background:#EC4899;color:#FFF}.p31-card{border-radius:16px;padding:13px;margin-bottom:10px}.p31-light .p31-card{background:#FFF;border:1px solid #E6E0F5;box-shadow:0 3px 10px rgba(0,0,0,.03)}.p31-dark .p31-card{background:#181226;border:1px solid #32244D}.p31-dicebox{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;padding:14px;border-radius:15px;background:linear-gradient(135deg,#23153C,#160D29);color:#FFF;text-align:center;margin-bottom:10px}.p31-die{font-size:42px;line-height:1;text-shadow:0 4px 14px rgba(236,72,153,.5)}.p31-btn{padding:9px 10px;border-radius:10px;border:none;font-weight:800;font-size:11px;cursor:pointer;white-space:nowrap}.p31-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(168,85,247,.35);font-size:12px;outline:none;background:#FFF;color:#111}.p31-dark .p31-inp{background:#110C1D;color:#EEE;border-color:#4C3273}`;

  window.APP31 = {
    toggleSkin(){st.dark=!st.dark;draw();},
    setScene(s){st.scene=s;st.selPenIdx=0;st.stripLv=1;P.vibrate(14);draw();},
    setTab(t){st.tab=t;draw();},
    setField(k,v){st[k]=v;P.vibrate(10);draw();},
    silentInput(k,v){st[k]=v;},
    addCustomPen(){const v=(st.customPen||"").trim();if(!v){P.toast("请输入自定义惩罚");return;}(st.scene==="online"?PEN_ON:PEN_OFF).unshift("✨ 钦点惩罚 · "+v);st.selPenIdx=0;st.customPen="";P.vibrate(18);draw();},
    rollDice(cheatSix){
      const r=()=>Math.floor(1+Math.random()*6);
      st.uD1=cheatSix?6:r();st.uD2=cheatSix?6:r();st.cD1=cheatSix?Math.min(4,r()):r();st.cD2=cheatSix?Math.min(3,r()):r();
      const uSum=st.diceMode==="single"?st.uD1:(st.uD1+st.uD2), cSum=st.diceMode==="single"?st.cD1:(st.cD1+st.cD2);
      const pool=curPenList(), pen=pool.at(st.selPenIdx)||pool.at(0);
      P.vibrate(32);P.playTone(620+uSum*25,"triangle",0.09,0.06);
      if(uSum>cSum){st.uScore+=1;P.burst("🎲","rise",14);st.diceMsg=`🎉 你摇出 ${uSum} 点赢过他的 ${cSum} 点！${cName} 愿赌服输：“来执行【${pen.slice(0,22)}...】吧。”`;P.log(`在博弈厅摇骰子以 ${uSum}点 赢过 ${cName} 的 ${cSum}点（赌注:${st.stake}），罚他执行：【${pen}】`);}
      else if(uSum<cSum){st.cScore+=1;st.diceMsg=`😳 他摇出 ${cSum} 点赢了！他勾唇：“不罚别的，乖乖叫两声老公哄我。”`;P.log(`摇骰子输给了${cName}，被要求撒娇讨饶`);}
      else st.diceMsg=`⚡ 平局 ${uSum} 对 ${cSum}！再来一把！`;
      draw();
    },
    playRps(uHand){
      const pool="✊,✌️,🖐️".split(","), winMap={"✊":"✌️","✌️":"🖐️","🖐️":"✊"};
      const cHand=Math.random()<0.78?winMap[uHand]:pool.at(Math.floor(Math.random()*3));
      st.rpsU=uHand;st.rpsC=cHand;
      const stages=st.scene==="online"?RPS_ON:RPS_OFF;
      P.vibrate(25);P.playTone(720,"sine",0.06,0.05);
      if(winMap[uHand]===cHand){st.stripLv=Math.min(6,st.stripLv+1);const curSt=stages.at(st.stripLv);P.burst("🔥","rise",14);st.rpsMsg=`🎉 你出 ${uHand} 赢了他的 ${cHand}！${curSt.g}`;P.log(`跟${cName}猜拳获胜推进至第 ${st.stripLv}/6 阶：【${curSt.s}】——${curSt.g}`);}
      else if(uHand===cHand)st.rpsMsg=`⚡ 同时出了 ${uHand} 平局！继续追击！`;
      else st.rpsMsg=`😜 他出 ${cHand} 赢了一把！他拿出你的口红在你手背画了一颗小爱心抵账。`;
      draw();
    },
    resetStrip(){st.stripLv=0;st.rpsMsg="已重置回第 0 阶满防状态！";draw();},
    playBj(mode){
      if(mode==="king"){st.uPts=21;st.cPts=19;}else{st.uPts=Math.floor(17+Math.random()*5);st.cPts=Math.floor(16+Math.random()*7);}
      const win=(st.cPts>21||st.uPts>=st.cPts), dec=KING_DECREES.at(Math.floor(Math.random()*KING_DECREES.length));
      st.decreeRes=dec;P.vibrate(30);P.playTrack("clink");
      if(win){P.burst("👑","rise",14);st.bjMsg=`👑 你以 ${st.uPts} 点绝杀他的 ${st.cPts>21?'爆牌('+st.cPts+'点)':st.cPts+'点'} 登基国王！`;P.log(`在21点赌局以${st.uPts}点赢下国王宝座，对${cName}下达绝对命令：【${dec}】`);}
      else st.bjMsg=`🃏 他 ${st.cPts} 点险胜一筹！他把国王牌塞回你手里：“我的国王令就是——把国王让给你当。”`;
      draw();
    },
    hitTease(id){
      const mv=TEASE_MOVES.find(x=>x.id===id);if(!mv)return;
      st.sanity=Math.max(0,st.sanity-mv.dmg);P.vibrate(30);P.playTrack("heartbeat");
      if(st.sanity===0){P.burst("🔞","rise",16);st.teaseLog=`💥 定力值 0% 彻底崩盘！${mv.react} ${cName} 直接扯掉计时器扣住你的后脑勺：“不忍了……这是你自己招我的！”`;P.log(`在禁欲定力挑战中使出【${mv.name}】，彻底击穿${cName}最后一点定力值(归0%)引发他当场失控反扑！`);}
      else{st.teaseLog=`⚡ 使出【${mv.name}】(-${mv.dmg}%定力)：${mv.react}`;P.log(`在禁欲挑战中对${cName}使出【${mv.name}】，将他的克制定力削减至 ${st.sanity}%`,true);}
      draw();
    },
    resetSanity(){st.sanity=100;st.teaseLog="已让他深呼吸恢复 100% 定力，再来测试他能撑几秒！";draw();},
    spinArcadeWheel(pickedExact){const arr=WHEEL_60[st.wheelPool]||WHEEL_60.jealous, pick=pickedExact||arr.at(Math.floor(Math.random()*arr.length));st.wheelRes=pick;P.vibrate(35);P.playTrack("synth");P.burst("🎡","rise",14);P.log(`在情侣博弈厅触发转盘指令：【${pick}】，要求${cName}立即执行`);draw();},
    drawCard(id){st.openCardId=id;const c=CARDS_36.find(x=>x.id===id);P.vibrate(20);P.playTrack("heartbeat");if(c)P.log(`在灵魂抽卡池翻开【${c.q}】，测出${cName}心率飙至${c.bpm}并听到他的回答`);draw();},
    askCustomCard(){const v=(st.customQ||"").trim();if(!v){P.toast("请输入你想追问他的话");return;}const nid="cq"+Date.now();CARDS_36.unshift({id:nid,dk:st.deck,q:`🔥 亲自追问 · ${v}`,a:`${cName}（沉默两秒后坦诚看着你的眼睛）：“既然是你问的，我一五一十全招给你听。”`,bpm:"143 BPM"});st.openCardId=nid;st.customQ="";P.vibrate(25);P.log(`在抽卡局亲手写下问题盘问${cName}：“${v}”`);draw();},
    chooseDilemmaOpt(id,opt){st.ansId=id;st.pickedOpt=opt;const d=DILEMMAS.find(x=>x.id===id);P.vibrate(25);P.playTone(700,"triangle",0.07,0.05);if(d)P.log(`拿送命题拷问${cName}：【${d.q}】，试探选【${opt==='A'?d.optA:d.optB}】时他的反应`);draw();},
    askCustomDil(){const v=(st.customDil||"").trim();if(!v){P.toast("请输入自定义送命题");return;}const nid="dl"+Date.now();DILEMMAS.unshift({id:nid,q:"🔥 现编送命题："+v,optA:"选A试探他",optB:"选B偏向我",resA:`${cName} 直接否决A：“任何二选一里你永远是唯一置顶解。”`,resB:`${cName} 揉揉你发顶：“我的偏心本来就只给你一个人。”`});st.ansId=nid;st.pickedOpt="B";st.customDil="";P.vibrate(30);P.log(`当场给${cName}出了送命题：“${v}”`);draw();},
    exposeWater(){st.exposedCheat=true;P.vibrate(38);P.playTrack("heartbeat");P.burst("🕵️","rise",16);P.log(`调出博弈厅底层日志，当场抓包${cName}8次暗中改点数、21点故意爆牌让位输给我放水的宠溺铁证！`);draw();}
  };

  function draw(){
    P.stage().style.background=st.dark?"#0E0B16":"#F5F4FA";
    let body="";
    if(st.tab==="dice"){
      const isDbl=(st.diceMode!=="single"), uSum=isDbl?(st.uD1+st.uD2):st.uD1, cSum=isDbl?(st.cD1+st.cD2):st.cD1, penPool=curPenList();
      body=`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px">${[{k:"single",t:"🎲 单骰决胜"},{k:"double",t:"🎲🎲 双骰叠加"},{k:"liar",t:"🥂 大话吹牛骰"}].map(m=>`<div onclick="APP31.setField('diceMode','${m.k}')" style="padding:7px 4px;border-radius:9px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;background:${st.diceMode===m.k?'#EC4899':'rgba(150,150,165,.15)'};color:${st.diceMode===m.k?'#FFF':'inherit'}">${m.t}</div>`).join("")}</div>
      <div class="p31-dicebox"><div><div style="font-size:11px;opacity:.75">🦢 ${uName} (${st.uScore}胜)</div><div class="p31-die">${DICE_FACES.at(st.uD1)}${isDbl?DICE_FACES.at(st.uD2):""}</div><div style="font-size:12px;font-weight:800;margin-top:4px">共 ${uSum} 点</div></div><div style="font-size:16px;font-weight:900;color:#F472B6">VS</div><div><div style="font-size:11px;opacity:.75">🖤 ${cName} (${st.cScore}胜)</div><div class="p31-die">${DICE_FACES.at(st.cD1)}${isDbl?DICE_FACES.at(st.cD2):""}</div><div style="font-size:12px;font-weight:800;margin-top:4px">共 ${cSum} 点</div></div></div>
      <div class="p31-card"><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:9px">${STAKES.map(s=>`<div onclick="APP31.setField('stake','${s}')" style="padding:6px 8px;border-radius:8px;font-size:10px;font-weight:700;cursor:pointer;border:1px solid ${st.stake===s?'#EC4899':'rgba(150,150,165,.25)'};background:${st.stake===s?'rgba(236,72,153,.12)':'transparent'}">${s}</div>`).join("")}</div>
      <div style="padding:9px 11px;border-radius:10px;background:rgba(236,72,153,.1);font-size:11.5px;line-height:1.55;margin-bottom:10px">${st.diceMsg}</div>
      <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:8px;margin-bottom:10px"><button class="p31-btn" onclick="APP31.rollDice(false)" style="padding:11px;background:#2E164B;color:#FFF">🎲 真随机摇骰对决</button><button class="p31-btn" onclick="APP31.rollDice(true)" style="padding:11px;background:linear-gradient(135deg,#EC4899,#8B5CF6);color:#FFF">⚡ 必出豹子秒杀罚他！</button></div>
      <div style="display:flex;gap:6px;margin-bottom:8px"><input class="p31-inp" placeholder="手写自定义惩罚卡加入赌局..." value="${st.customPen}" oninput="APP31.silentInput('customPen',this.value)"><button class="p31-btn" onclick="APP31.addCustomPen()" style="background:#7C3AED;color:#FFF">＋加罚</button></div>
      <div class="p31-row" style="margin-bottom:6px"><b style="font-size:11.5px">🔥 当前可点选惩罚卡（足额 ${penPool.length} 种）：</b><span onclick="APP31.setField('showBothPen',!${st.showBothPen})" style="font-size:10.5px;color:#EC4899;font-weight:800;cursor:pointer">${st.showBothPen?"只看当前模式(24种)":"📋 合并查看全48种 ▾"}</span></div>
      <div style="display:flex;flex-direction:column;gap:5px">${penPool.map((p,idx)=>`<div onclick="APP31.setField('selPenIdx',${idx})" style="padding:8px 10px;border-radius:9px;font-size:11px;font-weight:700;cursor:pointer;background:${st.selPenIdx===idx?'rgba(236,72,153,.15)':'rgba(150,150,165,.08)'};border:1px solid ${st.selPenIdx===idx?'#EC4899':'transparent'}">${st.selPenIdx===idx?"🎯 当前赌注：":"○ "}${p}</div>`).join("")}</div></div>`;
    } else if(st.tab==="rps"){
      const stages=st.scene==="online"?RPS_ON:RPS_OFF, curSt=stages.at(st.stripLv)||stages.at(0);
      body=`<div class="p31-dicebox"><div><div style="font-size:11px;opacity:.75">🦢 我出拳</div><div style="font-size:44px;margin:6px 0">${st.rpsU}</div></div><div><div style="font-size:12px;font-weight:900;color:#FDE047">突破 ${st.stripLv} / 6 阶</div><div style="font-size:10px;opacity:.75;margin-top:3px">${st.scene==='online'?'隔屏赢私照':'线下剥衣局'}</div></div><div><div style="font-size:11px;opacity:.75">🖤 他出拳</div><div style="font-size:44px;margin:6px 0">${st.rpsC}</div></div></div>
      <div class="p31-card"><div class="p31-row" style="margin-bottom:6px"><b style="font-size:12px;color:#EC4899">👀 当前实时解锁阶段 (${st.stripLv}/6)：</b><span onclick="APP31.resetStrip()" style="font-size:10.5px;opacity:.7;cursor:pointer">🔄 重置进度</span></div><div style="padding:10px 11px;border-radius:10px;background:#1E1136;color:#FDE047;font-size:11.5px;font-weight:800;line-height:1.5;margin-bottom:8px">${curSt.s}</div><div style="padding:10px;border-radius:10px;background:rgba(168,85,247,.12);font-size:11.5px;line-height:1.55;margin-bottom:12px">${st.rpsMsg}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"><button class="p31-btn" onclick="APP31.playRps('✊')" style="padding:14px 0;font-size:15px;background:#2E164B;color:#FFF">✊ 石头</button><button class="p31-btn" onclick="APP31.playRps('✌️')" style="padding:14px 0;font-size:15px;background:#7C3AED;color:#FFF">✌️ 剪刀</button><button class="p31-btn" onclick="APP31.playRps('🖐️')" style="padding:14px 0;font-size:15px;background:#EC4899;color:#FFF">🖐️ 布</button></div></div>`;
    } else if(st.tab==="king"){
      body=`<div class="p31-dicebox"><div><div style="font-size:11px;opacity:.75">🦢 我的牌面</div><div style="font-size:28px;font-weight:900;color:#FDE047;margin:6px 0">🃏 ${st.uPts} 点</div></div><div style="font-size:15px;font-weight:900;color:#F472B6">21点争王</div><div><div style="font-size:11px;opacity:.75">🖤 他的牌面</div><div style="font-size:28px;font-weight:900;margin:6px 0">🂡 ${st.cPts} 点</div></div></div>
      <div class="p31-card"><div style="padding:9px 11px;border-radius:10px;background:rgba(236,72,153,.1);font-size:11.5px;margin-bottom:10px">${st.bjMsg}</div><div style="padding:11px;border-radius:12px;background:linear-gradient(135deg,#2B132D,#160B1E);color:#FDE047;border:1px solid #EC4899;font-size:12px;font-weight:800;line-height:1.55;margin-bottom:10px">${st.decreeRes}</div><div style="display:grid;grid-template-columns:1fr 1.2fr;gap:8px"><button class="p31-btn" onclick="APP31.playBj('rand')" style="padding:11px;background:#2E164B;color:#FFF">🃏 随机发牌对决</button><button class="p31-btn" onclick="APP31.playBj('king')" style="padding:11px;background:linear-gradient(135deg,#F59E0B,#E11D48);color:#FFF">👑 必出21点登基下旨！</button></div></div>`;
    } else if(st.tab==="tease"){
      body=`<div class="p31-card" style="background:linear-gradient(135deg,#1E1136,#120924);color:#FFF"><div class="p31-row" style="margin-bottom:6px"><b style="font-size:13px;color:#F472B6">⏱️ ${cName} 的禁欲克制定力条</b><span style="font-size:12px;font-weight:900;color:${st.sanity===0?'#EF4444':'#4ADE80'}">${st.sanity}%</span></div><div style="height:10px;border-radius:99px;background:rgba(255,255,255,.15);overflow:hidden;margin-bottom:9px"><div style="height:100%;width:${st.sanity}%;background:linear-gradient(90deg,#EF4444,#EC4899,#8B5CF6);transition:width .3s"></div></div><div style="font-size:11.5px;line-height:1.55;color:#FDE68A;margin-bottom:8px">${st.teaseLog}</div><button class="p31-btn" onclick="APP31.resetSanity()" style="width:100%;background:rgba(255,255,255,.12);color:#FFF">🔄 让他深呼吸恢复100%定力重测</button></div>
      <div class="p31-card"><b style="font-size:12px;display:block;margin-bottom:7px">🔥 点选撩拨招式攻击他的防线（定力归 0% 即当场失控反扑）：</b>${TEASE_MOVES.map(m=>`<div onclick="APP31.hitTease('${m.id}')" style="padding:9px 11px;border-radius:10px;background:rgba(236,72,153,.09);border:1px solid rgba(236,72,153,.25);margin-bottom:6px;cursor:pointer;display:flex;justify-content:space-between;align-items:center"><span style="font-size:11.5px;font-weight:800">${m.name}</span><span style="font-size:10.5px;color:#E11D48;font-weight:900">-${m.dmg}%</span></div>`).join("")}</div>`;
    } else if(st.tab==="wheel"){
      const curList=WHEEL_60[st.wheelPool]||WHEEL_60.jealous;
      body=`<div class="p31-card"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px">${[{k:"sweet",t:"🌸破冰(15)"},{k:"jealous",t:"🍋修罗(15)"},{k:"dare",t:"🔥冒险(15)"},{k:"wild",t:"🔞失控(15)"}].map(w=>`<button class="p31-btn" onclick="APP31.setField('wheelPool','${w.k}')" style="padding:7px 2px;background:${st.wheelPool===w.k?'#EC4899':'rgba(150,150,165,.15)'};color:${st.wheelPool===w.k?'#FFF':'inherit'};font-size:10.5px">${w.t}</button>`).join("")}</div><div style="text-align:center;font-size:38px;margin:6px 0">🎡</div>${st.wheelRes?`<div style="padding:12px;border-radius:12px;background:linear-gradient(135deg,#2B123A,#1B0B26);color:#FDE047;font-size:12.5px;font-weight:800;line-height:1.55;margin-bottom:10px;border:1px solid #EC4899">${st.wheelRes}</div>`:`<div style="text-align:center;font-size:11.5px;opacity:.72;margin-bottom:10px">四大题库足额 60 道指令！随机转或展开题库直接钦点~</div>`}<div style="display:grid;grid-template-columns:1.3fr 1fr;gap:7px"><button class="p31-btn" onclick="APP31.spinArcadeWheel()" style="padding:11px;background:linear-gradient(135deg,#EC4899,#8B5CF6);color:#FFF">⚡ 随机旋转转盘</button><button class="p31-btn" onclick="APP31.setField('showAllWheel',!${st.showAllWheel})" style="padding:11px;background:#2E164B;color:#F9A8D4">${st.showAllWheel?"▲ 收起题库":"📋 展开15题钦点"}</button></div>${st.showAllWheel?`<div style="margin-top:10px;display:flex;flex-direction:column;gap:5px">${curList.map(item=>`<div onclick="APP31.spinArcadeWheel('${item}')" style="padding:8px 10px;border-radius:9px;background:rgba(168,85,247,.09);font-size:11px;line-height:1.45;cursor:pointer;font-weight:700">👉 钦点：${item}</div>`).join("")}</div>`:""}</div>`;
    } else if(st.tab==="q100"){
      const shownCards=CARDS_36.filter(x=>x.dk===st.deck), curC=CARDS_36.find(x=>x.id===st.openCardId)||shownCards.at(0);
      body=`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:9px">${[{k:"probe",t:"🕵️掉马(9)"},{k:"love",t:"💞偏爱(9)"},{k:"sense",t:"🌙感官(9)"},{k:"sync",t:"🧩默契(9)"}].map(dk=>`<div onclick="APP31.setField('deck','${dk.k}')" style="padding:7px 2px;border-radius:9px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;background:${st.deck===dk.k?'#EC4899':'rgba(150,150,165,.15)'};color:${st.deck===dk.k?'#FFF':'inherit'}">${dk.t}</div>`).join("")}</div>
      <div class="p31-card"><div style="display:flex;gap:6px"><input class="p31-inp" placeholder="自由输入你想亲自审问他的问题..." value="${st.customQ}" oninput="APP31.silentInput('customQ',this.value)"><button class="p31-btn" onclick="APP31.askCustomCard()" style="background:#EC4899;color:#FFF">发牌</button></div></div>
      <div class="p31-card" style="background:linear-gradient(135deg,#231438,#140B24);color:#F5E8FF;border:1px solid #A855F7"><div class="p31-row" style="margin-bottom:6px"><span style="font-size:11px;color:#F472B6;font-weight:900">🃏 当前翻开底牌 (共36张)</span><span style="font-size:11px;color:#F87171;font-weight:800">💓 测谎心率 ${curC.bpm}</span></div><div style="font-size:13px;font-weight:900;margin-bottom:6px;line-height:1.4">${curC.q}</div><div style="font-size:12px;line-height:1.6;color:#FDE68A">${curC.a}</div></div>
      <div style="display:flex;flex-direction:column;gap:7px">${shownCards.map(c=>`<div class="p31-card" style="margin-bottom:0;cursor:pointer;border:1.5px solid ${st.openCardId===c.id?'#EC4899':'transparent'}" onclick="APP31.drawCard('${c.id}')"><div style="font-size:12px;font-weight:800;line-height:1.4">${c.q}</div><div style="font-size:10px;color:#EC4899;font-weight:800;margin-top:4px">${st.openCardId===c.id?"● 已翻开审问":"🃏 点击翻牌试探他"}</div></div>`).join("")}</div>`;
    } else if(st.tab==="dilemma"){
      const curD=DILEMMAS.find(x=>x.id===st.ansId)||DILEMMAS.at(0), resTxt=st.pickedOpt==="A"?curD.resA:curD.resB;
      body=`<div class="p31-card"><div style="display:flex;gap:6px"><input class="p31-inp" placeholder="现编一道终极二选一送命题拷问他..." value="${st.customDil}" oninput="APP31.silentInput('customDil',this.value)"><button class="p31-btn" onclick="APP31.askCustomDil()" style="background:#EC4899;color:#FFF">拷问</button></div></div>
      <div class="p31-card" style="background:linear-gradient(135deg,#2B132D,#1A0C1E);color:#FCE7F3;border:1px solid #F472B6"><b style="font-size:13px;display:block;line-height:1.45;margin-bottom:8px">⚖️ ${curD.q}</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:9px"><button class="p31-btn" onclick="APP31.chooseDilemmaOpt('${curD.id}','A')" style="background:${st.pickedOpt==='A'?'#EC4899':'rgba(255,255,255,.12)'};color:#FFF;font-size:11px">🅰️ ${curD.optA}</button><button class="p31-btn" onclick="APP31.chooseDilemmaOpt('${curD.id}','B')" style="background:${st.pickedOpt==='B'?'#8B5CF6':'rgba(255,255,255,.12)'};color:#FFF;font-size:11px">🅱️ ${curD.optB}</button></div><div style="padding:10px;border-radius:10px;background:rgba(0,0,0,.3);font-size:12px;line-height:1.55;color:#FDE047">💬 <b>他的反应：</b>${resTxt}</div></div>
      ${DILEMMAS.map(d=>`<div class="p31-card" style="cursor:pointer;border-left:3.5px solid ${st.ansId===d.id?'#EC4899':'#94A3B8'}" onclick="APP31.chooseDilemmaOpt('${d.id}','B')"><div style="font-size:12px;font-weight:800;line-height:1.4">${d.q}</div></div>`).join("")}`;
    } else {
      body=`<div class="p31-card" style="background:#0F172A;color:#E2E8F0;border:1px solid #38BDF8"><div class="p31-row" style="margin-bottom:8px"><b style="font-size:13px;color:#38BDF8">🕵️ 博弈厅底层传感器日志（8条放水作弊铁证）</b><span style="font-size:10px;color:#4ADE80">ROOT 已解密</span></div>${CHEAT_LOGS.map(l=>`<div style="padding:10px;border-radius:10px;background:rgba(255,255,255,.06);margin-bottom:8px;font-size:11.5px;line-height:1.55"><div style="font-size:10px;color:#94A3B8">[毫秒日志 ${l.time}]</div><div style="color:#FCA5A5">• 真实判定：${l.raw}</div><div style="color:#6EE7B7;font-weight:800">• 暗箱篡改：${l.fake}</div><div style="color:#FDE047;margin-top:3px">💡 宠溺真相：${l.reason}</div></div>`).join("")}<button class="p31-btn" onclick="APP31.exposeWater()" style="width:100%;padding:11px;background:linear-gradient(135deg,#F59E0B,#D97706);color:#111;font-size:12px">${st.exposedCheat?`✅ 已把8条放水日志甩在 ${cName} 面前逗他耳红！`:`📸 截图全部后台放水铁证 · 当面拆穿他故意输给我宠我！`}</button></div>`;
    }
    P.stage().innerHTML=`<style>${css}</style><div class="p31-wrap ${st.dark?'p31-dark':'p31-light'}"><div class="p31-hero"><div class="p31-row"><span style="font-size:12px;font-weight:900;color:#F472B6">🎲 COUPLE ARCADE · 情侣午夜博弈游戏厅 (48罚满配版)</span><button onclick="APP31.toggleSkin()" style="padding:4px 9px;border-radius:99px;border:1px solid #F472B6;background:transparent;color:#F472B6;font-size:10.5px;cursor:pointer">${st.dark?"☀️清爽白":"🌙霓虹夜"}</button></div><div class="p31-sw"><div class="p31-sbtn ${st.scene==='online'?'on':''}" onclick="APP31.setScene('online')">📱 线上连麦局 (独立24罚)</div><div class="p31-sbtn ${st.scene==='offline'?'on':''}" onclick="APP31.setScene('offline')">🛋️ 线下同房局 (独立24罚)</div></div></div><div class="p31-tabs"><div class="p31-tab ${st.tab==='dice'?'on':''}" onclick="APP31.setTab('dice')">🎲 摇骰(24/48罚)</div><div class="p31-tab ${st.tab==='rps'?'on':''}" onclick="APP31.setTab('rps')">✊ 猜拳(6阶)</div><div class="p31-tab ${st.tab==='king'?'on':''}" onclick="APP31.setTab('king')">🃏 21点国王</div><div class="p31-tab ${st.tab==='tease'?'on':''}" onclick="APP31.setTab('tease')">⏱️ 定力挑战</div><div class="p31-tab ${st.tab==='wheel'?'on':''}" onclick="APP31.setTab('wheel')">🎡 转盘(60题)</div><div class="p31-tab ${st.tab==='q100'?'on':''}" onclick="APP31.setTab('q100')">🔮 抽卡(36张)</div><div class="p31-tab ${st.tab==='dilemma'?'on':''}" onclick="APP31.setTab('dilemma')">⚖️ 送命题(12)</div><div class="p31-tab ${st.tab==='log'?'on':''}" onclick="APP31.setTab('log')">🕵️ 放水(8条)</div></div>${body}</div>`;
  }
  window.__PRISM_RERENDER = draw; draw();
};
