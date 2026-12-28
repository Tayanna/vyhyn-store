(()=>{
const D=window.SHOP,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],by=id=>D.find(p=>p.id===id);
const money=n=>n.toLocaleString('uk-UA').replace(/\s/g,' ')+' ₴',esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pl=(n,a,b,c)=>{const x=n%10,y=n%100;return n+' '+(x===1&&y!==11?a:x>1&&x<5&&(y<12||y>14)?b:c)};
const KEY='vyhyn-cart';let mem=[];
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter(i=>by(i.id)&&i.q>0):[]}catch(e){return mem}};
const store=c=>{mem=c;try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}paint()};
const FREE=10000,SHIP={np:90,cour:140,show:0};
const total=c=>c.reduce((s,i)=>s+by(i.id).price*i.q,0);
let tt;const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3000)};
const arrow='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
// panels
const shade=$('.shade');let last=null;
const close=()=>{$$('.draw.on,.find.on,.box2.on').forEach(x=>x.classList.remove('on'));shade.classList.remove('on');document.body.classList.remove('lock');if(last){last.focus({preventScroll:true});last=null}};
const open=el=>{const f=document.activeElement;close();last=f;el.classList.add('on');if(!el.matches('.box2'))shade.classList.add('on');document.body.classList.add('lock');setTimeout(()=>{const t=$('input[type=search]',el)||$('.x',el);t&&t.focus({preventScroll:true})},60)};
shade.onclick=close;$$('.x').forEach(b=>b.onclick=close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();menu(false)}
  const el=$('.draw.on,.find.on,.box2.on');if(e.key==='Tab'&&el){const f=$$('a[href],button:not([disabled]),input,select',el).filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}}});
const menu=o=>{document.body.classList.toggle('menu',o);document.body.classList.toggle('lock',o);$('.burger').setAttribute('aria-expanded',o)};
$('.burger').onclick=()=>menu(!document.body.classList.contains('menu'));
const hd=$('.head'),st=()=>hd.classList.toggle('stuck',scrollY>50);addEventListener('scroll',st,{passive:true});st();
// cart
const add=(id,s,quiet)=>{const p=by(id),c=load(),i=c.find(x=>x.id===id&&x.s===s),max=p.stock[s]||0;if((i?i.q:0)>=max){toast('Більше немає в наявності');return false}i?i.q++:c.push({id,s,q:1});store(c);if(!quiet)open($('#cart'));return true};
const line=(i,ro)=>{const p=by(i.id);return `<div class="li" data-id="${p.id}" data-s="${i.s}"><a href="${p.id}.html"><img src="img/${p.id}-1.webp" alt=""></a><div><h3><a href="${p.id}.html">${p.name}</a></h3><small>${p.color}, розмір ${i.s}${ro?', '+i.q+' шт.':''}</small>${ro?'':`<span class="qty"><button data-q="-1" aria-label="Менше">−</button><span>${i.q}</span><button data-q="1" aria-label="Більше">+</button></span><button class="rm" data-q="0">Видалити</button>`}</div><b>${money(p.price*i.q)}</b></div>`};
const free=t=>`<div class="free">${t>=FREE?'Доставка безкоштовна':'До безкоштовної доставки ще '+money(FREE-t)}<i style="--w:${Math.min(100,t/FREE*100)}%"></i></div>`;
const empty=(t,a)=>`<div class="empty"><p>${t}</p><a class="btn" href="katalog.html">${a}</a></div>`;
let ship='np';
const paint=()=>{const c=load(),n=c.reduce((s,i)=>s+i.q,0),t=total(c);$$('.n').forEach(x=>x.textContent=n?` (${n})`:'');
  $('#cart .bd').innerHTML=c.length?c.map(i=>line(i)).join(''):empty('У кошику поки порожньо','До колекції');
  $('#cart .ft').innerHTML=c.length?free(t)+`<div class="sumr t"><span>Разом</span><span>${money(t)}</span></div><a class="btn" href="oformlennya.html">Оформити замовлення</a><a class="btn o" href="koshyk.html">Переглянути кошик</a>`:'';$('#cart .ft').style.display=c.length?'':'none';
  const pg=$('#cartpage');if(pg){pg.className=c.length?'co':'';pg.innerHTML=c.length?`<div>${c.map(i=>line(i)).join('')}</div><div class="box"><h2>Підсумок</h2><div style="display:grid;gap:14px"><div class="sumr"><span>${pl(n,'товар','товари','товарів')}</span><span>${money(t)}</span></div>${free(t)}<a class="btn" href="oformlennya.html">Оформити замовлення</a><p class="note">Вартість доставки порахуємо на наступному кроці.</p></div></div>`:empty('У кошику поки порожньо','До колекції')}
  const ck=$('#order');if(ck){if(!c.length){$('#checkout').className='';$('#checkout').innerHTML=empty('Щоб оформити замовлення, додайте речі в кошик','До колекції');return}
    const d=ship!=='show'&&t<FREE?SHIP[ship]:0;ck.innerHTML=c.map(i=>line(i,1)).join('')+`<div style="display:grid;gap:10px;margin-top:18px"><div class="sumr"><span>Товари</span><span>${money(t)}</span></div><div class="sumr"><span>Доставка</span><span>${d?money(d):'Безкоштовно'}</span></div><div class="sumr t"><span>До сплати</span><span>${money(t+d)}</span></div></div>`}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){const r=b.closest('.li'),c=load(),i=c.find(x=>x.id===r.dataset.id&&x.s===r.dataset.s),q=+b.dataset.q;if(!i)return;if(q===1&&i.q>=(by(i.id).stock[i.s]||0))return toast('Більше немає в наявності');i.q=q?i.q+q:0;store(c.filter(x=>x.q>0));return}
  const k=e.target.closest('[data-add]');if(k){add(k.dataset.add,k.dataset.s);return}
  const o=e.target.closest('[data-open]');if(o){menu(false);open($('#'+o.dataset.open));return}
  const z=e.target.closest('[data-zoom]');if(z){$('.box2 img').src=z.dataset.zoom||$('.view img').src;$('.box2 img').alt=z.dataset.cap||'';$('.box2 p').textContent=z.dataset.cap||'';open($('.box2'));return}
  const m=e.target.closest('[data-toast]');if(m)toast(m.dataset.toast)});
