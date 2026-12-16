// Examen 2 de alemán: motor de la web. El progreso se guarda solo en este navegador.
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const K = 'aleman_ex2';
const S = Object.assign({ best: {}, fallos: [], sabe: {} }, JSON.parse(localStorage.getItem(K) || '{}'));
const guarda = () => localStorage.setItem(K, JSON.stringify(S));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const azar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const toma = (a, n) => azar(a).slice(0, n);
const uno = (a) => a[Math.floor(Math.random() * a.length)];
const sinHtml = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
const svg = (p) => `<svg class="t" viewBox="0 0 24 24">${p}</svg>`;
const IC = {
  voz: svg('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'), atras: svg('<path d="m15 18-6-6 6-6"/>'), ir: svg('<path d="m9 18 6-6-6-6"/>'),
  esc: svg('<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15v3a2 2 0 0 1-2 2h-1v-7h3zM3 15v3a2 2 0 0 0 2 2h1v-7H3z"/>'), lec: svg('<path d="M2 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-2H2zM22 4h-7a3 3 0 0 0-3 3v13a3 3 0 0 1 3-2h7z"/>'),
  tex: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'), gra: svg('<path d="m9 11 3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>'),
};

// ---------- voz ----------
let vozDe = null;
const hayVoz = 'speechSynthesis' in window;
const buscaVoz = () => { const vs = speechSynthesis.getVoices(); vozDe = vs.find((v) => /^de(-|_)DE/i.test(v.lang) && /google|natural|online/i.test(v.name)) || vs.find((v) => /^de/i.test(v.lang)) || null; };
if (hayVoz) { buscaVoz(); speechSynthesis.onvoiceschanged = buscaVoz; }
function habla(t) {
  if (!hayVoz) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t.replace(/…|___/g, ' '));
  u.lang = 'de-DE'; u.rate = 0.9; if (vozDe) u.voice = vozDe; speechSynthesis.speak(u);
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-voz]'); if (b) { e.stopPropagation(); habla(b.dataset.voz); } });
const bVoz = (t) => (hayVoz ? `<button class="ic peq-ic" data-voz="${esc(t)}" aria-label="Escuchar">${IC.voz}</button>` : '');

// ---------- teclas ä ö ü ß ----------
let campo = null;
document.addEventListener('focusin', (e) => { if (e.target.matches('input, textarea')) campo = e.target; });
const TECLAS = `<div class="teclas" aria-label="Letras alemanas">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map((l) => `<button type="button" data-letra="${l}">${l}</button>`).join('')}</div>`;
document.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-letra]')) e.preventDefault(); });
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-letra]'); if (!b) return;
  if (!campo || !campo.isConnected) campo = $('main input:not([type=search]), main textarea');
  if (!campo || campo.disabled) return;
  campo.focus({ preventScroll: true }); campo.setRangeText(b.dataset.letra, campo.selectionStart, campo.selectionEnd, 'end');
});

// ---------- números y fechas ----------
const UNI = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const DEC = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function n99(n) { if (n < 20) return UNI[n]; const u = n % 10, d = Math.floor(n / 10); return u ? (u === 1 ? 'ein' : UNI[u]) + 'und' + DEC[d] : DEC[d]; }
function anioDe(y) { if (y >= 2000) return 'zweitausend' + n99(y - 2000); const c = Math.floor(y / 100), r = y % 100; return n99(c) + 'hundert' + n99(r); }
function ordDe(d) { const raro = { 1: 'ersten', 3: 'dritten', 7: 'siebten', 8: 'achten' }; if (raro[d]) return raro[d]; return d < 20 ? n99(d) + 'ten' : n99(d) + 'sten'; }

