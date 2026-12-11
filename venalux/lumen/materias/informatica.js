/* Lumen · Informática */
{const {$,ri,prog,msg,quiz,sorter,drill,explore,later,card,addXP,hintBtn,pista}=LUMEN;

/* 1 · Sistema binario */
const A1=()=>card(`<h2>La idea</h2><p class="lead">Los ordenadores solo distinguen dos estados: hay corriente o no la hay. Por eso guardan toda la información con dos dígitos, <b>0</b> y <b>1</b>.</p>
<div class="concept"><div><b>Bit</b>Un dígito binario: 0 o 1.</div><div><b>Byte</b>Un grupo de 8 bits. Puede guardar números del 0 al 255.</div><div><b>Valor de posición</b>De derecha a izquierda, cada posición vale el doble: 1, 2, 4, 8, 16, 32, 64, 128.</div></div>
<div class="example"><b>Ejemplo:</b> 1011 = 8 + 0 + 2 + 1 = <b>11</b>. Se suman solo las posiciones que tienen un 1.</div>`)+
card(`<h2>Explora</h2><p class="lead">Enciende y apaga los bits y observa el número decimal.</p><div class="lab"><div class="bits" id="bits"></div><div class="big" id="bdec" style="margin-top:20px"></div><p class="lead" style="text-align:center;margin:6px auto 0" id="bsum"></p></div>`);
const P1=()=>card(`<h2>Practica: forma el número</h2><p class="lead">Enciende los bits necesarios para escribir en binario el número <b id="btg" style="color:var(--cot);font-size:22px"></b>. Consigue 3.</p>
<div class="lab"><div class="bits" id="bits2"></div><div class="big" id="bdec2" style="margin-top:20px"></div>
<div class="row" style="margin-top:14px;justify-content:center"><button class="btn alt" id="bclr">Apagar todos</button><button class="btn alt" id="bnew">Otro número</button>${hintBtn('bh')}</div><div id="bho"></div><div class="msg" id="bm"></div><div id="pb"></div></div>`);
const E1=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 5 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
const VAL=[128,64,32,16,8,4,2,1];
function bitsUI(gridSel,decSel,onChange){let b=[0,0,0,0,0,0,0,0];const draw=()=>{$(gridSel).innerHTML=b.map((x,i)=>`<button class="bit ${x?'on':''}" data-i="${i}" aria-pressed="${!!x}">${x}<small>${VAL[i]}</small></button>`).join('');
 const sum=b.reduce((s,x,i)=>s+x*VAL[i],0);$(decSel).textContent=sum;document.querySelectorAll(gridSel+' .bit').forEach(e=>e.onclick=()=>{b[+e.dataset.i]^=1;draw()});onChange&&onChange(sum,b)};
 draw();return{clear(){b=b.map(()=>0);draw()}}}
function I1(){bitsUI('#bits','#bdec',(s,b)=>$('#bsum').textContent=b.some(Boolean)?b.map((x,i)=>x?VAL[i]:null).filter(Boolean).join(' + ')+' = '+s:'Toca un bit para encenderlo.');
 let T,hits=0,lock=false;const P=()=>$('#pb').innerHTML=prog(hits,3);
 const H=pista('#bh','#bho',()=>`Empieza por la izquierda: enciende el bit de mayor valor que no se pase de ${T}, réstalo y repite con lo que falte.`);
 const ui=bitsUI('#bits2','#bdec2',s=>{if(T!==undefined&&!lock&&s===T){lock=true;hits++;addXP(15,'+15 XP');msg('#bm',1,`¡Correcto! Has escrito ${T} en binario.`);P()}});
 const nt=()=>{T=ri(5,250);lock=false;H.reset();$('#btg').textContent=T;$('#bm').textContent='';ui.clear()};
 $('#bclr').onclick=()=>ui.clear();$('#bnew').onclick=nt;nt();P();
 quiz('#qz',[
  {q:'¿Qué número decimal es 101 en binario?',o:['5','3','101','6'],a:0,e:'4 + 0 + 1 = 5.'},
  {q:'¿Qué número decimal es 1111 en binario?',o:['15','4','16','1111'],a:0,e:'8 + 4 + 2 + 1 = 15.'},
  {q:'¿Cómo se escribe el número 8 en binario?',o:['1000','111','1010','1100'],a:0,e:'8 es la cuarta posición: 1000.',h:'¿Qué valor de posición es exactamente 8?'},
  {q:'¿Cuántos bits tiene un byte?',o:['8','2','10','16'],a:0,e:'Un byte son 8 bits.'},
  {q:'¿Cuál es el mayor número que cabe en un byte?',o:['255','256','128','8'],a:0,e:'Con los 8 bits encendidos: 128 + 64 + … + 1 = 255.'},
  {q:'¿Por qué los ordenadores usan el sistema binario?',o:['Porque sus circuitos solo distinguen dos estados: encendido y apagado','Porque es más fácil de leer para las personas','Porque ocupa menos que el decimal','Porque lo inventó un fabricante de ordenadores'],a:0,e:'Cada transistor está encendido o apagado: dos estados, dos dígitos.'}],5)}

/* 2 · Puertas lógicas */
const G={AND:{f:(a,b)=>a&&b,d:'Da 1 solo si las dos entradas son 1.'},OR:{f:(a,b)=>a||b,d:'Da 1 si al menos una entrada es 1.'},XOR:{f:(a,b)=>a!==b,d:'Da 1 si las entradas son distintas.'},NOT:{f:a=>!a,d:'Invierte la entrada A: 1 pasa a 0 y 0 pasa a 1.'}};
const A2=()=>card(`<h2>La idea</h2><p class="lead">Los procesadores toman decisiones con <b>puertas lógicas</b>: pequeños circuitos que reciben bits y devuelven un bit según una regla. Combinando millones de ellas se puede hacer cualquier cálculo.</p>
<div class="concept">${Object.entries(G).map(([k,v])=>`<div><b>${k}</b>${v.d}</div>`).join('')}</div>
<div class="example">Una <b>tabla de verdad</b> muestra la salida de una puerta para todas las combinaciones de entradas posibles.</div>`)+
card(`<h2>Explora</h2><div class="lab"><div class="two"><div><div class="row" style="justify-content:center">${Object.keys(G).map(k=>`<button class="btn alt" data-g="${k}">${k}</button>`).join('')}</div>
<div class="row" style="justify-content:center;margin-top:22px;gap:26px"><div style="text-align:center"><div class="ui" style="font-weight:700">Entrada A</div><button class="btn alt toggle" id="ta">0</button></div>
<div style="text-align:center"><div class="ui" style="font-weight:700">Entrada B</div><button class="btn alt toggle" id="tb">0</button></div>
<div style="text-align:center"><div class="ui" style="font-weight:700;margin-bottom:8px">Salida</div><div class="lamp" id="lamp"></div></div></div><div class="note" id="gd"></div></div>
<div><h3>Tabla de verdad</h3><table class="tt" id="tt"></table></div></div></div>`);
const P2=()=>card(`<h2>Practica: predice la salida</h2><p class="lead">Sin mirar la tabla, ¿qué devuelve cada puerta? Consigue 5.</p><div class="lab" id="dr2"></div>`);
const E2=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 4 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
function I2(){let g='AND',A=0,B=0;const draw=()=>{const out=G[g].f(A,B)?1:0;
 document.querySelectorAll('[data-g]').forEach(b=>{b.className='btn '+(b.dataset.g===g?'':'alt');b.onclick=()=>{g=b.dataset.g;draw()}});
 $('#ta').textContent=A;$('#tb').textContent=B;$('#ta').classList.toggle('on',!!A);$('#tb').classList.toggle('on',!!B);$('#tb').disabled=g==='NOT';
 $('#lamp').classList.toggle('on',!!out);$('#gd').innerHTML=`<b>${g}</b>: ${G[g].d} Salida actual: <b>${out}</b>.`;
 const rows=g==='NOT'?[[0],[1]]:[[0,0],[0,1],[1,0],[1,1]];
 $('#tt').innerHTML=`<tr><th>A</th>${g==='NOT'?'':'<th>B</th>'}<th>Salida</th></tr>`+rows.map(r=>`<tr class="${r[0]===A&&(g==='NOT'||r[1]===B)?'cur':''}"><td>${r[0]}</td>${g==='NOT'?'':`<td>${r[1]}</td>`}<td>${G[g].f(r[0],r[1])?1:0}</td></tr>`).join('')};
 $('#ta').onclick=()=>{A^=1;draw()};$('#tb').onclick=()=>{B^=1;draw()};draw();
 drill('#dr2',()=>{const k=Object.keys(G)[ri(0,3)],a=ri(0,1),b=ri(0,1);return{t:k,q:k==='NOT'?`NOT(${a}) = ?`:`${a} ${k} ${b} = ?`,opts:['0','1'],r:String(G[k].f(a,b)?1:0),h:G[k].d}},5);
 quiz('#qz',[
  {q:'Una puerta AND recibe A = 1 y B = 0. ¿Qué devuelve?',o:['0','1'],a:0,e:'AND solo da 1 cuando las dos entradas son 1.'},
  {q:'Una puerta OR recibe A = 0 y B = 1. ¿Qué devuelve?',o:['1','0'],a:0,e:'OR da 1 si al menos una entrada es 1.'},
  {q:'¿Qué puerta da 1 solo cuando las entradas son distintas?',o:['XOR','AND','OR','NOT'],a:0,e:'XOR significa «o exclusivo»: una u otra, pero no las dos.'},
  {q:'Si la entrada de una puerta NOT es 0, la salida es…',o:['1','0'],a:0,e:'NOT invierte la entrada.'},
  {q:'¿Cuántas filas tiene la tabla de verdad de una puerta de dos entradas?',o:['4','2','8','3'],a:0,e:'Dos entradas con dos valores cada una: 2 × 2 = 4 combinaciones.',h:'Cuenta todas las combinaciones posibles de A y B.'}],4)}

/* 3 · Hardware y software */
const A3=()=>card(`<h2>La idea</h2><p class="lead">Un ordenador tiene dos partes que se necesitan mutuamente.</p>
<div class="concept"><div><b>Hardware</b>La parte física, lo que puedes tocar: procesador, memoria, disco, pantalla, teclado…</div><div><b>Software</b>Los programas: instrucciones que le dicen al hardware qué hacer.</div>
<div><b>Sistema operativo</b>El software principal (Windows, macOS, Linux, Android). Gestiona el hardware y permite usar las demás aplicaciones.</div><div><b>Periféricos</b>De <b>entrada</b> (teclado, ratón, micrófono) o de <b>salida</b> (pantalla, impresora, altavoces).</div></div>
<div class="concept"><div><b>CPU</b>El procesador: ejecuta las instrucciones de los programas.</div><div><b>Memoria RAM</b>Guarda lo que se está usando ahora. Se borra al apagar.</div><div><b>Almacenamiento</b>Disco duro o SSD: guarda los archivos aunque se apague el equipo.</div></div>`);
const P3=()=>card(`<h2>Practica: clasifica</h2><div class="lab" id="srt"></div>`);
const E3=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 4 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
function I3(){sorter('#srt',['Hardware','Software'],[
 {t:'Teclado',c:0},{t:'Procesador (CPU)',c:0},{t:'Memoria RAM',c:0},{t:'Disco duro',c:0},{t:'Monitor',c:0},
 {t:'Navegador web',c:1},{t:'Sistema operativo',c:1},{t:'Hoja de cálculo',c:1},{t:'Antivirus',c:1},{t:'Videojuego',c:1,h:'Piensa en si es algo físico o un conjunto de instrucciones, aunque venga en un disco.'}],{nc:true});
 quiz('#qz',[
  {q:'¿Cuál de estos es un periférico de entrada?',o:['Teclado','Monitor','Impresora','Altavoz'],a:0,e:'Sirve para introducir información en el ordenador.'},
  {q:'¿Cuál de estos es un periférico de salida?',o:['Impresora','Ratón','Micrófono','Escáner'],a:0,e:'Saca información del ordenador al mundo exterior.'},
  {q:'¿Qué es el sistema operativo?',o:['El programa que gestiona el hardware y permite usar las demás aplicaciones','Un componente físico de la placa base','Un tipo de virus','Un periférico de entrada'],a:0,e:'Ejemplos: Windows, macOS, Linux, Android.'},
  {q:'¿Qué memoria se borra al apagar el ordenador?',o:['La memoria RAM','El disco duro','El SSD','Una memoria USB'],a:0,e:'La RAM es memoria temporal de trabajo.'},
  {q:'¿Qué hace la CPU?',o:['Ejecuta las instrucciones de los programas','Muestra las imágenes','Guarda los archivos para siempre','Conecta a internet'],a:0,e:'Es el «cerebro» que procesa las instrucciones.'}],4)}

/* 4 · Algoritmos */
const A4=()=>card(`<h2>La idea</h2><p class="lead">Un <b>algoritmo</b> es una lista de pasos ordenados y precisos para resolver un problema. Los programas son algoritmos escritos para un ordenador.</p>
<div class="concept"><div><b>Secuencia</b>Los pasos se ejecutan uno detrás de otro, en orden.</div>
<div><b>Condición</b><i>Si</i> ocurre algo, haz una cosa; <i>si no</i>, haz otra. En programación: <code>if / else</code>.</div>
<div><b>Bucle</b>Repite unos pasos varias veces o <i>mientras</i> se cumpla algo. En programación: <code>for</code>, <code>while</code>.</div>
<div><b>Variable</b>Una caja con nombre donde se guarda un dato que puede cambiar: puntos = 0.</div></div>
<div class="example"><b>Ejemplo:</b> «Mientras haya platos sucios: coge un plato, lávalo, sécalo». Es un bucle con una condición.</div>`);
const P4=()=>card(`<h2>Practica: ordena el algoritmo</h2><p class="lead">Coloca los pasos para preparar un vaso de cacao.</p><div class="lab" id="ord"></div>`)+card(`<h2>Practica: ¿qué estructura es?</h2><div class="lab" id="srt"></div>`);
function I4(){LUMEN.order('#ord',[{t:'Coger un vaso limpio',y:1,yl:'Paso 1'},{t:'Echar leche en el vaso',y:2,yl:'Paso 2'},{t:'Añadir dos cucharadas de cacao',y:3,yl:'Paso 3'},{t:'Remover hasta que no queden grumos',y:4,yl:'Paso 4'},{t:'Beber',y:5,yl:'Paso 5'}],'¡Algoritmo correcto!',{nc:true});
 sorter('#srt',['Secuencia','Condición','Bucle'],[{t:'Primero me levanto, luego desayuno',c:0},{t:'Enciende el ordenador y abre el navegador',c:0},{t:'Si llueve, coge el paraguas',c:1},{t:'Si la nota es 5 o más, apruebas; si no, suspendes',c:1},{t:'Mientras haya platos sucios, lava uno',c:2},{t:'Repite 10 veces: salta',c:2},{t:'Para cada alumno de la lista, pasa lista',c:2,h:'«Para cada» repite la misma acción con cada elemento.'}],{nc:true});
 quiz('#qz',[
  {q:'¿Qué es un algoritmo?',o:['Una lista de pasos ordenados para resolver un problema','Un tipo de ordenador','Un virus','Un lenguaje humano'],a:0,e:'Pasos precisos y ordenados.'},
  {q:'¿Qué estructura usarías para «repetir 100 veces»?',o:['Un bucle','Una condición','Una variable','Una secuencia'],a:0,e:'Los bucles repiten acciones.'},
  {q:'En programación, «if / else» es…',o:['una condición','un bucle','una variable','un error'],a:0,e:'Elige un camino según se cumpla o no algo.'},
  {q:'puntos = 0; luego puntos = puntos + 10. ¿Cuánto vale puntos?',o:['10','0','100','puntos'],a:0,e:'La variable empieza en 0 y se le suman 10.',h:'Sigue los pasos en orden, uno a uno.'},
  {q:'¿Por qué el orden importa en un algoritmo?',o:['Porque cambiar el orden puede dar otro resultado o fallar','No importa','Solo importa en matemáticas','Porque el ordenador es lento'],a:0,e:'Si remueves antes de echar la leche, no hay cacao.'}],4)}
const E4=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 4 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);

