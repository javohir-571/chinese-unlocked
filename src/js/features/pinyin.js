/* ===== Pinyin typing in Notes and the Translator (for devices without a Chinese keyboard) =====
   A "拼" button in the note editor (and in the Translator while the text to translate is Chinese) opens a small bar under the top bar: type pinyin (no tones needed, v = ü),
   pick a character or word, and it goes into the note where the cursor was. Space picks the first choice, 1-9 pick by
   number, Enter adds the letters as they are; with nothing typed, Backspace / Enter / punctuation act on the note itself.
   Choices come from the app's own data: the HSK words (WORDS, most common first) and the character dictionary
   (data/db.bin, the same file the character pages use). A word longer than what fits is split: "woaini" offers 我 first,
   then continues with "aini".
   A web page cannot see which keyboards are installed. So the button is shown until this device is seen typing Chinese
   characters with its own keyboard (anywhere in the app); from then on it stays hidden on this device ('zh-ime' = '1').
   Chinese as the browser's first language also counts as having a Chinese keyboard. */
(function () {
  S2('py_btn', 'Type Chinese with pinyin', 'Печатать иероглифы через пиньинь');
  S2('py_ph', 'Type pinyin, e.g. nihao', 'Введите пиньинь, например nihao');
  S2('py_none', 'No characters for this pinyin', 'Нет иероглифов для этого пиньиня');
  S2('py_load', 'Loading…', 'Загрузка…');
  S2('py_tip', 'Tap a character to add it. Space picks the first one.', 'Нажмите на иероглиф, чтобы добавить его. Пробел выбирает первый.');
  S2('py_close', 'Close pinyin typing', 'Закрыть ввод пиньинем');

  var HAN = /[㐀-鿿豈-﫿]/;
  function hasIme() {
    try { if (localStorage.getItem('zh-ime') === '1') return true; } catch (e) {}
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^zh/i.test(l);
  }
  /* the learner typed Chinese with their own keyboard (pasting does not count; the app's own inserts are not "trusted") */
  function sawIme() { try { localStorage.setItem('zh-ime', '1'); } catch (e) {} paintBtn(); }
  document.addEventListener('compositionend', function (e) { if (e.isTrusted && e.data && HAN.test(e.data)) sawIme(); }, true);
  document.addEventListener('input', function (e) {
    if (!e.isTrusted || !e.data || !HAN.test(e.data)) return;
    if (e.inputType === 'insertText' || e.inputType === 'insertCompositionText' || e.inputType === 'insertReplacementText') sawIme();
  }, true);

  /* ---------- the dictionary ---------- */
  /* characters from most to least common in the app's example sentences (worked out once from data/ex.bin) */
  var FREQ = '他很的这了我个一有是在请们要子不你学大天多人好上里家去下来生会到公作得欢工看想新喜孩件书地她车老点都吃中机水对高事电用动国手说时出年明开师北间发今名司问小着意成气语校么面房京儿以题习力法重起话自做没行方汉把可心服三给饭别过走本比果能经路字打种买两长快条十市店雨住同太什外后前物友场每吗衣妈文钱体活理加道进和门品医写业花口难常节喝现期定朋分运办城见需于晚只关安吧考情赛热保度感样头为爱张球通桌实回信放菜听员色商西己影知东早便身试产合等病位价兴次周日相交参消美边山少就结努计课歌画收部火思空些息网园亮乐包帮坐音客读五月游已错照议被全量格谢班忙从受当海队民风助入务座最数目平流杯带步然词解提飞正教表片化茶视院药记树真还故主代规观二声特台漂先向划冷那女玩穿变传认站功强金几脑白票图单假费贵跑旅让报春处取利也睡近足笑清干应区科八觉末告慢护静注光完原号系哪展农失建离猫怎馆料警制爸苹奶眼红冬阳健复决环持察资食候第往如首论任星所疼坏调总者转温广研器岁再共答查历河演程景质设块百远祝箱选轻久夜验性误唱准备求适古内证此排修床米休忘楼停爷康练接越伤亲造宜超室汽绩才精容速管由反究专线念立领六酒零找累辆讲怕差户改剧之奖午始因支笔迎灯母切确示无严预餐识送检遇各言邮紧吸效优深推导牌救男士洗旧纸香害更礼境技术章整象指困密软录四诉望迟黑季育级鲜直顾而句留约按压联模创集雪元拿双马满趣简彩银短福份使众责项式争职油达厂装形租谁哥夏墙担其换典草南算像初窗低随险顺类充政偷婚净又易幸戴桥父降续细标富货招型款灾咖啡昨卖千戏铁冰封街养举断激免案材命套味待存测七码夫舒跟冒鞋楚除响据极急升篇增止引况及采谈守律宝村缺订未限源涨称叫鱼必落愿倒船付至减互态勇评军闹布具签统组痛义幕王姐牛跳万甜瓶闻终史刻坚糖毛维暖纪围印杂烟负输苦英土战汇承团补狗九绿卡聪凉突毕社将讨例艺基血训散播序列销幅账率配损蛋弟非肉懂但朵秋居刚破束世界遍根该叶许够则连梦敢遵危丰败汤官背途赶乡神府靠益置素防显左李聊惯尝顶普染堵键尽底积烈乱辣填群治投湿势属曲钟鸡舞踢刷牙骑哭较乎宽段拍皮怀虑否访购盒退抽惊针袋登青营赞财独石状闭延罚轮毒旁椅半层介颜睛爬鸟梯烧脸脚扫盘奇借熊角屋云际址疑肥熟批鼓获博值克垃圾烦折培拜售默泪钥匙滑占盖善良迷架赏施余渐依疗智含弱冲致似胜协版粉览策启您裤蕉饮择济板蓝沙黄仅奋童镜厚抱挂族聘呼操耐盐乘钢琴隔遗诗珍摄暗圆木秘局征贴繁摆藏编碗裙怪或吹概页林俩敏判即励志醒供挥省松汗巧掉亚谊伙航巴弯洞与犯频厅均络吵硬构权描述握临掌伴固湖移抓库屏域灰氛劳毫潮透露击融恰糕饺它右泳耳胖摔丢棵斤距弃继浪尊厉绝赚拉诚聚饼纯股塑暑绳替献范括挑卷追棋沉避摇稳齐缩令拥挤扇捐违迹庄额炎岸异夺妹绍姓瓜腿饿且卫帽另绕释并何竟仍忽漫著禁陪擦酸寄刀扰咳胸堂递微寒植弹偶姑庆晨熬骗阻燃促尺斗俗妇豆玉阶陆虫薄胃纷曾碰享疾询沿搜驾驶诊索册锅池舍闲华艰荣赠武拖暴姥鼠亏兵迫悲匆爆障碍粘夸托脆遭田野奏射旬赖混羊篮虽晴刮啊伞嘴筷邻附搬脏顿污恐愉惜歉仔忆秀赢龄辛丽葡萄洲冠穷抄翻桶江虎稍归娘颗烤鸭棒震氧席委币载刺缓阵尾沟筑寻炒躲咬忍煮龙伸糟辑犹柔灵扣剪州朝尚寸燥雷宫胶逃泥液端铜监灭妻姨叔渴匹宾扬锻炼矮般羽厨剩猜估肯既暂邀申符竞授肚死脱帅扔裹拾麻孙泼粗嗽咸巾抬劲庭悠蜂蜜枕郊欣籍玫瑰革婆撞召扮粮淡浓盆摸扩塞秩逐呀抢哎控绪媒旦宣佳私恋玻璃乙炸挡拆漏赔栋衡肃润返宿裁胆敬眠吓稼仿删悄惠档膀凭浏番勤胡虚叉哈恶闪摩肠偿储畅愁碳镇旱洪抵抗绘辅稿罪略洁孤焦酱麦纠核探妙凡坡峰壁港仪欲舅辈娃祖患症晕臂寿喷珠朗撑拐亡淹拔渡幻径淘杀雄鉴噪倾搭陷隐滴添截捷予呢希阴躺阿澡须竹兄泉挺鼻汁森倍悔拒础肤副弄硕阅德乒乓傅懒幽骄傲织趟洋艳敲吉喊飘肩胳膊携慰贡措蝴蝶猪企梁腰烫雾骤厘殊窄矩晒圈捡搞派碎拼锁骂仓伍纽魅蹈矛盾甲舌扶慧肌骨蔬兔豫践诸桃拨耗孝倡蛇怜酷壮扎蘑菇眉崇旗援赋笼跌皇柴戒罐宇踩稻宴婴娶蚊疲链枝督剑淋瞧歇挖箭呆狠牢榜喂丈铅瘦衬衫啤饱矿咱勺却尤甚永谅厌悉允详译贺逛戚笨脾貌羡慕羞恼柿膏袜尔厕秒嗯氏馒怨奈恢辞漠县敌映贝郎幼腐猴亿巨浅趋彻迅综某傻滚欠醉唉唯谎析执伟威胁疯狂憾触欧彼荐娱恭乏咨插臭堆届税劝冻催摘寓饰吨姿谨慎陌祸卧齿宠逻擅哲嘉厦糊佛紫铃洒泛碌翅厢橘斜浇梨茄喻傍柜昆夕押橡浆挣丑哦谓缝狮辫脖肺喉咙残贷蓄愤怒忧挫嘲虹岛沃钓妆祥岗兼刊趁攻仗惩妨贸械寂寞惧盼佩讶帝腔尘椒狼壶筒坛馈弥巩谦朴勉顽刹艘壤胞菌讯誉醋烂粽薯媳徒姻嫁肿痒疫衰肝颈椎嗓孕饥绒棉披浴薪券奔蹲跪闯扑抛迈扭捧拦夹砍割俱塔煤殖鲨菊梅株棕臣履审拟汰尴尬屈豪恨嫌轨凌瞬昂崭颖杰阔筹叙廊宅脂肪贯循旋抑欺逼涵晰庞宏遥匀枯罕盲诺纳惑潜筛撤逗睁吐吞耽掏捉吊瓷劣丧泡浮撒涌晾埋贫裕奉谐侧垂横竖尖栏棍枪串粒砖井渔捕牵呈跃涉踪帆叹央渠嘿哇啦嘛铺踏歪粥盛仰钻覆诞痕辩宁凶孔帘泣氢旺沛嫩撕跤赴哨鸽芽叠塘盏啃鹤袖殿栽皱帖宙蘸宵祭堡尿滩惫杭蚂蚁磕陡牡丹溜淇摊搅拌痰帐篷唐泄蜡烛杆峡尼苏废柱镯';
  function norm(p) { return String(p || '').toLowerCase().normalize('NFD').replace(/ü/g, 'v').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v').replace(/[^a-z]/g, ''); }
  var EX = null, PRE = null, LOADING = null;   /* EX: key -> [[text, rank]]; PRE: [[key, text, rank]] words for "starts with" */
  function add(k, t, r) { if (!k) return; var a = EX[k] || (EX[k] = []); for (var i = 0; i < a.length; i++) if (a[i][0] === t) { if (r < a[i][1]) a[i][1] = r; return; } a.push([t, r]); }
  function unz(src) {
    return fetch(src).then(function (r) { if (!r.ok) throw new Error('load'); return r.arrayBuffer(); })
      .then(function (b) { return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); }).then(JSON.parse);
  }
  function load() {
    if (LOADING) return LOADING;
    EX = {}; PRE = [];
    var crank = {}, rank = 0, fr = {};
    for (var f = 0; f < FREQ.length; f++) fr[FREQ[f]] = f;
    Object.keys(typeof WORDS !== 'undefined' ? WORDS : {}).forEach(function (w) {
      var e = WORDS[w]; rank++;
      String((e && e[1]) || '').split(/[,;\/]/).forEach(function (p) {
        var k = norm(p); if (!k) return;
        add(k, w, rank); if (w.length > 1) PRE.push([k, w, rank]);
      });
      for (var i = 0; i < w.length; i++) if (!(w[i] in crank)) crank[w[i]] = rank;
    });
    /* common phrases from the lessons (你好, 谢谢你 …), after the HSK words */
    if (typeof LPY === 'object') Object.keys(LPY).forEach(function (w) { if (w.length > 1 && w.length < 5) { var k = norm(LPY[w]); add(k, w, 6000 + rank); PRE.push([k, w, 6000 + rank]); rank++; } });
    function chRank(c, n) { return c in fr ? fr[c] : c in crank ? 2000 + crank[c] : 100000 + n; }
    var src = typeof DBZ === 'string' && /^data\//.test(DBZ) ? DBZ : 'data/db.bin';
    LOADING = unz(src).then(function (DB) {
      var n = 0;
      Object.keys(DB).forEach(function (c) {
        n++; var p = DB[c] && DB[c][0]; if (!p) return;
        var r = chRank(c, n);
        p.split(',').forEach(function (x) { add(norm(x), c, r); });
      });
    }).catch(function () {}).then(function () {
      Object.keys(EX).forEach(function (k) { EX[k].sort(function (a, b) { return a[1] - b[1]; }); });
      PRE.sort(function (a, b) { return a[2] - b[2]; });
    });
    return LOADING;
  }
  /* choices for what was typed: [text, letters used] */
  function choices(q) {
    var out = [], seen = {};
    function put(t, n) { var id = t + '|' + n; if (seen[id]) return; seen[id] = 1; out.push([t, n]); }
    /* exact matches and longer words starting with it, mixed by how common they are (a longer word counts a bit less) */
    /* when what was typed is already a whole syllable (ta, ni), its characters come before longer words (太阳, 牛奶) */
    var mix = (EX[q] || []).map(function (x) { return [x[0], x[1]]; }), c = 0;
    var syl = mix.some(function (x) { return x[0].length === 1; }), pen = syl ? 3000 : 500;
    for (var i = 0; i < PRE.length && c < 24; i++) if (PRE[i][0].length > q.length && PRE[i][0].indexOf(q) === 0) { mix.push([PRE[i][1], PRE[i][2] + pen]); c++; }
    mix.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (x) { put(x[0], q.length); });
    for (var L = q.length - 1; L > 0; L--) {   /* the longest start that is a syllable or word: "woaini" -> 我 (wo) */
      var a = EX[q.slice(0, L)]; if (a) { a.slice(0, 40).forEach(function (x) { put(x[0], L); }); break; }
    }
    return out.slice(0, 80);
  }

  /* ---------- the pinyin bar: one for the note editor, one for the Translator ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.pybtn{flex:none;height:40px;min-width:40px;padding:0 10px;display:flex;align-items:center;justify-content:center;gap:4px;font:inherit;font-size:14px;font-weight:800;color:var(--ink);background:var(--surface);border:1.5px solid var(--line);border-radius:14px;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.pybtn b{font-family:var(--serif);font-size:18px;color:var(--seal)}.pybtn.on{background:var(--seal);border-color:var(--seal);color:#fff}.pybtn.on b{color:#fff}' +
    '.pybar{flex:none;padding:8px max(14px,calc(50% - 300px)) 10px;background:var(--bg);border-bottom:1px solid var(--line)}' +
    '.pyrow{display:flex;gap:8px;align-items:center}' +
    '.pyin{flex:1;min-width:0;height:42px;padding:0 14px;font:inherit;font-size:17px;font-weight:600;letter-spacing:.02em;color:var(--ink);background:var(--surface);border:1.5px solid var(--line);border-radius:14px;outline:0}.pyin:focus{border-color:var(--seal)}' +
    '.pyx{flex:none;width:42px;height:42px;font:inherit;font-size:22px;line-height:1;color:var(--muted);background:none;border:0;cursor:pointer}' +
    '.pyc{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;max-height:98px;overflow-y:auto;-webkit-overflow-scrolling:touch}' +
    '.pyc button{position:relative;min-width:44px;height:44px;padding:0 10px;font-family:var(--serif);font-size:22px;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:12px;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.pyc button:first-child{border-color:var(--seal);box-shadow:0 0 0 1px var(--seal) inset}.pyc button:active{transform:scale(.95)}' +
    '.pyc button i{position:absolute;top:2px;left:4px;font:600 10px/1 var(--sans);font-style:normal;color:var(--muted)}' +
    '.pyc .pyn{font:13px/1.4 var(--sans);color:var(--muted);padding:4px 2px}' +
    '@media (min-width:1024px){.pybar{padding-left:max(24px,calc(50% - 480px));padding-right:max(24px,calc(50% - 480px))}.pyc{max-height:150px}}';
  document.head.appendChild(css);
  /* in the Translator the bar sits inside the white box */
  css.textContent += '.pybar.pyin-tr{padding:8px 0 4px;margin-top:8px;background:none;border-bottom:0;border-top:1px solid var(--line)}@media (min-width:1024px){.pybar.pyin-tr{padding-left:0;padding-right:0}}';
  var PAINT = [];   /* every bar's "show / hide the button" painter */
  function paintBtn() { PAINT.forEach(function (f) { f(); }); }
  /* ta = the text box to type into; o.place(btn, bar) puts them on the page; o.ok() = may the button show; o.enter() = Enter with nothing typed */
  function attach(ta, o) {
    var btn = mk('button', 'pybtn'); btn.type = 'button'; btn.innerHTML = '<b>拼</b><span>Pinyin</span>';
    var bar = mk('div', 'pybar' + (o.cls ? ' ' + o.cls : '')), row = mk('div', 'pyrow'), inp = document.createElement('input'), x = mk('button', 'pyx', '×'), list = mk('div', 'pyc');
    inp.className = 'pyin'; inp.type = 'text'; inp.lang = 'en';
    ['autocomplete', 'autocorrect', 'autocapitalize'].forEach(function (a) { inp.setAttribute(a, 'off'); }); inp.spellcheck = false; inp.setAttribute('enterkeyhint', o.enter ? 'go' : 'done');
    x.type = 'button'; row.append(inp, x); bar.append(row, list); bar.hidden = true;
    o.place(btn, bar);

    var sel = [0, 0];   /* where the text box's cursor was */
    function keepSel() { sel = [ta.selectionStart || 0, ta.selectionEnd || 0]; }
    ta.addEventListener('select', keepSel); ta.addEventListener('keyup', keepSel); ta.addEventListener('mouseup', keepSel); ta.addEventListener('blur', keepSel); ta.addEventListener('input', keepSel); ta.addEventListener('touchend', function () { setTimeout(keepSel, 0); });

    function put(text) {
      var a = Math.min(sel[0], ta.value.length), b = Math.min(sel[1], ta.value.length);
      ta.setRangeText(text, a, b, 'end'); sel = [a + text.length, a + text.length];
      ta.dispatchEvent(new Event('input', { bubbles: true }));   /* the editor saves the draft on input */
    }
    function backspace() {
      var a = Math.min(sel[0], ta.value.length), b = Math.min(sel[1], ta.value.length);
      if (a === b) { if (!a) return; var s = a - 1, c = ta.value.charCodeAt(s); if (c >= 0xdc00 && c <= 0xdfff && s > 0) s--; a = s; }
      ta.setRangeText('', a, b, 'end'); sel = [a, a]; ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
    var PUNCT = { ',': '，', '.': '。', '?': '？', '!': '！', ':': '：', ';': '；', '(': '（', ')': '）', '"': '“', '\\': '、', '<': '《', '>': '》', '~': '～' };
    var cur = [];
    function paint() {
      list.textContent = '';
      var q = norm(inp.value);
      if (!q) { list.appendChild(mk('div', 'pyn', t2('py_tip'))); cur = []; return; }
      if (!LOADING) load();
      cur = choices(q);
      if (!cur.length) { list.appendChild(mk('div', 'pyn', t2(EX && Object.keys(EX).length ? 'py_none' : 'py_load'))); return; }
      cur.forEach(function (c, i) {
        var b = mk('button'); b.type = 'button'; b.lang = 'zh';
        if (i < 9) b.appendChild(mk('i', '', String(i + 1)));
        b.appendChild(document.createTextNode(c[0]));
        b.addEventListener('pointerdown', function (e) { e.preventDefault(); });   /* keep the phone keyboard open */
        b.addEventListener('click', function () { pick(i); });
        list.appendChild(b);
      });
      list.scrollTop = 0;
    }
    function pick(i) {
      var c = cur[i]; if (!c) return;
      put(c[0]);
      var letters = inp.value.replace(/[^a-zA-ZüÜ]/g, ''), used = 0, k = 0;
      while (k < letters.length && used < c[1]) { used += norm(letters[k]).length; k++; }   /* drop the letters this choice used */
      inp.value = letters.slice(k); paint(); try { inp.focus(); } catch (e) {}
    }
    /* typing in the pinyin box: letters build the pinyin; anything else is a command */
    inp.addEventListener('input', function () {
      var v = inp.value, letters = '';
      for (var i = 0; i < v.length; i++) {
        var ch = v[i];
        if (/[a-zA-ZüÜ']/.test(ch)) { if (ch !== "'") letters += ch; continue; }
        inp.value = letters;
        if (ch === ' ') { if (norm(letters)) { paint(); if (cur.length) { pick(0); letters = inp.value; } } else put(' '); }
        else if (/[1-9]/.test(ch) && norm(letters)) { paint(); if (cur[+ch - 1]) { pick(+ch - 1); letters = inp.value; } }
        else {   /* punctuation or another sign: first finish the pinyin with the first choices, then add the sign */
          for (var t = 0; t < 12 && norm(letters); t++) { inp.value = letters; paint(); if (!cur.length) break; pick(0); letters = inp.value; }
          if (norm(letters)) { put(letters); letters = ''; }
          put(PUNCT[ch] || ch);
        }
      }
      inp.value = letters; paint();
    });
    inp.addEventListener('keydown', function (e) {
      if (e.isComposing) return;
      if (e.key === 'Enter') { e.preventDefault(); if (inp.value) { put(inp.value); inp.value = ''; paint(); } else if (o.enter) o.enter(); else put('\n'); }
      else if (e.key === 'Backspace' && !inp.value) { e.preventDefault(); backspace(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    function open() {
      keepSel(); bar.hidden = false; vis(); load().then(paint); paint();
      try { inp.focus(); } catch (e) {}
    }
    function close() { bar.hidden = true; inp.value = ''; vis(); }
    function vis() {
      var hide = hasIme() || (o.ok && !o.ok());
      btn.hidden = hide; if (hide && !bar.hidden) close();
      btn.title = t2('py_btn'); btn.setAttribute('aria-label', t2('py_btn')); btn.classList.toggle('on', !bar.hidden);
      inp.placeholder = t2('py_ph'); x.setAttribute('aria-label', t2('py_close'));
    }
    PAINT.push(vis);
    btn.addEventListener('click', function () { if (bar.hidden) open(); else close(); });
    x.addEventListener('click', close);
    vis();
    return { close: close, paint: vis, isOpen: function () { return !bar.hidden; } };
  }

  /* the note editor: the button sits before Save, the bar under the top bar */
  var sheet = document.getElementById('noteSheet'), nta = document.getElementById('nText'), nbar = sheet && sheet.querySelector('.nbar');
  if (sheet && nta && nbar) {
    var NB = attach(nta, { place: function (btn, bar) { nbar.insertBefore(btn, document.getElementById('nSave')); nbar.parentNode.insertBefore(bar, nbar.nextSibling); } });
    /* closing the note also closes the bar; language changes relabel it */
    new MutationObserver(function () { if (sheet.hidden && NB.isOpen()) NB.close(); if (!sheet.hidden) NB.paint(); }).observe(sheet, { attributes: true, attributeFilter: ['hidden'] });
  }

  /* the Translator: the button sits left of Clear / Translate, the bar inside the box under the text;
     only while the text to translate is Chinese; Enter with nothing typed translates */
  var tin = document.getElementById('trIn'), tview = document.getElementById('transEl'), tbox = tin && tin.closest('.tbox'), tact = tbox && tbox.querySelector('.tact');
  if (tin && tview && tact) {
    var TB = attach(tin, {
      cls: 'pyin-tr',
      ok: function () { return tin.lang === 'zh'; },
      enter: function () { var g = document.getElementById('trGo'); if (g) g.click(); },
      place: function (btn, bar) { tact.insertBefore(btn, tact.firstChild); tact.parentNode.insertBefore(bar, tact); }
    });
    new MutationObserver(function () { TB.paint(); }).observe(tin, { attributes: true, attributeFilter: ['lang'] });
    new MutationObserver(function () { if (tview.hidden && TB.isOpen()) TB.close(); if (!tview.hidden) TB.paint(); }).observe(tview, { attributes: true, attributeFilter: ['hidden'] });
  }
})();
