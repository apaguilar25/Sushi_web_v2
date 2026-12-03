const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const P=[
{id:'alaska',n:'Alaska Roll Especial',c:'Rolls',p:14.5,img:'alaska-roll',sym:'roll',d:'Salmón, aguacate y queso crema con salmón flameado.'},
{id:'nigiri',n:'Nigiri Salmón x2',c:'Nigiri',p:6.5,img:'nigiri-salmon',sym:'nigiri',d:'Arroz tibio y salmón fresco.'},
{id:'maki',n:'Maki Clásico x8',c:'Rolls',p:8,img:'maki',sym:'maki',d:'Alga crujiente, pepino y atún.'},
{id:'dragon',n:'Dragon Roll',c:'Rolls',p:13,img:'dragon-roll',sym:'roll',d:'Camarón tempura y aguacate.'},
{id:'philly',n:'Philadelphia Roll',c:'Rolls',p:11,img:'philadelphia-roll',sym:'maki',d:'Salmón y queso crema.'},
{id:'combo',n:'Combo Kaisen 24 pzs',c:'Combos',p:32,img:'combo',sym:'nigiri',d:'Selección del chef para compartir.'}];
const L=[
{n:'Kaisen Altamira',z:'Caracas',a:'Av. Luis Roche, Altamira, Caracas',h:'11:00–23:00',t:'+582125550101'},
{n:'Kaisen Las Mercedes',z:'Caracas',a:'Calle Madrid, Las Mercedes, Caracas',h:'11:00–00:00',t:'+582125550102'},
{n:'Kaisen Valencia Norte',z:'Valencia',a:'Av. Bolívar Norte, Valencia',h:'11:00–23:00',t:'+584125550103'},
{n:'Kaisen Maracaibo',z:'Maracaibo',a:'Av. 5 de Julio, Maracaibo',h:'12:00–23:00',t:'+584125550104'},
{n:'Kaisen Barquisimeto',z:'Barquisimeto',a:'Av. Lara, Barquisimeto',h:'11:00–22:00',t:'+584125550105'},
{n:'Kaisen Lecherías',z:'Anzoátegui',a:'Av. Américo Vespucio, Lechería',h:'12:00–23:00',t:'+584125550106'}];
const SY='<svg width="0" height="0" style="position:absolute"><symbol id="nigiri" viewBox="0 0 200 120"><ellipse cx="100" cy="86" rx="78" ry="28" fill="#f4efe6"/><path d="M18 72Q100-12 182 72Q100 104 18 72Z" fill="#ff6b4a"/><path d="M45 62Q100 22 155 62" stroke="#ffd2c4" stroke-width="5" fill="none" opacity=".7"/></symbol><symbol id="maki" viewBox="0 0 160 160"><circle cx="80" cy="80" r="76" fill="#12161a"/><circle cx="80" cy="80" r="60" fill="#f4efe6"/><circle cx="80" cy="80" r="30" fill="#ff6b4a"/><circle cx="80" cy="80" r="12" fill="#7bc96f"/></symbol><symbol id="roll" viewBox="0 0 160 160"><circle cx="80" cy="80" r="76" fill="#f4efe6"/><circle cx="80" cy="80" r="52" fill="#12161a"/><circle cx="80" cy="80" r="40" fill="#f4efe6"/><circle cx="68" cy="76" r="16" fill="#7bc96f"/><circle cx="94" cy="86" r="14" fill="#ff9d5c"/></symbol></svg>';
const pg=document.body.dataset.page;
document.body.insertAdjacentHTML('afterbegin',SY+`<div class="cursor"></div><div class="progress"></div><header class="nav"><a href="index.html" class="logo">KAISEN<i>海鮮</i></a><nav>${[['index.html','Inicio','home'],['menu.html','Menú','menu'],['locales.html','Locales','locales']].map(x=>`<a href="${x[0]}" class="${pg==x[2]?'on':''}">${x[1]}</a>`).join('')}</nav><a href="pedido.html" class="btn">Mi pedido <b id="bd">0</b></a></header><div class="toast" id="toast"></div>`);
document.body.insertAdjacentHTML('beforeend','<footer>© 2026 KAISEN Sushi · Más de 40 locales · Hecho con ♥ y arroz</footer>');
// Carrito
const C=()=>{try{return JSON.parse(localStorage.kz||'{}')}catch(e){return{}}};
const save=c=>{try{localStorage.kz=JSON.stringify(c)}catch(e){}badge()};
const badge=()=>$('#bd').textContent=Object.values(C()).reduce((a,b)=>a+b,0);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),2000)}
function add(id){const c=C();c[id]=(c[id]||0)+1;save(c);toast('✓ '+P.find(p=>p.id==id).n+' agregado')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)add(b.dataset.add)});
badge();
// Imágenes PNG con respaldo vectorial
const fill=r=>$$('[data-img]',r).forEach(e=>{if(e.firstChild)return;const i=new Image();i.src='img/'+e.dataset.img+'.png';i.alt='';i.onerror=()=>e.innerHTML=`<svg width="100%" height="100%"><use href="#${e.dataset.sym}" width="100%" height="100%"/></svg>`;e.append(i)});
const cardFx=()=>$$('.card').forEach(c=>c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
const pimg=p=>`<div class="pimg" data-img="${p.img}" data-sym="${p.sym}"></div>`;
const $g=$('#grid');
if(pg=='menu'){let cat='Todos';const cs=['Todos',...new Set(P.map(p=>p.c))];$('#chips').innerHTML=cs.map(c=>`<button class="chip" data-c="${c}">${c}</button>`).join('');
 const r=()=>{$$('.chip').forEach(b=>b.classList.toggle('on',b.dataset.c==cat));$g.innerHTML=P.filter(p=>cat=='Todos'||p.c==cat).map(p=>`<article class="card">${pimg(p)}<h3>${p.n}</h3><p>${p.d}</p><div class="row"><b class="price">$${p.p.toFixed(2)}</b><button class="btn" data-add="${p.id}">Agregar</button></div></article>`).join('');fill($g);cardFx()};
 $('#chips').onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;r()}};r()}
