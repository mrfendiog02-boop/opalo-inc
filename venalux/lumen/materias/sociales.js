/* Lumen · Ciencias Sociales */
{const {quiz,sorter,card}=LUMEN;
const EV=n=>card(`<h2>Evaluación</h2><p class="lead">Responde sin mirar la teoría. Necesitas ${n} aciertos al primer intento.</p><div class="lab" id="qz"></div>`);

/* 1 · Continentes */
const A1=()=>card(`<h2>La idea</h2><p class="lead">La superficie de la Tierra es en su mayor parte agua: unas <b>tres cuartas partes</b>. Las tierras emergidas se agrupan en continentes.</p>
<div class="concept"><div><b>América</b>Del Ártico al cabo de Hornos; se divide en Norte, Central y Sur.</div><div><b>Europa</b>Pequeño pero muy poblado; limita con Asia en los montes Urales.</div><div><b>África</b>El segundo más grande; lo atraviesa la línea del ecuador.</div>
<div><b>Asia</b>El más grande y el más poblado del mundo.</div><div><b>Oceanía</b>Australia, Nueva Zelanda y miles de islas del Pacífico.</div><div><b>Antártida</b>Cubierta de hielo y sin población permanente.</div></div>
<div class="example"><b>Los océanos:</b> Pacífico (el más grande), Atlántico, Índico, Ártico y Antártico o Austral.</div>`);
const P1=()=>card(`<h2>Practica: ¿en qué continente está?</h2><div class="lab" id="srt"></div>`);
function I1(){sorter('#srt',['América','Europa','África','Asia','Oceanía'],[{t:'Brasil',c:0},{t:'Canadá',c:0},{t:'México',c:0},{t:'Francia',c:1},{t:'Alemania',c:1},{t:'Kenia',c:2},{t:'Egipto',c:2,h:'Está junto al río Nilo, en el noreste de su continente.'},{t:'Nigeria',c:2},{t:'Japón',c:3},{t:'India',c:3},{t:'Australia',c:4},{t:'Nueva Zelanda',c:4}],{nc:true});
 quiz('#qz',[
  {q:'¿En qué continente está Egipto?',o:['África','Asia','Europa','Oceanía'],a:0,e:'En el noreste de África.'},
  {q:'¿Cuál es el continente más grande y más poblado?',o:['Asia','África','América','Europa'],a:0,e:'Asia tiene más de la mitad de la población mundial.'},
  {q:'¿Qué océano separa América de Europa y África?',o:['El Atlántico','El Pacífico','El Índico','El Ártico'],a:0,e:'El Pacífico está entre América y Asia.'},
  {q:'¿En qué continente está Australia?',o:['Oceanía','Asia','América','Antártida'],a:0,e:'Australia es la mayor tierra de Oceanía.'},
  {q:'¿Qué continente no tiene población permanente?',o:['La Antártida','Oceanía','Europa','África'],a:0,e:'Solo hay científicos en estancias temporales.'}],4)}

/* 2 · Poderes del Estado */
const A2=()=>card(`<h2>La idea</h2><p class="lead">En una democracia el poder se reparte en tres para que ninguno lo controle todo. A esto se le llama <b>separación de poderes</b>, una idea defendida por el pensador Montesquieu en el siglo XVIII.</p>
<div class="concept"><div><b>Poder Legislativo</b>El parlamento o congreso: hace y aprueba las leyes, vota el presupuesto y controla al gobierno.</div><div><b>Poder Ejecutivo</b>El gobierno (presidente o primer ministro y ministros): dirige el país y aplica las leyes.</div><div><b>Poder Judicial</b>Los jueces y tribunales: juzgan si se cumplen las leyes y resuelven conflictos.</div></div>
<div class="example">Por encima de todos está la <b>Constitución</b>, la ley más importante de un país: dice cómo se organiza el Estado y qué derechos tienen las personas.</div>`);
const P2=()=>card(`<h2>Practica: ¿a qué poder corresponde?</h2><div class="lab" id="srt"></div>`);
function I2(){sorter('#srt',['Poder Legislativo','Poder Ejecutivo','Poder Judicial'],[
 {t:'Aprobar nuevas leyes',c:0},{t:'Debatir y votar el presupuesto del país',c:0,h:'Piensa en quién representa a los ciudadanos y vota.'},{t:'Controlar al gobierno con preguntas y comisiones',c:0},
 {t:'Dirigir el gobierno y los ministerios',c:1},{t:'Aplicar las leyes cada día',c:1},{t:'Representar al país ante otros Estados',c:1},
 {t:'Juzgar delitos y dictar sentencias',c:2},{t:'Resolver conflictos entre personas o empresas',c:2},{t:'Decidir si una ley respeta la Constitución',c:2,h:'Lo hacen órganos con jueces, como un tribunal constitucional.'}],{nc:true});
 quiz('#qz',[
  {q:'¿Qué poder aprueba las leyes?',o:['El Legislativo','El Ejecutivo','El Judicial','El ejército'],a:0,e:'El parlamento o congreso.'},
  {q:'¿Quién juzga los delitos?',o:['El Poder Judicial','El Poder Legislativo','El Poder Ejecutivo','La policía'],a:0,e:'Los jueces y tribunales.'},
  {q:'El presidente o el primer ministro forma parte del…',o:['Poder Ejecutivo','Poder Legislativo','Poder Judicial','Tribunal Supremo'],a:0,e:'Encabeza el gobierno.'},
  {q:'¿Para qué sirve la separación de poderes?',o:['Para evitar que una persona o grupo concentre todo el poder','Para que haya más elecciones','Para que el gobierno haga las leyes','Para que los jueces gobiernen'],a:0,e:'Cada poder controla y limita a los otros.'},
  {q:'¿Cuál es la ley más importante de un país?',o:['La Constitución','El Código Penal','El presupuesto','Un decreto del presidente'],a:0,e:'Todas las demás leyes deben respetarla.'}],4)}

/* 3 · El mundo actual */
const A3=()=>card(`<h2>La idea</h2><p class="lead">Para entender el mundo de hoy necesitamos ubicarnos en el mapa, conocer cómo se reparte la población y saber qué derechos compartimos.</p>
<div class="concept"><div><b>Ecuador</b>Línea imaginaria que divide la Tierra en hemisferio <b>norte</b> y hemisferio <b>sur</b>.</div><div><b>Meridiano de Greenwich</b>Divide la Tierra en hemisferio <b>este</b> y <b>oeste</b>.</div>
<div><b>Población</b>Más de 8000 millones de personas. Según la ONU, India es el país más poblado desde 2023, por delante de China.</div><div><b>Demografía</b>Ciencia que estudia la población: nacimientos, muertes y migraciones.</div>
<div><b>Derechos humanos</b>La ONU aprobó la Declaración Universal de los Derechos Humanos en 1948.</div><div><b>Democracia</b>Del griego «demos» (pueblo) y «kratos» (poder): el poder viene del pueblo, que elige a sus gobernantes.</div></div>`);
const P3=()=>card(`<h2>Practica: ¿hemisferio norte o sur?</h2><div class="lab" id="srt"></div>`);
function I3(){sorter('#srt',['Hemisferio norte','Hemisferio sur'],[{t:'Canadá',c:0},{t:'Japón',c:0},{t:'España',c:0},{t:'México',c:0},{t:'Argentina',c:1},{t:'Australia',c:1},{t:'Sudáfrica',c:1},{t:'Chile',c:1}],{nc:true});
 quiz('#qz',[
  {q:'¿Cuál es el océano más grande del planeta?',o:['Pacífico','Atlántico','Índico','Ártico'],a:0,e:'Cubre cerca de un tercio de la superficie terrestre.'},
  {q:'¿Qué línea divide la Tierra en hemisferio norte y sur?',o:['El ecuador','El meridiano de Greenwich','El trópico de Cáncer','El círculo polar'],a:0,e:'Greenwich, en cambio, divide este y oeste.'},
  {q:'¿Cuál es la capital de Canadá?',o:['Ottawa','Toronto','Montreal','Vancouver'],a:0,e:'Toronto es la ciudad más grande, pero no la capital.'},
  {q:'Según la ONU, ¿qué país es el más poblado del mundo desde 2023?',o:['India','China','Estados Unidos','Indonesia'],a:0,e:'India superó a China en 2023.'},
  {q:'¿En qué año se aprobó la Declaración Universal de los Derechos Humanos?',o:['1948','1789','1918','2000'],a:0,e:'El 10 de diciembre de 1948.'},
  {q:'¿Qué estudia la demografía?',o:['La población: nacimientos, muertes y migraciones','El relieve y las montañas','El clima','Las leyes de un país'],a:0,e:'Analiza cuántas personas hay y cómo cambian.'},
  {q:'¿Qué significa «democracia»?',o:['Poder del pueblo','Gobierno de uno solo','Gobierno de los ricos','Gobierno de los sabios'],a:0,e:'Del griego «demos» (pueblo) y «kratos» (poder).'}],5)}

/* 4 · Derechos humanos y ciudadanía */
const A4=()=>card(`<h2>La idea</h2><p class="lead">Los <b>derechos humanos</b> son los que tiene toda persona por el simple hecho de serlo, sin importar su país, sexo, religión u origen. Se recogen en la <b>Declaración Universal de los Derechos Humanos</b>, aprobada por la ONU en 1948.</p>
<div class="concept"><div><b>Universales</b>Valen para todas las personas del mundo.</div>
<div><b>Inalienables</b>Nadie te los puede quitar ni puedes renunciar a ellos.</div>
<div><b>Derechos</b>Lo que la sociedad debe garantizarte: educación, salud, libertad de expresión, voto.</div>
<div><b>Deberes</b>Lo que tú aportas a la sociedad: respetar las leyes y a los demás, cuidar lo común, pagar impuestos.</div></div>
<div class="example"><b>Ciudadanía:</b> un buen ciudadano conoce sus derechos y cumple sus deberes. Ambos van juntos: mi libertad termina donde empieza la de los demás.</div>`);
const P4=()=>card(`<h2>Practica: ¿derecho o deber?</h2><div class="lab" id="srt"></div>`);
function I4(){sorter('#srt',['Derecho','Deber'],[{t:'Recibir educación',c:0},{t:'Expresar mis opiniones',c:0},{t:'Ser atendido en un hospital',c:0},{t:'Votar al ser mayor de edad',c:0},{t:'Ser tratado con igualdad',c:0},{t:'Respetar las leyes',c:1},{t:'Cuidar el medio ambiente',c:1},{t:'Respetar las opiniones de los demás',c:1,h:'Es algo que tú haces por los demás.'},{t:'Pagar impuestos',c:1},{t:'No dañar el mobiliario público',c:1}],{nc:true});
 quiz('#qz',[
  {q:'¿En qué año aprobó la ONU la Declaración Universal de los Derechos Humanos?',o:['1948','1789','1914','2000'],a:0,e:'El 10 de diciembre de 1948.'},
  {q:'Que los derechos humanos sean «universales» significa que…',o:['valen para todas las personas','solo valen en un país','solo los tienen los adultos','se pueden comprar'],a:0,e:'Todas las personas del mundo los tienen.'},
  {q:'¿Cuál de estos es un deber?',o:['Respetar las leyes','Recibir educación','Tener nombre','Ser escuchado'],a:0,e:'Es algo que aportamos a la sociedad.'},
  {q:'«Inalienable» quiere decir que…',o:['nadie te lo puede quitar','solo dura un año','depende de tu dinero','lo decide cada colegio'],a:0,e:'No se puede quitar ni vender.'},
  {q:'¿Qué organización internacional promueve los derechos humanos en el mundo?',o:['La ONU','La FIFA','La NASA','La OPEP'],a:0,e:'La Organización de las Naciones Unidas.',h:'Es la misma que aprobó la Declaración.'}],4)}

LUMEN.add('sociales',{n:'Ciencias Sociales',a:'Humanidades · Secundaria',c:'#0d5c91',g:'0°',
 desc:'El planeta, sus países y cómo se organizan las sociedades: continentes, poderes del Estado, derechos humanos y ciudadanía, con ejercicios para clasificar y razonar.',
 L:[{t:'Continentes y océanos',d:'12 min',a:A1,p:P1,e:()=>EV(4),i:I1},{t:'Los poderes del Estado',d:'12 min',a:A2,p:P2,e:()=>EV(4),i:I2},{t:'El mundo actual',d:'15 min',a:A3,p:P3,e:()=>EV(5),i:I3},{t:'Derechos humanos y ciudadanía',d:'12 min',a:A4,p:P4,e:()=>EV(4),i:I4}]});
}
