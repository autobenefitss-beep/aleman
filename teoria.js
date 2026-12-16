// Examen 2 de alemán (16/12/2026): teoría, verbos y vocabulario nuevo. Lo demás: base.js (revisado en diciembre) y ejercicios.js
'use strict';

const TEMAS = [
  { id: 'oro', t: 'El pasado en 2 minutos', s: 'Lo más importante del examen', set: 'aux', html: `
<p>En alemán hay dos pasados. En tu examen se reparten así:</p>
<div class="dos"><div><b>war · hatte · musste</b><br>Solo con <i>sein, haben</i> y los modales<br><span class="de">Ich <b>war</b> Student. Ich <b>hatte</b> viel Arbeit. Ich <b>musste</b> lernen.</span></div>
<div><b>hat / ist + participio</b><br>Con todos los demás verbos<br><span class="de">Sie <b>hat</b> Englisch <b>gelernt</b>. Er <b>ist</b> nach Berlin <b>gefahren</b>.</span></div></div>
<p>El auxiliar (<b>hat / ist</b>) va en la <b>posición 2</b> y el participio, <b>al final</b>.</p>
<h3>¿hat o ist?</h3>
<ul class="lista"><li><b>Casi todo con hat:</b> <span class="de">hat gemacht, hat gelernt, hat besucht, hat gearbeitet</span></li>
<li><b>Con ist, si te mueves de sitio:</b> <span class="de">ist gefahren, ist gegangen, ist gekommen, ist umgezogen</span></li>
<li><b>Con ist, si cambias de estado:</b> <span class="de">ist geboren, ist aufgestanden</span> (nacer es <i>geboren werden</i>)</li>
<li><b>Y una que hay que saberse:</b> <span class="de">ist geblieben</span> (se quedó)</li></ul>
<div class="truco"><b>Truco:</b> pregúntate «¿he cambiado de sitio o de estado?». Si es que sí, casi siempre <b>ist</b>. Si no, <b>hat</b>. Lo más seguro es aprender cada verbo ya con su auxiliar.</div>
<table class="conj"><tr><th></th><th>haben</th><th>sein</th></tr><tr><td>ich</td><td>habe</td><td>bin</td></tr><tr><td>du</td><td>hast</td><td>bist</td></tr><tr><td>er / sie</td><td>hat</td><td>ist</td></tr><tr><td>wir</td><td>haben</td><td>sind</td></tr><tr><td>ihr</td><td>habt</td><td>seid</td></tr><tr><td>sie / Sie</td><td>haben</td><td>sind</td></tr></table>` },

  { id: 'partizip', t: 'Cómo se hace el participio', s: 'ge-…-t · ge-…-en · sin ge', set: 'part', html: `
<table class="reglas">
<tr><td><b>Regular</b><br>ge + raíz + t</td><td class="de">machen → <b>ge</b>mach<b>t</b><br>lernen → <b>ge</b>lern<b>t</b><br>arbeiten → gearbeit<b>e</b>t</td></tr>
<tr><td><b>Irregular</b><br>ge + raíz + en</td><td class="de">fahren → <b>ge</b>fahr<b>en</b><br>schreiben → geschrieben</td></tr>
<tr><td><b>Separable</b><br>el ge va en medio</td><td class="de">umziehen → um<b>ge</b>zogen<br>abschließen → ab<b>ge</b>schlossen<br>kennenlernen → kennen<b>ge</b>lernt</td></tr>
<tr><td><b>-ieren</b><br>sin ge</td><td class="de">studieren → studiert<br>promovieren → promoviert</td></tr>
<tr><td><b>be- ver- er- ent- emp- zer-</b><br>sin ge</td><td class="de">besuchen → besucht<br>bekommen → bekommen</td></tr></table>
<div class="truco"><b>Truco:</b> nunca escribas <s>gestudiert</s> ni <s>gebesucht</s>. Son los dos errores más típicos en un Lebenslauf.</div>
<h3>Irregulares por grupos</h3><div id="tablaIrr"></div>` },

  { id: 'prateritum', t: 'war y hatte', s: 'sein y haben en pasado', set: 'prat', html: `
<table class="conj"><tr><th></th><th>sein → war</th><th>haben → hatte</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td></tr><tr><td>du</td><td>warst</td><td>hattest</td></tr><tr><td>er / sie</td><td>war</td><td>hatte</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td></tr><tr><td>ihr</td><td>wart</td><td>hattet</td></tr><tr><td>sie / Sie</td><td>waren</td><td>hatten</td></tr></table>
<p class="ej"><span class="de">Von 2000 bis 2005 <b>war</b> sie Studentin.</span><br>De 2000 a 2005 fue estudiante.</p>
<p class="ej"><span class="de">Sie <b>hatte</b> viele Unterrichtsstunden in Französisch.</span><br>Tenía muchas clases de francés.</p>
<p>También: <b>es gibt → es gab</b> (hay → había).</p>
<div class="truco"><b>Truco:</b> <b>ich</b> y <b>er/sie</b> son siempre iguales y sin terminación: <span class="de">ich war, er war</span>.</div>` },

  { id: 'modal', t: 'Verbos modales', s: 'Presente y pasado', set: 'mod', html: `
<p>El modal se conjuga en <b>posición 2</b> y el otro verbo va <b>al final, en infinitivo</b>:</p>
<p class="ej"><span class="de">Ich <b>muss</b> heute <b>lernen</b>.</span> Hoy tengo que estudiar.<br><span class="de">Ich <b>musste</b> gestern <b>lernen</b>.</span> Ayer tuve que estudiar.</p>
<p><b>können</b> poder, saber · <b>müssen</b> tener que · <b>wollen</b> querer · <b>dürfen</b> tener permiso · <b>sollen</b> deber</p>
<h3>Presente</h3><div class="ancha"><table class="conj mini"><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td></tr><tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td></tr>
<tr><td>er/sie</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td></tr><tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td><td>sollt</td></tr><tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td></tr></table></div>
<h3>Pasado</h3><div class="ancha"><table class="conj mini"><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th></tr>
<tr><td>ich</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td><td>sollte</td></tr><tr><td>du</td><td>konntest</td><td>musstest</td><td>wolltest</td><td>durftest</td><td>solltest</td></tr>
<tr><td>er/sie</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td><td>sollte</td></tr><tr><td>wir</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td><td>sollten</td></tr>
<tr><td>ihr</td><td>konntet</td><td>musstet</td><td>wolltet</td><td>durftet</td><td>solltet</td></tr><tr><td>sie/Sie</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td><td>sollten</td></tr></table></div>
<div class="truco"><b>Truco:</b> en pasado <b>desaparece la diéresis</b> y se añade <b>-te</b>: können → k<b>o</b>nnte, müssen → m<b>u</b>sste, dürfen → d<b>u</b>rfte.</div>
<p><b>möchte</b> (querría): <span class="de">ich möchte, du möchtest, er möchte, wir möchten</span>. Para decir «quería», usa <b>wollte</b>.</p>` },

  { id: 'pasos', t: 'De presente a pasado', s: 'Receta en 3 pasos', set: 'pp2', html: `
<ol><li><b>Mira el verbo.</b> ¿Es <i>sein, haben</i> o un modal? Cámbialo por <b>war, hatte, musste…</b> y ya está.</li>
<li><b>¿Es otro verbo?</b> Pon <b>hat</b> o <b>ist</b> (conjugado) donde estaba el verbo.</li><li>Manda el <b>participio al final</b>.</li></ol>
<table class="reglas"><tr><th>Presente</th><th>Pasado</th></tr>
<tr><td class="de">Ich <b>bin</b> müde.</td><td class="de">Ich <b>war</b> müde.</td></tr>
<tr><td class="de">Er <b>muss</b> arbeiten.</td><td class="de">Er <b>musste</b> arbeiten.</td></tr>
<tr><td class="de">Luisa <b>lernt</b> Englisch.</td><td class="de">Luisa <b>hat</b> Englisch <b>gelernt</b>.</td></tr>
<tr><td class="de">Wir <b>fahren</b> nach Köln.</td><td class="de">Wir <b>sind</b> nach Köln <b>gefahren</b>.</td></tr>
<tr><td class="de">Sie <b>zieht</b> nach Bonn <b>um</b>.</td><td class="de">Sie <b>ist</b> nach Bonn <b>umgezogen</b>.</td></tr></table>
<div class="truco"><b>Ojo con los separables:</b> en presente el verbo se parte (<span class="de">zieht … um</span>); en pasado se vuelve a juntar (<span class="de">umgezogen</span>).</div>` },

  { id: 'orden', t: 'Ordenar la frase', s: 'El verbo, siempre el segundo', set: 'ord2', html: `
<table class="pos"><tr><th>1</th><th>2</th><th>…</th><th>final</th></tr>
<tr><td>Sie</td><td><b>hat</b></td><td>die Grundschule</td><td><b>besucht</b>.</td></tr>
<tr><td>Von 1988 bis 1992</td><td><b>hat</b></td><td>sie die Grundschule</td><td><b>besucht</b>.</td></tr>
<tr><td>Seit 2009</td><td><b>arbeitet</b></td><td>sie in Frankfurt.</td><td></td></tr>
<tr><td>Ich</td><td><b>wollte</b></td><td>in Berlin</td><td><b>studieren</b>.</td></tr></table>
<div class="truco"><b>Truco:</b> si empiezas por el tiempo (<i>Seit 2009, Nach dem Studium</i>), el sujeto se va <b>detrás del verbo</b>: <span class="de">Seit 2009 <b>arbeitet sie</b>…</span></div>
<p><b>Dentro de la frase</b>, el orden más frecuente es <b>cuándo → cómo → dónde</b>: <span class="de">Ich bin gestern mit dem Zug nach Hamburg gefahren.</span></p>
<p><b>Preguntas:</b> con W- el verbo sigue segundo (<span class="de">Wann <b>ist</b> sie geboren?</span>). Si es de sí o no, va primero (<span class="de"><b>Hat</b> sie studiert?</span>).</p>` },

  { id: 'prep', t: 'am, im, um, bis, seit…', s: 'Preposiciones de tiempo', set: 'prep', html: `
<table class="reglas">
<tr><td class="de"><b>um</b></td><td>la hora: <span class="de">um 9 Uhr</span></td></tr>
<tr><td class="de"><b>am</b></td><td>días, fechas y partes del día: <span class="de">am Montag, am 14.03.1981, am Abend, am Wochenende</span><br><small>Excepción: <span class="de">in der Nacht</span></small></td></tr>
<tr><td class="de"><b>im</b></td><td>meses, estaciones y «im Jahr»: <span class="de">im Juni, im Sommer, im Jahr 2005</span></td></tr>
<tr><td class="de"><b>von … bis</b></td><td>de … a: <span class="de">von 1988 bis 1992, von Montag bis Freitag</span></td></tr>
<tr><td class="de"><b>bis</b></td><td>hasta: <span class="de">bis 2000, bis 18 Uhr, bis Freitag</span></td></tr>
<tr><td class="de"><b>seit</b></td><td>desde (y todavía sigue). <b>Verbo en presente:</b> <span class="de">Seit 2009 arbeitet sie hier.</span></td></tr>
<tr><td class="de"><b>vor</b></td><td>hace / antes de: <span class="de">vor zwei Jahren, vor der Prüfung</span></td></tr>
<tr><td class="de"><b>nach</b></td><td>después de: <span class="de">nach der Grundschule, nach dem Studium</span></td></tr>
<tr><td class="de"><b>ab</b></td><td>a partir de: <span class="de">ab September</span></td></tr>
<tr><td class="de"><b>in</b></td><td>dentro de: <span class="de">in sechs Monaten</span></td></tr></table>
<div class="truco"><b>Truco:</b> de lo más pequeño a lo más grande: <b>um</b> la hora, <b>am</b> el día, <b>im</b> el mes.</div>
<div class="truco"><b>Error típico:</b> <s>im 2005</s>. El año va <b>solo</b> (<span class="de">2005 hat sie…</span>) o con <b>im Jahr</b> (<span class="de">im Jahr 2005 hat sie…</span>).</div>` },

  { id: 'kon', t: 'denn, oder, aber, und, sondern', s: 'Unir frases', set: 'kon2', html: `
<table class="reglas"><tr><td class="de"><b>und</b></td><td>y<br><span class="de">Sie spricht Englisch <b>und</b> Spanisch.</span></td></tr>
<tr><td class="de"><b>oder</b></td><td>o<br><span class="de">Kommst du heute <b>oder</b> morgen?</span></td></tr>
<tr><td class="de"><b>aber</b></td><td>pero<br><span class="de">Die Arbeit war schwer, <b>aber</b> ich habe viel gelernt.</span></td></tr>
<tr><td class="de"><b>denn</b></td><td>porque<br><span class="de">Ich lerne, <b>denn</b> ich habe eine Prüfung.</span></td></tr>
<tr><td class="de"><b>sondern</b></td><td>sino (después de <i>nicht</i> o <i>kein</i>)<br><span class="de">Sie arbeitet nicht in München, <b>sondern</b> in Frankfurt.</span></td></tr></table>
<div class="truco"><b>Lo mejor:</b> estas cinco <b>no cambian el orden</b>. Detrás va sujeto + verbo, como siempre: <span class="de">…, denn <b>ich habe</b>…</span></div>
<p>Con coma delante: <b>aber, denn, sondern</b>.</p>
<h3>Las que sí cambian el orden</h3><p><b>deshalb</b> (por eso) y <b>trotzdem</b> (aun así) llevan el verbo justo detrás: <span class="de">Ich habe eine Prüfung, <b>deshalb lerne ich</b>.</span></p>` },

  { id: 'cvtexto', t: 'Escritura 1: del CV al texto', s: 'Las frases que siempre sirven', set: 'cvf', html: `
<p>Te dan un Lebenslauf y escribes un texto. Aprende estos moldes y cambia solo los datos:</p>
<table class="reglas moldes">
<tr><td>Nacimiento</td><td class="de">Anna <b>ist am</b> 05.06.1996 <b>in</b> Köln <b>geboren</b>.</td></tr>
<tr><td>Escuela</td><td class="de"><b>Von</b> 2002 <b>bis</b> 2006 <b>hat sie</b> die Grundschule <b>besucht</b>.</td></tr>
<tr><td>Carrera</td><td class="de"><b>Von</b> 2014 <b>bis</b> 2018 <b>hat sie</b> Logistik <b>studiert</b>.</td></tr>
<tr><td>Formación</td><td class="de">Er <b>hat</b> eine Ausbildung als Koch <b>gemacht</b>.</td></tr>
<tr><td>Prácticas</td><td class="de">2017 <b>hat sie</b> ein Praktikum bei DHL <b>gemacht</b>.</td></tr>
<tr><td>Mudanza</td><td class="de">2016 <b>ist er</b> nach München <b>umgezogen</b>.</td></tr>
<tr><td>Trabajo pasado</td><td class="de"><b>Von</b> 2010 <b>bis</b> 2016 <b>hat er</b> als Lagerist <b>gearbeitet</b>.</td></tr>
<tr><td>Trabajo de ahora</td><td class="de"><b>Seit</b> 2019 <b>arbeitet sie</b> als Lagerleiterin.</td></tr>
<tr><td>Familia</td><td class="de">Er <b>ist</b> verheiratet und <b>hat</b> zwei Kinder.</td></tr>
<tr><td>Idiomas</td><td class="de">Sie <b>spricht</b> sehr gut Englisch.</td></tr>
<tr><td>Aficiones</td><td class="de"><b>Ihre</b> Hobbys <b>sind</b> Schwimmen und Lesen.</td></tr></table>
<div class="truco"><b>Sus aficiones:</b> de ella, <b>ihre</b> Hobbys; de él, <b>seine</b> Hobbys; las mías, <b>meine</b> Hobbys.</div>
<div class="truco"><b>Antes de entregar, revisa:</b> ¿verbo en segundo lugar? ¿participio al final? ¿<b>ist</b> geboren e <b>ist</b> umgezogen? ¿<b>seit</b> con presente?</div>` },

  { id: 'textotabla', t: 'Escritura 2: del texto a la tabla', s: 'Qué te piden en cada casilla', html: `
<p>Te dan un texto y rellenas una ficha. Aquí no hacen falta frases enteras: con el <b>dato</b> basta.</p>
<table class="reglas"><tr><th>En la ficha pone</th><th>Busca en el texto</th></tr>
<tr><td class="de"><b>Geburtsdatum</b><br><small>fecha de nacimiento</small></td><td class="de">ist <b>am</b> … geboren</td></tr>
<tr><td class="de"><b>Geburtsort</b><br><small>lugar de nacimiento</small></td><td class="de">ist … <b>in</b> … geboren</td></tr>
<tr><td class="de"><b>Anschrift (Adresse)</b><br><small>dirección</small></td><td class="de">wohnt in der …straße</td></tr>
<tr><td class="de"><b>Familienstand</b><br><small>estado civil</small></td><td class="de">ledig, verheiratet, geschieden</td></tr>
<tr><td class="de"><b>Schulbildung</b><br><small>estudios escolares</small></td><td class="de">Grundschule, Gymnasium, Abitur</td></tr>
<tr><td class="de"><b>Studium / Berufsausbildung</b><br><small>carrera / FP</small></td><td class="de">hat … studiert, hat eine Ausbildung gemacht</td></tr>
<tr><td class="de"><b>Berufserfahrung</b><br><small>experiencia laboral</small></td><td class="de">hat … gearbeitet, arbeitet seit, Praktikum</td></tr>
<tr><td class="de"><b>EDV-Kenntnisse</b><br><small>informática</small></td><td class="de">Excel, SAP, Computer</td></tr>
<tr><td class="de"><b>Fremdsprachen</b><br><small>idiomas extranjeros</small></td><td class="de">spricht …</td></tr>
<tr><td class="de"><b>Besondere Kenntnisse</b><br><small>otros conocimientos</small></td><td class="de">Führerschein…</td></tr>
<tr><td class="de"><b>Datum und Unterschrift</b><br><small>fecha y firma</small></td><td>la fecha de hoy y la firma</td></tr></table>
<h3>Si la tabla trae preguntas</h3>
<ul class="lista"><li><span class="de"><b>Wann</b></span> cuándo · <span class="de"><b>Wo</b></span> dónde · <span class="de"><b>Woher</b></span> de dónde</li><li><span class="de"><b>Was</b></span> qué · <span class="de"><b>Wie lange</b></span> cuánto tiempo · <span class="de"><b>Seit wann</b></span> desde cuándo</li><li><span class="de"><b>Welche</b> Sprachen</span> qué idiomas · <span class="de"><b>Als was</b></span> de qué (trabaja)</li></ul>` },

  { id: 'anios', t: 'Años, fechas y horas', s: 'Para la escucha', set: 'anio', html: `
<ul class="lista"><li><b>1981</b> = <span class="de">neunzehnhunderteinundachtzig</span></li><li><b>2005</b> = <span class="de">zweitausendfünf</span></li><li><b>25</b> = <span class="de">fünf<b>und</b>zwanzig</span>: primero la unidad</li></ul>
<p><b>Fechas:</b> <span class="de">am 14. März = am vierzehnten März</span></p>
<p><b>Horas:</b> <span class="de"><b>halb</b> zehn</span> = las <b>9:30</b> · <span class="de">Viertel <b>vor</b> acht</span> = 7:45 · <span class="de">Viertel <b>nach</b> acht</span> = 8:15</p>
<div class="truco"><b>Trampa típica:</b> <span class="de">halb zehn</span> no son las diez y media, son las <b>nueve y media</b>.</div>` },
];