/* ===== Bloque de programación y seguridad digital (lecciones 5 a 8) ===== */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
/* pinta pseudocódigo: palabras clave en color, textos entre comillas y comentarios; cur = línea activa, skip = líneas que no se ejecutan */
const KW=/\b(si no, si|si no|si|mientras|repetir|veces|para|desde|hasta|mostrar|y|o|verdadero|falso)\b/g;
function paint(line){return esc(line).replace(/(&quot;|")(.*?)("|&quot;)/g,'<span class="s">"$2"</span>').replace(/(#.*)$/,'<span class="c">$1</span>').replace(KW,(m)=>`<span class="k">${m}</span>`)}
function code(lines,cur=-1,skip=[]){return `<div class="code" role="img" aria-label="Programa">${lines.map((l,i)=>`<div class="${i===cur?'cur':''} ${skip.includes(i)?'skip':''}">${paint(l)||' '}</div>`).join('')}</div>`}
const EVI=n=>card(`<h2>Evaluación</h2><p class="lead">Responde sin mirar la teoría. Necesitas ${n} aciertos al primer intento.</p><div class="lab" id="qz"></div>`);

/* 5 · Variables y tipos de datos */
const A5=()=>card(`<h2>La idea</h2><p class="lead">Una <b>variable</b> es una caja con nombre donde el programa guarda un dato. El dato puede cambiar mientras el programa funciona: por eso se llama <i>variable</i>.</p>
<div class="concept"><div><b>Asignar</b><code>vidas = 3</code> guarda el 3 en la caja <code>vidas</code>. En programación el signo = no significa «es igual», sino «guarda».</div>
<div><b>Cambiar</b><code>vidas = vidas - 1</code> lee lo que hay en la caja, le resta 1 y guarda el resultado en la misma caja.</div>
<div><b>Nombre</b>Usa nombres que expliquen el dato: <code>puntos</code> se entiende mejor que <code>p</code>. Sin espacios ni tildes.</div></div>
<h3 style="margin-top:20px">Tipos de datos</h3>
<div class="concept"><div><b>Número entero</b>Sin decimales: <code>17</code>, <code>-4</code>, <code>0</code>.</div><div><b>Número decimal</b>Con punto decimal: <code>3.5</code>, <code>0.75</code>.</div>
<div><b>Texto</b>Siempre entre comillas: <code>"Ana"</code>, <code>"Hola"</code>.</div><div><b>Booleano</b>Solo dos valores: <code>verdadero</code> o <code>falso</code>. Se usa para decidir.</div></div>
<div class="example"><b>Fíjate:</b> <code>25</code> es un número y se puede sumar; <code>"25"</code> es un texto, aunque se vea igual.</div>`)+
card(`<h2>Explora: ejecuta el programa paso a paso</h2><p class="lead">Pulsa «Siguiente línea» y mira cómo cambian las cajas.</p><div class="lab">
<div class="row" style="justify-content:center" id="tprog"></div>
<div class="two" style="margin-top:16px"><div id="tcode"></div><div><h3>Variables</h3><table class="tt" id="tvar"></table><div class="note" id="tnote"></div></div></div>
<div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="tnext">Siguiente línea</button><button class="btn alt" id="treset">Empezar de nuevo</button></div></div>`);
const P5=()=>card(`<h2>Practica: ¿de qué tipo es cada dato?</h2><div class="lab" id="srt"></div>`)+
card(`<h2>Practica: sigue el programa</h2><p class="lead">Lee el programa línea a línea y escribe cuánto vale la variable al final. Consigue 4.</p><div class="lab" id="dr5"></div>`);
const PROGS=[
 {n:'Videojuego',L:['puntos = 0','vidas = 3','puntos = puntos + 50','vidas = vidas - 1','puntos = puntos * 2'],
  run:[v=>v.puntos=0,v=>v.vidas=3,v=>v.puntos+=50,v=>v.vidas-=1,v=>v.puntos*=2],
  why:['Se crea la caja «puntos» con un 0 dentro.','Se crea la caja «vidas» con un 3.','Lee puntos (0), le suma 50 y guarda 50.','Lee vidas (3), le resta 1 y guarda 2.','Lee puntos (50), lo multiplica por 2 y guarda 100.']},
 {n:'Tienda',L:['precio = 12','cantidad = 3','total = precio * cantidad','descuento = 6','total = total - descuento'],
  run:[v=>v.precio=12,v=>v.cantidad=3,v=>v.total=v.precio*v.cantidad,v=>v.descuento=6,v=>v.total-=v.descuento],
  why:['Se guarda el precio de un producto.','Se guarda cuántos compramos.','Multiplica 12 × 3 y guarda 36 en «total».','Se guarda el descuento.','Lee total (36), le resta 6 y guarda 30.']},
 {n:'Intercambio',L:['a = 5','b = 9','aux = a','a = b','b = aux'],
  run:[v=>v.a=5,v=>v.b=9,v=>v.aux=v.a,v=>v.a=v.b,v=>v.b=v.aux],
  why:['Guarda 5 en a.','Guarda 9 en b.','Copia el valor de a (5) en una caja auxiliar.','Copia b (9) en a. El 5 de a se habría perdido si no estuviera en aux.','Copia aux (5) en b. ¡Han intercambiado sus valores!']}];
function I5(){let pr=0,ln=0,v={};
 const draw=()=>{const P=PROGS[pr];$('#tprog').innerHTML=PROGS.map((p,i)=>`<button class="btn ${i===pr?'':'alt'}" data-pr="${i}">${p.n}</button>`).join('');
  document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{pr=+b.dataset.pr;ln=0;v={};draw()});
  $('#tcode').innerHTML=code(P.L,ln<P.L.length?ln:-1);const ks=Object.keys(v);
  $('#tvar').innerHTML=ks.length?`<tr><th>Caja</th><th>Valor</th></tr>`+ks.map(k=>`<tr><td><code>${k}</code></td><td>${v[k]}</td></tr>`).join(''):'<tr><td>Todavía no hay variables.</td></tr>';
  $('#tnote').innerHTML=ln===0?'La línea marcada es la que se ejecutará ahora.':`<b>Línea ${ln}:</b> ${P.why[ln-1]}`;$('#tnext').disabled=ln>=P.L.length};
 $('#tnext').onclick=()=>{const P=PROGS[pr];if(ln<P.L.length){P.run[ln](v);ln++;if(ln===P.L.length)addXP(3,'Programa ejecutado · +3 XP');draw()}};
 $('#treset').onclick=()=>{ln=0;v={};draw()};draw();
 sorter('#srt',['Número entero','Número decimal','Texto','Booleano'],[
  {t:'17',c:0},{t:'-4',c:0},{t:'2026',c:0},{t:'3.5',c:1},{t:'0.75',c:1},{t:'"Hola"',c:2},{t:'"Ana"',c:2},{t:'"25"',c:2,h:'Fíjate en lo que rodea al número.'},
  {t:'verdadero',c:3},{t:'falso',c:3}],{nc:true});
 drill('#dr5',()=>{const a=ri(2,9),b=ri(2,9),c=ri(2,4),k=ri(0,3);let L,r,ask;
  if(k===0){L=[`x = ${a}`,`x = x + ${b}`,`x = x * ${c}`];r=(a+b)*c;ask='x'}
  else if(k===1){L=[`a = ${a}`,`b = ${b}`,`a = a + b`,`b = a - ${c}`];r=a+b-c;ask='b'}
  else if(k===2){L=[`monedas = ${a*10}`,`monedas = monedas - ${b}`,`monedas = monedas + ${c}`];r=a*10-b+c;ask='monedas'}
  else{L=[`n = ${a}`,`m = n`,`n = ${b}`];r=a;ask='m'}
  return{t:'Traza',q:`<div style="max-width:340px;margin:0 auto;text-align:left;font-size:16px">${code(L)}</div><div class="ui" style="font-size:20px;margin-top:12px">¿Cuánto vale <code>${ask}</code> al final?</div>`,r,
   h:k===3?'Cuando se copia una variable en otra, se copia el valor que tiene en ese momento. Lo que pase después con la primera no cambia la copia.':'Haz una tabla en un papel: escribe el valor de cada variable después de cada línea, en orden, de arriba abajo.'}},4);
 quiz('#qz',[
  {q:'Después de <code>vidas = 3</code> y <code>vidas = vidas - 1</code>, ¿cuánto vale vidas?',o:['2','3','-1','vidas - 1'],a:0,e:'Se lee el 3, se le resta 1 y se guarda 2.'},
  {q:'¿Qué tipo de dato es <code>"2026"</code>?',o:['Texto','Número entero','Número decimal','Booleano'],a:0,e:'Va entre comillas, así que es texto.',h:'Mira bien los símbolos que lo rodean.'},
  {q:'¿Qué significa el signo = en <code>edad = 14</code>?',o:['Guarda 14 en la variable edad','Comprueba si edad vale 14','Que edad y 14 siempre serán iguales','Que hay un error'],a:0,e:'En programación, = asigna un valor.'},
  {q:'¿Qué tipo de dato usarías para guardar si una puerta está abierta?',o:['Booleano','Texto','Número decimal','Número entero'],a:0,e:'Solo hay dos posibilidades: verdadero o falso.'},
  {q:'<code>a = 4</code>, <code>b = a</code>, <code>a = 10</code>. ¿Cuánto vale b?',o:['4','10','14','a'],a:0,e:'b copió el 4 cuando a valía 4; cambiar a después no cambia b.'},
  {q:'¿Cuál es el mejor nombre para una variable que guarda la nota de un examen?',o:['nota_examen','n','la nota del examen','x2'],a:0,e:'Describe el dato y no tiene espacios.'}],4)}

/* 6 · Condicionales */
const A6=()=>card(`<h2>La idea</h2><p class="lead">Un programa toma decisiones con <b>condicionales</b>: comprueba una condición y, según sea verdadera o falsa, sigue un camino u otro.</p>
<div class="two"><div>${code(['si nota >= 5:','    mostrar("Aprobado")','si no:','    mostrar("Suspenso")'])}</div>
<div class="concept" style="margin-top:0"><div><b>si</b>Si la condición es verdadera, ejecuta las líneas de debajo (las que tienen sangría).</div><div><b>si no</b>Si la condición es falsa, ejecuta este otro camino.</div><div><b>si no, si</b>Comprueba otra condición. Se revisan de arriba abajo y solo se entra en la primera que se cumple.</div></div></div>
<h3 style="margin-top:20px">Comparaciones</h3>
<div class="concept"><div><b>==</b>igual a</div><div><b>!=</b>distinto de</div><div><b>&gt; y &lt;</b>mayor que, menor que</div><div><b>&gt;= y &lt;=</b>mayor o igual, menor o igual</div></div>
<div class="example">Las condiciones se unen con <b>y</b> (deben cumplirse las dos, como la puerta AND) u <b>o</b> (basta con una, como la puerta OR).</div>`)+
card(`<h2>Explora: el programa decide</h2><p class="lead">Mueve la nota y mira qué camino sigue el programa. Las líneas apagadas no se ejecutan.</p><div class="lab"><div class="two"><div id="ccode"></div>
<div><label class="ui" for="cnota" style="font-weight:700">nota = <span id="cval"></span></label><input type="range" id="cnota" min="0" max="10" step="1" value="6"><div class="note" id="cout"></div></div></div></div>`)+
card(`<h2>Explora: «y» y «o»</h2><p class="lead">La puerta del nivel se abre según esta condición. Cambia los datos del jugador.</p><div class="lab"><div class="two"><div id="lcode"></div>
<div><div class="row"><button class="btn alt toggle" id="lk">llave = falso</button><button class="btn alt toggle" id="le">energía = falso</button></div><div class="row" style="margin-top:10px"><button class="btn" data-op="y">Usar «y»</button><button class="btn alt" data-op="o">Usar «o»</button></div>
<div style="margin-top:16px"><div class="lamp" id="llamp"></div></div><div class="note" id="lout"></div></div></div></div>`);
const P6=()=>card(`<h2>Practica: ¿qué muestra el programa?</h2><p class="lead">Consigue 5 aciertos.</p><div class="lab" id="dr6"></div>`);
const NOTA=[['si nota >= 9:','    mostrar("Sobresaliente")','si no, si nota >= 5:','    mostrar("Aprobado")','si no:','    mostrar("Suspenso")']];
function I6(){const draw=()=>{const n=+$('#cnota').value,br=n>=9?0:n>=5?1:2,run=[[0,1],[0,2,3],[0,2,4,5]][br],L=NOTA[0];
  $('#cval').textContent=n;$('#ccode').innerHTML=code(L,-1,L.map((_,i)=>i).filter(i=>!run.includes(i)));
  $('#cout').innerHTML=`Se muestra: <b>${['Sobresaliente','Aprobado','Suspenso'][br]}</b>. ${br===0?'La primera condición es verdadera, así que las demás ni se comprueban.':br===1?`${n} >= 9 es falso; se pasa a la segunda condición, ${n} >= 5, que es verdadera.`:'Ninguna condición se cumple, así que se ejecuta el camino de «si no».'}`};
 $('#cnota').oninput=draw;draw();let K=false,E=false,op='y',tried=new Set();
 const dl=()=>{const open=op==='y'?K&&E:K||E;$('#lcode').innerHTML=code([`si llave == verdadero ${op} energía > 0:`,'    abrir_puerta()','si no:','    mostrar("La puerta sigue cerrada")'],-1,open?[2,3]:[1]);
  $('#lk').textContent='llave = '+(K?'verdadero':'falso');$('#le').textContent=(E?'energía = 40':'energía = 0');$('#lk').classList.toggle('on',K);$('#le').classList.toggle('on',E);
  document.querySelectorAll('[data-op]').forEach(b=>b.className='btn '+(b.dataset.op===op?'':'alt'));$('#llamp').classList.toggle('on',open);
  $('#lout').innerHTML=open?'<b>Puerta abierta.</b>':'<b>Puerta cerrada.</b>';tried.add(op+K+E);if(tried.size===8){tried.add('x');addXP(3,'Todas las combinaciones probadas · +3 XP')}};
 $('#lk').onclick=()=>{K=!K;dl()};$('#le').onclick=()=>{E=!E;dl()};document.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{op=b.dataset.op;dl()});dl();
 drill('#dr6',()=>{const k=ri(0,2);
  if(k===0){const ops=[['>=','mayor o igual que'],['<=','menor o igual que'],['>','mayor que'],['<','menor que'],['==','igual a'],['!=','distinto de']],[o,d]=ops[ri(0,5)],a=ri(1,9),b=ri(0,2)?a:ri(1,9);
   const f={'>=':a>=b,'<=':a<=b,'>':a>b,'<':a<b,'==':a===b,'!=':a!==b}[o];return{t:'Comparación',q:`${a} <span style="color:var(--act)">${esc(o)}</span> ${b}`,opts:['verdadero','falso'],r:f?'verdadero':'falso',h:`El signo ${esc(o)} significa «${d}».`}}
  if(k===1){const t=ri(10,35),u=ri(18,28);const L=[`temperatura = ${t}`,`si temperatura > ${u}:`,'    mostrar("Hace calor")','si no:','    mostrar("No hace calor")'];
   return{t:'Condicional',q:`<div style="max-width:380px;margin:0 auto;text-align:left;font-size:16px">${code(L)}</div>`,opts:['Hace calor','No hace calor'],r:t>u?'Hace calor':'No hace calor',h:'Sustituye la variable por su valor en la condición y decide si la frase es verdadera o falsa.'}}
  const e=ri(8,20),L=[`edad = ${e}`,'si edad >= 18:','    mostrar("Adulto")','si no, si edad >= 13:','    mostrar("Adolescente")','si no:','    mostrar("Niño")'];
  return{t:'Varios caminos',q:`<div style="max-width:380px;margin:0 auto;text-align:left;font-size:16px">${code(L)}</div>`,opts:['Adulto','Adolescente','Niño'],r:e>=18?'Adulto':e>=13?'Adolescente':'Niño',h:'Las condiciones se revisan de arriba abajo: el programa entra en la primera que sea verdadera y se salta todas las demás.'}},5);
 quiz('#qz',[
  {q:'¿Qué devuelve la comparación <code>8 &gt;= 8</code>?',o:['verdadero','falso'],a:0,e:'«Mayor o igual» se cumple también cuando son iguales.'},
  {q:'<code>si x &gt; 10: mostrar("A") si no: mostrar("B")</code>. Si x vale 10, se muestra…',o:['B','A','A y B','Nada'],a:0,e:'10 > 10 es falso, así que va por «si no».'},
  {q:'¿Qué operador significa «distinto de»?',o:['!=','==','=','>='],a:0,e:'!= es verdadero cuando los dos valores son diferentes.'},
  {q:'«si llueve y hace frío». ¿Cuándo es verdadera esta condición?',o:['Solo cuando llueve y hace frío a la vez','Cuando llueve o hace frío','Nunca','Siempre'],a:0,e:'Con «y» deben cumplirse las dos partes, como en la puerta AND.'},
  {q:'En una cadena de «si / si no, si / si no», ¿cuántos caminos se ejecutan como máximo?',o:['Uno','Todos los que se cumplan','Dos','Ninguno'],a:0,e:'Se entra en la primera condición verdadera y el resto se salta.',h:'Recuerda la nota de 10 en el laboratorio: ¿se mostró más de un mensaje?'},
  {q:'¿Cuál es la diferencia entre <code>=</code> y <code>==</code>?',o:['= guarda un valor; == compara dos valores','Son lo mismo','= compara; == guarda','== solo sirve para textos'],a:0,e:'Confundirlos es uno de los errores más comunes al programar.'}],5)}

/* 7 · Bucles */
const A7=()=>card(`<h2>La idea</h2><p class="lead">Un <b>bucle</b> repite unas instrucciones. Así un programa corto puede hacer un trabajo muy largo sin escribir lo mismo cien veces.</p>
<div class="concept"><div><b>repetir N veces</b>Repite el bloque un número fijo de veces.</div><div><b>para i desde 1 hasta N</b>Repite y además cuenta: la variable <code>i</code> vale 1, luego 2, luego 3…</div>
<div><b>mientras</b>Repite mientras la condición sea verdadera. Si nunca deja de serlo, el programa no termina: es un <b>bucle infinito</b>.</div></div>
<div class="two" style="margin-top:14px"><div>${code(['vidas = 3','mientras vidas > 0:','    jugar_ronda()','    vidas = vidas - 1','mostrar("Fin de la partida")'])}</div>
<div class="example" style="margin-top:0">Cada vuelta resta una vida. Cuando <code>vidas</code> llega a 0, la condición es falsa, el bucle termina y el programa sigue con la última línea. Si olvidaras la línea 4, el juego no acabaría nunca.</div></div>`)+
card(`<h2>Explora: el acumulador</h2><p class="lead">Este bucle suma los números del 1 al N. Cambia N y mira cada vuelta.</p><div class="lab"><div class="two"><div id="acode"></div>
<div><label class="ui" for="an" style="font-weight:700">N = <span id="anv"></span></label><input type="range" id="an" min="1" max="10" value="4"><table class="tt" id="atab"></table></div></div></div>`);
const P7=()=>card(`<h2>Practica: programa al robot</h2><p class="lead">Lleva al robot hasta la estrella. Cada nivel tiene un límite de bloques, así que tendrás que usar <b>Repetir</b>. Supera los 3 niveles.</p>
<div class="lab"><div class="row" id="rlv" style="justify-content:center"></div><p class="lead" id="rgoal" style="text-align:center;margin:10px auto 0;font-size:15.5px"></p>
<div class="two" style="margin-top:14px"><div class="grid6" id="rgrid" aria-label="Tablero del robot"></div>
<div><div class="row"><button class="btn alt" data-c="A">↑ Avanzar</button><button class="btn alt" data-c="I">↶ Girar izquierda</button><button class="btn alt" data-c="D">↷ Girar derecha</button></div>
<div id="rprog" style="margin-top:12px"></div>
<div class="row" style="margin-top:10px"><label class="ui" for="rrep" style="font-weight:700">Repetir todo</label><select id="rrep" style="width:90px">${[1,2,3,4,5,6].map(n=>`<option value="${n}">${n} ${n===1?'vez':'veces'}</option>`).join('')}</select></div>
<div class="row" style="margin-top:12px"><button class="btn" id="rrun">Ejecutar</button><button class="btn alt" id="rdel">Borrar último</button><button class="btn alt" id="rclr">Borrar todo</button>${hintBtn('rh')}</div><div id="rho"></div><div class="msg" id="rm"></div><div id="rp"></div></div></div></div>`)+
card(`<h2>Practica: ¿cuántas veces?</h2><p class="lead">Consigue 4 aciertos.</p><div class="lab" id="dr7"></div>`);
/* d: 0 este, 1 sur, 2 oeste, 3 norte */
const LV=[{s:[0,2,0],g:[5,2],max:1,walls:[],h:'El camino es una línea recta. Cuenta las casillas que hay hasta la estrella: ¿cuántas veces hay que repetir un solo bloque?'},
 {s:[0,5,0],g:[3,2],max:4,walls:[[1,3],[2,2],[0,2]],h:'Mira la escalera: el robot sube un escalón con un pequeño grupo de bloques. Escribe solo un escalón y repítelo.'},
 {s:[0,5,0],g:[4,3],max:5,walls:[[1,4],[3,3],[0,3],[2,2],[5,4]],h:'Cada escalón de este nivel es más ancho que alto. Escribe los bloques de un escalón y cuenta cuántos escalones hay.'}];
const DIR=[[1,0],[0,1],[-1,0],[0,-1]],ARW=['→','↓','←','↑'];
function I7(){const L=['total = 0','para i desde 1 hasta N:','    total = total + i','mostrar(total)'];
 const da=()=>{const n=+$('#an').value;$('#anv').textContent=n;$('#acode').innerHTML=code(L.map(l=>l.replace('N',n)));let t=0,rows='';for(let i=1;i<=n;i++){t+=i;rows+=`<tr><td>${i}</td><td>${t-i} + ${i}</td><td>${t}</td></tr>`}
  $('#atab').innerHTML=`<tr><th>Vuelta (i)</th><th>Operación</th><th>total</th></tr>${rows}<tr class="cur"><td colspan="3">El bucle dio ${n} ${n===1?'vuelta':'vueltas'} y muestra ${t}</td></tr>`};
 $('#an').oninput=da;da();
 let lv=0,cmds=[],won=new Set(),busy=false;const P=()=>$('#rp').innerHTML=prog(won.size,3);
 const H=pista('#rh','#rho',()=>LV[lv].h);
 const grid=(r)=>{const V=LV[lv];let h='';for(let y=0;y<6;y++)for(let x=0;x<6;x++){const w=V.walls.some(c=>c[0]===x&&c[1]===y),g=V.g[0]===x&&V.g[1]===y,me=r&&r[0]===x&&r[1]===y;
   h+=`<div class="cell ${w?'wall':''} ${g?'goal':''}">${me?`<span class="bot">${ARW[r[2]]}</span>`:g?'★':''}</div>`}$('#rgrid').innerHTML=h};
 const pp=()=>{$('#rprog').innerHTML=cmds.length?code(['repetir '+$('#rrep').value+' veces:',...cmds.map(c=>'    '+{A:'avanzar()',I:'girar_izquierda()',D:'girar_derecha()'}[c])]):'<div class="note" style="margin-top:0">Toca los botones para añadir bloques a tu programa.</div>'};
 const lvUI=()=>{$('#rlv').innerHTML=LV.map((v,i)=>`<button class="btn ${i===lv?'':'alt'}" data-lv="${i}">Nivel ${i+1}${won.has(i)?' ✓':''}</button>`).join('');
  document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{if(busy)return;lv=+b.dataset.lv;cmds=[];$('#rrep').value=1;H.reset();$('#rm').textContent='';lvUI();grid(LV[lv].s);pp()});
  $('#rgoal').innerHTML=`Máximo <b>${LV[lv].max} ${LV[lv].max===1?'bloque':'bloques'}</b>. Los cuadros oscuros son muros.`};
 document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(busy)return;if(cmds.length>=LV[lv].max){msg('#rm',0,`Este nivel permite como máximo ${LV[lv].max} ${LV[lv].max===1?'bloque':'bloques'}. Piensa qué parte se repite.`);return}cmds.push(b.dataset.c);msg('#rm',null,'');pp()});
 $('#rrep').onchange=pp;$('#rdel').onclick=()=>{if(busy)return;cmds.pop();pp()};$('#rclr').onclick=()=>{if(busy)return;cmds=[];pp();grid(LV[lv].s)};
 $('#rrun').onclick=()=>{if(busy||!cmds.length)return;busy=true;const V=LV[lv],steps=[];const n=+$('#rrep').value;for(let k=0;k<n;k++)steps.push(...cmds);
  let r=V.s.slice(),i=0;grid(r);msg('#rm',null,'Ejecutando…');
  const tick=()=>{if(i>=steps.length){busy=false;if(r[0]===V.g[0]&&r[1]===V.g[1]){if(!won.has(lv)){won.add(lv);addXP(10,'+10 XP');}msg('#rm',1,`¡Lo lograste con ${cmds.length} ${cmds.length===1?'bloque':'bloques'} repetidos ${n} ${n===1?'vez':'veces'}!`);lvUI();P()}
    else msg('#rm',0,'El programa terminó, pero el robot no está en la estrella. Sigue su recorrido con el dedo y corrige.');return}
   const c=steps[i++];if(c==='I')r[2]=(r[2]+3)%4;else if(c==='D')r[2]=(r[2]+1)%4;else{const nx=r[0]+DIR[r[2]][0],ny=r[1]+DIR[r[2]][1];
    if(nx<0||ny<0||nx>5||ny>5||V.walls.some(w=>w[0]===nx&&w[1]===ny)){busy=false;msg('#rm',0,'¡Choque! El robot se ha topado con un muro o con el borde.');return}r[0]=nx;r[1]=ny}
   grid(r);later(tick,260)};later(tick,260)};
 lvUI();grid(LV[0].s);pp();P();
 drill('#dr7',()=>{const k=ri(0,2),a=ri(2,6),b=ri(2,5);
  if(k===0)return{t:'Bucles anidados',q:`<div style="max-width:360px;margin:0 auto;text-align:left;font-size:16px">${code([`repetir ${a} veces:`,`    repetir ${b} veces:`,'        mostrar("★")'])}</div><div class="ui" style="font-size:19px;margin-top:10px">¿Cuántas estrellas se muestran?</div>`,r:a*b,h:'El bucle de dentro se ejecuta completo en cada vuelta del bucle de fuera.'};
  if(k===1){const n=ri(3,7);let t=0;for(let i=1;i<=n;i++)t+=2;return{t:'Acumulador',q:`<div style="max-width:360px;margin:0 auto;text-align:left;font-size:16px">${code(['puntos = 0',`para i desde 1 hasta ${n}:`,'    puntos = puntos + 2'])}</div><div class="ui" style="font-size:19px;margin-top:10px">¿Cuánto vale <code>puntos</code> al final?</div>`,r:t,h:'Cuenta cuántas vueltas da el bucle y qué se suma en cada una.'}}
  const v=ri(3,8);return{t:'Mientras',q:`<div style="max-width:360px;margin:0 auto;text-align:left;font-size:16px">${code([`vidas = ${v}`,'mientras vidas > 0:','    mostrar("Juega")','    vidas = vidas - 1'])}</div><div class="ui" style="font-size:19px;margin-top:10px">¿Cuántas veces se muestra «Juega»?</div>`,r:v,h:'Comprueba la condición antes de cada vuelta. ¿Qué valor tiene vidas cuando la condición deja de cumplirse?'}},4);
 quiz('#qz',[
  {q:'¿Para qué sirve un bucle?',o:['Para repetir instrucciones','Para guardar un dato','Para elegir entre dos caminos','Para apagar el ordenador'],a:0,e:'Repite un bloque de instrucciones.'},
  {q:'<code>repetir 3 veces: repetir 4 veces: saltar()</code>. ¿Cuántos saltos hay?',o:['12','7','3','4'],a:0,e:'4 saltos en cada una de las 3 vueltas: 3 × 4 = 12.',h:'Piensa en cuántas veces se ejecuta el bucle de dentro completo.'},
  {q:'¿Qué es un bucle infinito?',o:['Un bucle cuya condición nunca deja de cumplirse','Un bucle muy rápido','Un bucle que se repite 100 veces','Un error de ortografía'],a:0,e:'El programa se queda repitiendo para siempre.'},
  {q:'En <code>para i desde 1 hasta 5</code>, ¿qué valor tiene i en la tercera vuelta?',o:['3','1','5','2'],a:0,e:'i vale 1, 2, 3, 4 y 5 en cada vuelta.'},
  {q:'<code>x = 10; mientras x &gt; 0: x = x - 5</code>. ¿Cuántas vueltas da?',o:['2','10','5','Infinitas'],a:0,e:'10 → 5 → 0. Con 0 la condición x > 0 ya es falsa.'},
  {q:'¿Qué ventaja tiene usar un bucle en vez de copiar la misma línea muchas veces?',o:['El programa es más corto y más fácil de cambiar','El programa funciona sin electricidad','No hay ninguna ventaja','Los bucles no pueden fallar'],a:0,e:'Si hay que cambiar algo, se cambia en un solo sitio.'}],5)}

