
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
var CHAPTERS=['序章 · 红灯前十分钟','第一章 · 相遇','第二章 · 误会','第三章 · 距离一拳',
 '第四章 · 红笔与铅笔','第五章 · 听见自己','第六章 · 镜头那边的人','第七章 · 黑暗里站一会儿',
 '第八章 · 你的颜色','第九章 · 红灯','第十章 · 陈列','终章 · 双人出镜'];
function L(who,text,opt){var o={who:who,text:text};if(opt)for(var k in opt)o[k]=opt[k];return o;}
var SCRIPT=[
/* 0 序章 */
[L('旁白','红灯亮起前十分钟。窗外蝉鸣震天，演播室里冷气开得很足，只有主播台的灯是暖的。',{art:'assets/img-03.svg'}),
 L('Yuye','（开场白第七遍了。第七遍，还是卡在同一个地方。）'),
 L('沈砚','耳机里传来他的声音，很轻：「别在心里念了。念出来，我听着。」',{heart:true}),
 L('Yuye','……你怎么知道我在心里念。',{art:'assets/img-17.svg'}),
 L('沈砚','「你紧张的时候，嘴唇会动。导播间的监视器，看得一清二楚。」'),
 L('旁白','我下意识捂住嘴。耳机那头，他好像笑了一下，又很快忍住。'),
 L('沈砚','「还有十分钟。这一遍，我陪你过。」',{art:'assets/img-06.svg'}),
 L('旁白','一个星期前，我还不认识沈砚。那时候我以为，这扇门只能一个人推。')],
/* 1 相遇 */
[L('旁白','一个星期前，清晨六点四十。走廊的窗子开着，海风把窗帘吹得鼓起来，我抱着稿子，饿得胃疼。',{cg:'assets/img-05.svg',cgCap:'CG · 相遇 —— 热牛奶'}),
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
 L('旁白','傍晚下起雨，演播楼门口只剩一把透明伞。他撑着伞，伞面大半偏到我这边。',{cg:'assets/img-18.svg',cgCap:'CG · 雨伞 —— 偏向你那边'}),
 L('Yuye','沈砚，你肩膀全湿了。'),
 L('沈砚','「没事。」他把伞又往我这边挪了挪，「你的稿子，别湿。」',{heart:true,fx:{like:4}})],
/* 2 误会 */
[L('旁白','第二天，学姐公布出镜名单。主播位旁边，导播一栏写着：沈砚。',{art:'assets/img-04.svg'}),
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
 L('Yuye','（他笑起来的时候，眼镜后面的眼睛是弯的。那一刻我差点跑过头。）',{heart:true})],
/* 3 距离一拳 */
[L('沈砚','「贴太近了。」耳机里，他纠正我，「话筒距离，一拳。角度，四十五度。」',{art:'assets/img-07.svg'}),
 L('Yuye','这样？'),
 L('沈砚','「再退一点。……对。呼吸声留一点没关系，听众才知道你是活人。」',{art:'assets/img-09.svg'}),
 L('旁白','我笑了，差点笑出声进话筒。他在导播间，也轻轻笑了一声。'),
 L('Yuye','沈砚，你以前播的时候，也紧张吗？'),
 L('旁白','耳机里安静了两秒。久到我以为他摘了耳机。',{art:'assets/img-17.svg'}),
 L('沈砚','「紧张。所以我现在站在玻璃后面。」他说，「但你不一样。你紧张，还往前站。」',{fx:{voice:6},heart:true}),
 L('Yuye','（那一刻我忽然想：总有一天，我要把他也拉到玻璃前面来。）'),
 L('旁白','那晚他陪我对词，一支话筒，两个人凑得很近。他的声音低低的，像怕惊动什么。',{cg:'assets/img-20.svg',cgCap:'CG · 一支话筒 —— 两个人'}),
 L('沈砚','「这一句，我们一起念。」他说，「你数拍子，我跟你。」',{heart:true,fx:{like:4}})],
/* 4 深夜改稿 */
[L('旁白','出镜前三天，深夜十一点。稿子改到第三遍，我的红笔没水了。',{art:'assets/img-08.svg'}),
 L('旁白','翻到最后一页，我愣住了——页边有一行铅笔字，写得很轻，像怕打扰谁。'),
 L('Yuye','「这句停顿再长一点，感情自己会出来。」……这是谁写的？'),
 L('沈砚','门被推开，他端着两杯热水进来：「我写的。用铅笔，是怕你介意。」',{cg:'assets/img-15.svg',cgCap:'CG · 深夜排练 —— 红笔与铅笔'}),
 L('Yuye','介意什么？'),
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
   {t:'不吵他，悄悄把他那份流程表做完',sub:'勇气 +8 · 心动 +6',fx:{brave:8,like:6},reply:[
     L('旁白','流程表最后一格，我画了个小太阳。画完才觉得幼稚，想擦，又舍不得。',{art:'assets/img-08.svg'}),
     L('沈砚','第二天他盯着那个小太阳看了很久，什么都没说。只是那天的流程表，他留下了，没扔。',{heart:true})]}]}}],
