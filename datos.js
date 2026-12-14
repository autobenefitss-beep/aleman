// Contenido de la web de alemán (Einheit 2 · Bei der Arbeit). Todo sale del PDF de clase.
'use strict';

// ---------- APRENDE: temas ----------
const TEMAS = [
  { id: 'examen', t: 'Qué entra en el examen', s: 'Empieza por aquí', html: `
<ul class="lista">
<li><b>Hablar:</b> entrevista de trabajo (<i>Vorstellungsgespräch</i>). Te preguntan en presente y en pasado.</li>
<li><b>Escribir:</b> tu <i>Lebenslauf</i> (contarlo en frases) y un <b>Minitext</b> de 20–30 palabras.</li>
<li><b>Gramática:</b> Perfekt · Präteritum de <i>sein, haben</i>, modales y <i>es gibt</i> · conectores <i>und, sondern, aber, denn, oder</i> + <i>deshalb, deswegen, trotzdem</i> · preposiciones de tiempo.</li>
<li><b>Vocabulario:</b> buscar trabajo y logística.</li>
</ul>
<div class="truco"><b>Plan para aprobar</b><ol>
<li>Lee un tema (5 minutos) y haz sus ejercicios hasta sacar un 80&nbsp;%.</li>
<li>En <b>Entrevista</b>, pon tus datos y apréndete tus respuestas en voz alta.</li>
<li>En <b>Escribe</b>, haz dos Minitexte con el contador de palabras.</li>
<li>Termina con el <b>simulacro</b> y repasa tus fallos.</li></ol></div>` },

  { id: 'oro', t: 'Pasado: la regla de oro', s: '¿Präteritum o Perfekt?', set: 'pp', html: `
<p>Para hablar del pasado en <b>tu examen</b> (A2) usa esta pauta de clase:</p>
<div class="dos"><div><b>Präteritum</b><br><i>sein, haben</i>, los modales y <i>es gibt</i><br><span class="de">war · hatte · musste · konnte · es gab</span></div>
<div><b>Perfekt</b><br>todos los demás verbos<br><span class="de">habe gemacht · bin gefahren</span></div></div>
<p class="ej"><span class="de">Das Praktikum <b>war</b> super. Ich <b>hatte</b> viel Arbeit. Ich <b>musste</b> früh aufstehen. Ich <b>habe</b> viel <b>gelernt</b>.</span></p>
<div class="truco"><b>Truco:</b> «Ser, tener y los modales, cortitos (war, hatte, musste). El resto, con habe/bin + participio».</div>` },

  { id: 'perfekt', t: 'Perfekt: habe / bin + participio', s: '¿haben o sein?', set: 'part', html: `
<p>Se forma con <b>haben</b> o <b>sein</b> conjugado en <b>posición 2</b> y el <b>participio al final</b>.</p>
<p class="ej"><span class="de">Ich <b>habe</b> Logistik an der Universität <b>studiert</b>.</span><br><span class="de">Ich <b>bin</b> nach Madrid <b>umgezogen</b>.</span></p>
<p><b>Casi siempre haben.</b> Se usa <b>sein</b> solo con:</p>
<ul class="lista"><li><b>Movimiento de un sitio a otro:</b> <span class="de">gehen, fahren, fliegen, kommen, reisen, umziehen</span> (mudarse)</li>
<li><b>Cambio de estado:</b> <span class="de">aufstehen, einschlafen, sterben</span> y <span class="de">geboren</span> (<span class="de">Ich bin 2004 geboren</span>)</li>
<li>Y además: <span class="de">bleiben → ist geblieben</span></li></ul>
<div class="truco"><b>Truco del Gabelstapler:</b> si <i>fahren</i> lleva un objeto, va con <b>haben</b>.<br>
<span class="de">Ich <b>habe</b> den Gabelstapler gefahren.</span> (conduje la carretilla)<br><span class="de">Ich <b>bin</b> nach Berlin gefahren.</span> (fui a Berlín)</div>
<table class="conj"><tr><th></th><th>haben</th><th>sein</th></tr>
<tr><td>ich</td><td>habe</td><td>bin</td></tr><tr><td>du</td><td>hast</td><td>bist</td></tr><tr><td>er / sie / es</td><td>hat</td><td>ist</td></tr>
<tr><td>wir</td><td>haben</td><td>sind</td></tr><tr><td>ihr</td><td>habt</td><td>seid</td></tr><tr><td>sie / Sie</td><td>haben</td><td>sind</td></tr></table>` },

  { id: 'partizip', t: 'Cómo se hace el participio', s: 'ge-…-t · ge-…-en · sin ge', set: 'part', html: `
<table class="reglas">
<tr><td><b>Regular</b><br>ge + raíz + t</td><td class="de">machen → gemacht<br>planen → geplant<br>arbeiten → gearbeit<b>e</b>t</td></tr>
<tr><td><b>Irregular</b><br>ge + raíz + en<br><small>(la vocal puede cambiar)</small></td><td class="de">fahren → gefahren<br>schreiben → geschrieben</td></tr>
<tr><td><b>Acaba en -ieren</b><br>sin ge</td><td class="de">studieren → studiert<br>organisieren → organisiert<br>kontrollieren → kontrolliert</td></tr>
<tr><td><b>Separable</b><br>el ge va en medio</td><td class="de">anfangen → an<b>ge</b>fangen<br>umziehen → um<b>ge</b>zogen<br>vorbereiten → vor<b>ge</b>bereitet</td></tr>
<tr><td><b>be- emp- ent- er- ver- zer-</b><br>sin ge</td><td class="de">besuchen → besucht<br>verdienen → verdient<br>bekommen → bekommen<br>unterschreiben → unterschrieben</td></tr></table>
<div class="truco"><b>Truco:</b> «<b>Be, emp, ent, er, ver, zer</b>: el <i>ge</i> no se pone». Y los <b>-ieren</b> tampoco: <span class="de">studiert, telefoniert, etikettiert</span>.</div>
<div class="truco"><b>Truco 2:</b> si la raíz acaba en <b>-t</b> o <b>-d</b>, mete una <b>e</b>: <span class="de">arbeiten → gearbeitet, leiten → geleitet</span>.</div>` },

  { id: 'irregulares', t: 'Irregulares por grupos', s: 'Apréndelos por el cambio de vocal', set: 'part', html: `
<p>Aprende los irregulares <b>por grupos</b>: dentro de cada grupo la vocal cambia igual. <b>(s)</b> = van con <b>sein</b>.</p>
<div id="tablaIrr"></div>
<div class="truco"><b>Truco:</b> lee cada grupo en voz alta como una canción: «bleiben-geblieben, schreiben-geschrieben…». Con 3 repasos ya se quedan.</div>` },

  { id: 'prateritum', t: 'Präteritum: war, hatte, musste…', s: 'sein, haben, modales y es gibt', set: 'prat', html: `
<table class="conj"><tr><th></th><th>sein</th><th>haben</th><th>müssen</th><th>können</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td><td>musste</td><td>konnte</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>musstest</td><td>konntest</td></tr>
<tr><td>er / sie</td><td>war</td><td>hatte</td><td>musste</td><td>konnte</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td><td>mussten</td><td>konnten</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>musstet</td><td>konntet</td></tr>
<tr><td>sie / Sie</td><td>waren</td><td>hatten</td><td>mussten</td><td>konnten</td></tr></table>
<p><b>Modales:</b> quitan la diéresis y añaden <b>-te</b>:</p>
<p class="de ej">können → konnte · müssen → musste · dürfen → durfte · sollen → sollte · wollen → wollte</p>
<p><b>es gibt → es gab</b> <span class="de">(Es gab viel Arbeit im Lager.)</span></p>
<div class="truco"><b>Truco 1:</b> <b>ich = er/sie</b>, igual y sin terminación: <span class="de">ich war / er war, ich musste / sie musste</span>.</div>
<div class="truco"><b>Truco 2:</b> las terminaciones son siempre <b>– · st · – · (e)n · t · (e)n</b>: <span class="de">musste, musstest, musste, mussten, musstet, mussten</span>.</div>
<div class="truco"><b>Ojo con möchte:</b> en tu PDF pone <i>möchten → mochte</i>. Para decir «quería», lo más seguro es <b>wollte</b> (<i>mochte</i> es «me gustaba»).</div>` },

  { id: 'orden', t: 'El orden de la frase', s: 'El verbo siempre en la posición 2', set: 'ord', html: `
<p>El verbo conjugado va <b>siempre en la posición 2</b>. El participio o el infinitivo, <b>al final</b>. Es un sándwich:</p>
<table class="pos"><tr><th>1</th><th>2</th><th>…</th><th>final</th></tr>
<tr><td>Ich</td><td><b>habe</b></td><td>2022 ein Praktikum</td><td><b>gemacht</b>.</td></tr>
<tr><td>2022</td><td><b>habe</b></td><td>ich ein Praktikum</td><td><b>gemacht</b>.</td></tr>
<tr><td>Ich</td><td><b>musste</b></td><td>die Ware</td><td><b>kontrollieren</b>.</td></tr>
<tr><td>Seit 2024</td><td><b>studiere</b></td><td>ich Logistik.</td><td></td></tr></table>
<div class="truco"><b>Truco:</b> si empiezas por el tiempo o el lugar (<i>2022, Seit 2024, Dort, In meiner Freizeit</i>), el <b>sujeto va detrás del verbo</b>: <span class="de">Dort <b>habe ich</b> viel gelernt.</span></div>
<p><b>Preguntas:</b></p>
<ul class="lista"><li>Sí/no: el verbo va <b>primero</b>: <span class="de"><b>Haben</b> Sie ein Praktikum <b>gemacht</b>?</span></li>
<li>Con W- (wo, wann, was…): <span class="de">Wo <b>haben</b> Sie <b>gearbeitet</b>?</span></li></ul>` },

  { id: 'konnektoren', t: 'Conectores', s: 'USADO + deshalb, trotzdem', set: 'kon', html: `
<div class="dos"><div><b>Posición 0</b> (no cambian nada)<br><b>U</b>nd · <b>S</b>ondern · <b>A</b>ber · <b>D</b>enn · <b>O</b>der<br><span class="de">…, denn <b>ich habe</b> viel Arbeit.</span><br><small>sujeto + verbo</small></div>
<div><b>Posición 1</b> (el verbo va justo detrás)<br>deshalb · deswegen · trotzdem<br><span class="de">…, deshalb <b>gehe ich</b> einkaufen.</span><br><small>verbo + sujeto</small></div></div>
<table class="reglas">
<tr><td class="de">und</td><td>y (suma)</td></tr><tr><td class="de">oder</td><td>o (elegir)</td></tr><tr><td class="de">aber</td><td>pero</td></tr>
<tr><td class="de">sondern</td><td>sino (después de <i>nicht / kein</i>)</td></tr><tr><td class="de">denn</td><td>porque (el motivo)</td></tr>
<tr><td class="de">deshalb / deswegen</td><td>por eso (la consecuencia)</td></tr><tr><td class="de">trotzdem</td><td>aun así</td></tr></table>
<div class="truco"><b>Truco del espejo:</b><br>
<span class="de">Ich lerne, <b>denn</b> ich habe eine Prüfung.</span> = <span class="de">Ich habe eine Prüfung, <b>deshalb</b> lerne ich.</span><br>
<span class="de">Ich bin müde, <b>aber</b> ich arbeite.</span> = <span class="de">Ich bin müde, <b>trotzdem</b> arbeite ich.</span></div>
<div class="truco"><b>A-DE-SO</b> (<b>a</b>ber, <b>de</b>nn, <b>so</b>ndern) llevan <b>siempre una coma delante</b>.</div>
<div class="truco"><b>Ojo con weil:</b> también es «porque», pero manda el verbo al final (<span class="de">…, weil ich viel Arbeit <b>habe</b></span>). Si dudas, usa <b>denn</b>.</div>` },

  { id: 'prep', t: 'Preposiciones de tiempo', s: 'um · am · im · seit · ab · vor · nach', set: 'prep', html: `
<table class="reglas">
<tr><td class="de"><b>um</b></td><td>la hora: <span class="de">um 9 Uhr</span></td></tr>
<tr><td class="de"><b>am</b></td><td>días, partes del día y fechas: <span class="de">am Montag, am Morgen, am Wochenende, am 3. Dezember</span><br><small>Ojo: <span class="de">in der Nacht</span></small></td></tr>
<tr><td class="de"><b>im</b></td><td>meses y estaciones: <span class="de">im Juni, im Sommer, im Jahr 2020</span></td></tr>
<tr><td class="de"><b>von … bis</b></td><td>de … a: <span class="de">von 9 bis 17 Uhr, von 2020 bis 2022</span></td></tr>
<tr><td class="de"><b>seit</b> + Dat.</td><td>desde (y sigue): <b>verbo en presente</b>. <span class="de">Seit 2024 studiere ich Logistik. Seit zwei Jahren…</span></td></tr>
<tr><td class="de"><b>ab</b></td><td>a partir de: <span class="de">ab August, ab nächster Woche</span></td></tr>
<tr><td class="de"><b>vor</b> + Dat.</td><td>antes de / hace: <span class="de">vor der Prüfung, vor zwei Monaten</span></td></tr>
<tr><td class="de"><b>nach</b> + Dat.</td><td>después de: <span class="de">nach dem Studium, nach der Ausbildung</span></td></tr>
<tr><td class="de"><b>in</b> + Dat.</td><td>dentro de (futuro): <span class="de">in sechs Monaten</span></td></tr></table>
<div class="truco"><b>Truco:</b> «<b>U</b>M la hora, <b>A</b>M el día, <b>I</b>M el mes».</div>
<div class="truco"><b>¡Error típico!</b> <s>im 2017</s> está mal. Di <span class="de"><b>2017</b> habe ich…</span> o <span class="de"><b>im Jahr 2017</b> habe ich…</span></div>
<p>Sin preposición: <span class="de">letzte Woche, letztes Jahr, nächsten Monat, nächstes Wochenende</span>.</p>` },

  { id: 'anios', t: 'Años y fechas', s: 'Cómo se dicen en voz alta', set: 'anio', html: `
<ul class="lista"><li><b>Años 19..:</b> «diecinueve cientos» + el resto: <span class="de">1998 = neunzehnhundert­achtundneunzig</span></li>
<li><b>Desde 2000:</b> «dos mil» + el resto: <span class="de">2004 = zweitausendvier · 2025 = zweitausend­fünfundzwanzig</span></li>
<li><b>Primero las unidades:</b> 25 = <span class="de">fünf<b>und</b>zwanzig</span> (cinco y veinte).</li></ul>
<p><b>Fechas</b> (ordinales): <span class="de">am erst<b>en</b>, zweit<b>en</b>, dritt<b>en</b>, viert<b>en</b>… neunzehnt<b>en</b></span> · desde 20: <span class="de">zwanzig<b>sten</b>, einunddreißig<b>sten</b></span></p>
<p class="ej"><span class="de">Ich bin am 14.03.2004 geboren.</span><br>= <span class="de">Ich bin am vierzehnten März zweitausendvier geboren.</span></p>
<div class="truco"><b>Raros:</b> <span class="de">ersten, dritten, siebten, achten</span>. El resto, número + <b>ten</b> (o + <b>sten</b> desde 20).</div>` },

  { id: 'voc', t: 'Vocabulario', s: 'Buscar trabajo y logística', set: 'voc', html: `
<p>Toca una palabra para oírla. Los nombres van con su artículo: <b>der</b> (masc.), <b>die</b> (fem.), <b>das</b> (neutro).</p>
<div id="tablaVoc"></div>
<div class="truco"><b>Truco para las tareas:</b> del verbo sale el nombre: <span class="de">planen → die Plan<b>ung</b>, verwalten → die Verwalt<b>ung</b>, kontrollieren → die Kontrolle, koordinieren → die Koordin<b>ation</b></span>. Los nombres acabados en <b>-ung</b> y <b>-ation</b> son siempre <b>die</b>.</div>` },

  { id: 'erratas', t: 'Ojo: erratas del PDF', s: 'Para no aprenderte algo mal', html: `
<ul class="lista">
<li>Präteritum: pone <s>er, sie waren</s> → es <b>er/sie war</b>; <s>du musste</s> → <b>du musstest</b>; <s>er, sie wollten</s> → <b>er/sie wollte</b>; <s>sie, Sie durfte</s> → <b>sie/Sie durften</b>.</li>
<li>Pág. 36: <s>verkaufen → be+ge+SUCH+t</s> → es <b>besuchen → besucht</b> (sin ge), y <b>befehlen → befohlen</b> (sin ge).</li>
<li>W2: <s>Er ist mit dem Stapler die Paletten gefahren</s> → <b>Er hat die Paletten mit dem Stapler gefahren</b> (lleva objeto: die Paletten).</li>
<li>Pág. 69: <s>Ich haben … gekauft</s> → <b>Ich habe … gekauft</b>.</li>
<li>Ü1: <s>gearbeit</s> → <b>gearbeitet</b>.</li>
<li><s>Mein Aufgaben waren</s> → <b>Meine Aufgaben waren</b>. <s>Ich bin Teamfähig</s> → <b>teamfähig</b> (adjetivo, en minúscula).</li>
<li><s>Ich habe das Lager gelagert</s> → mejor <b>Ich habe die Ware gelagert</b>.</li></ul>` },
];

