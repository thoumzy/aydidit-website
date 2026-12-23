// An invitation that carries a goal (board « CH1 · Le lien ouvre cette page web », 2026-12-23): the goal's duo card, the
// stores and the code. Called by invite.js when the code is a goal's (Edge Function duo-invite). Colours and shapes are the app's (features/goals/create/card.tsx).
//   goal = { from, name, category, date: 'YYYY-MM-DD' | null, photo: url | null }
// A habit's code (« Habitude à deux », board IH3, 2026-12-23): the habit on its orbit instead of the card.
//   goal = { kind: 'habit', from, name, emoji, days: [1..7] }
window.AydiditGoal = function (CODE, goal) {
  var APP_STORE = 'https://apps.apple.com/app/id6813860202';
  // Not on Google Play yet: the badge leads to the site until then (same switch as invite.js).
  var PLAY_LIVE = false;
  var PLAY = PLAY_LIVE ? 'https://play.google.com/store/apps/details?id=com.aydidit.app' : '/';
  var IC = {"copy-outline":"M222 415H343L349 413Q368 407 380 393Q399 374 400 346V336H410Q426 335 440 328Q468 314 477 284Q481 271 480 145V31L478 24Q473 5 460 -9Q445 -24 424 -30L417 -32H303Q177 -33 164 -29Q150 -25 139 -15Q114 6 112 38V48H102Q85 49 73 55Q47 68 37 93Q33 104 32.5 117.5Q32 131 32 227Q32 325 32.5 339.5Q33 354 38 365Q46 388 68 402Q82 411 94 414Q99 415 100.5 415.0Q102 415 222 415ZM336 383Q332 384 219.5 384.0Q107 384 102 383Q89 381 78.0 369.5Q67 358 65 345Q64 340 64.0 228.0Q64 116 65 112Q68 95 83 86Q92 80 105 80H112V177V274L114 281Q125 317 158 331Q168 335 180.0 335.5Q192 336 271 336H368V343Q368 361 355 373Q347 381 336 383ZM418 302Q418 302 418 302Q412 304 296.0 304.0Q180 304 174 302Q151 296 146 273Q144 268 144 152Q144 57 144.5 42.5Q145 28 149 21Q154 11 165 5Q168 3 174.0 1.5Q180 0 295.5 0.0Q411 0 416 1Q427 3 436.0 12.5Q445 22 447 33Q448 38 448.0 152.5Q448 267 447 272Q445 282 436.5 291.0Q428 300 418 302Z","checkmark":"M411 335Q411 335 411 335Q416 337 420 335Q428 333 431 325Q434 317 429.5 311.0Q425 305 313.0 177.5Q201 50 199 50Q194 47 188 49Q184 50 133.5 100.5Q83 151 81 153Q77 162 83 169Q91 180 103 174Q105 173 148 130Q148 130 191 87L193 90Q195 92 299.5 211.5Q404 331 406.0 332.5Q408 334 411 335Z"};
  var TONES = {"sport":{"bg":["#2D2BE0","#0E0C55","#06052B"],"stops":["#5C6BFF","#7480FF","#929BFF","#B5BBFF","#D9DCFF"],"ink":"#0E0C55","edge":"#8590FF"},"career":{"bg":["#B9806A","#4A2C22","#4A2C22"],"stops":["#FFCDB2","#FFD9C4","#FFE5D6","#FFF0E7","#FFF8F3"],"ink":"#4A2C22","edge":"#FFD9C4"},"health":{"bg":["#4E9C84","#143B31","#143B31"],"stops":["#9FF5D6","#B5F8E0","#CDFAEA","#E2FCF3","#F4FEFA"],"ink":"#143B31","edge":"#B5F8E0"},"personal":{"bg":["#8D6FA8","#3A2748","#3A2748"],"stops":["#DDB8F5","#E5C8F8","#EED9FB","#F5E8FD","#FBF6FE"],"ink":"#3A2748","edge":"#E5C8F8"},"learn":{"bg":["#4F8FB0","#173547","#173547"],"stops":["#BFE6F5","#D2EEF8","#E6F6FB","#F5FBFD","#DDF1F8"],"ink":"#173547","edge":"#D2EEF8"},"finance":{"bg":["#6E8C12","#26310A","#26310A"],"stops":["#B8E04A","#C8E86E","#D8F096","#E8F7C0","#F4FBE0"],"ink":"#26310A","edge":"#C8E86E"}};
  var T = {"fr":{"title":"{n} te propose cet objectif","anon":"Un objectif à faire à deux","sub":"À faire à deux, même à distance.","st1":"Télécharge AYDIDIT","st2":"Colle ce code dans l’app","copy":"Copier le code","copied":"Code copié","note":"Dans l’app, après ton inscription, touche « Coller le code ».","has":"Déjà l’app ?","open":"Ouvrir l’invitation","as":"Télécharger dans l’App Store","gp":"Disponible sur Google Play","due":"ÉCHÉANCE","cat":"CATÉGORIE","tabA":"OBJECTIF","tabB":"À DEUX","seal":"À DEUX","doc":"Un objectif à faire à deux","cats":{"sport":"Sport","career":"Carrière","health":"Santé","personal":"Perso","learn":"Apprendre","finance":"Finances"}},
    "en":{"title":"{n} proposes this goal to you","anon":"A goal to do together","sub":"To do together, even from afar.","st1":"Download AYDIDIT","st2":"Paste this code in the app","copy":"Copy the code","copied":"Code copied","note":"In the app, after signing up, tap “Paste the code”.","has":"Already have the app?","open":"Open the invitation","as":"Download on the App Store","gp":"Get it on Google Play","due":"DEADLINE","cat":"CATEGORY","tabA":"DUO","tabB":"GOAL","seal":"DUO","doc":"A goal to do together","cats":{"sport":"Sport","career":"Career","health":"Health","personal":"Personal","learn":"Learning","finance":"Finance"}},
    "es":{"title":"{n} te propone este objetivo","anon":"Un objetivo para hacer a dos","sub":"Para hacerlo a dos, incluso a distancia.","st1":"Descarga AYDIDIT","st2":"Pega este código en la app","copy":"Copiar el código","copied":"Código copiado","note":"En la app, después de registrarte, toca « Pegar el código ».","has":"¿Ya tienes la app?","open":"Abrir la invitación","as":"Descárgalo en el App Store","gp":"Disponible en Google Play","due":"FECHA LÍMITE","cat":"CATEGORÍA","tabA":"META","tabB":"A DOS","seal":"A DOS","doc":"Un objetivo para hacer a dos","cats":{"sport":"Deporte","career":"Carrera","health":"Salud","personal":"Personal","learn":"Aprender","finance":"Finanzas"}},
    "pt":{"title":"{n} te propõe este objetivo","anon":"Um objetivo para fazer a dois","sub":"Para fazer a dois, mesmo à distância.","st1":"Baixe o AYDIDIT","st2":"Cole este código no app","copy":"Copiar o código","copied":"Código copiado","note":"No app, depois de se cadastrar, toque em « Colar o código ».","has":"Já tem o app?","open":"Abrir o convite","as":"Baixar na App Store","gp":"Disponível no Google Play","due":"PRAZO","cat":"CATEGORIA","tabA":"META","tabB":"A DOIS","seal":"A DOIS","doc":"Um objetivo para fazer a dois","cats":{"sport":"Esporte","career":"Carreira","health":"Saúde","personal":"Pessoal","learn":"Aprender","finance":"Finanças"}},
    "de":{"title":"{n} schlägt dir dieses Ziel vor","anon":"Ein Ziel zu zweit","sub":"Zu zweit, auch auf Distanz.","st1":"Lade AYDIDIT herunter","st2":"Füge diesen Code in der App ein","copy":"Code kopieren","copied":"Code kopiert","note":"Tippe in der App nach der Anmeldung auf « Code einfügen ».","has":"Du hast die App schon?","open":"Einladung öffnen","as":"Laden im App Store","gp":"Jetzt bei Google Play","due":"FRIST","cat":"KATEGORIE","tabA":"ZIEL","tabB":"ZU ZWEIT","seal":"ZU ZWEIT","doc":"Ein Ziel zu zweit","cats":{"sport":"Sport","career":"Karriere","health":"Gesundheit","personal":"Privat","learn":"Lernen","finance":"Finanzen"}},
    "it":{"title":"{n} ti propone questo obiettivo","anon":"Un obiettivo da fare in due","sub":"Da fare in due, anche a distanza.","st1":"Scarica AYDIDIT","st2":"Incolla questo codice nell’app","copy":"Copia il codice","copied":"Codice copiato","note":"Nell’app, dopo l’iscrizione, tocca « Incolla il codice ».","has":"Hai già l’app?","open":"Apri l’invito","as":"Scarica su App Store","gp":"Disponibile su Google Play","due":"SCADENZA","cat":"CATEGORIA","tabA":"META","tabB":"IN DUE","seal":"IN DUE","doc":"Un obiettivo da fare in due","cats":{"sport":"Sport","career":"Carriera","health":"Salute","personal":"Personale","learn":"Imparare","finance":"Finanze"}}};
  var HABIT = {"fr": {"sub": "te propose une habitude", "doc": "Une habitude à faire à deux", "all": "Tous les jours", "week": "En semaine", "end": "Week-end", "you": "Toi"}, "en": {"sub": "proposes a habit", "doc": "A habit to do together", "all": "Every day", "week": "Weekdays", "end": "Weekend", "you": "You"}, "es": {"sub": "te propone un hábito", "doc": "Un hábito para hacer a dos", "all": "Todos los días", "week": "Entre semana", "end": "Fin de semana", "you": "Tú"}, "pt": {"sub": "te propõe um hábito", "doc": "Um hábito para fazer a dois", "all": "Todos os dias", "week": "Dias úteis", "end": "Fim de semana", "you": "Você"}, "de": {"sub": "schlägt dir eine Gewohnheit vor", "doc": "Eine Gewohnheit für euch beide", "all": "Jeden Tag", "week": "Unter der Woche", "end": "Wochenende", "you": "Du"}, "it": {"sub": "ti propone un’abitudine", "doc": "Un’abitudine da fare in due", "all": "Tutti i giorni", "week": "In settimana", "end": "Weekend", "you": "Tu"}};
  var TAB = 'M279 0 H318 A24 24 0 0 1 342 24 V462 A24 24 0 0 1 318 486 H301 V226 C301 196.5 279 196.5 279 167 V0 Z';
  var SPECKS = '<circle cx="330.8" cy="27.5" r="0.5" fill="#fff" opacity="0.53"/><circle cx="288.9" cy="15.5" r="0.5" fill="#fff" opacity="0.61"/><circle cx="337.4" cy="48.7" r="0.8" fill="#fff" opacity="0.4"/><circle cx="295.0" cy="68.2" r="0.8" fill="#fff" opacity="0.35"/><circle cx="294.9" cy="46.9" r="0.6" fill="#fff" opacity="0.46"/><circle cx="317.8" cy="50.7" r="0.5" fill="#fff" opacity="0.51"/><circle cx="327.8" cy="19.2" r="0.6" fill="#fff" opacity="0.45"/><circle cx="300.1" cy="4.7" r="0.8" fill="#fff" opacity="0.46"/><circle cx="294.4" cy="157.8" r="0.6" fill="#fff" opacity="0.37"/><circle cx="308.3" cy="32.8" r="0.6" fill="#fff" opacity="0.3"/><circle cx="314.7" cy="59.0" r="0.6" fill="#fff" opacity="0.68"/><circle cx="307.7" cy="10.9" r="0.5" fill="#fff" opacity="0.41"/><circle cx="309.0" cy="89.5" r="0.5" fill="#fff" opacity="0.48"/><circle cx="296.3" cy="142.5" r="0.6" fill="#fff" opacity="0.33"/><circle cx="287.3" cy="9.3" r="0.8" fill="#fff" opacity="0.55"/><circle cx="337.9" cy="156.0" r="0.5" fill="#fff" opacity="0.66"/><circle cx="302.3" cy="147.4" r="0.8" fill="#fff" opacity="0.32"/><circle cx="311.8" cy="97.1" r="0.8" fill="#fff" opacity="0.68"/><circle cx="291.7" cy="35.1" r="0.5" fill="#fff" opacity="0.67"/><circle cx="321.0" cy="104.8" r="0.5" fill="#fff" opacity="0.57"/><circle cx="334.4" cy="83.5" r="0.6" fill="#fff" opacity="0.42"/><circle cx="290.7" cy="5.1" r="0.8" fill="#fff" opacity="0.59"/><circle cx="337.5" cy="63.8" r="0.6" fill="#fff" opacity="0.54"/><circle cx="335.6" cy="62.1" r="0.8" fill="#fff" opacity="0.3"/><circle cx="323.0" cy="0.1" r="0.8" fill="#fff" opacity="0.5"/><circle cx="303.2" cy="2.8" r="0.5" fill="#fff" opacity="0.49"/>';
  var nav = (navigator.language || 'en').toLowerCase().slice(0, 2);
  var L = T[nav] ? nav : 'en', t = T[L];
  var tone = TONES[goal.category] || TONES.personal, ink = tone.ink;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var rgba = function (h, a) { return 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }).join(',') + ',' + a + ')'; };
  var icon = function (n, size) { return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 512 512" aria-hidden="true"><path fill="#fff" transform="translate(0,448) scale(1,-1)" d="' + IC[n] + '"/></svg>'; };
  var from = String(goal.from || '').trim().split(/\s+/)[0].slice(0, 40);
  var photo = /^https:\/\//.test(goal.photo || '') || goal.preview ? goal.photo : null;
  var d = /^(\d{4})-(\d{2})/.exec(goal.date || '');
  var when = d ? new Intl.DateTimeFormat(L, { month: 'short', year: 'numeric' }).format(new Date(+d[1], +d[2] - 1, 15)) : '';
  when = when.charAt(0).toUpperCase() + when.slice(1);
  document.documentElement.lang = L;
  var habit = goal.kind === 'habit' ? HABIT[L] : null;
  document.title = habit ? habit.doc : t.doc;

  var img = function (c) { return photo ? '<img class="' + c + '" src="' + esc(photo) + '" alt="">' : ''; };
  // « semi-marathon » stays on one line
  var title = String(goal.name).split(' ').map(function (w) { return w.indexOf('-') > 0 && w.length < 16 ? '<span class="nw">' + esc(w) + '</span>' : esc(w); }).join(' ');
  var card =
    '<div class="gwrap"><div class="gcard" role="img" aria-label="' + esc(goal.name) + '">' +
      '<div class="gfront" style="background:radial-gradient(130% 90% at 30% 0%,' + tone.bg[0] + ',' + tone.bg[1] + ' 62%,' + tone.bg[2] + ')">' + img('soft') +
        (photo ? '<div class="veil" style="background:linear-gradient(180deg,' + rgba(tone.bg[1], .2) + ',' + rgba(tone.bg[1], .6) + ' 55%,' + tone.bg[1] + ' 90%)"></div>' : '') +
        '<div class="gring"><img class="r" src="/invitation/ring.webp" alt=""><div class="ph" style="background:' + tone.bg[1] + '">' + (img('') || '<svg width="96" height="57" viewBox="0 0 34 20" fill="none" stroke="' + tone.edge + '" stroke-width="1.8" opacity=".55"><circle cx="11" cy="10" r="8"/><circle cx="23" cy="10" r="8"/></svg>') + '</div></div>' +
        '<div class="gname"><span id="gname">' + title + '</span></div>' +
        '<div class="gfoot">' + (when ? '<div><b>' + t.due + '</b><span>' + esc(when) + '</span></div>' : '') + '<div><b>' + t.cat + '</b><span>' + esc(t.cats[goal.category] || t.cats.personal) + '</span></div></div>' +
      '</div>' +
      '<svg width="342" height="486" viewBox="0 0 342 486" aria-hidden="true"><defs>' +
        '<linearGradient id="gt" x1="0" y1="0" x2="0" y2="1">' + tone.stops.map(function (c, i) { return '<stop offset="' + i / (tone.stops.length - 1) + '" stop-color="' + c + '"/>'; }).join('') + '</linearGradient>' +
        '<linearGradient id="gs"><stop offset="0" stop-opacity="0"/><stop offset=".55" stop-opacity=".06"/><stop offset="1" stop-opacity=".16"/></linearGradient><clipPath id="gc"><path d="' + TAB + '"/></clipPath></defs>' +
        '<path d="' + TAB + '" fill="url(#gt)"/><g clip-path="url(#gc)"><rect x="279" width="63" height="486" fill="url(#gs)"/>' + SPECKS + '</g>' +
        '<path d="M270 0 V167 C270 196.5 292 196.5 292 226 V486" fill="none" stroke="' + tone.edge + '" stroke-width="4" stroke-linecap="round"/>' +
        '<g transform="translate(312 52)"><g transform="translate(-14.02 0) translate(15.48 0) rotate(90) scale(1 1.63) skewX(-14) translate(0 8.59)"><text font-family="Oswald" font-size="19" letter-spacing="-.4" fill="' + ink + '">' + t.tabA + '<tspan font-weight="700"> ' + t.tabB + '</tspan></text></g></g>' +
        '<text id="gwho" transform="translate(321.5 290) rotate(90)" y="5.4" text-anchor="middle" font-family="Inter" font-weight="500" font-size="15" letter-spacing=".6" fill="' + ink + '">' + (from ? esc(from.toUpperCase() + ' & ?') : '') + '</text>' +
        (d ? '<path d="M308 401.5h27" stroke="' + ink + '" opacity=".18"/><text transform="translate(321.5 438) rotate(90)" y="3.6" text-anchor="middle" font-family="Inter" font-weight="700" font-size="10" fill="' + ink + '">' + d[1] + '</text>' : '') +
      '</svg>' +
      '<img class="glogo" src="/invitation/logo.webp" alt="">' +
      '<div class="gseal" style="color:' + ink + '"><svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="' + ink + '" stroke-width="2.4"><circle cx="11" cy="10" r="8"/><circle cx="23" cy="10" r="8"/></svg>' + t.seal + '</div>' +
    '</div></div>';

  // the habit: its emoji, the friend's planet and a place for the visitor on the orbit, its name, its days
  var orbit = function () {
    var ds = (goal.days || []).slice().sort(), k = ds.join('');
    var label = k === '1234567' ? habit.all : k === '12345' ? habit.week : k === '67' ? habit.end
      : ds.map(function (x) { return new Intl.DateTimeFormat(L, { weekday: 'short' }).format(new Date(2024, 0, x)).replace('.', ''); }).join(' · '); // (1 January 2024: a Monday)
    return '<div class="orbit"><div class="ocircle"></div><div class="omid">' + esc(goal.emoji) + '</div><img class="opl" src="/invitation/planet.webp" alt=""><div class="oyou">' + habit.you + '</div></div>' +
      '<p class="hname">' + esc(goal.name) + '</p><p class="hdays"><span>' +
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#C9BBFF" stroke-width="2" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>' + esc(label) + '</span></p>';
  };

  var main = document.querySelector('main');
  main.className = habit ? 'stage goal habit' : 'stage goal';
  main.innerHTML =
    '<div class="gbg"></div><div class="in"><a class="brand" href="/"><img src="/apple-touch-icon.png" alt=""><span>AYDIDIT</span></a>' +
    (habit ? '<h1>' + esc(from || habit.doc) + (from ? '<small>' + habit.sub + '</small>' : '') + '</h1>' + orbit()
      : '<h1>' + esc(from ? t.title.replace('{n}', from) : t.anon) + '</h1><p class="sub">' + t.sub + '</p>' + card) +
    '<section class="card"><div class="step"><i>1</i><span>' + t.st1 + '</span></div><div class="stores">' +
      '<a href="' + APP_STORE + '"><img src="/t/badges/appstore-' + L + '.svg" alt="' + esc(t.as) + '"></a><a href="' + PLAY + '"><img src="/t/badges/googleplay-' + L + '.png" alt="' + esc(t.gp) + '"></a></div></section>' +
    '<section class="card"><div class="step"><i>2</i><span>' + t.st2 + '</span></div><div class="boxes">' + CODE.split('').map(function (c) { return '<div>' + esc(c) + '</div>'; }).join('') + '</div>' +
      '<button class="copy" id="copy" type="button">' + icon('copy-outline', 17) + esc(t.copy) + '</button><p class="note" id="note" hidden>' + t.note + '</p></section>' +
    '<p class="has">' + t.has + ' <a href="aydidit://invitation/' + encodeURIComponent(CODE) + '">' + t.open + '</a></p></div>';

  // long texts shrink to their place: the goal's name (4 lines at most), the first name in the tab, the seal's words
  var fit = function () {
    if (habit) return;
    var n = document.getElementById('gname'), s = 31;
    n.style.fontSize = s + 'px';
    while (s > 15 && (n.offsetHeight > 128 || n.scrollWidth > 239)) { s -= 1; n.style.fontSize = s + 'px'; }
    var w = document.getElementById('gwho'); w.setAttribute('font-size', 15);
    var len = w.getComputedTextLength(); if (len > 142) w.setAttribute('font-size', Math.max(8, 15 * 142 / len));
  };
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  var btn = document.getElementById('copy');
  btn.onclick = function () {
    var done = function () { btn.classList.add('done'); btn.innerHTML = icon('checkmark', 17) + esc(t.copied); document.getElementById('note').hidden = false; };
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = CODE; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(CODE).then(done, fallback);
    else fallback();
  };
};