/* 5 听见自己 */
[L('学姐','「别听自己像不像别人。」学姐摘下耳机，「听听，你这句到底想说给谁。」',{art:'assets/img-09.svg'}),
 L('旁白','回放里，我的声音一格格亮起来。太响是喊，太轻是躲。'),
 L('沈砚','「停。」他按下暂停，「这一句，你念的时候，在想什么？」',{art:'assets/img-04.svg'}),
 L('Yuye','……在想，坐在电视机前的人，会不会听完。'),
 L('沈砚','「那就对了。」他把音量推子推到刚刚好的位置，「你的声音里，有人。」',{fx:{voice:6}}),
 L('旁白','他把耳机摘下来，分了一只给我。线不够长，我们只好把头凑得很近，近到能听见彼此的呼吸。',{cg:'assets/img-21.svg',cgCap:'CG · 耳机分一半',heart:true}),
 L('沈砚','「听。这一句的气口，留得刚刚好。」他的声音就在耳边，混着电流的沙沙声。'),
 L('Yuye','沈砚，你的声音呢？我想听你念一遍开场白。'),
 L('旁白','他握着推子的手，停住了。指尖，几不可察地抖了一下。',{art:'assets/img-04.svg'}),
 L('沈砚','「……以后吧。」他别开脸，「等你播完。」',{heart:true}),
 L('Yuye','（以后。好，这个“以后”，我记下了。）')],
/* 6 镜头那边 */
[L('旁白','彩排日。镜头对准我，云台后面，是扛着摄像机的沈砚。',{art:'assets/img-10.svg'}),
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
 L('沈砚','他望着海面，过了很久，轻轻「嗯」了一声。晚风把那一声，吹得很远。',{heart:true,fx:{like:4}})],
/* 6.5 晚风天台（并入第六章末尾播放） */
/* 7 黑暗 */
[L('旁白','正式播出前一晚，演播室停电检修。整栋楼，只剩应急灯的红光。',{art:'assets/img-11.svg'}),
 L('Yuye','（黑暗里站着，心跳声大得吓人。明天，真的能行吗……）'),
 L('沈砚','身后传来脚步声。是他，拿着手电，却没有打开：「怕黑？」'),
 L('Yuye','怕明天。',{art:'assets/img-20.svg'}),
 L('沈砚','「那就站一会儿。」他在我旁边站定，肩膀离我一拳远，「灯亮之前，先站稳。」'),
 L('旁白','按住按钮，别松手。让光，一点一点亮起来——就像他陪我站的这一会儿。'),
 L('Yuye','沈砚，如果明天我又卡壳……',{art:'assets/img-17.svg'}),
 L('沈砚','「那我就把这一段剪掉。」他说得理所当然，「导播存在的意义，就是兜底。」',{fx:{brave:6},heart:true}),
 L('Yuye','（兜底。这个词，怎么比任何情话都好听。）')],
/* 8 声线颜色 */
[L('旁白','播出日清晨。化妆间镜子前，我盯着自己，像盯着一个陌生人。',{art:'assets/img-12.svg'}),
 L('学姐','「最后一条，」学姐说，「别想技巧了。想想，你的声音，是什么颜色。」'),
 L('沈砚','耳机里，他提前上线了：「选你自己的。别选别人期待的。」',{art:'assets/img-04.svg'}),
 {choice:{id:'c5',q:'你的声音，是什么颜色——',options:[
   {t:'石榴红。热烈，像第一次心跳',sub:'勇气 +8 · 声线 +6',fx:{brave:8,voice:6},reply:[
     L('沈砚','「石榴红。」他低笑，「嗯，很你。藏都藏不住。」',{heart:true})]},
   {t:'深海蓝。沉稳，像他站在玻璃后面',sub:'心动 +8 · 声线 +6',fx:{like:8,voice:6},reply:[
     L('沈砚','耳机里静了一瞬：「……学我？」他声音放得更轻，「那我得站稳了，不能让你学跑偏。」',{heart:true})]},
   {t:'鼠尾草。清新，像清晨的走廊',sub:'声线 +10 · 心动 +4',fx:{voice:10,like:4},reply:[
     L('沈砚','「清晨的走廊。」他说，「我记得。那杯牛奶，你喝完了。」',{heart:true})]}]}},
 L('旁白','我深吸一口气，推开演播室的门。主播台、话筒、红灯——都在等我。',{art:'assets/img-06.svg'})],