// ---------- comprobar respuestas ----------
const norm = (s) => String(s).toLowerCase().replace(/\.\.\.|…/g, ' ').replace(/[.,!?¿¡;:„“"/–-]/g, ' ').replace(/\s+/g, ' ').trim();
const plano = (s) => norm(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
function compara(dado, buenas) { // 2 = bien, 1 = bien salvo diéresis escrita como ae/oe/ue, 0 = mal
  if (buenas.some((b) => norm(b) === norm(dado))) return 2;
  return buenas.some((b) => plano(b) === plano(dado)) ? 1 : 0;
}
// en los textos se perdona escribir «Koln» por «Köln»
const rx = (p) => new RegExp(p.replace(/([aou])e/g, '$1e?'));
const FUNC = new Set('ich du er sie es wir ihr mein meine dein seine ihre seit nach im am um von in haben hat habe sind bin ist war wo wann was wie der die das ein eine dort zuerst dann heute gestern ja'.split(' '));
function fichas(s) {
  const t = s.replace(/[.?!]$/, '').split(' ');
  return t.map((w, i) => { if (!i && FUNC.has(w.toLowerCase())) w = w.toLowerCase(); if (i && t[i - 1].endsWith(',')) w = ', ' + w; return w.replace(/,$/, ''); });
}
const frase = (tk, fin) => { const s = tk.join(' ').replace(/ ,/g, ','); return s.charAt(0).toUpperCase() + s.slice(1) + (fin || ''); };
// otra orden correcta: «Von 2002 bis 2006 hat sie…» = «Sie hat von 2002 bis 2006…»
function otroOrden(w) {
  const t = w.replace(/[.?!]$/, '').split(' '), v = t.findIndex((x) => /^(hat|habe|ist|bin|arbeitet|studiere)$/.test(x));
  if (v < 1 || !/^(Von|Seit|\d{4})$/.test(t[0]) || !/^(er|sie|ich)$/.test(t[v + 1] || '')) return null;
  return [t[v + 1], t[v], ...t.slice(0, v), ...t.slice(v + 2)].join(' ');
}

// ---------- vocabulario ----------
const VOCT = [...VOC2, ...VOC.filter((v) => !VOC2.some((x) => x[0] === v[0]))];
const GRUPOS = [...new Set(VOCT.map((v) => v[2]))];

// ---------- generadores ----------
const reglaDe = (v) => { if (v === 'nacer') return 'Siempre con sein: ist geboren.'; if (v === 'mitarbeiten') return REGLA.sep; const p = PART.find((x) => x[0] === v || x[0].endsWith(' ' + v)); return p ? REGLA[p[3]] : ''; };
DOS.forEach((d) => { d.ex = reglaDe(d.v); });
const genPart = (n) => toma(PART, n).map(([v, aux, p, r]) => ({ t: 'part', v, aux, p, ex: REGLA[r] }));
const genPrat = (n, vs) => Array.from({ length: n }, () => { const v = uno(vs), i = Math.floor(Math.random() * 6); return { t: 'esc', q: `<b>${PRONS[i]}</b> · ${v} <small>(pasado)</small>`, a: [PRAT[v][i]], ex: i === 0 || i === 2 ? 'ich y er/sie son iguales.' : '' }; });
const genModPres = (n) => Array.from({ length: n }, () => { const v = uno(Object.keys(MODPRES)), i = Math.floor(Math.random() * 6); return { t: 'esc', q: `<b>${PRONS[i]}</b> · ${v} <small>(presente)</small>`, a: [MODPRES[v][i]], ex: i === 0 || i === 2 ? 'ich y er/sie son iguales.' : '' }; });
const MODALES = Object.keys(MODPRES);
function genAnio(n) {
  return Array.from({ length: n }, (_, k) => {
    if (k % 3 === 2) { const d = 1 + Math.floor(Math.random() * 28), m = Math.floor(Math.random() * 12);
      return { t: 'esc', q: `Ich bin am <b>${d}.${m + 1}.</b> geboren. <small>(escribe «am … ${MESES[m]}» con letras)</small>`, a: [`am ${ordDe(d)} ${MESES[m]}`], ex: 'Hasta el 19: número + ten. Desde el 20: número + sten. Raros: ersten, dritten, siebten, achten.' }; }
    const y = 1980 + Math.floor(Math.random() * 46);
    return { t: 'esc', q: `Escribe el año <b>${y}</b> como se dice`, a: [anioDe(y)], ex: y >= 2000 ? 'Desde 2000: zweitausend + el número.' : 'Hasta 1999: neunzehnhundert + el número.' };
  });
}
function genVoc(n) {
  const nom = VOCT.filter(([d]) => /^(der|die|das) /.test(d) && !d.includes('(Pl.)'));
  return Array.from({ length: n }, (_, k) => {
    if (k % 3 === 2) { const [d, e] = uno(nom), art = d.split(' ')[0], o = ['der', 'die', 'das']; return { t: 'eli', q: `¿Qué artículo lleva <b>${d.slice(4)}</b>? <small>(${e})</small>`, o, a: o.indexOf(art), fijo: true, voz: d }; }
    const x = uno(k % 2 ? VOCT : VOC2), lim = (s) => s.replace(' (Pl.)', ''), otros = toma(VOCT.filter((y) => y[2] === x[2] && y[0] !== x[0] && y[1] !== x[1]), 2);
    return k % 2 ? { t: 'eli', q: `¿Cómo se dice <b>${x[1]}</b>?`, o: [lim(x[0]), ...otros.map((y) => lim(y[0]))], a: 0, voz: lim(x[0]) } : { t: 'eli', q: `¿Qué significa <b>${lim(x[0])}</b>?`, o: [x[1], ...otros.map((y) => y[1])], a: 0, voz: lim(x[0]) };
  });
}
const de0 = (id) => SETS0.find((s) => s.id === id).items;
de0('ord').forEach((i) => { i.es = true; });
CVF.forEach((i) => { const o = otroOrden(i.w); if (o) i.alt = [o]; });

// ---------- las cuatro partes del examen ----------
const GRAM = {
  aux: { t: 'Completa: hat / ist + participio', s: 'Sie hat … gelernt', n: 10, f: (n) => toma(DOS, n) },
  mod: { t: 'Modales', s: 'kann, muss · konnte, musste', n: 12, f: (n) => azar([...toma(MOD, n - 5), ...genModPres(2), ...genPrat(3, MODALES)]) },
  pp2: { t: 'De presente a pasado', s: 'Ich lerne → Ich habe gelernt', n: 10, f: (n) => azar([...toma(de0('perf'), 3), ...toma(PP2, n - 3)]) },
  ord2: { t: 'Ordenar frases', s: 'El verbo, en segundo lugar', n: 8, f: (n) => azar([...toma(ORD2, n - 2), ...toma(de0('ord'), 2)]) },
  prep: { t: 'am, im, um, bis, seit…', s: 'Preposiciones de tiempo', n: 12, f: (n) => azar([...toma(PREP2, 8), ...toma(de0('prep'), n - 8)]) },
  kon2: { t: 'denn, oder, aber…', s: 'Unir frases', n: 10, f: (n) => azar([...toma(KON2, 7), ...toma(de0('kon'), n - 7)]) },
  prat: { t: 'war y hatte', s: 'sein y haben en pasado', n: 10, f: (n) => azar([...genPrat(5, ['sein', 'haben']), ...toma(de0('prat').filter((i) => i.t === 'esc'), n - 5)]) },
  part: { t: 'Participios', s: 'machen → hat gemacht', n: 12, f: genPart },
  anio: { t: 'Años y fechas', s: '1997, am 14. März', n: 8, f: genAnio },
  voc: { t: 'Vocabulario', s: 'Significado y artículo', n: 12, f: genVoc },
};
const PARTES = [
  { id: 'esc', t: 'Escucha', s: 'Un audio con preguntas a, b, c', ej: ESCUCHA.map((e) => ({ k: 'a_' + e.id, t: e.t, s: e.s, ir: (fin) => vTest('a', e.id, fin) })) },
  { id: 'lec', t: 'Lectura', s: 'Dos textos: verdadero o falso, o a, b, c', ej: LECTURA.map((e) => ({ k: e.id, t: e.t, s: e.s, ir: (fin) => vTest('l', e.id, fin) })) },
  { id: 'tex', t: 'Escritura', s: 'De un CV a un texto y de un texto a una tabla', grupos: [
    ['1 · Te dan un CV y escribes un texto', [{ k: 'cvf', t: 'Primero, frase a frase', s: 'Ordena las frases de un CV', ir: () => empieza(toma(CVF, 8), 'Frases de un CV', 'cvf') }, ...CVS.map((c) => ({ k: 'c_' + c.id, t: c.t, s: c.s, ir: (fin) => vTexto(c.id, fin) }))]],
    ['2 · Te dan un texto y rellenas la tabla', FICHAS.map((f) => ({ k: 'f_' + f.id, t: f.t, s: f.s, ir: (fin) => vTabla(f.id, fin) }))]] },
  { id: 'gra', t: 'Gramática', s: 'Verbos en pasado, modales, ordenar y preposiciones', ej: Object.entries(GRAM).map(([k, g]) => ({ k, t: g.t, s: g.s, ir: () => empieza(g.f(g.n), g.t, k) })) },
];
PARTES[2].ej = PARTES[2].grupos.flatMap((g) => g[1]);
const media = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const progParte = (p) => Math.round(media(p.ej.map((e) => S.best[e.k] || 0)));
const apunta = (k, pct) => { S.best[k] = Math.max(S.best[k] || 0, pct); guarda(); };

// ---------- navegación ----------
let tab = 'inicio', parteOn = 'gra', palOn = 'voc';
const main = $('main');
const marca = (t) => { tab = t; $$('nav button').forEach((b) => { const si = b.dataset.t === t; b.classList.toggle('on', si); si ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); }); };
function ir(t) { marca(t); ({ inicio: vInicio, teoria: vTeoria, palabras: vPalabras, practica: vPractica })[t](); scrollTo(0, 0); }
$$('nav button').forEach((b) => b.addEventListener('click', () => ir(b.dataset.t)));
const cab = (t, sub, atras) => `<header class="cab">${atras ? `<button class="ic" id="atras" aria-label="Volver">${IC.atras}</button>` : ''}<div><h1>${t}</h1>${sub ? `<p class="suave">${sub}</p>` : ''}</div></header>`;
const pon = (h, ancho) => { if (hayVoz) speechSynthesis.cancel(); main.classList.toggle('ancho', !!ancho); main.innerHTML = h; };
const nota = (b) => `<span class="nota ${b >= 80 ? 'ok' : ''}">${b != null ? b + ' %' : 'sin hacer'}</span>`;

// ---------- INICIO ----------
function vInicio() {
  const ps = PARTES.map(progParte), tot = Math.round(media(ps));
  pon(cab('Examen 2 de alemán', 'Tu Lebenslauf, en pasado') + `
  <div class="card prog"><div class="fila entre"><b>Tu preparación</b><span class="num">${tot} %</span></div><div class="barra"><i style="width:${tot}%"></i></div></div>
  <h2 class="sub">Las cuatro partes del examen</h2>
  <div class="partes">${PARTES.map((p, i) => `<button class="parte" data-p="${p.id}"><span class="ic2">${IC[p.id]}</span><b>${p.t}</b><small>${p.s}</small><span class="barra"><i style="width:${ps[i]}%"></i></span></button>`).join('')}</div>
  <div class="dosb"><button class="btn pri" id="simu"><b>Simulacro</b><small>Las cuatro partes, en orden</small></button>
  <button class="btn" id="fallos" ${S.fallos.length ? '' : 'disabled'}><b>Repasar fallos</b><small>${S.fallos.length} guardados</small></button></div>
  <h2 class="sub">Por dónde empezar</h2>
  <div class="temas">${[['oro', 'Lee «El pasado en 2 minutos»', 'Es la base de casi todo'], ['aux', 'Haz «hat / ist + participio»', 'Hasta sacar un 80 %'], ['f_peter', 'Rellena la ficha de Peter', 'Corta, como en el examen'], ['c_anna', 'Escribe el texto de Anna', 'Con los moldes delante']].map(([id, t, s], i) => `<button class="tema" data-paso="${id}"><span class="nro">${i + 1}</span><span><b>${t}</b><small>${s}</small></span>${S.best[id] != null ? nota(S.best[id]) : ''}${IC.ir}</button>`).join('')}</div>`);
  $$('[data-p]').forEach((b) => b.onclick = () => { parteOn = b.dataset.p; ir('practica'); });
  $('#simu').onclick = simulacro;
  $('#fallos').onclick = () => empieza(toma(S.fallos, 15), 'Repasar fallos', 'fallos');
  $$('[data-paso]').forEach((b) => b.onclick = () => { const id = b.dataset.paso, i = TEMAS.findIndex((t) => t.id === id); if (i >= 0) { marca('teoria'); vTema(i); } else lanza(id); scrollTo(0, 0); });
}
function lanza(k) { const p = PARTES.find((x) => x.ej.some((e) => e.k === k)); parteOn = p.id; marca('practica'); p.ej.find((e) => e.k === k).ir(); scrollTo(0, 0); }

// ---------- TEORÍA ----------
function vTeoria() {
  pon(cab('Teoría', 'Corta y con ejemplos. Cada tema tiene sus ejercicios.') + `<div class="temas">${TEMAS.map((t, i) => `<button class="tema" data-i="${i}"><span class="nro">${i + 1}</span><span><b>${t.t}</b><small>${t.s}</small></span>${t.set && S.best[t.set] != null ? nota(S.best[t.set]) : ''}${IC.ir}</button>`).join('')}</div>`);
  $$('.tema').forEach((b) => b.onclick = () => { vTema(+b.dataset.i); scrollTo(0, 0); });
}
function vTema(i) {
  const t = TEMAS[i], set = t.set || (t.id === 'textotabla' ? 'f_peter' : '');
  pon(cab(t.t, t.s, true) + `<article class="card texto">${t.html}</article>${set ? '<button class="btn pri ancho" id="prac">Practicar esto</button>' : ''}
  <div class="fila entre pie">${i > 0 ? `<button class="btn" id="ant">← ${TEMAS[i - 1].t}</button>` : '<span></span>'}${i < TEMAS.length - 1 ? `<button class="btn" id="sigt">${TEMAS[i + 1].t} →</button>` : ''}</div>`);
  $('#atras').onclick = () => ir('teoria');
  if (set) $('#prac').onclick = () => lanza(set);
  if ($('#ant')) $('#ant').onclick = () => { vTema(i - 1); scrollTo(0, 0); };
  if ($('#sigt')) $('#sigt').onclick = () => { vTema(i + 1); scrollTo(0, 0); };
  const ti = $('#tablaIrr');
  if (ti) ti.innerHTML = IRR.map(([g, vs]) => `<div class="grupo"><h3>${g}</h3>${vs.map(([a, b, s]) => `<button class="par" data-voz="${a}, ${s ? 'ist' : 'hat'} ${b}"><span>${a}</span><b>${s ? 'ist ' : 'hat '}${b}</b></button>`).join('')}</div>`).join('');
}

// ---------- PALABRAS ----------
function vPalabras() {
  const ops = [['voc', 'Vocabulario'], ['ver', 'Verbos'], ['tra', 'Textos'], ['tar', 'Tarjetas']];
  pon(cab('Palabras', 'Toca cualquier palabra para oírla en alemán.') + `<div class="seg segs" role="group" aria-label="Qué ver">${ops.map(([k, t]) => `<button data-k="${k}" class="${k === palOn ? 'on' : ''}" aria-pressed="${k === palOn}">${t}</button>`).join('')}</div><div id="pal"></div>`);
  $$('.segs button').forEach((b) => b.onclick = () => { palOn = b.dataset.k; vPalabras(); });
  ({ voc: pVoc, ver: pVer, tra: pTra, tar: pTar })[palOn]($('#pal'));
}
const par = (d, e) => `<button class="par" data-voz="${esc(d.replace(' (Pl.)', ''))}"><b>${d}</b><span>${e}</span></button>`;
function pVoc(c) {
  c.innerHTML = `<input type="search" id="busca" placeholder="Buscar en alemán o en español" aria-label="Buscar palabra"><div id="res"></div>`;
  const pinta = (q) => { const f = plano(q);
    $('#res').innerHTML = f ? (VOCT.filter((v) => plano(v[0]).includes(f) || plano(v[1]).includes(f)).map((v) => par(v[0], v[1])).join('') || '<p class="suave sub">No está en la lista.</p>')
      : GRUPOS.map((g, i) => `<details class="card" ${i < 2 ? 'open' : ''}><summary><b>${g}</b> <span class="suave peq">${VOCT.filter((v) => v[2] === g).length}</span></summary>${VOCT.filter((v) => v[2] === g).map((v) => par(v[0], v[1])).join('')}</details>`).join(''); };
  pinta(''); $('#busca').oninput = (e) => pinta(e.target.value);
}
function pVer(c) {
  c.innerHTML = `<div class="fila entre sub2"><p class="suave peq">Tapa el pasado e intenta decirlo antes de mirar.</p><button class="btn mini" id="tapa" aria-pressed="false">Tapar pasado</button></div>
  ${VERBOS.map(([g, vs]) => `<div class="card"><h2>${g}</h2><table class="verbos"><tr><th>Verbo</th><th>Pasado</th></tr>${vs.map(([i, p, x, e]) => `<tr><td><b class="de">${i}</b>${p !== '–' && p !== i ? `<small class="de">er/sie ${p}</small>` : ''}<small>${e}</small></td><td><button class="pas de" data-voz="${esc(i === 'geboren' ? x : i + ', ' + x)}">${x}</button></td></tr>`).join('')}</table></div>`).join('')}`;
  $('#tapa').onclick = (e) => { const on = c.classList.toggle('tapado'); e.target.textContent = on ? 'Mostrar pasado' : 'Tapar pasado'; e.target.setAttribute('aria-pressed', on); $$('.pas', c).forEach((b) => b.classList.remove('visto')); };
  $$('.pas', c).forEach((b) => b.addEventListener('click', () => b.classList.add('visto')));
}
const LISTAT = () => [...FICHAS.map((f) => [f.id, f.t, f.id === 'luisa' ? 'El texto de clase' : 'Ficha']), ...LECTURA.filter((l) => l.id !== 'l_luisa').map((l) => [l.id.slice(2), l.t, 'Lectura']), ...ESCUCHA.map((e) => [e.id, e.t, 'Audio'])];
function pTra(c) {
  const ord = LISTAT().sort((a, b) => (b[0] === 'luisa') - (a[0] === 'luisa'));
  c.innerHTML = `<div class="temas">${ord.map(([id, t, s]) => `<button class="tema" data-id="${id}"><span><b>${t}</b><small>${s}</small></span>${IC.ir}</button>`).join('')}</div>`;
  $$('.tema', c).forEach((b) => { b.firstElementChild.style.flex = '1'; b.onclick = () => { vLeer(b.dataset.id); scrollTo(0, 0); }; });
}
const bilingue = (id) => `<div class="bil">${paresDe(id).map(([d, e]) => `<div class="fr"><button class="de" data-voz="${esc(d)}">${d}</button><p class="es">${e}</p></div>`).join('')}</div>`;
function vLeer(id) {
  const t = LISTAT().find((x) => x[0] === id);
  pon(cab(t[1], 'Toca una frase para oírla', true) + `<div class="card"><button class="btn mini" id="ver" aria-pressed="true" style="margin-top:0">Ocultar traducción</button>${bilingue(id)}</div>`);
  $('#atras').onclick = () => ir('palabras');
  $('#ver').onclick = (e) => { const o = $('.bil').classList.toggle('solo'); e.target.textContent = o ? 'Ver traducción' : 'Ocultar traducción'; e.target.setAttribute('aria-pressed', !o); };
}
// tarjetas: español → alemán
const MAZOS = () => [['Verbos en pasado', VERBOS.flatMap(([, vs]) => vs.map(([i, , x, e]) => [i === 'geboren' ? x : `${i} → ${x}`, e]))], ...GRUPOS.map((g) => [g, VOCT.filter((v) => v[2] === g).map((v) => [v[0], v[1]])])];
function pTar(c) {
  c.innerHTML = `<p class="suave peq sub2">Ves la palabra en español y la dices en alemán. Las que no sepas vuelven a salir.</p><div class="temas">${MAZOS().map(([t, m], i) => `<button class="tema" data-i="${i}"><span style="flex:1"><b>${t}</b><small>${m.filter((x) => S.sabe[x[0]]).length} de ${m.length} aprendidas</small></span>${IC.ir}</button>`).join('')}</div>`;
  $$('.tema', c).forEach((b) => b.onclick = () => { const [t, m] = MAZOS()[+b.dataset.i], falta = m.filter((x) => !S.sabe[x[0]]); vTarjeta(t, toma(falta.length ? falta : m, 15), 0); scrollTo(0, 0); });
}
function vTarjeta(t, cola, ok) {
  if (!cola.length) { pon(cab(t, '', true) + `<div class="card centro"><p class="nota-grande num">${ok}</p><p>palabras aprendidas en esta ronda.</p></div><button class="btn pri ancho" id="mas">Elegir otro grupo</button>`); $('#atras').onclick = $('#mas').onclick = () => ir('palabras'); return; }
  const [d, e] = cola[0];
  pon(cab(t, `Quedan ${cola.length}`, true) + `<div class="card tarjeta"><p class="grande">${e}</p><div id="cara"><button class="btn pri" id="gira">Ver en alemán</button></div></div>`);
  $('#atras').onclick = () => ir('palabras');
  $('#gira').onclick = () => { $('#cara').innerHTML = `<p class="de respuesta">${d}</p><div class="fila"><button class="btn" id="no">No la sabía</button><button class="btn pri" id="si">La sabía</button></div>`; habla(d.replace(' (Pl.)', '').replace('→', ',')); $('#si').focus({ preventScroll: true });
    $('#si').onclick = () => { S.sabe[d] = 1; guarda(); vTarjeta(t, cola.slice(1), ok + 1); };
    $('#no').onclick = () => { delete S.sabe[d]; guarda(); vTarjeta(t, cola.length > 1 ? [...cola.slice(1), cola[0]] : cola, ok); }; };
}

// ---------- PRACTICA ----------
function vPractica() {
  const p = PARTES.find((x) => x.id === parteOn), bot = (e) => `<button class="set" data-k="${e.k}"><b>${e.t}</b><small>${e.s}</small><span class="barra"><i style="width:${S.best[e.k] || 0}%"></i></span>${nota(S.best[e.k])}</button>`;
  pon(cab('Practica', 'En el mismo orden que el examen.') + `<div class="seg segs" role="group" aria-label="Parte del examen">${PARTES.map((x) => `<button data-p="${x.id}" class="${x === p ? 'on' : ''}" aria-pressed="${x === p}">${x.t}</button>`).join('')}</div>
  <p class="suave sub2">${p.s}.</p>${p.grupos ? p.grupos.map(([t, ej]) => `<h2 class="sub">${t}</h2><div class="sets">${ej.map(bot).join('')}</div>`).join('') : `<div class="sets">${p.ej.map(bot).join('')}</div>`}`);
  $$('.segs button').forEach((b) => b.onclick = () => { parteOn = b.dataset.p; vPractica(); });
  $$('.set').forEach((b) => b.onclick = () => { p.ej.find((e) => e.k === b.dataset.k).ir(); scrollTo(0, 0); });
}
// botones del final de cada ejercicio: en el simulacro, pasa a la parte siguiente
function cierre(donde, pct, fin, otra) {
  const d = document.createElement('div'); d.className = 'fila';
  d.innerHTML = fin ? '<button class="btn pri" id="sigp" style="flex:1">Siguiente parte</button>' : '<button class="btn" id="vuelve">Volver</button><button class="btn pri" id="otra" style="flex:1">Otra vez</button>';
  donde.append(d);
  if (fin) $('#sigp').onclick = () => fin(pct); else { $('#vuelve').onclick = () => ir('practica'); $('#otra').onclick = () => { otra(); scrollTo(0, 0); }; }
}
const salir = (fin) => { $('#atras').onclick = () => { if (fin && !confirm('¿Salir del simulacro?')) return; ses = null; sim = null; ir(fin ? 'inicio' : 'practica'); }; };
const resumen = (pct) => `<div class="card centro resumen" tabindex="-1"><p class="nota-grande num">${pct} %</p><p>${pct >= 90 ? '¡Te lo sabes!' : pct >= 70 ? 'Muy bien. Mira los fallos y repite.' : pct >= 50 ? 'Vas bien. Relee la teoría y repite.' : 'Lee la teoría con calma y vuelve.'}</p></div>`;

// ---------- ESCUCHA y LECTURA: todas las preguntas en una página ----------
function vTest(tipo, id, fin) {
  const e = (tipo === 'a' ? ESCUCHA : LECTURA).find((x) => x.id === id), res = {}, tx = id.replace(/^l_/, '');
  const arriba = tipo === 'a' ? `<div class="card audio"><audio id="au" controls preload="metadata" src="audio/${id}.mp3"></audio><div class="fila"><button class="btn mini" id="lento" aria-pressed="false">Más lento</button><button class="btn mini" id="menos">Atrás 5 s</button></div></div>`
    : `<div class="card lectura de">${TEXTOS[tx]}</div>`;
  pon(cab(fin ? sim.titulo() : e.t, e.s, true) + `<div class="cols"><div class="fija">${arriba}</div><div id="pr">${e.q.map(([q, o], i) => `<fieldset class="card tq" data-i="${i}"><legend class="de"><b>${i + 1}.</b> ${q}</legend><div class="ops">${o.map((x, k) => `<button class="op de" data-k="${k}" aria-pressed="false">${o.length > 2 ? `<span class="suave">${'abc'[k]})</span> ` : ''}${x}</button>`).join('')}</div></fieldset>`).join('')}<button class="btn pri ancho" id="corr" disabled>Corregir</button></div></div>`, true);
  salir(fin);
  if (tipo === 'a') { const au = $('#au'); $('#lento').onclick = (ev) => { const l = au.playbackRate === 1; au.playbackRate = l ? 0.8 : 1; ev.target.textContent = l ? 'Velocidad normal' : 'Más lento'; ev.target.setAttribute('aria-pressed', l); }; $('#menos').onclick = () => { au.currentTime = Math.max(0, au.currentTime - 5); }; }
  $$('.tq .op').forEach((b) => b.onclick = () => { const f = b.closest('.tq'); res[f.dataset.i] = +b.dataset.k; $$('.op', f).forEach((x) => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); $('#corr').disabled = Object.keys(res).length < e.q.length; });
  $('#corr').onclick = () => {
    let ok = 0;
    e.q.forEach(([, o, a, ex], i) => { const f = $(`.tq[data-i="${i}"]`), bien = res[i] === a; if (bien) ok++;
      $$('.op', f).forEach((b, k) => { b.disabled = true; b.classList.remove('sel'); if (k === a) b.classList.add('bien'); else if (k === res[i]) b.classList.add('mal'); });
      if (ex) f.insertAdjacentHTML('beforeend', `<p class="expl">${ex}</p>`); });
    const pct = Math.round((ok / e.q.length) * 100); apunta(tipo === 'a' ? 'a_' + id : id, pct);
    $('#corr').remove();
    $('#pr').insertAdjacentHTML('afterbegin', resumen(pct));
    $('#pr').insertAdjacentHTML('beforeend', `<details class="card"><summary><b>${tipo === 'a' ? 'Leer el audio' : 'Texto'} con traducción</b></summary>${bilingue(tx)}</details>`);
    cierre($('#pr'), pct, fin, () => vTest(tipo, id)); $('.resumen').scrollIntoView({ block: 'center' });
  };
}

// ---------- ESCRITURA 2: texto → tabla ----------
function vTabla(id, fin) {
  const f = FICHAS.find((x) => x.id === id);
  pon(cab(fin ? sim.titulo() : f.t, 'Lee el texto y rellena la ficha. Basta con el dato.', true) + `<div class="cols"><div class="fija"><div class="card lectura de">${f.fr.map((x) => x[0]).join(' ')}</div></div>
  <div id="pr"><div class="card ficha-cv">${f.ca.map(([c, q], i) => `<div class="campo"><label for="c${i}"><b class="de">${c}</b><small class="de">${q}</small></label><input id="c${i}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"></div>`).join('')}${TECLAS}</div><button class="btn pri ancho" id="corr">Corregir</button></div></div>`, true);
  salir(fin);
  $('#corr').onclick = () => {
    let pts = 0;
    f.ca.forEach(([, , sol, pat], i) => { const inp = $('#c' + i), v = plano(inp.value), n = pat.filter((p) => rx(p).test(v)).length, p = n / pat.length; pts += p; inp.disabled = true;
      inp.closest('.campo').classList.add(p === 1 ? 'bien' : 'mal');
      inp.insertAdjacentHTML('afterend', p === 1 ? `<p class="expl ok">Bien${norm(inp.value) === norm(sol) ? '' : `. Modelo: <span class="de">${sol}</span>`}</p>` : `<p class="expl no">${n ? 'Falta algo. ' : ''}Solución: <b class="de">${sol}</b></p>`); });
    const pct = Math.round((pts / f.ca.length) * 100); apunta('f_' + id, pct);
    $('#corr').remove(); $('.teclas').remove();
    $('#pr').insertAdjacentHTML('afterbegin', resumen(pct));
    $('#pr').insertAdjacentHTML('beforeend', `<details class="card"><summary><b>Texto con traducción</b></summary>${bilingue(id)}</details>`);
    cierre($('#pr'), pct, fin, () => vTabla(id)); $('.resumen').scrollIntoView({ block: 'center' });
  };
}

// ---------- ESCRITURA 1: CV → texto ----------
function vTexto(id, fin) {
  const c = CVS.find((x) => x.id === id);
  pon(cab(fin ? sim.titulo() : c.t, c.s + '. Una frase por cada dato.', true) + `<div class="cols"><div class="fija"><div class="card"><h2 class="de">Lebenslauf</h2><table class="cv">${c.filas.map(([a, b]) => `<tr><th class="de">${a}</th><td class="de">${esc(b).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table></div>
  <details class="card"><summary><b>Ayuda: las frases en español</b></summary><ol class="lista">${c.fr.map((x) => `<li>${x[1]}</li>`).join('')}</ol></details></div>
  <div id="pr"><div class="card"><label for="tx" class="suave peq">Escribe el texto en alemán</label><textarea id="tx" rows="12" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>${TECLAS}<p class="suave peq num" id="pal2">0 palabras</p></div><button class="btn pri ancho" id="corr" disabled>Corregir</button></div></div>`, true);
  salir(fin);
  const tx = $('#tx');
  tx.oninput = () => { const n = tx.value.trim() ? tx.value.trim().split(/\s+/).length : 0; $('#pal2').textContent = n + (n === 1 ? ' palabra' : ' palabras'); $('#corr').disabled = n < 4; };
  $('#corr').onclick = () => {
    const t = plano(tx.value); let ok = 0, tot = 0;
    const filas = c.fr.map(([dato, , mod, pat]) => { const falta = pat.filter(([p]) => !rx(p).test(t)).map((x) => x[1]); tot += pat.length; ok += pat.length - falta.length;
      return `<div class="card rev ${falta.length ? 'mal' : 'bien'}"><p><b class="de">${dato}</b> ${falta.length ? `<span class="suave">Revisa: </span><span class="de">${falta.join(' · ')}</span>` : '<span class="okt">Bien</span>'}</p><p class="de mod">${mod}</p></div>`; }).join('');
    const fr = tx.value.split(/(?<=[^\d][.!?])\s+|\n+|(?<=\d{4}\.)\s+(?=[A-ZÄÖÜ])/).map(plano), av = AVISOS.filter(([p]) => fr.some((s) => rx(p).test(s))).map((x) => x[1]);
    const pct = Math.round((ok / tot) * 100); apunta('c_' + id, pct);
    tx.disabled = true; $('#corr').remove(); $('.teclas').remove();
    $('#pr').insertAdjacentHTML('afterbegin', resumen(pct));
    $('#pr').insertAdjacentHTML('beforeend', `${av.length ? `<div class="truco"><b>Errores típicos que he visto</b><ul class="lista">${av.map((a) => `<li>${a}</li>`).join('')}</ul></div>` : ''}<h2 class="sub">Dato por dato, con un modelo</h2><p class="suave peq">Compruebo los datos, los verbos y las preposiciones, no todo el texto. Compara tus frases con el modelo: puede haber otras formas correctas.</p>${filas}`);
    cierre($('#pr'), pct, fin, () => vTexto(id)); $('.resumen').scrollIntoView({ block: 'center' });
  };
}

// ---------- GRAMÁTICA: preguntas una a una ----------
let ses = null, sim = null;
const clave = (it) => it.t + '|' + (it.q || it.v);
const solucion = (it) => (it.t === 'part' ? it.aux + ' ' + it.p : it.t === 'eli' ? it.o[it.a] : it.t === 'ord' ? it.w : it.t === 'dos' ? it.a.join(' … ') : it.a[0]);
function empieza(items, titulo, id, alFin) { ses = { items, titulo, id, alFin, i: 0, ok: 0, mal: [] }; pregunta(); scrollTo(0, 0); }
const ENT = 'autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done"';
function pregunta() {
  const it = ses.items[ses.i], n = ses.items.length, comp = '<button class="btn pri ancho" id="comp">Comprobar</button>';
  ses.hecho = false;
  let c = '';
  if (it.t === 'part') c = `<p class="q">Pon en pasado: <b class="de">${it.v}</b></p><div class="seg" id="aux"><button data-a="hat">hat</button><button data-a="ist">ist</button></div><input id="resp" ${ENT} placeholder="participio (p. ej. gemacht)" aria-label="Participio">${TECLAS}${comp}`;
  else if (it.t === 'dos') c = `<p class="q de">${it.q} <small>(${it.v})</small></p><div class="dosc"><label>haben o sein<input id="r1" ${ENT}></label><label>participio<input id="r2" ${ENT}></label></div>${TECLAS}${comp}`;
  else if (it.t === 'esc') c = `${it.larga ? '<p class="suave peq">Pásala a pasado</p>' : ''}<p class="q de">${it.q}</p><input id="resp" ${ENT} placeholder="Escribe aquí" aria-label="Tu respuesta">${TECLAS}${comp}`;
  else if (it.t === 'eli') { const ord = it.fijo ? it.o.map((_, k) => k) : azar(it.o.map((_, k) => k)); c = `<p class="q de">${it.q}</p><div class="ops">${ord.map((k) => `<button class="op de" data-k="${k}">${it.o[k]}</button>`).join('')}</div>`; }
  else { ses.tk = azar([...fichas(it.w), ...(it.d || [])]); ses.sel = [];
    c = `<p class="q">${it.es ? 'Dilo en alemán:' : 'Pásala a pasado:'}<br><b class="${it.es ? '' : 'de'}">${it.q}</b></p><div class="construye" id="hecha"></div><div class="fichas" id="pool">${ses.tk.map((w, k) => `<button class="ficha de" data-k="${k}">${w}</button>`).join('')}</div><div class="fila"><button class="btn" id="borra">Borrar</button><button class="btn pri" id="comp" style="flex:1">Comprobar</button></div>`; }
  pon(`<header class="cab"><button class="ic" id="atras" aria-label="Salir">${IC.atras}</button><div style="flex:1"><h2>${ses.titulo}</h2><div class="barra"><i style="width:${(ses.i / n) * 100}%"></i></div></div><span class="num suave">${ses.i + 1}/${n}</span></header><div class="card preg">${c}<div id="fb" aria-live="polite"></div></div>`);
  salir(ses.alFin);
  const inps = $$('.preg input');
  inps.forEach((x, k) => x.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; e.preventDefault(); if (inps[k + 1] && !inps[k + 1].value) inps[k + 1].focus(); else if (!ses.hecho) corrige(); }));
  if (inps[0]) inps[0].focus({ preventScroll: true });
  if (it.t === 'part') { ses.aux = ''; $$('#aux button').forEach((b) => b.onclick = () => { if (ses.hecho) return; ses.aux = b.dataset.a; $$('#aux button').forEach((x) => x.classList.toggle('on', x === b)); $('#resp').focus({ preventScroll: true }); }); }
  if ($('#comp')) $('#comp').onclick = () => corrige();
  if (it.t === 'eli') $$('.op').forEach((b) => b.onclick = () => { if (!ses.hecho) corrige(+b.dataset.k, b); });
  if (it.t === 'ord') {
    const p2 = () => { $('#hecha').innerHTML = ses.sel.length ? ses.sel.map((k) => `<button class="ficha puesta de" data-k="${k}">${ses.tk[k]}</button>`).join('') : '<span class="suave">Toca las palabras en orden</span>';
      $$('#pool .ficha').forEach((b) => { const u = ses.sel.includes(+b.dataset.k); b.classList.toggle('usada', u); b.disabled = u; });
      $$('#hecha .ficha').forEach((b) => b.onclick = () => { if (ses.hecho) return; ses.sel = ses.sel.filter((k) => k !== +b.dataset.k); p2(); }); };
    p2();
    $$('#pool .ficha').forEach((b) => b.onclick = () => { if (ses.hecho) return; ses.sel.push(+b.dataset.k); p2(); });
    $('#borra').onclick = () => { if (!ses.hecho) { ses.sel = []; p2(); } };
  }
}
function corrige(k, boton) {
  const it = ses.items[ses.i], buena = solucion(it); let r = 0, dijo = '', extra = '';
  if (it.t === 'part') { const v = $('#resp').value; if (!ses.aux) { $('#fb').innerHTML = '<p class="aviso">Elige primero <b>hat</b> o <b>ist</b>.</p>'; return; } if (!v.trim()) return; dijo = ses.aux + ' ' + v; r = ses.aux === it.aux ? compara(v, [it.p, it.p.replace(/^sich /, '')]) : 0; }
  else if (it.t === 'dos') { const a = $('#r1').value, b = $('#r2').value; if (!a.trim() || !b.trim()) return; const x = compara(a, [it.a[0]]), y = compara(b, [it.a[1]]); dijo = a + ' … ' + b; r = Math.min(x, y); if (!r && (x || y)) extra = x ? 'El auxiliar está bien; falla el participio.' : 'El participio está bien; falla el auxiliar.'; }
  else if (it.t === 'esc') { dijo = $('#resp').value; if (!dijo.trim()) return; r = compara(dijo, it.a); }
  else if (it.t === 'eli') { r = k === it.a ? 2 : 0; $$('.op').forEach((b) => { b.disabled = true; if (+b.dataset.k === it.a) b.classList.add('bien'); }); if (!r) { boton.classList.add('mal'); dijo = it.o[k]; } }
  else { if (!ses.sel.length) return; const tk = ses.sel.map((x) => ses.tk[x].toLowerCase()), fin = (it.w.match(/[.?!]$/) || [''])[0], val = [it.w, ...(it.alt || [])].map((s) => fichas(s).join('|').toLowerCase());
    r = val.includes(tk.join('|')) ? 2 : 0; dijo = frase(ses.sel.map((x) => ses.tk[x]), fin); $('#hecha').innerHTML = `<p class="de">${esc(dijo)}</p>`; }
  ses.hecho = true; $$('.preg input').forEach((x) => { x.readOnly = true; });
  const ok = r > 0, c = clave(it); if (ok) ses.ok++; else ses.mal.push({ it, dijo });
  if (!ok && !S.fallos.some((f) => clave(f) === c)) S.fallos = [it, ...S.fallos].slice(0, 80);
  if (ok && ses.id === 'fallos') S.fallos = S.fallos.filter((f) => clave(f) !== c);
  guarda();
  const hueco = (a) => { let j = 0; return sinHtml(it.q).replace(/\(.*?\)/g, '').replace(/___/g, () => a[j++] || ''); };
  const voz = it.voz || (it.t === 'part' ? `${it.v}, ${it.aux} ${it.p}` : it.t === 'ord' ? it.w : it.t === 'dos' ? hueco(it.a) : it.t === 'esc' && it.q.includes('___') ? hueco([it.a[0]]) : it.t === 'eli' && it.q.includes('___') ? hueco(buena.split(' … ')) : '');
  $('#fb').innerHTML = `<div class="fb ${ok ? 'si' : 'no'}"><b>${ok ? (r === 1 ? '¡Bien! Con diéresis se escribe así:' : '¡Correcto!') : it.t === 'ord' ? 'No del todo. Así es correcto:' : 'No. La respuesta es:'}</b>${!ok || r === 1 ? `<p class="de grande">${esc(buena)}</p>` : ''}${extra ? `<p>${extra}</p>` : ''}${it.ex ? `<p>${it.ex}</p>` : ''}${voz && hayVoz ? `<button class="btn mini" data-voz="${esc(voz)}">${IC.voz} Escuchar</button>` : ''}</div><button class="btn pri ancho" id="sig">${ses.i + 1 < ses.items.length ? 'Siguiente' : 'Ver resultado'}</button>`;
  if ($('#borra')) $('#borra').parentElement.remove(); else if ($('#comp')) $('#comp').remove();
  if ($('.teclas')) $('.teclas').remove();
  // el Enter que corrige no debe pasar también a la siguiente
  $('#sig').onclick = sigue; setTimeout(() => { if ($('#sig')) $('#sig').focus({ preventScroll: true }); }, 60);
  $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function sigue() { ses.i++; if (ses.i < ses.items.length) { pregunta(); scrollTo(0, 0); } else finSesion(); }
function finSesion() {
  const { id, titulo, items, ok, mal, alFin } = ses, pct = Math.round((ok / items.length) * 100);
  if (id !== 'fallos' && id !== 'simu') apunta(id, pct);
  pon(cab(alFin ? sim.titulo() : titulo, `${ok} de ${items.length} bien`, true) + resumen(pct) + (mal.length ? `<h2 class="sub">Tus fallos</h2>${mal.map(({ it, dijo }) => `<div class="card fallo"><p class="suave peq">${it.t === 'part' ? 'Pasado de ' + it.v : sinHtml(it.q || '')}</p>${dijo ? `<p class="tachado">${esc(dijo)}</p>` : ''}<p class="de"><b>${esc(solucion(it))}</b></p></div>`).join('')}` : '') + '<div id="cie"></div>');
  salir(alFin);
  cierre($('#cie'), pct, alFin, () => empieza(id === 'fallos' ? toma(S.fallos, 15) : id === 'cvf' ? toma(CVF, 8) : GRAM[id].f(GRAM[id].n), titulo, id));
  if (id === 'fallos') { $('#vuelve').onclick = () => ir('inicio'); $('#otra').disabled = !S.fallos.length; }
  scrollTo(0, 0); ses = null;
}

// ---------- SIMULACRO ----------
function simulacro() {
  const l = toma(LECTURA, 2), gram = azar([...toma(DOS, 3), ...toma(MOD, 3), ...toma(PP2, 3), ...toma(ORD2, 2), ...toma(PREP2, 3), ...toma(KON2, 2)]);
  const pasos = [['Escucha', (f) => vTest('a', uno(ESCUCHA).id, f)], ['Lectura', (f) => vTest('l', l[0].id, f)], ['Lectura', (f) => vTest('l', l[1].id, f)],
    ['Escritura', (f) => vTexto(uno(CVS).id, f)], ['Escritura', (f) => vTabla(uno(FICHAS.filter((x) => x.id !== 'luisa')).id, f)], ['Gramática', (f) => empieza(gram, sim.titulo(), 'simu', f)]];
  sim = { i: 0, res: [], titulo: () => `${pasos[sim.i][0]} · ${sim.i + 1} de ${pasos.length}` };
  marca('practica');
  const paso = () => { pasos[sim.i][1]((pct) => { sim.res.push([pasos[sim.i][0], pct]); sim.i++; sim.i < pasos.length ? paso() : fin(); }); scrollTo(0, 0); };
  const fin = () => {
    const por = PARTES.map((p) => [p.t, Math.round(media(sim.res.filter((r) => r[0] === p.t).map((r) => r[1])))]), tot = Math.round(media(por.map((x) => x[1])));
    sim = null;
    pon(cab('Resultado del simulacro', 'Cada parte cuenta igual en esta nota', true) + resumen(tot) + `<div class="card"><table>${por.map(([t, n]) => `<tr><td><b>${t}</b></td><td style="width:50%"><div class="barra"><i style="width:${n}%"></i></div></td><td class="num">${n} %</td></tr>`).join('')}</table></div><button class="btn pri ancho" id="casa">Volver al inicio</button>`);
    $('#atras').onclick = $('#casa').onclick = () => ir('inicio'); scrollTo(0, 0);
  };
  paso();
}

ir('inicio');
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
