/* Lumen · núcleo de la plataforma (Venalux Studios)
   Cada lección tiene hasta tres pasos: Aprende (a), Practica (p) y Evalúate (e).
   Nunca se muestra la respuesta correcta tras un fallo; las pistas cuestan XP. */
window.LUMEN=(()=>{
const $=s=>document.querySelector(s);
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const nz=(a,b)=>{let v=0;while(v===0)v=ri(a,b);return v};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const S={},ORDER=[];let C=null,tok=0,step='a';
const later=(fn,ms)=>{const t=tok;setTimeout(()=>{if(t===tok)fn()},ms)};
const KEY='lumen-v2',HINT=5;
let st={xp:0,done:[]};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.done))st=s}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),1800)}
function addXP(n,t){st.xp=Math.max(0,st.xp+n);save();paintXP();if(t)toast(t)}
function subjPct(k){const L=S[k].L;return Math.round(L.filter((l,i)=>st.done.includes(k+'-'+(i+1))).length/L.length*100)}
function paintXP(){const lvl=Math.floor(st.xp/100)+1;$('#lvl').textContent='Nivel '+lvl;$('#xpn').textContent=st.xp+' XP';$('#xpbig').textContent=st.xp;
 $('#ring').style.strokeDashoffset=94.2*(1-(st.xp%100)/100);if(C)$('#pct').textContent=subjPct(C.k)+'%'}
function complete(){const id=C.id;if(!st.done.includes(id)){st.done.push(id);addXP(30);paintNav();later(()=>toast('Lección completada · +30 XP'),1900)}}
const isDone=()=>st.done.includes(C.id);
function paintNav(){const s=S[C.k];
 $('#units').innerHTML=s.L.map((l,i)=>{const id=C.k+'-'+(i+1),d=st.done.includes(id);return `<a href="#${id}" class="${id===C.id?'on':''} ${d?'done':''}"><i>${d?'✓':i+1}</i><span>${l.t}<small>${l.d}</small></span></a>`}).join('');
 $('#subj').innerHTML=ORDER.map(k=>`<a href="#${k}-1" class="${k===C.k?'on':''}">${S[k].n}</a>`).join('');
 $('#msel').innerHTML=ORDER.map(k=>`<option value="${k}" ${k===C.k?'selected':''}>${S[k].n} · ${subjPct(k)}%</option>`).join('');paintXP()}
function hero(){const s=S[C.k];document.documentElement.style.setProperty('--hero',s.c);$('#hkick').textContent=s.a;$('#htitle').textContent=s.n;$('#hdesc').textContent=s.desc;$('#glyph').textContent=s.g;$('#nles').textContent=s.L.length;document.title=`Lumen · ${s.n}`}
function foot(){const L=S[C.k].L,p=L[C.n-2],n=L[C.n];const ks=ORDER.indexOf(C.k),nk=ORDER[ks+1];
 return `<div class="nav2">${p?`<a href="#${C.k}-${C.n-1}">← ${p.t}</a>`:'<span></span>'}${n?`<a href="#${C.k}-${C.n+1}">${n.t} →</a>`:(nk?`<a href="#${nk}-1">Siguiente materia: ${S[nk].n} →</a>`:'')}</div>`}
function prog(n,need){return `<div class="prog" aria-label="Progreso">${Array.from({length:need},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`}
function msg(el,ok,t){if(typeof el==='string')el=$(el);if(!el)return;el.className='msg '+(ok===null?'':ok?'ok':'bad');el.textContent=t}
const sg=(n,first)=>first?(n<0?'−'+Math.abs(n):''+n):(n<0?' − '+Math.abs(n):' + '+n);
function lin(a,b){let s='';if(a!==0)s=(a===1?'':a===-1?'−':sg(a,true))+'<i>x</i>';if(b!==0||a===0)s+=s?sg(b,false):sg(b,true);return s}
const NOPE=['No es correcto. Piénsalo otra vez.','Todavía no. Revisa tu razonamiento.','Casi… vuelve a intentarlo.','No. Repasa la regla y prueba de nuevo.'];
const nope=()=>NOPE[ri(0,NOPE.length-1)];

