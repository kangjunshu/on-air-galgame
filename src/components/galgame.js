(function(){
"use strict";
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(id){return document.getElementById(id);};
/* ===== 双男主 · 绿色纯爱 =====
   Yuye：第一次出镜的播音生，热烈、藏不住紧张。
   沈砚：导播，银框眼镜、眼下泪痣，沉稳话少。曾经也想站到镜头前。
   伏笔：热牛奶 / 铅笔改稿 / 流程表上的小太阳 / “我看着你” */
/* 图片节拍：art 标在每个节拍的第一句上，一张图管 2-3 句，后面的句子继承；
   带 cg 的句子本身就是节拍（全屏 CG 同样停留整个节拍，不再一句一闪）。
   图必须对上这几句在讲什么：热牛奶配相遇图、耳机配耳机图、天台配天台图。 */
var CHAPTERS=['序章 · 红灯前十分钟','第一章 · 相遇','第二章 · 晨功有人陪练','第三章 · 门缝',
 '第四章 · 距离一拳','第五章 · 玻璃那边','第六章 · 红笔与铅笔','第七章 · 听见自己',
 '第八章 · 镜头那边的人','第九章 · 黑暗里站一会儿','第十章 · 你的颜色','第十一章 · 红灯',
 '第十二章 · 陈列','第十三章 · 击掌的温度','第十四章 · 海边清晨','终章 · 双人出镜'];
function L(who,text,opt){var o={who:who,text:text};if(opt)for(var k in opt)o[k]=opt[k];return o;}
var SCRIPT=[
/* 0 序章 */
[L('旁白','【内景 · 演播室 · 日】红灯亮起前十分钟。窗外蝉鸣震天，演播室里冷气开得很足，只有主播台的灯是暖的。',{art:'assets/img-03.svg'}),
 L('Yuye','（开场白第七遍了。第七遍，还是卡在同一个地方。）'),
 L('沈砚','耳机里传来他的声音，很轻：「别在心里念了。念出来，我听着。」',{heart:true}),
 L('Yuye','……你怎么知道我在心里念。',{art:'assets/img-17.svg'}),
 L('沈砚','「你紧张的时候，嘴唇会动。导播间的监视器，看得一清二楚。」'),
 L('旁白','我下意识捂住嘴。耳机那头，他好像笑了一下，又很快忍住。'),
 L('沈砚','「还有十分钟。这一遍，我陪你过。」',{art:'assets/img-06.svg'}),
 L('旁白','一个星期前，我还不认识沈砚。那时候我以为，这扇门只能一个人推。'),
 L('沈砚','「最后一遍之前，先喝水。」耳机里传来杯子轻碰桌面的声音，「嗓子干的时候，尾音会飘。你自己听不出来，我听得出。」',{art:'assets/img-07.svg'}),
 L('Yuye','你耳朵怎么这么灵？'),
 L('沈砚','「导播的耳朵，就是干这个的。」他顿了顿，声音放得更轻，「再说了，你的声音，我听了一星期了。」',{heart:true}),
 L('旁白','【停顿】我握着稿子的手，慢慢稳了下来。窗外蝉鸣还在响，可演播室里，好像只剩下我们两个人的呼吸声，一来一回，像在对词。'),
 L('Yuye','沈砚。等会儿红灯亮了，你还会在耳机里吗？'),
 L('沈砚','「在。」他答得没有一丝犹豫，「从第一句，到最后一句。」')],
/* 1 相遇 */
[L('旁白','【内景 · 演播楼走廊 · 清晨】一个星期前，清晨六点四十。走廊的窗子开着，海风把窗帘吹得鼓起来，我抱着稿子，饿得胃疼。',{cg:'assets/img-05.svg',cgCap:'CG · 相遇 —— 热牛奶'}),
 L('Yuye','（完了。昨晚改稿改到两点，早饭没吃，手还在抖……）'),
 L('旁白','脚步声停在我面前。一杯热牛奶，递到我眼前，杯壁上凝着细细的水珠。'),
 L('沈砚','「喝了再练。空腹念稿，气息会飘。」',{art:'assets/img-04.svg'}),
 L('Yuye','你……认识我？'),
 L('沈砚','「播音2608，Yuye。流程表上有你照片。」他顿了顿，「……本人比照片紧张。」',{heart:true}),
 {choice:{id:'c1',q:'热牛奶还冒着气。你——',options:[
   {t:'双手接过来：「谢谢。……你叫什么？」',sub:'心动 +10',fx:{like:10},reply:[
     L('沈砚','「沈砚。导播。」他把耳机挂回脖子上，「以后你的耳机里，都是我。」',{art:'assets/img-21.svg'}),
     L('旁白','牛奶是甜的。甜得我忘了问，他怎么知道我没吃早饭。')]},
   {t:'盯着他：「你怎么知道我没吃早饭？」',sub:'心动 +6 · 勇气 +6',fx:{like:6,brave:6},reply:[
     L('沈砚','他耳尖好像红了一点，移开视线：「……猜的。练晨功的人，都这样。」',{art:'assets/img-19.svg'}),
     L('Yuye','（猜的？那他为什么，偏偏猜中我。）',{heart:true})]},
   {t:'慌忙摆手：「不用不用，我自己能行！」',sub:'声线 +8 · 心动 +2',fx:{voice:8,like:2},reply:[
     L('沈砚','他没收回手，只是把牛奶轻轻放在窗台上：「那放这儿。能行的人，也要喝。」',{art:'assets/img-05.svg'}),
     L('旁白','他走了。我盯着那杯牛奶看了三秒，还是拿了起来。真香。')]}]}},
 L('旁白','那天晨功，我念得格外稳。胃不疼了，心跳倒是没慢下来。'),
 L('旁白','【动作】念到最后一句，我偷偷瞥了一眼走廊尽头。他已经走了，只剩窗台上一个空杯子，和一小片被晨光晒暖的印子。'),
 L('Yuye','（连杯子都带走了。做事这么周全的人，怎么偏偏把心跳落在了我这儿。）'),
 L('同学','同班的女生凑过来，挤眉弄眼：「Yuye，刚才那个导播学长，叫什么来着？他看你的眼神，可不像看流程表。」'),
 L('Yuye','少胡说。他看谁都那样。——（才怪。他看流程表的时候，耳朵不会红。）'),
 L('旁白','傍晚下起雨，演播楼门口只剩一把透明伞。他撑着伞，伞面大半偏到我这边。',{cg:'assets/img-18.svg',cgCap:'CG · 雨伞 —— 偏向你那边'}),
 L('Yuye','沈砚，你肩膀全湿了。'),
 L('沈砚','「没事。」他把伞又往我这边挪了挪，「你的稿子，别湿。」',{heart:true,fx:{like:4}})],
/* 2 晨功 */
[L('旁白','【内景 · 走廊 · 清晨】相遇的第二天，我比闹钟醒得还早。六点二十，走廊里一个人都没有，只有窗子开着，海风把窗帘吹得一鼓一鼓，像谁在轻轻呼吸。',{art:'assets/img-19.svg'}),
 L('Yuye','（昨天那杯牛奶……他今天还会来吗。不对，我是来练晨功的，不是来等人的。）'),
 L('旁白','我把稿子举到眼前，清了清嗓子。八百标兵奔北坡，炮兵并排北边跑——第三遍，舌头就打了结。'),
 L('沈砚','走廊尽头传来敲节拍的声音，一下，一下，稳得像节拍器。他靠在导播间门口，手里也端着一杯牛奶：「慢一点。绕口令不是比快，是比稳。」',{art:'assets/img-04.svg'}),
 L('Yuye','你怎么又在这儿？'),
 L('沈砚','「导播的晨功，是听别人练晨功。」他把牛奶放在窗台上，推到我这边，「顺便，看看某人今天吃没吃早饭。」',{heart:true}),
 L('旁白','某人。说得好像走廊里还有第三个人似的。我端起牛奶，杯壁温热，和昨天一模一样。'),
 L('Yuye','沈砚，你每天都这么早？'),
 L('沈砚','「以前练晨功养成的习惯。」他顿了顿，「后来不练了，习惯没改掉。」',{art:'assets/img-19.svg'}),
 L('旁白','他说「后来」的时候，目光落在走廊尽头那扇窗上。晨光正从那里漫进来，把他的侧脸描得很淡。'),
 {choice:{id:'c1b',q:'牛奶还冒着气，节拍还敲着。你决定——',options:[
   {t:'把稿子递过去：「那你陪我练。念错了，你敲一下。」',sub:'声线 +8 · 心动 +6',fx:{voice:8,like:6},reply:[
     L('沈砚','他接过稿子，真的陪我练了二十分钟。我念错一次，他敲一下窗台，不重，却声声落在我心上。',{art:'assets/img-19.svg'}),
     L('旁白','那天我第一次把八百标兵念得又快又稳。他说：「听见没，你的声音一稳，整条走廊都安静了。」',{heart:true})]},
   {t:'小声问：「你以前……为什么不练了？」',sub:'心动 +10 · 勇气 +4',fx:{like:10,brave:4},reply:[
     L('沈砚','他沉默了几秒，敲节拍的手停了：「直播卡过一次壳。从那以后，一站到镜头前，嗓子就发紧。」',{art:'assets/img-04.svg'}),
     L('沈砚','「没什么大不了的。」他笑了一下，「现在听你练，也一样。」可我听得出，那不一样。',{heart:true})]},
   {t:'把牛奶推回去一半：「一人一半。你也空腹吧？」',sub:'心动 +8',fx:{like:8},reply:[
     L('沈砚','他愣住，耳尖慢慢红了：「……我喝过了。」话是这么说，他还是就着杯沿，喝了一小口。',{art:'assets/img-21.svg'}),
     L('Yuye','（间接……算了算了，练功练功。八百标兵奔北坡——）那天我的绕口令，念得格外响。',{heart:true})]}]}},
 L('旁白','晨功结束，太阳已经爬上窗台。他收起空杯子，说流程表他改过了，让我下午去导播间对一遍。'),
 L('Yuye','沈砚，明天还陪我练吗？'),
 L('沈砚','他走出几步，又回头：「六点四十。别迟到，迟到的人没牛奶。」',{art:'assets/img-05.svg',heart:true}),
 L('旁白','我抱着稿子站在晨光里，忽然觉得，这个夏天好像有什么东西，正在悄悄发芽。')],
/* 3 误会 */
[L('旁白','【内景 · 办公室 · 日】第二天，学姐公布出镜名单。主播位旁边，导播一栏写着：沈砚。',{art:'assets/img-04.svg'}),
 L('同学','「听说了吗？沈砚以前也是播音的，直播卡过一次壳，就再也不出镜了。」'),
 L('Yuye','（原来他不是天生沉稳。他是……躲到幕后去了。）'),
 L('旁白','可偏偏有人说，这次出镜名额，本来是留给他的。是他把机会推给了我。',{art:'assets/img-17.svg'}),
 L('Yuye','（所以那杯牛奶，是同情？还是……交接？）'),
 {choice:{id:'c2',q:'心里堵得慌。你决定——',options:[
   {t:'直接去导播间问他：「名额，是你让给我的吗？」',sub:'勇气 +10 · 心动 +6',fx:{brave:10,like:6},reply:[
     L('沈砚','他摘下耳机，看了我很久：「不是让。是我跟学姐说，你的声音，适合被更多人听见。」',{cg:'assets/img-04.svg',cgCap:'CG · 沈砚 —— 导播间',heart:true}),
     L('Yuye','……你都没听过我正式播。'),
     L('沈砚','「晨功听过。走廊里，你以为没人。」他低下头调推子，「我听了三天。」',{art:'assets/img-17.svg'}) ]},
   {t:'什么都不问，回去把稿子再念二十遍',sub:'声线 +12',fx:{voice:12},reply:[
     L('旁白','我念到嗓子发哑。路过导播间，门缝里漏出光，他还在里面，一个人对着监视器。',{art:'assets/img-08.svg'}),
     L('Yuye','（他看的，是我今天彩排的回放。……他看了几遍了？）',{heart:true})]},
   {t:'先去问学姐，到底怎么回事',sub:'声线 +6 · 心动 +4',fx:{voice:6,like:4},reply:[
     L('学姐','「沈砚推荐的你。」学姐挑眉，「他那个人，三年没推荐过任何人。你自己品。」',{art:'assets/img-04.svg'}),
     L('旁白','我品了一路。品得耳根发烫。')]}]}},
 L('旁白','误会解开了，心里那团乱麻，却好像缠得更紧了。'),
 L('旁白','那天下午彩排迟到，我们抱着稿子在走廊里狂奔，纸页飞了一路，像下了一场夏天的雪。',{cg:'assets/img-22.svg',cgCap:'CG · 走廊 —— 纸页飞起来那天'}),
 L('沈砚','他边跑边接住一张飞走的稿子，居然还在笑：「Yuye，你跑起来，比念稿有气势。」'),
 L('Yuye','（他笑起来的时候，眼镜后面的眼睛是弯的。那一刻我差点跑过头。）',{heart:true}),
 L('旁白','【动作】跑到演播室门口，我们同时刹住脚，扶着门框喘气。稿子散了一地，他蹲下来一张张捡，顺序排得比我还熟。'),
 L('沈砚','「第三页和第五页，别弄反。」他把稿子递给我，指尖碰到我的手背，又很快收回去，「……你的手，怎么这么凉。」'),
 L('Yuye','紧张的。你摸摸，凉得像刚从冰箱里拿出来。'),
 L('沈砚','他真的伸手，轻轻握了一下我的指尖，又松开：「进屋暖一会儿。灯下站两分钟，血就回来了。」',{art:'assets/img-06.svg',heart:true}),
 L('旁白','那两分钟里，他站在我旁边，什么都没说。可我忽然不紧张了——原来有人陪着，紧张也是可以分一半的。')],
/* 3 距离一拳 */
[L('沈砚','【内景 · 演播室 · 日】「贴太近了。」耳机里，他纠正我，「话筒距离，一拳。角度，四十五度。」',{art:'assets/img-07.svg'}),
 L('Yuye','这样？'),
 L('沈砚','「再退一点。……对。呼吸声留一点没关系，听众才知道你是活人。」',{art:'assets/img-09.svg'}),
 L('旁白','我笑了，差点笑出声进话筒。他在导播间，也轻轻笑了一声。'),
 L('Yuye','沈砚，你以前播的时候，也紧张吗？'),
 L('旁白','耳机里安静了两秒。久到我以为他摘了耳机。',{art:'assets/img-17.svg'}),
 L('沈砚','「紧张。所以我现在站在玻璃后面。」他说，「但你不一样。你紧张，还往前站。」',{fx:{voice:6},heart:true}),
 L('旁白','【动作】我把手放在门把手上，金属凉得沁人。门缝里的光落在我的鞋尖上，一条细细的金线，像谁在地上画了一条起跑线。'),
 L('Yuye','沈砚，你第一次推这扇门的时候，想的是什么？'),
 L('沈砚','耳机里安静了两秒：「想的是，别卡壳。结果还是卡了。」他笑了一下，「所以后来我改行推别人的门——推你这扇。」'),
 L('旁白','我深吸一口气。门推开一条缝，光先于声音进来，暖得像一句没说出口的加油。'),
 L('Yuye','（那一刻我忽然想：总有一天，我要把他也拉到玻璃前面来。）'),
 L('旁白','那晚他陪我对词，一支话筒，两个人凑得很近。他的声音低低的，像怕惊动什么。',{cg:'assets/img-20.svg',cgCap:'CG · 一支话筒 —— 两个人'}),
 L('沈砚','「这一句，我们一起念。」他说，「你数拍子，我跟你。」',{heart:true,fx:{like:4}}),
 L('旁白','【动作】他数得很慢，一、二、三。我们的声音叠在一起，像两条溪流汇进同一条河，起初还有些磕碰，念到第三句，竟然严丝合缝。'),
 L('Yuye','沈砚，你的声音……明明很好听。'),
 L('沈砚','他别开脸，耳尖红了：「好听有什么用。镜头一开，我就……」话没说完，他摇了摇头，「不说这个。继续，你领读。」'),
 L('旁白','那天晚上，我们把开场白对了十一遍。第十一遍结束，他轻轻说了一句：「就是这个状态。记住它。」'),
 L('Yuye','（我记住了。不只是状态，还有他站在我旁边时，话筒里那一点点呼吸声。）')],
/* 5 玻璃 */
[L('旁白','【内景 · 导播间 · 日】彩排间隙，演播室里只剩我们两个人。我在主播台这边，他在导播间那边，中间隔着一整面玻璃。',{art:'assets/img-17.svg'}),
 L('Yuye','（玻璃这东西真奇怪。看得见，听不清；离得近，又像隔着很远。）'),
 L('旁白','他戴着耳机调推子，手指在调音台上走得很稳。偶尔抬头看我一眼，确认我还在状态里。'),
 L('沈砚','耳机里传来他的声音：「刚才那句，尾音收得太急。想象听众在跟你走路，你停，他也停。」',{art:'assets/img-04.svg'}),
 L('Yuye','那你呢？你跟得上吗？'),
 L('旁白','耳机里静了一瞬。玻璃那边，他低下头，肩膀轻轻抖了一下——他在笑，又怕我看见。'),
 L('沈砚','「我跟得上。」他说，「导播的工作，就是跟上主播。跟不上的人，没资格坐这儿。」',{heart:true}),
 L('旁白','我忽然想起同学说的那句话：他以前也是播音的。直播卡过一次壳，就再也不出镜了。'),
 L('Yuye','沈砚，你坐在这块玻璃后面，看着别人出镜……会不会不甘心？',{art:'assets/img-17.svg'}),
 L('旁白','话一出口我就后悔了。太直了，像把话筒怼到人家脸上。耳机里安静得只剩电流声。'),
 {choice:{id:'c2b',q:'玻璃那边，他摘下了耳机。你——',options:[
   {t:'敲敲玻璃，笑着打圆场：「当我没问！继续练！」',sub:'声线 +8 · 心动 +4',fx:{voice:8,like:4},reply:[
     L('沈砚','他看着我，忽然也抬手，在玻璃上轻轻敲了两下，像回应一个暗号：「没事。问得好。」',{art:'assets/img-17.svg'}),
     L('沈砚','「不甘心过。」他重新戴上耳机，「后来发现，看着对的人站上去，也不错。」',{heart:true})]},
   {t:'不躲不闪，等他回答',sub:'勇气 +8 · 心动 +8',fx:{brave:8,like:8},reply:[
     L('沈砚','他望着我，过了很久才开口：「不甘心。所以我把每一个细节都做好——好像那样，我也算站在台上。」',{art:'assets/img-04.svg'}),
     L('Yuye','（那一刻我下定决心：总有一天，要把他从玻璃后面拉出来。哪怕只站一分钟。）',{heart:true})]},
   {t:'把手掌贴在玻璃上：「那以后，我替你多站一会儿。」',sub:'心动 +12',fx:{like:12},reply:[
     L('旁白','玻璃冰凉。他的目光落在我的手掌上，停了很久，久到我以为他不会回应了。',{art:'assets/img-17.svg'}),
     L('沈砚','然后，他也抬起手，隔着玻璃，和我的掌心对在一起：「……好。那我看着你站。」',{heart:true,fx:{like:4}})]}]}},
 L('旁白','那天下午的彩排，我一条比一条稳。学姐路过，站在门口听了半天，说今天的状态像换了个人。'),
 L('Yuye','（不是换了个人。是玻璃那边，有个人一直在看着我。）'),
 L('沈砚','收工时他关掉推子，隔着玻璃对我比了个口型。我看了三遍才看懂——他说的是：「明天见。」',{art:'assets/img-06.svg',heart:true})],
/* 6 深夜改稿 */
[L('旁白','【内景 · 演播室 · 深夜】出镜前三天，深夜十一点。稿子改到第三遍，我的红笔没水了。',{art:'assets/img-08.svg'}),
 L('旁白','翻到最后一页，我愣住了——页边有一行铅笔字，写得很轻，像怕打扰谁。'),
 L('Yuye','「这句停顿再长一点，感情自己会出来。」……这是谁写的？'),
 L('沈砚','门被推开，他端着两杯热水进来：「我写的。用铅笔，是怕你介意。」',{cg:'assets/img-15.svg',cgCap:'CG · 深夜排练 —— 红笔与铅笔'}),
 L('Yuye','介意什么？'),
 L('旁白','【特写】铅笔字写得极轻，笔画却一笔不苟。每一处停连、每一个重音，都标在最该标的地方——他一定把我的稿子，读了很多遍。'),
 L('沈砚','「你的稿子，问题不在技巧。」他把热水推近一点，「在太想证明自己。证明给谁看？听众不看证明，听众听真心。」'),
 L('Yuye','那你呢？你听出真心了吗？'),
 L('沈砚','他看着我，台灯的光落在他眼镜上：「听出来了。所以我才用铅笔——怕红笔太重，压住你的真心。」',{heart:true}),
 L('沈砚','「介意别人动你的稿子。」他把热水推给我，「铅笔能擦。擦了，就当我没来过。」',{art:'assets/img-04.svg',heart:true}),
 L('Yuye','（……这个人，怎么连温柔都这么小心翼翼。）'),
 {choice:{id:'c3',q:'夜里十二点，他趴在桌上睡着了，流程表压在手肘下。你——',options:[
   {t:'把自己的外套，轻轻披到他肩上',sub:'心动 +12',fx:{like:12},reply:[
     L('旁白','他睡得很沉，睫毛在台灯下投出一小片影。眼下那颗泪痣，近看更清楚了。',{art:'assets/img-15.svg'}),
     L('Yuye','（……我盯着人家看了多久了？！）',{heart:true}),
     L('旁白','第二天，外套叠得整整齐齐，放在我椅子上。口袋里，多了一颗薄荷糖。')]},
   {t:'敲敲桌子：「醒醒，陪我改完最后一遍。」',sub:'声线 +10 · 心动 +4',fx:{voice:10,like:4},reply:[
     L('沈砚','他揉着眼睛坐起来，第一句话是：「第几页了？」',{art:'assets/img-15.svg'}),
     L('旁白','我们改到凌晨一点。窗外没人，演播室里，只有两个人的声音，一句一句对。')]},
   {t:'不吵他，悄悄把他那份流程表做完',sub:'勇气 +8 · 心动 +6',fx:{brave:8,like:6},note:'sun',reply:[
     L('旁白','流程表最后一格，我画了个小太阳。画完才觉得幼稚，想擦，又舍不得。',{art:'assets/img-08.svg',}),
     L('沈砚','第二天他盯着那个小太阳看了很久，什么都没说。只是那天的流程表，他留下了，没扔。',{heart:true})]}]}}],
/* 5 听见自己 */
[L('学姐','【内景 · 录音间 · 日】「别听自己像不像别人。」学姐摘下耳机，「听听，你这句到底想说给谁。」',{art:'assets/img-09.svg'}),
 L('旁白','回放里，我的声音一格格亮起来。太响是喊，太轻是躲。'),
 L('沈砚','「停。」他按下暂停，「这一句，你念的时候，在想什么？」',{art:'assets/img-04.svg'}),
 L('Yuye','……在想，坐在电视机前的人，会不会听完。'),
 L('沈砚','「那就对了。」他把音量推子推到刚刚好的位置，「你的声音里，有人。」',{fx:{voice:6}}),
 L('旁白','他把耳机摘下来，分了一只给我。线不够长，我们只好把头凑得很近，近到能听见彼此的呼吸。',{cg:'assets/img-21.svg',cgCap:'CG · 耳机分一半',heart:true}),
 L('沈砚','「听。这一句的气口，留得刚刚好。」他的声音就在耳边，混着电流的沙沙声。'),
 L('Yuye','沈砚，你的声音呢？我想听你念一遍开场白。'),
 L('旁白','他握着推子的手，停住了。指尖，几不可察地抖了一下。',{art:'assets/img-04.svg'}),
 L('沈砚','「……以后吧。」他别开脸，「等你播完。」',{heart:true}),
 L('Yuye','（以后。好，这个“以后”，我记下了。）'),
 L('旁白','【动作】回放继续播着。播到我笑场的那一段，两个人都没忍住，在录音间里笑出声来。学姐在门口探头，问我们是不是疯了。'),
 L('学姐','「疯点好。」学姐抱着手臂，「播音的人，心里得有点疯劲儿，不然声音是死的。」'),
 L('沈砚','等学姐走了，他把那段笑场单独存了一个文件，命名叫「别删」。我问他为什么，他说，留着以后听。'),
 L('Yuye','以后是什么时候？'),
 L('沈砚','「等你红了，」他一本正经，「拿出来敲诈你。」说完自己先笑了，眼睛弯成两道月牙。',{art:'assets/img-15.svg',heart:true})],
/* 6 镜头那边 */
[L('旁白','【外景 · 校园 · 日】彩排日。镜头对准我，云台后面，是扛着摄像机的沈砚。',{art:'assets/img-10.svg'}),
 L('Yuye','「观众朋友们大家好，欢迎收看——」卡了。第三次卡在同一个地方。'),
 L('学姐','「Yuye！状态呢？明天就正式播了！」'),
 L('旁白','我站在原地，脸烧得厉害。镜头还开着，像一只不肯眨的眼睛。',{art:'assets/img-04.svg'}),
 L('沈砚','他放下摄像机，走过来，递给我一瓶水，声音压得很低：「先喝水。镜头我关了。」'),
 {choice:{id:'c4',q:'水是温的。你握着瓶子——',options:[
   {t:'实话实说：「沈砚，我有点想放弃了。」',sub:'心动 +10 · 勇气 +6',fx:{like:10,brave:6},reply:[
     L('沈砚','他没劝我，只是靠着墙，陪我站着：「我当年卡壳那次，也想放弃。」',{art:'assets/img-06.svg'}),
     L('沈砚','「后来我放弃了出镜，没放弃这一行。」他看着我，「你比我勇敢。你还在站着。」',{heart:true})]},
   {t:'笑着摇头：「没事，我调整一下就好。」',sub:'声线 +8',fx:{voice:8},reply:[
     L('沈砚','他看了我一眼，没拆穿：「好。那我陪你调整。」',{art:'assets/img-15.svg'}),
     L('旁白','他真的陪我，一遍一遍，从下午调到天黑。什么都没问，什么都懂。')]},
   {t:'抓住他袖口：「今晚陪我练到过为止，行吗？」',sub:'声线 +8 · 心动 +8',fx:{voice:8,like:8},reply:[
     L('沈砚','他低头看着被我抓皱的袖口，耳尖红了：「……行。练到你说停。」',{art:'assets/img-20.svg',heart:true}),
     L('旁白','那天晚上，我第一次一条过。他在镜头后面，轻轻鼓了三下掌。')]}]}},
 L('旁白','收工后他带我上了天台。晚风从海上来，把衬衫吹得猎猎响，远处港口的灯一盏盏亮起来。',{cg:'assets/img-16.svg',cgCap:'CG · 晚风天台 —— 耳机分一半'}),
 L('沈砚','他把耳机分我一半，放的是我们今天的回放：「听听。站在现场的人，是你。」'),
 L('Yuye','沈砚。等我播完那天，你也要站到镜头前面来。说好了。'),
 L('沈砚','他望着海面，过了很久，轻轻「嗯」了一声。晚风把那一声，吹得很远。',{heart:true,fx:{like:4}}),
 L('旁白','【远景】天台上只剩我们两个人。楼下操场有人在跑步，广播站放着晚间新闻，播音员的声音顺着风飘上来，一句一句，字正腔圆。'),
 L('Yuye','你听，以后我也要这样，声音传遍整个校园。'),
 L('沈砚','「会的。」他把耳机线理顺，递给我，「到时候我还在导播间。你的声音从哪儿出去，我都听得见。」'),
 L('旁白','我接过耳机，线还带着他的体温。那一刻我忽然明白，所谓梦想，原来可以是两个人的事。')],
/* 6.5 晚风天台（并入第六章末尾播放） */
/* 7 黑暗 */
[L('旁白','【内景 · 演播室 · 夜 · 停电】正式播出前一晚，演播室停电检修。整栋楼，只剩应急灯的红光。',{art:'assets/img-11.svg'}),
 L('Yuye','（黑暗里站着，心跳声大得吓人。明天，真的能行吗……）'),
 L('沈砚','身后传来脚步声。是他，拿着手电，却没有打开：「怕黑？」'),
 L('Yuye','怕明天。',{art:'assets/img-20.svg'}),
 L('沈砚','「那就站一会儿。」他在我旁边站定，肩膀离我一拳远，「灯亮之前，先站稳。」'),
 L('旁白','按住按钮，别松手。让光，一点一点亮起来——就像他陪我站的这一会儿。'),
 L('Yuye','沈砚，如果明天我又卡壳……',{art:'assets/img-17.svg'}),
 L('沈砚','「那我就把这一段剪掉。」他说得理所当然，「导播存在的意义，就是兜底。」',{fx:{brave:6},heart:true}),
 L('Yuye','（兜底。这个词，怎么比任何情话都好听。）'),
 L('旁白','【动作】应急灯的红光一明一暗，把我们的影子投在墙上，拉得很长，又缩得很短，像心跳的形状。'),
 L('沈砚','「怕黑的人，」他忽然说，「其实怕的不是黑，是不知道灯什么时候亮。我陪你等，灯总会亮的。」'),
 L('Yuye','那要是灯一直不亮呢？'),
 L('沈砚','「那我就陪你站到天亮。」他说得平平淡淡，像在说一件再普通不过的事，「反正导播间有椅子，困了轮流睡。」',{heart:true}),
 L('旁白','话音刚落，头顶的灯「啪」地亮了，亮得人睁不开眼。他站在光里，眯着眼睛看我，笑得像个少年。')],
/* 8 声线颜色 */
[L('旁白','【内景 · 化妆间 · 清晨】播出日清晨。化妆间镜子前，我盯着自己，像盯着一个陌生人。',{art:'assets/img-12.svg'}),
 L('学姐','「最后一条，」学姐说，「别想技巧了。想想，你的声音，是什么颜色。」'),
 L('沈砚','耳机里，他提前上线了：「选你自己的。别选别人期待的。」',{art:'assets/img-04.svg'}),
 {choice:{id:'c5',q:'你的声音，是什么颜色——',options:[
   {t:'石榴红。热烈，像第一次心跳',sub:'勇气 +8 · 声线 +6',fx:{brave:8,voice:6},reply:[
     L('沈砚','「石榴红。」他低笑，「嗯，很你。藏都藏不住。」',{heart:true})]},
   {t:'深海蓝。沉稳，像他站在玻璃后面',sub:'心动 +8 · 声线 +6',fx:{like:8,voice:6},reply:[
     L('沈砚','耳机里静了一瞬：「……学我？」他声音放得更轻，「那我得站稳了，不能让你学跑偏。」',{heart:true})]},
   {t:'鼠尾草。清新，像清晨的走廊',sub:'声线 +10 · 心动 +4',fx:{voice:10,like:4},reply:[
     L('沈砚','「清晨的走廊。」他说，「我记得。那杯牛奶，你喝完了。」',{heart:true})]}]}},
 L('旁白','我深吸一口气，推开演播室的门。主播台、话筒、红灯——都在等我。',{art:'assets/img-06.svg'}),
 L('旁白','【动作】化妆间的镜子前还留着我的影子。刚才那个盯着自己看的陌生人，现在眼神亮得像刚擦过的镜头。'),
 L('学姐','学姐靠在门框上，抱着手臂打量我：「行啊，今天这状态。沈砚给你灌什么迷魂汤了？」'),
 L('Yuye','热牛奶。灌了一星期了。'),
 L('学姐','「啧。」学姐笑出声，「那小子三年没给人带过早饭。你自己品——哦，你已经品出来了。」'),
 L('旁白','我耳根发烫，抱着稿子往主播台走。耳机里，沈砚的声音适时响起，稳得像一只手，轻轻托住了我。')],
/* 9 红灯 */
[L('旁白','【内景 · 演播室 · 直播前】倒计时十秒。耳机里，沈砚的声音比平时更稳，稳得像故意练过。',{art:'assets/img-17.svg'}),
 L('沈砚','「Yuye。别怕，我在导播间看着你。」',{cg:'assets/img-17.svg',cgCap:'CG · 红灯 —— 隔着玻璃',heart:true}),
 L('Yuye','（玻璃那头，他坐在监视器前。他的手放在推子上——在抖。原来他比我还紧张。）',{heart:true}),
 {choice:{id:'c6',q:'红灯亮起前三秒。你对耳机那头说——',options:[
   {t:'「那你一直看着。不许眨眼。」',sub:'心动 +12 · 勇气 +8',fx:{like:12,brave:8},reply:[
     L('沈砚','「……好。」他声音哑了一点，「不眨眼。」',{art:'assets/img-07.svg'})]},
   {t:'「等我播完，我有话跟你说。」',sub:'勇气 +12 · 心动 +8',fx:{brave:12,like:8},reply:[
     L('沈砚','耳机里，他的呼吸停了一拍：「……我等着。多晚都等。」',{art:'assets/img-07.svg',heart:true})]},
   {t:'什么都不说。闭眼，深呼吸，开口',sub:'声线 +14',fx:{voice:14},reply:[
     L('旁白','我听见他轻轻说了一句：「就是这样。往前站。」',{art:'assets/img-07.svg'})]}]}},
 L('Yuye','「观众朋友们，大家好。」——声音出口的那一秒，我忽然不抖了。'),
 L('旁白','好的播音，是让听众忘记你在播音。而我忘了紧张，只记得：有人在看着我。',{art:'assets/img-13.svg',fx:{voice:6}}),
 L('沈砚','耳机里，最后传来他压得极低的一句：「……一条过。」'),
 L('旁白','【停顿】红灯还亮着，提词器还在滚。可我已经不需要它了。那些句子在我心里排着队，一句一句走出来，稳得像走过很多遍的路。'),
 L('Yuye','「……以上就是今天的全部内容。感谢收看，我们明天见。」'),
 L('旁白','最后一句落下，我听见耳机里，他长长地、轻轻地，呼出了一口气。原来这十分钟，他比我还紧张，一口气憋到了现在。'),
 L('沈砚','「Yuye。」他的声音有点哑，「你做到了。」'),
 L('Yuye','（是我们做到了。玻璃那边的人，和玻璃这边的人。）',{heart:true})],
/* 10 陈列 */
[L('学姐','【内景 · 演播室 · 直播后】「卡！」学姐停了两秒，「刚才那条，我留下了。正式版。」',{art:'assets/img-14.svg'}),
 L('旁白','演播室里掌声响起来。我坐在主播台后，腿软得站不起来，只会傻笑。'),
 L('旁白','回放的画面一格格陈列：出镜、声音、影像。每一格，都是这一星期的证据。'),
 L('Yuye','（而每一格的角落里，都有一个人。递牛奶的人，改铅笔字的人，兜底的人。）',{art:'assets/img-08.svg'}),
 L('沈砚','他从导播间走出来，手里拿着流程表。最后一格，小太阳旁边，多了一行字。'),
 L('Yuye','那行字是——「我们」。不是铅笔。是红笔，写得端端正正。',{heart:true}),
 L('沈砚','「这次不用铅笔了。」他说，「擦不掉的。」',{art:'assets/img-24.svg'}),
 L('旁白','我冲进导播间，跟他击了个掌。红灯还亮着，像在替我们鼓掌。',{cg:'assets/img-24.svg',cgCap:'CG · 击掌 —— 一条过'}),
 L('Yuye','沈砚！一条过！'),
 L('沈砚','他笑着，手掌还停在半空：「嗯。一条过。」',{heart:true,fx:{like:4}}),
 L('旁白','【动作】回放画面在监视器上一格格陈列：出镜的我，改稿的夜，天台的风。每一格的角落里，都有他的影子——递牛奶的手，敲节拍的手，兜底的手。'),
 L('Yuye','沈砚，这些画面……能不能都留着？一张都别删。'),
 L('沈砚','「留着。」他把素材拖进一个新建的文件夹，命名的时候顿了顿，敲下两个字：「我们。」'),
 L('旁白','文件夹建好的那一刻，我忽然觉得，所谓作品陈列，陈列的从来不是作品，是我们一起走过的这一星期。',{heart:true})],
/* 13 击掌 */
[L('旁白','【内景 · 演播室 · 夜】一条过之后的那个晚上，演播室的人都走光了，只剩我和沈砚收拾残局。红灯灭了，屋里安静得能听见空调的风声。',{art:'assets/img-24.svg'}),
 L('Yuye','（手还在抖。不是紧张，是兴奋。原来站稳了，是这种感觉。）'),
 L('沈砚','他把流程表一页页收好，最后一格的小太阳旁边，红笔写的「我们」端端正正：「今天，你站得很稳。」',{art:'assets/img-08.svg'}),
 L('Yuye','是你兜底兜得好。耳机里你那句「一条过」，我差点在镜头前笑出来。'),
 L('沈砚','「我没兜底。」他摇头，「你一句都没卡。我只是……坐在那儿，看着你。」',{heart:true}),
 L('旁白','他说这话的时候，正在卷耳机线，卷得很慢，像在给一句话留足停顿。'),
 L('Yuye','沈砚，下周的双人出镜，你真的愿意站到镜头前面来？'),
 L('旁白','他卷线的手停住了。导播间里安静下来，窗外有海风，吹得百叶窗轻轻响。',{art:'assets/img-17.svg'}),
 {choice:{id:'c7',q:'他站在玻璃前面，离镜头只有一步。你——',options:[
   {t:'伸出手掌：「先击个掌。就当签约了，不许反悔。」',sub:'心动 +10 · 勇气 +6',fx:{like:10,brave:6},reply:[
     L('沈砚','他看着我的手掌，笑出声来，抬手和我击在一起。掌心相碰，温度比想象中高。',{cg:'assets/img-24.svg',cgCap:'CG · 击掌 —— 签约',heart:true}),
     L('沈砚','「签约。」他说，「违约的话，罚我请你喝一夏天牛奶。」')]},
   {t:'认真说：「怕的话，就看着我。我以前也这么看着你。」',sub:'心动 +12',fx:{like:12},reply:[
     L('沈砚','他怔了怔，目光软下来：「……你这句话，我记下了。镜头前要是慌，我就看你。」',{art:'assets/img-04.svg'}),
     L('Yuye','（角色互换了。原来被人依赖，是这种心跳加速的感觉。）',{heart:true})]},
   {t:'拉他到主播台前坐下：「先试坐。椅子又不咬人。」',sub:'声线 +6 · 勇气 +8 · 心动 +6',fx:{voice:6,brave:8,like:6},reply:[
     L('旁白','他被我按在主播椅上，僵得像个新生。手放在台面上，指尖轻轻敲着节拍——是他陪我练晨功的那个节拍。',{art:'assets/img-02.svg'}),
     L('沈砚','「……椅子不咬人。」他深吸一口气，「行。下周，我坐这儿。」',{heart:true})]}]}},
 L('旁白','那天我们锁好演播室的门，一起走下楼。楼道里的声控灯一盏盏亮起来，像在给我们让路。'),
 L('沈砚','「Yuye。」他在楼梯口停下，「谢谢你，把我拉出来。」'),
 L('Yuye','谢什么。以后你的耳机里，都是我。——这话，是你先说的。',{art:'assets/img-19.svg',heart:true}),
 L('旁白','【远景】楼道里的声控灯一盏盏熄下去，又随着我们的脚步一盏盏亮起来。影子在墙上并肩走着，时而分开，时而重叠。'),
 L('沈砚','走到楼下，他忽然停住：「明天晨功，还练吗？」'),
 L('Yuye','练。六点四十，迟到的人没牛奶——这话，也是你先说的。'),
 L('沈砚','他笑起来，眼睛弯成月牙：「好。那我带两杯。」')],
/* 14 海边 */
[L('旁白','【外景 · 港口防波堤 · 凌晨】双人出镜的前一天，我们约好去看日出。凌晨五点，港口还睡着，只有渔船的灯一盏盏浮在水面上。',{cg:'assets/img-23.svg',cgCap:'CG · 海边清晨 —— 这次换你带路'}),
 L('Yuye','（北海的海，凌晨是墨蓝色的。风里有盐的味道，吹得人一下子清醒。）'),
 L('沈砚','他骑车跟在我后面，车铃偶尔响一下：「慢点。天还没亮，路滑。」'),
 L('Yuye','你不是说这次换我带路吗？带路的人说了算——跟上！'),
 L('旁白','我们把车停在防波堤边，坐在水泥墩子上等太阳。他从包里拿出两杯热牛奶，一杯递给我。',{art:'assets/img-05.svg'}),
 L('沈砚','「最后一杯庆功的。」他说，「明天播完，换你请我。」',{heart:true}),
 L('Yuye','沈砚，你紧张吗？明天就要站到镜头前面了。'),
 L('沈砚','他望着海面，过了很久：「紧张。但这次，紧张里有期待。以前只有怕。」',{art:'assets/img-23.svg'}),
 L('旁白','太阳就是在这时候升起来的。先是一线红，然后整片海都亮了，像有人把推子一下子推到了顶。'),
 {choice:{id:'c8',q:'日出把两个人的影子拉得很长。你说——',options:[
   {t:'「明天红灯亮起，你就看着我。我数拍子，你跟我。」',sub:'心动 +10 · 声线 +6',fx:{like:10,voice:6},reply:[
     L('沈砚','「好。」他点头，眼睛里映着整片海，「你数拍子，我跟你。跟丢了，你拉我一把。」',{art:'assets/img-23.svg'}),
     L('Yuye','（拉一把。好，这个约定，和击掌一样，签约了。）',{heart:true})]},
   {t:'什么都不说，把耳机分他一半，放晨功的录音',sub:'心动 +12',fx:{like:12},reply:[
     L('旁白','耳机里是我念绕口令的声音，背景里有他敲节拍的轻响。我们并肩听着，谁都没说话。',{art:'assets/img-21.svg'}),
     L('沈砚','「这段录音，」他轻声说，「我存了很久了。紧张的时候，就听一遍。」',{heart:true})]},
   {t:'站起来对着海喊开场白：「观众朋友们，大家好！」',sub:'勇气 +10 · 声线 +8',fx:{brave:10,voice:8},reply:[
     L('旁白','海风把我的声音吹散，又送回来。沈砚在旁边笑，笑着笑着，也站了起来。',{art:'assets/img-16.svg'}),
     L('沈砚','他对着海，喊出了他三年没喊过的那句：「我是沈砚，欢迎收看——」声音有点抖，却亮得很。',{heart:true})]}]}},
 L('旁白','回程的路上，太阳已经完全升起来了。他的车铃在我身后响，一下，一下，还是那个节拍。'),
 L('Yuye','沈砚，明天见。主播台见。'),
 L('沈砚','「明天见。」他说，「这次，我站在你旁边。」',{art:'assets/img-02.svg',heart:true})],
/* 15 终章 */
[L('旁白','【内景 · 演播室 · 日】一周后，校园新闻改版。学姐把新流程表拍在桌上：「双人出镜，你俩。」',{cg:'assets/img-02.svg',cgCap:'CG · 双人出镜 —— 这次换我看着你'}),
 L('沈砚','他愣在原地：「我……不出镜的。」'),
 L('Yuye','这次换我看着你。我把一杯热牛奶推到他面前：「喝了再练。空腹念稿，气息会飘。」'),
 L('旁白','他盯着那杯牛奶，耳朵一点点红透。半晌，他笑了，笑得像个少年。',{art:'assets/img-05.svg',heart:true}),
 L('沈砚','「……你学坏了。」他接过牛奶，「好。陪你站到玻璃前面。」'),
 L('旁白','双人出镜那天，演播室里挤满了人。学姐亲自导播，沈砚坐在我旁边，手放在台面上，指尖轻轻敲着节拍——晨功的那个节拍。',{art:'assets/img-02.svg'}),
 L('沈砚','他小声说：「我有点慌。」'),
 L('Yuye','看着我。我数拍子，你跟我。——一、二、三。'),
 L('旁白','【特写】红灯亮起。两个人的声音同时响起，一句接一句，像练习过一千遍。玻璃那边，学姐举起流程表，最后一格的小太阳旁边，「我们」两个字红得发亮。'),
 L('沈砚','「我是沈砚。」他对着镜头，声音稳稳的，「欢迎收看。」说完，他侧过头，看了我一眼，笑了。',{heart:true,fx:{like:6}}),
 L('Yuye','我是 Yuye。他是沈砚。这个夏天还没结束，下一次开口——我们一起。')]
];
var ENDINGS=[
 {test:function(s){return s.like>=64&&s.voice>=40;},tag:'结局 A · 双人出镜',title:'这次，换我看着你',img:'assets/img-24.svg',
  text:'双人节目定档那天，沈砚坐在你旁边，手还是有点抖。你在桌下轻轻碰了碰他的手背，他深吸一口气，开口了——声音稳得像练过一千遍。红灯亮起，两个人，一条过。有些心动不用说出口，它藏在热牛奶、铅笔字，和每一次“我看着你”里。'},
 {test:function(s){return s.voice>=58||s.brave>=60;},tag:'结局 B · 各自成长',title:'顶峰再见',img:'assets/img-23.svg',
  text:'你成了校园新闻的固定主播，沈砚去了省台实习做导播。临走那天他把流程表留给你，小太阳还在。你们约好：一个站到更大的镜头前，一个坐到更大的导播间——顶峰再见，谁也不许掉队。'},
 {test:function(s){return s.like>=52;},tag:'结局 C · 错过',title:'牛奶凉了',img:'assets/img-18.svg',
  text:'播出很成功，可那句“有话跟你说”，你到底没说出口。后来走廊里再遇见，他还是递给你一杯热牛奶，你还是只说了谢谢。有些话不说，不是不重要——是太重要，怕一开口，就回不去了。'},
 {test:function(){return true;},tag:'结局 D · 再练一遍',title:'灯灭了，门还留着缝',img:'assets/img-11.svg',
  text:'这一条没过，但没人笑你。沈砚把回放标好时间点，陪你一格一格看：「明天同一时间，我还在导播间。」演播室的门，永远给愿意再来的人留一条缝——也给愿意陪你的人，留一个位置。'}
];
var stats={voice:20,brave:20,like:20};
var answered={},started=false,typing=false,fullText='',typeTimer=null,autoTimer=null;
var auto=false,fast=false,saves=[null,null,null],curScene=0,lines=[],pos=0,suppressSync=false;

var prevStats=null;
function renderStats(){
  $('gvVoice').textContent=stats.voice;$('gvBrave').textContent=stats.brave;$('gvLike').textContent=stats.like;
  $('gfVoice').style.width=Math.min(100,stats.voice)+'%';
  $('gfBrave').style.width=Math.min(100,stats.brave)+'%';
  $('gfLike').style.width=Math.min(100,stats.like)+'%';
  if(prevStats){
    var keys=['voice','brave','like'],sts=document.querySelectorAll('#galStats .st');
    keys.forEach(function(k,i){
      if(stats[k]!==prevStats[k]&&sts[i]){
        sts[i].classList.remove('pulse');void sts[i].offsetWidth;sts[i].classList.add('pulse');
      }});
  }
  prevStats={voice:stats.voice,brave:stats.brave,like:stats.like};
}
var toastTimer=null;
function toast(html){var t=$('galToast');t.innerHTML=html;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show');},2200);}
function plain(html){var d=document.createElement('div');d.innerHTML=html;return d.textContent;}
function maxScroll(){return document.documentElement.scrollHeight-window.innerHeight;}
function goScene(i){i=Math.max(0,Math.min(15,i));
  window.scrollTo({top:maxScroll()*i/15,behavior:reduced?'auto':'smooth'});}
function hearts(n){
  if(reduced)return;
  var box=$('galDialog').getBoundingClientRect();
  for(var i=0;i<(n||5);i++){
    var h=document.createElement('span');h.className='heartFloat';h.textContent='♥';
    h.style.left=(box.left+box.width*(0.25+Math.random()*0.5))+'px';
    h.style.top=(box.top-6)+'px';h.style.fontSize=(13+Math.random()*12)+'px';
    document.body.appendChild(h);
    (function(el){setTimeout(function(){el.remove();},1500);})(h);
  }
}
function applyFx(fx,quiet){
  if(!fx)return;var parts=[];
  for(var k in fx){stats[k]=Math.max(0,Math.min(100,stats[k]+fx[k]));
    parts.push({voice:'声线',brave:'勇气',like:'沈砚心动'}[k]+' <b>+'+fx[k]+'</b>');}
  renderStats();
  if(!quiet&&parts.length){toast(parts.join(' · '));if(fx.like)hearts(6);}
}
function showChapter(i){
  var c=$('galChapter');c.querySelector('span').textContent=CHAPTERS[i];
  c.classList.remove('show');void c.offsetWidth;c.classList.add('show');
}
/* 第拾幕点亮提示条：只在本幕、已开始、还没点亮时出现 */
function updateHoldHint(){
  var gh=$('galHold');if(!gh)return;
  var show=started&&curScene===9&&$('galTitle').classList.contains('hide')&&
    !(window.__isLit&&window.__isLit());
  gh.classList.toggle('show',!!show);
  if(show){gh.classList.remove('done');
    gh.querySelector('.lbl').textContent='按住画面 · 点亮聚光灯';}
}
var litBonus=false;
window.addEventListener('gal-lit',function(){
  if(!started)return;
  if(!litBonus){litBonus=true;applyFx({brave:4},true);}
  toast('聚光灯点亮 · 勇气 <b>+4</b>');hearts(5);
});
function loadScene(i,keepPos){
  curScene=i;document.body.classList.toggle('works-scene',i===12);
  memoryOnChapter(i);musicMood(i);lines=SCRIPT[i].slice();pos=keepPos||0;
  artState.force=true;artState.lastPos=-1;
  if(started)showChapter(i);
  showLine();updateHoldHint();
}
var cgToken=0;
function showCG(src,cap){memoryOnCG(src);
  var cg=$('galCG'),base=cg.querySelector('img:not(.cg-top)'),top=cg.querySelector('img.cg-top');
  cg.querySelector('figcaption').textContent=cap;
  if(!cg.classList.contains('show')||base.getAttribute('src')===src){
    base.src=src;top.style.opacity=0;cg.classList.add('show');
    base.style.animation='none';void base.offsetWidth;base.style.animation='';return;}
  var token=++cgToken;top.src=src;
  top.style.animation='none';void top.offsetWidth;top.style.animation='';
  var show=function(){if(token!==cgToken)return;top.style.opacity=1;
    setTimeout(function(){if(token!==cgToken)return;base.src=src;top.style.opacity=0;
      base.style.animation='none';void base.offsetWidth;base.style.animation='';},reduced?60:1120);};
  if(top.decode)top.decode().then(show).catch(show);else show();
  cg.classList.add('show');
}
/* 节拍状态：一张图至少停留 2 句才允许切下一张（目标 2-3 句一切）；
   进幕/回退时强制对齐当前节拍。没有定时轮换，图只随剧情走。 */
var artState={src:null,cgSrc:null,since:99,force:true,lastPos:-1,scene:-1};
function desiredBeat(){
  for(var j=pos;j>=0;j--){var it=lines[j];
    if(it&&!it.choice&&(it.art||it.cg))
      return {src:it.art||it.cg,cg:it.cg||null,cap:it.cgCap||''};}
  return {src:null,cg:null,cap:''};
}
function preloadNextBeat(){
  if(!window.__preloadArt)return;
  for(var j=pos+1;j<lines.length;j++){var it=lines[j];
    if(it&&!it.choice&&(it.art||it.cg)){window.__preloadArt(it.art||it.cg);return;}}
  var nxt=SCRIPT[curScene+1];
  if(nxt&&nxt[0]&&(nxt[0].art||nxt[0].cg))window.__preloadArt(nxt[0].art||nxt[0].cg);
}
function applyBeat(beat){
  if(window.__setSceneArt)window.__setSceneArt(curScene,beat.src);
  if(beat.cg)showCG(beat.cg,beat.cap);
  else $('galCG').classList.remove('show');
  artState.src=beat.src;artState.cgSrc=beat.cg;
  artState.since=0;artState.force=false;
}
function showLine(){
  var item=lines[pos];if(!item)return;
  clearTimeout(typeTimer);clearTimeout(autoTimer);
  if(item.choice){showChoices(item);return;}
  $('galName').textContent=item.who;
  $('galName').dataset.who=item.who;
  var beat=desiredBeat();
  var movingBack=(curScene===artState.scene&&pos<artState.lastPos);
  artState.since++;
  if(beat.src&&(beat.src!==artState.src||beat.cg!==artState.cgSrc)&&
     (artState.force||movingBack||!artState.src||artState.since>=2||beat.cg===artState.src))
    applyBeat(beat);
  else if(beat.src===artState.src&&beat.cg===artState.cgSrc)artState.force=false;
  artState.lastPos=pos;artState.scene=curScene;
  preloadNextBeat();
  updateSprites(item.who,!!artState.cgSrc);
  if(item.heart)$('galDialog').style.animation='';
  $('galDialog').classList.toggle('heartbeat',!!item.heart);
  if(item.fx&&!item._fxDone){item._fxDone=true;applyFx(item.fx);}
  if(item.heart)hearts(4);
  fullText=item.text;typing=true;$('galCue').classList.remove('show');
  if(reduced||fast){finishType();return;}
  var text=plain(item.text),k=0,el=$('galText');el.textContent='';
  (function typeStep(){
    k++;el.textContent=text.slice(0,k);
    if(k>=text.length){finishType();return;}
    var ch=text.charAt(k-1);
    var delay=/[。！？…]/.test(ch)?300:(/[，、；：—]/.test(ch)?130:30);
    typeTimer=setTimeout(typeStep,delay);
  })();
}
function finishType(){
  clearTimeout(typeTimer);typing=false;
  $('galText').innerHTML=fullText;$('galCue').classList.add('show');
  if((auto||fast)&&started){
    clearTimeout(autoTimer);
    autoTimer=setTimeout(advance,fast?850:3300);
  }
}
function advance(){
  if(!started)return;
  if(typing){finishType();return;}
  var item=lines[pos];
  if(item&&item.choice){showChoices(item);return;}
  if(pos<lines.length-1){pos++;showLine();return;}
  if(curScene>=15){showEnding();return;}
  goScene(curScene+1);
  /* 滚动同步会 loadScene；若用户未滚动（同幕），兜底 */
  setTimeout(function(){if(curScene<15&&pos>=lines.length-1&&started){
    var n=parseInt($('chapNow').textContent,10)-1;
    if(n===curScene)loadScene(curScene+1);}},900);
}
function updateSprites(who,hasCg){
  var box=$('duoSprites');if(!box)return;
  box.classList.toggle('show',started&&!hasCg&&curScene!==12);
  var y=$('spriteYuye'),sh=$('spriteShen');
  y.classList.toggle('talk',who==='Yuye');y.classList.toggle('dim',who==='沈砚');
  sh.classList.toggle('talk',who==='沈砚');sh.classList.toggle('dim',who==='Yuye');
}
function showChoices(item){
  var c=item.choice,box=$('galChoices');
  if(answered[c.id]){pos++;showLine();return;}
  $('galName').textContent='抉择';$('galName').dataset.who='抉择';updateSprites('旁白',!!artState.cgSrc);
  $('galText').innerHTML=c.q;fullText=c.q;typing=false;
  box.innerHTML='<div class="q">'+c.q+'</div>';
  c.options.forEach(function(o){
    var b=document.createElement('button');b.className='galChoice';
    b.innerHTML=o.t+'<small>'+o.sub+'</small>';
    b.addEventListener('click',function(){
      answered[c.id]=true;applyFx(o.fx);if(o.note)unlockNote(o.note,true);memorySave();
      box.classList.remove('show');
      var reply=(o.reply||[]).slice();
      lines.splice.apply(lines,[pos+1,0].concat(reply));
      pos++;showLine();
    });
    box.appendChild(b);
  });
  box.classList.add('show');
}
function showEnding(){
  var e=ENDINGS.filter(function(x){return x.test(stats);})[0];
  $('galEndingTag').textContent=e.tag;$('galEndingTitle').textContent=e.title;
  $('galEndingText').textContent=e.text;
  var img=$('galEndingImg');img.src=e.img;img.style.display='block';
  $('geVoice').textContent=stats.voice;$('geBrave').textContent=stats.brave;$('geLike').textContent=stats.like;
  memoryOnEnding(e.tag);
  $('galEndingModal').classList.add('show');hearts(10);
  var ds=$('duoSprites');if(ds)ds.classList.remove('show');
}

/* 与原滚动叙事同步 */
var chapEl=$('chapNow');
function syncScene(){
  var n=parseInt(chapEl.textContent,10)-1;
  if(isNaN(n)||n===curScene)return;
  document.querySelectorAll('.panel video.gal-video').forEach(function(v){
    var idx=+v.dataset.scene;
    if(Math.abs(idx-n)<=1&&!v.getAttribute('src')&&v.dataset.src){
      v.src=v.dataset.src;v.preload='metadata';}
    if(idx===n&&started&&!titleVisible())playVideo(v);
    else v.pause();
  });
  if(window.__preloadSceneArt)window.__preloadSceneArt(Math.min(15,n+1));
  if(started)loadScene(n);else{curScene=n;document.body.classList.toggle('works-scene',n===12);}
}
new MutationObserver(syncScene).observe(chapEl,{childList:true,characterData:true,subtree:true});

/* 视频：压缩版（约400K）+ poster 先行 + 懒加载 + 同一时间只播一段 + 离屏/切后台暂停。
   卡顿只靠这些解决，动画与模糊不让步；移动端同样播幕内视频。 */
var saveData=!!(navigator.connection&&navigator.connection.saveData);
var titleVideo=$('galTitleVideo');
function playVideo(v){if(!v||reduced||document.hidden)return;
  var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}
function titleVisible(){return !$('galTitle').classList.contains('hide');}
/* 首页视频：静音自动播放循环。不能只等 canplay——preload 只到 metadata 时
   手机浏览器可能永远不缓冲到 canplay，画面就一直停在 poster 上。
   直接 play() 驱动加载，loadeddata/canplay/pageshow 再补播；
   低电量等拦截自动播放时，首页第一次触摸/点击也补播。 */
titleVideo.muted=true;titleVideo.defaultMuted=true;titleVideo.playsInline=true;
function playTitleVideo(){if(titleVisible()&&!saveData)playVideo(titleVideo);}
if(reduced||saveData){titleVideo.removeAttribute('autoplay');
  titleVideo.removeAttribute('src');titleVideo.load();}
else{
  playTitleVideo();
  ['loadeddata','canplay','canplaythrough'].forEach(function(ev){
    titleVideo.addEventListener(ev,playTitleVideo);});
  window.addEventListener('pageshow',playTitleVideo);
  $('galTitle').addEventListener('pointerdown',playTitleVideo);
  $('galTitle').addEventListener('touchstart',playTitleVideo,{passive:true});
}
document.addEventListener('visibilitychange',function(){
  document.querySelectorAll('video').forEach(function(v){
    if(document.hidden)v.pause();
    else if(v===titleVideo&&titleVisible())playVideo(v);
    else if(v.classList.contains('gal-video')&&+v.dataset.scene===curScene&&started)playVideo(v);
  });
});
if(!reduced&&!saveData){
  var panels=document.querySelectorAll('.scene .panel');
  [[9,window.__VIDEO_2__,'assets/img-26.svg'],
    [15,window.__VIDEO_3__,'assets/img-27.svg']].forEach(function(pair){
    var panel=panels[pair[0]];if(!panel)return;
    var v=document.createElement('video');
    v.className='gal-video';v.muted=true;v.loop=true;v.playsInline=true;
    v.preload='none';v.poster=pair[2];v.dataset.scene=pair[0];
    v.dataset.src=pair[1];v.setAttribute('aria-hidden','true');
    v.setAttribute('disablepictureinpicture','');
    panel.appendChild(v);
  });
}
if(!reduced){
  setInterval(function(){
    var active=document.querySelectorAll('.scene .panel')[curScene];
    if(!active)return;
    if(!active.querySelector('.gal-blink')){
      var b=document.createElement('span');b.className='gal-blink';active.appendChild(b);}
    active.classList.add('gal-blinking');
    setTimeout(function(){active.classList.remove('gal-blinking');},150);
  },3400);
}

function startGame(){
  stats={voice:20,brave:20,like:20};answered={};started=true;litBonus=false;
  if(window.__resetLight)window.__resetLight();
  SCRIPT.forEach(function(sc){sc.forEach(function(it){delete it._fxDone;});});
  document.documentElement.style.setProperty('--accent','#c1271f');
  $('galEndingModal').classList.remove('show');$('galChoices').classList.remove('show');
  $('galTitle').classList.add('hide');$('galTitleVideo').pause();
  $('galContinue').disabled=false;renderStats();
  if(curScene!==0){goScene(0);curScene=0;}
  loadScene(0);toast('点对话框，或滑动往下走');
}
$('galStart').addEventListener('click',startGame);
$('galAgain').addEventListener('click',startGame);
$('galContinue').addEventListener('click',function(){
  started=true;$('galTitle').classList.add('hide');$('galTitleVideo').pause();showLine();updateHoldHint();});
$('galHow').addEventListener('click',function(){closeMenu();$('galHowModal').classList.add('show');});
var charsBtn=$('galChars');
if(charsBtn)charsBtn.addEventListener('click',function(){closeMenu();$('galCharsModal').classList.add('show');});
function closeMenu(){$('galMenuModal').classList.remove('show');}
$('galMenuBtn').addEventListener('click',function(){$('galMenuModal').classList.add('show');});
$('menuClose').addEventListener('click',closeMenu);
$('galMenuModal').addEventListener('click',function(e){if(e.target===this)closeMenu();});
$('galHomeBtn').addEventListener('click',function(){
  closeMenu();$('galHold').classList.remove('show');
  document.querySelectorAll('video.gal-video').forEach(function(v){v.pause();});
  $('galTitle').classList.remove('hide');
  if(!saveData)playVideo(titleVideo);});
$('galToTitle').addEventListener('click',function(){
  $('galEndingModal').classList.remove('show');$('galHomeBtn').click();});
document.querySelectorAll('[data-galclose]').forEach(function(b){
  b.addEventListener('click',function(){$(b.dataset.galclose).classList.remove('show');});});

$('galDialog').addEventListener('animationend',function(e){
  if(e.animationName==='dialogIn')e.target.style.animation='none';});
$('galDialog').addEventListener('click',advance);
$('galCG').addEventListener('click',advance);
document.addEventListener('keydown',function(e){
  if(e.code==='Escape'){
    if($('galLightbox').classList.contains('show')){$('galLightbox').classList.remove('show');return;}
    var open=document.querySelector('.galModal.show');
    if(open){open.classList.remove('show');return;}
    if(started&&$('galTitle').classList.contains('hide')){$('galMenuBtn').click();}
    return;
  }
  if(!started||!$('galTitle').classList.contains('hide'))return;
  if(document.querySelector('.galModal.show')||$('galChoices').classList.contains('show'))return;
  if(e.target&&e.target.closest&&e.target.closest('input'))return;
  if(e.target&&e.target.id==='galHold')return; /* 聚焦提示条时空格是蓄力，不是推进 */
  if(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight'){e.preventDefault();advance();}
  else if(e.code==='ArrowLeft'){e.preventDefault();$('galBack').click();}
});
/* 点画面翻页：点漫画格/背景推进一句（点一次先显整句），控件区不触发 */
var tapX=null,tapY=null;
document.addEventListener('pointerdown',function(e){tapX=e.clientX;tapY=e.clientY;},{passive:true});
document.getElementById('stage').addEventListener('click',function(e){
  if(window.__suppressTapAt&&Date.now()-window.__suppressTapAt<450)return; /* 长按点亮松手，不推进 */
  if(!started||!$('galTitle').classList.contains('hide'))return;
  if(document.querySelector('.galModal.show')||$('galChoices').classList.contains('show'))return;
  if(e.target.closest('button,input,.card,.filters,.ctrl,.choices'))return;
  if(tapX!==null&&Math.hypot(e.clientX-tapX,e.clientY-tapY)>10)return;
  advance();
});
$('galBack').addEventListener('click',function(){
  closeMenu();clearTimeout(autoTimer);
  if(pos>0){pos--;var it=lines[pos];if(it&&it.choice&&pos>0)pos--;showLine();return;}
  if(curScene<=0){toast('已经是序章了');return;}
  goScene(curScene-1);
  setTimeout(function(){var n=parseInt($('chapNow').textContent,10)-1;
    if(n===curScene&&curScene>0)loadScene(curScene-1);},900);
});
$('galAuto').addEventListener('click',function(){
  auto=!auto;this.classList.toggle('on',auto);this.setAttribute('aria-pressed',auto);
  toast(auto?'自动播放 <b>开</b>':'自动播放关');
  if(auto&&!typing)finishType();if(!auto)clearTimeout(autoTimer);});
$('galFast').addEventListener('click',function(){
  fast=!fast;this.classList.toggle('on',fast);this.setAttribute('aria-pressed',fast);
  toast(fast?'快进 <b>开</b>':'快进关');
  if(fast)finishType();if(!fast&&!auto)clearTimeout(autoTimer);});

function renderSlots(){
  var box=$('galSlots');box.innerHTML='';
  saves.forEach(function(s,i){
    var div=document.createElement('div');div.className='galSlot';
    div.innerHTML='<div><b>档位 '+(i+1)+'</b><span>'+(s?(CHAPTERS[s.scene]+' · 声线'+s.stats.voice+'/勇气'+s.stats.brave+'/心动'+s.stats.like):'空')+'</span></div>'+
      '<div class="ops"><button class="save">存入</button><button class="load" '+(s?'':'disabled')+'>读取</button></div>';
    div.querySelector('.save').addEventListener('click',function(){
      saves[i]={scene:curScene,pos:pos,stats:JSON.parse(JSON.stringify(stats)),
        answered:JSON.parse(JSON.stringify(answered))};
      renderSlots();toast('已存入档位 <b>'+(i+1)+'</b>');});
    div.querySelector('.load').addEventListener('click',function(){
      if(!saves[i])return;
      stats=JSON.parse(JSON.stringify(saves[i].stats));
      answered=JSON.parse(JSON.stringify(saves[i].answered||{}));
      started=true;$('galSaveModal').classList.remove('show');
      $('galTitle').classList.add('hide');$('galTitleVideo').pause();
      renderStats();goScene(saves[i].scene);
      loadScene(saves[i].scene,Math.min(saves[i].pos||0,SCRIPT[saves[i].scene].length-1));
      toast('读档完成');});
    box.appendChild(div);
  });
}
$('galSave').addEventListener('click',function(){closeMenu();renderSlots();$('galSaveModal').classList.add('show');});

/* ===== 回忆放映室：章节 / 画集 / 结局 / 手记，解锁进度本地保存 ===== */
var MEM_KEY='onair-memory-v1';
var memory={maxScene:0,cgs:{},endings:{},notes:{}};
try{var savedMem=JSON.parse(localStorage.getItem(MEM_KEY)||'null');
  if(savedMem&&typeof savedMem==='object'){memory.maxScene=savedMem.maxScene|0;
    memory.cgs=savedMem.cgs||{};memory.endings=savedMem.endings||{};memory.notes=savedMem.notes||{};}
}catch(err){}
function memorySave(){try{localStorage.setItem(MEM_KEY,JSON.stringify(memory));}catch(err){}}
var GALLERY=[
 {src:'assets/img-05.svg',title:'相遇 —— 热牛奶',ch:1},
 {src:'assets/img-18.svg',title:'雨伞 —— 偏向你那边',ch:1},
 {src:'assets/img-04.svg',title:'沈砚 —— 导播间',ch:3},
 {src:'assets/img-22.svg',title:'走廊 —— 纸页飞起来那天',ch:3},
 {src:'assets/img-20.svg',title:'一支话筒 —— 两个人',ch:4},
 {src:'assets/img-15.svg',title:'深夜排练 —— 红笔与铅笔',ch:6},
 {src:'assets/img-21.svg',title:'耳机分一半',ch:7},
 {src:'assets/img-16.svg',title:'晚风天台',ch:8},
 {src:'assets/img-17.svg',title:'红灯 —— 隔着玻璃',ch:11},
 {src:'assets/img-24.svg',title:'击掌 —— 一条过',ch:12},
 {src:'assets/img-23.svg',title:'海边清晨 —— 这次换你带路',ch:14},
 {src:'assets/img-02.svg',title:'双人出镜 —— 这次换我看着你',ch:15}];
var NOTES=[
 {id:'milk',glyph:'奶',title:'热牛奶',quote:'「喝了再练。空腹念稿，气息会飘。」',desc:'相遇那天清晨的热牛奶。后来它成了晨功的约定：迟到的人没牛奶。',ch:1},
 {id:'umbrella',glyph:'伞',title:'透明伞',quote:'「没事。你的稿子，别湿。」',desc:'雨天他撑着伞，伞面大半偏到你这边，自己的肩膀全湿了。',ch:1},
 {id:'fist',glyph:'拳',title:'距离一拳',quote:'「呼吸声留一点没关系，听众才知道你是活人。」',desc:'话筒距离一拳，角度四十五度。他纠正你的第一个分寸。',ch:4},
 {id:'glass',glyph:'玻',title:'玻璃暗号',quote:'隔着玻璃，掌心对掌心。',desc:'导播间的玻璃隔得住声音，隔不住目光。敲两下，是暗号。',ch:5},
 {id:'pencil',glyph:'铅',title:'铅笔改稿',quote:'「铅笔能擦。擦了，就当我没来过。」',desc:'页边的铅笔字写得极轻。连温柔都小心翼翼的人。',ch:6},
 {id:'sun',glyph:'阳',title:'小太阳串联单',quote:'流程表最后一格，画了个小太阳。',desc:'你悄悄替他做完的流程表。后来小太阳旁边，多了红笔写的「我们」。',ch:6,choiceOnly:true},
 {id:'candy',glyph:'糖',title:'薄荷糖',quote:'外套口袋里，多了一颗薄荷糖。',desc:'披在他肩上的外套，第二天叠得整整齐齐，口袋里藏着谢意。',ch:6},
 {id:'earphone',glyph:'耳',title:'耳机分一半',quote:'「听。这一句的气口，留得刚刚好。」',desc:'线不够长，只好把头凑得很近，近到能听见彼此的呼吸。',ch:7},
 {id:'color',glyph:'色',title:'声线颜色',quote:'「选你自己的。别选别人期待的。」',desc:'石榴红、深海蓝、鼠尾草。你的声音，是什么颜色。',ch:10},
 {id:'we',glyph:'我',title:'红笔的「我们」',quote:'「这次不用铅笔了。擦不掉的。」',desc:'流程表最后一格，红笔端端正正写下的两个字。',ch:12},
 {id:'highfive',glyph:'掌',title:'一条过击掌',quote:'掌心相碰，温度比想象中高。',desc:'击掌为证，就当签约了。违约罚请一夏天牛奶。',ch:13},
 {id:'seaside',glyph:'海',title:'海边清晨',quote:'「这次换你带路。我跟你。」',desc:'太阳从港口升起来，红得像一盏小小的灯。',ch:14}];
var ENDING_HINTS=['心动与声线都够高时','声线或勇气拉满时','心动够高、话却没说出口时','第一次走到终章时'];
function noteUnlocked(n){return !!memory.notes[n.id]||(!n.choiceOnly&&memory.maxScene>=n.ch);}
function unlockNote(id,announce){
  if(memory.notes[id])return;memory.notes[id]=1;memorySave();
  if(announce){var n=NOTES.filter(function(x){return x.id===id;})[0];
    if(n)toast('手记解锁 · <b>'+n.title+'</b>');}
}
function memoryOnChapter(i){
  if(i>memory.maxScene){memory.maxScene=i;memorySave();}
}
function memoryOnCG(src){
  if(!memory.cgs[src]){memory.cgs[src]=1;memorySave();
    var g=GALLERY.filter(function(x){return x.src===src;})[0];
    if(g&&started)toast('画集解锁 · <b>'+g.title.split(' —— ')[0]+'</b>');}
}
function memoryOnEnding(tag){
  if(!memory.endings[tag]){memory.endings[tag]=1;memorySave();
    toast('结局收集 · <b>'+tag+'</b>');}
}
var memoryTab='chapters';
function memoryCounts(){
  return {ch:Math.min(16,memory.maxScene+1),
    cg:GALLERY.filter(function(g){return memory.cgs[g.src];}).length,
    en:ENDINGS.filter(function(e){return memory.endings[e.tag];}).length,
    nt:NOTES.filter(noteUnlocked).length};
}
function renderMemory(){
  var c=memoryCounts();
  $('memoryProgress').textContent='章节 '+c.ch+'/16 · 画集 '+c.cg+'/'+GALLERY.length+
    ' · 结局 '+c.en+'/4 · 手记 '+c.nt+'/'+NOTES.length;
  document.querySelectorAll('.memory-tabs button').forEach(function(b){
    var on=b.dataset.mtab===memoryTab;b.classList.toggle('on',on);
    b.setAttribute('aria-selected',on);});
  var body=$('memoryBody'),html='<div class="memory-grid">';
  if(memoryTab==='chapters'){
    (window.__DATA||[]).forEach(function(d,i){
      var un=i<=memory.maxScene;
      html+='<button class="memory-card'+(un?'':' locked')+'" data-chapter="'+i+'" '+(un?'':'disabled')+'>'+
        '<span class="thumb"><img src="'+d.img+'" alt="" loading="lazy"></span>'+
        '<span class="cap"><b>'+('0'+(i+1)).slice(-2)+'</b><span>'+(un?d.name:'未解锁')+'</span>'+
        (un?'<small>重温 ›</small>':'')+'</span></button>';
    });
  }else if(memoryTab==='gallery'){
    GALLERY.forEach(function(g,i){
      var un=!!memory.cgs[g.src];
      html+='<button class="memory-card'+(un?'':' locked')+'" data-cg="'+g.src+'" data-cap="'+g.title+'" '+(un?'':'disabled')+'>'+
        '<span class="thumb"><img src="'+g.src+'" alt="" loading="lazy"></span>'+
        '<span class="cap"><b>CG '+('0'+(i+1)).slice(-2)+'</b><span>'+(un?g.title:'未解锁')+'</span></span></button>';
    });
  }else if(memoryTab==='endings'){
    ENDINGS.forEach(function(e,i){
      var un=!!memory.endings[e.tag];
      html+='<div class="memory-card memory-ending'+(un?'':' locked')+'">'+
        '<span class="thumb"><img src="'+e.img+'" alt="" loading="lazy"></span>'+
        '<span class="cap"><b>'+e.tag.split(' · ')[0]+'</b><span>'+(un?e.title:'未解锁')+'</span></span>'+
        '<p class="desc">'+(un?e.text:'解锁条件：'+ENDING_HINTS[i]+'，走到终章。')+'</p></div>';
    });
  }else{
    NOTES.forEach(function(n){
      var un=noteUnlocked(n);
      html+='<div class="memory-card memory-note'+(un?'':' locked')+'"><span class="glyph">'+(un?n.glyph:'？')+'</span>'+
        '<div><h3>'+(un?n.title:'未解锁')+'</h3>'+
        (un?'<p class="quote">'+n.quote+'</p><p>'+n.desc+'</p>'
           :'<p>随剧情推进解锁'+(n.choiceOnly?'（藏在某个抉择里）':'')+'。</p>')+'</div></div>';
    });
  }
  body.innerHTML=html+'</div>';
  body.querySelectorAll('[data-chapter]').forEach(function(b){
    b.addEventListener('click',function(){
      var i=+b.dataset.chapter;
      $('galMemoryModal').classList.remove('show');
      started=true;$('galTitle').classList.add('hide');$('galTitleVideo').pause();
      $('galContinue').disabled=false;goScene(i);loadScene(i);
      toast('重温 · <b>'+CHAPTERS[i]+'</b>');
    });});
  body.querySelectorAll('[data-cg]').forEach(function(b){
    b.addEventListener('click',function(){
      var lb=$('galLightbox');
      lb.querySelector('img').src=b.dataset.cg;
      lb.querySelector('figcaption').textContent=b.dataset.cap;
      lb.classList.add('show');
    });});
}
function openMemory(tab){if(tab)memoryTab=tab;renderMemory();
  $('galMemoryModal').classList.add('show');}
document.querySelectorAll('.memory-tabs button').forEach(function(b){
  b.addEventListener('click',function(){memoryTab=b.dataset.mtab;renderMemory();});});
$('memoryClose').addEventListener('click',function(){$('galMemoryModal').classList.remove('show');});
$('galMemoryTitle').addEventListener('click',function(){openMemory('chapters');});
$('galMemoryBar').addEventListener('click',function(){closeMenu();openMemory('chapters');});
$('galEndingMemory').addEventListener('click',function(){
  $('galEndingModal').classList.remove('show');openMemory('endings');});
$('lightboxClose').addEventListener('click',function(){$('galLightbox').classList.remove('show');});
$('galLightbox').addEventListener('click',function(e){
  if(e.target===this)this.classList.remove('show');});

/* ===== 氛围配乐：WebAudio 合成（钢琴感旋律 + 海风底噪 + 电台轻噪），无外部音频 ===== */
var MOODS=['tense','daily','daily','daily','daily','heart','daily','daily',
  'tense','tense','heart','tense','daily','heart','heart','ending'];
var PROG={
  daily:{chords:[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]],beat:640,mel:[523.3,587.3,659.3,784,880],gain:.16},
  tense:{chords:[[220,261.6,329.6],[164.8,196,246.9],[146.8,174.6,220],[164.8,207.7,246.9]],beat:520,mel:[440,523.3,493.9,659.3],gain:.13},
  heart:{chords:[[174.6,220,261.6],[261.6,329.6,392],[146.8,220,293.7],[233.1,293.7,349.2]],beat:700,mel:[523.3,659.3,784,880,1046.5],gain:.17},
  ending:{chords:[[261.6,329.6,392],[196,246.9,392],[220,261.6,440],[174.6,220,349.2]],beat:600,mel:[659.3,784,880,1046.5,1318.5],gain:.18}};
var music={on:true,vol:.6,ctx:null,master:null,timer:null,step:0,mood:'daily',started:false};
try{var savedMusic=JSON.parse(localStorage.getItem('onair-music')||'null');
  if(savedMusic){music.on=savedMusic.on!==false;
    if(typeof savedMusic.vol==='number')music.vol=Math.max(0,Math.min(1,savedMusic.vol));}
}catch(err){}
function musicSave(){try{localStorage.setItem('onair-music',
  JSON.stringify({on:music.on,vol:music.vol}));}catch(err){}}
function musicUI(){
  var b=$('musicToggle');
  b.classList.toggle('off',!music.on);
  b.classList.toggle('playing',music.on&&music.started);
  b.setAttribute('aria-pressed',music.on);
  $('musicVol').value=Math.round(music.vol*100);
  var t=$('titleMusic');
  if(t){t.classList.toggle('off',!music.on);t.setAttribute('aria-pressed',music.on);}
}
function pianoNote(freq,when,vel,dur){
  var ctx=music.ctx,o1=ctx.createOscillator(),o2=ctx.createOscillator(),
      g=ctx.createGain(),f=ctx.createBiquadFilter();
  o1.type='triangle';o1.frequency.value=freq;
  o2.type='sine';o2.frequency.value=freq*2;
  var g2=ctx.createGain();g2.gain.value=.35;
  f.type='lowpass';f.frequency.value=2400;
  g.gain.setValueAtTime(0,when);
  g.gain.linearRampToValueAtTime(vel,when+.015);
  g.gain.exponentialRampToValueAtTime(.0001,when+(dur||2.4));
  o1.connect(f);o2.connect(g2);g2.connect(f);f.connect(g);g.connect(music.master);
  o1.start(when);o2.start(when);o1.stop(when+(dur||2.4)+.1);o2.stop(when+(dur||2.4)+.1);
}
function musicTick(){
  if(!music.ctx||!music.on)return;
  var p=PROG[music.mood],bar=Math.floor(music.step/4)%p.chords.length,
      chord=p.chords[bar],t=music.ctx.currentTime+.06,beatInBar=music.step%4;
  if(beatInBar===0)chord.forEach(function(fr,i){pianoNote(fr,t+i*.02,p.gain*.5,3.2);});
  if(beatInBar===2)pianoNote(chord[0]/2,t,p.gain*.42,2.6);
  if(Math.random()<.72){
    var mel=p.mel[Math.floor(Math.random()*p.mel.length)];
    pianoNote(mel,t+(Math.random()<.3?p.beat/2000:0),p.gain*(.55+Math.random()*.4),2.2);
  }
  music.step++;
  music.timer=setTimeout(musicTick,p.beat);
}
function musicStart(){
  if(music.started||!music.on)return;
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!music.ctx){
    music.ctx=new AC();
    var comp=music.ctx.createDynamicsCompressor();
    music.master=music.ctx.createGain();
    music.master.gain.value=music.vol*.9;
    music.master.connect(comp);comp.connect(music.ctx.destination);
    /* 海风 + 电台底噪：滤波噪声 */
    var len=music.ctx.sampleRate*2,buf=music.ctx.createBuffer(1,len,music.ctx.sampleRate),
        d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
    function noise(type,freq,gain,lfoHz,lfoDepth){
      var src=music.ctx.createBufferSource();src.buffer=buf;src.loop=true;
      var fl=music.ctx.createBiquadFilter();fl.type=type;fl.frequency.value=freq;
      var g=music.ctx.createGain();g.gain.value=gain;
      if(lfoHz){var lfo=music.ctx.createOscillator(),lg=music.ctx.createGain();
        lfo.frequency.value=lfoHz;lg.gain.value=lfoDepth;
        lfo.connect(lg);lg.connect(g.gain);lfo.start();}
      src.connect(fl);fl.connect(g);g.connect(music.master);src.start();
    }
    noise('lowpass',420,.020,.07,.012);      /* 海风 */
    noise('bandpass',1900,.0035,0,0);        /* 电台轻噪 */
  }
  if(music.ctx.state==='suspended')music.ctx.resume();
  music.started=true;clearTimeout(music.timer);musicTick();musicUI();
}
function musicStop(){
  clearTimeout(music.timer);
  if(music.ctx&&music.ctx.state==='running')music.ctx.suspend();
  music.started=false;musicUI();
}
function musicMood(scene){
  var m=MOODS[scene]||'daily';
  if(m!==music.mood){music.mood=m;music.step=0;}
}
$('musicToggle').addEventListener('click',function(){
  music.on=!music.on;musicSave();
  if(music.on){musicStart();toast('氛围配乐 <b>开</b>');}
  else{musicStop();toast('氛围配乐关');}
  musicUI();
});
$('musicVol').addEventListener('input',function(){
  music.vol=this.value/100;musicSave();
  if(music.master)music.master.gain.value=music.vol*.9;
});
document.addEventListener('pointerdown',function(){if(music.on)musicStart();},{once:true});
musicUI();

renderStats();lines=SCRIPT[0].slice();showLine();
})();
document.getElementById('titleMusic').addEventListener('click',function(){
  document.getElementById('musicToggle').click();
});
document.getElementById('titleSettings').addEventListener('click',function(){
  document.getElementById('galMenuBtn').click();
});