// ---------- Irregulares por grupos ----------
const IRR = [
  ['Igual que el infinitivo', [['fahren', 'gefahren', 's*'], ['kommen', 'gekommen', 's'], ['lesen', 'gelesen'], ['essen', 'gegessen'], ['geben', 'gegeben'], ['schlafen', 'geschlafen'], ['einladen', 'eingeladen'], ['fallen', 'gefallen', 's']]],
  ['e → o', [['sprechen', 'gesprochen'], ['helfen', 'geholfen'], ['nehmen', 'genommen'], ['treffen', 'getroffen'], ['sich bewerben', 'sich beworben'], ['empfehlen', 'empfohlen']]],
  ['ie → o', [['fliegen', 'geflogen', 's'], ['umziehen', 'umgezogen', 's'], ['abschließen', 'abgeschlossen']]],
  ['ei → ie', [['bleiben', 'geblieben', 's'], ['schreiben', 'geschrieben'], ['unterschreiben', 'unterschrieben']]],
  ['ei → i', [['vergleichen', 'verglichen']]],
  ['i → u', [['finden', 'gefunden'], ['trinken', 'getrunken'], ['singen', 'gesungen']]],
  ['i → o', [['beginnen', 'begonnen']]],
  ['e → a', [['gehen', 'gegangen', 's'], ['stehen', 'gestanden'], ['aufstehen', 'aufgestanden', 's'], ['verstehen', 'verstanden']]],
  ['Mixtos (-t, pero cambian)', [['bringen', 'gebracht'], ['denken', 'gedacht']]],
];

