/* Lumen · Historia */
{const {$,quiz,order,sorter,explore,card}=LUMEN;
const AL=[
 {t:'Haití',s:'1804 · de Francia',b:'Proclamada el <b>1 de enero de 1804</b> tras una revolución de personas esclavizadas dirigida por Toussaint Louverture y Jean-Jacques Dessalines. Fue la <b>primera nación independiente de América Latina</b> y la primera república fundada tras abolir la esclavitud.<br><b>Ganador:</b> los revolucionarios haitianos derrotaron al ejército de Napoleón.'},
 {t:'México',s:'1810–1821 · de España',b:'Empezó con el <b>Grito de Dolores</b> del cura Miguel Hidalgo (16 de septiembre de 1810) y se consumó el <b>27 de septiembre de 1821</b>, cuando el Ejército Trigarante entró en la Ciudad de México.<br><b>Ganador:</b> los independentistas mexicanos.'},
 {t:'Centroamérica',s:'1821 · de España',b:'Guatemala, El Salvador, Honduras, Nicaragua y Costa Rica firmaron el Acta de Independencia el <b>15 de septiembre de 1821</b>, sin guerra. Fueron anexionadas al Imperio mexicano (1822–1823) y después formaron las Provincias Unidas del Centro de América, que se disolvieron entre 1838 y 1841.'},
 {t:'Colombia',s:'1810–1819 · de España',b:'El Grito de Independencia fue el <b>20 de julio de 1810</b>. Simón Bolívar aseguró la victoria en la <b>Batalla de Boyacá</b> (7 de agosto de 1819). Formó parte de la Gran Colombia hasta 1830.<br><b>Ganador:</b> el ejército de Bolívar.'},
 {t:'Venezuela',s:'1811–1821 · de España',b:'Firmó su Acta de Independencia el <b>5 de julio de 1811</b>, la primera de Sudamérica. La victoria decisiva llegó en la <b>Batalla de Carabobo</b> (24 de junio de 1821).<br><b>Ganador:</b> los patriotas dirigidos por Bolívar.'},
 {t:'Ecuador',s:'1822 · de España',b:'Antonio José de Sucre ganó la <b>Batalla de Pichincha</b> (24 de mayo de 1822). Ecuador formó parte de la Gran Colombia hasta separarse en 1830.'},
 {t:'Perú',s:'1821–1824 · de España',b:'José de San Martín proclamó la independencia el <b>28 de julio de 1821</b>. La <b>Batalla de Ayacucho</b> (9 de diciembre de 1824), ganada por Sucre, puso fin al dominio español en Sudamérica.'},
 {t:'Bolivia',s:'1825 · de España',b:'Declaró su independencia el <b>6 de agosto de 1825</b> y tomó su nombre de Simón Bolívar.'},
 {t:'Argentina',s:'1816 · de España',b:'La Revolución de Mayo (1810) creó el primer gobierno propio y el <b>Congreso de Tucumán</b> declaró la independencia el <b>9 de julio de 1816</b>.'},
 {t:'Chile',s:'1818 · de España',b:'Proclamada el <b>12 de febrero de 1818</b>. San Martín y Bernardo O’Higgins la aseguraron en la <b>Batalla de Maipú</b> (5 de abril de 1818).<br><b>Ganador:</b> el Ejército de los Andes y los patriotas chilenos.'},
 {t:'Paraguay',s:'1811 · de España',b:'Se independizó el <b>14 y 15 de mayo de 1811</b> casi sin combates, tras rechazar también la autoridad de Buenos Aires.'},
 {t:'Uruguay',s:'1825–1828 · de Brasil',b:'Declaró su independencia del Imperio de Brasil el <b>25 de agosto de 1825</b>. Tras la guerra entre Argentina y Brasil, que no tuvo un vencedor claro, ambos países aceptaron un Uruguay independiente en <b>1828</b> con mediación británica.'},
 {t:'Brasil',s:'1822 · de Portugal',b:'El príncipe Pedro proclamó la independencia con el <b>Grito de Ipiranga</b> (7 de septiembre de 1822) y se convirtió en el emperador Pedro I. Fue un proceso casi sin guerra.'},
 {t:'República Dominicana',s:'1844 · de Haití',b:'Proclamada el <b>27 de febrero de 1844</b> por los trinitarios de Juan Pablo Duarte, Francisco del Rosario Sánchez y Matías Ramón Mella. Tuvo que defenderse de Haití hasta 1856 y recuperar su soberanía frente a España en 1865. Lo verás en la lección «La isla compartida».'},
 {t:'Cuba',s:'1898–1902 · de España',b:'Tras las guerras de 1868–1878 y 1895–1898, con figuras como José Martí y Antonio Maceo, Estados Unidos intervino en 1898 y derrotó a España. Después de una ocupación estadounidense, la República de Cuba nació el <b>20 de mayo de 1902</b>.'},
 {t:'Panamá',s:'1821 y 1903',b:'Se separó de España el <b>28 de noviembre de 1821</b> y se unió a la Gran Colombia. Se separó de Colombia el <b>3 de noviembre de 1903</b> con apoyo de Estados Unidos, que después construyó el canal.'}];
const AS=[
 {t:'Canadá',s:'1867 · 1931 · 1982 · del Reino Unido',b:'Su independencia fue <b>gradual y pacífica</b>. En <b>1867</b> nació la Confederación canadiense con gobierno propio; en <b>1931</b> el Estatuto de Westminster le dio plena autonomía; y en <b>1982</b> obtuvo su propia constitución. El monarca británico sigue siendo jefe de Estado simbólico.'},
 {t:'China',s:'1911 · 1912 · 1949',b:'China nunca fue una colonia completa, pero potencias extranjeras le arrebataron territorios tras las <b>Guerras del Opio</b>. La <b>Revolución de Xinhai</b> (1911) acabó con la dinastía Qing y nació la República de China (1912). Tras la guerra civil, Mao Zedong proclamó la <b>República Popular China</b> el <b>1 de octubre de 1949</b>; el gobierno nacionalista se trasladó a Taiwán.'},
 {t:'Hong Kong y Macao',s:'1997 · 1999',b:'Hong Kong, cedido al Reino Unido tras la Primera Guerra del Opio, volvió a China el <b>1 de julio de 1997</b>. Macao, administrado por Portugal, volvió el <b>20 de diciembre de 1999</b>.'},
 {t:'Corea',s:'1945 · de Japón',b:'Japón <b>se anexionó Corea en 1910</b>. Fue liberada el <b>15 de agosto de 1945</b>, al final de la Segunda Guerra Mundial, pero quedó dividida: en 1948 nacieron Corea del Sur y Corea del Norte.'},
 {t:'Filipinas',s:'1898 · 1946',b:'Se declaró independiente de España el <b>12 de junio de 1898</b>, pero España cedió las islas a Estados Unidos, que ganó la guerra filipino-estadounidense (1899–1902). La independencia llegó el <b>4 de julio de 1946</b>.'},
 {t:'Indonesia',s:'1945–1949 · de Países Bajos',b:'Sukarno proclamó la independencia el <b>17 de agosto de 1945</b>. Tras cuatro años de guerra contra los Países Bajos, estos la reconocieron en <b>diciembre de 1949</b>.<br><b>Ganador:</b> Indonesia.'},
 {t:'Vietnam',s:'1945–1954 · de Francia',b:'Ho Chi Minh proclamó la independencia el <b>2 de septiembre de 1945</b>. El Viet Minh derrotó a Francia en <b>Dien Bien Phu</b> (1954), pero el país quedó dividido hasta 1975–1976.<br><b>Ganador de la guerra de Indochina:</b> el Viet Minh.'},
 {t:'India',s:'1947 · del Reino Unido',b:'Se independizó el <b>15 de agosto de 1947</b> tras décadas de lucha no violenta liderada por Mahatma Gandhi. El territorio se dividió en India y Pakistán.'},
 {t:'Birmania (Myanmar)',s:'1948 · del Reino Unido',b:'Se independizó el <b>4 de enero de 1948</b>.'},
 {t:'Malasia y Singapur',s:'1957 · 1965',b:'Malasia (entonces Malaya) se independizó del Reino Unido el <b>31 de agosto de 1957</b>. Singapur se separó de Malasia el <b>9 de agosto de 1965</b>.'}];
const W=[
 {r:'am',t:'Guerra México–Estados Unidos',y:'1846–1848',v:['México','Estados Unidos'],w:'Estados Unidos',c:'México cedió cerca de la mitad de su territorio, incluidas California y Nuevo México (Tratado de Guadalupe Hidalgo).'},
 {r:'am',t:'Guerra de la Triple Alianza',y:'1864–1870',v:['Paraguay','Brasil, Argentina y Uruguay'],w:'Brasil, Argentina y Uruguay',c:'Paraguay perdió territorio y gran parte de su población.'},
 {r:'am',t:'Guerra del Pacífico',y:'1879–1884',v:['Perú y Bolivia','Chile'],w:'Chile',c:'Bolivia perdió su salida al mar y Perú, la provincia de Tarapacá.'},
 {r:'am',t:'Guerra hispano-estadounidense',y:'1898',v:['España','Estados Unidos'],w:'Estados Unidos',c:'España perdió Cuba, Puerto Rico, Filipinas y Guam.'},
 {r:'am',t:'Guerra del Chaco',y:'1932–1935',v:['Bolivia','Paraguay'],w:'Paraguay',c:'Paraguay se quedó con la mayor parte del Chaco Boreal.'},
 {r:'am',t:'Guerra de las Malvinas',y:'1982',v:['Argentina','Reino Unido'],w:'Reino Unido',c:'Las islas siguieron bajo control británico; Argentina mantiene su reclamación.'},
 {r:'do',t:'Guerra de Independencia Dominicana',y:'1844–1856',v:['Haití','República Dominicana'],w:'República Dominicana',c:'Haití intentó varias veces recuperar el este de la isla y fue derrotado en todas sus campañas.'},
 {r:'do',t:'Guerra de la Restauración',y:'1863–1865',v:['España','República Dominicana'],w:'República Dominicana',c:'España se retiró en 1865 y el país recuperó su independencia.'},
 {r:'as',t:'Primera Guerra del Opio',y:'1839–1842',v:['China (dinastía Qing)','Reino Unido'],w:'Reino Unido',c:'China cedió Hong Kong y abrió puertos al comercio británico (Tratado de Nankín).'},
 {r:'as',t:'Primera guerra sino-japonesa',y:'1894–1895',v:['China','Japón'],w:'Japón',c:'Japón obtuvo Taiwán y se convirtió en potencia regional.'},
 {r:'as',t:'Guerra ruso-japonesa',y:'1904–1905',v:['Rusia','Japón'],w:'Japón',c:'Primera vez en la era moderna que un país asiático venció a una potencia europea.'},
 {r:'as',t:'Guerra civil china',y:'1927–1949',v:['Nacionalistas (Kuomintang)','Comunistas de Mao Zedong'],w:'Comunistas de Mao Zedong',c:'Nació la República Popular China; los nacionalistas se refugiaron en Taiwán.'},
 {r:'as',t:'Guerra de Corea',y:'1950–1953',v:['Corea del Norte y China','Corea del Sur, EE. UU. y la ONU'],w:null,c:'Terminó con un armisticio, no con un tratado de paz. La península sigue dividida.'},
 {r:'as',t:'Guerra de Vietnam',y:'1955–1975',v:['Vietnam del Sur y EE. UU.','Vietnam del Norte'],w:'Vietnam del Norte',c:'Saigón cayó el 30 de abril de 1975 y el país se reunificó en 1976.'}];
const ANX=[['Santo Domingo, ocupado por Haití','1822–1844'],['Centroamérica, al Imperio mexicano','1822–1823'],['Texas, a Estados Unidos','1845'],['República Dominicana, a España','1861–1865'],['Hawái, a Estados Unidos','1898'],['Puerto Rico, a Estados Unidos','1898'],['Corea, a Japón','1910–1945']];

const EV=n=>card(`<h2>Evaluación</h2><p class="lead">La teoría queda oculta: responde con lo que has aprendido. Solo cuentan los aciertos al primer intento; necesitas ${n}.</p><div class="lab" id="qz"></div>`);

/* 1 · Línea del tiempo */
const A1=()=>card(`<h2>La idea</h2><p class="lead">La historia se entiende mejor cuando sabes <b>qué pasó antes y qué después</b>. Para ordenarla, los historiadores dividen el pasado en grandes etapas.</p>
<div class="concept"><div><b>Prehistoria</b>Desde los primeros seres humanos hasta la invención de la escritura, hacia el 3500 a. C.</div><div><b>Edad Antigua</b>De la escritura a la caída del Imperio romano de Occidente (476).</div>
<div><b>Edad Media</b>Del 476 a la caída de Constantinopla (1453) o la llegada de Colón a América (1492).</div><div><b>Edad Moderna</b>Hasta la Revolución francesa (1789).</div><div><b>Edad Contemporánea</b>Desde 1789 hasta hoy.</div></div>
<div class="example"><b>Cómo contar el tiempo:</b> «a. C.» significa antes de Cristo y se cuenta hacia atrás: el año 500 a. C. es más antiguo que el 200 a. C. Un <b>siglo</b> son 100 años: el siglo XIX va de 1801 a 1900.</div>`);
const P1=()=>card(`<h2>Practica: ordena los acontecimientos</h2><p class="lead">Del más antiguo (arriba) al más reciente (abajo). Al acertar verás las fechas.</p><div class="lab" id="ord"></div>`);
function I1(){order('#ord',[{t:'Caída del Imperio romano de Occidente',y:476},{t:'Imprenta de tipos móviles de Gutenberg',y:1450,yl:'hacia 1450'},{t:'Llegada de Cristóbal Colón a América',y:1492},{t:'Independencia de los Estados Unidos',y:1776},
 {t:'Comienzo de la Revolución francesa',y:1789},{t:'Comienzo de la Primera Guerra Mundial',y:1914},{t:'Llegada del ser humano a la Luna',y:1969},{t:'Caída del Muro de Berlín',y:1989}],null,{nc:true});
 quiz('#qz',[
  {q:'¿Qué acontecimiento marca el final de la Prehistoria?',o:['La invención de la escritura','El descubrimiento del fuego','La caída de Roma','La invención de la rueda'],a:0,e:'Con la escritura empiezan las fuentes escritas y la Historia.'},
  {q:'¿Qué siglo empieza en el año 1801?',o:['El siglo XIX','El siglo XVIII','El siglo XX','El siglo XVII'],a:0,e:'El siglo XIX va de 1801 a 1900.',h:'El siglo I va del año 1 al 100.'},
  {q:'¿Cuál de estos hechos ocurrió primero?',o:['La imprenta de Gutenberg','La llegada de Colón a América','La Revolución francesa','La llegada a la Luna'],a:0,e:'Hacia 1450, antes que 1492, 1789 y 1969.'},
  {q:'¿En qué año comenzó la Revolución francesa?',o:['1789','1492','1914','1776'],a:0,e:'Marca el inicio de la Edad Contemporánea.'},
  {q:'¿Qué etapa sigue a la Edad Media?',o:['La Edad Moderna','La Edad Antigua','La Prehistoria','La Edad Contemporánea'],a:0,e:'Antigua → Media → Moderna → Contemporánea.'},
  {q:'¿Qué año es más antiguo?',o:['500 a. C.','200 a. C.','100 d. C.','476 d. C.'],a:0,e:'Antes de Cristo se cuenta hacia atrás: 500 a. C. está más lejos.'}],5)}

/* 2 · Civilizaciones antiguas */
const CIV=[
 {t:'Mesopotamia',s:'hacia 3500 a. C. · entre los ríos Tigris y Éufrates',b:'Los sumerios inventaron la <b>escritura cuneiforme</b> (con cuñas sobre barro) y fundaron las primeras ciudades. El rey Hammurabi de Babilonia escribió uno de los primeros códigos de leyes.'},
 {t:'Egipto',s:'hacia 3100 a. C. · junto al río Nilo',b:'Gobernado por <b>faraones</b>. Construyó las <b>pirámides de Guiza</b> como tumbas, usó la escritura <b>jeroglífica</b> y dependía de las crecidas del Nilo para cultivar.'},
 {t:'Grecia',s:'siglos VIII–II a. C.',b:'Organizada en ciudades-Estado (polis) como Atenas y Esparta. En Atenas nació la <b>democracia</b> en el siglo V a. C. Creó la filosofía, el teatro y los <b>Juegos Olímpicos</b>.'},
 {t:'Roma',s:'753 a. C. – 476 d. C.',b:'Pasó de monarquía a república y a imperio. Dejó el <b>derecho romano</b>, el latín (origen del español), calzadas y <b>acueductos</b>. El Imperio de Occidente cayó en el 476.'},
 {t:'China antigua',s:'dinastías desde el II milenio a. C.',b:'Inventó el <b>papel</b>, la brújula y la pólvora. La <b>Gran Muralla</b> se construyó y amplió durante siglos para protegerse de los pueblos del norte.'},
 {t:'Mayas',s:'Mesoamérica · periodo clásico 250–900 d. C.',b:'Construyeron ciudades como Tikal y Chichén Itzá. Usaron un sistema de numeración con el <b>cero</b> y calendarios muy precisos.'},
 {t:'Incas',s:'Andes · siglos XV–XVI',b:'Su capital fue <b>Cuzco</b>. Construyeron <b>Machu Picchu</b> y una enorme red de caminos. No tenían escritura alfabética: registraban datos con cuerdas anudadas llamadas quipus.'}];
const A2=()=>card(`<h2>Las primeras civilizaciones</h2><p class="lead">Una <b>civilización</b> aparece cuando las personas viven en ciudades, tienen gobierno, escritura y especialización en el trabajo. Toca cada ficha y revisa al menos 5.</p><div class="lab" id="ex"></div>`);
const P2=()=>card(`<h2>Practica: ¿qué civilización lo creó?</h2><div class="lab" id="srt"></div>`);
function I2(){explore('#ex',CIV,5);
 sorter('#srt',['Mesopotamia','Egipto','Grecia','Roma'],[{t:'Escritura cuneiforme',c:0},{t:'Código de Hammurabi',c:0},{t:'Pirámides de Guiza',c:1},{t:'Jeroglíficos',c:1},{t:'Democracia',c:2},{t:'Juegos Olímpicos',c:2},{t:'Derecho romano',c:3},{t:'Acueductos',c:3}],{nc:true});
 quiz('#qz',[
  {q:'¿Qué civilización desarrolló la escritura cuneiforme?',o:['Mesopotamia','Egipto','China','Roma'],a:0,e:'Los sumerios escribían con cuñas sobre tablillas de barro.'},
  {q:'¿En qué ciudad griega surgió la democracia?',o:['Atenas','Esparta','Troya','Corinto'],a:0,e:'En el siglo V a. C.'},
  {q:'¿Qué pueblo construyó las pirámides de Guiza?',o:['Los egipcios','Los romanos','Los mayas','Los persas'],a:0,e:'Como tumbas de faraones, hace unos 4500 años.'},
  {q:'¿Qué civilización americana usaba el cero en su sistema de numeración?',o:['La maya','La inca','La romana','La vikinga'],a:0,e:'Los mayas tenían un símbolo para el cero.'},
  {q:'¿Cuál era la capital del Imperio inca?',o:['Cuzco','Tenochtitlan','Lima','Quito'],a:0,e:'Tenochtitlan fue la capital mexica.'},
  {q:'¿Qué idioma, origen del español, hablaban los romanos?',o:['El latín','El griego','El árabe','El celta'],a:0,e:'El español es una lengua romance: viene del latín.'}],5)}

/* 3 · El mundo contemporáneo */
const CON=[
 {t:'Revolución Industrial',s:'desde mediados del siglo XVIII',b:'Empezó en <b>Gran Bretaña</b> con la máquina de vapor y las fábricas. La gente se mudó del campo a las ciudades y cambió la forma de trabajar.'},
 {t:'Revolución francesa',s:'1789',b:'El pueblo se rebeló contra la monarquía absoluta. Su lema fue <b>«Libertad, igualdad, fraternidad»</b> y difundió la idea de derechos de los ciudadanos.'},
 {t:'Primera Guerra Mundial',s:'1914–1918',b:'Empezó tras el <b>asesinato del archiduque Francisco Fernando</b> en Sarajevo. <b>Ganadores: los Aliados</b> (Francia, Reino Unido, Rusia hasta 1917, Italia y Estados Unidos) frente a Alemania, Austria-Hungría y el Imperio otomano.'},
 {t:'Segunda Guerra Mundial',s:'1939–1945',b:'Empezó con la invasión alemana de Polonia. <b>Ganadores: los Aliados</b> (Reino Unido, Unión Soviética, Estados Unidos, China y otros) frente al Eje (Alemania, Italia y Japón). Terminó en 1945.'},
 {t:'ONU',s:'1945',b:'La Organización de las Naciones Unidas se fundó en octubre de 1945 para mantener la paz y la cooperación entre países.'},
 {t:'Guerra Fría',s:'1947–1991',b:'Rivalidad entre Estados Unidos y la Unión Soviética sin guerra directa entre ellos. Terminó con la disolución de la URSS en 1991.'},
 {t:'Caída del Muro de Berlín',s:'1989',b:'Simbolizó el final de los regímenes comunistas de Europa del Este. Alemania se reunificó en 1990.'}];
const A3=()=>card(`<h2>Revoluciones y guerras mundiales</h2><p class="lead">Los últimos 250 años transformaron el mundo más que los mil anteriores. Revisa al menos 6 fichas.</p><div class="lab" id="ex"></div>`);
const P3=()=>card(`<h2>Practica: ordena la época contemporánea</h2><div class="lab" id="ord"></div>`);
function I3(){explore('#ex',CON,6);
 order('#ord',[{t:'Revolución francesa',y:1789},{t:'Comienzo de la Primera Guerra Mundial',y:1914},{t:'Comienzo de la Segunda Guerra Mundial',y:1939},{t:'Fundación de la ONU',y:1945},{t:'Caída del Muro de Berlín',y:1989},{t:'Disolución de la Unión Soviética',y:1991}],null,{nc:true});
 quiz('#qz',[
  {q:'¿Dónde comenzó la Revolución Industrial?',o:['En Gran Bretaña','En Francia','En Estados Unidos','En Japón'],a:0,e:'Con la máquina de vapor y las fábricas textiles.'},
  {q:'¿Cuál fue el lema de la Revolución francesa?',o:['Libertad, igualdad, fraternidad','Orden y progreso','Dios, patria y rey','Paz, pan y tierra'],a:0,e:'Sigue siendo el lema de Francia.'},
  {q:'¿Qué hecho desencadenó la Primera Guerra Mundial?',o:['El asesinato del archiduque Francisco Fernando','La invasión de Polonia','La caída del Muro de Berlín','El ataque a Pearl Harbor'],a:0,e:'Ocurrió en Sarajevo en junio de 1914.'},
  {q:'¿Quién ganó la Segunda Guerra Mundial?',o:['Los Aliados','El Eje','Nadie: terminó en empate','Solo Alemania'],a:0,e:'Reino Unido, la URSS, Estados Unidos, China y otros vencieron a Alemania, Italia y Japón.'},
  {q:'¿Qué organización se fundó en 1945 para mantener la paz?',o:['La ONU','La OTAN','La Unión Europea','La Cruz Roja'],a:0,e:'La Organización de las Naciones Unidas.'},
  {q:'¿Qué potencias se enfrentaron en la Guerra Fría?',o:['Estados Unidos y la Unión Soviética','Francia y Alemania','China y Japón','Reino Unido y España'],a:0,e:'Una rivalidad de más de 40 años sin guerra directa entre ellas.'}],5)}

/* 4 · Independencias de América Latina */
const A4=()=>card(`<h2>De colonias a naciones</h2><p class="lead">Entre 1804 y 1903 casi toda América Latina se independizó. La mayoría lo hizo de <b>España</b>; Brasil, de <b>Portugal</b>; Haití, de <b>Francia</b>; y la República Dominicana, de <b>Haití</b>. Revisa al menos 10 fichas.</p><div class="lab" id="ex"></div>`);
const P4=()=>card(`<h2>Practica: ordena las independencias</h2><p class="lead">Del más antiguo (arriba) al más reciente (abajo).</p><div class="lab" id="ord"></div>`);
function I4(){explore('#ex',AL,10);
 order('#ord',[{t:'Haití',y:1804},{t:'Paraguay',y:1811},{t:'Argentina',y:1816},{t:'Chile',y:1818},{t:'México (consumada)',y:1821},{t:'Brasil',y:1822},{t:'Bolivia',y:1825},{t:'República Dominicana',y:1844},{t:'Cuba (república)',y:1902}],null,{nc:true});
 quiz('#qz',[
  {q:'¿Cuál fue el primer país independiente de América Latina?',o:['Haití','México','Argentina','Venezuela'],a:0,e:'Haití se independizó de Francia en 1804.'},
  {q:'¿De qué país se independizó Brasil?',o:['Portugal','España','Francia','Inglaterra'],a:0,e:'En 1822, con el Grito de Ipiranga.'},
  {q:'¿Qué batalla de 1824 puso fin al dominio español en Sudamérica?',o:['Ayacucho','Boyacá','Maipú','Carabobo'],a:0,e:'La ganó Antonio José de Sucre el 9 de diciembre de 1824.'},
  {q:'¿De qué país se independizó la República Dominicana en 1844?',o:['Haití','España','Francia','Estados Unidos'],a:0,e:'Haití ocupaba Santo Domingo desde 1822.'},
  {q:'¿Qué país se separó de Colombia en 1903?',o:['Panamá','Venezuela','Ecuador','Costa Rica'],a:0,e:'Con apoyo de Estados Unidos.'},
  {q:'¿Qué día se independizó Centroamérica de España?',o:['15 de septiembre de 1821','4 de julio de 1776','27 de febrero de 1844','9 de julio de 1816'],a:0,e:'Se firmó el Acta de Independencia en Guatemala.'}],5)}

/* 5 · Canadá, China y Asia oriental */
const A5=()=>card(`<h2>Independencias en el siglo XX</h2><p class="lead">Mientras América se independizó sobre todo en el siglo XIX, la mayor parte de Asia lo hizo en el siglo XX, después de la Segunda Guerra Mundial. Canadá se separó del Reino Unido paso a paso y sin guerra. Revisa al menos 7 fichas.</p><div class="lab" id="ex"></div>`);
const P5=()=>card(`<h2>Practica: ¿de quién se independizó?</h2><div class="lab" id="srt"></div>`);
function I5(){explore('#ex',AS,7);
 sorter('#srt',['Reino Unido','Francia','Países Bajos','Estados Unidos','Japón'],[{t:'Canadá',c:0},{t:'India',c:0},{t:'Birmania',c:0},{t:'Malasia',c:0},{t:'Vietnam',c:1},{t:'Indonesia',c:2},{t:'Filipinas (1946)',c:3},{t:'Corea (1945)',c:4}],{nc:true});
 quiz('#qz',[
  {q:'¿En qué año nació la Confederación canadiense?',o:['1867','1776','1931','1982'],a:0,e:'El 1 de julio de 1867, hoy Día de Canadá.'},
  {q:'¿Qué dinastía china terminó con la Revolución de 1911?',o:['Qing','Ming','Han','Tang'],a:0,e:'Gobernó China desde 1644 hasta 1912.'},
  {q:'¿Quién proclamó la República Popular China en 1949?',o:['Mao Zedong','Sun Yat-sen','Chiang Kai-shek','Ho Chi Minh'],a:0,e:'El 1 de octubre de 1949.'},
  {q:'¿Qué país se anexionó Corea en 1910?',o:['Japón','China','Rusia','Estados Unidos'],a:0,e:'Japón la gobernó hasta 1945.'},
  {q:'¿De qué país se independizó Filipinas en 1946?',o:['Estados Unidos','España','Japón','Reino Unido'],a:0,e:'Estados Unidos la controlaba desde 1898.'},
  {q:'¿Qué país europeo perdió la batalla de Dien Bien Phu en 1954?',o:['Francia','Países Bajos','Reino Unido','Portugal'],a:0,e:'La derrota puso fin a su dominio en Indochina.'}],5)}

/* 6 · Guerras y anexiones */
const A6=()=>card(`<h2>Guerras que cambiaron fronteras</h2><p class="lead">En cada ficha verás quién luchó y <b>quién ganó</b>. Estúdialas bien: en la evaluación estarán ocultas.</p>
<div class="filters" id="wf"><button data-r="all" class="on">Todas</button><button data-r="am">América</button><button data-r="do">La Española</button><button data-r="as">Asia oriental</button></div><div class="wars" id="wl"></div>`)+
card(`<h2>Anexiones</h2><p class="lead">Una <b>anexión</b> ocurre cuando un Estado incorpora un territorio a su soberanía, con o sin el acuerdo de sus habitantes.</p><ol class="olist">${ANX.map(a=>`<li><span>${a[0]}</span><em>${a[1]}</em></li>`).join('')}</ol>`);
const P6=()=>card(`<h2>Practica: ordena las guerras en el tiempo</h2><div class="lab" id="ord"></div>`);
function I6(){const draw=r=>{$('#wl').innerHTML=W.filter(w=>r==='all'||w.r===r).map(w=>`<article class="war"><span class="yrs">${w.y}</span><h3>${w.t}</h3><div class="vs"><b>${w.v[0]}</b> contra <b>${w.v[1]}</b></div>
  <div class="win ${w.w?'':'draw'}"><em>${w.w?'GANADOR':'RESULTADO'}</em><span>${w.w||'Sin vencedor claro: armisticio'}</span></div><p>${w.c}</p></article>`).join('');
  document.querySelectorAll('#wf button').forEach(b=>b.classList.toggle('on',b.dataset.r===r))};
 document.querySelectorAll('#wf button').forEach(b=>b.onclick=()=>draw(b.dataset.r));draw('all');
 order('#ord',[{t:'Primera Guerra del Opio',y:1839},{t:'Guerra de Independencia Dominicana',y:1844},{t:'Guerra México–Estados Unidos',y:1846},{t:'Guerra de la Triple Alianza',y:1864},{t:'Guerra del Pacífico',y:1879},{t:'Guerra ruso-japonesa',y:1904},{t:'Guerra del Chaco',y:1932},{t:'Guerra de Corea',y:1950},{t:'Guerra de las Malvinas',y:1982}],null,{nc:true});
 const NONE='Ningún bando: terminó en armisticio';
 quiz('#qz',LUMEN.shuffle(W.map(w=>({q:`¿Quién ganó: ${w.t} (${w.y})?`,o:w.w?[w.w,...w.v.filter(x=>x!==w.w),'Terminó sin vencedor claro']:[NONE,...w.v],a:0,e:w.c}))).slice(0,8),6)}

/* 7 · La isla compartida */
const A7=()=>card(`<h2>Una isla, dos países</h2><p class="lead">La isla de <b>La Española</b> está dividida entre <b>Haití</b> al oeste, antigua colonia francesa, y la <b>República Dominicana</b> al este, antigua colonia española.</p>
<div class="concept"><div><b>1804</b>Haití se independiza de Francia.</div><div><b>1821</b>Independencia Efímera de Santo Domingo, con José Núñez de Cáceres.</div><div><b>1822–1844</b>Ocupación haitiana: las tropas de Jean-Pierre Boyer ocupan Santo Domingo durante 22 años.</div><div><b>27 feb. 1844</b>Los trinitarios (Duarte, Sánchez y Mella) proclaman la independencia.</div></div>`)+
card(`<h2>La guerra dominico-haitiana (1844–1856)</h2><div class="win" style="margin-top:12px;font-size:16px"><em>GANADOR</em><span><b>República Dominicana.</b> Haití lanzó varias campañas para recuperar el este de la isla y fue derrotado en todas.</span></div>
<ol class="steps" style="margin-top:14px">
<li><span><b>19 de marzo de 1844, Batalla de Azua</b>: Pedro Santana frena al ejército haitiano en el sur. Victoria dominicana.</span></li>
<li><span><b>30 de marzo de 1844, Batalla de Santiago</b>: José María Imbert defiende Santiago. Victoria dominicana.</span></li>
<li><span><b>21–22 de abril de 1849, Batalla de Las Carreras</b>: Santana derrota a Faustin Soulouque, presidente de Haití, cerca de Baní.</span></li>
<li><span><b>22 de diciembre de 1855, Batalla de Santomé</b>: cerca de San Juan, nueva victoria sobre Soulouque, ya emperador.</span></li>
<li><span><b>24 de enero de 1856, Batalla de Sabana Larga</b>: última gran batalla; la invasión haitiana se retira definitivamente.</span></li></ol>`)+
card(`<h2>La Restauración (1863–1865)</h2><p class="lead">En <b>1861</b> el presidente Pedro Santana anexionó el país a España. El <b>16 de agosto de 1863</b>, con el <b>Grito de Capotillo</b>, empezó una guerra de guerrillas con líderes como Gregorio Luperón y Santiago Rodríguez.</p>
<div class="win" style="margin-top:12px;font-size:16px"><em>GANADOR</em><span><b>República Dominicana.</b> España anuló la anexión y retiró sus tropas en julio de 1865. El 16 de agosto es el Día de la Restauración.</span></div>`);
const P7=()=>card(`<h2>Practica: ordena la historia dominicana</h2><div class="lab" id="ord"></div>`);
function I7(){order('#ord',[{t:'Haití se independiza de Francia',y:1804},{t:'Independencia Efímera de Santo Domingo',y:1821.9,yl:'dic. 1821'},{t:'Comienza la ocupación haitiana de Santo Domingo',y:1822.1,yl:'feb. 1822'},
 {t:'Proclamación de la independencia dominicana',y:1844.15,yl:'27 feb. 1844'},{t:'Batalla de Las Carreras',y:1849.3,yl:'abr. 1849'},{t:'Batalla de Sabana Larga',y:1856.05,yl:'ene. 1856'},
 {t:'Anexión a España por Pedro Santana',y:1861.2,yl:'mar. 1861'},{t:'Grito de Capotillo',y:1863.6,yl:'16 ago. 1863'},{t:'España se retira: triunfa la Restauración',y:1865.5,yl:'jul. 1865'}],'¡Perfecto! Así se formó la República Dominicana.',{nc:true});
 quiz('#qz',[
  {q:'¿Quién ganó la guerra entre Haití y la República Dominicana (1844–1856)?',o:['La República Dominicana','Haití','Terminó en empate','España'],a:0,e:'Todas las campañas haitianas para reconquistar el este fracasaron.'},
  {q:'¿Cuántos años duró la ocupación haitiana de Santo Domingo?',o:['22 años','5 años','50 años','100 años'],a:0,e:'De febrero de 1822 a febrero de 1844.'},
  {q:'¿Quiénes fundaron La Trinitaria y lideraron la independencia?',o:['Duarte, Sánchez y Mella','Bolívar, Sucre y San Martín','Luperón, Santana y Báez','Toussaint, Dessalines y Boyer'],a:0,e:'Son los padres de la patria dominicana.'},
  {q:'¿En qué batalla de 1849 Pedro Santana derrotó a Faustin Soulouque?',o:['Las Carreras','Ayacucho','Santomé','Carabobo'],a:0,e:'El 21 y 22 de abril de 1849, cerca de Baní.'},
  {q:'¿Contra qué país se libró la Guerra de la Restauración?',o:['España','Haití','Estados Unidos','Francia'],a:0,e:'España se había anexionado el país en 1861.'},
  {q:'¿Quién ganó la Guerra de la Restauración (1863–1865)?',o:['La República Dominicana','España','Haití','No hubo ganador'],a:0,e:'España se retiró en 1865.'}],5)}

LUMEN.add('historia',{n:'Historia',a:'Humanidades · Secundaria',c:'#8c3a12',g:'1492',
 desc:'Del mundo antiguo a hoy: civilizaciones, independencias de América y Asia, guerras con sus ganadores y la historia de La Española, con líneas de tiempo que puedes ordenar.',
 L:[{t:'Línea del tiempo',d:'12 min',a:A1,p:P1,e:()=>EV(5),i:I1},{t:'Civilizaciones antiguas',d:'15 min',a:A2,p:P2,e:()=>EV(5),i:I2},{t:'El mundo contemporáneo',d:'15 min',a:A3,p:P3,e:()=>EV(5),i:I3},
 {t:'Independencias de América Latina',d:'20 min',a:A4,p:P4,e:()=>EV(5),i:I4},{t:'Canadá, China y Asia oriental',d:'15 min',a:A5,p:P5,e:()=>EV(5),i:I5},
 {t:'Guerras y anexiones',d:'20 min',a:A6,p:P6,e:()=>EV(6),i:I6},{t:'La isla compartida: Haití y República Dominicana',d:'20 min',a:A7,p:P7,e:()=>EV(5),i:I7}]});
}