$('.box2').addEventListener('click',e=>{if(e.target.matches('.box2,.box2 figure'))close()});
addEventListener('storage',paint);addEventListener('pageshow',paint);
// cards
const card=p=>{const sum=Object.values(p.stock).reduce((a,b)=>a+b,0);return `<article class="p"><div class="ph"><img src="img/${p.id}-1.webp" alt="${p.name}, ${p.color.toLowerCase()}" loading="lazy" width="890" height="1080"><img class="b" src="img/${p.id}-2.webp" alt="" loading="lazy"></div><h3><a href="${p.id}.html">${p.name}</a></h3><p class="pr">${money(p.price)}</p><div class="top">${sum<=3?`<span class="flag">Залишилось ${sum}</span>`:''}<div class="quick" role="group" aria-label="Швидко додати: ${p.name}">${['S','M','L'].map(s=>`<button data-add="${p.id}" data-s="${s}" ${p.stock[s]?'':'disabled'} aria-label="Додати розмір ${s}">${s}</button>`).join('')}</div></div></article>`};
$$('[data-cards]').forEach(g=>g.innerHTML=g.dataset.cards.split(',').map(i=>card(by(i))).join(''));
// search: word endings and one typo are forgiven
const stem=w=>w.length>4?w.replace(/(ами|ями|ого|ому|ові|ею|ою|ій|ий|ах|ях|ів|ок|а|я|и|і|у|ю|о|е|ь|й)$/,''):w;
const near=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;if(a.length===b.length){const d=[...a].map((c,i)=>c===b[i]?-1:i).filter(i=>i>=0);return d.length<2||d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]]}const[s,l]=a.length<b.length?[a,b]:[b,a];let i=0;while(i<s.length&&s[i]===l[i])i++;return s.slice(i)===l.slice(i+1)};
const find=q=>{const ws=q.split(/\s+/).map(stem),bag=D.map(p=>(p.name+' '+p.cat+' '+p.color+' '+p.fabric).toLowerCase().split(/[^а-яіїєґ’'a-z]+/).filter(Boolean).map(stem));const hit=f=>D.filter((p,i)=>ws.every(w=>bag[i].some(b=>f(b,w))));const r=hit((b,w)=>b.startsWith(w)||w.length>3&&b.includes(w));return r.length?r:hit((b,w)=>w.length>3&&near(b,w))};
const fi=$('#find input'),fr=$('#find .grid'),fs=()=>{const q=fi.value.trim().toLowerCase(),r=q?find(q):D.slice(0,6);fr.innerHTML=r.length?r.slice(0,12).map(card).join(''):`<div class="empty"><p>За запитом «${esc(fi.value.trim())}» нічого не знайшли</p></div>`;$('#find .cnt').textContent=q?'Знайдено: '+r.length:'Популярне зараз'};
fi.oninput=fs;$$('#find .sg button').forEach(b=>b.onclick=()=>{fi.value=b.textContent;fs()});fs();
// catalogue
const cg=$('#catalog');if(cg){const f=$('#filter form'),so=$('#sort'),q=new URLSearchParams(location.search);
  if(q.get('cat'))$$('[name=cat]',f).forEach(i=>i.checked=i.value===q.get('cat'));
  const run=()=>{const g=n=>$$(`[name=${n}]:checked`,f).map(i=>i.value),c=g('cat'),s=g('size'),k=g('color'),av=g('price')[0];
    let r=D.filter(p=>(!c.length||c.includes(p.cat))&&(!s.length||s.some(x=>p.stock[x]))&&(!k.length||k.includes(p.tone))&&(!av||(av==='1'?p.price<6000:av==='2'?p.price>=6000&&p.price<=10000:p.price>10000)));
    if(so.value==='up')r.sort((a,b)=>a.price-b.price);if(so.value==='down')r.sort((a,b)=>b.price-a.price);
    cg.innerHTML=r.length?r.map(card).join(''):'<div class="empty"><p>За цими фільтрами нічого немає</p><button class="btn" data-reset>Скинути фільтри</button></div>';
    const n=c.length+s.length+k.length+(av?1:0);$('#fn').textContent=`(${n})`;$('#cnt').textContent=`(${pl(r.length,'товар','товари','товарів')})`;$('#show').textContent=`Показати ${pl(r.length,'товар','товари','товарів')}`;
    $('.chipz').innerHTML=$$('input:checked',f).map(i=>`<button data-off="${i.name}|${i.value}" aria-label="Прибрати фільтр">${i.nextElementSibling.textContent} ×</button>`).join('')};
  f.onchange=run;so.onchange=run;f.onsubmit=e=>e.preventDefault();$('#show').onclick=close;
  document.addEventListener('click',e=>{if(e.target.closest('[data-reset]')){f.reset();$$('input',f).forEach(i=>i.checked=false);run()}const o=e.target.closest('[data-off]');if(o){const[n,v]=o.dataset.off.split('|');$$(`[name=${n}]`,f).forEach(i=>{if(i.value===v)i.checked=false});run()}});run()}
// product
const pd=$('.pd');if(pd){const p=by(pd.dataset.id),v=$('.view img'),buy=$('#buy'),lf=$('.left');
  $$('.th button').forEach(b=>b.onclick=()=>{$$('.th button').forEach(x=>x.setAttribute('aria-current',x===b));v.src=$('img',b).src;const w=$('.view');w.classList.remove('sw');w.offsetWidth;w.classList.add('sw')});
  const sz=()=>{const s=$('[name=sz]:checked');if(!s)return;const n=p.stock[s.value];$('#szn').textContent=s.value;lf.textContent=n<=2?`Залишилось ${n} у розмірі ${s.value}`:'Є в наявності, відправимо завтра'};
  $$('[name=sz]').forEach(i=>i.onchange=sz);sz();buy.onclick=()=>add(p.id,$('[name=sz]:checked').value)}
$$('.ac button').forEach(b=>b.onclick=()=>{const d=b.closest('div'),o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)});
$$('.rh').forEach(r=>{const rail=r.nextElementSibling;$$('.arr button',r).forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.firstElementChild.offsetWidth+12),behavior:'smooth'}))});
// looks
const lb=$('.looks');if(lb){const L=JSON.parse(lb.dataset.looks),el=$$('.look',lb),N=el.length;let c=0,x0=null,mv=0;
  const go=i=>{c=(i+N)%N;el.forEach((e,k)=>{let d=((k-c)%N+N)%N;if(d>N/2)d-=N;const a=Math.abs(d),w=Math.min(innerWidth,1760);e.style.transform=`translateX(${d*Math.max(170,w*.27)}px) scale(${a?.74:1})`;e.style.opacity=a>2?0:a?.38:1;e.style.zIndex=9-a;e.tabIndex=a>1?-1:0;e.setAttribute('aria-label',a?'Показати образ '+(k+1):'Обраний образ')});
    const k=L[c],t=k.ids.reduce((s,i)=>s+by(i).price,0);$('.lk p').innerHTML=`<b>${k.n}</b>${k.ids.map(i=>`<a class="und" href="${i}.html">${by(i).name}</a>`).join(' + ')}, ${money(t)}`};
  el.forEach((e,k)=>e.onclick=()=>{if(Math.abs(mv)<8)go(k)});$$('.lk .arr button').forEach((b,i)=>b.onclick=()=>go(c+(i?1:-1)));
  lb.onpointerdown=e=>{x0=e.clientX;mv=0};addEventListener('pointermove',e=>{if(x0!==null)mv=e.clientX-x0});addEventListener('pointerup',()=>{if(x0===null)return;x0=null;if(Math.abs(mv)>40)go(c+(mv<0?1:-1))});
  $('#lookadd').onclick=()=>{let ok=0;L[c].ids.forEach(i=>{const s=['M','S','L'].find(z=>by(i).stock[z]);if(s&&add(i,s,1))ok++});if(ok)open($('#cart'))};addEventListener('resize',()=>go(c));go(0)}
