/* Lumen · Informática */
{const {$,ri,prog,msg,quiz,sorter,drill,card,addXP,hintBtn,pista}=LUMEN;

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

LUMEN.add('informatica',{n:'Informática',a:'Tecnología · Secundaria',c:'#1d2230',g:'1010',
 desc:'Cómo piensa un ordenador: el sistema binario, las puertas lógicas la diferencia entre hardware y software y cómo se diseña un algoritmo, con circuitos que puedes encender.',
 L:[{t:'Sistema binario',d:'15 min',a:A1,p:P1,e:E1,i:I1},{t:'Puertas lógicas',d:'15 min',a:A2,p:P2,e:E2,i:I2},{t:'Hardware y software',d:'12 min',a:A3,p:P3,e:E3,i:I3},{t:'Algoritmos',d:'15 min',a:A4,p:P4,e:E4,i:I4}]});
}
