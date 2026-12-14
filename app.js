// Web para estudiar alemán (Einheit 2). Todo se guarda solo en este navegador.
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const K = 'aleman_v1';
const S = Object.assign({ best: {}, fallos: [], perfil: null, mini: {} }, JSON.parse(localStorage.getItem(K) || '{}'));
const P = () => Object.assign({}, PERFIL0, S.perfil || {});
const guarda = () => localStorage.setItem(K, JSON.stringify(S));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const azar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const toma = (a, n) => azar(a).slice(0, n);
const lista = (a) => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' und ' + a[a.length - 1];
const sinHtml = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
const IC = {
  voz: '<svg class="t" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  atras: '<svg class="t" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
  ir: '<svg class="t" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
};

// ---------- voz en alemán ----------
let vozDe = null;
const buscaVoz = () => { const vs = speechSynthesis.getVoices(); vozDe = vs.find((v) => /^de(-|_)DE/i.test(v.lang) && /google|natural|online/i.test(v.name)) || vs.find((v) => /^de/i.test(v.lang)) || null; };
if ('speechSynthesis' in window) { buscaVoz(); speechSynthesis.onvoiceschanged = buscaVoz; }
function habla(t) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t.replace(/…|___/g, ' ').replace(/\[Name\]/g, ''));
  u.lang = 'de-DE'; u.rate = 0.9; if (vozDe) u.voice = vozDe; speechSynthesis.speak(u);
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-voz]'); if (b) { e.stopPropagation(); habla(b.dataset.voz); } });
const bVoz = (t, cl = 'ic') => `<button class="${cl}" data-voz="${esc(t)}" aria-label="Escuchar">${IC.voz}</button>`;

// ---------- números y fechas en alemán ----------
const UNI = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const DEC = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function n99(n) { if (n < 20) return UNI[n]; const u = n % 10, d = Math.floor(n / 10); return u ? (u === 1 ? 'ein' : UNI[u]) + 'und' + DEC[d] : DEC[d]; }
function anioDe(y) { if (y >= 2000) return 'zweitausend' + n99(y - 2000); const c = Math.floor(y / 100), r = y % 100; return n99(c) + 'hundert' + n99(r); }
function ordDe(d) { const raro = { 1: 'ersten', 3: 'dritten', 7: 'siebten', 8: 'achten' }; if (raro[d]) return raro[d]; return d < 20 ? n99(d) + 'ten' : n99(d) + 'sten'; }

// ---------- generadores de ejercicios ----------
function genPart(n) { return toma(PART, n).map(([v, aux, p, r]) => ({ t: 'part', v, aux, p, ex: REGLA[r] })); }
function genPrat(n) {
  const vs = Object.keys(PRAT);
  return Array.from({ length: n }, () => { const v = vs[Math.floor(Math.random() * vs.length)], i = Math.floor(Math.random() * 6);
    return { t: 'esc', q: `<b>${PRONS[i]}</b> · ${v} <small>(Präteritum)</small>`, a: [PRAT[v][i]], ex: i === 0 || i === 2 ? 'ich y er/sie: igual y sin terminación.' : '' }; });
}
function genAnio(n) {
  return Array.from({ length: n }, (_, k) => {
    if (k % 3 === 2) { const d = 1 + Math.floor(Math.random() * 31), m = Math.floor(Math.random() * 12);
      return { t: 'esc', q: `Ich bin am <b>${d}.${m + 1}.</b> geboren. <small>(escribe «am … ${MESES[m]}» con letras)</small>`, a: [`am ${ordDe(d)} ${MESES[m]}`], ex: 'Fechas: ordinal + en (ersten, dritten, siebten…), desde 20 + sten.' }; }
    const y = 1980 + Math.floor(Math.random() * 56);
    return { t: 'esc', q: `Escribe el año <b>${y}</b> como se dice`, a: [anioDe(y)], ex: y >= 2000 ? 'Desde 2000: zweitausend + el número.' : 'Hasta 1999: neunzehnhundert + el número.' };
  });
}
function genVoc(n) {
  const nom = VOC.filter(([d]) => /^(der|die|das) /.test(d) && !d.includes('(Pl.)'));
  return Array.from({ length: n }, (_, k) => {
    if (k % 2) { const [d, e] = nom[Math.floor(Math.random() * nom.length)], art = d.split(' ')[0], pal = d.slice(art.length + 1);
      const o = ['der', 'die', 'das']; return { t: 'eli', q: `¿Qué artículo lleva <b>${pal}</b>? <small>(${e})</small>`, o, a: o.indexOf(art), fijo: true, voz: d }; }
    const [d, e, g] = VOC[Math.floor(Math.random() * VOC.length)], otros = toma(VOC.filter((x) => x[2] === g && x[0] !== d), 2).map((x) => x[0]);
    return { t: 'eli', q: `¿Cómo se dice <b>${e}</b>?`, o: [d, ...otros], a: 0, voz: d };
  });
}
function itemsSet(id) {
  const s = SETS.find((x) => x.id === id), base = s.items || [];
  if (id === 'part') return genPart(s.n);
  if (id === 'anio') return genAnio(s.n);
  if (id === 'prat') return azar([...genPrat(6), ...toma(base, 6)]);
  if (id === 'voc') return azar([...genVoc(8), ...toma(base, 4)]);
  return s.orden ? base.slice() : toma(base, s.n);
}
function simulacro() {
  const de = (id, n) => toma(SETS.find((x) => x.id === id).items, n);
  return azar([...genPart(3), ...genPrat(2), ...de('prat', 1), ...de('pp', 2), ...de('perf', 2), ...de('ord', 2), ...de('kon', 3), ...de('prep', 3), ...genVoc(1), ...de('w', 1)]);
}

