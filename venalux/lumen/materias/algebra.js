/* Lumen · Álgebra */
{const {$,ri,nz,prog,msg,sg,lin,graph,col,addXP,quiz,drill,card,hintBtn,pista,nope}=LUMEN;
const V=s=>s.replace(/<i>x<\/i>/g,'<span class="v">x</span>');

/* 1 · Variables y expresiones */
const A1=()=>card(`<h2>La idea</h2>
<p class="lead">En álgebra usamos <b>letras</b> para representar números que no conocemos o que pueden cambiar. Así podemos escribir reglas generales en lugar de ejemplos sueltos.</p>
<div class="concept"><div><b>Variable</b>Una letra (<span class="v">x</span>, <span class="v">y</span>, <span class="v">a</span>…) que representa un número.</div>
<div><b>Expresión algebraica</b>Combinación de números, variables y operaciones: <span class="v">3x + 2</span>.</div>
<div><b>Coeficiente</b>El número que multiplica a la variable. En <span class="v">3x + 2</span> es 3.</div>
<div><b>Término independiente</b>El número que va solo, sin variable. En <span class="v">3x + 2</span> es 2.</div></div>
<div class="example"><b>Evaluar</b> es sustituir la variable por un valor y calcular. Si <span class="v">x</span> = 4: 3 · 4 + 2 = 12 + 2 = 14. Primero se multiplica y después se suma.</div>`)+
card(`<h2>Explora</h2><p class="lead">Mueve el deslizador y observa cómo cambia el valor de la expresión.</p>
<div class="lab"><div class="two"><div><div class="eq">3<i>x</i> + 2 = <span id="e1v"></span></div><ol class="steps" id="e1s"></ol></div>
<div class="ctl"><label for="e1x"><span>Valor de <span class="v">x</span></span><output id="e1o"></output></label><input id="e1x" type="range" min="-6" max="6" step="1" value="2">
<div class="note">¿Qué pasa cada vez que <span class="v">x</span> sube 1? Fíjate en cuánto cambia el resultado y relaciónalo con el coeficiente.</div></div></div></div>`);
const P1=()=>card(`<h2>Practica: evalúa expresiones</h2><p class="lead">Calcula el valor de cada expresión. Si te atascas, puedes comprar una pista.</p><div class="lab" id="dr1"></div>`);
const E1=()=>card(`<h2>Evaluación</h2><p class="lead">Seis preguntas. Solo cuentan los aciertos al primer intento; necesitas 5.</p><div class="lab" id="qz"></div>`);
function I1(){const x=$('#e1x');const up=()=>{const v=+x.value;$('#e1o').textContent=v;$('#e1v').textContent=3*v+2;
 $('#e1s').innerHTML=`<li>Sustituye: 3 · (${v}) + 2</li><li>Multiplica: ${3*v} + 2</li><li>Suma: <b>${3*v+2}</b></li>`};x.oninput=up;up();
 drill('#dr1',()=>{const a=nz(-5,6),b=ri(-9,9),xx=ri(-5,6);return{t:'Evaluar',q:`Si <span class="v">x</span> = ${xx}, ¿cuánto vale ${V(lin(a,b))}?`,r:a*xx+b,h:`Sustituye x por (${xx}). Haz primero la multiplicación y después la suma o la resta. Cuidado con los signos.`}},4);
 quiz('#qz',[
  {q:'En la expresión 5x − 3, ¿cuál es el coeficiente de x?',o:['5','−3','x','3'],a:0,e:'El coeficiente es el número que multiplica a la variable.',h:'Busca el número pegado a la letra.'},
  {q:'¿Cuánto vale 2x + 7 si x = 4?',o:['15','13','24','11'],a:0,e:'2 · 4 = 8 y 8 + 7 = 15.'},
  {q:'¿Cuánto vale 3x − 5 si x = −2?',o:['−11','1','−1','11'],a:0,e:'3 · (−2) = −6 y −6 − 5 = −11.',h:'Un número positivo por uno negativo da negativo.'},
  {q:'¿Qué expresión significa «el doble de un número, más 6»?',o:['2x + 6','2(x + 6)','x² + 6','6x + 2'],a:0,e:'«El doble» es 2x; luego se suma 6.'},
  {q:'¿Cuál es el término independiente de 4x + 9?',o:['9','4','4x','x'],a:0,e:'Es el número que no acompaña a ninguna variable.'},
  {q:'Si a = 3 y b = 2, ¿cuánto vale a² − b?',o:['7','4','9','1'],a:0,e:'a² = 9 y 9 − 2 = 7.',h:'a² significa a · a.'}],5)}

/* 2 · Ecuaciones */
const A2=()=>card(`<h2>La idea</h2>
<p class="lead">Una <b>ecuación</b> es una igualdad con un valor desconocido. Es como una <b>balanza en equilibrio</b>: lo que hay a la izquierda pesa lo mismo que lo de la derecha. <b>Resolverla</b> es encontrar el valor de <span class="v">x</span> que mantiene el equilibrio.</p>
<div class="concept"><div><b>Regla de oro</b>Lo que hagas en un lado, hazlo también en el otro.</div><div><b>Primero</b>Quita lo que se suma o se resta a la <span class="v">x</span>.</div><div><b>Después</b>Quita lo que multiplica a la <span class="v">x</span>, dividiendo.</div><div><b>Siempre</b>Comprueba sustituyendo tu resultado en la ecuación.</div></div>
<div class="example"><b>Ejemplo:</b> <span class="v">3x + 5 = 20</span><br>1. Resta 5 en los dos lados → <span class="v">3x = 15</span><br>2. Divide los dos lados entre 3 → <span class="v">x = 5</span><br>3. Comprueba: 3 · 5 + 5 = 20 ✓</div>`);
const P2=()=>card(`<h2>Practica con la balanza</h2><p class="lead">Elige una operación y aplícala a los dos lados hasta dejar la <span class="v">x</span> sola. Resuelve 2 ecuaciones.</p>
<div class="lab"><div class="eq" id="b2eq"></div><div class="fig" style="min-height:300px"><svg id="balsvg" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Balanza de la ecuación"></svg></div>
<div class="row" style="margin-top:16px"><select id="op" aria-label="Operación"><option value="-">Restar</option><option value="+">Sumar</option><option value="/">Dividir entre</option><option value="*">Multiplicar por</option></select>
<input id="num" type="number" value="1" aria-label="Número"><button class="btn" id="apply">Aplicar a los dos lados</button><button class="btn alt" id="undo">Deshacer</button><button class="btn alt" id="newb">Nueva ecuación</button>${hintBtn('bh')}</div>
<div id="bho"></div><div class="msg" id="m2"></div><ol class="steps" id="hist"></ol><div id="p2"></div></div>`);
const E2=()=>card(`<h2>Evaluación</h2><p class="lead">Resuelve mentalmente o en tu cuaderno. Necesitas 5 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
function I2(){let E,hist,solved=0;const P=()=>$('#p2').innerHTML=prog(solved,2);
 const H=pista('#bh','#bho',()=>E.B!==0?'Todavía hay un número sumando o restando junto a la x. ¿Qué operación lo hace desaparecer de ese lado?':'Ya no hay nada sumando. ¿Qué operación anula la multiplicación por el coeficiente?');
 const fresh=()=>{const x=ri(-8,9),a=nz(-5,6),b=nz(-12,12),A=a===1?ri(2,5):a;E={A,B:b,C:A*x+b};hist=[];$('#m2').textContent='';$('#hist').innerHTML='';H.reset();draw()};
 function tokens(A,B){const t=[],ax=Math.abs(A),ab=Math.abs(B);
  if(ax>6)t.push({k:'x',l:(A<0?'−':'')+ax+'x',n:A<0,w:1});else for(let i=0;i<ax;i++)t.push({k:'x',l:A<0?'−x':'x',n:A<0});
  if(ab>5)t.push({k:'u',l:(B<0?'−':'')+ab,n:B<0,w:1});else for(let i=0;i<ab;i++)t.push({k:'u',l:B<0?'−1':'1',n:B<0});return t}
 function pan(cx,toks){let s='';const per=5;toks.forEach((t,i)=>{const c=i%per,r=Math.floor(i/per),inRow=Math.min(per,toks.length-r*per);
  const w=t.w?58:30,X=cx-inRow*17+c*34,Y=190-r*34;
  const st=t.k==='x'?(t.n?['var(--bad)','none','#fff']:['var(--co)','none','#fff']):(t.n?['var(--card)','var(--bad)','var(--bad)']:['var(--ac2)','none','var(--act)']);
  s+=`<rect x="${X}" y="${Y-28}" width="${w}" height="28" rx="8" fill="${st[0]}" stroke="${st[1]}" stroke-width="1.6" ${t.n&&t.k==='u'?'stroke-dasharray="3 3"':''} filter="url(#sh)"/><text x="${X+w/2}" y="${Y-9}" text-anchor="middle" font-size="${t.l.length>3?13:15}" font-weight="700" fill="${st[2]}" font-family="${t.k==='x'?'Newsreader,serif':'Plus Jakarta Sans,sans-serif'}" font-style="${t.k==='x'?'italic':'normal'}">${t.l}</text>`});return s}
 function draw(){const {A,B,C}=E;$('#b2eq').innerHTML=`${lin(A,B)} = ${sg(C,true)}`;
  $('#balsvg').innerHTML=`<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-opacity=".18"/></filter>
  <linearGradient id="pl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--soft)" stop-opacity=".35"/><stop offset="1" stop-color="var(--soft)" stop-opacity=".15"/></linearGradient></defs>
  <path d="M292 96 L268 262 h64 L308 96 Z" fill="var(--line)"/><rect x="236" y="262" width="128" height="12" rx="6" fill="var(--soft)" opacity=".7"/>
  <rect x="70" y="86" width="460" height="8" rx="4" fill="var(--ink)" opacity=".8"/><circle cx="300" cy="90" r="9" fill="var(--ac)"/>
  <path d="M150 94 L92 192 M150 94 L208 192 M450 94 L392 192 M450 94 L508 192" stroke="var(--soft)" stroke-width="1.5" opacity=".6"/>
  <path d="M60 192 Q150 226 240 192 Z" fill="url(#pl)" stroke="var(--soft)" stroke-opacity=".5"/><path d="M360 192 Q450 226 540 192 Z" fill="url(#pl)" stroke="var(--soft)" stroke-opacity=".5"/>
  ${pan(150,tokens(A,B))}${pan(450,tokens(0,C))}
  <text x="150" y="246" text-anchor="middle" font-size="13" font-family="Inter" fill="var(--soft)">lado izquierdo</text><text x="450" y="246" text-anchor="middle" font-size="13" font-family="Inter" fill="var(--soft)">lado derecho</text>`;
  if(A===1&&B===0){msg('#m2',1,`¡Resuelta! x = ${C}. Compruébalo en la ecuación original.`);addXP(20,'+20 XP');solved++;P();$('#apply').disabled=true}
  else{$('#apply').disabled=false;if(A===-1&&B===0)msg('#m2',null,'Ya casi: te queda −x. ¿Qué operación cambia el signo de los dos lados?')}}
 $('#apply').onclick=()=>{const op=$('#op').value,n=Math.round(+$('#num').value);if(!Number.isFinite(n))return;let {A,B,C}=E;
  if(op==='+'){B+=n;C+=n}else if(op==='-'){B-=n;C-=n}
  else if(op==='*'){if(n===0)return msg('#m2',0,'Multiplicar por 0 borra la ecuación: todo queda 0 = 0.');A*=n;B*=n;C*=n}
  else{if(n===0)return msg('#m2',0,'No se puede dividir entre 0.');if(A%n||B%n||C%n)return msg('#m2',0,`Al dividir entre ${n} saldrían decimales. Piensa en otro paso primero.`);A/=n;B/=n;C/=n}
  hist.push(E);const txt={'+':'Sumar','-':'Restar','*':'Multiplicar por','/':'Dividir entre'}[op];
  E={A,B,C};$('#hist').insertAdjacentHTML('beforeend',`<li>${txt} ${n} en los dos lados → ${lin(A,B)} = ${sg(C,true)}</li>`);$('#m2').textContent='';H.reset();draw()};
 $('#undo').onclick=()=>{if(!hist.length)return;E=hist.pop();$('#hist').lastElementChild?.remove();$('#m2').textContent='';draw()};
 $('#newb').onclick=fresh;fresh();P();
 quiz('#qz',[
  {q:'Resuelve: x + 7 = 12',o:['5','19','7','12'],a:0,e:'Restando 7 en los dos lados: x = 5.'},
  {q:'Resuelve: 3x = 21',o:['7','18','63','24'],a:0,e:'Dividiendo entre 3: x = 7.'},
  {q:'Resuelve: 2x − 4 = 10',o:['7','3','12','8'],a:0,e:'Sumando 4: 2x = 14; dividiendo entre 2: x = 7.'},
  {q:'Resuelve: 5x + 3 = −12',o:['−3','3','−15','−1,8'],a:0,e:'Restando 3: 5x = −15; dividiendo entre 5: x = −3.',h:'Primero quita el +3. Ojo: el resultado puede ser negativo.'},
  {q:'Para resolver 4x + 1 = 9, ¿qué conviene hacer primero?',o:['Restar 1 en los dos lados','Dividir entre 4 solo el lado izquierdo','Sumar 1 solo en el lado derecho','Multiplicar los dos lados por 4'],a:0,e:'Primero se quita lo que suma; después lo que multiplica, y siempre en los dos lados.'},
  {q:'Resuelve: x ÷ 3 = 4',o:['12','4/3','7','1'],a:0,e:'Multiplicando los dos lados por 3: x = 12.',h:'Lo contrario de dividir es multiplicar.'}],5)}

/* 3 · Funciones lineales */
const A3=()=>card(`<h2>La idea</h2>
<p class="lead">Una <b>función lineal</b> relaciona dos cantidades de forma que su gráfica es una <b>recta</b>. Se escribe <span class="v">y = mx + b</span>.</p>
<div class="concept"><div><b>Pendiente (m)</b>Cuánto sube o baja <span class="v">y</span> cada vez que <span class="v">x</span> avanza 1. Positiva: sube; negativa: baja; cero: horizontal.</div>
<div><b>Ordenada al origen (b)</b>El punto donde la recta corta el eje vertical, cuando <span class="v">x</span> = 0.</div>
<div><b>Calcular la pendiente</b>Con dos puntos: m = (y₂ − y₁) ÷ (x₂ − x₁), es decir, lo que sube entre lo que avanza.</div></div>
<div class="example"><b>Ejemplo:</b> un taxi cobra 3 € al subir y 2 € por kilómetro: <span class="v">y = 2x + 3</span>. La pendiente (2) es el precio por kilómetro y la ordenada (3), lo que pagas al subir.</div>`)+
card(`<h2>Explora</h2><p class="lead">Cambia <span class="v">m</span> y <span class="v">b</span> y observa cómo se mueve la recta.</p>
<div class="lab"><div class="eq" id="f3"></div><div class="two"><div class="fig"><canvas id="cv3" aria-label="Gráfica de la recta"></canvas></div>
<div class="ctl"><label for="m3"><span>Pendiente <span class="v">m</span></span><output id="mo3"></output></label><input id="m3" type="range" min="-4" max="4" step="0.5" value="1">
<label for="b3"><span>Ordenada <span class="v">b</span></span><output id="bo3"></output></label><input id="b3" type="range" min="-8" max="8" step="1" value="0"><div class="note" id="exp3"></div></div></div></div>`);
const P3=()=>card(`<h2>Practica: acierta la recta</h2><p class="lead">Ajusta la recta para que pase por los dos puntos naranjas. Consigue 2.</p>
<div class="lab"><div class="eq" id="f3p"></div><div class="two"><div class="fig"><canvas id="cv3p" aria-label="Reto de la recta"></canvas></div>
<div class="ctl"><label for="m3p"><span>Pendiente <span class="v">m</span></span><output id="mo3p"></output></label><input id="m3p" type="range" min="-4" max="4" step="0.5" value="0">
<label for="b3p"><span>Ordenada <span class="v">b</span></span><output id="bo3p"></output></label><input id="b3p" type="range" min="-8" max="8" step="1" value="0">
<div class="row" style="margin-top:14px"><button class="btn alt" id="n3">Otro reto</button>${hintBtn('h3')}</div><div id="h3o"></div><div class="msg" id="m3m"></div><div id="p3"></div></div></div></div>`);
const E3=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 5 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
const yeq=(M,B)=>{const mt=M===0?'':(M===1?'':M===-1?'−':String(M).replace('-','−'))+'<i>x</i>';return `<i>y</i> = ${M===0?sg(B,true):mt+(B?sg(B,false):'')}`};
function I3(){const m=$('#m3'),b=$('#b3');const dr=graph($('#cv3'),()=>[{m:+m.value,b:+b.value,c:col('--co')}],()=>[{x:0,y:+b.value,c:col('--ac'),t:`b = ${b.value}`}]);
 const up=()=>{const M=+m.value,B=+b.value;$('#mo3').textContent=M;$('#bo3').textContent=B;$('#f3').innerHTML=yeq(M,B);
  $('#exp3').innerHTML=M>0?'Pendiente positiva: la recta <b>sube</b> de izquierda a derecha.':M<0?'Pendiente negativa: la recta <b>baja</b> de izquierda a derecha.':'Pendiente cero: la recta es <b>horizontal</b>.';dr()};m.oninput=up;b.oninput=up;up();
 let T,hits=0,lock=false;const mp=$('#m3p'),bp=$('#b3p'),P=()=>$('#p3').innerHTML=prog(hits,2);
 const H=pista('#h3','#h3o',()=>`Calcula la pendiente: lo que sube entre los puntos (${T.p[1].y} − ${T.p[0].y}) dividido entre lo que avanza (${T.p[1].x} − ${T.p[0].x}).`);
 const newT=()=>{let mm,bb,x1,x2;do{mm=ri(-6,6)/2;bb=ri(-6,6);x1=ri(-4,-1);x2=ri(1,4)}while(Math.abs(mm*x1+bb)>8||Math.abs(mm*x2+bb)>8||!Number.isInteger(mm*x1)||!Number.isInteger(mm*x2)||(mm===+mp.value&&bb===+bp.value));
  T={m:mm,b:bb,p:[{x:x1,y:mm*x1+bb},{x:x2,y:mm*x2+bb}]};lock=false;H.reset();$('#m3m').textContent='';upP()};
 const drp=graph($('#cv3p'),()=>[{m:+mp.value,b:+bp.value,c:col('--co')}],()=>T?T.p.map(p=>({x:p.x,y:p.y,c:col('--ac'),t:`(${p.x}, ${p.y})`})):[]);
 function upP(){const M=+mp.value,B=+bp.value;$('#mo3p').textContent=M;$('#bo3p').textContent=B;$('#f3p').innerHTML=yeq(M,B);drp();
  if(T&&!lock&&M===T.m&&B===T.b){lock=true;hits++;addXP(15,'+15 XP');msg('#m3m',1,'¡Exacto! La recta pasa por los dos puntos.');P()}}
 mp.oninput=upP;bp.oninput=upP;$('#n3').onclick=newT;newT();P();
 quiz('#qz',[
  {q:'¿Cuál es la pendiente de y = 3x − 2?',o:['3','−2','x','1'],a:0,e:'En y = mx + b, la pendiente es el número que multiplica a x.'},
  {q:'¿En qué punto corta y = 2x + 5 al eje vertical?',o:['(0, 5)','(5, 0)','(0, 2)','(2, 5)'],a:0,e:'Cuando x = 0, y = 5.'},
  {q:'Si la pendiente de una recta es negativa, la recta…',o:['baja de izquierda a derecha','sube de izquierda a derecha','es horizontal','es vertical'],a:0,e:'Cada paso a la derecha, y disminuye.'},
  {q:'¿Cuál de estas rectas es horizontal?',o:['y = 4','y = 4x','y = x + 4','y = −4x + 1'],a:0,e:'Su pendiente es 0: y vale siempre 4.'},
  {q:'¿Cuál es la pendiente de la recta que pasa por (0, 1) y (2, 7)?',o:['3','6','4','2'],a:0,e:'(7 − 1) ÷ (2 − 0) = 6 ÷ 2 = 3.',h:'Lo que sube entre lo que avanza.'},
  {q:'En y = −x + 3, ¿cuánto vale y cuando x = 3?',o:['0','6','−6','3'],a:0,e:'−3 + 3 = 0.'}],5)}

/* 4 · Sistemas */
const A4=()=>card(`<h2>La idea</h2>
<p class="lead">Un <b>sistema de ecuaciones</b> son dos ecuaciones que deben cumplirse <b>a la vez</b>. Si cada una es una recta, la solución es el punto donde se cruzan.</p>
<div class="concept"><div><b>Una solución</b>Las rectas se cortan en un punto.</div><div><b>Ninguna solución</b>Las rectas son paralelas: misma pendiente, distinta ordenada.</div><div><b>Infinitas soluciones</b>Las dos ecuaciones son la misma recta.</div></div>
<div class="example"><b>Método de reducción:</b> en <span class="v">x + y = 10</span> y <span class="v">x − y = 4</span>, suma las dos ecuaciones: la <span class="v">y</span> desaparece y queda <span class="v">2x = 14</span>, así que <span class="v">x = 7</span>. Sustituye: 7 + <span class="v">y</span> = 10, luego <span class="v">y = 3</span>.</div>`)+
card(`<h2>Explora</h2><p class="lead">Cambia las rectas y observa dónde se cortan.</p>
<div class="lab"><div class="two"><div class="fig"><canvas id="cv4" aria-label="Gráfica del sistema"></canvas></div>
<div class="ctl"><h3>Recta azul · <span class="v">y = m₁x + b₁</span></h3><div class="row" style="margin-top:8px"><input id="m41" type="number" step="0.5" value="1" aria-label="m1"><input id="b41" type="number" value="1" aria-label="b1"></div>
<h3 style="margin-top:18px">Recta naranja · <span class="v">y = m₂x + b₂</span></h3><div class="row" style="margin-top:8px"><input id="m42" type="number" step="0.5" value="-1" aria-label="m2"><input id="b42" type="number" value="5" aria-label="b2"></div>
<div class="note" id="sol4"></div></div></div></div>`);
const P4=()=>card(`<h2>Practica: método de reducción</h2><p class="lead">Encuentra <span class="v">x</span> e <span class="v">y</span>. Consigue 3.</p><div class="lab" id="dr4"></div>`);
const E4=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 5 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
function I4(){const g=id=>+$('#'+id).value||0;
 const dr=graph($('#cv4'),()=>[{m:g('m41'),b:g('b41'),c:col('--co')},{m:g('m42'),b:g('b42'),c:col('--ac')}],()=>{const m1=g('m41'),m2=g('m42');if(m1===m2)return[];const x=(g('b42')-g('b41'))/(m1-m2),f=v=>Number.isInteger(v)?v:+v.toFixed(2);return[{x,y:m1*x+g('b41'),c:col('--ok'),t:`(${f(x)}, ${f(m1*x+g('b41'))})`}]});
 const up=()=>{const m1=g('m41'),b1=g('b41'),m2=g('m42'),b2=g('b42');
  $('#sol4').innerHTML=m1===m2?(b1===b2?'Son la <b>misma recta</b>: infinitas soluciones.':'Misma pendiente y distinta ordenada: son <b>paralelas</b>, no hay solución.'):'Las rectas se cortan en <b>un punto</b>: el sistema tiene una solución, marcada en verde.';dr()};
 ['m41','b41','m42','b42'].forEach(i=>$('#'+i).oninput=up);up();
 drill('#dr4',()=>{const x=ri(-6,6),y=ri(-6,6);return{t:'Sistema',q:`<i>x</i> + <i>y</i> = ${sg(x+y,true)}<br><i>x</i> − <i>y</i> = ${sg(x-y,true)}`,r:[x,y],lab:['x =','y ='],h:'Suma las dos ecuaciones: la y se cancela. Con la x que obtengas, vuelve a la primera ecuación para hallar y.'}},3,{xp:15});
 quiz('#qz',[
  {q:'En el sistema x + y = 10 y x − y = 2, ¿cuánto vale x?',o:['6','4','8','5'],a:0,e:'Sumando: 2x = 12, así que x = 6.'},
  {q:'En ese mismo sistema (x + y = 10, x − y = 2), ¿cuánto vale y?',o:['4','6','8','2'],a:0,e:'Si x = 6, entonces 6 + y = 10 e y = 4.'},
  {q:'Si dos rectas tienen la misma pendiente y distinta ordenada, el sistema…',o:['no tiene solución','tiene una solución','tiene dos soluciones','tiene infinitas soluciones'],a:0,e:'Son paralelas: nunca se cortan.'},
  {q:'Gráficamente, la solución de un sistema de dos rectas es…',o:['el punto donde se cortan','el punto donde cortan al eje x','la pendiente de la primera recta','el origen (0, 0)'],a:0,e:'Ese punto cumple las dos ecuaciones a la vez.'},
  {q:'¿Es (2, 3) solución de x + y = 5 y 2x − y = 1?',o:['Sí, cumple las dos','No, no cumple ninguna','Solo cumple la primera','Solo cumple la segunda'],a:0,e:'2 + 3 = 5 ✓ y 4 − 3 = 1 ✓.',h:'Sustituye x = 2 e y = 3 en cada ecuación.'},
  {q:'En el método de reducción, ¿qué se busca?',o:['Eliminar una incógnita sumando o restando las ecuaciones','Dibujar las dos rectas','Multiplicar todas las incógnitas','Despejar las dos incógnitas a la vez'],a:0,e:'Al eliminar una incógnita queda una ecuación sencilla.'}],5)}

/* 5 · Repaso final */
const A5=()=>card(`<h2>Antes del examen</h2><p class="lead">Este es el repaso de todo el curso de Álgebra. Recuerda los cuatro métodos clave:</p>
<div class="concept"><div><b>Evaluar</b>Sustituye la variable y respeta el orden: primero multiplicaciones, después sumas.</div><div><b>Ecuaciones</b>Haz lo mismo en los dos lados: primero quita lo que suma y luego lo que multiplica.</div><div><b>Pendiente</b>Lo que sube entre lo que avanza: (y₂ − y₁) ÷ (x₂ − x₁).</div><div><b>Sistemas</b>Suma o resta las ecuaciones para eliminar una incógnita.</div></div>`);
const P5=()=>card(`<h2>Práctica libre</h2><p class="lead">Ejercicios mezclados sin límite. Consigue 5 para calentar.</p><div class="lab" id="dr5"></div>`);
const E5=()=>card(`<h2>Examen final de Álgebra</h2><p class="lead">10 ejercicios generados al azar. Solo cuenta el primer intento; necesitas 8.</p><div class="lab" id="dr5e"></div>`);
const GEN=[
 ()=>{const a=nz(-6,7),b=ri(-9,9),x=ri(-5,6);return{t:'Evaluar',q:`Si <i>x</i> = ${x}, ¿cuánto vale ${lin(a,b)}?`,r:a*x+b,h:'Sustituye, multiplica y luego suma o resta.'}},
 ()=>{const a=nz(-5,6),b=nz(-12,12),x=ri(-8,9);return{t:'Ecuación',q:`${lin(a,b)} = ${sg(a*x+b,true)} &nbsp; · &nbsp; <i>x</i> = ?`,r:x,h:'Quita primero el término independiente y después divide entre el coeficiente.'}},
 ()=>{const x1=ri(-5,0),x2=ri(1,6),m=ri(-4,4),b=ri(-5,5);return{t:'Pendiente',q:`Pendiente de la recta por (${x1}, ${m*x1+b}) y (${x2}, ${m*x2+b})`,r:m,h:'m = (y₂ − y₁) ÷ (x₂ − x₁).'}},
 ()=>{const x=ri(-6,6),y=ri(-6,6);return{t:'Sistema',q:`<i>x</i> + <i>y</i> = ${x+y}, &nbsp; <i>x</i> − <i>y</i> = ${x-y} &nbsp; · &nbsp; <i>x</i> = ?`,r:x,h:'Suma las dos ecuaciones para eliminar la y.'}}];
function I5(){const g=()=>GEN[ri(0,3)]();drill('#dr5',g,5);drill('#dr5e',g,0,{exam:10,need:8})}

LUMEN.add('algebra',{n:'Álgebra',a:'Matemáticas · Secundaria',c:'#2f3df5',g:'x²',
 desc:'Aprende a pensar con letras y números: ecuaciones, funciones y sistemas, explicados paso a paso y con laboratorios que puedes tocar.',
 L:[{t:'Variables y expresiones',d:'15 min',a:A1,p:P1,e:E1,i:I1},{t:'Ecuaciones',d:'20 min',a:A2,p:P2,e:E2,i:I2},
 {t:'Funciones lineales',d:'20 min',a:A3,p:P3,e:E3,i:I3},{t:'Sistemas de ecuaciones',d:'20 min',a:A4,p:P4,e:E4,i:I4},{t:'Repaso y examen final',d:'25 min',a:A5,p:P5,e:E5,i:I5}]});
}