/* 8 · Seguridad en internet */
const SEG=[
 {t:'Contraseñas fuertes',s:'La llave de tus cuentas',b:'Una buena contraseña es <b>larga</b> (12 caracteres o más) y mezcla mayúsculas, minúsculas, números y símbolos. Mejor aún: una frase que solo tú entiendas. Usa una distinta en cada cuenta y no la compartas con nadie.'},
 {t:'Verificación en dos pasos',s:'Un segundo candado',b:'Además de la contraseña, la cuenta pide un código que llega a tu móvil o a una aplicación. Aunque alguien robe tu contraseña, sin ese código no puede entrar.'},
 {t:'Phishing',s:'Mensajes con trampa',b:'Son correos o mensajes que se hacen pasar por un banco, una tienda o un juego para que escribas tu contraseña en una web falsa. Señales: prisa («tu cuenta se cerrará hoy»), premios increíbles, faltas de ortografía y enlaces con direcciones raras.'},
 {t:'Datos personales',s:'Lo que no se publica',b:'Tu dirección, tu teléfono, tu colegio, tu ubicación en tiempo real o fotos de tus documentos no se publican. Con pocos datos, un desconocido puede saber dónde encontrarte.'},
 {t:'Huella digital',s:'Internet no olvida',b:'Todo lo que publicas puede copiarse y quedarse en internet aunque lo borres. Antes de publicar, pregúntate: ¿me importaría que lo viera mi familia o un futuro trabajo?'},
 {t:'Ciberacoso',s:'Nadie tiene que aguantarlo',b:'Si alguien te insulta, te amenaza o difunde cosas tuyas, no respondas: guarda capturas, bloquea a esa persona y cuéntaselo a un adulto de confianza. Si lo ves en otra persona, no lo compartas y ayúdala a pedir ayuda.'},
 {t:'Actualizaciones',s:'Parches de seguridad',b:'Las actualizaciones del sistema y de las aplicaciones arreglan fallos que los atacantes podrían aprovechar. Instálalas y descarga programas solo de las tiendas o webs oficiales.'},
 {t:'Wifi pública',s:'Cuidado en la calle',b:'En la wifi de una cafetería o un aeropuerto otras personas pueden estar conectadas a la misma red. Evita entrar ahí a cuentas importantes o hacer compras.'}];