// ---------- comprobar respuestas ----------
const norm = (s) => String(s).toLowerCase().replace(/\.\.\.|…/g, ' ').replace(/[.,!?¿¡;:„“"]/g, ' ').replace(/\s+/g, ' ').trim();
const plano = (s) => norm(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
function compara(dado, buenas) { // 2 = bien, 1 = bien salvo diéresis/ß, 0 = mal
  if (buenas.some((b) => norm(b) === norm(dado))) return 2;
  if (buenas.some((b) => plano(b) === plano(dado))) return 1;
  return 0;
}
const FUNC = new Set('ich du er sie es wir ihr mein meine dein seit nach im am um von in haben hat habe sind bin ist war wo wann was wie der die das ein eine dort zuerst dann heute gestern ja'.split(' '));
function fichas(s) {
  const t = s.replace(/[.?!]$/, '').split(' '), out = [];
  for (let i = 0; i < t.length; i++) { let w = t[i]; if (i && t[i - 1].endsWith(',')) w = ', ' + w; out.push(w.replace(/,$/, '')); }
  return out;
}
const lab = (w) => (FUNC.has(w.toLowerCase()) ? w.toLowerCase() : w);
const frase = (tk, fin) => { const s = tk.join(' ').replace(/ ,/g, ','); return s.charAt(0).toUpperCase() + s.slice(1) + (fin || ''); };
const clave = (it) => it.t + '|' + (it.q || it.v);

SETS.find((s) => s.id === 'ord').items.forEach((i) => (i.es = true));
SETS.find((s) => s.id === 'les').items.forEach((i) => (i.fijo = true));

// ---------- navegación ----------
let tab = 'aprende';
const main = $('main');
function ir(t) { tab = t; document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.t === t)); pinta(); scrollTo(0, 0); }
document.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => ir(b.dataset.t)));
function pinta() { ({ aprende: vAprende, practica: vPractica, entrevista: vEntrevista, escribe: vEscribe })[tab](); }
const cab = (t, sub, atras) => `<header class="cab">${atras ? `<button class="ic" id="atras" aria-label="Volver">${IC.atras}</button>` : ''}<div><h1>${t}</h1>${sub ? `<p class="suave">${sub}</p>` : ''}</div></header>`;

// ---------- APRENDE ----------
function progresoTotal() { const v = SETS.map((s) => S.best[s.id] || 0); return Math.round(v.reduce((a, b) => a + b, 0) / v.length); }
function vAprende() {
  const pt = progresoTotal();
  main.innerHTML = cab('Alemán · Einheit 2', 'Bei der Arbeit · examen') + `
  <div class="card prog"><div class="fila entre"><b>Tu preparación</b><span class="num">${pt} %</span></div><div class="barra"><i style="width:${pt}%"></i></div>
  <p class="suave peq">Es la media de tu mejor nota en cada ejercicio.</p></div>
  <div class="temas">${TEMAS.map((t, i) => `<button class="tema" data-i="${i}"><span class="nro">${i + 1}</span><span><b>${t.t}</b><small>${t.s}</small></span>${t.set && S.best[t.set] != null ? `<span class="nota ${S.best[t.set] >= 80 ? 'ok' : ''}">${S.best[t.set]} %</span>` : ''}${IC.ir}</button>`).join('')}</div>`;
  main.querySelectorAll('.tema').forEach((b) => b.addEventListener('click', () => { vTema(+b.dataset.i); scrollTo(0, 0); }));
}
function vTema(i) {
  const t = TEMAS[i];
  main.innerHTML = cab(t.t, t.s, true) + `<article class="card texto">${t.html}</article>
  ${t.set ? `<button class="btn pri ancho" id="prac">Practicar esto</button>` : ''}
  <div class="fila entre pie">${i > 0 ? `<button class="btn" id="ant">← ${TEMAS[i - 1].t}</button>` : '<span></span>'}${i < TEMAS.length - 1 ? `<button class="btn" id="sig">${TEMAS[i + 1].t} →</button>` : ''}</div>`;
  $('#atras').onclick = vAprende;
  if ($('#prac')) $('#prac').onclick = () => { tab = 'practica'; document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.t === 'practica')); empieza(itemsSet(t.set), SETS.find((s) => s.id === t.set).t, t.set); };
  if ($('#ant')) $('#ant').onclick = () => { vTema(i - 1); scrollTo(0, 0); };
  if ($('#sig')) $('#sig').onclick = () => { vTema(i + 1); scrollTo(0, 0); };
  const ti = $('#tablaIrr');
  if (ti) ti.innerHTML = IRR.map(([g, vs]) => `<div class="grupo"><h3>${g}</h3>${vs.map(([a, b, s]) => `<button class="par" data-voz="${a}, ${s ? 'ist' : 'hat'} ${b}"><span>${a}</span><b>${s ? 'ist ' : 'hat '}${b}</b>${s === 's*' ? '<small>(hat con objeto)</small>' : ''}</button>`).join('')}</div>`).join('');
  const tv = $('#tablaVoc');
  if (tv) { const g = [...new Set(VOC.map((v) => v[2]))]; tv.innerHTML = g.map((x) => `<div class="grupo"><h3>${x}</h3>${VOC.filter((v) => v[2] === x).map(([d, e]) => `<button class="par" data-voz="${d.replace(' (Pl.)', '')}"><b>${d}</b><span>${e}</span></button>`).join('')}</div>`).join(''); }
}