/* 9 红灯 */
[L('旁白','倒计时十秒。耳机里，沈砚的声音比平时更稳，稳得像故意练过。',{art:'assets/img-17.svg'}),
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
 L('沈砚','耳机里，最后传来他压得极低的一句：「……一条过。」')],
/* 10 陈列 */
[L('学姐','「卡！」学姐停了两秒，「刚才那条，我留下了。正式版。」',{art:'assets/img-14.svg'}),
 L('旁白','演播室里掌声响起来。我坐在主播台后，腿软得站不起来，只会傻笑。'),
 L('旁白','回放的画面一格格陈列：出镜、声音、影像。每一格，都是这一星期的证据。'),
 L('Yuye','（而每一格的角落里，都有一个人。递牛奶的人，改铅笔字的人，兜底的人。）',{art:'assets/img-08.svg'}),
 L('沈砚','他从导播间走出来，手里拿着流程表。最后一格，小太阳旁边，多了一行字。'),
 L('Yuye','那行字是——「我们」。不是铅笔。是红笔，写得端端正正。',{heart:true}),
 L('沈砚','「这次不用铅笔了。」他说，「擦不掉的。」',{art:'assets/img-24.svg'}),
 L('旁白','我冲进导播间，跟他击了个掌。红灯还亮着，像在替我们鼓掌。',{cg:'assets/img-24.svg',cgCap:'CG · 击掌 —— 一条过'}),
 L('Yuye','沈砚！一条过！'),
 L('沈砚','他笑着，手掌还停在半空：「嗯。一条过。」',{heart:true,fx:{like:4}})],
/* 11 终章 */
[L('旁白','一周后，校园新闻改版。学姐把新流程表拍在桌上：「双人出镜，你俩。」',{cg:'assets/img-02.svg',cgCap:'CG · 双人出镜 —— 这次换我看着你'}),
 L('沈砚','他愣在原地：「我……不出镜的。」'),
 L('Yuye','这次换我看着你。我把一杯热牛奶推到他面前：「喝了再练。空腹念稿，气息会飘。」'),
 L('旁白','他盯着那杯牛奶，耳朵一点点红透。半晌，他笑了，笑得像个少年。',{art:'assets/img-05.svg',heart:true}),
 L('沈砚','「……你学坏了。」他接过牛奶，「好。陪你站到玻璃前面。」'),
 L('旁白','第二天清晨，我们骑车去海边。太阳刚从港口升起来，红得像一盏小小的灯。',{cg:'assets/img-23.svg',cgCap:'CG · 海边清晨 —— 这次换你带路'}),
 L('沈砚','「这次换你带路。」他说，「我跟你。」',{heart:true,fx:{like:4}}),
 L('Yuye','我是 Yuye。他是沈砚。这个夏天还没结束，下一次开口——我们一起。')]
];
var ENDINGS=[
 {test:function(s){return s.like>=56&&s.voice>=34;},tag:'结局 A · 双人出镜',title:'这次，换我看着你',img:'assets/img-24.svg',
  text:'双人节目定档那天，沈砚坐在你旁边，手还是有点抖。你在桌下轻轻碰了碰他的手背，他深吸一口气，开口了——声音稳得像练过一千遍。红灯亮起，两个人，一条过。有些心动不用说出口，它藏在热牛奶、铅笔字，和每一次“我看着你”里。'},
 {test:function(s){return s.voice>=50||s.brave>=52;},tag:'结局 B · 各自成长',title:'顶峰再见',img:'assets/img-23.svg',
  text:'你成了校园新闻的固定主播，沈砚去了省台实习做导播。临走那天他把流程表留给你，小太阳还在。你们约好：一个站到更大的镜头前，一个坐到更大的导播间——顶峰再见，谁也不许掉队。'},
 {test:function(s){return s.like>=46;},tag:'结局 C · 错过',title:'牛奶凉了',img:'assets/img-18.svg',
  text:'播出很成功，可那句“有话跟你说”，你到底没说出口。后来走廊里再遇见，他还是递给你一杯热牛奶，你还是只说了谢谢。有些话不说，不是不重要——是太重要，怕一开口，就回不去了。'},
 {test:function(){return true;},tag:'结局 D · 再练一遍',title:'灯灭了，门还留着缝',img:'assets/img-11.svg',
  text:'这一条没过，但没人笑你。沈砚把回放标好时间点，陪你一格一格看：「明天同一时间，我还在导播间。」演播室的门，永远给愿意再来的人留一条缝——也给愿意陪你的人，留一个位置。'}
];
var stats={voice:20,brave:20,like:20};
var answered={},started=false,typing=false,fullText='',typeTimer=null,autoTimer=null;
var auto=false,fast=false,saves=[null,null,null],curScene=0,lines=[],pos=0,suppressSync=false;