// forms
const okf=(i)=>{const v=i.value.trim();if(i.type==='email')return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);if(i.type==='tel')return /^(\+?38)?0\d{9}$/.test(v.replace(/[\s()-]/g,''));return v.length>1};
const check=f=>{let bad=null;$$('.fld',f).forEach(d=>{const i=$('input,textarea',d);if(!i.required||d.hidden)return d.classList.remove('bad');const o=okf(i);d.classList.toggle('bad',!o);i.setAttribute('aria-invalid',!o);if(!o&&!bad)bad=i});if(bad)bad.focus();return !bad};
$$('.fld input,.fld textarea').forEach(i=>i.addEventListener('input',()=>{const d=i.closest('.fld');if(d.classList.contains('bad')&&okf(i)){d.classList.remove('bad');i.removeAttribute('aria-invalid')}}));
$$('.sub').forEach(f=>f.onsubmit=e=>{e.preventDefault();const i=$('input',f),v=i.value.trim().replace(/^@/,''),m=f.nextElementSibling;if(!/^[\w.]{2,30}$/.test(v)){m.textContent='Вкажіть нікнейм латиницею, наприклад @anna.k';i.focus()}else{m.textContent=`Дякуємо, @${v}. Це демосайт, тож дані нікуди не надсилаються.`;f.reset()}});
$$('form[data-msg]').forEach(f=>f.onsubmit=e=>{e.preventDefault();if(check(f)){f.reset();toast('Дякуємо! Це демосайт, форма нікуди не надсилається.')}});
const ch=$('#checkout form');if(ch){const sh=()=>{ship=$('[name=ship]:checked',ch).value;$('#city').hidden=ship==='show';const a=$('#addr');a.hidden=ship==='show';$('label',a).textContent=ship==='cour'?'Вулиця, будинок, квартира':'Номер відділення або поштомата';$('input',a).name=ship==='cour'?'street':'branch';const o=$('#cod');o.hidden=ship==='show';if(o.hidden&&$('input',o).checked)$('[name=pay]',ch).checked=true;paint()};
  $$('[name=ship]',ch).forEach(i=>i.onchange=sh);$('#addr input').dataset.x='';sh();
  ch.onsubmit=e=>{e.preventDefault();$('#addr').classList.remove('bad');if(!check(ch))return;const n='V-'+String(Date.now()).slice(-6);try{sessionStorage.setItem('vyhyn-order',n)}catch(_){}store([]);location.href='dyakuyemo.html'}}
