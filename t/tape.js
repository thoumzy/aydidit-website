// A shared AYDIDIT tape (aydidit.app/t/<tape>?de=<name>). The page is generated per tape
// (window.TAPE, see the app repo: scripts/learn-v2/build-share-pages.mjs); this draws it.
(function () {
  var TAPE = window.TAPE;
  var BASE = 'https://anisbrvaxqrhxsgzfyul.supabase.co/storage/v1/object/public/learn';
  var APP_STORE = 'https://apps.apple.com/app/id6813860202';
  var PLAY = 'https://play.google.com/store/apps/details?id=com.aydidit.app';
  // Off until the app is on Google Play.
  var SHOW_PLAY = false;
  var NEED = 16;
  var PREVIEW_S = 30;

  var T = {
    fr: { someone: 'Quelqu’un', kicker: 'Un colis pour toi', kickerOpen: 'Déballée', title: '{n} t’a emballé une cassette', titleOpen: '{n} te l’a confiée', chosen: 'Elle l’a choisie pour toi.', hint: 'Éclate le papier bulle pour la déballer', hintMore: 'Encore quelques bulles…', forYou: 'Pour toi', preview: 'Aperçu · 30 s', previewEnd: 'La suite dans l’app', listen: 'Écoute-la dans l’app AYDIDIT', listenText: 'Des cassettes de 5 minutes pour devenir qui tu veux être. Celle-ci t’attendra dans ta Collection.', hasApp: 'Tu as déjà l’app ?', open: 'Ouvrir la cassette', min: 'min', as: 'Télécharger dans l’App Store', gp: 'Disponible sur Google Play' },
    en: { someone: 'Someone', kicker: 'A package for you', kickerOpen: 'Unwrapped', title: '{n} wrapped a tape for you', titleOpen: '{n} picked this one for you', chosen: 'Chosen for you.', hint: 'Pop the bubble wrap to unwrap it', hintMore: 'A few more bubbles…', forYou: 'For you', preview: 'Preview · 30 s', previewEnd: 'The rest is in the app', listen: 'Listen to it in the AYDIDIT app', listenText: '5-minute tapes to become who you want to be. This one will be waiting in your Collection.', hasApp: 'Already have the app?', open: 'Open the tape', min: 'min', as: 'Download on the App Store', gp: 'Get it on Google Play' },
    es: { someone: 'Alguien', kicker: 'Un paquete para ti', kickerOpen: 'Desenvuelto', title: '{n} te envolvió un casete', titleOpen: '{n} lo eligió para ti', chosen: 'Elegido para ti.', hint: 'Revienta el plástico de burbujas para desenvolverlo', hintMore: 'Unas burbujas más…', forYou: 'Para ti', preview: 'Avance · 30 s', previewEnd: 'El resto en la app', listen: 'Escúchalo en la app AYDIDIT', listenText: 'Casetes de 5 minutos para convertirte en quien quieres ser. Este te esperará en tu Colección.', hasApp: '¿Ya tienes la app?', open: 'Abrir el casete', min: 'min', as: 'Descárgalo en el App Store', gp: 'Disponible en Google Play' },
    pt: { someone: 'Alguém', kicker: 'Um pacote para você', kickerOpen: 'Desembrulhada', title: '{n} embrulhou uma fita para você', titleOpen: '{n} escolheu esta para você', chosen: 'Escolhida para você.', hint: 'Estoure o plástico-bolha para desembrulhar', hintMore: 'Mais algumas bolhas…', forYou: 'Para você', preview: 'Prévia · 30 s', previewEnd: 'O resto no app', listen: 'Ouça no app AYDIDIT', listenText: 'Fitas de 5 minutos para se tornar quem você quer ser. Esta vai esperar por você na sua Coleção.', hasApp: 'Já tem o app?', open: 'Abrir a fita', min: 'min', as: 'Baixar na App Store', gp: 'Disponível no Google Play' },
    de: { someone: 'Jemand', kicker: 'Ein Päckchen für dich', kickerOpen: 'Ausgepackt', title: '{n} hat dir eine Kassette eingepackt', titleOpen: '{n} hat sie für dich ausgesucht', chosen: 'Für dich ausgesucht.', hint: 'Lass die Luftpolsterfolie platzen, um sie auszupacken', hintMore: 'Noch ein paar Blasen…', forYou: 'Für dich', preview: 'Vorschau · 30 s', previewEnd: 'Der Rest in der App', listen: 'Hör sie in der AYDIDIT-App', listenText: '5-Minuten-Kassetten, um zu werden, wer du sein willst. Diese wartet in deiner Sammlung auf dich.', hasApp: 'Du hast die App schon?', open: 'Kassette öffnen', min: 'Min.', as: 'Laden im App Store', gp: 'Jetzt bei Google Play' },
    it: { someone: 'Qualcuno', kicker: 'Un pacco per te', kickerOpen: 'Scartata', title: '{n} ti ha impacchettato una cassetta', titleOpen: '{n} l’ha scelta per te', chosen: 'Scelta per te.', hint: 'Scoppia la pluriball per scartarla', hintMore: 'Ancora qualche bolla…', forYou: 'Per te', preview: 'Anteprima · 30 s', previewEnd: 'Il resto nell’app', listen: 'Ascoltala nell’app AYDIDIT', listenText: 'Cassette da 5 minuti per diventare chi vuoi essere. Questa ti aspetterà nella tua Collezione.', hasApp: 'Hai già l’app?', open: 'Apri la cassetta', min: 'min', as: 'Scarica su App Store', gp: 'Disponibile su Google Play' },
  };
  var nav = (navigator.language || 'en').toLowerCase();
  var L = T[nav.slice(0, 2)] ? nav.slice(0, 2) : 'en';
  var t = T[L];
  // Tapes exist in French and English: French for French readers, English for everyone else.
  var CL = L === 'fr' ? 'fr' : 'en';
  document.documentElement.lang = L;

  var params = new URLSearchParams(location.search);
  var from = (params.get('de') || '').trim().split(/\s+/)[0].slice(0, 40);
  var name = from || t.someone;
  var label = TAPE.label[CL] || TAPE.label.fr;
  var series = TAPE.series[CL] || TAPE.series.fr;
  var minutes = TAPE.minutes[CL] || TAPE.minutes.fr;
  var img = BASE + '/lg/' + CL + '/' + TAPE.image + '_' + CL + '.webp';
  // The 30 s extract (audio/<lang>/<tape>-preview.m4a). Until the extracts are uploaded, the full tape,
  // stopped at 30 s (set FULL_FALLBACK to false once they are, so the full audio is never served here).
  var FULL_FALLBACK = true;
  var preview = BASE + '/audio/' + CL + '/' + TAPE.id + '-preview.m4a';
  var full = BASE + '/audio/' + CL + '/' + TAPE.id + '.m4a';

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var stage = $('stage');

  document.title = t.title.replace('{n}', name) + ' · AYDIDIT';
  $('kicker').textContent = t.kicker.toUpperCase();
  $('headline').textContent = t.title.replace('{n}', name);
  $('sub').textContent = t.chosen;
  $('hint').textContent = t.hint;
  $('tag').textContent = t.forYou.toUpperCase();
  $('tapeImg').src = img;
  $('tapeImg').alt = label;
  $('label').textContent = label;
  $('meta').textContent = series + ' · ' + minutes + ' ' + t.min;
  $('listen').textContent = t.listen;
  $('listenText').textContent = t.listenText;
  $('hasApp').firstChild.textContent = t.hasApp + ' ';
  $('openApp').textContent = t.open;
  $('openApp').href = 'aydidit://t/' + TAPE.id + (from ? '?de=' + encodeURIComponent(from) : '');
  var bl = L === 'pt' ? 'pt' : L;
  $('stores').innerHTML =
    '<a href="' + APP_STORE + '"><img src="/t/badges/appstore-' + bl + '.svg" alt="' + esc(t.as) + '"></a>' +
    (SHOW_PLAY ? '<a href="' + PLAY + '"><img src="/t/badges/googleplay-' + bl + '.png" alt="' + esc(t.gp) + '"></a>' : '');

  // Gold dust, already moving.
  var fx = $('fx');
  for (var i = 0; i < 34; i++) {
    var d = document.createElement('span');
    var w = [2, 3, 3, 4, 5][Math.floor(Math.random() * 5)];
    var c = ['#F5B82E', '#FFE7A3', '#FFFFFF'][Math.floor(Math.random() * 3)];
    var dur = 5 + Math.random() * 4;
    d.className = 'dust';
    d.style.cssText = 'left:' + (10 + Math.random() * 380) + 'px;top:' + (240 + Math.random() * 600) + 'px;width:' + w + 'px;height:' + w + 'px;background:' + c + ';box-shadow:0 0 ' + w * 3 + 'px ' + c + ';animation-duration:' + dur.toFixed(1) + 's;animation-delay:-' + (Math.random() * dur).toFixed(1) + 's';
    fx.appendChild(d);
  }

  // The film, as a vector (smooth once tilted).
  var FILM = '<svg class="film" width="312" height="222" viewBox="0 0 312 222" aria-hidden="true"><defs><linearGradient id="g{k}" x1=".25" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="#DCEBFF" stop-opacity=".34"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity=".12"/><stop offset="1" stop-color="#DCEBFF" stop-opacity=".26"/></linearGradient></defs><rect x="6.75" y="6.75" width="298.5" height="208.5" rx="17.25" fill="url(#g{k})" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/></svg>';
  ['l', 'r'].forEach(function (k) { $('half-' + k).insertAdjacentHTML('afterbegin', FILM.replace(/\{k\}/g, k)); });

  // 35 bubbles in each half (the two halves fly off apart); a pop shows on both.
  var popped = {};
  var count = 0;
  ['l', 'r'].forEach(function (k) {
    var box = $('bubbles-' + k);
    for (var b = 0; b < 35; b++) {
      var e = document.createElement('span');
      e.className = 'bubble';
      e.dataset.k = b;
      e.style.left = (b % 7) * 40 + 'px';
      e.style.top = Math.floor(b / 7) * 40 + 'px';
      box.appendChild(e);
    }
  });
  var inner = $('pkgIn');
  // A tick in the hand for each bubble: navigator.vibrate on Android; on iPhone (iOS 18+) Safari has no
  // vibrate, but toggling a native switch plays the system haptic, so a hidden one is flipped on each pop.
  var hapticLabel = null;
  if (!navigator.vibrate) {
    hapticLabel = document.createElement('label');
    hapticLabel.className = 'haptic';
    hapticLabel.setAttribute('aria-hidden', 'true');
    hapticLabel.innerHTML = '<input type="checkbox" switch tabindex="-1">';
    document.body.appendChild(hapticLabel);
  }
  function tick(ms) {
    if (navigator.vibrate) navigator.vibrate(ms);
    else if (hapticLabel) hapticLabel.click();
  }
  function pop(k) {
    if (popped[k] || count >= NEED) return;
    popped[k] = true;
    count++;
    document.querySelectorAll('.bubble[data-k="' + k + '"]').forEach(function (e) { e.classList.add('pop'); });
    tick(10);
    inner.classList.remove('shake');
    void inner.offsetWidth;
    inner.classList.add('shake');
    $('barFill').style.width = (count / NEED) * 100 + '%';
    $('hint').textContent = t.hintMore;
    if (count >= NEED) open();
  }
  function bubbleAt(x, y) {
    var el = document.elementFromPoint(x, y);
    return el && el.classList && el.classList.contains('bubble') ? el.dataset.k : null;
  }
  var down = false;
  var pkg = $('pkg');
  pkg.addEventListener('pointerdown', function (e) { down = true; var k = bubbleAt(e.clientX, e.clientY); if (k != null) pop(k); });
  pkg.addEventListener('pointermove', function (e) { if (!down) return; var k = bubbleAt(e.clientX, e.clientY); if (k != null) pop(k); });
  window.addEventListener('pointerup', function () { down = false; });

  function open() {
    stage.classList.add('open');
    $('kicker').textContent = t.kickerOpen.toUpperCase();
    $('headline').textContent = t.titleOpen.replace('{n}', name);
    tick([20, 40, 30]);
    if (hapticLabel) setTimeout(function () { hapticLabel.click(); }, 90);
  }

  // 30 s preview from the tape's audio (French or English).
  var player = new Audio();
  var pv = $('preview');
  var playing = false;
  var timer = null;
  player.preload = 'none';
  player.src = preview;
  player.addEventListener('error', function () {
    if (FULL_FALLBACK && player.src !== full) { player.src = full; if (playing || wantPlay) start(); return; }
    pv.classList.add('none');
  });
  var wantPlay = false;
  function setPlaying(on) {
    playing = on;
    $('pvIcon').innerHTML = on
      ? '<svg width="16" height="16" viewBox="0 0 24 24"><rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>';
  }
  function show() {
    var s = Math.min(PREVIEW_S, player.currentTime || 0);
    $('pvTime').textContent = '0:' + String(Math.floor(s)).padStart(2, '0') + ' / 0:30';
    $('pvBar').style.width = (s / PREVIEW_S) * 100 + '%';
    if (s >= PREVIEW_S) {
      player.pause();
      setPlaying(false);
      clearInterval(timer);
      $('pvLabel').textContent = t.previewEnd;
    }
  }
  $('pvLabel').textContent = t.preview;
  function start() {
    player.play().then(function () { wantPlay = false; setPlaying(true); clearInterval(timer); timer = setInterval(show, 250); }).catch(function () {});
  }
  $('pvBtn').addEventListener('click', function () {
    if (playing) { player.pause(); setPlaying(false); clearInterval(timer); return; }
    if ((player.currentTime || 0) >= PREVIEW_S) { player.currentTime = 0; $('pvLabel').textContent = t.preview; }
    wantPlay = true;
    start();
  });
  setPlaying(false);
})();