/* ---- pistas: cuestan XP ---- */
const hintBtn=id=>`<button class="btn alt hintb" id="${id}" type="button">Pista <small>−${HINT} XP</small></button>`;
function buyHint(){if(st.xp<HINT){toast(`Necesitas al menos ${HINT} XP para pedir una pista`);return false}addXP(-HINT,`Pista usada · −${HINT} XP`);return true}
/* liga un botón de pista: fn() devuelve el texto (o hace algo y devuelve texto); se puede usar una vez hasta reset() */
function pista(btnSel,outSel,fn){const b=$(btnSel),o=$(outSel);let used=false;
 const api={reset(){used=false;if(o)o.innerHTML='';if(b)b.disabled=false}};
 if(b)b.onclick=()=>{if(used)return;if(!buyHint())return;used=true;b.disabled=true;const t=fn();if(o&&t)o.innerHTML=`<div class="hint"><b>Pista:</b> ${t}</div>`};return api}

/* ---- componente: cuestionario (no revela la respuesta) ---- */
function quiz(sel,Q,need,opts={}){const el=$(sel);let i=0,score=0,order=opts.keep?Q:shuffle(Q);
 const show=()=>{if(i>=order.length){const ok=score>=need;el.innerHTML=`<div class="big">${score}/${order.length}</div><p class="lead" style="text-align:center;margin:10px auto 0">${ok?'¡Muy bien! Evaluación superada.':`Necesitas ${need} aciertos al primer intento. Repasa el paso «Aprende» y vuelve a intentarlo.`}</p><div class="row" style="justify-content:center;margin-top:16px"><button class="btn alt" id="qagain">Repetir</button></div>`;
  if(ok&&!opts.nc)complete();$('#qagain').onclick=()=>{i=0;score=0;order=opts.keep?Q:shuffle(Q);show()};return}
  const q=order[i],o=shuffle(q.o.map((t,j)=>({t,ok:j===q.a})));let first=true,doneQ=false;
  el.innerHTML=`<div class="qhead"><span>Pregunta ${i+1} de ${order.length}</span><span>${score} aciertos al primer intento</span></div><div class="qtext">${q.q}</div>
  <div class="opts">${o.map((x,j)=>`<button class="opt" data-j="${j}"><kbd>${'ABCD'[j]}</kbd><span>${x.t}</span></button>`).join('')}</div>
  <div class="row" style="margin-top:12px">${hintBtn('qh')}</div><div id="qho"></div><div class="msg" id="qm"></div><div id="qx"></div>`;
  pista('#qh','#qho',()=>{if(q.h)return q.h;const wr=[...el.querySelectorAll('.opt')].filter((b,k)=>!o[k].ok&&!b.disabled);const b=wr[ri(0,wr.length-1)];if(b){b.disabled=true;b.classList.add('gone')}return 'He descartado una opción incorrecta.'});
  el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(doneQ)return;const x=o[+b.dataset.j];
   if(!x.ok){first=false;b.classList.add('no');b.disabled=true;msg('#qm',0,nope());return}
   doneQ=true;b.classList.add('ok');el.querySelectorAll('.opt').forEach(bb=>bb.disabled=true);$('#qh').disabled=true;
   if(first){score++;addXP(5,'+5 XP')}msg('#qm',1,first?'¡Correcto al primer intento!':'Correcto, aunque no al primer intento.');
   $('#qx').innerHTML=`${q.e?`<div class="expl"><b>Por qué:</b> ${q.e}</div>`:''}<div class="row" style="margin-top:14px"><button class="btn" id="qn">${i+1<order.length?'Siguiente pregunta':'Ver resultado'}</button></div>`;
   $('#qn').onclick=()=>{i++;show()};$('#qn').focus()})};show()}

