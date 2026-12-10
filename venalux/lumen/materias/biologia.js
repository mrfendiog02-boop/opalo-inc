/* Lumen · Biología */
{const {$,ri,prog,msg,quiz,sorter,card,addXP,hintBtn,pista,nope}=LUMEN;
const EV=n=>card(`<h2>Evaluación</h2><p class="lead">Responde sin mirar la teoría. Necesitas ${n} aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
const ORG={
 membrana:['Membrana plasmática','Capa fina y flexible que rodea la célula. Decide qué sustancias entran y cuáles salen.'],
 citoplasma:['Citoplasma','Medio gelatinoso, sobre todo agua, que llena la célula. En él flotan los orgánulos y ocurren muchas reacciones químicas.'],
 nucleo:['Núcleo','Guarda el ADN, la información genética, y dirige la actividad de la célula. El punto oscuro de su interior es el nucléolo, donde se forman los ribosomas.'],
 mitocondria:['Mitocondria','La «central de energía»: con oxígeno y nutrientes produce ATP, la energía que usa la célula. Este proceso se llama respiración celular.'],
 ribosomas:['Ribosomas','Diminutas fábricas de proteínas. Leen las instrucciones que llegan del ADN y unen aminoácidos en el orden correcto.'],
 reticulo:['Retículo endoplasmático','Red de membranas conectada al núcleo. El rugoso, cubierto de ribosomas, fabrica proteínas; el liso fabrica lípidos.'],
 golgi:['Aparato de Golgi','Recibe proteínas y lípidos, los modifica, los empaqueta en vesículas y los envía a su destino, dentro o fuera de la célula.']};
const cellSVG=()=>`<svg viewBox="0 0 600 380" role="img" aria-label="Célula animal con sus orgánulos" style="cursor:pointer">
<ellipse cx="300" cy="190" rx="272" ry="168" fill="light-dark(#fdf3e7,#2a2119)" data-o="citoplasma"/>
<ellipse cx="300" cy="190" rx="272" ry="168" fill="none" stroke="light-dark(#e3a66a,#c98a4a)" stroke-width="10" data-o="membrana"/>
<g data-o="reticulo" fill="none" stroke="light-dark(#7b6bd6,#a99cf5)" stroke-width="7" stroke-linecap="round"><path d="M372 120 q24 -10 40 8 t40 6"/><path d="M380 145 q24 -10 40 8 t42 6"/><path d="M384 172 q24 -10 40 8 t44 4"/><path d="M380 199 q24 -10 40 8 t38 2"/>
<g fill="light-dark(#3b2fa0,#d6d0ff)" stroke="none"><circle cx="384" cy="113" r="3.5"/><circle cx="412" cy="120" r="3.5"/><circle cx="442" cy="128" r="3.5"/><circle cx="398" cy="140" r="3.5"/><circle cx="430" cy="150" r="3.5"/><circle cx="404" cy="168" r="3.5"/><circle cx="452" cy="178" r="3.5"/></g></g>
<g data-o="nucleo"><circle cx="292" cy="186" r="66" fill="light-dark(#c9cdfb,#2c3270)" stroke="light-dark(#2f3df5,#8e97ff)" stroke-width="5"/><circle cx="306" cy="174" r="20" fill="light-dark(#2f3df5,#8e97ff)"/></g>
<g data-o="mitocondria"><g transform="translate(140 118) rotate(-20)"><ellipse rx="52" ry="24" fill="light-dark(#ff9a7a,#a8452b)" stroke="light-dark(#d24a2b,#ff8a6a)" stroke-width="4"/><path d="M-40 0 q8 -16 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="light-dark(#d24a2b,#ffb39b)" stroke-width="3"/></g>
<g transform="translate(450 282) rotate(15)"><ellipse rx="46" ry="21" fill="light-dark(#ff9a7a,#a8452b)" stroke="light-dark(#d24a2b,#ff8a6a)" stroke-width="4"/><path d="M-34 0 q7 -14 14 0 t14 0 t14 0 t14 0 t14 0" fill="none" stroke="light-dark(#d24a2b,#ffb39b)" stroke-width="3"/></g></g>
<g data-o="golgi" fill="none" stroke="light-dark(#2f8f5b,#5fd394)" stroke-width="7" stroke-linecap="round"><path d="M150 248 q40 -26 80 0"/><path d="M146 266 q44 -26 88 0"/><path d="M150 284 q40 -26 80 0"/><circle cx="244" cy="290" r="6" fill="light-dark(#2f8f5b,#5fd394)" stroke="none"/><circle cx="252" cy="306" r="5" fill="light-dark(#2f8f5b,#5fd394)" stroke="none"/></g>
<g data-o="ribosomas" fill="light-dark(#3b2fa0,#d6d0ff)"><circle cx="210" cy="90" r="5"/><circle cx="232" cy="78" r="5"/><circle cx="520" cy="200" r="5"/><circle cx="506" cy="222" r="5"/><circle cx="340" cy="300" r="5"/><circle cx="362" cy="318" r="5"/><circle cx="96" cy="200" r="5"/><circle cx="118" cy="214" r="5"/></g>
</svg>`;

/* 1 · La célula */
const A1=()=>card(`<h2>La idea</h2><p class="lead">Todos los seres vivos están formados por <b>células</b>, la unidad más pequeña de la vida. Algunos seres tienen una sola célula (como las bacterias) y otros, billones (como nosotros). Dentro de cada célula, los <b>orgánulos</b> se reparten el trabajo como los departamentos de una fábrica.</p>
<div class="concept"><div><b>Célula procariota</b>Sin núcleo: el ADN está suelto en el citoplasma. Ejemplo: bacterias.</div><div><b>Célula eucariota</b>Con núcleo que protege el ADN. Ejemplo: animales, plantas y hongos.</div></div>`)+
card(`<h2>Explora la célula animal</h2><p class="lead">Toca cada parte para descubrir qué hace.</p>
<div class="lab"><div class="two"><div class="fig" style="min-height:330px" id="cell">${cellSVG()}</div>
<div><div class="note" id="cinfo" style="margin-top:0;min-height:150px"><b>Toca una parte de la célula.</b></div><p class="lead" id="cleft" style="font-size:15px"></p></div></div></div>`);
const P1=()=>card(`<h2>Practica: ¿qué orgánulo lo hace?</h2><div class="lab" id="srt"></div>`);
function I1(){const seen=new Set();const P=()=>$('#cleft').textContent=`Descubiertas: ${seen.size} de 7`;
 $('#cell svg').addEventListener('click',e=>{const g=e.target.closest('[data-o]');if(!g)return;const k=g.dataset.o;
  document.querySelectorAll('#cell [data-o]').forEach(x=>x.style.filter=x.dataset.o===k?'drop-shadow(0 0 6px var(--ac))':'');
  $('#cinfo').innerHTML=`<b style="font-size:19px;font-family:'Plus Jakarta Sans'">${ORG[k][0]}</b><br>${ORG[k][1]}`;if(!seen.has(k)){seen.add(k);addXP(1)}P()});P();
 sorter('#srt',['Núcleo','Mitocondria','Ribosomas','Membrana plasmática'],[{t:'Guarda el ADN',c:0},{t:'Dirige la actividad de la célula',c:0},{t:'Produce energía (ATP)',c:1},{t:'Realiza la respiración celular',c:1},{t:'Fabrican proteínas',c:2},{t:'Leen las instrucciones del ADN y unen aminoácidos',c:2},{t:'Controla lo que entra y sale',c:3},{t:'Rodea y protege la célula',c:3}],{nc:true});
 quiz('#qz',[
  {q:'¿Qué orgánulo produce la energía de la célula?',o:['La mitocondria','El núcleo','El ribosoma','El aparato de Golgi'],a:0,e:'Fabrica ATP mediante la respiración celular.'},
  {q:'¿Dónde se guarda el ADN en una célula animal?',o:['En el núcleo','En la membrana','En el citoplasma','En el aparato de Golgi'],a:0,e:'La mayor parte está en el núcleo.'},
  {q:'¿Qué estructura controla lo que entra y sale de la célula?',o:['La membrana plasmática','El núcleo','La mitocondria','El ribosoma'],a:0,e:'Es una barrera selectiva.'},
  {q:'¿Qué hace el aparato de Golgi?',o:['Empaqueta y envía proteínas y lípidos','Produce energía','Guarda el ADN','Hace la fotosíntesis'],a:0,e:'Funciona como una oficina de correos de la célula.'},
  {q:'¿Qué tipo de célula no tiene núcleo?',o:['La procariota, como las bacterias','La animal','La vegetal','La de los hongos'],a:0,e:'Su ADN está libre en el citoplasma.'},
  {q:'¿Cuál es la unidad más pequeña de la vida?',o:['La célula','El átomo','El órgano','El tejido'],a:0,e:'Los átomos no están vivos; la célula sí.',h:'Busca la unidad más pequeña que está viva, no la más pequeña de la materia.'}],5)}

/* 2 · ADN */
const BASES='ATCG',PAIR={A:'T',T:'A',C:'G',G:'C'};
const A2=()=>card(`<h2>La idea</h2><p class="lead">El <b>ADN</b> (ácido desoxirribonucleico) guarda las instrucciones para construir y hacer funcionar a un ser vivo. Tiene forma de <b>doble hélice</b>: dos cadenas enrolladas, unidas por <b>bases nitrogenadas</b>.</p>
<div class="concept"><div><b>Las 4 bases</b>Adenina (A), Timina (T), Citosina (C) y Guanina (G).</div><div><b>Emparejamiento</b>A siempre con T; C siempre con G. Por eso las dos cadenas son <b>complementarias</b>.</div><div><b>Gen</b>Un fragmento de ADN con la instrucción para fabricar una proteína.</div></div>
<div class="example"><b>Ejemplo:</b> si una cadena es <b>A T T G C</b>, la complementaria es <b>T A A C G</b>.</div>
<div class="dna" style="margin-top:16px"><span class="bA">A</span><span class="bT">T</span><span class="bC">C</span><span class="bG">G</span></div>`);
const P2=()=>card(`<h2>Practica: construye la cadena complementaria</h2><p class="lead">Consigue 3.</p>
<div class="lab"><h3>Cadena original</h3><div class="dna" id="d1" style="margin-top:10px"></div><h3 style="margin-top:18px">Tu cadena</h3>
<div class="row" style="margin-top:10px"><input class="wide" id="dIn" maxlength="10" autocomplete="off" aria-label="Cadena complementaria"><button class="btn" id="dChk">Comprobar</button><button class="btn alt" id="dNew">Otra</button>${hintBtn('dh')}</div>
<div id="dho"></div><div class="dna" id="d2" style="margin-top:14px"></div><div class="msg" id="dm"></div><div id="pd"></div></div>`);
function I2(){let s,hits=0,lock=false;const P=()=>$('#pd').innerHTML=prog(hits,3);const box=c=>`<span class="b${c}">${c}</span>`;
 const H=pista('#dh','#dho',()=>'Recuerda las parejas: la A siempre va con la misma letra, y la C con otra. Revisa base por base.');
 const nw=()=>{s=Array.from({length:ri(6,9)},()=>BASES[ri(0,3)]).join('');lock=false;H.reset();$('#d1').innerHTML=[...s].map(box).join('');$('#d2').innerHTML='';$('#dIn').value='';$('#dIn').maxLength=s.length;$('#dm').textContent=''};
 $('#dIn').oninput=()=>{const v=$('#dIn').value.toUpperCase().replace(/[^ATCG]/g,'');$('#dIn').value=v;$('#d2').innerHTML=[...v].map(box).join('')};
 $('#dChk').onclick=()=>{if(lock)return;const v=$('#dIn').value.toUpperCase(),exp=[...s].map(c=>PAIR[c]).join('');
  if(v===exp){lock=true;hits++;addXP(15,'+15 XP');msg('#dm',1,'¡Perfecto! Las dos cadenas encajan.');P()}
  else msg('#dm',0,v.length<exp.length?`Te faltan bases: la cadena original tiene ${exp.length}.`:nope())};
 $('#dNew').onclick=nw;$('#dIn').onkeydown=e=>{if(e.key==='Enter')$('#dChk').click()};nw();P();
 quiz('#qz',[
  {q:'¿Cuál es la cadena complementaria de A T G C?',o:['T A C G','A T G C','G C A T','C G T A'],a:0,e:'A→T, T→A, G→C, C→G.'},
  {q:'¿Con qué base se une la adenina (A)?',o:['Timina (T)','Citosina (C)','Guanina (G)','Adenina (A)'],a:0,e:'A siempre con T.'},
  {q:'¿Qué forma tiene la molécula de ADN?',o:['Doble hélice','Esfera','Una sola cadena recta','Triángulo'],a:0,e:'Dos cadenas enrolladas una sobre otra.'},
  {q:'¿Cuál es la cadena complementaria de G G C A?',o:['C C G T','G G C A','C C G A','T T A C'],a:0,e:'G→C, G→C, C→G, A→T.'},
  {q:'¿Qué es un gen?',o:['Un fragmento de ADN con la instrucción para fabricar una proteína','Un tipo de célula','Un orgánulo','Una base nitrogenada'],a:0,e:'Los genes son las «recetas» del ADN.'}],4)}

/* 3 · Célula animal y vegetal */
const A3=()=>card(`<h2>La idea</h2><p class="lead">Las células animales y vegetales son eucariotas y comparten casi todo. Pero las plantas necesitan sostenerse sin esqueleto y fabricar su propio alimento con la luz del sol, así que tienen piezas extra.</p>
<div class="concept"><div><b>Solo en la vegetal</b><b style="display:inline;font:inherit">Pared celular</b> de celulosa que da rigidez; <b style="display:inline;font:inherit">cloroplastos</b> con clorofila para la fotosíntesis; una <b style="display:inline;font:inherit">vacuola central grande</b> que almacena agua.</div>
<div><b>Solo en la animal</b>Los <b style="display:inline;font:inherit">centríolos</b>, que ayudan a organizar la división celular.</div><div><b>En las dos</b>Núcleo, membrana plasmática, citoplasma, mitocondrias y ribosomas.</div></div>
<div class="example"><b>Fotosíntesis:</b> en los cloroplastos, la planta usa luz, agua y dióxido de carbono para fabricar glucosa y liberar oxígeno.</div>`);
const P3=()=>card(`<h2>Practica: ¿animal, vegetal o las dos?</h2><div class="lab" id="srt"></div>`);
function I3(){sorter('#srt',['Solo célula animal','Solo célula vegetal','Las dos'],[{t:'Pared celular',c:1},{t:'Cloroplastos',c:1},{t:'Vacuola central grande',c:1},{t:'Centríolos',c:0},{t:'Núcleo',c:2},{t:'Mitocondrias',c:2,h:'Las plantas también necesitan obtener energía de los nutrientes.'},{t:'Membrana plasmática',c:2},{t:'Ribosomas',c:2}],{nc:true});
 quiz('#qz',[
  {q:'¿Qué orgánulo hace la fotosíntesis?',o:['El cloroplasto','La mitocondria','El núcleo','El ribosoma'],a:0,e:'Convierte luz, agua y CO₂ en glucosa y oxígeno.'},
  {q:'¿Qué estructura da rigidez a la célula vegetal?',o:['La pared celular','La membrana plasmática','El citoplasma','El centríolo'],a:0,e:'Está hecha de celulosa.'},
  {q:'¿Tienen mitocondrias las células vegetales?',o:['Sí','No','Solo en las raíces','Solo de noche'],a:0,e:'Las plantas también respiran para obtener energía.'},
  {q:'¿Qué gas liberan las plantas en la fotosíntesis?',o:['Oxígeno','Dióxido de carbono','Nitrógeno','Hidrógeno'],a:0,e:'Por eso las plantas son clave para la vida en la Tierra.'},
  {q:'¿Cuál de estas estructuras está en las dos células?',o:['El núcleo','El cloroplasto','La pared celular','La vacuola central grande'],a:0,e:'Ambas son eucariotas.'}],4)}

/* 4 · Ecosistemas */
const A4=()=>card(`<h2>La idea</h2><p class="lead">Un <b>ecosistema</b> es un lugar con sus seres vivos y las condiciones físicas que los rodean (agua, luz, temperatura, suelo). Todos dependen unos de otros.</p>
<div class="concept"><div><b>Productores</b>Fabrican su alimento con la luz del sol (fotosíntesis): plantas y algas.</div>
<div><b>Consumidores</b>Se alimentan de otros seres vivos. Herbívoros (plantas), carnívoros (animales) y omnívoros (de todo).</div>
<div><b>Descomponedores</b>Hongos y bacterias que transforman los restos en nutrientes para el suelo.</div>
<div><b>Cadena alimentaria</b>Quién se come a quién. La energía pasa del productor a los consumidores.</div></div>
<div class="example"><b>Ejemplo:</b> hierba → saltamontes → rana → serpiente → águila. Si desaparecen las ranas, aumentan los saltamontes y las serpientes pasan hambre.</div>`);
const P4=()=>card(`<h2>Practica: clasifica los seres vivos</h2><div class="lab" id="srt"></div>`)+card(`<h2>Practica: ordena la cadena alimentaria</h2><p class="lead">Del productor al último consumidor.</p><div class="lab" id="ord"></div>`);
function I4(){sorter('#srt',['Productores','Consumidores','Descomponedores'],[{t:'Hierba',c:0},{t:'Algas',c:0},{t:'Roble',c:0},{t:'Conejo',c:1},{t:'Lobo',c:1},{t:'Ser humano',c:1,h:'¿Fabricamos nuestro alimento con la luz del sol?'},{t:'Champiñón',c:2,h:'Es un hongo: se alimenta de restos.'},{t:'Bacterias del suelo',c:2},{t:'Lombriz de tierra',c:2}],{nc:true});
 LUMEN.order('#ord',[{t:'Hierba',y:1,yl:'Productor'},{t:'Saltamontes',y:2,yl:'Consumidor primario'},{t:'Rana',y:3,yl:'Consumidor secundario'},{t:'Serpiente',y:4,yl:'Consumidor terciario'},{t:'Águila',y:5,yl:'Superdepredador'}],'¡Cadena correcta!',{nc:true});
 quiz('#qz',[
  {q:'¿Qué hacen los productores?',o:['Fabrican su alimento con la luz del sol','Comen otros animales','Descomponen restos','Solo beben agua'],a:0,e:'Hacen la fotosíntesis.'},
  {q:'Un animal que come plantas y carne es…',o:['omnívoro','herbívoro','carnívoro','productor'],a:0,e:'Come de todo.'},
  {q:'¿Cuál es un descomponedor?',o:['Un hongo','Un león','Una planta','Un pez'],a:0,e:'Hongos y bacterias reciclan la materia.'},
  {q:'En «hierba → conejo → zorro», el zorro es…',o:['consumidor secundario','productor','consumidor primario','descomponedor'],a:0,e:'Come al consumidor primario (el conejo).'},
  {q:'Si desaparecen los conejos de un bosque, ¿qué pasa con los zorros?',o:['Tienen menos comida y su número baja','Aumentan','No les afecta','Se vuelven productores'],a:0,e:'Todos los seres del ecosistema dependen unos de otros.',h:'Piensa en qué comen los zorros.'}],4)}

LUMEN.add('biologia',{n:'Biología',a:'Ciencias naturales · Secundaria',c:'#1f6f3f',g:'ADN',
 desc:'La ciencia de la vida empieza en la célula: explora sus orgánulos, construye cadenas de ADN compara células animales y vegetales y descubre cómo funcionan los ecosistemas.',
 L:[{t:'La célula por dentro',d:'15 min',a:A1,p:P1,e:()=>EV(5),i:I1},{t:'El código del ADN',d:'15 min',a:A2,p:P2,e:()=>EV(4),i:I2},{t:'Célula animal y vegetal',d:'12 min',a:A3,p:P3,e:()=>EV(4),i:I3},{t:'Ecosistemas y cadenas alimentarias',d:'15 min',a:A4,p:P4,e:()=>EV(4),i:I4}]});
}