// ---------- Vocabulario: [alemán, español, grupo] ----------
const VOC = [
  ['das Stellenangebot', 'la oferta de empleo', 'Buscar trabajo'], ['die Bewerbung', 'la candidatura', 'Buscar trabajo'],
  ['der Lebenslauf', 'el currículum', 'Buscar trabajo'], ['das Anschreiben', 'la carta de presentación', 'Buscar trabajo'],
  ['das Vorstellungsgespräch', 'la entrevista de trabajo', 'Buscar trabajo'], ['der Arbeitsvertrag', 'el contrato de trabajo', 'Buscar trabajo'],
  ['die Arbeitszeiten (Pl.)', 'los horarios de trabajo', 'Buscar trabajo'], ['die Überstunden (Pl.)', 'las horas extra', 'Buscar trabajo'],
  ['die Schicht', 'el turno', 'Buscar trabajo'], ['das Praktikum', 'las prácticas', 'Buscar trabajo'],
  ['die Zeitarbeitsfirma', 'la ETT (trabajo temporal)', 'Buscar trabajo'], ['das Gehalt', 'el sueldo', 'Buscar trabajo'],
  ['die Berufserfahrung', 'la experiencia laboral', 'Buscar trabajo'], ['die Stelle', 'el puesto de trabajo', 'Buscar trabajo'],
  ['die Aufgabe', 'la tarea', 'Buscar trabajo'], ['die Abteilung', 'el departamento', 'Buscar trabajo'],
  ['die Voraussetzung', 'el requisito', 'Buscar trabajo'], ['die Weiterbildung', 'la formación continua', 'Buscar trabajo'],
  ['die Ausbildung', 'la formación profesional (FP)', 'Buscar trabajo'], ['das Abitur', 'el bachillerato / la selectividad', 'Buscar trabajo'],
  ['der Arbeitgeber', 'la empresa que contrata (empleador)', 'Buscar trabajo'], ['das Unternehmen', 'la empresa', 'Buscar trabajo'],
  ['die Muttersprache', 'la lengua materna', 'Buscar trabajo'], ['die Fremdsprache', 'la lengua extranjera', 'Buscar trabajo'],
  ['die Stärke', 'el punto fuerte', 'Buscar trabajo'], ['die Schwäche', 'el punto débil', 'Buscar trabajo'],
  ['der Feierabend', 'el final de la jornada', 'Buscar trabajo'], ['die Kenntnisse (Pl.)', 'los conocimientos', 'Buscar trabajo'],
  ['das Lager', 'el almacén', 'Logística'], ['die Ware', 'la mercancía', 'Logística'], ['die Lieferung', 'la entrega', 'Logística'],
  ['der Lieferschein', 'el albarán', 'Logística'], ['die Bestellung', 'el pedido', 'Logística'],
  ['der Gabelstapler', 'la carretilla elevadora', 'Logística'], ['die Palette', 'el palé', 'Logística'], ['das Paket', 'el paquete', 'Logística'],
  ['der Lkw', 'el camión', 'Logística'], ['der Spediteur', 'el transportista', 'Logística'], ['die Lieferkette', 'la cadena de suministro', 'Logística'],
  ['der Lieferant', 'el proveedor', 'Logística'], ['der Kunde', 'el cliente', 'Logística'], ['der Fahrer', 'el conductor', 'Logística'],
  ['die Transportkosten (Pl.)', 'los costes de transporte', 'Logística'], ['das Zolldokument', 'el documento de aduana', 'Logística'],
  ['der Liefertermin', 'la fecha de entrega', 'Logística'], ['die Lagerkosten (Pl.)', 'los costes de almacén', 'Logística'],
  ['die Transportroute', 'la ruta de transporte', 'Logística'], ['der Versand', 'el envío', 'Logística'], ['die Kiste', 'la caja', 'Logística'],
  ['die Rechnung', 'la factura', 'Logística'], ['die Reklamation', 'la reclamación', 'Logística'],
  ['planen', 'planificar', 'Verbos del trabajo'], ['kontrollieren / prüfen', 'controlar / revisar', 'Verbos del trabajo'],
  ['organisieren', 'organizar', 'Verbos del trabajo'], ['koordinieren', 'coordinar', 'Verbos del trabajo'], ['leiten', 'dirigir', 'Verbos del trabajo'],
  ['verhandeln', 'negociar', 'Verbos del trabajo'], ['verwalten', 'administrar', 'Verbos del trabajo'], ['beladen', 'cargar', 'Verbos del trabajo'],
  ['entladen', 'descargar', 'Verbos del trabajo'], ['lagern', 'almacenar', 'Verbos del trabajo'], ['verpacken', 'embalar', 'Verbos del trabajo'],
  ['liefern', 'entregar / suministrar', 'Verbos del trabajo'], ['bestellen', 'pedir (un pedido)', 'Verbos del trabajo'],
  ['unterschreiben', 'firmar', 'Verbos del trabajo'], ['ausfüllen', 'rellenar', 'Verbos del trabajo'], ['vorbereiten', 'preparar', 'Verbos del trabajo'],
  ['eingeben', 'introducir (datos)', 'Verbos del trabajo'], ['vergleichen', 'comparar', 'Verbos del trabajo'], ['bestätigen', 'confirmar', 'Verbos del trabajo'],
  ['verdienen', 'ganar (dinero)', 'Verbos del trabajo'], ['kündigen', 'dejar el trabajo (dimitir)', 'Verbos del trabajo'],
  ['abschließen', 'terminar (estudios)', 'Verbos del trabajo'], ['einladen', 'invitar', 'Verbos del trabajo'],
  ['Erfahrung sammeln', 'adquirir experiencia', 'Verbos del trabajo'],
  ['teamfähig', 'que sabe trabajar en equipo', 'Cómo eres'], ['zuverlässig', 'fiable', 'Cómo eres'], ['fleißig', 'trabajador', 'Cómo eres'],
  ['pünktlich', 'puntual', 'Cómo eres'], ['flexibel', 'flexible', 'Cómo eres'], ['motiviert', 'motivado', 'Cómo eres'],
  ['ordentlich', 'ordenado', 'Cómo eres'], ['ehrlich', 'sincero', 'Cómo eres'], ['freundlich', 'amable', 'Cómo eres'],
];