/* ---- componente: ejercicios generados (respuesta escrita o con botones) ----
   gen() devuelve {t: etiqueta, q: html de la pregunta, r: respuesta (número, texto o lista), opts?: [botones], h: pista, w?: explicación tras acertar}
   modo práctica: sin fin, progreso hasta need · modo examen (exam:n): n preguntas, cuenta solo el primer intento */
function drill(sel,gen,need,cfg={}){const el=$(sel),p=sel.replace(/\W/g,'');let q,hits=0,first=true,asked=0,score=0,busy=false;
 const eq=(a,b)=>typeof b==='number'?Math.abs(+String(a).replace(',','.')-b)<1e-9:String(a).trim().toLowerCase()===String(b).toLowerCase();
 el.innerHTML=`<div style="text-align:center"><div class="meta" style="justify-content:center"><span class="pill" id="${p}t"></span><span id="${p}c"></span></div><div class="eq" id="${p}q"></div>
 <div class="row" id="${p}in" style="justify-content:center"></div><div class="row" style="justify-content:center;margin-top:10px">${hintBtn(p+'h')}${cfg.exam?'':`<button class="btn alt" id="${p}n">Otro ejercicio</button>`}</div>
 <div id="${p}ho" style="text-align:left"></div><div class="msg" id="${p}m"></div><div id="${p}w" style="text-align:left"></div><div id="${p}p"></div></div>`;
 const H=pista('#'+p+'h','#'+p+'ho',()=>q.h);
 const P=()=>{$('#'+p+'p').innerHTML=cfg.exam?'':prog(hits,need);$('#'+p+'c').textContent=cfg.exam?`Pregunta ${asked} de ${cfg.exam} · ${score} al primer intento`:(hits>=need?'¡Práctica superada! Sigue si quieres.':`${hits} de ${need} aciertos`)};
 const finish=()=>{const ok=score>=cfg.need;el.innerHTML=`<div class="big">${score}/${cfg.exam}</div><p class="lead" style="text-align:center;margin:10px auto 0">${ok?'¡Muy bien! Evaluación superada.':`Necesitas ${cfg.need} aciertos al primer intento. Vuelve a practicar e inténtalo de nuevo.`}</p><div class="row" style="justify-content:center;margin-top:16px"><button class="btn alt" id="${p}r">Repetir</button></div>`;
  if(ok)complete();$('#'+p+'r').onclick=()=>drill(sel,gen,need,cfg)};
 const nq=()=>{if(cfg.exam&&asked>=cfg.exam)return finish();q=gen();asked++;first=true;busy=false;H.reset();$('#'+p+'t').textContent=q.t||'Ejercicio';$('#'+p+'q').innerHTML=q.q;$('#'+p+'m').textContent='';$('#'+p+'w').innerHTML='';
  const R=Array.isArray(q.r)?q.r:[q.r];
  $('#'+p+'in').innerHTML=q.opts?q.opts.map((o,j)=>`<button class="btn alt" data-o="${j}" style="min-width:90px">${o}</button>`).join(''):
   R.map((_,j)=>`${q.lab?`<label class="row" style="gap:6px">${q.lab[j]}`:''}<input id="${p}a${j}" type="${q.text?'text':'text'}" inputmode="${q.text?'text':'decimal'}" autocomplete="off" aria-label="Respuesta" style="width:${q.text?'220px':'110px'};min-height:44px;border:1.5px solid var(--line);border-radius:12px;padding:6px 12px;background:var(--card);font-size:16px">${q.lab?'</label>':''}`).join('')+`<button class="btn" id="${p}ok">Comprobar</button>`;
  const right=()=>{busy=true;if(first){score++;hits++;addXP(cfg.xp||10,`+${cfg.xp||10} XP`)}else hits++;msg('#'+p+'m',1,first?'¡Correcto al primer intento!':'¡Correcto!');if(q.w)$('#'+p+'w').innerHTML=`<div class="expl"><b>Por qué:</b> ${q.w}</div>`;P();later(nq,q.w?2200:1100)};
  const wrong=()=>{first=false;msg('#'+p+'m',0,nope())};
  if(q.opts)el.querySelectorAll('#'+p+'in [data-o]').forEach(b=>b.onclick=()=>{if(busy)return;if(eq(q.opts[+b.dataset.o],q.r)){b.className='btn';right()}else{b.disabled=true;wrong()}});
  else{const chk=()=>{if(busy)return;const v=R.map((_,j)=>$('#'+p+'a'+j).value);if(v.some(x=>x===''))return;if(R.every((r,j)=>eq(v[j],r)))right();else wrong()};
   $('#'+p+'ok').onclick=chk;R.forEach((_,j)=>$('#'+p+'a'+j).onkeydown=e=>{if(e.key==='Enter')chk()});$('#'+p+'a0').focus({preventScroll:true})}
  P()};
 if(!cfg.exam)$('#'+p+'n').onclick=()=>{asked--;nq()};nq()}