const on=$('#onum');if(on){let n='';try{n=sessionStorage.getItem('vyhyn-order')||''}catch(e){}if(n)on.textContent=n;else{const d=$('.done');$('h1',d).textContent='Замовлень ще немає';$('p',d).textContent='Оберіть річ у колекції та оформіть замовлення, тоді тут з’явиться його номер.'}}
$$('.drop div').forEach(d=>[...d.children].forEach(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');d.append(k)}));
paint();
// blocks appear one after another while the page scrolls
const reveal=(sel,step=90)=>{$$(sel).forEach(e=>{if(e.classList.contains('rv')||e.closest('.rv'))return;const sib=[...e.parentElement.children].filter(x=>x.matches(sel));e.classList.add('rv');e.style.setProperty('--d',Math.min(sib.indexOf(e),5)*step+'ms')})};
const show=e=>{if(e.classList.contains('in'))return;e.classList.add('in');io.unobserve(e);if(e.classList.contains('rv'))setTimeout(()=>{e.classList.remove('rv','in');e.style.removeProperty('--d')},1900)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0)show(e.target)}),{rootMargin:'0px 0px -11% 0px',threshold:.01});
const atEnd=()=>{if(innerHeight+scrollY>=document.documentElement.scrollHeight-30)$$('.rv').forEach(show)};addEventListener('scroll',atEnd,{passive:true});
reveal('.grid .p,.rail .p,.home h2,.sec h2,.mid,.coll .d,.coll p,.coll .f,.coll .pic,.ig>*,.drop,.foot .c>*,.lk,.txt>*,.page>h1,.ttl,.duo img,.co section,.box,.info,.th,.view,.brand');
$$('.rv').forEach(e=>io.observe(e));atEnd();
})();
// hero: the model turns her head after the pointer
(()=>{const fig=document.querySelector('.fig');if(!fig||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const cv=fig.querySelector('canvas'),x=cv.getContext('2d'),sh=new Image(),hero=fig.parentElement,W=520,H=568,C=7;let at=C,to=C,raf=0,last=0;
const draw=()=>{x.clearRect(0,0,W,H);x.drawImage(sh,Math.round(at)*W,0,W,H,0,0,W,H)};
const step=t=>{const k=Math.max(1,Math.min(50,t-last));last=t;const d=to-at,m=k*(.012+.0035*Math.abs(d));at=Math.abs(d)<=m?to:at+Math.sign(d)*m;draw();raf=at===to?0:requestAnimationFrame(step)};
const go=v=>{if(v===to)return;to=v;if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
sh.onload=async()=>{try{await sh.decode();await fig.querySelector('.bd').decode()}catch(e){}draw();fig.classList.add('live');
 if(matchMedia('(hover:hover)').matches){hero.addEventListener('pointermove',e=>{const r=fig.getBoundingClientRect(),d=(e.clientX-r.left-r.width/2)/r.width;const z=to===C?.13:.08;go(Math.abs(d)<z?C:d<0?0:14)});hero.addEventListener('pointerleave',()=>go(C))}
 else{let i=0,seen=true;const s=[14,C,0,C];new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(hero);setInterval(()=>{if(seen&&!document.hidden)go(s[i++%4])},2300)}};
const load=()=>sh.src='img/hero-turn.webp';document.readyState==='complete'?load():addEventListener('load',load)})();
