/* Lumen · Español */
{const {ri,quiz,sorter,drill,card}=LUMEN;
const EV=n=>card(`<h2>Evaluación</h2><p class="lead">Responde sin mirar la teoría. Necesitas ${n} aciertos al primer intento.</p><div class="lab" id="qz"></div>`);

/* 1 · Acentuación */
const A1=()=>card(`<h2>La idea</h2><p class="lead">En cada palabra hay una sílaba que suena más fuerte: la <b>sílaba tónica</b>. Según dónde esté, las palabras se clasifican en tres grupos, y cada grupo tiene su regla de tilde.</p>
<div class="concept"><div><b>Agudas</b>Tónica en la <b>última</b> sílaba: can-<u>ción</u>, re-<u>loj</u>.<br>Llevan tilde si terminan en <b>vocal, n o s</b>.</div>
<div><b>Llanas (graves)</b>Tónica en la <b>penúltima</b>: <u>ár</u>-bol, <u>me</u>-sa.<br>Llevan tilde si <b>no</b> terminan en vocal, n o s.</div>
<div><b>Esdrújulas</b>Tónica en la <b>antepenúltima</b>: <u>mú</u>-si-ca.<br>Llevan tilde <b>siempre</b>.</div></div>
<div class="example"><b>Truco:</b> di la palabra en voz alta exagerando cada sílaba (ca-FÉ, ME-sa) hasta que suene natural. La que suena natural al exagerarla es la tónica.</div>`);
const P1=()=>card(`<h2>Practica: clasifica las palabras</h2><div class="lab" id="srt"></div>`);
function I1(){sorter('#srt',['Agudas','Llanas','Esdrújulas'],[{t:'canción',c:0},{t:'café',c:0},{t:'reloj',c:0,h:'Pronuncia «re-LOJ» y «RE-loj»: ¿cuál suena bien?'},{t:'corazón',c:0},{t:'árbol',c:1},{t:'lápiz',c:1},{t:'examen',c:1,h:'Separa en sílabas: e-xa-men. ¿Dónde está la fuerza?'},{t:'mesa',c:1},{t:'música',c:2},{t:'pájaro',c:2},{t:'teléfono',c:2},{t:'sábado',c:2}],{nc:true});
 quiz('#qz',[
  {q:'¿Qué tipo de palabra es «canción»?',o:['Aguda','Llana','Esdrújula'],a:0,e:'can-CIÓN: la fuerza está en la última sílaba.'},
  {q:'¿Por qué «examen» no lleva tilde?',o:['Porque es llana y termina en n','Porque es aguda y termina en n','Porque es esdrújula','Porque es un monosílabo'],a:0,e:'Las llanas terminadas en vocal, n o s no llevan tilde.'},
  {q:'¿Cuál está bien escrita?',o:['lámpara','lampara','lampára','lamparà'],a:0,e:'LÁM-pa-ra es esdrújula: siempre lleva tilde.'},
  {q:'Las palabras esdrújulas…',o:['llevan tilde siempre','nunca llevan tilde','llevan tilde si terminan en n o s','llevan tilde si terminan en consonante'],a:0,e:'No tienen excepciones.'},
  {q:'¿Cuál es la sílaba tónica de «árbol»?',o:['ár','bol'],a:0,e:'ÁR-bol: es llana.'},
  {q:'¿Cuál de estas palabras es llana?',o:['lápiz','café','sábado','canción'],a:0,e:'LÁ-piz: tónica en la penúltima.',h:'Busca la palabra con la fuerza en la penúltima sílaba.'}],5)}

/* 2 · Clases de palabras */
const A2=()=>card(`<h2>La idea</h2><p class="lead">Cada palabra cumple una función en la oración. Conocerlas te ayuda a escribir mejor y a entender la gramática.</p>
<div class="concept"><div><b>Sustantivo</b>Nombra personas, animales, cosas, lugares o ideas: <i>niña, perro, mesa, ciudad, libertad</i>.</div>
<div><b>Verbo</b>Expresa una acción, un estado o un proceso: <i>correr, ser, crecer</i>. Es el núcleo de la oración.</div>
<div><b>Adjetivo</b>Dice cómo es un sustantivo, su cualidad: <i>alto, rojo, feliz</i>.</div></div>
<div class="example"><b>Ejemplo:</b> «La <u>niña</u> (sustantivo) <u>alegre</u> (adjetivo) <u>canta</u> (verbo)».<br><b>Truco:</b> si puedes ponerle «el» o «la» delante, suele ser sustantivo; si puedes conjugarlo (yo canto, tú cantas…), es verbo.</div>`);
const P2=()=>card(`<h2>Practica: clasifica las palabras</h2><div class="lab" id="srt"></div>`);
function I2(){sorter('#srt',['Sustantivo','Verbo','Adjetivo'],[{t:'casa',c:0},{t:'perro',c:0},{t:'ciudad',c:0},{t:'libertad',c:0,h:'¿Puedes ponerle «la» delante? Nombra una idea.'},{t:'correr',c:1},{t:'escribir',c:1},{t:'cantar',c:1},{t:'bonito',c:2},{t:'rápido',c:2,h:'Piensa en «un coche ___»: describe cómo es.'},{t:'feliz',c:2}],{nc:true});
 quiz('#qz',[
  {q:'En «La niña alegre canta», ¿cuál es el adjetivo?',o:['alegre','niña','canta','la'],a:0,e:'Describe cómo es la niña.'},
  {q:'¿Cuál de estas palabras es un verbo?',o:['saltar','mesa','azul','feliz'],a:0,e:'Se puede conjugar: yo salto, tú saltas…'},
  {q:'¿Cuál de estas palabras es un sustantivo?',o:['amistad','bonito','correr','lento'],a:0,e:'Nombra una idea: «la amistad».'},
  {q:'¿Qué indica un adjetivo?',o:['Una cualidad del sustantivo','Una acción','El lugar donde ocurre algo','Un número'],a:0,e:'Dice cómo es el sustantivo.'},
  {q:'En «Mi hermano escribe cartas», ¿cuál es el verbo?',o:['escribe','hermano','cartas','mi'],a:0,e:'Expresa la acción.'}],4)}

/* 3 · Ortografía */
const TD=[['___ eres mi mejor amigo.',['Tú','Tu'],'Tú','Pronombre personal: lleva tilde.'],['___ casa es muy grande.',['Tu','Tú'],'Tu','Posesivo: sin tilde.'],['___ es mi profesor.',['Él','El'],'Él','Pronombre personal: lleva tilde.'],['Dame ___ libro, por favor.',['el','él'],'el','Artículo: sin tilde.'],
 ['¿Vienes? ___, ahora voy.',['Sí','Si'],'Sí','Afirmación: lleva tilde.'],['___ llueve, no salgo.',['Si','Sí'],'Si','Condición: sin tilde.'],['Quiero ___ agua.',['más','mas'],'más','Cantidad: lleva tilde.'],['¿Me das ___ número?',['tu','tú'],'tu','Posesivo: sin tilde.']];
const A3=()=>card(`<h2>La idea</h2><p class="lead">La ortografía son las reglas para escribir correctamente. Unas pocas reglas evitan la mayoría de los errores.</p>
<div class="concept"><div><b>Tilde diacrítica</b>Distingue palabras que se escriben igual: <i>tú</i> (pronombre) / <i>tu</i> (posesivo), <i>él</i> / <i>el</i>, <i>sí</i> (afirmación) / <i>si</i> (condición), <i>más</i> (cantidad) / <i>mas</i> (equivale a «pero»).</div>
<div><b>Signos dobles</b>En español, las preguntas y exclamaciones se abren y se cierran: <i>¿Vienes?</i> <i>¡Qué bien!</i></div>
<div><b>Plurales con z</b>La z cambia a c delante de e: lápiz → lápices, luz → luces.</div><div><b>Verbos con h</b><i>Hacer, haber</i> y todas sus formas se escriben con h.</div></div>`);
const P3=()=>card(`<h2>Practica: ¿con tilde o sin tilde?</h2><p class="lead">Consigue 6.</p><div class="lab" id="dr3"></div>`);
function I3(){let last=-1;drill('#dr3',()=>{let k;do k=ri(0,TD.length-1);while(k===last);last=k;const t=TD[k];return{t:'Tilde diacrítica',q:t[0],opts:LUMEN.shuffle(t[1]),r:t[2],h:'Pregúntate qué función tiene la palabra en esta oración: ¿es pronombre, posesivo, artículo, afirmación, condición o cantidad?',w:t[3]}},6,{xp:5});
 quiz('#qz',[
  {q:'¿Cuál está bien escrita?',o:['hacer','aser','haser','acer'],a:0,e:'«Hacer» se escribe con h y con c.'},
  {q:'¿Qué palabra lleva tilde?',o:['árbol','mesa','libro','casa'],a:0,e:'Es llana y termina en l.'},
  {q:'¿Cuál es el plural de «lápiz»?',o:['lápices','lápizes','lápiz','lapices'],a:0,e:'La z cambia a c y se mantiene la tilde.'},
  {q:'Completa: «___ casa es muy bonita».',o:['Tu','Tú'],a:0,e:'Posesivo: sin tilde.'},
  {q:'¿Qué signo abre una pregunta en español?',o:['¿','?','¡','«'],a:0,e:'Se abre con ¿ y se cierra con ?.'},
  {q:'¿Cuál es un sinónimo de «feliz»?',o:['contento','triste','cansado','enfadado'],a:0,e:'Los sinónimos significan lo mismo o algo muy parecido.'},
  {q:'En «El perro corre rápido», ¿cuál es el verbo?',o:['corre','perro','rápido','el'],a:0,e:'Expresa la acción.'}],5)}

/* 4 · Signos de puntuación */
const A4=()=>card(`<h2>La idea</h2><p class="lead">Los signos de puntuación organizan el texto y marcan las pausas. Una coma mal puesta puede cambiar el sentido de una frase.</p>
<div class="concept"><div><b>Punto ( . )</b>Cierra una oración con sentido completo. Después se escribe mayúscula.</div>
<div><b>Coma ( , )</b>Separa elementos de una enumeración, el vocativo («María, ven») y las aclaraciones.</div>
<div><b>Punto y coma ( ; )</b>Separa oraciones muy relacionadas o enumeraciones que ya llevan comas.</div>
<div><b>Dos puntos ( : )</b>Anuncian una enumeración, una cita o una explicación.</div></div>
<div class="example"><b>Mira la diferencia:</b> «Vamos a comer, niños» (llamas a los niños) y «Vamos a comer niños» (¡te comes a los niños!).</div>`);
const P4=()=>card(`<h2>Practica: ¿qué signo falta?</h2><p class="lead">Consigue 5.</p><div class="lab" id="dr4"></div>`);
function I4(){const T=[['Compré pan___ leche, huevos y fruta.',',','Es una enumeración: los elementos se separan con coma.'],['Pedro___ cierra la puerta.',',','El vocativo (a quien hablas) se separa con coma.'],['Te traje tres regalos___ un libro, una gorra y un balón.',':','Los dos puntos anuncian la enumeración.'],
 ['Llovía mucho___ aun así, salimos a correr.',';','Dos oraciones muy relacionadas se pueden separar con punto y coma.'],['Mi madre dijo___ «Hoy no hay tele».',':','Antes de una cita textual van dos puntos.'],['El examen terminó a las diez___ Después fuimos al recreo.','.','La oración está completa y la siguiente empieza con mayúscula.'],['Madrid, la capital de España___ tiene muchos museos.',',','La aclaración va entre comas.']];
 let last=-1;drill('#dr4',()=>{let k;do k=ri(0,T.length-1);while(k===last);last=k;const t=T[k];return{t:'Puntuación',q:t[0],opts:[',',';',':','.'],r:t[1],h:'¿Es una enumeración, alguien a quien hablas, un anuncio de algo o el final de una idea?',w:t[2]}},5,{xp:5});
 quiz('#qz',[
  {q:'¿Qué signo anuncia una enumeración?',o:['Los dos puntos','El punto','El punto y coma','Las comillas'],a:0,e:'«Necesito tres cosas: …»'},
  {q:'¿Dónde va la coma en «Ana ven aquí»?',o:['Ana, ven aquí','Ana ven, aquí','Ana ven aquí,','No lleva coma'],a:0,e:'El vocativo se separa con coma.'},
  {q:'Después de un punto, la siguiente palabra…',o:['empieza con mayúscula','empieza con minúscula','lleva tilde','va entre comas'],a:0,e:'El punto cierra la oración.'},
  {q:'¿Cuál está bien puntuada?',o:['Compré peras, uvas y manzanas.','Compré, peras uvas y manzanas.','Compré peras uvas, y manzanas.','Compré: peras, uvas, y, manzanas.'],a:0,e:'Comas entre los elementos y «y» antes del último, sin coma.'},
  {q:'«Vamos a comer niños» sin coma significa que…',o:['nos vamos a comer a unos niños','llamamos a los niños a comer','los niños cocinan','no tiene sentido'],a:0,e:'Sin la coma del vocativo, «niños» pasa a ser lo que se come.',h:'Lee la frase en voz alta sin pausa.'}],4)}

/* 5 · Sinónimos y antónimos */
const A5=()=>card(`<h2>La idea</h2><p class="lead">Para escribir bien hay que tener un vocabulario rico y no repetir siempre las mismas palabras.</p>
<div class="concept"><div><b>Sinónimos</b>Palabras que significan lo mismo o algo muy parecido: <i>rápido / veloz</i>, <i>hermoso / bello</i>.</div>
<div><b>Antónimos</b>Palabras de significado opuesto: <i>alto / bajo</i>, <i>abrir / cerrar</i>.</div>
<div><b>Prefijos</b>Algunos antónimos se forman con prefijos: <i>feliz → infeliz</i>, <i>hacer → deshacer</i>, <i>legal → ilegal</i>.</div></div>
<div class="example"><b>Consejo:</b> cuando releas un texto y veas la misma palabra tres veces, busca un sinónimo para alguna de ellas.</div>`);
const P5=()=>card(`<h2>Practica: ¿sinónimo o antónimo?</h2><div class="lab" id="srt"></div>`);
function I5(){sorter('#srt',['Sinónimos','Antónimos'],[{t:'rápido / veloz',c:0},{t:'alegre / contento',c:0},{t:'empezar / comenzar',c:0},{t:'hablar / conversar',c:0},{t:'hermoso / bello',c:0},{t:'alto / bajo',c:1},{t:'abrir / cerrar',c:1},{t:'posible / imposible',c:1,h:'El prefijo «im-» le da el significado contrario.'},{t:'antiguo / moderno',c:1},{t:'ganar / perder',c:1}],{nc:true});
 quiz('#qz',[
  {q:'¿Cuál es un sinónimo de «enorme»?',o:['gigantesco','diminuto','pequeño','corto'],a:0,e:'Ambas significan «muy grande».'},
  {q:'¿Cuál es el antónimo de «generoso»?',o:['tacaño','amable','bondadoso','rico'],a:0,e:'Significan lo contrario.'},
  {q:'¿Qué prefijo forma el antónimo de «obediente»?',o:['des-','re-','pre-','sub-'],a:0,e:'Desobediente.'},
  {q:'«Comenzar» y «empezar» son…',o:['sinónimos','antónimos','homónimos','verbos opuestos'],a:0,e:'Significan lo mismo.'},
  {q:'¿Cuál es el antónimo de «legal»?',o:['ilegal','inlegal','deslegal','antilegal'],a:0,e:'Ante l se usa el prefijo «i-».',h:'Delante de una palabra que empieza por l, el prefijo cambia.'}],4)}

LUMEN.add('espanol',{n:'Español',a:'Lengua · Secundaria',c:'#c2410c',g:'ñ',
 desc:'Escribe y habla mejor: reglas de acentuación, clases de palabras, ortografía, puntuación y vocabulario, con ejercicios para clasificar palabras y corregir errores.',
 L:[{t:'Agudas, llanas y esdrújulas',d:'15 min',a:A1,p:P1,e:()=>EV(5),i:I1},{t:'Clases de palabras',d:'12 min',a:A2,p:P2,e:()=>EV(4),i:I2},{t:'Ortografía y uso',d:'15 min',a:A3,p:P3,e:()=>EV(5),i:I3},{t:'Signos de puntuación',d:'15 min',a:A4,p:P4,e:()=>EV(4),i:I4},{t:'Sinónimos y antónimos',d:'12 min',a:A5,p:P5,e:()=>EV(4),i:I5}]});
}
