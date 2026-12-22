{
const root=document.documentElement,tc=document.getElementById('tc');
const setS=s=>{root.dataset.scheme=s;document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));if(tc)tc.content=s==='dark'?'#131312':'#F4F2EC';try{localStorage.setItem('ds-scheme',s)}catch(e){}};
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>setS(b.dataset.s)));
setS(root.dataset.scheme||'light');
const links=[...document.querySelectorAll('.toc a[href^="#"]')];
if(links.length){
  /* current section = the last one whose top has passed the pinned header (and the chip bar on phones) */
  const secs=links.map(a=>[a,document.getElementById(a.getAttribute('href').slice(1))]).filter(x=>x[1]),ol=links[0].closest('ol');
  let cur=null,tick=false;
  const mark=()=>{tick=false;if(!secs.length)return;
    const line=(parseFloat(getComputedStyle(root).scrollPaddingTop)||80)+24;
    let a=secs[0][0];
    for(const [l,el] of secs)if(el.getBoundingClientRect().top<=line)a=l;
    if(scrollY>0&&innerHeight+scrollY>=root.scrollHeight-2)a=secs[secs.length-1][0];
    if(a===cur)return;
    if(cur){cur.classList.remove('on');cur.removeAttribute('aria-current')}
    cur=a;a.classList.add('on');a.setAttribute('aria-current','true');
    /* keep the current chip in view on phones; scroll only the bar, never the page */
    if(ol.scrollWidth>ol.clientWidth){const r=a.getBoundingClientRect(),o=ol.getBoundingClientRect();
      ol.scrollTo({left:ol.scrollLeft+r.left-o.left-(o.width-r.width)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}};
  const ask=()=>{if(!tick){tick=true;requestAnimationFrame(mark)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask,{passive:true});mark();
}
document.querySelectorAll('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const m=f.querySelector('.msg');if(m)m.textContent=f.dataset.demo}));
}
{
const btn=document.querySelector('.mbtn'),nav=document.getElementById('mnav'),hdr=document.querySelector('.top');
if(btn&&nav&&hdr){
  const root=document.documentElement,lbl=btn.lastChild;
  const isOpen=()=>nav.classList.contains('open');
  /* the menu starts right under the header, wherever the header is, and grows from the button */
  const place=()=>{const t=Math.max(0,Math.round(hdr.getBoundingClientRect().bottom)),b=btn.getBoundingClientRect();
    nav.style.setProperty('--mtop',t+'px');nav.style.setProperty('--cx',Math.round(b.left+b.width/2)+'px');nav.style.setProperty('--cy',Math.round(b.top+b.height/2-t)+'px')};
  const open=o=>{
    if(o){place();void nav.offsetWidth}
    btn.setAttribute('aria-expanded',o);if(lbl&&lbl.nodeType===3)lbl.textContent=o?'Close':'Menu';
    nav.classList.toggle('open',o);root.classList.toggle('lock',o);nav.toggleAttribute('inert',!o);
    if(o){setTimeout(()=>{const f=nav.querySelector('input');if(f&&matchMedia('(pointer:fine)').matches)f.focus()},350)}else btn.focus()};
  nav.setAttribute('inert','');place();
  btn.addEventListener('click',()=>open(!isOpen()));
  document.addEventListener('keydown',e=>{
    if(!isOpen())return;
    if(e.key==='Escape'){open(false);return}
    if(e.key==='Tab'){const f=[btn,...nav.querySelectorAll('a[href],button,input')].filter(x=>x.offsetParent!==null);const i=f.indexOf(document.activeElement);
      if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
  /* iPhone Safari ignores overflow:hidden for touch scrolling, so stop the page behind the menu from moving */
  document.addEventListener('touchmove',e=>{if(isOpen()&&!nav.contains(e.target))e.preventDefault()},{passive:false});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>open(false)));
  addEventListener('resize',()=>{if(isOpen())place()},{passive:true});
  matchMedia('(min-width:961px)').addEventListener('change',e=>{if(e.matches&&isOpen())open(false)});
}
for(const t of document.querySelectorAll('table.stack')){const h=[...t.querySelectorAll('thead th')].map(x=>x.textContent);t.querySelectorAll('tbody tr').forEach(r=>[...r.cells].forEach((c,i)=>{if(!c.dataset.l)c.dataset.l=h[i]||''}))}
document.querySelectorAll('[data-open-now]').forEach(el=>{
  /* posted hours are in the site's own time zone, not the visitor's */
  try{const h=JSON.parse(el.dataset.openNow),tz=el.dataset.tz||'America/Chicago';
    const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
    const W=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],day=W.indexOf(p.weekday),m=(Number(p.hour)%24)*60+Number(p.minute),t=h[day];
    if(day<0)return;
    if(t&&m>=t[0]&&m<t[1]){el.textContent='Open now · until '+fmt(t[1]);el.className='pill ok'}
    else if(t&&m<t[0]){el.textContent='Closed now · opens today '+fmt(t[0]);el.className='pill warn'}
    else{let k=1;while(k<8&&!h[(day+k)%7])k++;if(k<8){el.textContent='Closed now · opens '+W[(day+k)%7]+' '+fmt(h[(day+k)%7][0]);el.className='pill warn'}}
    el.title='By posted hours. Holidays can differ.'}catch(e){}
  function fmt(x){const h=Math.floor(x/60),mm=x%60;return (h%12||12)+(mm?':'+String(mm).padStart(2,'0'):'')+(h<12?' AM':' PM')}
});
document.querySelectorAll('[data-calc]').forEach(f=>{
  const out=f.querySelector('output'),run=()=>{const lb=Math.max(0,Number(f.lb.value)||0),tons=lb/2000;let tot=0;
    f.querySelectorAll('input[name=r]:checked').forEach(c=>{tot+=Math.max(tons,Number(c.dataset.min)||0)*Number(c.value)});
    out.textContent=lb?'About $'+tot.toFixed(2)+' for '+tons.toFixed(2)+' tons, before flat fees and tax.':'Enter a weight.'};
  f.addEventListener('input',run);run();
});
document.querySelectorAll('[data-map]').forEach(box=>{const b=box.querySelector('button');if(b)b.addEventListener('click',()=>{const i=document.createElement('iframe');i.src=box.dataset.map;i.title='Map';i.loading='lazy';i.referrerPolicy='no-referrer-when-downgrade';box.replaceChildren(i)})});
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>{try{window.print()}catch(e){}}));
document.querySelectorAll('.filters').forEach(f=>f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;f.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=b.dataset.f;const list=document.getElementById(f.dataset.for);if(!list)return;let n=0;list.querySelectorAll('[data-t]').forEach(c=>{const show=v==='all'||c.dataset.t.split(' ').includes(v);c.hidden=!show;if(show)n++});const em=list.parentElement.querySelector('.empty');if(em)em.hidden=n>0}));
}