const A8=()=>card(`<h2>La idea</h2><p class="lead">En internet hay personas que intentan robar cuentas, datos o dinero. La mayoría de los ataques no rompen ordenadores: engañan a las personas. Conocer sus trucos es la mejor defensa.</p>`)+
card(`<h2>Explora</h2><p class="lead">Toca al menos 6 fichas.</p><div class="lab" id="exs"></div>`);
const P8=()=>card(`<h2>Practica: el laboratorio de contraseñas</h2><p class="lead">Inventa una contraseña de prueba y mira cuánto resistiría. <b>No escribas nunca una contraseña real</b>: esta página no la guarda, pero es un buen hábito. Consigue el nivel «Muy fuerte».</p>
<div class="lab"><label class="ui" for="pw" style="font-weight:700">Contraseña de prueba</label><input id="pw" type="text" autocomplete="off" spellcheck="false" style="width:100%;min-height:48px;border:1.5px solid var(--line);border-radius:12px;padding:8px 14px;background:var(--card);font:600 18px ui-monospace,Consolas,monospace;margin-top:6px">
<div class="meter" aria-hidden="true"><i id="pwbar"></i></div><div class="ui" id="pwlvl" style="font-weight:800;font-size:20px"></div><ul class="checks" id="pwchk"></ul><div class="row">${hintBtn('pwh')}</div><div id="pwho"></div><div class="msg" id="pwm"></div></div>`)+
card(`<h2>Practica: ¿seguro o sospechoso?</h2><div class="lab" id="srt"></div>`);
const COMMON=['123456','12345678','123456789','password','contraseña','qwerty','111111','abc123','iloveyou','admin','futbol','teamo','000000'];
function pwScore(p){const c={len:p.length>=12,low:/[a-zñ]/.test(p),up:/[A-ZÑ]/.test(p),num:/\d/.test(p),sym:/[^A-Za-z0-9ñÑ]/.test(p),common:p.length>0&&!COMMON.some(w=>p.toLowerCase().includes(w)),rep:p.length>0&&!/(.)\1\1/.test(p),pat:p.length>0&&!/^[A-Za-zñÑ]+\d{1,4}[!.?]?$/.test(p)};
 let s=[c.low,c.up,c.num,c.sym].filter(Boolean).length-1;if(c.len)s++;if(p.length>=16)s++;
 if(p.length<8)s=0;else if(!c.len)s=Math.min(s,2);if(!c.common||!c.pat)s=Math.min(s,1);if(!c.rep)s--;return{c,s:Math.max(0,Math.min(5,s))}}