// ---------- EJERCICIOS ----------
// t: 'part' (hat/ist + participio), 'esc' (escribir), 'eli' (elegir), 'ord' (ordenar fichas)
// Participios: [infinitivo, aux, participio, regla]
const PART = [
  ['machen', 'hat', 'gemacht', 'reg'], ['arbeiten', 'hat', 'gearbeitet', 'td'], ['lernen', 'hat', 'gelernt', 'reg'], ['kaufen', 'hat', 'gekauft', 'reg'],
  ['planen', 'hat', 'geplant', 'reg'], ['schicken', 'hat', 'geschickt', 'reg'], ['sammeln', 'hat', 'gesammelt', 'reg'], ['leiten', 'hat', 'geleitet', 'td'],
  ['verbessern', 'hat', 'verbessert', 'insep'], ['verdienen', 'hat', 'verdient', 'insep'], ['verpacken', 'hat', 'verpackt', 'insep'],
  ['besuchen', 'hat', 'besucht', 'insep'], ['bestellen', 'hat', 'bestellt', 'insep'], ['bezahlen', 'hat', 'bezahlt', 'insep'], ['erzählen', 'hat', 'erzählt', 'insep'],
  ['studieren', 'hat', 'studiert', 'ieren'], ['kontrollieren', 'hat', 'kontrolliert', 'ieren'], ['organisieren', 'hat', 'organisiert', 'ieren'],
  ['telefonieren', 'hat', 'telefoniert', 'ieren'], ['etikettieren', 'hat', 'etikettiert', 'ieren'], ['koordinieren', 'hat', 'koordiniert', 'ieren'],
  ['anfangen', 'hat', 'angefangen', 'sepirr'], ['abschließen', 'hat', 'abgeschlossen', 'sepirr'], ['kennenlernen', 'hat', 'kennengelernt', 'sep'],
  ['ausfüllen', 'hat', 'ausgefüllt', 'sep'], ['vorbereiten', 'hat', 'vorbereitet', 'sep'], ['eingeben', 'hat', 'eingegeben', 'sepirr'],
  ['einladen', 'hat', 'eingeladen', 'sepirr'], ['aufstehen', 'ist', 'aufgestanden', 'estado'], ['umziehen', 'ist', 'umgezogen', 'mov'],
  ['einschlafen', 'ist', 'eingeschlafen', 'estado'], ['gehen', 'ist', 'gegangen', 'mov'], ['kommen', 'ist', 'gekommen', 'mov'],
  ['fliegen', 'ist', 'geflogen', 'mov'], ['reisen', 'ist', 'gereist', 'mov'], ['bleiben', 'ist', 'geblieben', 'bleiben'],
  ['nach Madrid fahren', 'ist', 'gefahren', 'mov'], ['den Gabelstapler fahren', 'hat', 'gefahren', 'objeto'],
  ['schreiben', 'hat', 'geschrieben', 'irr'], ['lesen', 'hat', 'gelesen', 'irr'], ['sprechen', 'hat', 'gesprochen', 'irr'], ['finden', 'hat', 'gefunden', 'irr'],
  ['trinken', 'hat', 'getrunken', 'irr'], ['essen', 'hat', 'gegessen', 'irr'], ['nehmen', 'hat', 'genommen', 'irr'], ['helfen', 'hat', 'geholfen', 'irr'],
  ['treffen', 'hat', 'getroffen', 'irr'], ['geben', 'hat', 'gegeben', 'irr'], ['schlafen', 'hat', 'geschlafen', 'irr'],
  ['beginnen', 'hat', 'begonnen', 'insepirr'], ['bekommen', 'hat', 'bekommen', 'insepirr'], ['verstehen', 'hat', 'verstanden', 'insepirr'],
  ['vergessen', 'hat', 'vergessen', 'insepirr'], ['unterschreiben', 'hat', 'unterschrieben', 'insepirr'], ['vergleichen', 'hat', 'verglichen', 'insepirr'],
  ['beladen', 'hat', 'beladen', 'insepirr'], ['sich bewerben', 'hat', 'sich beworben', 'insepirr'], ['bringen', 'hat', 'gebracht', 'mixto'],
  ['fallen', 'ist', 'gefallen', 'mov'],
];
const REGLA = {
  reg: 'Regular: ge + raíz + t.', td: 'Regular; la raíz acaba en -t/-d, así que lleva una e: ge…et.',
  insep: 'Empieza por be-/er-/ver-…: sin ge.', ieren: 'Acaba en -ieren: sin ge.', sep: 'Separable: el ge va en medio.',
  sepirr: 'Separable e irregular: prefijo + ge + raíz + en.', insepirr: 'Prefijo be-/ver-/unter-… e irregular: sin ge, acaba en -en.',
  irr: 'Irregular: ge + raíz + en.', estado: 'Va con sein: es un cambio de estado.', mov: 'Va con sein: es moverse de un sitio a otro.',
  bleiben: 'bleiben va con sein (excepción que hay que saberse).', objeto: 'fahren con un objeto (den Gabelstapler) va con haben.',
  mixto: 'Mixto: cambia la raíz pero acaba en -t.',
};

// Präteritum: formas por persona
const PRONS = ['ich', 'du', 'er / sie', 'wir', 'ihr', 'sie / Sie'];
const PRAT = {
  sein: ['war', 'warst', 'war', 'waren', 'wart', 'waren'],
  haben: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'],
};
for (const [inf, st] of [['können', 'konnte'], ['müssen', 'musste'], ['dürfen', 'durfte'], ['sollen', 'sollte'], ['wollen', 'wollte']])
  PRAT[inf] = ['', 'st', '', 'n', 't', 'n'].map((e) => st + e);