// ---------- VERBOS: infinitivo, 3.ª persona presente, pasado, español ----------
const VERBOS = [
  ['De un Lebenslauf', [['geboren', '–', 'ist geboren', 'nacer'], ['besuchen', 'besucht', 'hat besucht', 'ir a (una escuela), visitar'], ['lernen', 'lernt', 'hat gelernt', 'aprender, estudiar'], ['studieren', 'studiert', 'hat studiert', 'estudiar una carrera'], ['machen', 'macht', 'hat gemacht', 'hacer'],
    ['abschließen', 'schließt … ab', 'hat abgeschlossen', 'terminar (estudios)'], ['umziehen', 'zieht … um', 'ist umgezogen', 'mudarse'], ['arbeiten', 'arbeitet', 'hat gearbeitet', 'trabajar'], ['mitarbeiten', 'arbeitet … mit', 'hat mitgearbeitet', 'colaborar'], ['kennenlernen', 'lernt … kennen', 'hat kennengelernt', 'conocer'],
    ['promovieren', 'promoviert', 'hat promoviert', 'hacer el doctorado'], ['bekommen', 'bekommt', 'hat bekommen', 'recibir, conseguir'], ['sammeln', 'sammelt', 'hat gesammelt', 'reunir (experiencia)'], ['heiraten', 'heiratet', 'hat geheiratet', 'casarse'], ['wohnen', 'wohnt', 'hat gewohnt', 'vivir (en un sitio)']]],
  ['Con ist', [['fahren', 'fährt', 'ist gefahren', 'ir (en vehículo)'], ['gehen', 'geht', 'ist gegangen', 'ir (a pie)'], ['kommen', 'kommt', 'ist gekommen', 'venir'], ['fliegen', 'fliegt', 'ist geflogen', 'volar'], ['reisen', 'reist', 'ist gereist', 'viajar'], ['bleiben', 'bleibt', 'ist geblieben', 'quedarse'], ['aufstehen', 'steht … auf', 'ist aufgestanden', 'levantarse']]],
  ['Regulares', [['kaufen', 'kauft', 'hat gekauft', 'comprar'], ['spielen', 'spielt', 'hat gespielt', 'jugar, tocar'], ['planen', 'plant', 'hat geplant', 'planificar'], ['organisieren', 'organisiert', 'hat organisiert', 'organizar'], ['kontrollieren', 'kontrolliert', 'hat kontrolliert', 'controlar'], ['telefonieren', 'telefoniert', 'hat telefoniert', 'hablar por teléfono'], ['verdienen', 'verdient', 'hat verdient', 'ganar (dinero)'], ['enden', 'endet', 'hat geendet', 'terminar, acabar'], ['kochen', 'kocht', 'hat gekocht', 'cocinar']]],
  ['Irregulares con hat', [['sprechen', 'spricht', 'hat gesprochen', 'hablar'], ['schreiben', 'schreibt', 'hat geschrieben', 'escribir'], ['lesen', 'liest', 'hat gelesen', 'leer'], ['finden', 'findet', 'hat gefunden', 'encontrar'], ['beginnen', 'beginnt', 'hat begonnen', 'empezar'], ['anfangen', 'fängt … an', 'hat angefangen', 'empezar'], ['helfen', 'hilft', 'hat geholfen', 'ayudar'], ['treffen', 'trifft', 'hat getroffen', 'encontrarse con'], ['nehmen', 'nimmt', 'hat genommen', 'coger, tomar'], ['sehen', 'sieht', 'hat gesehen', 'ver'], ['essen', 'isst', 'hat gegessen', 'comer'], ['trinken', 'trinkt', 'hat getrunken', 'beber'], ['schlafen', 'schläft', 'hat geschlafen', 'dormir'], ['bringen', 'bringt', 'hat gebracht', 'traer, llevar']]],
  ['Pasado corto (sin participio)', [['sein', 'ist', 'war', 'ser, estar'], ['haben', 'hat', 'hatte', 'tener'], ['können', 'kann', 'konnte', 'poder, saber'], ['müssen', 'muss', 'musste', 'tener que'], ['wollen', 'will', 'wollte', 'querer'], ['dürfen', 'darf', 'durfte', 'tener permiso'], ['sollen', 'soll', 'sollte', 'deber'], ['es gibt', 'es gibt', 'es gab', 'haber (hay)']]],
];

