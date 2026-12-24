(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const NS='http://www.w3.org/2000/svg', TEL='393534529339', MAIL='m.arena@live.com';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const FONTS={vibes:{f:'great-vibes',slant:.42},pinyon:{f:'pinyon-script',slant:.72},yellow:{f:'yellowtail',slant:.4}};
const COL={vino:'#35101a',rame:'url(#rame)',corallo:'#d9505c'};
const load=async k=>FONTS[k].font??=opentype.parse(await (await fetch(`fonts/${FONTS[k].f}.woff`)).arrayBuffer());
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};

// gradiente rame e "mano tremolante" della matita, condivisi da tutti i fogli
const defs=el('svg',{width:0,height:0,'aria-hidden':'true',style:'position:absolute'},document.body);
defs.innerHTML=`<defs><linearGradient id="rame" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#8f3a26"/><stop offset=".22" stop-color="#d98a6c"/><stop offset=".36" stop-color="#a8472f"/><stop offset=".56" stop-color="#e6a288"/><stop offset=".72" stop-color="#9c412b"/><stop offset="1" stop-color="#c97355"/></linearGradient>
<filter id="mano" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></defs>`;

const clean=(font,t)=>[...t].filter(c=>c===' '||font.charToGlyphIndex(c)>0).join('').trim();

function draw(svg,text,key,o={}){
  const {font,slant}=FONTS[key], stage=o.stage??3, W=svg.clientWidth, H=svg.clientHeight;
  if(!W||!H)return;
  svg.replaceChildren(); svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  text=clean(font,text);
  const heart=o.heart&&text, u=font.unitsPerEm;
  const xh=font.charToGlyph('x').getMetrics().yMax/u, asc=font.charToGlyph('l').getMetrics().yMax/u, desc=-font.charToGlyph('g').getMetrics().yMin/u;
  const b=font.getPath(text||'x',0,0,100).getBoundingBox();
  const bw=(b.x2-b.x1)/100, up=Math.max(-b.y1/100,asc), dn=Math.max(b.y2/100,heart?desc+.12:desc);
  const fill=W<600?.9:o.fill??.8, m=Math.min(1,W/800), s=Math.min(W*fill/(bw+(heart?.5:0)), H*(o.tall??.74)/(up+dn));
  const base=(H-(up+dn)*s)/2+up*s, x=(W-(bw+(heart?.42:0))*s)/2-b.x1/100*s;

  if(o.guides!==false){
    const g=el('g',{stroke:'#86c0e0','stroke-width':1,fill:'none'},svg);
    for(const [y,op] of [[base-asc*s,.8],[base-xh*s,.8],[base,1],[base+desc*s,.8]]) el('path',{d:`M0 ${y}H${W}`,opacity:op,'stroke-width':y===base?1.6:1},g);
    const step=Math.max(44,s*.5);
    for(let i=-H;i<W+H;i+=step) el('path',{d:`M${i} ${H}L${i+H*slant} 0`,opacity:.38},g);
  }
  if(!text)return;
  if(stage===0){
    const t=el('text',{x:W/2,y:base-3,'text-anchor':'middle','font-family':'Instrument','font-size':Math.max(20,Math.min(xh*s*.9,36)),fill:'#35101a'},svg);
    t.textContent=text;return;
  }
  const ds=font.getPaths(text,x,base,s).map(p=>p.toPathData(2)).filter(Boolean);
  const go=o.animate&&!calm;
  const dash=(p,dur,del)=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:dur,delay:del,fill:'backwards',easing:'cubic-bezier(.4,.1,.3,1)'}).onfinish=()=>p.style.strokeDasharray=''};
  if(stage===1){
    for(const [dx,dy,op,sw] of [[-4,3,.35,1],[5,-2,.4,1],[0,0,.95,1.5]]){
      const g=el('g',{fill:'none',stroke:'#3f86ad','stroke-width':sw*Math.max(.6,m),opacity:op,filter:'url(#mano)',transform:`translate(${dx*m} ${dy*m})`},svg);
      ds.forEach(d=>el('path',{d},g));
    }
    return;
  }
  const c=COL[o.color||'vino'], each=Math.min(110,900/ds.length);
  if(stage===2){
    const g=el('g',{fill:'none',stroke:'#35101a','stroke-width':W<600?2:3.2,'stroke-linejoin':'round'},svg);
    ds.forEach(d=>el('path',{d},g));
    const f=el('g',{fill:'#fffdfc'},svg); ds.forEach(d=>el('path',{d},f)); return;
  }
  // un solo path: il gradiente rame corre su tutta la parola
  if(go){
    const g=el('g',{fill:'none',stroke:c.startsWith('url')?'#a8472f':c,'stroke-width':1.3},svg);
    ds.forEach((d,i)=>dash(el('path',{d},g),900,i*each));
    g.animate([{opacity:1},{opacity:0}],{duration:400,delay:ds.length*each+900,fill:'forwards'});
  }
  const full=el('g',{fill:c},svg);
  if(c.startsWith('url')) el('path',{d:ds.join('')},full);
  else ds.forEach((d,i)=>{const p=el('path',{d},full);go&&p.animate([{opacity:0},{opacity:1}],{duration:500,delay:i*each+600,fill:'backwards'})});
  if(go&&c.startsWith('url'))full.animate([{opacity:0},{opacity:1}],{duration:700,delay:ds.length*each+300,fill:'backwards'});
  if(heart){
    const x0=x+b.x1/100*s+s*.1, X=x+b.x2/100*s+s*.2, Y=base+s*.2, k=s*.0036, q=(a,b)=>`${(X+a*k).toFixed(1)} ${(Y+b*k).toFixed(1)}`;
    const low=base+(desc*.72)*s;
    const d=`M${x0} ${low+s*.05}C${x0+(X-x0)*.3} ${low-s*.13} ${x0+(X-x0)*.62} ${low+s*.17} ${q(0,0)}C${q(48,-38)} ${q(92,-78)} ${q(74,-108)}C${q(58,-132)} ${q(18,-118)} ${q(12,-84)}C${q(-6,-112)} ${q(-46,-104)} ${q(-46,-72)}C${q(-46,-40)} ${q(-14,-18)} ${q(4,4)}C${q(20,22)} ${q(22,44)} ${q(8,62)}`;
    const p=el('path',{d,fill:'none',stroke:'#b9583d','stroke-width':Math.max(1.6,s*.013),'stroke-linecap':'round'},svg);
    go&&dash(p,1300,ds.length*each+500);
  }
}

