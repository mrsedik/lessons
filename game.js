/* ============================================================
   Mr Sedik — lesson games
   A game is not a test: the child does the steps by hand
   (tap the tens digit, cross it out, add ten, then subtract).
   Loaded after app.js; uses the same S state and CSS tokens.
   ============================================================ */

/* ---------- game definitions (one per lesson) ---------- */

var GAME_DEFS = {
  'borrowing-lab': {
    title: 'Borrowing Lab',
    lessonId: 'ls_577e334f63',
    intro: 'Borrow ten, then take away.',
    rounds: [
      {
        a: 45, b: 17, borrow: true,
        ones: 5, newOnes: 15, onesQ: 'What is 15 - 7?', onesOpts: ['9', '8', '7'], onesCorrect: 1,
        tens: 4, newTens: 3, tensQ: 'What is 3 - 1?', tensOpts: ['2', '3', '1'], tensCorrect: 0,
        answer: 28
      },
      {
        a: 58, b: 24, borrow: false,
        ones: 8, newOnes: 8, onesQ: 'What is 8 - 4?', onesOpts: ['3', '4', '5'], onesCorrect: 1,
        tens: 5, newTens: 5, tensQ: 'What is 5 - 2?', tensOpts: ['4', '2', '3'], tensCorrect: 2,
        answer: 34
      },
      {
        a: 63, b: 28, borrow: true,
        ones: 3, newOnes: 13, onesQ: 'What is 13 - 8?', onesOpts: ['6', '5', '4'], onesCorrect: 1,
        tens: 6, newTens: 5, tensQ: 'What is 5 - 2?', tensOpts: ['3', '2', '4'], tensCorrect: 0,
        answer: 35
      },
      {
        a: 72, b: 45, borrow: true,
        ones: 2, newOnes: 12, onesQ: 'What is 12 - 5?', onesOpts: ['8', '7', '6'], onesCorrect: 1,
        tens: 7, newTens: 6, tensQ: 'What is 6 - 4?', tensOpts: ['3', '2', '1'], tensCorrect: 1,
        answer: 27
      }
    ]
  },
  'shapes-lab': {
    title: 'Shapes Lab',
    lessonId: 'ls_5916106621',
    kind: 'quiz',
    intro: 'Flat or solid? Faces, edges and corners.',
    cheer: 'Shape star!',
    rounds: [
      { q: 'Which one is a solid (3D) shape?', opts: ['circle', 'cube', 'square'], correct: 1,
        why: 'A cube takes up space. A circle and a square are flat.' },
      { q: 'Which one is flat (2D)?', opts: ['ball', 'box', 'triangle'], correct: 2,
        why: 'A triangle is flat. A ball and a box are solid.' },
      { q: 'How many faces does a cube have?', opts: ['4', '6', '8'], correct: 1,
        why: 'A cube has 6 square faces.' },
      { q: 'How many corners does a cube have?', opts: ['6', '8', '12'], correct: 1,
        why: 'A cube has 8 corners.' },
      { q: 'How many edges does a cube have?', opts: ['8', '10', '12'], correct: 2,
        why: 'A cube has 12 edges.' },
      { q: 'How many sides does a triangle have?', opts: ['3', '4', '5'], correct: 0,
        why: 'A triangle has 3 sides and 3 corners.' },
      { q: 'How many corners does a circle have?', opts: ['0', '1', '2'], correct: 0,
        why: 'A circle is round, so it has no corners.' },
      { q: 'Which shape has 2 flat faces and can roll?', opts: ['cube', 'cylinder', 'sphere'], correct: 1,
        why: 'A cylinder has 2 flat faces and a curved side, so it rolls.' },
      { q: 'How many faces does a square pyramid have?', opts: ['4', '5', '6'], correct: 1,
        why: 'A square pyramid has 1 square base and 4 triangles: 5 faces.' },
      { q: 'A rectangle has ...', opts: ['4 sides and 4 corners', '3 sides and 3 corners', '4 sides and 2 corners'], correct: 0,
        why: 'A rectangle has 4 sides and 4 corners.' }
    ]
  }
};