// ---------- PRACTICA ----------
function vPractica() {
  main.innerHTML = cab('Practica', 'Se corrige solo. Tus fallos se guardan para repasarlos.') + `
  <div class="dosb"><button class="btn pri" id="simu"><b>Simulacro</b><small>20 preguntas de todo</small></button>
  <button class="btn" id="fallos" ${S.fallos.length ? '' : 'disabled'}><b>Repasar fallos</b><small>${S.fallos.length} guardados</small></button></div>
  <div class="sets">${SETS.map((s) => { const b = S.best[s.id]; return `<button class="set" data-id="${s.id}"><b>${s.t}</b><small>${s.s}</small>
  <div class="barra"><i style="width:${b || 0}%"></i></div><span class="nota ${b >= 80 ? 'ok' : ''}">${b != null ? b + ' %' : 'sin hacer'}</span></button>`; }).join('')}</div>`;
  $('#simu').onclick = () => empieza(simulacro(), 'Simulacro', 'simu');
  $('#fallos').onclick = () => empieza(toma(S.fallos, 15), 'Repasar fallos', 'fallos');
  main.querySelectorAll('.set').forEach((b) => b.addEventListener('click', () => { const s = SETS.find((x) => x.id === b.dataset.id); empieza(itemsSet(s.id), s.t, s.id); }));
}

