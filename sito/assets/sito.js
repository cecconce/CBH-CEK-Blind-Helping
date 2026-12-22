// Parti interattive del sito CBH. Senza JavaScript la pagina resta leggibile per intero.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = JSON.parse($('#testi').textContent), html = document.documentElement;
  html.classList.add('js');

  // Testo grande e alto contrasto, ricordati sul dispositivo
  for (const id of ['grande', 'contrasto']) {
    const b = $('#' + id);
    const set = on => { html.classList.toggle(id, on); b.setAttribute('aria-pressed', on); };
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
      const mio = attivo === b; fermaCorsa(); zitto(); if (mio) return;
      const g = giro; attivo = b; b.textContent = T.ferma;
      const zona = b.dataset.ascolta === 'tutto' ? $('#contenuto') : $('#' + b.dataset.ascolta);
      const pezzi = $$('h2,h3,h4,p,li,dt,dd,figcaption', zona)
        .filter(e => !e.closest('.simulatore,.guida') && !(e.matches('li') && e.querySelector('h3')) && !(e.matches('p') && e.closest('li')?.matches('.z0,.z1,.z2,.z3')))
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
  const disegna = () => {
    const [z, m, voce] = testo(), d = +dist.value;
    avv.className = z; avv.textContent = voce ? '“' + m + '”' : m;
    $('#cm').textContent = d + ' cm';
    dist.setAttribute('aria-valuetext', T.cm.replace('{d}', d) + m);
    const s = $('.scena'); s.dataset.z = z; s.style.setProperty('--d', (d - 20) / 180);
    $('#ostacolo').textContent = T.oggetti[ogg.selectedIndex];
  };
  let corsa = 0;
  function fermaCorsa() { corsa++; $('#avvicina').textContent = T.avvicina; }
  const di = async () => { const m = testo()[1]; if (S && S.getVoices().length) await frase(m); else if (!$('#muto')) avv.insertAdjacentHTML('afterend', `<p id="muto" role="status">${T.muto}</p>`); };
  dist.oninput = ogg.onchange = () => { fermaCorsa(); disegna(); };
  $('#parla').onclick = () => { fermaCorsa(); zitto(); di(); };
  const pausa = ms => new Promise(r => setTimeout(r, ms));
  $('#avvicina').onclick = async () => {
    if ($('#avvicina').textContent === T.stop) { fermaCorsa(); zitto(); return; }
    zitto(); const c = ++corsa; $('#avvicina').textContent = T.stop;
    for (let d = 200; d >= 30; d -= 10) {
      if (c !== corsa) return;
      dist.value = d; disegna();
      if ([100, 80, 50, 30].includes(d)) { await di(); await pausa(300); } else await pausa(350);
    }
    if (c === corsa) fermaCorsa();
  };
  if (S) S.getVoices();
  disegna();
})();