/* ---------- helpers ---------- */

function gameForLesson(lessonId) {
  for (var k in GAME_DEFS) {
    if (GAME_DEFS[k].lessonId === lessonId) return k;
  }
  return null;
}

function gameBestKey(key) {
  return 'ms_game_best_v1:' + (S.code || 'anon') + ':' + key;
}

function gameBest(key) {
  try { return JSON.parse(localStorage.getItem(gameBestKey(key)) || 'null'); }
  catch (e) { return null; }
}

function gameSaveBest(key, score, total) {
  try {
    var prev = gameBest(key);
    if (!prev || score > prev.score) {
      localStorage.setItem(gameBestKey(key), JSON.stringify({ score: score, total: total, at: Date.now() }));
      return true;
    }
  } catch (e) {}
  return false;
}

/* the block openLesson() drops into the lesson page */
function gameCTA(lessonId) {
  var key = gameForLesson(lessonId);
  if (!key) return '';
  var def = GAME_DEFS[key];
  var server = (S.home && S.home.games && S.home.games[key]) || null;
  var bestLine;
  if (server && server.last) {
    bestLine = '<p class="gm-best">Last score: <b>' + server.last.score + ' / ' + server.last.max + '</b>' +
      (server.attempts > 1 ? ' · best ' + server.bestScore + ' / ' + server.bestMax : '') + '</p>';
  } else if (!S.home || !S.home.games) {
    /* offline or an old session: fall back to what this device remembers */
    var local = gameBest(key);
    bestLine = local
      ? '<p class="gm-best">Your best: <b>' + local.score + ' / ' + local.total + '</b></p>'
      : '<p class="gm-best gm-best-empty">Play it once and your score shows here.</p>';
  } else {
    bestLine = '<p class="gm-best gm-best-empty">Play it once and your score shows here.</p>';
  }
  return '<div class="gm-cta">' +
      '<button class="btn btn-game" onclick="startGame(\'' + key + '\')">Play the game ▶</button>' +
      '<p class="gm-cta-hint">' + def.intro + (def.kind === 'quiz' ? '' : ' Tap and cross out by yourself.') + '</p>' +
      bestLine +
    '</div>';
}

/* ---------- game state ---------- */

var G = null;

function gameSteps(r) {
  if (r.q && r.opts) {
    return [{ id: 'pick', type: 'choice', q: r.q, opts: r.opts, correct: r.correct, why: r.why }];
  }
  var steps = [{ id: 'borrow', type: 'yesno' }];
  if (r.borrow) {
    steps.push({ id: 'tapTens', type: 'tap', target: 'tens' });
    steps.push({ id: 'tapOnes', type: 'tap', target: 'ones' });
  }
  steps.push({ id: 'onesSub', type: 'choice', q: r.onesQ, opts: r.onesOpts, correct: r.onesCorrect });
  steps.push({ id: 'tensSub', type: 'choice', q: r.tensQ, opts: r.tensOpts, correct: r.tensCorrect });
  return steps;
}

function startGame(key) {
  var def = GAME_DEFS[key];
  if (!def) return;
  G = {
    key: key,
    def: def,
    lessonId: def.lessonId,
    ri: 0,
    si: 0,
    score: 0,
    total: 0,
    steps: [],
    missed: [],
    feedback: null,
    borrowed: false,
    onesDone: false,
    tensDone: false,
    finished: false,
    answerShown: false,
    answers: []
  };
  G.startedAt = Date.now();
  G.answers = def.rounds.map(function () { return { borrow: -1, ones: -1, tens: -1, pick: -1 }; });
  G.steps = gameSteps(def.rounds[0]);
  G.total = def.rounds.reduce(function (n, r) { return n + gameSteps(r).length; }, 0);
  document.querySelectorAll('#nav button').forEach(function (b) { b.classList.remove('active'); });
  renderGame();
  window.scrollTo(0, 0);
}

function exitGame() {
  var lessonId = G ? G.lessonId : null;
  G = null;
  go('lessons');
  if (lessonId) openLesson(lessonId);
}

function isLastStepOfRound() {
  return G.si === G.steps.length - 1;
}