function I8(){explore('#exs',SEG,6,{done:false});let got=false;
 const LV=[['Muy débil','Se adivina en segundos.'],['Débil','Un programa la descubriría en minutos.'],['Regular','Resistiría unos días.'],['Buena','Costaría años descubrirla.'],['Fuerte','Haría falta muchísimo tiempo.'],['Muy fuerte','Prácticamente imposible de adivinar.']];
 const CHK=[['len','Tiene 12 caracteres o más'],['low','Tiene minúsculas'],['up','Tiene mayúsculas'],['num','Tiene números'],['sym','Tiene símbolos (! ? # % …) o espacios'],['common','No contiene palabras o números típicos'],['rep','No repite el mismo carácter tres veces seguidas'],['pat','No es una palabra con números al final, como un nombre y un año']];
 const upd=()=>{const p=$('#pw').value,{c,s}=pwScore(p);$('#pwbar').style.width=(p?((s+1)/6*100):0)+'%';$('#pwbar').dataset.s=s;
  $('#pwlvl').textContent=p?`${LV[s][0]} · ${LV[s][1]}`:'Escribe algo para empezar.';$('#pwchk').innerHTML=CHK.map(([k,t])=>`<li class="${p&&c[k]?'ok':''}">${p&&c[k]?'✓':'○'} ${t}</li>`).join('');
  if(s===5&&!got){got=true;addXP(10,'+10 XP');msg('#pwm',1,'¡Muy fuerte! Recuerda: una contraseña distinta para cada cuenta.')}};
 $('#pw').oninput=upd;upd();pista('#pwh','#pwho',()=>'Prueba con una frase de varias palabras que solo tú entiendas y añade algún número y algún símbolo en medio. La longitud es lo que más cuenta.');
 sorter('#srt',['Seguro','Sospechoso'],[
  {t:'«Tu cuenta se cerrará en 1 hora. Entra aquí y escribe tu contraseña»',c:1},
  {t:'«¡Has ganado un móvil! Solo paga el envío»',c:1},
  {t:'Un desconocido del juego te pide una foto y tu dirección',c:1},
  {t:'Un enlace a «g00gle-premios.com» para reclamar un regalo',c:1,h:'Fíjate bien en cómo está escrita la dirección.'},
  {t:'Tu sistema te avisa de una actualización desde los ajustes',c:0},
  {t:'Activar la verificación en dos pasos en tu correo',c:0},
  {t:'Instalar una aplicación desde la tienda oficial del móvil',c:0},
  {t:'Un amigo te escribe desde un número nuevo y te pide dinero urgente',c:1,h:'¿Cómo podrías comprobar que de verdad es tu amigo?'}],{nc:true});
 quiz('#qz',[
  {q:'¿Cuál de estas contraseñas es más segura?',o:['Mi-gato-come-8-tacos!','12345678','Maria2010','qwerty'],a:0,e:'Es larga y mezcla letras, números y símbolos.'},
  {q:'Recibes un correo del «banco» con prisa y un enlace para escribir tu contraseña. ¿Qué es probablemente?',o:['Phishing','Una actualización','Un antivirus','Un mensaje normal'],a:0,e:'Los bancos no piden contraseñas por correo.'},
  {q:'¿Qué hace la verificación en dos pasos?',o:['Pide un código además de la contraseña','Cambia tu contraseña cada día','Borra tus datos','Hace más rápido el móvil'],a:0,e:'Aunque roben la contraseña, falta el segundo paso.'},
  {q:'¿Qué dato NO deberías publicar en una red social?',o:['La dirección de tu casa','Tu grupo de música favorito','Un dibujo que hiciste','Tu opinión sobre una película'],a:0,e:'Permite que un desconocido sepa dónde encontrarte.'},
  {q:'Si sufres ciberacoso, lo primero es…',o:['Guardar pruebas, bloquear y contárselo a un adulto de confianza','Responder con insultos','Borrarlo todo sin decir nada','Compartirlo con más gente'],a:0,e:'Las pruebas ayudan a pararlo y no tienes que enfrentarlo solo.'},
  {q:'¿Por qué conviene instalar las actualizaciones?',o:['Porque corrigen fallos de seguridad','Porque cambian el fondo de pantalla','Porque gastan menos batería siempre','No sirven para nada'],a:0,e:'Cierran puertas que los atacantes podrían usar.'}],5)}

LUMEN.add('informatica',{n:'Informática',a:'Tecnología · Secundaria',c:'#1d2230',g:'1010',
 desc:'Cómo piensa un ordenador y cómo se programa: sistema binario, puertas lógicas, hardware y software, algoritmos, variables, condicionales y bucles, y cómo protegerte en internet. Con circuitos que puedes encender y un robot que tú programas.',
 L:[{t:'Sistema binario',d:'15 min',a:A1,p:P1,e:E1,i:I1},{t:'Puertas lógicas',d:'15 min',a:A2,p:P2,e:E2,i:I2},{t:'Hardware y software',d:'12 min',a:A3,p:P3,e:E3,i:I3},{t:'Algoritmos',d:'15 min',a:A4,p:P4,e:E4,i:I4},
 {t:'Variables y tipos de datos',d:'15 min',a:A5,p:P5,e:()=>EVI(4),i:I5},{t:'Condicionales',d:'15 min',a:A6,p:P6,e:()=>EVI(5),i:I6},{t:'Bucles',d:'20 min',a:A7,p:P7,e:()=>EVI(5),i:I7},{t:'Seguridad en internet',d:'15 min',a:A8,p:P8,e:()=>EVI(5),i:I8}]});
}