const SETS = [
  { id: 'part', t: 'Participios', s: 'hat / ist + participio', tema: 'perfekt', n: 12 },
  { id: 'prat', t: 'Präteritum', s: 'war, hatte, musste…', tema: 'prateritum', n: 12, items: [
    { t: 'esc', q: 'Marius ___ Rezeptionist. <small>(ist)</small>', a: ['war'] },
    { t: 'esc', q: 'Meine Familie ___ in Berlin. <small>(ist)</small>', a: ['war'] },
    { t: 'esc', q: 'Wir ___ Deutschunterricht. <small>(haben)</small>', a: ['hatten'] },
    { t: 'esc', q: 'Ich ___ leider keine Zeit. <small>(habe)</small>', a: ['hatte'] },
    { t: 'esc', q: 'Die Kinder ___ sehr zufrieden. <small>(sind)</small>', a: ['waren'] },
    { t: 'esc', q: 'Warum ___ du böse? <small>(bist)</small>', a: ['warst'] },
    { t: 'esc', q: 'Im August ___ wir Urlaub. <small>(haben)</small>', a: ['hatten'] },
    { t: 'esc', q: 'Ich ___ mein Zimmer aufräumen. <small>(müssen)</small>', a: ['musste'] },
    { t: 'esc', q: 'Du ___ es aber gut! <small>(haben)</small>', a: ['hattest'] },
    { t: 'esc', q: 'Ich ___ nur zum Spielen gehen, wenn ich fertig war. <small>(dürfen)</small>', a: ['durfte'] },
    { t: 'esc', q: '___ du am Wochenende ausgehen? <small>(dürfen)</small>', a: ['durftest'] },
    { t: 'esc', q: 'Was ___ du während deiner Schulzeit werden? <small>(wollen)</small>', a: ['wolltest'] },
    { t: 'esc', q: 'Meine Noten ___ zu schlecht. <small>(sein)</small>', a: ['waren'] },
    { t: 'esc', q: 'Ich ___ keinen Studienplatz bekommen. <small>(können)</small>', a: ['konnte'] },
    { t: 'esc', q: 'Mein Vater meinte, ich ___ eine Banklehre machen. <small>(sollen)</small>', a: ['sollte'] },
    { t: 'esc', q: 'Du ___ die Qualität der Produkte kontrollieren. <small>(müssen)</small>', a: ['musstest'] },
    { t: 'esc', q: 'Wir ___ die Pakete für den Versand packen. <small>(sollen)</small>', a: ['sollten'] },
    { t: 'esc', q: 'Bei der Firma ___ ich mein Englisch üben. <small>(können)</small>', a: ['konnte'] },
    { t: 'esc', q: 'Ich ___ noch nicht mit den Kunden telefonieren. <small>(dürfen)</small>', a: ['durfte'] },
    { t: 'esc', q: '___ viel Arbeit im Lager. <small>(es gibt)</small>', a: ['es gab'] },
    { t: 'esc', q: 'Ich ___ um sieben Uhr Feierabend. <small>(haben)</small>', a: ['hatte'] },
    { t: 'esc', q: 'Ihr ___ gestern nicht im Kurs. <small>(sein)</small>', a: ['wart'] },
  ] },
  { id: 'pp', t: '¿Präteritum o Perfekt?', s: 'La regla de oro en frases', tema: 'oro', n: 10, items: [
    { t: 'esc', q: 'Jana ___ heute im Büro. <small>(sein)</small>', a: ['war', 'ist gewesen'], ex: 'sein → Präteritum: war.' },
    { t: 'esc', q: 'Sie ___ Besuch aus Italien. <small>(haben)</small>', a: ['hatte'], ex: 'haben → Präteritum: hatte.' },
    { t: 'esc', q: 'Sie ___ Italienisch ___. <small>(sprechen)</small>', a: ['hat gesprochen'], ex: 'Otro verbo → Perfekt: hat … gesprochen.' },
    { t: 'esc', q: 'Sie ___ den Gästen Kaffee ___. <small>(kochen)</small>', a: ['hat gekocht'], ex: 'Perfekt: hat … gekocht.' },
    { t: 'esc', q: 'Sie ___ Dokumente ___. <small>(ordnen)</small>', a: ['hat geordnet'], ex: 'Raíz en -n tras consonante: geordn-e-t.' },
    { t: 'esc', q: 'Sie ___ bis 17 Uhr ___. <small>(arbeiten)</small>', a: ['hat gearbeitet'], ex: 'Perfekt: hat … gearbeitet.' },
    { t: 'esc', q: 'Sie ___ im Supermarkt Fleisch ___. <small>(kaufen)</small>', a: ['hat gekauft'] },
    { t: 'esc', q: 'Ich ___ früh aufstehen. <small>(müssen)</small>', a: ['musste'], ex: 'Modal → Präteritum: musste.' },
    { t: 'esc', q: 'Wir ___ nach Berlin ___. <small>(fahren)</small>', a: ['sind gefahren'], ex: 'Movimiento → sein: sind … gefahren.' },
    { t: 'esc', q: 'Die Arbeit ___ manchmal schwer. <small>(sein)</small>', a: ['war'] },
    { t: 'esc', q: 'Ich ___ viele Prüfungen. <small>(haben)</small>', a: ['hatte'] },
    { t: 'esc', q: 'Ich ___ ein Praktikum bei DHL ___. <small>(machen)</small>', a: ['habe gemacht'] },
    { t: 'esc', q: 'Ich ___ nach Madrid ___. <small>(umziehen)</small>', a: ['bin umgezogen'], ex: 'Mudarse es moverse → sein; separable: um-ge-zogen.' },
    { t: 'esc', q: 'Ich ___ den Lkw ___. <small>(beladen)</small>', a: ['habe beladen'], ex: 'be- → sin ge: beladen.' },
    { t: 'esc', q: 'Wir ___ keine Zeit. <small>(haben)</small>', a: ['hatten'] },
  ] },
  { id: 'perf', t: 'Pásalo a pasado', s: 'Ordena la frase en Perfekt', tema: 'perfekt', n: 8, items: [
    { t: 'ord', q: 'Maria studiert Medizin in Berlin.', w: 'Maria hat Medizin in Berlin studiert.', d: ['ist', 'gestudiert'] },
    { t: 'ord', q: 'Mein Vater arbeitet im Büro.', w: 'Mein Vater hat im Büro gearbeitet.', d: ['ist', 'gearbeit'] },
    { t: 'ord', q: 'Ihr fahrt im Sommer nach Italien.', w: 'Ihr seid im Sommer nach Italien gefahren.', d: ['habt'], alt: ['Im Sommer seid ihr nach Italien gefahren.'] },
    { t: 'ord', q: 'Ich esse zum Frühstück einen Apfel.', w: 'Ich habe zum Frühstück einen Apfel gegessen.', d: ['bin', 'geesst'] },
    { t: 'ord', q: 'Der Mann nimmt den Bus.', w: 'Der Mann hat den Bus genommen.', d: ['ist', 'genehmt'] },
    { t: 'ord', q: 'Wir gehen am Wochenende in den Park.', w: 'Wir sind am Wochenende in den Park gegangen.', d: ['haben'], alt: ['Am Wochenende sind wir in den Park gegangen.'] },
    { t: 'ord', q: 'Sie liest ein interessantes Buch.', w: 'Sie hat ein interessantes Buch gelesen.', d: ['gelest'] },
    { t: 'ord', q: 'Du schläfst am Sonntag bis elf Uhr.', w: 'Du hast am Sonntag bis elf Uhr geschlafen.', d: ['bist'], alt: ['Am Sonntag hast du bis elf Uhr geschlafen.'] },
    { t: 'ord', q: 'Wir treffen unsere Freunde im Café.', w: 'Wir haben unsere Freunde im Café getroffen.', d: ['sind'] },
    { t: 'ord', q: 'Ich plane die Lieferungen.', w: 'Ich habe die Lieferungen geplant.', d: ['bin', 'geplannt'] },
    { t: 'ord', q: 'Ich fahre den Gabelstapler.', w: 'Ich habe den Gabelstapler gefahren.', d: ['bin'] },
    { t: 'ord', q: 'Ich ziehe nach Madrid um.', w: 'Ich bin nach Madrid umgezogen.', d: ['habe', 'geumzogen'] },
    { t: 'ord', q: 'Ich schließe mein Studium 2029 ab.', w: 'Ich habe mein Studium 2029 abgeschlossen.', d: ['geabschlossen'], alt: ['2029 habe ich mein Studium abgeschlossen.'] },
    { t: 'ord', q: 'Ich unterschreibe den Arbeitsvertrag.', w: 'Ich habe den Arbeitsvertrag unterschrieben.', d: ['geunterschrieben'] },
    { t: 'ord', q: 'Ich gebe die Daten in SAP ein.', w: 'Ich habe die Daten in SAP eingegeben.', d: ['eingegebt'] },
    { t: 'ord', q: 'Ich bereite die Bestellungen vor.', w: 'Ich habe die Bestellungen vorbereitet.', d: ['gevorbereitet'] },
    { t: 'ord', q: 'Ich studiere Logistik an der Universität.', w: 'Ich habe Logistik an der Universität studiert.', d: ['gestudiert'] },
    { t: 'ord', q: 'Ich schicke meine Bewerbung per E-Mail.', w: 'Ich habe meine Bewerbung per E-Mail geschickt.', d: ['bin'] },
    { t: 'ord', q: 'Er muss heute lange lernen. (Präteritum)', w: 'Er musste heute lange lernen.', d: ['gemusst', 'hat'] },
    { t: 'ord', q: 'Es gibt viel Arbeit im Lager. (Präteritum)', w: 'Es gab viel Arbeit im Lager.', d: ['gibte'] },
  ] },
  { id: 'ord', t: 'Orden de la frase', s: 'Verbo en posición 2', tema: 'orden', n: 8, items: [
    { t: 'ord', q: 'Hice unas prácticas en DHL en 2022.', w: '2022 habe ich ein Praktikum bei DHL gemacht.', alt: ['Ich habe 2022 ein Praktikum bei DHL gemacht.'] },
    { t: 'ord', q: 'Desde 2024 estudio Logística.', w: 'Seit 2024 studiere ich Logistik.', alt: ['Ich studiere seit 2024 Logistik.'] },
    { t: 'ord', q: '¿Tiene experiencia laboral?', w: 'Haben Sie Berufserfahrung?' },
    { t: 'ord', q: '¿Dónde hizo las prácticas?', w: 'Wo haben Sie das Praktikum gemacht?' },
    { t: 'ord', q: 'Después del bachillerato estudié Logística.', w: 'Nach dem Abitur habe ich Logistik studiert.', alt: ['Ich habe nach dem Abitur Logistik studiert.'] },
    { t: 'ord', q: 'Tenía que levantarme pronto.', w: 'Ich musste früh aufstehen.' },
    { t: 'ord', q: 'En mi tiempo libre me gusta jugar al fútbol.', w: 'In meiner Freizeit spiele ich gern Fußball.', alt: ['Ich spiele in meiner Freizeit gern Fußball.'] },
    { t: 'ord', q: 'Me mudé a Madrid.', w: 'Ich bin nach Madrid umgezogen.' },
    { t: 'ord', q: 'Quiero trabajar con ustedes porque el puesto es interesante.', w: 'Ich möchte bei Ihnen arbeiten, denn die Stelle ist interessant.' },
    { t: 'ord', q: 'Estaba cansado; aun así, trabajé.', w: 'Ich war müde, trotzdem habe ich gearbeitet.' },
    { t: 'ord', q: 'La nevera está vacía; por eso voy a comprar.', w: 'Mein Kühlschrank ist leer, deshalb gehe ich einkaufen.' },
    { t: 'ord', q: 'Allí controlé la mercancía.', w: 'Dort habe ich die Ware kontrolliert.' },
    { t: 'ord', q: '¿Cuándo puede empezar?', w: 'Wann können Sie anfangen?' },
    { t: 'ord', q: 'Nací en 2004 en Barcelona.', w: 'Ich bin 2004 in Barcelona geboren.' },
  ] },
  { id: 'kon', t: 'Conectores', s: 'und, aber, denn, deshalb…', tema: 'konnektoren', n: 10, items: [
    { t: 'eli', q: 'Es war schlechtes Wetter, ___ wir sind spazieren gegangen.', o: ['aber', 'trotzdem', 'denn'], a: 0, ex: 'Detrás va «wir sind» (sujeto + verbo) → posición 0: aber.' },
    { t: 'eli', q: 'Es war schlechtes Wetter, ___ sind wir spazieren gegangen.', o: ['aber', 'trotzdem', 'deshalb'], a: 1, ex: 'Detrás va «sind wir» (verbo + sujeto) → posición 1: trotzdem.' },
    { t: 'eli', q: 'Wir wollten dich besuchen, ___ du warst nicht zu Hause.', o: ['aber', 'denn', 'oder'], a: 0 },
    { t: 'eli', q: 'Heute Abend lese ich ein Buch, ___ ich sehe fern.', o: ['oder', 'denn', 'sondern'], a: 0 },
    { t: 'eli', q: 'Wir müssen nach Hause, ___ es ist schon sehr spät.', o: ['denn', 'deshalb', 'aber'], a: 0, ex: 'Es el motivo y va «es ist» (sujeto + verbo) → denn.' },
    { t: 'eli', q: 'Gehst du mit ins Kino, ___ bleibst du zu Hause?', o: ['oder', 'und', 'aber'], a: 0 },
    { t: 'eli', q: 'Mein Kühlschrank ist leer, ___ gehe ich einkaufen.', o: ['deshalb', 'denn', 'trotzdem'], a: 0, ex: 'Consecuencia y «gehe ich» (verbo + sujeto) → deshalb.' },
    { t: 'eli', q: 'Ich gehe einkaufen, ___ mein Kühlschrank ist leer.', o: ['denn', 'deshalb', 'sondern'], a: 0 },
    { t: 'eli', q: 'Jens ist immer pünktlich, ___ ist er heute spät angekommen.', o: ['trotzdem', 'aber', 'denn'], a: 0 },
    { t: 'eli', q: 'Jens ist immer pünktlich, ___ er ist heute spät angekommen.', o: ['aber', 'trotzdem', 'deshalb'], a: 0 },
    { t: 'eli', q: 'Ich trinke keinen Kaffee, ___ Tee.', o: ['sondern', 'aber', 'oder'], a: 0, ex: 'Después de kein/nicht, para corregir: sondern.' },
    { t: 'eli', q: 'Ich habe viel gelernt, ___ habe ich die Prüfung bestanden.', o: ['deshalb', 'denn', 'trotzdem'], a: 0 },
    { t: 'eli', q: 'Ich habe viel gelernt, ___ habe ich die Prüfung nicht bestanden.', o: ['trotzdem', 'deshalb', 'aber'], a: 0 },
    { t: 'eli', q: 'Ich möchte bei Ihnen arbeiten, ___ die Stelle ist sehr interessant.', o: ['denn', 'deshalb', 'oder'], a: 0 },
    { t: 'eli', q: 'Das Gehalt war nicht hoch, ___ ich habe viel gelernt.', o: ['aber', 'trotzdem', 'sondern'], a: 0 },
    { t: 'eli', q: 'Ich wollte mich weiterbilden, ___ habe ich mich um eine neue Stelle beworben.', o: ['deswegen', 'denn', 'aber'], a: 0 },
    { t: 'eli', q: 'Ich spreche Englisch, ___ ich lerne Deutsch.', o: ['und', 'sondern', 'denn'], a: 0 },
    { t: 'eli', q: 'Er war krank, ___ seine Mutter musste den Arzt holen.', o: ['und', 'trotzdem', 'oder'], a: 0 },
    { t: 'eli', q: 'Ich arbeite nicht im Büro, ___ im Lager.', o: ['sondern', 'aber', 'denn'], a: 0 },
    { t: 'eli', q: 'Hamit will kündigen, ___ die Arbeitszeiten gefallen ihm nicht.', o: ['denn', 'deshalb', 'und'], a: 0 },
  ] },
  { id: 'prep', t: 'Preposiciones de tiempo', s: 'um, am, im, seit, ab…', tema: 'prep', n: 10, items: [
    { t: 'eli', q: 'Der Deutschkurs beginnt jeden Tag ___ 9:30 Uhr.', o: ['um', 'am', 'im'], a: 0 },
    { t: 'eli', q: '___ Samstag gehen wir zusammen ins Kino.', o: ['Am', 'Im', 'Um'], a: 0 },
    { t: 'eli', q: 'Meine Familie fährt ___ August immer ans Meer.', o: ['im', 'am', 'um'], a: 0 },
    { t: 'eli', q: 'Das Geschäft ist ___ Montag ___ Freitag geöffnet.', o: ['von … bis', 'seit … bis', 'ab … um'], a: 0 },
    { t: 'eli', q: 'Ich wohne schon ___ drei Jahren in Barcelona.', o: ['seit', 'vor', 'ab'], a: 0, ex: 'Empezó y sigue → seit + presente.' },
    { t: 'eli', q: '___ nächster Woche habe ich endlich Urlaub!', o: ['Ab', 'Seit', 'Vor'], a: 0 },
    { t: 'eli', q: '___ dem Frühstück putze ich mir die Zähne.', o: ['Nach', 'Seit', 'Um'], a: 0 },
    { t: 'eli', q: '___ Winter ist es in Deutschland sehr kalt.', o: ['Im', 'Am', 'Um'], a: 0 },
    { t: 'eli', q: '___ zwei Monaten habe ich ein Fahrrad gekauft.', o: ['Vor', 'Seit', 'In'], a: 0, ex: 'Pasado, «hace dos meses» → vor.' },
    { t: 'eli', q: '___ Morgen trinke ich eine große Tasse Tee.', o: ['Am', 'Im', 'Um'], a: 0 },
    { t: 'eli', q: 'Die Party dauert ___ 20 Uhr ___ Mitternacht.', o: ['von … bis', 'ab … bis', 'um … am'], a: 0 },
    { t: 'eli', q: 'Mein Geburtstag ist ___ 15. Oktober.', o: ['am', 'im', 'um'], a: 0 },
    { t: 'eli', q: '___ 2024 studiere ich Logistik.', o: ['Seit', 'Vor', 'Im'], a: 0 },
    { t: 'eli', q: '___ dem Abitur habe ich Logistik studiert.', o: ['Nach', 'Seit', 'Ab'], a: 0 },
    { t: 'eli', q: '___ Jahr 2022 habe ich ein Praktikum gemacht.', o: ['Im', 'Am', 'Um'], a: 0 },
    { t: 'eli', q: 'Ich bin ___ dritten Dezember geboren.', o: ['am', 'im', 'um'], a: 0 },
    { t: 'eli', q: 'Selma möchte ___ sechs Monaten mit dem Studium anfangen.', o: ['in', 'vor', 'seit'], a: 0, ex: 'Futuro, «dentro de seis meses» → in.' },
    { t: 'eli', q: 'Ich habe ___ 2020 ___ 2022 eine Ausbildung gemacht.', o: ['von … bis', 'seit … bis', 'im … im'], a: 0 },
    { t: 'eli', q: '___ der Prüfung habe ich gut gefrühstückt.', o: ['Vor', 'Seit', 'Ab'], a: 0 },
    { t: 'eli', q: '___ 2017 habe ich mein Studium begonnen.', o: ['(nada)', 'Im', 'Am'], a: 0, ex: '«im 2017» está mal: solo el año, o «im Jahr 2017».' },
    { t: 'eli', q: '___ der Nacht schlafe ich.', o: ['In', 'Am', 'Im'], a: 0, ex: 'Excepción: in der Nacht.' },
  ] },
  { id: 'anio', t: 'Años y fechas', s: 'Escríbelos como se dicen', tema: 'anios', n: 8 },
  { id: 'voc', t: 'Vocabulario', s: 'Significados y artículos', tema: 'voc', n: 12, items: [
    { t: 'eli', q: 'Ein Kellner ___ Gäste.', o: ['bedient', 'repariert', 'löst'], a: 0 },
    { t: 'eli', q: 'Eine Sekretärin ___ Termine.', o: ['vereinbart', 'schießt', 'bedient'], a: 0 },
    { t: 'eli', q: 'Ein Informatiker ___ Computerprobleme.', o: ['löst', 'lehrt', 'fährt'], a: 0 },
    { t: 'eli', q: 'Ein Monteur ___ den kaputten Fernseher.', o: ['repariert', 'bedient', 'liest'], a: 0 },
    { t: 'eli', q: 'Ein Koch ___ das Essen ___.', o: ['bereitet … zu', 'löst … ab', 'spielt … an'], a: 0 },
    { t: 'eli', q: 'Im Internet gibt es viele ___.', o: ['Stellenangebote', 'Überstunden', 'Schichten'], a: 0 },
    { t: 'eli', q: 'Man kann zur Agentur für Arbeit, aber auch zu einer ___ gehen.', o: ['Zeitarbeitsfirma', 'Bewerbung', 'Lebenslauf'], a: 0 },
    { t: 'eli', q: 'Auch ein ___ bei einer Firma kann helfen, eine Stelle zu finden.', o: ['Praktikum', 'Arbeitsvertrag', 'Gehalt'], a: 0 },
    { t: 'eli', q: 'Bei einer ___ schickt man das Anschreiben und den Lebenslauf.', o: ['Bewerbung', 'Schicht', 'Lieferung'], a: 0 },
    { t: 'eli', q: 'Frau Schmidt hat den ___ unterschrieben.', o: ['Arbeitsvertrag', 'Feierabend', 'Gabelstapler'], a: 0 },
    { t: 'eli', q: 'Sie muss oft ___ machen: sie arbeitet mehr als 8 Stunden.', o: ['Überstunden', 'Arbeitszeiten', 'Stellenangebote'], a: 0 },
    { t: 'eli', q: 'Früher musste sie ___ arbeiten: mal früh, mal spät.', o: ['Schicht', 'Gehalt', 'Abteilung'], a: 0 },
  ] },
  { id: 'w', t: 'Preguntas W-', s: 'wo, wann, woher, wohin…', tema: 'orden', n: 10, items: [
    { t: 'eli', q: '___ alt sind Sie? — 38.', o: ['Wie', 'Wann', 'Was'], a: 0 },
    { t: 'eli', q: '___ kommen Sie? — Aus Irland.', o: ['Woher', 'Wohin', 'Wo'], a: 0 },
    { t: 'eli', q: '___ haben Sie studiert? — In Dublin.', o: ['Wo', 'Was', 'Wohin'], a: 0 },
    { t: 'eli', q: '___ haben Sie studiert? — Tourismus.', o: ['Was', 'Wo', 'Wie'], a: 0 },
    { t: 'eli', q: '___ haben Sie dieses Studienfach gewählt? — Weil ich in Sprachen immer gut war.', o: ['Warum', 'Wann', 'Woher'], a: 0 },
    { t: 'eli', q: '___ haben Sie Ihr Studium abgeschlossen? — 2015.', o: ['Wann', 'Wo', 'Wie'], a: 0 },
    { t: 'eli', q: '___ arbeiten Sie im Moment? — In einem Lager.', o: ['Wo', 'Wohin', 'Woher'], a: 0 },
    { t: 'eli', q: '___ beginnt Ihre Arbeitszeit? — Um 8.30 Uhr.', o: ['Wann', 'Wo', 'Was'], a: 0 },
    { t: 'eli', q: '___ gehen Sie nach der Arbeit? — Nach Hause.', o: ['Wohin', 'Wo', 'Woher'], a: 0, ex: 'Hacia dónde → wohin. Dónde (sin moverse) → wo. De dónde → woher.' },
    { t: 'eli', q: '___ machen Sie in Ihrer Freizeit? — Ich gehe gern wandern.', o: ['Was', 'Wie', 'Wann'], a: 0 },
    { t: 'eli', q: '___ lange haben Sie bei DHL gearbeitet? — Drei Jahre.', o: ['Wie', 'Wann', 'Was'], a: 0 },
    { t: 'eli', q: 'Wann können Sie anfangen?', o: ['Ich kann sofort anfangen.', 'Ich habe 2022 angefangen.', 'Ich fange Logistik.'], a: 0 },
    { t: 'eli', q: 'Haben Sie Berufserfahrung?', o: ['Ja, ich habe ein Praktikum bei DHL gemacht.', 'Ja, ich bin Berufserfahrung.', 'Ja, ich habe 22 Jahre.'], a: 0 },
    { t: 'eli', q: 'Welche Sprachen sprechen Sie?', o: ['Spanisch und Katalanisch sind meine Muttersprachen.', 'Ich spreche in Barcelona.', 'Ich habe Sprachen gesprochen.'], a: 0 },
    { t: 'eli', q: 'Was sind Ihre Stärken?', o: ['Ich bin teamfähig und pünktlich.', 'Ich habe stark gearbeitet.', 'Meine Stärken sind Fußball.'], a: 0 },
  ] },
  { id: 'lv', t: 'Texto de examen: Lebenslauf', s: '20 huecos, como en clase', tema: 'oro', n: 22, orden: true, items: [
    { t: 'esc', q: 'Von 2020 bis 2022 ___ ich eine Ausbildung im Bereich Logistik ___. <small>(machen)</small>', a: ['habe gemacht'] },
    { t: 'esc', q: 'Die Schule ___ interessant, … <small>(sein)</small>', a: ['war'] },
    { t: 'esc', q: '…, aber wir ___ viele Prüfungen. <small>(haben)</small>', a: ['hatten'] },
    { t: 'esc', q: 'Im Jahr 2022 ___ ich ein Praktikum bei einer Logistikfirma in München ___. <small>(machen)</small>', a: ['habe gemacht'] },
    { t: 'esc', q: 'Dort ___ ich viel im Lager ___. <small>(arbeiten)</small>', a: ['habe gearbeitet'] },
    { t: 'esc', q: 'Ich habe Pakete ___ und die Ware kontrolliert. <small>(verpacken)</small>', a: ['verpackt'] },
    { t: 'esc', q: 'Ich habe Pakete verpackt und die Ware ___. <small>(kontrollieren)</small>', a: ['kontrolliert'] },
    { t: 'esc', q: 'Die Arbeit ___ manchmal schwer … <small>(sein)</small>', a: ['war'] },
    { t: 'esc', q: '… und ich ___ oft früh aufstehen. <small>(müssen)</small>', a: ['musste'] },
    { t: 'esc', q: 'Aber meine Kollegen ___ sehr nett. <small>(sein)</small>', a: ['waren'] },
    { t: 'esc', q: '2023 ___ ich als Lagerist bei einer kleinen Firma ___. <small>(arbeiten)</small>', a: ['habe gearbeitet'] },
    { t: 'esc', q: 'In diesem Job ___ ich den Computer ___. <small>(benutzen)</small>', a: ['habe benutzt'] },
    { t: 'esc', q: '… und Lieferscheine ___. <small>(schreiben)</small>', a: ['geschrieben'] },
    { t: 'esc', q: 'Ich ___ aber noch nicht mit den Kunden telefonieren. <small>(dürfen)</small>', a: ['durfte'] },
    { t: 'esc', q: 'Seit 2024 ___ ich bei einer großen Transportfirma. <small>(arbeiten)</small>', a: ['arbeite'], ex: 'seit + presente: arbeite.' },
    { t: 'esc', q: 'Mein Job ___ jetzt super … <small>(sein)</small>', a: ['ist'], ex: 'Ahora → presente.' },
    { t: 'esc', q: '… und ich ___ mehr Geld. <small>(haben)</small>', a: ['habe'] },
    { t: 'esc', q: 'Heute ___ ich im Büro und im Lager. <small>(arbeiten)</small>', a: ['arbeite'] },
    { t: 'esc', q: 'Ich ___ die Lieferungen … <small>(organisieren)</small>', a: ['organisiere'] },
    { t: 'esc', q: '… und ___ E-Mails an Kunden. <small>(schreiben)</small>', a: ['schreibe'] },
    { t: 'esc', q: 'Für meine Arbeit ___ ich gut Englisch sprechen. <small>(müssen)</small>', a: ['muss'] },
    { t: 'esc', q: 'Ich ___ auch schon gut mit dem Computer arbeiten. <small>(können)</small>', a: ['kann'] },
    { t: 'esc', q: 'In der Zukunft ___ ich Teamleiter werden. <small>(wollen)</small>', a: ['will', 'möchte'] },
  ] },
  { id: 'les', t: 'Lesen (tipo Goethe)', s: 'Mensajes, anuncios y carteles', tema: 'examen', n: 21, orden: true, items: [
    { t: 'eli', ctx: 'msj1', q: 'Samira kommt um 14.10 Uhr an.', o: ['Richtig', 'Falsch'], a: 1, ex: 'Llega a las 14.40.' },
    { t: 'eli', ctx: 'msj1', q: 'Jonas soll im Café warten.', o: ['Richtig', 'Falsch'], a: 0 },
    { t: 'eli', ctx: 'msj1', q: 'Das Café liegt neben der Information.', o: ['Richtig', 'Falsch'], a: 0 },
    { t: 'eli', ctx: 'msj2', q: 'Pauls Kurs beginnt am Dienstag.', o: ['Richtig', 'Falsch'], a: 1, ex: 'No el martes, sino el miércoles.' },
    { t: 'eli', ctx: 'msj2', q: 'Paul braucht das Buch am Mittwoch.', o: ['Richtig', 'Falsch'], a: 0 },
    { t: 'eli', q: 'Sie möchten am Sonntag vor 9 Uhr Brot kaufen.', o: ['A: Bäckerei Korn, So 8–12 Uhr', 'B: Café Stern, So 10–18 Uhr'], a: 0 },
    { t: 'eli', q: 'Sie suchen einen günstigen Deutschkurs am Abend.', o: ['A: Intensivkurs, Mo–Fr 9–13 Uhr, 240 €', 'B: Abendkurs, Di/Do 18–20 Uhr, 120 €'], a: 1 },
    { t: 'eli', q: 'Sie möchten heute ein Fahrrad reparieren lassen.', o: ['A: RadFix, heute geschlossen', 'B: Fahrrad Meier, heute bis 19 Uhr'], a: 1 },
    { t: 'eli', q: 'Sie brauchen ein Einzelzimmer für eine Nacht.', o: ['A: Pension am Markt, Einzelzimmer ab 49 €', 'B: Hostel West, nur Mehrbettzimmer'], a: 0 },
    { t: 'eli', q: 'Sie wollen mit Karte bezahlen.', o: ['A: Marktstand Kaya, nur Barzahlung', 'B: City-Markt, EC- und Kreditkarten'], a: 1 },
    { t: 'eli', q: '„Wegen Bauarbeiten fährt der Bus heute ab Rathaus.“ Wo fährt der Bus ab?', o: ['Bahnhof', 'Rathaus', 'Universität'], a: 1 },
    { t: 'eli', q: '„Bitte Tür geschlossen halten.“ Was sollen Sie tun?', o: ['Tür öffnen', 'Tür schließen', 'klingeln'], a: 1 },
    { t: 'eli', q: '„Praxis Dr. König: Freitag keine Sprechstunde.“ Wann ist die Praxis geschlossen?', o: ['Donnerstag', 'Freitag', 'Samstag'], a: 1 },
    { t: 'eli', q: '„Bibliothek: Essen und Getränke nicht erlaubt.“ Was dürfen Sie hier nicht?', o: ['lesen', 'lernen', 'essen'], a: 2 },
    { t: 'eli', q: '„Aufzug außer Betrieb. Bitte Treppe benutzen.“ Was funktioniert nicht?', o: ['Treppe', 'Aufzug', 'Licht'], a: 1 },
    { t: 'eli', ctx: 'max', q: 'Max braucht für die Arbeit …', o: ['einen Computer.', 'ein Smartphone.', 'ein Büro.'], a: 1 },
    { t: 'eli', ctx: 'max', q: 'Der Chef von Max …', o: ['fährt mit dem Fahrrad.', 'kontrolliert das Fahrrad.', 'organisiert und plant die Arbeit.'], a: 2 },
    { t: 'eli', ctx: 'max', q: 'Max fährt zu Büros und …', o: ['holt Briefe und Pakete ab.', 'geht jeden Tag ins Fitness-Studio.', 'telefoniert mit den Leuten.'], a: 0 },
    { t: 'eli', ctx: 'max', q: 'Max transportiert die Briefe und Pakete …', o: ['in einer Tasche.', 'auf seinem Rücken.', 'im Auto.'], a: 1 },
    { t: 'eli', ctx: 'max', q: 'In der Stadt …', o: ['stehen Autos oft im Stau.', 'sind Autos sehr schnell.', 'müssen Fahrräder lange warten.'], a: 0 },
    { t: 'eli', ctx: 'max', q: 'Die Leute …', o: ['sind immer nett.', 'zahlen viel Geld.', 'haben nicht viel Zeit.'], a: 2 },
  ] },
];

