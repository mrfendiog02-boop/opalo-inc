/* Lumen · Inglés */
{const {$,ri,shuffle,prog,msg,quiz,sorter,drill,card,addXP,hintBtn,pista,nope}=LUMEN;
const EV=n=>card(`<h2>Evaluación</h2><p class="lead">Responde sin mirar la teoría. Necesitas ${n} aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
let voice=null;
function say(t){try{const s=window.speechSynthesis;if(!s)return false;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;
 voice=voice||s.getVoices().find(v=>/^en(-|_)US/i.test(v.lang))||s.getVoices().find(v=>/^en/i.test(v.lang));if(voice)u.voice=voice;s.speak(u);return true}catch(e){return false}}
const spk='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-3px"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/* 1 · To be */
const TB=[['I','am','a student','Yo soy estudiante.'],['She','is','my teacher','Ella es mi profesora.'],['They','are','at home','Ellos están en casa.'],['We','are','friends','Somos amigos.'],['It','is','cold today','Hoy hace frío.'],
 ['You','are','very tall','Eres muy alto.'],['He','is','from Spain','Él es de España.'],['I','am','happy','Estoy feliz.'],['My parents','are','doctors','Mis padres son médicos.'],['The book','is','on the table','El libro está en la mesa.']];
const A1=()=>card(`<h2>La idea</h2><p class="lead">El verbo <b>to be</b> significa a la vez <b>ser</b> y <b>estar</b>. Es el verbo más usado del inglés y cambia según la persona.</p>
<table class="tt" style="max-width:560px"><tr><th>Persona</th><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I</td><td>I am</td><td>I am not</td><td>Am I…?</td></tr><tr><td>He / She / It</td><td>She is</td><td>She is not (isn't)</td><td>Is she…?</td></tr><tr><td>You / We / They</td><td>They are</td><td>They are not (aren't)</td><td>Are they…?</td></tr></table>
<div class="example"><b>Truco:</b> si el sujeto es una sola persona o cosa (que no sea I ni you), usa <b>is</b>. Si son varias, usa <b>are</b>. «My parents» son dos personas: <i>My parents <b>are</b> doctors.</i></div>`);
const P1=()=>card(`<h2>Practica: am, is o are</h2><p class="lead">Consigue 6.</p><div class="lab" id="dr1"></div>`);
function I1(){let last=-1;drill('#dr1',()=>{let k;do k=ri(0,TB.length-1);while(k===last);last=k;const q=TB[k];
 return{t:'To be',q:`${q[0]} <span style="color:var(--cot)">____</span> ${q[2]}.<div class="lead" style="font:400 16px Inter;margin:8px auto 0">${q[3]}</div>`,opts:['am','is','are'],r:q[1],h:'¿El sujeto es «I», una sola persona o cosa, o varias personas o cosas?',w:`${q[0]} ${q[1]} ${q[2]}.`}},6,{xp:5});
 quiz('#qz',[
  {q:'She ___ a doctor.',o:['is','am','are','be'],a:0,e:'Con he, she o it se usa «is».'},
  {q:'We ___ happy today.',o:['are','is','am','be'],a:0,e:'Con we se usa «are».'},
  {q:'I ___ from Mexico.',o:['am','is','are','be'],a:0,e:'Con I siempre se usa «am».'},
  {q:'The cats ___ black.',o:['are','is','am','be'],a:0,e:'«The cats» son varios: «are».'},
  {q:'¿Cuál es la forma negativa correcta de «He is tall»?',o:['He is not tall.','He not is tall.','He don’t tall.','He no is tall.'],a:0,e:'La negación se forma con «not» después del verbo to be.'},
  {q:'¿Cuál es la pregunta correcta?',o:['Are you a student?','You are a student?','Is you a student?','Am you a student?'],a:0,e:'En las preguntas, el verbo to be va delante del sujeto.'}],5)}

/* 2 · Vocabulario */
const VOC=[['apple','manzana'],['book','libro'],['house','casa'],['water','agua'],['friend','amigo'],['school','escuela'],['dog','perro'],['sun','sol'],['teacher','profesor'],['window','ventana'],['kitchen','cocina'],['tree','árbol']];
const A2=()=>card(`<h2>Escucha y aprende</h2><p class="lead">Toca cada tarjeta para oír cómo se pronuncia. Repite la palabra en voz alta: decirla ayuda a recordarla. Aprende las 12 antes de practicar.</p>
<div class="cards">${VOC.map((w,i)=>`<button class="wcard" data-w="${i}"><b>${w[0]}</b><span>${spk} ${w[1]}</span></button>`).join('')}</div><p class="lead" id="vtip" style="font-size:15px"></p>`);
const P2=()=>card(`<h2>Practica: escucha y elige</h2><div class="lab" style="text-align:center"><button class="btn" id="vplay">${spk} Escuchar palabra</button><p class="lead" id="vtxt" style="margin:10px auto 0"></p>
<div class="opts" id="vopts" style="max-width:520px;margin-inline:auto"></div><div class="row" style="justify-content:center;margin-top:12px">${hintBtn('vh')}</div><div id="vho" style="text-align:left"></div><div class="msg" id="vm"></div><div id="pv"></div></div>`);
function I2(){document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(!say(VOC[+b.dataset.w][0]))$('#vtip').textContent='Tu navegador no permite reproducir voz; lee la palabra en la tarjeta.'});
 let q,hits=0,lock=false,audio=true;const P=()=>$('#pv').innerHTML=prog(hits,5);
 const H=pista('#vh','#vho',()=>`La palabra empieza por «${VOC[q.k][0][0]}» y tiene ${VOC[q.k][0].length} letras.`);
 const nq=()=>{const k=ri(0,VOC.length-1),o=shuffle([k,...shuffle(VOC.map((_,i)=>i).filter(i=>i!==k)).slice(0,3)]);q={k,o};lock=false;H.reset();
  $('#vtxt').textContent=audio?'Pulsa «Escuchar palabra» y elige su significado.':`Palabra: ${VOC[k][0]}`;$('#vm').textContent='';
  $('#vopts').innerHTML=o.map((i,j)=>`<button class="opt" data-i="${i}"><kbd>${'ABCD'[j]}</kbd><span>${VOC[i][1]}</span></button>`).join('');
  document.querySelectorAll('#vopts .opt').forEach(b=>b.onclick=()=>{if(lock)return;
   if(+b.dataset.i===q.k){lock=true;b.classList.add('ok');hits++;addXP(5,'+5 XP');msg('#vm',1,`Correct! «${VOC[q.k][0]}» = ${VOC[q.k][1]}.`);P();LUMEN.later(nq,1500)}
   else{b.classList.add('no');b.disabled=true;msg('#vm',0,'Escucha otra vez e inténtalo de nuevo.')}})};
 $('#vplay').onclick=()=>{if(!say(VOC[q.k][0])){audio=false;$('#vtxt').textContent=`Palabra: ${VOC[q.k][0]}`}};nq();P();
 quiz('#qz',shuffle(VOC).slice(0,6).map(w=>({q:`¿Qué significa «${w[0]}»?`,o:[w[1],...shuffle(VOC.filter(x=>x!==w).map(x=>x[1])).slice(0,3)],a:0})),5)}

/* 3 · Present simple y continuous */
const A3=()=>card(`<h2>La idea</h2><p class="lead">El inglés usa dos presentes distintos según si hablas de <b>costumbres</b> o de lo que está pasando <b>ahora mismo</b>.</p>
<div class="concept"><div><b>Present simple</b>Hábitos, rutinas y verdades generales.<br><i>She <b>plays</b> tennis on Sundays.</i><br>Con he/she/it, el verbo lleva <b>-s</b>.</div>
<div><b>Present continuous</b>Acciones que ocurren en este momento.<br><i>She <b>is playing</b> tennis now.</i><br>Se forma con am/is/are + verbo con <b>-ing</b>.</div></div>
<div class="concept"><div><b>Palabras de simple</b>every day, usually, always, often, on Mondays</div><div><b>Palabras de continuous</b>now, right now, at the moment, Look!, Listen!</div></div>`);
const P3=()=>card(`<h2>Practica: ¿qué tiempo piden estas palabras?</h2><div class="lab" id="srt"></div>`);
function I3(){sorter('#srt',['Present simple','Present continuous'],[{t:'every day',c:0},{t:'usually',c:0},{t:'always',c:0},{t:'on Mondays',c:0},{t:'right now',c:1},{t:'at the moment',c:1},{t:'Look!',c:1,h:'Si alguien dice «¡Mira!», es porque algo está pasando en este instante.'},{t:'now',c:1}],{nc:true});
 quiz('#qz',[
  {q:'She ___ to school every day.',o:['goes','is going','go','going'],a:0,e:'«Every day» indica hábito: present simple, con -s para she.'},
  {q:'Look! It ___.',o:['is raining','rains','rain','raining'],a:0,e:'«Look!» indica que pasa ahora.'},
  {q:'I ___ English on Mondays.',o:['study','am studying','studies','studying'],a:0,e:'Rutina semanal; con I no se añade -s.'},
  {q:'They ___ TV right now.',o:['are watching','watch','watches','is watching'],a:0,e:'«Right now» → continuous; con they se usa «are».'},
  {q:'He usually ___ coffee in the morning.',o:['drinks','is drinking','drink','drinking'],a:0,e:'«Usually» indica costumbre.'},
  {q:'We ___ for the exam at the moment.',o:['are studying','study','studies','is studying'],a:0,e:'«At the moment» → continuous.'},
  {q:'Water ___ at 100 °C.',o:['boils','is boiling','boil','boiling'],a:0,e:'Verdad científica general: present simple.',h:'¿Es algo que pasa ahora o algo que siempre es cierto?'}],5)}

/* 4 · Past simple */
const PV=[['play','played',0],['watch','watched',0],['study','studied',0],['visit','visited',0],['work','worked',0],['go','went',1],['eat','ate',1],['see','saw',1],['have','had',1],['buy','bought',1],['write','wrote',1],['come','came',1],['take','took',1],['make','made',1]];
const A4=()=>card(`<h2>La idea</h2><p class="lead">El <b>past simple</b> cuenta acciones terminadas en el pasado: <i>yesterday, last week, in 2010, ago</i>.</p>
<div class="concept"><div><b>Verbos regulares</b>Añaden <b>-ed</b>: play → played, work → worked. Si terminan en consonante + y: study → studied.</div>
<div><b>Verbos irregulares</b>Tienen forma propia y hay que aprenderla: go → went, eat → ate, see → saw.</div>
<div><b>Negativa</b><i>did not (didn't)</i> + verbo en infinitivo: I didn't go.</div>
<div><b>Pregunta</b><i>Did</i> + sujeto + infinitivo: Did you go?</div></div>
<div class="example"><b>Cuidado:</b> con <i>didn't</i> y <i>did</i> el verbo vuelve al infinitivo. Se dice «I didn't <u>go</u>», nunca «I didn't went».</div>`);
const P4=()=>card(`<h2>Practica: escribe el pasado</h2><p class="lead">Escribe la forma en past simple. Consigue 6.</p><div class="lab" id="dr4"></div>`);
function I4(){let last=-1;drill('#dr4',()=>{let k;do k=ri(0,PV.length-1);while(k===last);last=k;const v=PV[k];
  return{t:v[2]?'Verbo irregular':'Verbo regular',q:`to <b>${v[0]}</b> → ?`,r:v[1],text:true,h:v[2]?'Es irregular: no termina en -ed. Piensa en frases que hayas oído, como «I ___ to school yesterday».':'Es regular: añade -ed (y revisa la regla de la y).',w:`${v[0]} → ${v[1]}`}},6,{xp:5});
 sorter('#srt4',['Regulares','Irregulares'],PV.map(v=>({t:v[0],c:v[2]})),{nc:true});
 quiz('#qz',[
  {q:'Yesterday I ___ to the cinema.',o:['went','go','goed','going'],a:0,e:'«Go» es irregular: went.'},
  {q:'She ___ her homework last night.',o:['did','do','does','doing'],a:0,e:'Past simple de «do».'},
  {q:'I ___ like the film.',o:["didn't","don't liked","didn't liked","not"],a:0,e:"Didn't + infinitivo."},
  {q:'___ you see the match?',o:['Did','Do','Were','Saw'],a:0,e:'Pregunta en pasado: Did + sujeto + infinitivo.'},
  {q:'¿Cuál es el pasado de «study»?',o:['studied','studyed','studed','studies'],a:0,e:'Consonante + y → -ied.',h:'Fíjate en la letra antes de la y.'},
  {q:'They ___ pizza for dinner.',o:['ate','eated','eat','eats'],a:0,e:'«Eat» es irregular: ate.'}],5)}
const P4b=()=>P4()+card(`<h2>Practica: ¿regular o irregular?</h2><div class="lab" id="srt4"></div>`);

LUMEN.add('ingles',{n:'Inglés',a:'Idiomas · Secundaria',c:'#b3204f',g:'Aa',
 desc:'Gramática esencial y vocabulario con pronunciación: practica el verbo to be, escucha palabras aprende cuándo usar cada tiempo verbal y cuenta cosas en pasado.',
 L:[{t:'El verbo «to be»',d:'12 min',a:A1,p:P1,e:()=>EV(5),i:I1},{t:'Vocabulario con audio',d:'12 min',a:A2,p:P2,e:()=>EV(5),i:I2},{t:'Present simple y continuous',d:'15 min',a:A3,p:P3,e:()=>EV(5),i:I3},{t:'Past simple',d:'15 min',a:A4,p:P4b,e:()=>EV(5),i:I4}]});
}
