/* ===== Computer layout (screens 1024px and wider) =====
   Phones keep the one-column app. On a computer:
   - the side menu stays open on the left as a sidebar (with Home and Practice in it); no menu button, no bottom bar
   - pages use the width: home in two columns (left: greeting, continue, word of the day, goal; right: the tiles),
     lists and cards in two or more columns, the panda page with its controls beside the world.
   The styles are added after every other part has added its own, so they win (see the end of this file). */
(function () {
  var W = 1024;
  S2('dr_home', 'Home', 'Главная');

  /* Home in the side menu (shown only on a computer) */
  var list = document.querySelector('#drawer .dr-list');
  if (list) {
    var hb = document.createElement('button'); hb.className = 'dr-item dr-home'; hb.setAttribute('data-go', 'home');
    hb.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg><span></span>';
    list.insertBefore(hb, list.firstChild);
    hb.addEventListener('click', function () { show(null); window.scrollTo(0, 0); });
  }
  function paint() {
    if (hb) hb.querySelector('span').textContent = t2('dr_home');
    var on = typeof current === 'undefined' || !current;
    if (hb) hb.classList.toggle('on', on && !document.getElementById('menu').hidden);
  }
  var _showDk = show;
  show = function (v) { _showDk(v); paint(); };
  setTimeout(paint, 0);

  var CSS =
    '.dr-home{display:none!important}' +
    '@media (min-width:' + W + 'px){' +
    ':root{--side:264px}' +
    'body{padding-left:var(--side)}' +
    /* sidebar */
    '.drawer{transform:none!important;visibility:visible!important;width:var(--side)!important;box-shadow:none!important;z-index:45;transition:background-color .4s!important;padding-top:18px}' +
    '#drClose,#menuBtn,.bar,#bar{display:none!important}.scrim{display:none!important}' +
    '.dr-home{display:flex!important}#drawer .dr-item[data-go="practice"]{display:flex!important}' +
    '.dr-item{padding:11px 14px;font-size:15px}.dr-list{gap:2px}' +
    /* top bar and page width */
    '.topbar{left:var(--side);padding-left:32px!important;padding-right:32px!important}' +
    'main{max-width:1160px!important;padding:84px 40px 56px!important}' +
    '.toast{left:calc(50% + var(--side) / 2);bottom:28px}' +
    /* home: two columns */
    '#menu:not([hidden]){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);column-gap:36px;align-items:start;position:relative}' +
    '#menu>*{grid-column:1;min-width:0}#menu>.menu{grid-column:2;grid-row:1/span 40;margin-top:8px}' +
    '#menu>.pzmini{position:absolute;top:44px;left:calc(47.6% - 36px - 84px);margin:0;float:none}' +
    '#menu>.menu{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}' +
    /* pages: lists and grids use the width */
    '#page{min-width:0}' +
    '#page>.menu:not([hidden]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}' +
    '.pdsheet .in{max-width:640px}' +
    /* any page that is a list of big buttons (Practice, Games, ...): side by side */
    '#page>div:not([hidden]):has(>button.item){display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:14px;align-items:stretch}' +
    '#page>div:has(>button.item)>button.item{margin:0}#page>div:has(>button.item)>:not(button.item){grid-column:1/-1}' +
    /* a Practice question: the answers in two columns */
    '#pracEl:has(>.pqo){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:14px}#pracEl:has(>.pqo)>:not(.pqo){grid-column:1/-1}' +
    '#pracEl .prbig{font-size:1.25em}#pracEl .pqo{margin:0 0 12px;min-height:64px}' +
    /* Translator: text and translation side by side */
    '#transEl:not([hidden]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-items:stretch}#transEl>*{grid-column:1/-1;min-width:0}#transEl>.tbox{grid-column:auto;margin-top:0}' +
    '#transEl .trow{min-height:220px}' +
    /* word lists (Vocabulary, Search results): two columns */
    '#page .list:not([hidden]):not(:empty){display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}' +
    '#page .list>:nth-child(2){border-top:0}#page .list>:nth-child(odd){border-right:1px solid var(--line)}' +
    '#transEl>.tbar{margin-bottom:12px}' +
    /* Friends: code and "add" cards side by side, friends in columns */
    '.frwrap:not([hidden]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;align-items:stretch}.frwrap>*{grid-column:1/-1;min-width:0}.frwrap>.tcard{grid-column:auto}' +
    '.frlist,.frwrap>div:not(.tcard):has(>.frrow){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:14px}' +
    /* Achievements: cards in two columns */
    '#achEl:not([hidden]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-items:stretch}#achEl>*{min-width:0}#achEl>.achhero,#achEl>.achg{grid-column:1/-1}' +
    /* Notes: cards side by side, the + button at the page's right edge, a wider sheet of paper */
    '#notesEl .nlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}' +
    '.nfab{right:max(40px,calc((100vw - var(--side) - 1160px) / 2 + 40px));bottom:40px}' +
    '.nbar{padding-left:max(24px,calc(50% - 480px));padding-right:max(24px,calc(50% - 480px))}.ndesk{padding-left:max(24px,calc(50% - 480px));padding-right:max(24px,calc(50% - 480px))}' +
    /* Profile: stars beside the details, achievements beside the status */
    '#profile:not([hidden]){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:18px;align-items:start}#profile>*{grid-column:1/-1;min-width:0}' +
    '#profile>#starsCard,#profile>.pbox,#profile>#profAch,#profile>.tcard{grid-column:auto;margin-top:0}' +
    /* Settings: switches on the left; language, font and voice on the right */
    '#settings:not([hidden]){columns:2;column-gap:32px}#settings>*{break-inside:avoid}#settings>span.field:first-of-type{break-before:column;margin-top:0}' +
    /* Panda page: the world on the left (fits the screen height), food, mood and buttons beside it */
    '.pzpage:not([hidden]){display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);column-gap:28px;align-items:start;grid-auto-rows:min-content}' +
    '.pzpage>*{grid-column:2;min-width:0}.pzpage>.pzhead{grid-column:1/-1}' +
    '.pzpage>.pzstage{grid-column:1;grid-row:2/span 20;width:min(100%,calc((100vh - 190px) * 360 / 310));justify-self:center}' +
    '.pzpage>.pzneed{margin-top:4px}.pzpage>.pzstat{text-align:left}' +
    /* Grammar pattern (and any page with example cards): examples side by side */
    '#page>div:not([hidden]):has(>.ex){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-items:stretch}#page>div:has(>.ex)>*{grid-column:1/-1;min-width:0}#page>div:has(>.ex)>.ex{grid-column:auto;margin-top:0}' +
    /* Exams and quizzes (one question at a time): a centred, slightly bigger exercise like the lesson bites */
    '#page>div:not([hidden]):has(>.lbar):not(:has(>button.item)):has(.qp,.answer,.opts,.bank){max-width:860px;margin-left:auto;margin-right:auto;zoom:1.12}' +
    /* Flashcards: a real card shape in the middle, bigger */
    '#cardsEl .fcwrap{max-width:620px;margin:0 auto}#cardsEl .fcard{min-height:min(440px,calc(100vh - 330px));display:flex;flex-direction:column;justify-content:center;padding:56px 28px}' +
    '#cardsEl .fcz{font-size:120px}#cardsEl .fcp{font-size:30px}#cardsEl .fct{font-size:24px}' +
    /* first visit (welcome, level test): a centred form, not stretched across the screen */
    '#welcome{max-width:760px;margin-left:auto;margin-right:auto}' +
    /* Store: balance, streak and lessons in one row; the panda things below */
    '.shwrap{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:28px;align-items:start}' +
    '.shwrap>.shpin,.shwrap>.shsec.wide{grid-column:1/-1}.shwrap>.shbal{margin-top:22px}' +
    /* a lesson: the bite path on the left, the lesson card and buttons beside it */
    /* lesson bites: bigger and a little wider, like a focused exercise screen */
    '.btbody{max-width:780px!important;zoom:1.15}.btfoot>*{max-width:900px;margin-left:auto;margin-right:auto}' +
    /* "Read more": the explanation cards in two columns */
    '.btsheet .in{max-width:1100px!important;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;align-items:start}' +
    '.btsheet .in>.btx,.btsheet .in>h2{grid-column:1/-1}' +
    '#topicEl:not([hidden]){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:36px;align-items:start}' +
    '#topicEl>*{grid-column:2;min-width:0}#topicEl>.lnpath{grid-column:1;grid-row:1/span 30;width:100%;max-width:520px;justify-self:center}' +
    '}' +
    /* big monitors: use more of the width, more columns */
    '@media (min-width:1600px){' +
    'main{max-width:1500px!important;padding-left:56px!important;padding-right:56px!important}' +
    '#menu>.menu{grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '.nfab{right:max(56px,calc((100vw - var(--side) - 1500px) / 2 + 56px))}' +
    '#page>.menu:not([hidden]){grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '#page .list:not([hidden]):not(:empty){grid-template-columns:repeat(3,minmax(0,1fr))}#page .list>:nth-child(3){border-top:0}#page .list>:nth-child(odd){border-right:0}#page .list>:not(:nth-child(3n)){border-right:1px solid var(--line)}' +
    '#achEl:not([hidden]),.frlist,.frwrap>div:not(.tcard):has(>.frrow){grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '}';

  function addCss() { var s = document.createElement('style'); s.id = 'desktopCss'; s.textContent = CSS; document.head.appendChild(s); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addCss); else addCss();
})();
