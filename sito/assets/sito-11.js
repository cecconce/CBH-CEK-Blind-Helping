// Parti interattive del sito CBH. Senza JavaScript la pagina resta leggibile per intero.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = JSON.parse($('#testi').textContent), html = document.documentElement;
  html.classList.add('js');

  // Testo grande e alto contrasto, ricordati sul dispositivo
  for (const id of ['grande', 'contrasto']) {
    const b = $('#' + id);
    const set = on => { html.classList.toggle(id, on); b.textContent = T[id][+on]; b.classList.toggle('pieno', on); };
    try { set(localStorage.getItem('cbh-' + id) === '1'); } catch { }
    b.onclick = () => { const on = !html.classList.contains(id); set(on); try { localStorage.setItem('cbh-' + id, on ? '1' : '0'); } catch { } };
  }

  // Voce
  const S = window.speechSynthesis;
  let giro = 0, attivo = null;
  const frase = t => new Promise(ok => {
    const u = new SpeechSynthesisUtterance(t); u.lang = T.lang;
    const v = S.getVoices().find(v => v.lang.replace('_', '-').startsWith(T.lang.slice(0, 2)));
    if (v) u.voice = v;
    u.onend = u.onerror = ok; frase.u = u; S.speak(u);
  });
  const zitto = () => {
    giro++; if (S) S.cancel();
    if (attivo) { attivo.textContent = attivo.dataset.testo; attivo = null; }
  };
  for (const b of $$('[data-ascolta]')) {
    if (!S) { b.remove(); continue; }
    b.hidden = false; b.dataset.testo = b.textContent;
    b.onclick = async () => {
      const mio = attivo === b; fermaCorsa(); spegni(); zitto(); if (mio) return;
      const g = giro; attivo = b; b.textContent = T.ferma;
      const zone = b.dataset.ascolta === 'tutto' ? [$('#inizio'), $('#contenuto')] : [$('#' + b.dataset.ascolta)];
      const pezzi = zone.flatMap(z => $$('h2,h3,h4,p,li,dt,dd,figcaption', z))
        .filter(e => !e.closest('.simulatore,.guida') && !(e.matches('li') && e.querySelector('h3,h4')) && !(e.matches('p') && e.closest('li')?.matches('.z0,.z1,.z2,.z3')))
        .map(e => e.matches('.soglie li') ? [...e.children].map(c => c.textContent).join('. ') : [...e.childNodes].map(n => n.textContent).join(''))
        .map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
      for (const p of pezzi) { if (g !== giro) return; await frase(p); }
      if (g === giro) zitto();
    };
  }
  addEventListener('pagehide', () => S && S.cancel());

  // Schema a blocchi
  const blocchi = $$('[data-blocco]'), giroSegnale = ['lidar', 'mcu', 'bridge', 'webcam', 'linux', 'ear', 'pc'];
  let passo = -1;
  const mostra = id => {
    blocchi.forEach(b => b.setAttribute('aria-pressed', b.dataset.blocco === id));
    $$('.dettaglio').forEach(d => d.classList.toggle('aperto', d.id === 'd-' + id));
  };
  const aggiorna = () => {
    $('#indietro').disabled = passo < 1;
    $('#avanti').textContent = passo < 0 ? T.segui : passo === giroSegnale.length - 1 ? T.ricomincia : T.avanti;
    $('#passo').textContent = passo < 0 ? '' : T.passo.replace('{n}', passo + 1).replace('{t}', giroSegnale.length);
  };
  blocchi.forEach(b => b.onclick = () => { passo = -1; mostra(b.dataset.blocco); aggiorna(); });
  $('#avanti').onclick = () => { passo = (passo + 1) % giroSegnale.length; mostra(giroSegnale[passo]); aggiorna(); };
  $('#indietro').onclick = () => { if (passo > 0) { passo--; mostra(giroSegnale[passo]); aggiorna(); } };
  mostra('lidar'); aggiorna();

  // Simulatore degli avvisi: stesse soglie dell'app CBH Video 10
  const dist = $('#distanza'), ogg = $('#oggetto'), avv = $('#avviso');
  const testo = () => {
    const d = +dist.value, O = T.oggetti[ogg.selectedIndex], o = O.toLowerCase();
    if (d > 100) return ['z0', T.silenzio, false];
    const [z, m] = d === 100 ? ['z1', T.metro] : d > 50 ? ['z2', T.vicino] : ['z3', T.pericolo];
    return [z, m.replace('{o}', o).replace('{O}', O).replace('{d}', d), true];
  };
  let acceso = false, prima = +dist.value, fermo;
  const disegna = () => {
    const [z, m, voce] = testo(), d = +dist.value;
    avv.className = z; avv.textContent = voce ? '“' + m + '”' : m;
    $('#cm').textContent = d + ' cm';
    dist.setAttribute('aria-valuetext', T.cm.replace('{d}', d) + (acceso ? '' : m)); // con l'avviso attivo parla già la voce
    const s = $('.scena'); s.dataset.z = z;
    s.setAttribute('aria-label', T.scena.replace('{s}', T.figure[ogg.selectedIndex]).replace('{d}', d)); s.style.setProperty('--d', (d - 20) / 180);
    $$('.ostacoli img').forEach((im, i) => im.classList.toggle('qui', i === ogg.selectedIndex));
    if (d !== prima) { s.classList.add('passi-in-corso'); clearTimeout(fermo); fermo = setTimeout(() => s.classList.remove('passi-in-corso'), 650); }
    prima = d;
  };
  const pausa = ms => new Promise(r => setTimeout(r, ms));

  // Avviso sonoro: finché è attivo parla a ogni spostamento; sotto i 50 cm ripete il pericolo ogni 3 secondi
  let turno = 0, pronunciato = '';
  function spegni() {
    if (!acceso) return;
    acceso = false; turno++; if (S) S.cancel();
    $('#parla').textContent = T.avviso[0]; $('#parla').classList.add('pieno'); disegna();
  }
  async function accendi() {
    fermaLettura(); acceso = true; const n = ++turno;
    $('#parla').textContent = T.avviso[1]; $('#parla').classList.remove('pieno'); disegna();
    if (!S || !S.getVoices().length) { if (!$('#muto')) avv.insertAdjacentHTML('afterend', `<p id="muto" role="status">${T.muto}</p>`); return; }
    $('#muto')?.remove();
    let detto = '', zona = '', quando = 0;
    pronunciato = ''; await frase(T.attivo);
    if (acceso && n === turno) pronunciato = T.attivo;
    while (acceso && n === turno) {
      const [z, m, voce] = testo();
      if (!voce) detto = zona = '';
      else if (m !== detto || (z === 'z3' && Date.now() - quando > 3000)) {
        detto = m; zona = z; let finita = false;
        frase(m).then(() => finita = true);
        const via = Date.now();
        // il pericolo interrompe subito l'avviso normale
        while (!finita && acceso && n === turno && Date.now() - via < 8000) {
          if (zona !== 'z3' && testo()[0] === 'z3') { S.cancel(); break; }
          await pausa(60);
        }
        quando = Date.now(); if (finita) pronunciato = m;
      }
      await pausa(80);
    }
  }
  const fermaLettura = zitto;
  $('#parla').onclick = () => { if (acceso) { fermaCorsa(); spegni(); annuncia(T.spento); } else accendi(); };
  dist.oninput = ogg.onchange = () => { fermaCorsa(); disegna(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { fermaCorsa(); spegni(); } });

  // Dimostrazione: il ragazzo cammina da solo verso l'ostacolo, con l'avviso attivo
  let corsa = 0, mia = false;
  function fermaCorsa() { corsa++; $('#avvicina').textContent = T.avvicina; if (mia) { mia = false; spegni(); } }
  $('#avvicina').onclick = async () => {
    if ($('#avvicina').textContent === T.stop) { fermaCorsa(); return; }
    const c = ++corsa; $('#avvicina').textContent = T.stop;
    dist.value = 200; disegna();
    if (!acceso) { mia = true; accendi(); }
    // Ogni passo aspetta che la voce abbia finito la frase, poi lascia un respiro
    const detta = async m => {
      if (!S || !S.getVoices().length) return pausa(2500);
      const via = Date.now();
      while (c === corsa && pronunciato !== m && Date.now() - via < 10000) await pausa(60);
    };
    await detta(T.attivo);
    for (let d = 190; d >= 30; d -= 10) {
      if (c !== corsa) return;
      dist.value = d; disegna();
      const [, m, voce] = testo();
      if (voce) { await detta(m); await pausa(1000); } else await pausa(700);
    }
    await pausa(1500);
    if (c === corsa) fermaCorsa();
  };
  // Messaggi che lo screen reader legge da solo: cambio di ostacolo e avviso spento
  const annuncia = t => { $('#annuncio').textContent = ''; setTimeout(() => $('#annuncio').textContent = t, 60); };
  ogg.addEventListener('change', () => { if (!acceso) annuncia(T.cm.replace('{d}', dist.value) + testo()[1]); });
  // Esc ferma qualsiasi voce
  addEventListener('keydown', e => { if (e.key === 'Escape') { fermaCorsa(); spegni(); zitto(); } });
  if (S) S.getVoices();
  disegna();
})();
