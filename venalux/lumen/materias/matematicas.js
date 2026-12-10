/* Lumen · Matemáticas */
{const {$,ri,quiz,drill,card}=LUMEN;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>`<span style="display:inline-grid;text-align:center;vertical-align:middle;line-height:1.05"><span>${n}</span><span style="border-top:3px solid currentColor;padding-top:2px">${d}</span></span>`;
const dec=v=>String(+v.toFixed(3)).replace('.',',');

/* 1 · Fracciones */
const A1=()=>card(`<h2>La idea</h2><p class="lead">Una <b>fracción</b> representa partes iguales de un todo.</p>
<div class="concept"><div><b>Denominador</b>El número de abajo: en cuántas partes iguales se divide el todo.</div><div><b>Numerador</b>El número de arriba: cuántas partes tomamos.</div>
<div><b>Equivalentes</b>Fracciones que valen lo mismo, como 1/2 = 2/4 = 4/8. Se obtienen multiplicando o dividiendo arriba y abajo por el mismo número.</div>
<div><b>Simplificar</b>Dividir numerador y denominador entre su máximo común divisor: 6/8 → 3/4.</div></div>
<div class="example"><b>Para comparar</b> dos fracciones, multiplica en cruz: en 2/3 y 3/5, 2 · 5 = 10 y 3 · 3 = 9. Como 10 > 9, 2/3 es mayor.</div>`)+
card(`<h2>Explora</h2><div class="lab"><div class="two"><div><div class="eq" id="ff"></div><div class="fbar" id="fb" aria-hidden="true"></div>
<div class="row" style="justify-content:space-between;margin-top:12px"><span>Simplificada: <b id="fs"></b></span><span>Decimal: <b id="fd"></b></span><span>Porcentaje: <b id="fp"></b></span></div></div>
<div class="ctl"><label for="fn"><span>Numerador</span><output id="fno"></output></label><input id="fn" type="range" min="0" max="4" value="3">
<label for="fdn"><span>Denominador</span><output id="fdo"></output></label><input id="fdn" type="range" min="1" max="12" value="4"></div></div></div>`);
const P1=()=>card(`<h2>Practica: ¿cuál es mayor?</h2><p class="lead">Compara las fracciones. Consigue 4.</p><div class="lab" id="dr1"></div>`);
const E1=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 5 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
function I1(){const n=$('#fn'),d=$('#fdn');const up=()=>{const D=+d.value;n.max=D;if(+n.value>D)n.value=D;const N=+n.value,g=gcd(N,D)||1;
 $('#fno').textContent=N;$('#fdo').textContent=D;$('#ff').innerHTML=fr(N,D);$('#fb').innerHTML=Array.from({length:D},(_,i)=>`<i class="${i<N?'on':''}"></i>`).join('');
 $('#fs').textContent=N===0?'0':(D/g===1?N/g:`${N/g}/${D/g}`);$('#fd').textContent=dec(N/D);$('#fp').textContent=String(+(N/D*100).toFixed(1)).replace('.',',')+' %'};n.oninput=up;d.oninput=up;up();
 drill('#dr1',()=>{let a,b,c,e;do{b=ri(2,10);e=ri(2,10);a=ri(1,b-1);c=ri(1,e-1)}while(Math.random()<.75&&a*e===c*b);const L=a*e,R=c*b;
  return{t:'Comparar',q:`${fr(a,b)} &nbsp;?&nbsp; ${fr(c,e)}`,opts:['La izquierda es mayor','Son iguales','La derecha es mayor'],r:L>R?'La izquierda es mayor':L<R?'La derecha es mayor':'Son iguales',h:'Multiplica en cruz: el numerador de cada fracción por el denominador de la otra, y compara.'}},4);
 quiz('#qz',[
  {q:'Simplifica 6/8.',o:['3/4','2/3','1/2','6/8 no se puede simplificar'],a:0,e:'El máximo común divisor de 6 y 8 es 2: 6 ÷ 2 = 3 y 8 ÷ 2 = 4.'},
  {q:'¿Qué fracción es equivalente a 2/3?',o:['4/6','3/4','2/6','3/2'],a:0,e:'Multiplicando arriba y abajo por 2: 4/6.'},
  {q:'¿Cuál es mayor: 3/5 o 2/3?',o:['2/3','3/5','Son iguales'],a:0,e:'3 · 3 = 9 y 2 · 5 = 10; como 10 > 9, gana 2/3.',h:'Multiplica en cruz.'},
  {q:'¿Cuánto es 3/4 en número decimal?',o:['0,75','0,34','0,43','7,5'],a:0,e:'3 ÷ 4 = 0,75.'},
  {q:'¿Cuánto es 1/2 + 1/4?',o:['3/4','2/6','1/6','2/4'],a:0,e:'1/2 = 2/4, y 2/4 + 1/4 = 3/4.',h:'Para sumar, las fracciones necesitan el mismo denominador.'},
  {q:'Una pizza tiene 8 trozos y te comes 3. ¿Qué fracción queda?',o:['5/8','3/8','3/5','5/3'],a:0,e:'Quedan 8 − 3 = 5 de 8 trozos.'}],5)}

/* 2 · Porcentajes */
const A2=()=>card(`<h2>La idea</h2><p class="lead">Un <b>porcentaje</b> es una fracción con denominador 100. «25 %» significa 25 de cada 100.</p>
<div class="concept"><div><b>Calcular el p % de N</b>Multiplica N por p y divide entre 100.</div><div><b>Atajos</b>10 % = dividir entre 10 · 50 % = la mitad · 25 % = la cuarta parte.</div>
<div><b>Descuentos</b>Precio final = precio − el porcentaje de descuento.</div><div><b>Qué porcentaje es</b>parte ÷ total × 100.</div></div>
<div class="example"><b>Ejemplo:</b> el 20 % de 80 es 80 × 20 ÷ 100 = 16. Si unas zapatillas de 80 € tienen un 20 % de descuento, cuestan 80 − 16 = 64 €.</div>`)+
card(`<h2>Explora</h2><div class="lab"><div class="two"><div class="grid100" id="g100" aria-hidden="true"></div>
<div class="ctl"><label for="pp"><span>Porcentaje</span><output id="ppo"></output></label><input id="pp" type="range" min="0" max="100" value="25">
<label for="pn"><span>Cantidad</span><output id="pno"></output></label><input id="pn" type="range" min="10" max="500" step="10" value="80"><div class="note" id="pres"></div></div></div></div>`);
const P2=()=>card(`<h2>Practica: calcula porcentajes</h2><p class="lead">Consigue 4.</p><div class="lab" id="dr2"></div>`);
const E2=()=>card(`<h2>Evaluación</h2><p class="lead">Necesitas 5 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
function I2(){const p=$('#pp'),n=$('#pn');const up=()=>{const P=+p.value,N=+n.value,r=N*P/100;$('#ppo').textContent=P+' %';$('#pno').textContent=N;
 $('#g100').innerHTML=Array.from({length:100},(_,i)=>`<i class="${i<P?'on':''}"></i>`).join('');$('#pres').innerHTML=`El <b>${P} %</b> de ${N} es <b>${dec(r)}</b>.`};p.oninput=up;n.oninput=up;up();
 const ps=[5,10,15,20,25,30,40,50,60,75];
 drill('#dr2',()=>{const P=ps[ri(0,ps.length-1)],N=ri(1,25)*20;return Math.random()<.7?{t:'Porcentaje',q:`¿Cuánto es el ${P} % de ${N}?`,r:N*P/100,h:'Multiplica la cantidad por el porcentaje y divide entre 100.'}:
  {t:'Descuento',q:`Un artículo de ${N} € tiene un ${P} % de descuento. ¿Cuánto cuesta?`,r:N-N*P/100,h:'Calcula primero cuánto es el descuento y réstaselo al precio.'}},4);
 quiz('#qz',[
  {q:'¿Cuánto es el 10 % de 250?',o:['25','2,5','10','250'],a:0,e:'El 10 % es dividir entre 10: 250 ÷ 10 = 25.'},
  {q:'¿Cuánto es el 50 % de 86?',o:['43','50','36','172'],a:0,e:'El 50 % es la mitad.'},
  {q:'Una camiseta de 40 € tiene un 25 % de descuento. ¿Cuánto cuesta?',o:['30 €','10 €','35 €','15 €'],a:0,e:'El 25 % de 40 es 10, y 40 − 10 = 30.'},
  {q:'¿Qué porcentaje de 60 es 15?',o:['25 %','15 %','40 %','4 %'],a:0,e:'15 ÷ 60 × 100 = 25.',h:'Parte entre total, por 100.'},
  {q:'¿Cómo se escribe 0,07 en porcentaje?',o:['7 %','0,7 %','70 %','0,07 %'],a:0,e:'Multiplica por 100: 0,07 × 100 = 7.'},
  {q:'Un precio de 200 € sube un 10 %. ¿Cuál es el precio nuevo?',o:['220 €','210 €','20 €','300 €'],a:0,e:'El 10 % de 200 es 20, y 200 + 20 = 220.'}],5)}

/* 3 · Operaciones */
const A3=()=>card(`<h2>La idea</h2><p class="lead">Cuando una operación tiene varios pasos, hay un <b>orden obligatorio</b> para que todo el mundo obtenga el mismo resultado.</p>
<div class="concept"><div><b>1. Paréntesis</b>Lo que está entre paréntesis se hace primero.</div><div><b>2. Potencias y raíces</b>Como 3² o √16.</div><div><b>3. Multiplicaciones y divisiones</b>De izquierda a derecha.</div><div><b>4. Sumas y restas</b>De izquierda a derecha.</div></div>
<div class="concept"><div><b>Ley de los signos</b>(+)·(+) = + · (−)·(−) = + · (+)·(−) = −</div><div><b>Máximo común divisor</b>El mayor número que divide exactamente a dos números. MCD(12, 18) = 6.</div></div>
<div class="example"><b>Ejemplo:</b> 4 + 2 × (5 − 2)² = 4 + 2 × 3² = 4 + 2 × 9 = 4 + 18 = 22.</div>`);
const P3=()=>card(`<h2>Practica: orden de las operaciones</h2><p class="lead">Consigue 5.</p><div class="lab" id="dr3"></div>`);
const E3=()=>card(`<h2>Evaluación</h2><p class="lead">Ocho preguntas; necesitas 6 aciertos al primer intento.</p><div class="lab" id="qz"></div>`);
function I3(){drill('#dr3',()=>{const a=ri(2,9),b=ri(2,9),c=ri(2,6),k=ri(0,3);
 return [{t:'Prioridad',q:`${a} + ${b} × ${c}`,r:a+b*c,h:'La multiplicación va antes que la suma.'},{t:'Paréntesis',q:`(${a} + ${b}) × ${c}`,r:(a+b)*c,h:'Resuelve primero el paréntesis.'},
  {t:'Signos',q:`(−${a}) × (−${c}) − ${b}`,r:a*c-b,h:'Menos por menos da más. Después, resta.'},{t:'Potencias',q:`${a} + ${c}² × 2`,r:a+c*c*2,h:'Primero la potencia, luego la multiplicación y por último la suma.'}][k]},5);
 quiz('#qz',[
  {q:'¿Cuánto es 2 + 3 × 4?',o:['14','20','24','9'],a:0,e:'Primero 3 × 4 = 12; después 2 + 12 = 14.'},
  {q:'¿Cuánto es (2 + 3) × 4?',o:['20','14','24','10'],a:0,e:'El paréntesis va primero: 5 × 4 = 20.'},
  {q:'¿Cuál es la raíz cuadrada de 49?',o:['7','9','24,5','14'],a:0,e:'7 × 7 = 49.'},
  {q:'¿Qué fracción equivale a 0,25?',o:['1/4','1/2','2/5','25/10'],a:0,e:'0,25 = 25/100 = 1/4.'},
  {q:'¿Cuál es el máximo común divisor de 12 y 18?',o:['6','3','36','2'],a:0,e:'Divisores comunes: 1, 2, 3 y 6. El mayor es 6.'},
  {q:'¿Cuánto es el 20 % de 50?',o:['10','20','2,5','25'],a:0,e:'50 × 20 ÷ 100 = 10.'},
  {q:'¿Cuánto es (−3) × (−4)?',o:['12','−12','−7','7'],a:0,e:'Menos por menos da más.'},
  {q:'¿Cuál es el área de un rectángulo de 6 cm por 4 cm?',o:['24 cm²','20 cm²','10 cm²','24 cm'],a:0,e:'Área = base × altura, en unidades cuadradas.',h:'Fíjate también en las unidades.'}],6)}

/* 4 · Potencias y raíces */
const A4=()=>card(`<h2>La idea</h2><p class="lead">Una <b>potencia</b> es una multiplicación repetida: la <b>base</b> se multiplica por sí misma tantas veces como indica el <b>exponente</b>.</p>
<div class="concept"><div><b>Potencia</b>2⁵ = 2 × 2 × 2 × 2 × 2 = 32. La base es 2 y el exponente es 5.</div>
<div><b>Exponente 0 y 1</b>Todo número (menos el 0) elevado a 0 vale 1. Elevado a 1 vale lo mismo: 7¹ = 7.</div>
<div><b>Producto de potencias</b>Con la misma base, los exponentes se suman: 3² × 3³ = 3⁵.</div>
<div><b>Raíz cuadrada</b>Es la operación contraria al cuadrado: √36 = 6 porque 6² = 36.</div></div>
<div class="example"><b>Cuidado:</b> 3² no es 3 × 2 = 6. Es 3 × 3 = 9. El exponente dice <i>cuántas veces</i>, no <i>por cuánto</i>.</div>`)+
card(`<h2>Explora</h2><div class="lab"><div class="two"><div><div class="eq" id="pw"></div><p class="lead" id="pwx" style="text-align:center;font-size:16px"></p></div>
<div class="ctl"><label for="pb"><span>Base</span><output id="pbo"></output></label><input id="pb" type="range" min="1" max="10" value="2">
<label for="pe"><span>Exponente</span><output id="peo"></output></label><input id="pe" type="range" min="0" max="6" value="3"></div></div></div>`);
const P4=()=>card(`<h2>Practica: potencias y raíces</h2><p class="lead">Consigue 5.</p><div class="lab" id="dr4"></div>`);
function I4(){const b=$('#pb'),e=$('#pe');const up=()=>{const B=+b.value,E=+e.value;$('#pbo').textContent=B;$('#peo').textContent=E;
 $('#pw').innerHTML=`${B}<sup>${E}</sup> = ${B**E}`;$('#pwx').textContent=E===0?'Cualquier número distinto de 0 elevado a 0 vale 1.':E===1?`Elevado a 1, el número no cambia.`:Array(E).fill(B).join(' × ')+' = '+B**E};b.oninput=up;e.oninput=up;up();
 drill('#dr4',()=>{const k=ri(0,3);if(k===0){const B=ri(2,9),E=ri(2,3);return{t:'Potencia',q:`${B}<sup>${E}</sup>`,r:B**E,h:'Multiplica la base por sí misma tantas veces como diga el exponente.'}}
  if(k===1){const r=ri(2,15);return{t:'Raíz cuadrada',q:`√${r*r}`,r,h:'Busca el número que, multiplicado por sí mismo, da ese resultado.'}}
  if(k===2){const B=ri(2,5),m=ri(1,3),n=ri(1,3);return{t:'Misma base',q:`${B}<sup>${m}</sup> × ${B}<sup>${n}</sup> = ${B}<sup>?</sup>`,r:m+n,h:'Con la misma base, los exponentes se suman.'}}
  const B=ri(2,20);return{t:'Exponente 0',q:`${B}<sup>0</sup>`,r:1,h:'Repasa qué ocurre con el exponente 0 en «Aprende».'}},5);
 quiz('#qz',[
  {q:'¿Cuánto es 4³?',o:['64','12','16','43'],a:0,e:'4 × 4 × 4 = 64.'},
  {q:'¿Cuánto es 9⁰?',o:['1','0','9','90'],a:0,e:'Todo número distinto de 0 elevado a 0 vale 1.'},
  {q:'¿Cuánto es √81?',o:['9','8','40,5','27'],a:0,e:'9 × 9 = 81.'},
  {q:'2³ × 2⁴ es igual a…',o:['2⁷','2¹²','4⁷','2¹'],a:0,e:'Misma base: los exponentes se suman, 3 + 4 = 7.',h:'Fíjate en que la base es la misma.'},
  {q:'¿Cuál es el error en «5² = 10»?',o:['Se multiplicó 5 × 2 en vez de 5 × 5','Debería ser 52','No hay error','Debería ser 7'],a:0,e:'5² = 5 × 5 = 25.'},
  {q:'¿Qué número al cuadrado da 144?',o:['12','14','72','11'],a:0,e:'12 × 12 = 144.'}],5)}

/* 5 · Proporcionalidad y regla de tres */
const A5=()=>card(`<h2>La idea</h2><p class="lead">Dos magnitudes son <b>directamente proporcionales</b> cuando, si una se multiplica por un número, la otra se multiplica por el mismo número.</p>
<div class="concept"><div><b>Directa</b>Más cuadernos → más dinero. Si 3 cuadernos cuestan 6 €, 6 cuadernos cuestan 12 €.</div>
<div><b>Inversa</b>Más trabajadores → menos días. Si una magnitud se duplica, la otra se divide entre dos.</div>
<div><b>Regla de tres directa</b>Si a → b, entonces c → x, y x = b × c ÷ a.</div>
<div><b>Reducción a la unidad</b>Primero calcula cuánto vale 1 y después multiplica: es la regla de tres explicada paso a paso.</div></div>
<div class="example"><b>Ejemplo:</b> 4 kg de manzanas cuestan 10 €. ¿Cuánto cuestan 6 kg? 1 kg cuesta 10 ÷ 4 = 2,5 €, así que 6 kg cuestan 6 × 2,5 = 15 €.</div>`);
const P5=()=>card(`<h2>Practica: problemas de regla de tres</h2><p class="lead">Consigue 4. Usa coma para los decimales.</p><div class="lab" id="dr5"></div>`);
function I5(){const T=[['cuadernos','€','Si {a} cuadernos cuestan {b} €, ¿cuánto cuestan {c} cuadernos?'],['litros de gasolina','km','Un coche recorre {b} km con {a} litros. ¿Cuántos km recorre con {c} litros?'],['horas','páginas','Lees {b} páginas en {a} horas. ¿Cuántas páginas lees en {c} horas?']];
 drill('#dr5',()=>{const t=T[ri(0,T.length-1)],a=ri(2,6),u=ri(2,12),c=ri(2,12);if(Math.random()<.25){const w=ri(2,4)*2,d=ri(2,6)*3,w2=w*ri(2,3);
   return{t:'Proporción inversa',q:`${w} pintores tardan ${d*(w2/w)} días en pintar una casa. ¿Cuántos días tardarán ${w2} pintores?`,r:d,h:'Más pintores significa menos días: es proporcionalidad inversa. Multiplica pintores por días y divide.'}}
  return{t:'Regla de tres directa',q:t[2].replace('{a}',a).replace('{b}',a*u).replace('{c}',c),r:u*c,h:'Calcula primero cuánto corresponde a 1 y después multiplica.'}},4);
 quiz('#qz',[
  {q:'3 entradas cuestan 15 €. ¿Cuánto cuestan 5 entradas?',o:['25 €','20 €','30 €','45 €'],a:0,e:'1 entrada = 5 €; 5 entradas = 25 €.'},
  {q:'¿Cuál de estas relaciones es inversamente proporcional?',o:['Número de obreros y días para terminar una obra','Kilos de fruta y precio','Horas trabajadas y sueldo','Litros de gasolina y kilómetros'],a:0,e:'Si hay más obreros, se tarda menos.'},
  {q:'Un coche hace 120 km en 2 horas a velocidad constante. ¿Cuántos km hace en 5 horas?',o:['300 km','240 km','600 km','250 km'],a:0,e:'60 km por hora × 5 = 300 km.'},
  {q:'6 grifos llenan un depósito en 4 horas. ¿Cuánto tardan 3 grifos iguales?',o:['8 horas','2 horas','12 horas','6 horas'],a:0,e:'La mitad de grifos tarda el doble de tiempo.',h:'¿Con menos grifos se tarda más o menos?'},
  {q:'Si 1 kg cuesta 2,5 €, ¿cuánto cuestan 4 kg?',o:['10 €','6,5 €','8 €','12,5 €'],a:0,e:'4 × 2,5 = 10.'}],4)}

LUMEN.add('matematicas',{n:'Matemáticas',a:'Ciencias exactas · Secundaria',c:'#0b6e63',g:'½',
 desc:'Fracciones, porcentajes, operaciones, potencias y regla de tres: las herramientas que usarás en todas las demás materias, explicadas con ejemplos visuales.',
 L:[{t:'Fracciones',d:'15 min',a:A1,p:P1,e:E1,i:I1},{t:'Porcentajes',d:'15 min',a:A2,p:P2,e:E2,i:I2},{t:'Orden de las operaciones',d:'15 min',a:A3,p:P3,e:E3,i:I3},{t:'Potencias y raíces',d:'15 min',a:A4,p:P4,e:()=>card(`<h2>Evaluación</h2><p class="lead">Responde sin mirar la teoría. Necesitas 5 aciertos al primer intento.</p><div class="lab" id="qz"></div>`),i:I4},{t:'Proporcionalidad y regla de tres',d:'20 min',a:A5,p:P5,e:()=>card(`<h2>Evaluación</h2><p class="lead">Responde sin mirar la teoría. Necesitas 4 aciertos al primer intento.</p><div class="lab" id="qz"></div>`),i:I5}]});
}