const TEXTOS = {
  msj1: 'Hallo Jonas, mein Zug hat Verspätung. Ich komme nicht um 14.10 Uhr, sondern erst um 14.40 Uhr. Warte bitte nicht an Gleis 5. Wir treffen uns im Café neben der Information. Bis gleich! Samira',
  msj2: 'Liebe Mia, mein Kochkurs beginnt nicht am Dienstag, sondern am Mittwoch um 18 Uhr. Kannst du mir dein italienisches Kochbuch am Mittwochmorgen bringen? Danke! Paul',
  max: 'Ich heiße Max. Ich lebe in Bonn. Ich arbeite seit drei Jahren in meinem Beruf. Ich sitze nicht im Büro. Ich brauche keinen Computer. Ich brauche nur mein Smartphone und mein Fahrrad. Ich hole Briefe oder Pakete in Büros ab. Dann bringe ich die Briefe oder Pakete zu anderen Büros. Ich transportiere alles auf meinem Rücken. Ich fahre nur in der Stadt. In der Stadt ist man mit dem Fahrrad sehr schnell. Autos stehen da oft im Stau. Ich muss schnell sein, denn die Leute haben keine Zeit. Mein Chef plant meinen Arbeitstag. Er telefoniert und organisiert alles, auch meine Wege.',
};