let ses = null;
function empieza(items, titulo, id) { ses = { items, titulo, id, i: 0, ok: 0, mal: [] }; pregunta(); scrollTo(0, 0); }
function pregunta() {
  const it = ses.items[ses.i], n = ses.items.length;
  ses.hecho = false;
  const ctx = it.ctx ? `<div class="ctx">${bVoz(TEXTOS[it.ctx], 'ic peq-ic')}<p class="de">${TEXTOS[it.ctx]}</p></div>` : '';
  let cuerpo = '';
  if (it.t === 'part') cuerpo = `<p class="q">Perfekt de <b class="de">${it.v}</b></p>
    <div class="seg" id="aux"><button data-a="hat">hat</button><button data-a="ist">ist</button></div>
    <input id="resp" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="participio (p. ej. gemacht)">
    <button class="btn pri ancho" id="comp">Comprobar</button>`;
  else if (it.t === 'esc') cuerpo = `<p class="q de">${it.q}</p><input id="resp" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Escribe aquí">
    <button class="btn pri ancho" id="comp">Comprobar</button>`;
  else if (it.t === 'eli') { const ord = it.fijo ? it.o.map((_, k) => k) : azar(it.o.map((_, k) => k));
    cuerpo = `<p class="q de">${it.q}</p><div class="ops">${ord.map((k) => `<button class="op" data-k="${k}">${it.o[k]}</button>`).join('')}</div>`; }
  else if (it.t === 'ord') { const tk = azar([...fichas(it.w), ...(it.d || [])]);
    cuerpo = `<p class="q">${it.es ? 'Tradúcelo ordenando las fichas:' : 'Pásalo a pasado ordenando las fichas:'}<br><b class="${it.es ? '' : 'de'}">${it.q}</b></p>
    <div class="construye" id="hecha"><span class="suave">Toca las fichas en orden…</span></div>
    <div class="fichas" id="pool">${tk.map((w, k) => `<button class="ficha" data-k="${k}">${lab(w)}</button>`).join('')}</div>
    <div class="fila"><button class="btn" id="borra">Borrar</button><button class="btn pri" id="comp" style="flex:1">Comprobar</button></div>`;
    ses.tk = tk; ses.sel = []; }
  main.innerHTML = `<header class="cab"><button class="ic" id="atras" aria-label="Salir">${IC.atras}</button><div style="flex:1"><h2>${ses.titulo}</h2>
    <div class="barra"><i style="width:${(ses.i / n) * 100}%"></i></div></div><span class="num suave">${ses.i + 1}/${n}</span></header>
    <div class="card preg">${ctx}${cuerpo}<div id="fb"></div></div>`;
  $('#atras').onclick = () => { ses = null; vPractica(); };
  const inp = $('#resp');
  if (inp) { inp.focus({ preventScroll: true }); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); ses.hecho ? sigue() : corrige(); } }); }
  if (it.t === 'part') { ses.aux = ''; main.querySelectorAll('#aux button').forEach((b) => b.onclick = () => { ses.aux = b.dataset.a; main.querySelectorAll('#aux button').forEach((x) => x.classList.toggle('on', x === b)); inp.focus({ preventScroll: true }); }); }
  if ($('#comp')) $('#comp').onclick = () => (ses.hecho ? sigue() : corrige());
  if (it.t === 'eli') main.querySelectorAll('.op').forEach((b) => b.onclick = () => { if (!ses.hecho) corrige(+b.dataset.k, b); });
  if (it.t === 'ord') {
    const pinta2 = () => { $('#hecha').innerHTML = ses.sel.length ? ses.sel.map((k) => `<button class="ficha puesta" data-k="${k}">${lab(ses.tk[k])}</button>`).join('') : '<span class="suave">Toca las fichas en orden…</span>';
      main.querySelectorAll('#pool .ficha').forEach((b) => b.classList.toggle('usada', ses.sel.includes(+b.dataset.k)));
      main.querySelectorAll('#hecha .ficha').forEach((b) => b.onclick = () => { if (ses.hecho) return; ses.sel = ses.sel.filter((k) => k !== +b.dataset.k); pinta2(); }); };
    main.querySelectorAll('#pool .ficha').forEach((b) => b.onclick = () => { if (ses.hecho || ses.sel.includes(+b.dataset.k)) return; ses.sel.push(+b.dataset.k); pinta2(); });
    $('#borra').onclick = () => { if (!ses.hecho) { ses.sel = []; pinta2(); } };
  }
}
function corrige(k, boton) {
  const it = ses.items[ses.i]; let r = 0, buena = '', dijo = '';
  if (it.t === 'part') { const v = $('#resp').value; dijo = (ses.aux || '?') + ' ' + v; buena = it.aux + ' ' + it.p;
    if (!ses.aux) { $('#fb').innerHTML = '<p class="aviso">Elige primero <b>hat</b> o <b>ist</b>.</p>'; return; }
    if (!v.trim()) return; r = ses.aux === it.aux ? compara(v, [it.p, it.p.replace(/^sich /, '')]) : 0; }
  else if (it.t === 'esc') { dijo = $('#resp').value; if (!dijo.trim()) return; buena = it.a[0]; r = compara(dijo, it.a); }
  else if (it.t === 'eli') { buena = it.o[it.a]; r = k === it.a ? 2 : 0;
    main.querySelectorAll('.op').forEach((b) => { b.disabled = true; if (+b.dataset.k === it.a) b.classList.add('bien'); }); if (!r) boton.classList.add('mal'); }
  else if (it.t === 'ord') { if (!ses.sel.length) return; const tk = ses.sel.map((x) => ses.tk[x].toLowerCase()), fin = (it.w.match(/[.?!]$/) || [''])[0];
    const val = [it.w, ...(it.alt || [])].map((s) => fichas(s).map((w) => w.toLowerCase()).join('|'));
    r = val.includes(tk.join('|')) ? 2 : 0; buena = it.w; dijo = frase(ses.sel.map((x) => lab(ses.tk[x])), fin);
    $('#hecha').innerHTML = `<p class="de">${esc(dijo)}</p>`; }
  ses.hecho = true;
  const ok = r > 0; if (ok) ses.ok++; else ses.mal.push({ it, dijo });
  // fallos guardados
  const c = clave(it);
  if (!ok && !S.fallos.some((f) => clave(f) === c)) { S.fallos.unshift(it); S.fallos = S.fallos.slice(0, 80); }
  if (ok && ses.id === 'fallos') S.fallos = S.fallos.filter((f) => clave(f) !== c);
  guarda();
  const vozTxt = it.voz || (it.t === 'part' ? `${it.v}, ${it.aux} ${it.p}` : it.t === 'ord' ? it.w : it.t === 'esc' ? sinHtml(it.q).replace(/\(.*?\)/g, '').replace('___', it.a[0].split(' ')[0]).replace('___', it.a[0].split(' ').slice(1).join(' ')) : '');
  $('#fb').innerHTML = `<div class="fb ${ok ? 'si' : 'no'}"><b>${ok ? (r === 1 ? '¡Bien! Ojo, se escribe así:' : '¡Correcto!') : 'Casi. La respuesta es:'}</b>
    ${!ok || r === 1 ? `<p class="de grande">${esc(buena)}</p>` : ''}${it.ex ? `<p>${it.ex}</p>` : ''}
    ${vozTxt && 'speechSynthesis' in window ? `<button class="btn mini" data-voz="${esc(vozTxt)}">${IC.voz} Escuchar</button>` : ''}</div>
    <button class="btn pri ancho" id="sig">${ses.i + 1 < ses.items.length ? 'Siguiente' : 'Ver resultado'}</button>`;
  if ($('#comp')) $('#comp').style.display = 'none';
  if ($('#borra')) $('#borra').parentElement.style.display = 'none';
  $('#sig').onclick = sigue; $('#sig').focus({ preventScroll: true });
  $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function sigue() { ses.i++; if (ses.i < ses.items.length) { pregunta(); scrollTo(0, 0); } else fin(); }
function fin() {
  const n = ses.items.length, pct = Math.round((ses.ok / n) * 100);
  if (ses.id !== 'fallos' && ses.id !== 'simu') { S.best[ses.id] = Math.max(S.best[ses.id] || 0, pct); guarda(); }
  const msg = pct >= 90 ? '¡Te lo sabes!' : pct >= 70 ? 'Muy bien, repasa los fallos y otra vez.' : pct >= 50 ? 'Vas bien. Relee el tema y repite.' : 'Lee el tema otra vez con calma y vuelve.';
  main.innerHTML = cab(ses.titulo, '', true) + `<div class="card centro"><p class="nota-grande num">${ses.ok}/${n}</p><p><b>${pct} %</b> · ${msg}</p></div>
  ${ses.mal.length ? `<h2 class="sub">Tus fallos</h2>${ses.mal.map(({ it, dijo }) => `<div class="card fallo"><p class="suave peq">${it.t === 'part' ? 'Perfekt de ' + it.v : sinHtml(it.q || '')}</p>
  ${dijo ? `<p class="tachado">${esc(dijo)}</p>` : ''}<p class="de"><b>${esc(it.t === 'part' ? it.aux + ' ' + it.p : it.t === 'eli' ? it.o[it.a] : it.t === 'ord' ? it.w : it.a[0])}</b></p></div>`).join('')}` : ''}
  <div class="fila"><button class="btn" id="vuelve">Volver</button><button class="btn pri" id="otra" style="flex:1">Otra vez</button></div>`;
  const { id, titulo } = ses;
  $('#atras').onclick = $('#vuelve').onclick = () => { ses = null; vPractica(); };
  $('#otra').onclick = () => empieza(id === 'simu' ? simulacro() : id === 'fallos' ? toma(S.fallos, 15) : itemsSet(id), titulo, id);
  if (id === 'fallos' && !S.fallos.length) $('#otra').disabled = true;
}

// ---------- ENTREVISTA ----------
function edad(p) { if (!p.anio) return ''; const h = new Date(); let e = h.getFullYear() - p.anio; if (p.mes && p.dia && (h.getMonth() + 1 < p.mes || (h.getMonth() + 1 == p.mes && h.getDate() < p.dia))) e--; return e; }
function respuestas() {
  const p = P(), N = p.nombre ? esc(p.nombre) : '<mark>Vorname Nachname</mark>', h = (s) => esc(s);
  const geb = p.dia && p.mes ? `am ${ordDe(+p.dia)} ${MESES[p.mes - 1]} ${p.anio}` : `${p.anio}`;
  const meses = +p.prMeses === 1 ? 'einen Monat' : `${h(p.prMeses)} Monate`;
  const T = (p.tareas || []).map((i) => TAREAS[i]).filter(Boolean);
  const tareas = T.length > 1 ? `Ich habe ${lista(T.slice(0, -1).map((t) => t[0]))}. Ich musste auch ${T[T.length - 1][1]}.` : T.length ? `Ich habe ${T[0][0]}.` : 'Ich habe im Lager gearbeitet.';
  const Hb = (p.hobbys || []).map((i) => HOBBYS[i]).filter(Boolean);
  const est = p.uniFin ? `Von ${h(p.uniIni)} bis ${h(p.uniFin)} habe ich ${h(p.fach)} an der ${h(p.uni)} studiert.` : `Seit ${h(p.uniIni)} studiere ich ${h(p.fach)} an der ${h(p.uni)}.`;
  const trab = p.trabajo && p.trabajoFirma;
  return [
    ['Guten Tag! Nehmen Sie bitte Platz.', 'Buenos días. Siéntese, por favor.', 'Guten Tag! Danke schön.'],
    ['Können Sie sich bitte vorstellen?', '¿Puede presentarse?', `Ja, natürlich. Mein Name ist ${N}. Ich bin ${geb} in ${h(p.nace)} geboren und ich bin ${edad(p)} Jahre alt.`],
    ['Woher kommen Sie und wo wohnen Sie?', '¿De dónde es y dónde vive?', p.nace === p.vive ? `Ich komme aus ${h(p.nace)} und ich wohne auch in ${h(p.vive)}.` : `Ich komme aus ${h(p.nace)}, aber ich wohne in ${h(p.vive)}.`],
    ['Was machen Sie beruflich?', '¿A qué se dedica?', trab ? `Ich arbeite als ${h(p.trabajo)} bei ${h(p.trabajoFirma)}${p.uniFin ? '.' : ` und ich studiere ${h(p.fach)} an der ${h(p.uni)}.`}` : p.uniFin ? `Ich habe ${h(p.fach)} studiert und ich suche eine Stelle.` : `Ich studiere ${h(p.fach)} an der ${h(p.uni)}.`],
    ['Was haben Sie gelernt oder studiert?', '¿Qué ha estudiado?', `Von ${h(p.colIni)} bis ${h(p.colFin)} habe ich das Gymnasium in ${h(p.nace)} besucht. ${h(p.colFin)} habe ich das Abitur gemacht. ${est}`],
    [`Warum haben Sie ${p.fach} gewählt?`, '¿Por qué eligió esos estudios?', `Ich habe ${h(p.fach)} gewählt, denn ich finde ${h(p.fach)} sehr interessant.`],
    ['Haben Sie ein Praktikum gemacht?', '¿Ha hecho prácticas?', p.firma ? `Ja, ${h(p.prAnio)} habe ich ein Praktikum bei ${h(p.firma)} gemacht. Ich habe dort ${meses} gearbeitet.` : 'Nein, ich habe noch kein Praktikum gemacht.'],
    ['Was waren Ihre Aufgaben?', '¿Cuáles eran sus tareas?', tareas],
    ['Haben Sie Berufserfahrung?', '¿Tiene experiencia laboral?', trab ? `Ja. Seit ${h(p.trabajoDesde)} arbeite ich als ${h(p.trabajo)} bei ${h(p.trabajoFirma)}.` : p.firma ? `Ja, ich habe ${meses} bei ${h(p.firma)} gearbeitet. Das war ein Praktikum.` : 'Nein, ich habe noch keine Berufserfahrung, aber ich lerne schnell.'],
    ['Welche Sprachen sprechen Sie?', '¿Qué idiomas habla?', `${h(p.madre)} ${/ und /.test(p.madre) ? 'sind meine Muttersprachen' : 'ist meine Muttersprache'}. ${h(p.extra)}`],
    ['Was sind Ihre Stärken und Schwächen?', '¿Cuáles son sus puntos fuertes y débiles?', `Ich bin ${lista((p.starken || []).map((i) => STARKEN[i]))}. ${SCHWACHEN[p.schwache || 0][0]}`],
    ['Arbeiten Sie lieber im Team oder allein?', '¿Prefiere trabajar en equipo o solo?', 'Ich arbeite lieber im Team, aber ich kann auch gut allein arbeiten.'],
    ['Warum möchten Sie bei uns arbeiten?', '¿Por qué quiere trabajar con nosotros?', 'Ich finde die Stelle sehr interessant und ich möchte weiter lernen.'],
    ['Was machen Sie in Ihrer Freizeit?', '¿Qué hace en su tiempo libre?', Hb.length ? `In meiner Freizeit ${Hb[0][0]}. ${Hb.slice(1).map((x) => x[1] + '.').join(' ')}` : 'In meiner Freizeit treffe ich gern Freunde.'],
    ['Wann können Sie anfangen?', '¿Cuándo puede empezar?', p.inicio === 'sofort' ? 'Ich kann sofort anfangen.' : `Ich kann ${h(p.inicio)} anfangen.`],
    ['Haben Sie noch Fragen?', '¿Tiene alguna pregunta?', 'Ja, ich möchte wissen, welche Aufgaben ich machen soll. Und wie sind die Arbeitszeiten?'],
    ['Vielen Dank für das Gespräch.', 'Gracias por la entrevista.', 'Danke schön für die Einladung. Auf Wiedersehen!'],
  ];
}
function formPerfil() {
  const p = P(), num = (id, v, ph = '') => `<input id="${id}" inputmode="numeric" value="${esc(v)}" placeholder="${ph}">`, tx = (id, v, ph = '') => `<input id="${id}" value="${esc(v)}" placeholder="${ph}" autocomplete="off">`;
  const chk = (n, arr, sel, f) => `<div class="chips">${arr.map((x, i) => `<label class="chip"><input type="checkbox" name="${n}" value="${i}" ${(sel || []).includes(i) ? 'checked' : ''}><span>${f(x)}</span></label>`).join('')}</div>`;
  return `<details class="card" id="perfil" ${S.perfil ? '' : 'open'}><summary><b>Tus datos</b> <span class="suave peq">(con ellos te escribo tus respuestas)</span></summary>
  <div class="form">
  <label>Nombre y apellido ${tx('nombre', p.nombre, 'Vorname Nachname')}</label>
  <div class="tres"><label>Día ${num('dia', p.dia, '14')}</label><label>Mes ${num('mes', p.mes, '3')}</label><label>Año ${num('anio', p.anio)}</label></div>
  <div class="dosc"><label>Naciste en ${tx('nace', p.nace)}</label><label>Vives en ${tx('vive', p.vive)}</label></div>
  <label>Lengua materna <select id="madre">${['Spanisch', 'Katalanisch', 'Spanisch und Katalanisch', 'Katalanisch und Spanisch'].map((x) => `<option ${x === p.madre ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
  <div class="dosc"><label>Instituto: desde ${num('colIni', p.colIni)}</label><label>hasta (Abitur) ${num('colFin', p.colFin)}</label></div>
  <div class="dosc"><label>Estudias ${tx('fach', p.fach)}</label><label>en (an der…) ${tx('uni', p.uni)}</label></div>
  <div class="dosc"><label>Empezaste en ${num('uniIni', p.uniIni)}</label><label>Terminaste en <small>(vacío = sigues)</small> ${num('uniFin', p.uniFin)}</label></div>
  <div class="tres"><label>Prácticas en ${tx('firma', p.firma, 'vacío = no')}</label><label>Año ${num('prAnio', p.prAnio)}</label><label>Meses ${num('prMeses', p.prMeses)}</label></div>
  <p class="et">Tareas de las prácticas <small>(marca 2–4)</small></p>${chk('tareas', TAREAS, p.tareas, (t) => t[2])}
  <div class="tres"><label>Trabajo actual <small>(opcional)</small> ${tx('trabajo', p.trabajo, 'Lagerist')}</label><label>en ${tx('trabajoFirma', p.trabajoFirma, 'Amazon')}</label><label>desde ${num('trabajoDesde', p.trabajoDesde, '2025')}</label></div>
  <label>Otros idiomas ${tx('extra', p.extra)}</label>
  <p class="et">Hobbys</p>${chk('hobbys', HOBBYS, p.hobbys, (x) => x[2])}
  <p class="et">Puntos fuertes</p>${chk('starken', STARKEN, p.starken, (x) => x)}
  <label>Punto débil <select id="schwache">${SCHWACHEN.map((x, i) => `<option value="${i}" ${i == p.schwache ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>
  <label>¿Cuándo puedes empezar? <select id="inicio">${['sofort', 'nächste Woche', 'in zwei Wochen', 'nächsten Monat', 'am ersten Januar'].map((x) => `<option ${x === p.inicio ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
  <button class="btn pri ancho" id="guardaP">Guardar y ver mis respuestas</button></div></details>`;
}
function leePerfil() {
  const v = (id) => $('#' + id).value.trim(), n = (id) => (v(id) ? +v(id) || v(id) : '');
  const marcados = (nm) => [...main.querySelectorAll(`input[name=${nm}]:checked`)].map((x) => +x.value);
  S.perfil = { nombre: v('nombre'), dia: n('dia'), mes: n('mes'), anio: n('anio') || 2004, nace: v('nace'), vive: v('vive'), madre: v('madre'), colIni: n('colIni'), colFin: n('colFin'),
    fach: v('fach') || 'Logistik', uni: v('uni'), uniIni: n('uniIni'), uniFin: n('uniFin'), firma: v('firma'), prAnio: n('prAnio'), prMeses: n('prMeses') || 3, tareas: marcados('tareas'),
    trabajo: v('trabajo'), trabajoFirma: v('trabajoFirma'), trabajoDesde: n('trabajoDesde'), extra: v('extra'), hobbys: marcados('hobbys'), starken: marcados('starken'), schwache: +v('schwache'), inicio: v('inicio') };
  guarda();
}
function vEntrevista() {
  const R = respuestas();
  main.innerHTML = cab('Entrevista', 'Vorstellungsgespräch: tus respuestas, en alemán y con audio') + formPerfil() + `
  <button class="btn pri ancho" id="tarj">Practicar con tarjetas</button>
  <div class="truco"><b>Cómo prepararla:</b> escucha cada respuesta, repítela en voz alta 3 veces y luego practica con las tarjetas sin mirar. Fíjate en el verbo: <b>presente</b> si es ahora, <b>Perfekt</b> si ya pasó.</div>
  ${R.map(([q, es, a]) => `<div class="card qa"><div class="fila entre"><div><p class="de q2">${q}</p><p class="suave peq">${es}</p></div>${bVoz(q)}</div>
  <div class="fila entre resp"><p class="de">${a}</p>${bVoz(sinHtml(a))}</div></div>`).join('')}`;
  $('#guardaP').onclick = () => { leePerfil(); vEntrevista(); $('#tarj').scrollIntoView({ behavior: 'smooth' }); };
  $('#tarj').onclick = () => tarjetas(0);
}
function tarjetas(i) {
  const R = respuestas(), [q, es, a] = R[i];
  main.innerHTML = cab('Tarjetas', `Pregunta ${i + 1} de ${R.length}`, true) + `<div class="card tarjeta"><p class="suave peq">Te preguntan:</p><p class="de q2 grande">${q}</p>
  <p class="suave">${es}</p>${bVoz(q, 'btn mini')}</div>
  <p class="suave centro">Contesta en voz alta y luego mira la respuesta.</p>
  <div id="sol"><button class="btn pri ancho" id="ver">Ver respuesta</button></div>`;
  habla(q);
  $('#atras').onclick = vEntrevista;
  $('#ver').onclick = () => { $('#sol').innerHTML = `<div class="card"><p class="de grande">${a}</p>${bVoz(sinHtml(a), 'btn mini')}</div>
    <div class="fila">${i > 0 ? '<button class="btn" id="ant">Anterior</button>' : ''}<button class="btn pri" id="sig" style="flex:1">${i + 1 < R.length ? 'Siguiente' : 'Terminar'}</button></div>`;
    if ($('#ant')) $('#ant').onclick = () => tarjetas(i - 1);
    $('#sig').onclick = () => (i + 1 < R.length ? tarjetas(i + 1) : vEntrevista()); };
}

// ---------- ESCRIBE ----------
const palabras = (t) => t.split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
function lebenslauf() {
  const p = P(), h = (s) => esc(s), T = (p.tareas || []).map((i) => TAREAS[i]).filter(Boolean);
  const geb = p.dia && p.mes ? `${String(p.dia).padStart(2, '0')}.${String(p.mes).padStart(2, '0')}.${p.anio}` : p.anio;
  const filas = [
    ['Persönliche Daten', `Name: ${p.nombre ? h(p.nombre) : '<mark>Vorname Nachname</mark>'}<br>Geburtsdatum: ${h(geb)}<br>Geburtsort: ${h(p.nace)}<br>Wohnort: ${h(p.vive)}`],
    ['Schulbildung', `${h(p.colIni)} – ${h(p.colFin)}: Gymnasium in ${h(p.nace)}, Abitur`],
    ['Studium', `${h(p.uniIni)} – ${p.uniFin ? h(p.uniFin) : 'heute'}: ${h(p.fach)} an der ${h(p.uni)}`],
    p.firma ? ['Praktikum', `${h(p.prAnio)}: Praktikum bei ${h(p.firma)} (${h(p.prMeses)} Monate)<br>Aufgaben: ${T.map((t) => t[1]).join(', ')}`] : null,
    p.trabajo && p.trabajoFirma ? ['Berufserfahrung', `${h(p.trabajoDesde)} – heute: ${h(p.trabajo)} bei ${h(p.trabajoFirma)}`] : null,
    ['Sprachkenntnisse', `${h(p.madre)} (Muttersprache${/ und /.test(p.madre) ? 'n' : ''})<br>${h(p.extra)}`],
    ['Hobbys', (p.hobbys || []).map((i) => HOBBYS[i] && HOBBYS[i][3]).filter(Boolean).join(', ')],
  ].filter(Boolean);
  const R = respuestas(), txt = [R[1][2], R[2][2], R[4][2], R[6][2], R[7][2], p.trabajo && p.trabajoFirma ? R[8][2] : '', R[9][2], R[13][2]].filter(Boolean).map((x) => x.replace(/^Ja, natürlich\. /, '').replace(/^Ja, (\S)/, (m, c) => c.toUpperCase())).join(' ');
  return { filas, txt };
}
function vEscribe() {
  const L = lebenslauf();
  main.innerHTML = cab('Escribe', 'Minitext (20–30 palabras) y tu Lebenslauf') + `
  <div class="truco"><b>Fórmula del Minitext:</b> saludo + <b>una frase por cada uno de los 3 puntos</b> + despedida = unas 25 palabras. No te compliques: frases cortas que sepas escribir bien.</div>
  <details class="card"><summary><b>Frases que te salvan</b></summary><div class="frases">${FRASES_MINI.map(([t, f]) => `<p><span class="suave peq">${t}</span><br><span class="de">${f}</span></p>`).join('')}</div></details>
  ${MINI.map((m, i) => `<details class="card minit" data-i="${i}"><summary><b>${i + 1}. ${m.t}</b></summary>
    <p class="de">${m.en}</p><ul class="lista de">${m.p.map((x) => `<li>${x}</li>`).join('')}</ul>
    <textarea rows="6" placeholder="Escribe aquí tu texto…" spellcheck="false" autocapitalize="sentences">${esc(S.mini[i] || '')}</textarea>
    <div class="checks"></div>
    <button class="btn ancho verm">Ver un modelo</button><div class="modelo" hidden><p class="de pre">${m.m}</p>${bVoz(m.m.replace(/\n/g, ' '), 'btn mini')}</div></details>`).join('')}
  <h2 class="sub">Tu Lebenslauf</h2>
  <p class="suave peq">Sale de tus datos de la pestaña Entrevista. Tabla para escribirlo y texto para contarlo.</p>
  <div class="card"><table class="cv">${L.filas.map(([a, b]) => `<tr><th>${a}</th><td class="de">${b}</td></tr>`).join('')}</table></div>
  <div class="card"><div class="fila entre"><b>Contado en frases</b>${bVoz(sinHtml(L.txt))}</div><p class="de">${L.txt}</p></div>
  <button class="btn ancho" id="editaP">Cambiar mis datos</button>`;
  main.querySelectorAll('.minit').forEach((d) => {
    const i = +d.dataset.i, ta = $('textarea', d), ch = $('.checks', d);
    const mira = () => { const t = ta.value, n = palabras(t);
      const it = [[n >= 20 && n <= 30, `${n} palabras ${n < 20 ? '(faltan)' : n > 30 ? '(sobran)' : ''}`], [/^\s*(liebe|lieber|hallo|hi|sehr geehrte)/i.test(t), 'Saludo (Liebe…, Hallo…)'],
        [/(grüße|gruß|bis bald|tschüss)/i.test(t), 'Despedida (Viele Grüße…)'], [(t.match(/\?/g) || []).length >= 1 || !MINI[i].p.some((x) => x.includes('?')), 'Al menos una pregunta si te la piden']];
      ch.innerHTML = it.map(([ok, s]) => `<span class="${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${s}</span>`).join(''); };
    ta.addEventListener('input', () => { S.mini[i] = ta.value; guarda(); mira(); }); mira();
    $('.verm', d).onclick = (e) => { const m = $('.modelo', d); m.hidden = !m.hidden; e.target.textContent = m.hidden ? 'Ver un modelo' : 'Ocultar el modelo'; };
  });
  $('#editaP').onclick = () => { ir('entrevista'); const d = $('#perfil'); d.open = true; d.scrollIntoView(); };
}

ir('aprende');
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