// ---------- VOCABULARIO NUEVO ----------
const VOC2 = [
  ['der Lebenslauf', 'el currículum'], ['die persönlichen Daten (Pl.)', 'los datos personales'], ['das Geburtsdatum', 'la fecha de nacimiento'], ['der Geburtsort', 'el lugar de nacimiento'], ['die Anschrift', 'la dirección'], ['der Familienstand', 'el estado civil'], ['ledig', 'soltero/a'], ['verheiratet', 'casado/a'], ['die Staatsangehörigkeit', 'la nacionalidad'],
  ['die Berufserfahrung', 'la experiencia laboral'], ['die Berufsausbildung', 'la formación profesional'], ['das Studium', 'la carrera'], ['die EDV-Kenntnisse (Pl.)', 'los conocimientos de informática'], ['die Sprachkenntnisse (Pl.)', 'los conocimientos de idiomas'], ['die Fremdsprache', 'el idioma extranjero'], ['die besonderen Kenntnisse (Pl.)', 'otros conocimientos'], ['der Führerschein', 'el carné de conducir'], ['die Unterschrift', 'la firma'], ['das Datum', 'la fecha'],
].map(([a, b]) => [a, b, 'Las casillas del CV']).concat([
  ['die Grundschule', 'la escuela primaria'], ['das Gymnasium', 'el instituto'], ['das Abitur', 'el bachillerato y la selectividad'], ['die Universität', 'la universidad'], ['die Vorlesung', 'la clase (en la universidad)'], ['die Unterrichtsstunde', 'la hora de clase'], ['die Schülerin', 'la alumna'], ['der Student', 'el estudiante'], ['das Studienjahr', 'el año de carrera'], ['das Praktikum', 'las prácticas'], ['der Bereich', 'el área, el sector'], ['das Forschungsprojekt', 'el proyecto de investigación'], ['die Sprachwissenschaftlerin', 'la lingüista'], ['wichtig', 'importante'], ['das Klettern', 'la escalada'], ['das Radfahren', 'montar en bici'], ['schon', 'ya'], ['dort', 'allí'], ['danach', 'después'], ['endlich', 'por fin'], ['der gewünschte Termin', 'la fecha deseada'], ['die Zahlung bei Abholung', 'el pago al recoger'], ['nächste Woche', 'la semana que viene'], ['nächsten Montag', 'el lunes que viene'],
].map(([a, b]) => [a, b, 'Escuela y estudios (texto de Luisa)']));