// ---------- ENTREVISTA ----------
const TAREAS = [
  ['die Ware kontrolliert', 'die Ware kontrollieren', 'controlar la mercancía'],
  ['Pakete verpackt', 'Pakete verpacken', 'embalar paquetes'],
  ['Lieferscheine geschrieben', 'Lieferscheine schreiben', 'hacer albaranes'],
  ['den Gabelstapler gefahren', 'den Gabelstapler fahren', 'llevar la carretilla'],
  ['Lieferungen geplant', 'Lieferungen planen', 'planificar entregas'],
  ['Transporte organisiert', 'Transporte organisieren', 'organizar transportes'],
  ['E-Mails an Kunden geschrieben', 'E-Mails an Kunden schreiben', 'escribir e-mails a clientes'],
  ['mit Kunden telefoniert', 'mit Kunden telefonieren', 'hablar por teléfono con clientes'],
  ['Bestellungen vorbereitet', 'Bestellungen vorbereiten', 'preparar pedidos'],
  ['Daten in SAP eingegeben', 'Daten in SAP eingeben', 'meter datos en SAP'],
  ['Pakete etikettiert', 'Pakete etikettieren', 'etiquetar paquetes'],
  ['die Ware sortiert', 'die Ware sortieren', 'ordenar la mercancía'],
  ['Lkws beladen und entladen', 'Lkws beladen und entladen', 'cargar y descargar camiones'],
  ['Zolldokumente geprüft', 'Zolldokumente prüfen', 'revisar documentos de aduana'],
];
const HOBBYS = [
  ['spiele ich gern Fußball', 'Ich spiele auch gern Fußball', 'fútbol', 'Fußball'], ['gehe ich gern ins Fitnessstudio', 'Ich gehe auch gern ins Fitnessstudio', 'gimnasio', 'Fitnessstudio'],
  ['höre ich gern Musik', 'Ich höre auch gern Musik', 'música', 'Musik'], ['reise ich gern', 'Ich reise auch gern', 'viajar', 'Reisen'],
  ['wandere ich gern', 'Ich wandere auch gern', 'senderismo', 'Wandern'], ['fahre ich gern Rad', 'Ich fahre auch gern Rad', 'bici', 'Radfahren'],
  ['treffe ich gern Freunde', 'Ich treffe auch gern Freunde', 'quedar con amigos', 'Freunde treffen'], ['lese ich gern', 'Ich lese auch gern', 'leer', 'Lesen'],
  ['koche ich gern', 'Ich koche auch gern', 'cocinar', 'Kochen'], ['spiele ich gern Tennis', 'Ich spiele auch gern Tennis', 'tenis', 'Tennis'],
];
const STARKEN = ['teamfähig', 'pünktlich', 'flexibel', 'fleißig', 'zuverlässig', 'motiviert', 'organisiert', 'freundlich', 'ehrlich'];
const SCHWACHEN = [['Manchmal bin ich zu nervös.', 'a veces soy demasiado nervioso'], ['Manchmal bin ich zu ordentlich.', 'a veces soy demasiado ordenado'], ['Manchmal bin ich ein bisschen ungeduldig.', 'a veces soy algo impaciente']];
const MESES = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