/* ---- componente: clasificar (no revela dónde va) ---- */
function sorter(sel,cats,items,opts={}){const el=$(sel);let pool=shuffle(items),cur=null;
 el.innerHTML=`<p class="lead" style="margin:0 0 12px;font-size:15.5px">Toca una tarjeta y luego la caja donde crees que va.</p><div class="chips" id="pool"></div><div class="bins">${cats.map((c,k)=>`<button class="bin" data-k="${k}"><h3>${c}</h3><div class="chips"></div></button>`).join('')}</div>
 <div class="row" style="margin-top:12px">${hintBtn('sh')}</div><div id="sho"></div><div class="msg" id="sm"></div>`;
 let h=pista('#sh','#sho',()=>{if(cur===null)return 'Elige primero una tarjeta y después pide la pista.';const it=pool[cur];if(it.h)return it.h;
  const wr=cats.map((c,k)=>k).filter(k=>k!==it.c);return `«${it.t}» no va en ${cats[wr[ri(0,wr.length-1)]]}.`});
 const draw=()=>{$('#pool').innerHTML=pool.length?pool.map((it,j)=>`<button class="chip ${cur===j?'sel':''}" data-j="${j}">${it.t}</button>`).join(''):'<span style="color:var(--ok);font-weight:700">¡Todo clasificado!</span>';
  el.querySelectorAll('#pool .chip').forEach(b=>b.onclick=e=>{e.stopPropagation();cur=+b.dataset.j;h.reset();draw()})};
 el.querySelectorAll('.bin').forEach(b=>b.onclick=()=>{if(cur===null)return msg('#sm',0,'Primero elige una tarjeta.');const it=pool[cur],k=+b.dataset.k;
  if(it.c===k){b.querySelector('.chips').insertAdjacentHTML('beforeend',`<span class="chip placed">${it.t}</span>`);pool.splice(cur,1);cur=null;h.reset();addXP(2);msg('#sm',1,it.w?'Correcto. '+it.w:'Correcto.');if(!pool.length&&!opts.nc)complete()}
  else{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');msg('#sm',0,`«${it.t}» no va ahí. Piensa en qué la caracteriza.`)}draw()});draw()}

/* ---- componente: ordenar (dice cuántos están bien, no cuáles) ---- */
function order(sel,items,lbl,opts={}){const el=$(sel);let L=shuffle(items),done=false;
 const draw=()=>{el.innerHTML=`<ol class="olist">${L.map((it,j)=>`<li data-j="${j}"><span>${it.t}</span>${done?`<em>${it.yl||it.y}</em>`:''}<button data-u="${j}" aria-label="Subir" ${j===0||done?'disabled':''}>↑</button><button data-d="${j}" aria-label="Bajar" ${j===L.length-1||done?'disabled':''}>↓</button></li>`).join('')}</ol>
  <div class="row" style="margin-top:14px"><button class="btn" id="ochk" ${done?'disabled':''}>Comprobar orden</button>${done?'':hintBtn('oh')}</div><div class="msg" id="om"></div>`;
  el.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const j=+b.dataset.u;[L[j-1],L[j]]=[L[j],L[j-1]];draw()});
  el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const j=+b.dataset.d;[L[j+1],L[j]]=[L[j],L[j+1]];draw()});
  const sorted=items.slice().sort((a,b)=>a.y-b.y),good=()=>L.reduce((n,it,j)=>n+(it.y===sorted[j].y?1:0),0);
  if(!done)$('#oh').onclick=()=>{if(!buyHint())return;el.querySelectorAll('.olist li').forEach((li,j)=>li.classList.add(L[j].y===sorted[j].y?'ok':'no'));msg('#om',null,'Pista: en verde los que ya están en su sitio, en rojo los que debes mover.')};
  $('#ochk').onclick=()=>{const g=good();if(g===L.length){done=true;addXP(15,'+15 XP');draw();msg('#om',1,lbl||'¡Orden perfecto!');if(!opts.nc)complete()}else msg('#om',0,`${g} de ${L.length} están en su sitio. Sigue intentándolo.`)}};draw()}