function isLastRound() {
  return G.ri === G.def.rounds.length - 1;
}

/* ---------- rendering ---------- */

function renderGame() {
  if (!G) return;
  if (G.finished) { renderGameEnd(); return; }

  var quiz = G.def.kind === 'quiz';
  var r = G.def.rounds[G.ri];
  var step = G.steps[G.si];
  var roundPct = Math.round(((G.ri + (G.si / G.steps.length)) / G.def.rounds.length) * 100);

  var prompt = '';
  var boardHTML = '';

  if (quiz) {
    prompt = step.q;
  } else {
    var tensHTML = '<button class="gm-digit' + (G.tensDone ? ' gm-done' : '') + '"' +
        ((step.type === 'tap' && step.target === 'tens') ? ' onclick="gameTapDigit(\'tens\')"' : ' disabled') + '>' +
        (G.tensDone
          ? '<span class="gm-new">' + r.newTens + '</span><span class="gm-old">' + r.tens + '</span>'
          : String(r.tens)) +
      '</button>';

    var onesHTML = '<button class="gm-digit' + (G.onesDone ? ' gm-done' : '') + '"' +
        ((step.type === 'tap' && step.target === 'ones') ? ' onclick="gameTapDigit(\'ones\')"' : ' disabled') + '>' +
        (G.onesDone
          ? '<span class="gm-carry">1</span><span class="gm-digit-v">' + String(r.ones) + '</span>'
          : String(r.ones)) +
      '</button>';

    var bTens = Math.floor(r.b / 10), bOnes = r.b % 10;

    if (step.id === 'borrow') {
      prompt = 'Look at the ones: ' + r.ones + ' - ' + bOnes + '. Do we need to borrow?';
    } else if (step.id === 'tapTens') {
      prompt = 'Tap the tens digit to borrow from.';
    } else if (step.id === 'tapOnes') {
      prompt = 'Tap the ones digit to add ten to it.';
    } else {
      prompt = step.q;
    }

    var showAnswer = G.feedback && isLastStepOfRound();
    var answerRow = showAnswer
      ? '<div class="gm-row gm-answer"><span></span><span>' + String(Math.floor(r.answer / 10)) +
        '</span><span>' + String(r.answer % 10) + '</span></div>'
      : '';

    boardHTML = '<div class="gm-board">' +
        '<div class="gm-row gm-headrow"><span></span><span>TENS</span><span>ONES</span></div>' +
        '<div class="gm-row gm-top"><span></span>' + tensHTML + onesHTML + '</div>' +
        '<div class="gm-row gm-sub"><span class="gm-minus">\u2212</span><span>' + bTens + '</span><span>' + bOnes + '</span></div>' +
        answerRow +
      '</div>';
  }

  var body = '';
  if (step.id === 'borrow') {
    body = '<div class="gm-choices gm-two">' +
        '<button class="gm-opt" onclick="gameAnswer(1)">Yes, borrow</button>' +
        '<button class="gm-opt" onclick="gameAnswer(0)">No, we can take away</button>' +
      '</div>';
  } else if (step.type === 'choice') {
    body = '<div class="gm-choices">' + step.opts.map(function (o, i) {
      return '<button class="gm-opt" onclick="gameAnswer(' + i + ')">' + o + '</button>';
    }).join('') + '</div>';
  } else {
    body = '<p class="gm-hint">Tap the number on the board.</p>';
  }

  var fb = G.feedback
    ? '<div class="gm-fb ' + (G.feedback.ok ? 'ok' : 'bad') + '">' +
        (G.feedback.ok ? '\u2713 ' : '\u2717 ') + G.feedback.text +
      '</div>'
    : '';

  var nextLabel = (!quiz && G.feedback && isLastStepOfRound())
    ? (isLastRound() ? 'See my score' : 'Next round \u203a')
    : (quiz && G.feedback && isLastRound() ? 'See my score' : 'Next \u203a');

  el('view').innerHTML =
    '<button class="btn btn-ghost btn-sm" style="margin-bottom:14px" onclick="exitGame()">\u2039 Exit</button>' +
    '<div class="card gm-card">' +
      '<div class="gm-head">' +
        '<div class="gm-title">' + G.def.title + '</div>' +
        '<div class="gm-round">' + (quiz ? 'Question ' : 'Round ') + (G.ri + 1) + ' of ' + G.def.rounds.length + '</div>' +
      '</div>' +
      '<div class="gm-progress"><i style="width:' + roundPct + '%"></i></div>' +
      '<p class="gm-scoreline">Score: <b>' + G.score + '</b> / ' + G.total + '</p>' +
      '<p class="gm-prompt">' + prompt + '</p>' +
      boardHTML +
      body +
      fb +
      (G.feedback ? '<button class="btn btn-primary" style="margin-top:14px" onclick="gameNext()">' + nextLabel + '</button>' : '') +
    '</div>';
}

