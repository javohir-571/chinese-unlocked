  /* ===== meaning-clue sections for every word-type lesson ===== */
  (function () {
    var RAD = window.RADMAP;
    var RT = {"扌":["hand","рука"],"口":["mouth","рот"],"氵":["water","вода"],"亻":["person","человек"],"木":["tree; wood","дерево"],"辶":["movement; road","движение; дорога"],"⺼":["flesh; body","плоть; тело"],"土":["earth","земля"],"纟":["silk thread","шёлковая нить"],"讠":["speech","речь"],"钅":["metal","металл"],"刂":["knife","нож"],"艹":["grass; plants","трава; растения"],"火":["fire","огонь"],"日":["sun; day","солнце; день"],"贝":["shell; money","раковина; деньги"],"心":["heart","сердце"],"宀":["roof","крыша"],"阝":["mound; city","холм; город"],"⺮":["bamboo","бамбук"],"足":["foot","нога"],"女":["woman","женщина"],"目":["eye","глаз"],"石":["stone","камень"],"忄":["heart (side form)","сердце (боковая форма)"],"禾":["grain","зерно"],"攵":["tap; action","удар; действие"],"疒":["sickness","болезнь"],"门":["gate; door","ворота; дверь"],"广":["building","здание"],"巾":["cloth","ткань"],"犭":["animal","зверь"],"米":["rice","рис"],"囗":["enclosure","ограда"],"灬":["fire (bottom form)","огонь (нижняя форма)"],"尸":["body","тело"],"车":["vehicle","повозка"],"页":["head","голова"],"田":["field","поле"],"雨":["rain","дождь"],"冫":["ice","лёд"],"酉":["wine; jar","вино; сосуд"],"弓":["bow","лук"],"力":["strength","сила"],"走":["to walk","идти"],"戈":["weapon","оружие"],"虫":["insect","насекомое"],"皿":["dish","сосуд"],"马":["horse","лошадь"],"饣":["food","еда"],"衣":["clothes","одежда"],"穴":["cave; hole","пещера; отверстие"],"山":["mountain","гора"],"立":["to stand","стоять"],"刀":["knife","нож"],"月":["moon; flesh","луна; плоть"],"子":["child","ребёнок"],"彳":["step","шаг"],"王":["jade; king","нефрит; царь"]};
    [2, 3, 4, 5].forEach(function (n) {
      (TOPS[n] || []).forEach(function (t, i) {
        if (typeof t[5] !== 'string') return;
        if (DEEPL[n][i] && DEEPL[n][i].length) return;
        var g = {}; t[5].split(' ').forEach(function (w) { var r = RAD[w]; if (r && RT[r] && WORDS[w]) (g[r] = g[r] || []).push(w); });
        var ks = Object.keys(g).filter(function (r) { return g[r].length >= 2; }).sort(function (a, b) { return g[b].length - g[a].length; }).slice(0, 6);
        if (!ks.length) return;
        var en = 'Characters carry meaning clues called radicals, and words that start with the same radical often belong to the same area of meaning. In this lesson: ', ru = 'В иероглифах есть смысловые подсказки, ключи, и слова с одинаковым ключом в начале часто относятся к одной области значений. В этом уроке: ';
        en += ks.map(function (r) { return r + ' (' + RT[r][0] + '): ' + g[r].slice(0, 8).join(' '); }).join('; ') + '. When you meet a new word, look at its first character’s radical first and guess the field it belongs to.';
        ru += ks.map(function (r) { return r + ' (' + RT[r][1] + '): ' + g[r].slice(0, 8).join(' '); }).join('; ') + '. Встретив новое слово, сначала посмотрите на ключ его первого иероглифа и угадайте, к какой области оно относится.';
        DEEPL[n][i] = [['Meaning clues in the characters', en, []]]; RULS[n][i] = [['Смысловые подсказки в иероглифах', ru, []]];
      });
    });
  })();