/* ---- componente: explorar fichas ---- */
function explore(sel,items,need,opts={}){const el=$(sel),seen=new Set();need=Math.min(need||items.length,items.length);
 el.innerHTML=`<div class="two"><div class="cards" id="exg" style="margin-top:0"></div><div><div class="note" id="exd" style="margin-top:0;min-height:180px"><b>Toca una ficha</b> para ver los detalles.</div><div id="exp"></div><p class="lead" id="exl" style="font-size:15px"></p></div></div>`;
 const P=()=>{$('#exp').innerHTML=prog(seen.size,need);$('#exl').textContent=seen.size>=need?'¡Listo! Ya puedes pasar a practicar.':`Revisadas: ${seen.size} de ${need}`};
 const draw=()=>{$('#exg').innerHTML=items.map((it,i)=>`<button class="wcard ${seen.has(i)?'seen':''}" data-i="${i}"><b>${it.t}</b><span>${it.s}</span></button>`).join('');
  el.querySelectorAll('#exg .wcard').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,it=items[i];$('#exd').innerHTML=`<b style="font:800 21px 'Plus Jakarta Sans'">${it.t}</b><div style="color:var(--act);font-weight:700;margin:4px 0 8px">${it.s}</div>${it.b}`;
   if(!seen.has(i)){seen.add(i);addXP(1);if(seen.size>=need&&opts.done)complete()}draw();P();if(innerWidth<900)$('#exd').scrollIntoView({block:'nearest',behavior:'smooth'})})};draw();P()}

/* ---- gráfica ---- */
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);
function col(v){probe.style.color=`var(${v})`;return getComputedStyle(probe).color}
function graph(cv,lines,pts){const draw=()=>{if(!cv.isConnected){ro.disconnect();return}const r=cv.getBoundingClientRect();if(!r.width)return;const d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;
 const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);const W=r.width,H=r.height,R=10,u=Math.min(W,H)/(2*R),ox=W/2,oy=H/2,X=v=>ox+v*u,Y=v=>oy-v*u;
 g.clearRect(0,0,W,H);g.lineWidth=1;g.strokeStyle=col('--line');
 for(let i=-30;i<=30;i++){g.beginPath();g.moveTo(X(i),0);g.lineTo(X(i),H);g.stroke();g.beginPath();g.moveTo(0,Y(i));g.lineTo(W,Y(i));g.stroke()}
 g.strokeStyle=col('--soft');g.lineWidth=1.5;g.beginPath();g.moveTo(0,oy);g.lineTo(W,oy);g.moveTo(ox,0);g.lineTo(ox,H);g.stroke();
 g.fillStyle=col('--soft');g.font='500 11px Inter';if(W>380)for(let i=-8;i<=8;i+=2)if(i){g.fillText(i,X(i)-4,oy+15);g.fillText(i,ox+6,Y(i)+4)}
 const L=60;lines().forEach(l=>{g.strokeStyle=l.c;g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(X(-L),Y(l.m*-L+l.b));g.lineTo(X(L),Y(l.m*L+l.b));g.stroke()});
 pts().forEach(p=>{g.fillStyle=col('--card');g.beginPath();g.arc(X(p.x),Y(p.y),9,0,7);g.fill();g.fillStyle=p.c;g.beginPath();g.arc(X(p.x),Y(p.y),6,0,7);g.fill();
  if(p.t){g.font='700 13px Plus Jakarta Sans';const tw=g.measureText(p.t).width,tx=Math.min(X(p.x)+12,W-tw-8),ty=Y(p.y)-12;g.fillStyle=col('--card');g.fillRect(tx-4,ty-13,tw+8,18);g.fillStyle=p.c;g.fillText(p.t,tx,ty)}})};
 const ro=new ResizeObserver(draw);ro.observe(cv);return draw}