function gameAnswer(idx) {
  if (!G || G.feedback) return;
  var r = G.def.rounds[G.ri];
  var step = G.steps[G.si];
  var ok = false, text = '';

  if (step.id === 'borrow') {
    G.answers[G.ri].borrow = idx;
    ok = (idx === 1) === !!r.borrow;
    var bOnes = r.b % 10;
    if (r.borrow) {
      text = ok
        ? 'Yes. ' + r.ones + ' is smaller than ' + bOnes + ', so we borrow ten from the tens.'
        : 'Look at the ones: ' + r.ones + ' - ' + bOnes + '. ' + r.ones + ' is smaller, so we must borrow.';
    } else {
      text = ok
        ? 'Right. ' + r.ones + ' is bigger than ' + bOnes + ', so we can take away without borrowing.'
        : 'Look at the ones: ' + r.ones + ' - ' + bOnes + '. That works, so no borrowing is needed.';
    }
    if (ok) G.borrowed = true;
  } else if (step.type === 'choice') {
    if (step.id === 'onesSub') G.answers[G.ri].ones = idx;
    if (step.id === 'tensSub') G.answers[G.ri].tens = idx;
    if (step.id === 'pick') G.answers[G.ri].pick = idx;
    ok = idx === step.correct;
    if (step.why) {
      text = (ok ? 'Yes! ' : 'Not quite. ') + step.why;
    } else {
      var sum = step.q.replace('What is ', '').replace('?', '');
      text = ok
        ? 'Yes! ' + sum + ' = ' + step.opts[step.correct] + '.'
        : 'Not quite. ' + sum + ' = ' + step.opts[step.correct] + '.';
    }
  }

  G.feedback = { ok: ok, text: text };
  if (ok) G.score++;
  else G.missed.push({ prompt: step.q || ('Round ' + (G.ri + 1) + ': ' + (step.id === 'borrow' ? 'did we need to borrow?' : 'tapping the digits')) });
  renderGame();
}

function gameTapDigit(which) {
  if (!G || G.feedback) return;
  var r = G.def.rounds[G.ri];
  var step = G.steps[G.si];
  if (step.type !== 'tap' || step.target !== which) return;

  var text = '';
  if (which === 'tens') {
    G.tensDone = true;
    text = 'Ten borrowed. Cross out the ' + r.tens + ' and write ' + r.newTens + ' above it.';
  } else {
    G.onesDone = true;
    text = 'Ten added. The ' + r.ones + ' becomes ' + r.newOnes + '.';
  }
  G.feedback = { ok: true, text: text };
  G.score++;
  renderGame();
}

function gameNext() {
  if (!G || !G.feedback) return;
  G.feedback = null;

  if (isLastRound() && isLastStepOfRound()) {
    G.finished = true;
    renderGame();
    return;
  }
  if (isLastStepOfRound()) {
    G.ri++;
    G.si = 0;
    G.steps = gameSteps(G.def.rounds[G.ri]);
    G.borrowed = false; G.onesDone = false; G.tensDone = false; G.answerShown = false;
  } else {
    G.si++;
  }
  renderGame();
  window.scrollTo(0, 0);
}

/* ---------- end screen ---------- */