function renderStats(){
  $('gvVoice').textContent=stats.voice;$('gvBrave').textContent=stats.brave;$('gvLike').textContent=stats.like;
  $('gfVoice').style.width=Math.min(100,stats.voice)+'%';
  $('gfBrave').style.width=Math.min(100,stats.brave)+'%';
  $('gfLike').style.width=Math.min(100,stats.like)+'%';
}
var toastTimer=null;
function toast(html){var t=$('galToast');t.innerHTML=html;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show');},2200);}
function plain(html){var d=document.createElement('div');d.innerHTML=html;return d.textContent;}
function maxScroll(){return document.documentElement.scrollHeight-window.innerHeight;}
function goScene(i){i=Math.max(0,Math.min(11,i));
  window.scrollTo({top:maxScroll()*i/11,behavior:reduced?'auto':'smooth'});}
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
function loadScene(i,keepPos){
  curScene=i;lines=SCRIPT[i].slice();pos=keepPos||0;
  artState.force=true;artState.lastPos=-1;
  if(started)showChapter(i);
  showLine();
}
var cgToken=0;
function showCG(src,cap){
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
  clearInterval(typeTimer);clearTimeout(autoTimer);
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
  typeTimer=setInterval(function(){k++;el.textContent=text.slice(0,k);
    if(k>=text.length)finishType();},30);
}
function finishType(){
  clearInterval(typeTimer);typing=false;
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
  if(curScene>=11){showEnding();return;}
  goScene(curScene+1);
  /* 滚动同步会 loadScene；若用户未滚动（同幕），兜底 */
  setTimeout(function(){if(curScene<11&&pos>=lines.length-1&&started){
    var n=parseInt($('chapNow').textContent,10)-1;
    if(n===curScene)loadScene(curScene+1);}},900);
}
function updateSprites(who,hasCg){
  var box=$('duoSprites');if(!box)return;
  box.classList.toggle('show',started&&!hasCg);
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
      answered[c.id]=true;applyFx(o.fx);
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
  if(window.__preloadSceneArt)window.__preloadSceneArt(Math.min(11,n+1));
  if(started)loadScene(n);else curScene=n;
}
new MutationObserver(syncScene).observe(chapEl,{childList:true,characterData:true,subtree:true});

/* 视频：压缩版（约400K）+ poster 先行 + 懒加载 + 同一时间只播一段 + 离屏/切后台暂停。
   卡顿只靠这些解决，动画与模糊不让步；移动端同样播幕内视频。 */
var saveData=!!(navigator.connection&&navigator.connection.saveData);
var titleVideo=$('galTitleVideo');
function playVideo(v){if(!v||reduced||document.hidden)return;
  var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}
function titleVisible(){return !$('galTitle').classList.contains('hide');}
if(reduced||saveData){titleVideo.removeAttribute('src');titleVideo.load();}
else{
  if(titleVideo.readyState>=2)playVideo(titleVideo);
  else titleVideo.addEventListener('canplay',function(){
    if(titleVisible())playVideo(titleVideo);},{once:true});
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
  [[7,'__VIDEO_2__','assets/img-26.svg'],
   [11,'__VIDEO_3__','assets/img-27.svg']].forEach(function(pair){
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
  stats={voice:20,brave:20,like:20};answered={};started=true;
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
  started=true;$('galTitle').classList.add('hide');$('galTitleVideo').pause();showLine();});
$('galHow').addEventListener('click',function(){$('galHowModal').classList.add('show');});
var charsBtn=$('galChars');
if(charsBtn)charsBtn.addEventListener('click',function(){$('galCharsModal').classList.add('show');});
$('galMenuBtn').addEventListener('click',function(){
  document.querySelectorAll('video.gal-video').forEach(function(v){v.pause();});
  $('galTitle').classList.remove('hide');
  if(!saveData)playVideo(titleVideo);});
$('galToTitle').addEventListener('click',function(){
  $('galEndingModal').classList.remove('show');$('galMenuBtn').click();});
document.querySelectorAll('[data-galclose]').forEach(function(b){
  b.addEventListener('click',function(){$(b.dataset.galclose).classList.remove('show');});});

$('galDialog').addEventListener('animationend',function(e){
  if(e.animationName==='dialogIn')e.target.style.animation='none';});
$('galDialog').addEventListener('click',advance);
$('galCG').addEventListener('click',advance);
document.addEventListener('keydown',function(e){
  if((e.code==='Space'||e.code==='Enter')&&started&&$('galTitle').classList.contains('hide')
     &&!document.querySelector('.galModal.show')&&!$('galChoices').classList.contains('show')
     &&!(e.target&&e.target.closest&&e.target.closest('button,input'))){
    e.preventDefault();advance();
  }
});
$('galBack').addEventListener('click',function(){
  clearTimeout(autoTimer);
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
$('galSave').addEventListener('click',function(){renderSlots();$('galSaveModal').classList.add('show');});
renderStats();lines=SCRIPT[0].slice();showLine();
})();
