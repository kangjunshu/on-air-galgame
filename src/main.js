(function(){
  "use strict";
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stage=document.getElementById('stage');

  /* ---------- 十二幕数据（全部同一画风动漫插画） ---------- */
  var DATA=[
    {img:'assets/img-03.svg',no:'壹',name:'入场',en:'ON AIR',side:'r',cursor:'向下滚动',
     meta:'<b>01</b> · 演播室 / 主播台',title:'念<em>白</em>',sub:'一名播音生的十六幕。灯亮之前，先听见呼吸。',
     cap:'故事从一扇门后开始，先听见的是<span class="red">呼吸</span>。',alt:'动漫插画：少年坐在演播室主播台前，红灯亮起',extra:'onair'},
    {img:'assets/img-05.svg',no:'贰',name:'相遇',en:'THE MEETING',side:'l',cursor:'接过牛奶',
     meta:'<b>02</b> · 清晨 06:40 · 第一章',title:'热牛奶<br>与<em>沈砚</em>',sub:'走廊很长，长到足够遇见一个人。他递来一杯热牛奶，说：以后你的耳机里，都是我。',
     cap:'牛奶是甜的，<span class="red">心跳</span>是乱的。',alt:'动漫插画：导播沈砚在清晨走廊把热牛奶递给抱着稿子的Yuye'},
    {img:'assets/img-19.svg',no:'叁',name:'晨功',en:'MORNING PRACTICE',side:'r',cursor:'念出声',
     meta:'<b>03</b> · 清晨 06:40 · 走廊',title:'晨功<br>有人<em>陪练</em>',sub:'绕口令念到舌头打结，导播间的人却把节拍敲得稳稳的。',
     cap:'一个人练是功课，两个人练是<span class="red">约会</span>。',alt:'动漫插画：清晨走廊里少年抱着稿子练晨功，窗外海风吹动窗帘'},
    {img:'assets/img-06.svg',no:'肆',name:'门缝',en:'THE DOOR',side:'r',cursor:'拖开门',
     meta:'<b>04</b> · 门外 / 门内',title:'推开<br>这扇<em>门</em>',sub:'门推开一条缝，光先于声音进来。拖动下面的滑杆，把门推开。',
     cap:'手放在把手上，<span class="red">光</span>已经漏出来了。',alt:'动漫插画：少年站在演播室门前，门缝漏出红光',extra:'door'},
    {img:'assets/img-07.svg',no:'伍',name:'话筒',en:'THE MIC',side:'l',cursor:'靠近一点',
     meta:'<b>05</b> · 距离一拳 / 角度四十五度',title:'贴近<br>话<em>筒</em>',sub:'麦克风不放大情绪，只放大分寸。先听见呼吸，再听见词。',
     cap:'音量留三分，<span class="red">分寸</span>留满格。',alt:'动漫插画：少年侧脸贴近录音棚电容话筒'},
    {img:'assets/img-17.svg',no:'陆',name:'玻璃',en:'THE GLASS',side:'r',cursor:'敲敲玻璃',
     meta:'<b>06</b> · 导播间 / 玻璃两边',title:'玻璃<br>那<em>边</em>',sub:'一块玻璃，两个人。他在那边调推子，我在这边，把心跳调匀。',
     cap:'玻璃隔得住声音，隔不住<span class="red">目光</span>。',alt:'动漫插画：导播沈砚隔着导播间玻璃看着主播台前的Yuye'},
    {img:'assets/img-08.svg',no:'柒',name:'稿件',en:'THE SCRIPT',side:'r',cursor:'看标记',
     meta:'<b>07</b> · 第三遍 / 红笔',title:'今晚的稿子<br>第<em>三</em>遍',sub:'停连是设计，重音是选择。红笔划过的地方，都是想清楚的地方。',
     cap:'／ 是停连，· 是<span class="red">重音</span>。',alt:'动漫插画：少年在台灯下用红笔标记稿件'},
    {img:'assets/img-09.svg',no:'捌',name:'声波',en:'THE WAVE',side:'l',cursor:'拖音量',
     meta:'<b>08</b> · 耳机 / 回放',title:'听见<br>自<em>己</em>',sub:'声波一格格亮起来，像心跳被看见。拖动推子，找到刚刚好的音量。',
     cap:'太响是喊，太轻是躲，<span class="red">刚刚好</span>最难。',alt:'动漫插画：少年戴耳机闭眼聆听，红色声波环绕',extra:'wave'},
    {img:'assets/img-10.svg',no:'玖',name:'镜头',en:'THE LENS',side:'r',cursor:'看镜头',
     meta:'<b>09</b> · 校园融媒体 / 现场出镜',title:'站在<br>现<em>场</em>',sub:'镜头对准的不是脸，是目光的方向。把人带到现场，再开口。',
     cap:'话筒递出去，<span class="red">现场</span>就活了。',alt:'动漫插画：少年在校园里手持红话筒对着云台相机出镜'},
    {img:'assets/img-11.svg',no:'拾',name:'点亮',en:'HOLD TO LIGHT',side:'l',cursor:'按住别松',dark:true,
     meta:'<b>10</b> · 舞台 / 一束光',title:'按住<br>点<em>亮</em>它',sub:'黑暗里站好，按住按钮别松手，让聚光灯一点点亮起来。',
     cap:'灯亮之前，先站<span class="red">稳</span>。',alt:'动漫插画：少年独自站在黑暗舞台的聚光灯下',extra:'hold'},
    {img:'assets/img-12.svg',no:'拾壹',name:'声线',en:'YOUR COLOUR',side:'r',cursor:'选一种',dark:true,
     meta:'<b>11</b> · 三种声线 / 选一种',title:'你的声音<br>是<em>什么色</em>',sub:'石榴红热烈，深海蓝沉稳，鼠尾草清新。选一种，整个世界只剩它。',
     cap:'选一种<span class="red">声线</span>，全站跟着变。',alt:'动漫插画：少年伸手触碰红蓝绿三颗发光的声线球',extra:'voice'},
    {img:'assets/img-13.svg',no:'拾贰',name:'忘记',en:'FORGET ME',side:'l',cursor:'记住这句',red:true,
     meta:'<b>12</b> · 一句话',title:'好的播音<br>是让听众<br><em>忘记</em>你在播音',sub:'审美决定上限，技巧决定下限。感受是入口，标准是尺度，鉴赏是理解。',
     cap:'不喊不煽，停顿一留，<span class="red">感情</span>自己出来。',alt:'动漫插画：红底之上少年迎风朗诵的侧脸'},
    {img:'assets/img-14.svg',no:'拾叁',name:'陈列',en:'THE WORKS',side:'r',cursor:'点一张',works:true,
     meta:'<b>13</b> · 作品',title:'陈列',sub:'',cap:'作品不是陈列，是每一次开口的<span class="red">证据</span>。',
     alt:'动漫插画：少年手持摄像机，监视器上是剪辑画面',extra:'works'},
    {img:'assets/img-24.svg',no:'拾肆',name:'击掌',en:'HIGH FIVE',side:'r',cursor:'击个掌',
     meta:'<b>14</b> · 一条过之后',title:'击掌<br>的<em>温度</em>',sub:'掌心相碰的那一下，比掌声先到。原来庆祝也可以这么安静。',
     cap:'一条过，<span class="red">击掌</span>为证。',alt:'动漫插画：Yuye与沈砚在导播间击掌庆祝一条过'},
    {img:'assets/img-23.svg',no:'拾伍',name:'海边',en:'THE SEASIDE',side:'l',cursor:'看日出',
     meta:'<b>15</b> · 清晨 / 港口',title:'海边<br>清<em>晨</em>',sub:'太阳从港口升起来，红得像一盏小小的灯。这次换我带路。',
     cap:'海风里的话，要<span class="red">大声</span>说。',alt:'动漫插画：清晨海边两个少年并肩看日出，港口在远处'},
    {img:'assets/img-02.svg',no:'拾陆',name:'双人',en:'ON AIR TOGETHER',side:'l',cursor:'一起开口',
     meta:'<b>16</b> · 终章 · 双人出镜',title:'YUYE<em>×</em>沈砚',sub:'这次换我看着你。',
     cap:'下一次<span class="red">开口</span>，我们一起。',alt:'动漫插画：Yuye与沈砚并肩坐在主播台前双人出镜，红灯亮起',extra:'final'}
  ];
  var N=DATA.length;window.__DATA=DATA;

  function extraHTML(d,i){
    if(d.extra==='onair')return '<div class="onair"><i></i>ON AIR</div><div class="scrollcue">滚动</div>';
    if(d.extra==='door')return '<div class="ctrl"><label for="doorRange">推开门<output id="doorOut">0%</output></label>'+
      '<input type="range" id="doorRange" min="0" max="100" value="0" aria-label="拖动推开演播室的门"></div>';
    if(d.extra==='wave')return '<div class="ctrl"><div class="wave" id="wave" aria-hidden="true"></div>'+
      '<label for="volRange" style="margin-top:12px">音量推子<output id="volOut">-12 dB</output></label>'+
      '<input type="range" id="volRange" min="-36" max="0" value="-12" aria-label="拖动调整音量"></div>';
    if(d.extra==='hold')return '<button id="holdBtn" aria-label="按住点亮演播室">按住</button>';
    if(d.extra==='voice')return '<div class="choices" role="group" aria-label="选择声线颜色">'+
      '<button class="choice" data-accent="#c1271f" data-dark="#5c1a16" aria-pressed="true"><span class="ball" style="background:#c1271f"></span><span class="cname">石榴红</span><span class="cdesc">热烈 · 现场</span></button>'+
      '<button class="choice" data-accent="#1d4e89" data-dark="#12263a" aria-pressed="false"><span class="ball" style="background:#1d4e89"></span><span class="cname">深海蓝</span><span class="cdesc">沉稳 · 新闻</span></button>'+
      '<button class="choice" data-accent="#4a7a5b" data-dark="#22392b" aria-pressed="false"><span class="ball" style="background:#4a7a5b"></span><span class="cname">鼠尾草</span><span class="cdesc">清新 · 访谈</span></button></div>';
    if(d.extra==='final')return '<div class="credits">北海艺术设计学院 · 播音与主持艺术<br>主播 Yuye · 导播 <b>沈砚</b><br>感受是入口，标准是尺度，鉴赏是理解</div>'+
      '<button id="restart">再走一遍</button>';
    return '';
  }

  function worksHTML(){
    return '<div class="works-wrap"><div class="filters" role="group" aria-label="按类型筛选作品">'+
      '<button data-filter="all" class="on">全部</button><button data-filter="live">出镜</button><button data-filter="voice">声音</button><button data-filter="film">影像</button></div>'+
      '<div class="cards">'+
      '<button class="card" data-cat="live"><span class="pick">✓</span><span class="face"><img src="assets/img-03.svg" alt="演播室主播台动漫插画" loading="lazy"><span class="idx">NO.01</span><span class="glyph">镜</span></span><span class="txt"><h3>新闻出镜</h3><p>站在现场，把事实说清楚，也把人带到现场。</p></span></button>'+
      '<button class="card" data-cat="voice"><span class="pick">✓</span><span class="face"><img src="assets/img-15.svg" alt="深夜双人排练动漫插画" loading="lazy"><span class="idx">NO.02</span><span class="glyph">双</span></span><span class="txt"><h3>双人排练</h3><p>红笔与铅笔，深夜十一点。停顿留得准，感情自己出来。</p></span></button>'+
      '<button class="card" data-cat="film"><span class="pick">✓</span><span class="face"><img src="assets/img-16.svg" alt="晚风天台双人动漫插画" loading="lazy"><span class="idx">NO.03</span><span class="glyph">风</span></span><span class="txt"><h3>晚风天台</h3><p>耳机分一半，海风吹过来。青春的回放，要两个人听。</p></span></button>'+
      '</div></div>';
  }

  var scenes=DATA.map(function(d,i){
    var s=document.createElement('section');
    s.className='scene side-'+d.side+(d.dark?' dark':'')+(d.red?' red':'')+(d.works?' works':'')+
      (['door','wave','hold','voice','final'].indexOf(d.extra)>-1?' has-ctrl':'');
    s.dataset.cursor=d.cursor;
    var panel=d.works?'':
      '<div class="panel-wrap"><div class="panel" role="img" aria-label="'+d.alt+'">'+
      '<img src="'+d.img+'" alt="" '+(i===0?'fetchpriority="high"':'loading="lazy"')+' decoding="async">'+
      '<img class="swap-layer" alt="" decoding="async">'+
      '<span class="frame-no">FRAME '+('0'+(i+1)).slice(-2)+'</span>'+
      '<span class="dark-veil"></span><span class="door-light"></span><span class="shine"></span></div></div>';
    var works=d.works?'<div class="works-slot"></div>':'';
    s.innerHTML=
      '<div class="bg"><img src="'+d.img+'" alt="" '+(i===0?'fetchpriority="high"':'loading="lazy"')+' decoding="async"><img class="swap-layer" alt="" decoding="async"></div>'+
      panel+works+
      '<div class="act"><span class="no">'+d.no+'</span><span class="name">'+d.name+'</span><span class="en">'+d.en+'</span></div>'+
      '<div class="headline"><div class="meta">'+d.meta+'</div><h2>'+d.title+'</h2>'+(d.sub?'<p>'+d.sub+'</p>':'')+'<div class="extra-slot"></div></div>'+
      '<div class="caption"><p>'+d.cap+'</p></div>'+
      (i===0?'<div class="drag-hint">← 横拖也能翻页 →</div>':'');
    stage.appendChild(s);
    return {el:s,bg:s.querySelector('.bg'),bgImg:s.querySelector('.bg img'),
      bgImg2:s.querySelector('.bg img.swap-layer'),
      wrap:s.querySelector('.panel-wrap'),panel:s.querySelector('.panel'),
      pImg:s.querySelector('.panel img'),pImg2:s.querySelector('.panel img.swap-layer'),
      currentArt:d.img,swapToken:0,hidden:false,
      act:s.querySelector('.act'),head:s.querySelector('.headline'),
      cap:s.querySelector('.caption'),works:null,mounted:false,
      slot:s.querySelector('.extra-slot'),worksSlot:s.querySelector('.works-slot')};
  });
  /* 换图只由对话节拍驱动：每 2-3 句切一张与当前剧情绑定的图（见 SCRIPT 的 art/cg 标注），
     不做图池轮换、不定时自动切。慢交叉淡入，提前解码下一节拍防闪。 */
  function preloadArt(src){var im=new Image();im.decoding='async';im.src=src;
    if(im.decode)im.decode().catch(function(){});}
  function crossfade(base,top,src,token,sc){
    if(!base||!top)return;
    top.src=src;
    var show=function(){if(sc.swapToken!==token)return;top.style.opacity=1;
      setTimeout(function(){if(sc.swapToken!==token)return;
        base.src=src;top.style.opacity=0;},reduced?60:1180);};
    if(top.decode)top.decode().then(show).catch(show);else show();
  }
  window.__setSceneArt=function(i,src){
    var sc=scenes[i];if(!sc||!src||sc.currentArt===src)return false;
    sc.currentArt=src;
    var token=++sc.swapToken;
    crossfade(sc.pImg,sc.pImg2,src,token,sc);
    crossfade(sc.bgImg,sc.bgImg2,src,token,sc);
    return true;
  };
  window.__preloadArt=preloadArt;
  window.__preloadSceneArt=function(i){if(DATA[i])preloadArt(DATA[i].img);};

  /* 第拾幕初始全暗，长按画面蓄力才亮：光束 + 光池随进度渐亮 */
  scenes[9].panel.querySelector('.dark-veil').style.opacity=0.82;
  scenes[9].bgImg.style.filter=scenes[9].bgImg2.style.filter='brightness(.45)';
  var spotBeam=document.createElement('span');spotBeam.className='spot-beam';spotBeam.setAttribute('aria-hidden','true');
  var spotPool=document.createElement('span');spotPool.className='spot-pool';spotPool.setAttribute('aria-hidden','true');
  scenes[9].panel.appendChild(spotBeam);scenes[9].panel.appendChild(spotPool);
  scenes[9].panel.style.touchAction='pan-y'; /* 竖滑照常翻幕，静止长按蓄力 */

  var chapNow=document.getElementById('chapNow'),progFill=document.getElementById('progFill');
  var pill=document.getElementById('pill'),pillStory=document.getElementById('pillStory'),pillWorks=document.getElementById('pillWorks');
  var cursor=document.getElementById('cursor'),cursorText=document.getElementById('cursorText');
  var speedEl=document.getElementById('speed');
  var cur=0,target=0,active=-1;
  var mx=0,my=0,smx=0,smy=0; /* 鼠标视差 -1..1 */

  function maxScroll(){return document.documentElement.scrollHeight-window.innerHeight;}
  function goTo(i){i=Math.max(0,Math.min(N-1,i));
    window.scrollTo({top:maxScroll()*i/(N-1),behavior:reduced?'auto':'smooth'});}

  /* 幕内控件状态（控件滚到附近才挂载，状态跨挂载保留） */
  var bars=[],volAmp=0.72,doorVal=0,volVal=-12,doorDone=false;
  var holdVal=0,lit=false,holding=false,holdStart=0;
  var accentSel=0,filterSel='all',pickedCat=null;

  function render(now){
    target=maxScroll()>0?(window.scrollY/maxScroll())*(N-1):0;
    var prev=cur;
    cur=reduced?target:cur+(target-cur)*0.075;
    if(Math.abs(target-cur)<0.0004)cur=target;
    var vel=reduced?0:(cur-prev)*60; /* 滚动速度，驱动镜头倾斜与速度线 */
    smx+=(mx-smx)*0.055;smy+=(my-smy)*0.055;
    var mobile=window.innerWidth<=760;
    var px=reduced?0:smx,py=reduced?0:smy; /* 视差全强度，移动端不打折 */

    for(var i=0;i<N;i++){
      var d=cur-i,ad=Math.abs(d),sc=scenes[i];
      if(ad<0.9&&!sc.mounted)mountExtra(i);
      if(ad>1.25){if(sc.mounted)unmountExtra(i);
        if(!sc.hidden){sc.hidden=true;sc.el.style.opacity=0;sc.el.style.visibility='hidden';}
        continue;}
      sc.hidden=false;
      var op=Math.max(0,1-ad*1.3);
      sc.el.style.opacity=op;
      sc.el.style.visibility=op>0.01?'visible':'hidden';
      sc.el.style.pointerEvents=ad<0.45?'auto':'none';
      sc.el.style.zIndex=String(20-Math.round(ad*10));
      /* 背景层：最慢、景深模糊 */
      sc.bg.style.transform='translate3d('+(px*-16+d*-34)+'px,'+(py*-10+d*52)+'px,-160px) scale('+(1.16+ad*0.05)+')';
      /* 背景景深模糊（on-air 原版逐帧）：居中 blur 仅 2.5px，离幕越远越糊、越淡 */
      sc.bg.style.filter='blur('+(2.5+ad*7)+'px) saturate('+(1-ad*0.25)+')';
      /* 中景漫画格：镜头推进（退出时放大掠过）、随滚动速度倾斜、鼠标 3D 倾斜 */
      if(sc.wrap){
        var push=Math.max(0,-d)*0.22;               /* 退出幕向镜头扑来 */
        var scale=1-ad*0.10+push;
        var tx=(DATA[i].side==='r'?1:-1)*d*-120+px*22;
        var ty=d*110+py*14;
        var base=mobile?'translate(-50%,0) ':'translateY(-50%) ';
        sc.wrap.style.transform=base+'translate3d('+tx+'px,'+ty+'px,'+(-ad*190+push*260)+'px)'+
          ' rotateY('+(d*24+px*7)+'deg) rotateX('+(-py*5+Math.max(-7,Math.min(7,vel*-2.2)))+'deg)'+
          ' rotateZ('+(d*1.6)+'deg) scale('+scale+')';
        sc.wrap.style.filter='blur('+(ad*ad*3.2)+'px)';
        /* 格内图反向慢移，框与图错速 */
        var pT='translate3d('+(px*-12)+'px,'+(d*-30+py*-9)+'px,0) scale(1.06)';
        sc.pImg.style.transform=pT;if(sc.pImg2)sc.pImg2.style.transform=pT;
        sc.panel.style.setProperty('--shine',(-70+px*90+ad*40)+'%');
      }
      /* 手机端卡区上下锚定填满，不再 -50% 居中位移；桌面保持居中 */
      if(sc.works)sc.works.style.transform=(mobile?'':'translate(-50%,-50%) ')+'translate3d('+(px*14)+'px,'+(d*90+py*10)+'px,'+(-ad*160)+'px) rotateY('+(d*14+px*4)+'deg) scale('+(1-ad*0.08)+')';
      /* 文字层：中速，各自错峰 */
      sc.act.style.transform='translate3d('+(px*6+d*26)+'px,'+(py*4)+'px,60px)';
      sc.head.style.transform=mobile
        ? 'translate3d('+(px*16+d*86)+'px,'+(py*10)+'px,40px)'
        : 'translate3d('+(px*16+d*86)+'px,calc(-50% + '+(py*10)+'px),40px)';
      sc.cap.style.transform='translate3d('+(px*26+d*140)+'px,'+(py*16)+'px,90px) rotate('+(DATA[i].side==='r'?-0.7:0.7)+'deg)';
    }

    var a=Math.round(cur);
    if(a!==active){
      active=a;
      chapNow.textContent=('0'+(a+1)).slice(-2);
      cursorText.textContent=DATA[a].cursor;
      var works=a>=12;
      pill.classList.toggle('works',works);
      pillStory.classList.toggle('on',!works);
      pillWorks.classList.toggle('on',works);
      document.body.classList.toggle('dark-ui',!!(DATA[a].dark||DATA[a].red));
      railBtns.forEach(function(b,j){b.classList.toggle('on',j===a);});
    }
    progFill.style.width=(cur/(N-1)*100)+'%';
    if(Math.abs(vel)>0.002){
      speedEl.style.opacity=reduced?0:Math.min(0.85,Math.abs(vel)*0.55);
      speedEl.style.transform='rotate('+(cur*7)+'deg) scale('+(1+Math.min(.25,Math.abs(vel)*.12))+')';
    }else if(speedEl.style.opacity!=='0')speedEl.style.opacity=0;

    if(active===7&&!reduced){
      var t=now/400;
      for(var j=0;j<bars.length;j++){
        var base=parseFloat(bars[j].dataset.h);
        bars[j].style.height=Math.max(5,base*volAmp*(0.7+0.42*Math.sin(t+j*.55)))+'px';
      }
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);

  pillStory.addEventListener('click',function(){goTo(0);});
  pillWorks.addEventListener('click',function(){goTo(12);});

  /* 侧边索引 */
  var rail=document.getElementById('indexRail'),railBtns=[];
  DATA.forEach(function(d,i){
    var b=document.createElement('button');
    b.setAttribute('aria-label','跳到第'+(i+1)+'幕 '+d.name);
    b.innerHTML='<span class="lbl">'+d.name+'</span><span>'+('0'+(i+1)).slice(-2)+'</span><span class="tick"></span>';
    b.addEventListener('click',function(){goTo(i);});
    rail.appendChild(b);railBtns.push(b);
  });

  /* 鼠标视差 + 光标圆标签 */
  var cx=innerWidth/2,cy=innerHeight/2,tx2=cx,ty2=cy;
  addEventListener('pointermove',function(e){
    tx2=e.clientX;ty2=e.clientY;
    mx=(e.clientX/innerWidth-0.5)*2;my=(e.clientY/innerHeight-0.5)*2;
  },{passive:true});
  /* 光标小圈：悬停可点处才放大变色露提示，按下轻缩 */
  addEventListener('pointerover',function(e){
    var t=e.target.closest?e.target.closest('button:not(:disabled),a,input,.card,.panel,.memory-card'):null;
    cursor.classList.toggle('hot',!!t);
  },{passive:true});
  addEventListener('pointerdown',function(){cursor.classList.add('down');},{passive:true});
  addEventListener('pointerup',function(){cursor.classList.remove('down');},{passive:true});
  if(window.matchMedia('(pointer:fine)').matches)(function follow(){
    cx+=(tx2-cx)*0.16;cy+=(ty2-cy)*0.16;
    cursor.style.transform='translate('+(cx-39)+'px,'+(cy-39)+'px)';
    requestAnimationFrame(follow);
  })();

  /* 横拖翻页（避开按钮/滑杆/卡片） */
  var dragX=null,dragY=null,dragged=false;
  stage.addEventListener('pointerdown',function(e){
    if(window.__holdingLight)return; /* 点亮蓄力中，不翻页 */
    if(e.target.closest('button,input,.card,.filters'))return;
    dragX=e.clientX;dragY=e.clientY;dragged=false;
  });
  stage.addEventListener('pointermove',function(e){
    if(window.__holdingLight){dragX=null;return;}
    if(dragX===null||dragged)return;
    var dx=e.clientX-dragX,dy=e.clientY-dragY;
    if(Math.abs(dx)>72&&Math.abs(dx)>Math.abs(dy)*1.4){
      dragged=true;goTo(active+(dx<0?1:-1));
      cursorText.textContent=dx<0?'下一幕':'上一幕';
    }
  },{passive:true});
  addEventListener('pointerup',function(){dragX=null;});

  /* 点漫画格：墨点迸溅 + 格子弹一下 */
  stage.addEventListener('click',function(e){
    if(window.__suppressTapAt&&Date.now()-window.__suppressTapAt<450)return; /* 长按点亮松手，不算点击 */
    var panel=e.target.closest('.panel');
    if(!panel||dragged)return;
    panel.classList.remove('pulse');void panel.offsetWidth;panel.classList.add('pulse');
    var r=panel.getBoundingClientRect();
    for(var k=0;k<14;k++){
      var dot=document.createElement('span');dot.className='ink-dot';
      var sz=3+Math.random()*7;
      dot.style.cssText='left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px;width:'+sz+'px;height:'+sz+'px;'+
        'background:'+(k%4===0?'var(--accent)':'#171310');
      panel.appendChild(dot);
      var ang=Math.random()*Math.PI*2,dist=34+Math.random()*78;
      dot.animate([
        {transform:'translate(-50%,-50%) scale(1)',opacity:1},
        {transform:'translate(calc(-50% + '+(Math.cos(ang)*dist)+'px),calc(-50% + '+(Math.sin(ang)*dist+26)+'px)) scale(.2)',opacity:0}
      ],{duration:520+Math.random()*320,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=(function(el){return function(){el.remove();};})(dot);
    }
    cursorText.textContent='好格子';
    setTimeout(function(){if(DATA[active])cursorText.textContent=DATA[active].cursor;},1100);
  });

  /* ---------- 幕内控件：滚到附近挂载，离开卸载 ---------- */
  function setLit(v){
    scenes[9].panel.querySelector('.dark-veil').style.opacity=0.82*(1-v);
    scenes[9].bgImg.style.filter=scenes[9].bgImg2.style.filter='brightness('+(0.45+0.55*v)+')';
    spotBeam.style.opacity=v;
    spotBeam.style.transform='scaleX('+(0.5+0.5*v)+')';
    spotPool.style.opacity=v*0.95;
    var imgF='brightness('+(1+0.18*v)+') saturate('+(1+0.08*v)+')';
    scenes[9].pImg.style.filter=imgF;
    if(scenes[9].pImg2)scenes[9].pImg2.style.filter=imgF;
    var hb=document.getElementById('holdBtn');
    if(hb)hb.style.setProperty('--hold',v);
    var gh=document.getElementById('galHold');
    if(gh){gh.style.setProperty('--hold',v);
      gh.querySelector('.pct').textContent=(v>0.01&&v<1)?Math.round(v*100)+'%':'';
      if(!lit)gh.querySelector('.lbl').textContent=(holding&&v>0.04)?'别松手…':'按住画面 · 点亮聚光灯';}
  }
  var holdDownAt=0;
  function holdLoop(){
    if(holding&&!lit){
      holdVal=Math.min(1,(performance.now()-holdStart)/1600);
      setLit(holdVal);
      if(holdVal>=1){lit=true;holding=false;window.__holdingLight=false;
        var hb=document.getElementById('holdBtn');if(hb)hb.textContent='亮了';
        scenes[9].cap.innerHTML='<p>灯亮了，接下来只剩<span class="red">声音</span>。</p>';
        cursorText.textContent='灯亮了';
        var gh=document.getElementById('galHold');
        if(gh){gh.classList.add('done');gh.querySelector('.lbl').textContent='灯亮了';
          gh.querySelector('.pct').textContent='';
          setTimeout(function(){gh.classList.remove('show');},1900);}
        window.dispatchEvent(new CustomEvent('gal-lit'));
        /* 游戏模式里不自动跳幕，留在本幕继续对话；纯滚动模式才顺势下一幕 */
        var galOn=document.getElementById('galTitle').classList.contains('hide');
        if(!galOn)setTimeout(function(){if(active===9)goTo(10);},900);
      }else requestAnimationFrame(holdLoop);
    }
  }
  function holdBegin(e){if(lit)return;e.preventDefault();holding=true;window.__holdingLight=true;
    holdDownAt=performance.now();
    cursorText.textContent='别松手';
    holdStart=performance.now()-holdVal*1600;requestAnimationFrame(holdLoop);}
  function holdEnd(){if(lit||!holding)return;holding=false;window.__holdingLight=false;
    /* 长按松手后紧跟的 click 不推进剧情、不迸墨点 */
    if(performance.now()-holdDownAt>240)window.__suppressTapAt=Date.now();
    cursorText.textContent=DATA[active]?DATA[active].cursor:'';
    var decay=setInterval(function(){
      if(holding){clearInterval(decay);return;}
      holdVal=Math.max(0,holdVal-0.05);setLit(holdVal);
      if(holdVal<=0)clearInterval(decay);
    },30);}
  addEventListener('pointerup',holdEnd);
  addEventListener('pointercancel',holdEnd);
  window.__isLit=function(){return lit;};
  window.__resetLight=function(){lit=false;holdVal=0;holding=false;window.__holdingLight=false;
    setLit(0);
    scenes[9].cap.innerHTML='<p>灯亮之前，先站<span class="red">稳</span>。</p>';
    var hb=document.getElementById('holdBtn');if(hb)hb.textContent='按住';
    var gh=document.getElementById('galHold');
    if(gh){gh.classList.remove('done','show');gh.querySelector('.lbl').textContent='按住画面 · 点亮聚光灯';}};
  /* 本幕画面本身就是开关：短按照常推进，长按蓄力点亮 */
  scenes[9].panel.addEventListener('pointerdown',function(e){if(!lit)holdBegin(e);});
  scenes[9].panel.addEventListener('pointerleave',holdEnd);
  scenes[9].panel.addEventListener('contextmenu',function(e){e.preventDefault();});
  var galHoldEl=document.getElementById('galHold');
  if(galHoldEl){
    galHoldEl.addEventListener('pointerdown',function(e){if(!lit)holdBegin(e);});
    galHoldEl.addEventListener('pointerleave',holdEnd);
    galHoldEl.addEventListener('contextmenu',function(e){e.preventDefault();});
    galHoldEl.addEventListener('keydown',function(e){
      if((e.code==='Space'||e.code==='Enter')&&!e.repeat)holdBegin(e);});
    galHoldEl.addEventListener('keyup',function(e){
      if(e.code==='Space'||e.code==='Enter')holdEnd();});
  }

  function mountExtra(i){
    var sc=scenes[i],d=DATA[i];sc.mounted=true;
    if(d.works){sc.worksSlot.innerHTML=worksHTML();sc.works=sc.worksSlot.querySelector('.works-wrap');}
    else if(d.extra)sc.slot.innerHTML=extraHTML(d,i);
    else return;
    var root=sc.el;
    /* 叁 推门滑杆 */
    var doorRange=root.querySelector('#doorRange');
    if(doorRange){
      var doorOut=root.querySelector('#doorOut');
      var doorLight=sc.panel.querySelector('.door-light');
      doorRange.value=doorVal;doorOut.textContent=doorVal+'%';
      doorLight.style.width=(doorVal*0.55)+'%';
      doorRange.addEventListener('input',function(){
        doorVal=+doorRange.value;doorOut.textContent=doorVal+'%';
        doorLight.style.width=(doorVal*0.55)+'%';
        sc.pImg.style.filter='brightness('+(1+doorVal/260)+')';
        if(doorVal>=96&&!doorDone){doorDone=true;cursorText.textContent='门开了';
          setTimeout(function(){if(active===3)goTo(4);},650);}
        if(doorVal<60)doorDone=false;
      });
    }
    /* 陆 声波 + 音量推子 */
    var waveEl=root.querySelector('#wave');
    if(waveEl){
      bars=[];
      for(var bi=0;bi<34;bi++){
        var bb=document.createElement('i');
        bb.dataset.h=14+Math.abs(Math.sin(bi*.45))*78+Math.sin(bi*1.6)*9;
        bb.style.height=(+bb.dataset.h*volAmp)+'px';
        if(bi>12&&bi<22)bb.className='hot';
        waveEl.appendChild(bb);bars.push(bb);
      }
      var volRange=root.querySelector('#volRange'),volOut=root.querySelector('#volOut');
      volRange.value=volVal;volOut.textContent=volVal+' dB';
      volRange.addEventListener('input',function(){
        volVal=+volRange.value;volOut.textContent=volVal+' dB';
        volAmp=0.18+((volVal+36)/36)*1.05;
        cursorText.textContent=volVal>-6?'太响了':(volVal<-24?'太轻了':'刚刚好');
      });
    }
    /* 捌 长按点亮 */
    var holdBtn=root.querySelector('#holdBtn');
    if(holdBtn){
      if(lit)holdBtn.textContent='亮了';
      setLit(lit?1:holdVal);
      holdBtn.addEventListener('pointerdown',holdBegin);
      holdBtn.addEventListener('pointerleave',holdEnd);
      holdBtn.addEventListener('keydown',function(e){if((e.code==='Space'||e.code==='Enter')&&!e.repeat)holdBegin(e);});
      holdBtn.addEventListener('keyup',function(e){if(e.code==='Space'||e.code==='Enter')holdEnd();});
    }
    /* 玖 选声线颜色 */
    var choices=[].slice.call(root.querySelectorAll('.choice'));
    choices.forEach(function(btn,ci){
      btn.setAttribute('aria-pressed',ci===accentSel?'true':'false');
      btn.addEventListener('click',function(){
        accentSel=ci;
        choices.forEach(function(b){b.setAttribute('aria-pressed','false');});
        btn.setAttribute('aria-pressed','true');
        document.documentElement.style.setProperty('--accent',btn.dataset.accent);
        document.documentElement.style.setProperty('--accent-dark',btn.dataset.dark);
        cursorText.textContent='就它了';
        setTimeout(function(){if(active===10)goTo(11);},1000);
      });
    });
    /* 拾壹 作品：筛选 + 点选 + 3D 倾斜 */
    var cards=[].slice.call(root.querySelectorAll('.card'));
    cards.forEach(function(card){
      if(card.dataset.cat===pickedCat)card.classList.add('picked');
      card.classList.toggle('dim',filterSel!=='all'&&card.dataset.cat!==filterSel);
      card.addEventListener('click',function(){
        pickedCat=card.dataset.cat;
        cards.forEach(function(c){c.classList.remove('picked');});
        card.classList.add('picked');cursorText.textContent='已选中';
      });
      if(!reduced){
        card.addEventListener('pointermove',function(e){
          var r=card.getBoundingClientRect();
          var rx=((e.clientY-r.top)/r.height-0.5)*-10;
          var ry=((e.clientX-r.left)/r.width-0.5)*12;
          card.style.transform='translateY(-10px) rotateX('+rx+'deg) rotateY('+ry+'deg)';
        });
        card.addEventListener('pointerleave',function(){card.style.transform='';});
      }
    });
    var fBtns=[].slice.call(root.querySelectorAll('.filters button'));
    fBtns.forEach(function(fb){
      fb.classList.toggle('on',fb.dataset.filter===filterSel);
      fb.addEventListener('click',function(){
        filterSel=fb.dataset.filter;
        fBtns.forEach(function(x){x.classList.remove('on');});
        fb.classList.add('on');
        cards.forEach(function(c){c.classList.toggle('dim',filterSel!=='all'&&c.dataset.cat!==filterSel);});
        cursorText.textContent=filterSel==='all'?'全部作品':'只看这一类';
      });
    });
    /* 拾贰 再走一遍 */
    var restart=root.querySelector('#restart');
    if(restart)restart.addEventListener('click',function(){goTo(0);});
  }
  function unmountExtra(i){
    var sc=scenes[i];sc.mounted=false;sc.works=null;
    if(sc.slot)sc.slot.innerHTML='';
    if(sc.worksSlot)sc.worksSlot.innerHTML='';
    if(i===7)bars=[];
  }

  /* 前景墨尘 / 花瓣：不同大小 = 不同景深 */
  var cv=document.getElementById('dust'),ctx=cv.getContext('2d');
  var W=0,H=0,parts=[];
  var DPR=(devicePixelRatio||1) /* 像素比拉满不砍 */;
  function sizeCv(){DPR=(devicePixelRatio||1) /* 像素比拉满不砍 */;
    W=cv.width=innerWidth*DPR;H=cv.height=innerHeight*DPR;
    cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';}
  sizeCv();addEventListener('resize',sizeCv);
  for(var p=0;p<44;p++)parts.push({x:Math.random(),y:Math.random(),z:Math.random(),
    s:0.00012+Math.random()*0.0004,ph:Math.random()*6.28,red:Math.random()<0.22});
  function dustLoop(now){
    var dpr=DPR;
    ctx.clearRect(0,0,W,H);ctx.save();ctx.scale(dpr,dpr);
    for(var i=0;i<parts.length;i++){
      var pt=parts[i];
      if(!reduced){pt.y-=pt.s*(0.4+pt.z);pt.x+=Math.sin(now/2400+pt.ph)*0.00016;
        if(pt.y<-0.02){pt.y=1.02;pt.x=Math.random();}}
      var r=0.8+pt.z*3.4;
      var x=pt.x*innerWidth+(reduced?0:smx*-(6+pt.z*44));
      var y=pt.y*innerHeight+(reduced?0:smy*-(4+pt.z*30));
      ctx.beginPath();ctx.arc(x,y,r,0,6.283);
      ctx.fillStyle=pt.red?'rgba(193,39,31,'+(0.16+pt.z*0.4)+')':'rgba(23,19,16,'+(0.10+pt.z*0.30)+')';
      ctx.fill();
    }
    ctx.restore();
    if(!reduced)requestAnimationFrame(dustLoop);
  }
  requestAnimationFrame(dustLoop);
})();