function renderGameEnd() {
  var pct = Math.round(G.score / G.total * 100);
  var stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
  var starStr = '';
  for (var i = 0; i < 3; i++) starStr += '<span class="gm-star' + (i < stars ? ' on' : '') + '">★</span>';

  var top = G.def.cheer || 'Borrowing champion!';
  var headline = pct >= 90 ? top : pct >= 70 ? 'Well done!' : pct >= 50 ? 'Good try!' : 'Keep going!';
  var isBest = gameSaveBest(G.key, G.score, G.total);
  gameSendResult();

  var missedHTML = '';
  if (G.missed.length) {
    var seen = {};
    var lines = [];
    G.missed.forEach(function (m) {
      if (seen[m.prompt]) return;
      seen[m.prompt] = 1;
      lines.push('<li>' + m.prompt + '</li>');
    });
    missedHTML = '<div class="gm-review"><p class="gm-review-title">Worth another look</p><ul>' +
      lines.join('') + '</ul></div>';
  }

  el('view').innerHTML =
    '<button class="btn btn-ghost btn-sm" style="margin-bottom:14px" onclick="exitGame()">‹ Back to the lesson</button>' +
    '<div class="card gm-card gm-end">' +
      '<div class="gm-bigscore">' + pct + '<span>%</span></div>' +
      '<div class="gm-stars">' + starStr + '</div>' +
      '<h2 class="gm-end-title">' + headline + '</h2>' +
      '<p class="gm-end-sub">' + G.def.title + ' · ' + G.score + ' out of ' + G.total + '</p>' +
      (isBest ? '<p class="gm-bestline">New best score!</p>' : '') +
      '<p class="gm-saved" id="gm-saved">Saving your score…</p>' +
      missedHTML +
      '<button class="btn btn-primary" style="margin-top:18px" onclick="startGame(\'' + G.key + '\')">Play again</button>' +
      '<button class="btn btn-ghost" style="margin-top:10px" onclick="exitGame()">Back to the lesson</button>' +
    '</div>';
  window.scrollTo(0, 0);
}

/* ---------- sending the score to the server ---------- */

function gameSendResult() {
  if (!G || !G.key || !S.code) return;
  /* the server marks the game itself; we only send what the child tapped */
  var gk = G.key, gLesson = G.lessonId, gAnswers = G.answers;
  var payload = {
    code: S.code,
    gameKey: gk,
    lessonId: gLesson,
    answers: gAnswers,
    durationMs: G.startedAt ? (Date.now() - G.startedAt) : 0
  };
  api('saveGameResult', payload).then(function (r) {
    var ok = !!(r && r.ok);
    if (ok) {
      /* keep the session in step even if the child has already moved on */
      if (!S.home) S.home = {};
      if (!S.home.games) S.home.games = {};
      S.home.games[gk] = {
        attempts: r.attempts,
        best: (typeof r.best === 'number') ? r.best : (r.last ? r.last.percent : 0),
        bestScore: (typeof r.bestScore === 'number') ? r.bestScore : r.score,
        bestMax: (typeof r.bestMax === 'number') ? r.bestMax : r.maxScore,
        last: r.last
      };
    }
    var box = document.getElementById('gm-saved');
    if (!box) return;
    if (ok) {
      box.className = 'gm-saved ok';
      box.textContent = 'Score saved for ' + (S.name || 'you') + ': ' + r.score + ' out of ' + r.maxScore + '.';
      if (typeof r.score === 'number' && G && r.score !== G.score) {
        var big = document.querySelector('.gm-bigscore');
        var sub = document.querySelector('.gm-end-sub');
        if (big) big.innerHTML = r.percent + '<span>%</span>';
        if (sub) sub.textContent = G.def.title + ' \u00b7 ' + r.score + ' out of ' + r.maxScore;
        G.score = r.score;
        G.total = r.maxScore;
      }
    } else {
      box.className = 'gm-saved bad';
      box.textContent = 'Score could not be saved. Play again when you have internet.';
    }
  }).catch(function () {
    var box = document.getElementById('gm-saved');
    if (box) { box.className = 'gm-saved bad'; box.textContent = 'Score could not be saved. Play again when you have internet.'; }
  });
}