const PERFIL0 = {
  nombre: '', dia: '', mes: '', anio: 2004, nace: 'Barcelona', vive: 'Barcelona', madre: 'Spanisch und Katalanisch',
  colIni: 2016, colFin: 2022, fach: 'Logistik', uni: 'EUM', uniIni: 2022, uniFin: '',
  firma: 'DHL', prAnio: 2025, prMeses: 3, tareas: [0, 1, 3, 10], trabajo: '', trabajoFirma: '', trabajoDesde: '',
  extra: 'In der Schule habe ich Englisch gelernt. An der Universität lerne ich Deutsch.',
  hobbys: [0, 2], starken: [0, 1, 2], schwache: 0, inicio: 'sofort',
};

// ---------- ESCRIBE: Minitexte ----------
const MINI = [
  { t: 'Invitación de Herr Lehmann', en: 'Der Vater von deinem Freund, Herr Lehmann, organisiert am Sonntag eine Fahrradtour und will dich einladen. Schreib eine E-Mail an Herrn Lehmann.',
    p: ['Bedanke dich und akzeptiere die Einladung.', 'Treffpunkt?', 'Uhrzeit für die Abfahrt?'],
    m: 'Lieber Herr Lehmann,\nvielen Dank für die Einladung zur Fahrradtour am Sonntag. Ich komme gern! Wo treffen wir uns? Um wie viel Uhr fahren wir los?\nViele Grüße\n[Name]' },
  { t: 'Responder a Michael', en: 'Michael fragt: Wie war dein Sommer? Er macht eine Party und lädt dich ein. Antworte ihm.',
    p: ['Erzähl von deinem Sommer (Perfekt).', 'Bedanke dich für die Einladung.', 'Sag, dass du gern kommst.'],
    m: 'Hallo Michael,\ndanke für deine E-Mail! Mein Sommer war super: Ich bin nach Italien gefahren und habe viel gesehen. Danke für die Einladung, ich komme gern!\nBis bald\n[Name]' },
  { t: 'No puedes ir a clase', en: 'Du kannst morgen nicht zum Deutschkurs kommen. Schreib eine Nachricht an deine Lehrerin, Frau Weber.',
    p: ['Entschuldige dich.', 'Warum kannst du nicht kommen?', 'Frag nach den Hausaufgaben.'],
    m: 'Liebe Frau Weber,\nentschuldigen Sie, ich kann morgen leider nicht zum Deutschkurs kommen, denn ich bin krank. Welche Hausaufgaben haben wir?\nViele Grüße\n[Name]' },
  { t: 'Fiesta de un compañero', en: 'Dein Kollege Tom macht am Freitag eine Party. Du kannst nicht kommen. Schreib Tom eine Nachricht.',
    p: ['Bedanke dich für die Einladung.', 'Warum kannst du nicht kommen?', 'Mach einen Vorschlag für ein anderes Treffen.'],
    m: 'Lieber Tom,\ndanke für die Einladung zu deiner Party am Freitag! Leider kann ich nicht kommen, denn ich muss arbeiten. Wollen wir am Samstag einen Kaffee trinken?\nViele Grüße\n[Name]' },
  { t: 'Tus prácticas', en: 'Du hast ein Praktikum bei einer Logistikfirma gemacht. Schreib deiner Freundin Anna.',
    p: ['Wo hast du das Praktikum gemacht?', 'Was hast du dort gemacht?', 'Wie war es?'],
    m: 'Liebe Anna,\nich habe ein Praktikum bei DHL in Barcelona gemacht. Ich habe die Ware kontrolliert und Pakete verpackt. Die Arbeit war interessant, aber anstrengend.\nLiebe Grüße\n[Name]' },
];
const FRASES_MINI = [
  ['Saludo', 'Liebe Anna, · Lieber Tom, · Hallo Michael, · Lieber Herr Lehmann, · Liebe Frau Weber,'],
  ['Dar las gracias', 'Vielen Dank für die Einladung! · Danke für deine E-Mail!'],
  ['Decir que sí', 'Ich komme gern! · Das ist eine tolle Idee!'],
  ['Decir que no', 'Leider kann ich nicht kommen, denn ich muss arbeiten.'],
  ['Preguntar', 'Wo treffen wir uns? · Um wie viel Uhr …? · Was soll ich mitbringen? · Wann …?'],
  ['Proponer', 'Wollen wir am Samstag … ? · Hast du am Montag Zeit?'],
  ['Despedida', 'Viele Grüße · Liebe Grüße · Bis bald!'],
];