/* ---- pasos de la lección ---- */
const STEPS=[['a','Aprende','Lee, explora y entiende'],['p','Practica','Ejercítate sin presión'],['e','Evalúate','Demuestra lo que sabes']];
function setStep(s){step=s;document.querySelectorAll('.step').forEach(x=>x.hidden=x.dataset.s!==s);
 document.querySelectorAll('.stepbar button').forEach(b=>{b.classList.toggle('on',b.dataset.s===s);b.setAttribute('aria-selected',b.dataset.s===s)})}
function render(){const l=C.l,have=STEPS.filter(s=>l[s[0]]);
 const sec=(s,i)=>{const nxt=have[i+1];return `<section class="step" data-s="${s[0]}" ${i?'hidden':''}>${l[s[0]]()}${nxt?`<div class="row stepnext"><button class="btn" data-go="${nxt[0]}">Continuar: ${nxt[1]} →</button></div>`:''}</section>`};
 $('#main').innerHTML=`<header class="lhead"><div class="meta"><span class="pill">Lección ${C.n} de ${S[C.k].L.length}</span><span>${l.d}</span>${isDone()?'<span class="okpill">Completada ✓</span>':''}</div><h1>${l.t}</h1>
 <nav class="stepbar" role="tablist">${have.map((s,i)=>`<button role="tab" data-s="${s[0]}"><b>${i+1}</b><span>${s[1]}<small>${s[2]}</small></span></button>`).join('')}</nav></header>
 ${have.map(sec).join('')}${foot()}`;
 document.querySelectorAll('.stepbar button,[data-go]').forEach(b=>b.onclick=()=>{setStep(b.dataset.s||b.dataset.go);$('.lhead').scrollIntoView({block:'start',behavior:'smooth'})});
 setStep(have[0][0]);if(l.i)l.i()}

/* ---- registro y rutas ---- */
function add(k,def){S[k]=def;ORDER.push(k)}
function route(){const h=location.hash.slice(1),m=h.match(/^([a-z]+)-(\d+)$/);let k=m&&S[m[1]]?m[1]:ORDER[0],n=m&&S[k]&&S[k].L[+m[2]-1]?+m[2]:1;
 tok++;C={k,n,id:k+'-'+n,l:S[k].L[n-1]};hero();render();paintNav()}
function start(){$('#msel').onchange=e=>location.hash=e.target.value+'-1';
 addEventListener('hashchange',()=>{route();$('.wrap').scrollIntoView({block:'start'})});route()}
const card=(x,cls='')=>`<div class="card ${cls}">${x}</div>`;
return {drill,$,ri,nz,shuffle,add,start,foot,prog,msg,sg,lin,quiz,sorter,order,explore,graph,col,addXP,complete,toast,isDone,later,hintBtn,pista,buyHint,nope,card}
})();