const inp=$('#nome'), big=$('#name'), val=n=>$(`input[name=${n}]:checked`).value;
const nome=()=>inp.value.trim()||'Nonna Rosa';
function hero(animate){
  const t=inp.value.trim();
  draw(big,t,val('tratto'),{color:val('colore'),heart:true,animate});
  big.setAttribute('aria-label',t?`Anteprima del nome ${t} in lettering`:'Foglio vuoto con le righe guida');
  $('#nome2').textContent=nome();
  $('#vero').href=`https://wa.me/${TEL}?text=`+encodeURIComponent(t?`Ciao! Ho scritto "${t}" sul tuo sito e vorrei quello vero, disegnato da te.`:'Ciao! Vorrei un lettering disegnato da te.');
}
const steps=()=>$$('[data-stage]').forEach(s=>draw(s,nome(),val('tratto'),{stage:+s.dataset.stage,color:val('colore')==='vino'?'rame':val('colore'),heart:s.dataset.stage==='3',animate:false,fill:.74}));
const fant=a=>draw($('#fantasia'),'fantasia','vibes',{color:'rame',guides:false,animate:a,fill:.98,tall:1});

(async()=>{
  try{await Promise.all(Object.keys(FONTS).map(load));}
  catch(e){big.setAttribute('aria-label','Anteprima non disponibile');return}
  await document.fonts.ready;
  hero(true);steps();
  let tm;
  inp.addEventListener('input',()=>{hero(false);clearTimeout(tm);tm=setTimeout(()=>{hero(true);steps()},650)});
  inp.addEventListener('keydown',e=>e.key==='Enter'&&inp.blur());
  $$('fieldset input').forEach(r=>r.addEventListener('change',()=>{hero(true);steps()}));
  let w=innerWidth;
  addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;clearTimeout(tm);tm=setTimeout(()=>{hero(false);steps();fant(false)},150)});
  new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');fant(true);ob.disconnect()}}),{threshold:.3}).observe($('.catalogo'));
})();

// lettera
const F=Object.fromEntries($$('.b').map(b=>[b.dataset.k,b]));
const get=k=>F[k].textContent.replace(/\s+/g,' ').trim().replace(/[.]+$/,'');
function msg(){
  const r=[get('chi')?`Ciao! Vorrei qualcosa di unico per ${get('chi')}.`:'Ciao! Vorrei qualcosa di unico.'];
  get('occ')&&r.push(`L'occasione è ${get('occ')}.`);
  get('mente')&&r.push(`Se ci penso, mi viene in mente ${get('mente')}.`);
  get('quando')&&r.push(`Mi servirebbe per ${get('quando')}.`);
  let m=r.join(' '); if(get('firma'))m+=`\n\n${get('firma')}`;
  $('#wa').href=`https://wa.me/${TEL}?text=${encodeURIComponent(m)}`;
  $('#mail').href=`mailto:${MAIL}?subject=${encodeURIComponent('Vorrei qualcosa di unico')}&body=${encodeURIComponent(m)}`;
}
$$('.b').forEach(b=>{
  b.addEventListener('input',()=>{if(!b.textContent.trim())b.textContent='';msg()});
  b.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const a=$$('.b');(a[a.indexOf(b)+1]||$('#wa')).focus()}});
  b.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain').replace(/\s+/g,' '))});
});
$$('.inizi button').forEach(b=>b.addEventListener('click',()=>{
  $$('.inizi button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  F.occ.textContent=b.dataset.o;msg();
  $('#form').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});F.chi.focus({preventScroll:true});
}));
$('#form').addEventListener('submit',e=>e.preventDefault());
msg();
})();