if(pg=='locales'){const r=q=>{$g.innerHTML=L.filter(l=>(l.n+l.z+l.a).toLowerCase().includes(q.toLowerCase())).map(l=>`<article class="card"><small style="color:var(--red)">${l.z}</small><h3>${l.n}</h3><p>${l.a}<br>Horario: ${l.h}</p><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.a)}">Cómo llegar</a><a class="btn ghost" href="tel:${l.t}">Llamar</a><button class="btn ghost" data-loc="${l.n}">Pedir aquí</button></div></article>`).join('')||'<p>No encontramos locales en esa zona.</p>';cardFx()};
 $('#q').oninput=e=>r(e.target.value);r('');$g.onclick=e=>{const b=e.target.closest('[data-loc]');if(b){try{localStorage.kl=b.dataset.loc}catch(x){}location.href='menu.html'}}}
if(pg=='pedido'){const box=$('#box');
 const r=()=>{const c=C(),ids=Object.keys(c);if(!ids.length){box.innerHTML='<p style="color:var(--mut);margin-bottom:24px">Tu pedido está vacío.</p><a href="menu.html" class="btn">Ir al menú</a>';return}
 let tot=0;const ls=ids.map(id=>{const p=P.find(x=>x.id==id);tot+=p.p*c[id];return`<div class="line">${pimg(p)}<h3>${p.n}</h3><div class="qty"><button data-q="${id}" data-d="-1">−</button><b>${c[id]}</b><button data-q="${id}" data-d="1">+</button></div><b>$${(p.p*c[id]).toFixed(2)}</b></div>`}).join('');
 const sel=localStorage.kl||'';box.innerHTML=ls+`<div class="total">Total $${tot.toFixed(2)}</div><form class="form" id="f"><input class="input" name="n" placeholder="Tu nombre" required><input class="input" name="t" placeholder="Teléfono" required><select class="input" name="l">${L.map(l=>`<option ${l.n==sel?'selected':''}>${l.n}</option>`).join('')}</select><select class="input"><option>Retiro en el local</option><option>Delivery</option></select><button class="btn big">Confirmar pedido</button></form>`;fill(box);
 $('#f').onsubmit=e=>{e.preventDefault();const n=e.target.n.value,l=e.target.l.value;save({});box.innerHTML=`<div class="ok">¡Gracias, ${n}!</div><p style="color:var(--mut);margin:20px 0 30px">Pedido #KZ${Math.floor(1000+Math.random()*9000)} confirmado en ${l}. Estará listo en ~15 min.</p><a href="index.html" class="btn">Volver al inicio</a>`}};
 box.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const c=C();c[b.dataset.q]+=+b.dataset.d;if(c[b.dataset.q]<=0)delete c[b.dataset.q];save(c);r()};r()}
fill();cardFx();
// Cursor, botones magnéticos, reveal
const cur=$('.cursor');let mx=0,my=0,cx=0,cy=0;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,.card')));
$$('.mag').forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`};b.onmouseleave=()=>b.style.transform=''});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');const n=e.target.querySelector('b[data-to]');if(n){const to=+n.dataset.to,t0=performance.now();(function k(t){const p=Math.min((t-t0)/1600,1);n.textContent=Math.round(to*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(k)})(t0)}io.unobserve(e.target)}),{threshold:.25});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=i%4*90+'ms';io.observe(el)});
addEventListener('load',()=>{const l=$('#loader');l&&setTimeout(()=>l.classList.add('done'),700)});
// Inclinación 3D con el mouse
$$('.tilt').forEach(s=>{s.onmousemove=e=>{const r=s.getBoundingClientRect();s.style.setProperty('--rx',((e.clientX-r.left)/r.width-.5)*24+'deg');s.style.setProperty('--ry',-((e.clientY-r.top)/r.height-.5)*18+'deg')};s.onmouseleave=()=>{s.style.setProperty('--rx','0deg');s.style.setProperty('--ry','0deg')}});
// Showcase: los platos se deslizan y se desenfocan (sin giro)
const show=$('.show'),T=$$('.t'),I=$$('.item');let act=0;
function sc(){$('.progress').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%';if(!show)return;
 const r=show.getBoundingClientRect(),p=Math.min(Math.max(-r.top/(r.height-innerHeight),0),.999),n=I.length;
 I.forEach((it,i)=>{const d=p*n-i-.5,a=Math.abs(d);it.style.transform=`translateX(${d*-90}%) scale(${Math.max(1-a*.45,.4)})`;it.style.opacity=Math.max(1-a*1.3,0);it.style.filter=`blur(${Math.min(a*10,12)}px)`});
 const k=Math.min(Math.floor(p*n),n-1);if(k!=act){T[act].classList.remove('on');T[k].classList.add('on');act=k}}
addEventListener('scroll',sc,{passive:true});sc();
// Parallax del hero
const D=$$('[data-depth]');(function loop(){cx+=(mx-cx)*.15;cy+=(my-cy)*.15;cur.style.left=cx+'px';cur.style.top=cy+'px';const nx=mx/innerWidth-.5,ny=my/innerHeight-.5;D.forEach(el=>{const d=+el.dataset.depth;el.style.transform=`translate(${-nx*d}px,${-ny*d-scrollY*d/500}px)`});requestAnimationFrame(loop)})();
