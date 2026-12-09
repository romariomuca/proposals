{
/* percorso delle immagini: '' in home, '../' nelle sottopagine */
const base=document.body.dataset.base||'';

/* ===== video (binari laterali) =====
   loghi: metti i file in img/logos/ e scrivi il nome in logo, es. logo:'ue.svg'
   reel instagram: abbinamenti ai brand PROVVISORI, da correggere qui */
const V=[
 {n:1,p:'youtube',t:'capelli più belli meglio che bella personalità',u:'https://www.youtube.com/shorts/5qXdM86foos',c:'c_yt1.jpg',b:['garnier']},
 {n:2,p:'youtube',t:"cosa ne pensate dell'amore?",u:'https://www.youtube.com/shorts/-RtsAzL1zyU',c:'c_yt2.jpg',b:[]},
 {n:3,p:'youtube',t:'nostalgica',u:'https://www.youtube.com/shorts/X0nYYbBbdXg',c:'c_yt3.jpg',b:[]},
 {n:4,p:'youtube',t:'risoluzione 2026',u:'https://www.youtube.com/shorts/Ggw23Akg7CA',c:'c_yt4.jpg',b:[]},
 {n:5,p:'youtube',t:"l'unica verità universale",u:'https://www.youtube.com/shorts/LaAemqd-VIU',c:'c_yt5.jpg',b:[]},
 {n:6,p:'substack',t:'voglio uccidere il re e sono la regina',u:'https://biancaiannu.substack.com/p/voglio-uccidere-il-re-e-sono-la-regina',c:'c_ss1.jpg',b:[]},
 {n:7,p:'instagram',t:'reel',u:'https://www.instagram.com/reel/DIb8B-FI4f9/',c:'c_ig1.jpg',b:['esim']},
 {n:8,p:'instagram',t:'reel',u:'https://www.instagram.com/reel/DgC9SFTgNSz/',c:'c_ig2.jpg',b:['samsung']},
 {n:9,p:'instagram',t:'reel',u:'https://www.instagram.com/reel/DfxgEhOTdOz/',c:'c_ig3.jpg',b:['ue']},
 {n:10,p:'instagram',t:'reel',u:'https://www.instagram.com/reel/DfMXNItACaq/',c:'c_ig4.jpg',b:['acf']},
 {n:11,p:'instagram',t:'reel',u:'https://www.instagram.com/reel/DfHF9X4AszO/',c:'c_ig5.jpg',b:['actionaid']},
 {n:12,p:'substack',t:"la metà della verità sull'altra superpotenza del mondo",u:'https://biancaiannu.substack.com/p/chi-racconta-la-cina-come-un-problema',c:'c_ss2.jpg',b:[]}
];
const B=[
 {id:'ue',logo:null,n:'unione europea',d:'campagne di sensibilizzazione sugli aiuti umanitari. sì, quelle serie.'},
 {id:'acf',n:'azione contro la fame',d:'vabbè, lo dice il nome.'},
 {id:'actionaid',n:'actionaid',d:'ci ho lavorato, e ne vado fiera.'},
 {id:'samsung',n:'samsung',d:'anche la tecnologia ha bisogno di qualcuno che la racconti bene.'},
 {id:'esim',n:'esim varie',d:"per attraversare l'asia senza voli servono giga. tanti."},
 {id:'garnier',n:"garnier · l'oréal",d:'capelli più belli, meglio che bella personalità.'}
];

/* ===== shop: prodotti e prezzi DI ESEMPIO, da sostituire =====
   u: link di pagamento (shopify buy button / stripe). vuoto = "in arrivo"
   consulenze: si prenotano tutte su calendly, link nel bottone #calendly in shop/index.html */
const S=[
 {cat:'guide',t:"il sud-est asiatico senza voli",d:'mappa google + pagina notion: tratte, bus notturni, treni, traghetti e dove dormire.',p:'15 €',img:'c_ig2.jpg',cta:'compra',u:''},
 {cat:'guide',t:'immergersi in thailandia spendendo poco',d:'i diving dove mi sono fidata, quanto costa davvero, cosa portarsi.',p:'9 €',img:'c_ig3.jpg',cta:'compra',u:''},
 {cat:'guide',t:'bangkok da sola',d:'la mappa dei posti che ho amato, e di quelli da evitare.',p:'7 €',img:'c_ig5.jpg',cta:'compra',u:''},
 {cat:'consulenze',t:'30 minuti per partire',dur:'30 min',d:'itinerario, budget, paure. ne usciamo con un piano.',p:'40 €'},
 {cat:'consulenze',t:"un'ora per fare la creator",dur:'60 min',d:'contenuti, brand e prezzi. ti dico quello che avrei voluto sapere io.',p:'80 €'},
 {cat:'consulenze',t:'lavorare da remoto in asia',dur:'45 min',d:'visti, sim, coworking, dove si vive bene con un portatile.',p:'60 €'},
 {cat:'oggettini',t:'t-shirt "accetto facilmente di sbagliare"',d:'cotone bio, stampa piccola sul cuore. la frase è grande uguale.',p:'30 €',img:'veil.png',fit:'obj',tone:'#e4dcf3',cta:'compra',u:''},
 {cat:'oggettini',t:'tote sirena-albero',d:'per portarsi dietro libri, frutta e scelte sbagliate.',p:'20 €',img:'logo.png',fit:'obj',tone:'#f6f5f2',cta:'compra',u:''},
 {cat:'oggettini',t:'sticker pack',d:'sei adesivi dal mio banner. attaccateli dove vi pare.',p:'6 €',img:'b_unicorn.png',fit:'obj',tone:'#f3e6ef',cta:'compra',u:''}
];
const CN={guide:'guide di viaggio',consulenze:'consulenze',oggettini:'oggettini'};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* binari */
const rL=document.getElementById('railL'),rR=document.getElementById('railR');
if(rL&&rR){
  const item=v=>`<a class="it" href="${esc(v.u)}" target="_blank" rel="noopener" data-b="${esc(v.b.join(' '))}"><img src="${base}img/${esc(v.c)}" alt="${esc(v.p+': '+v.t)}" loading="lazy"><span class="n">(${v.n})</span><span class="tip">${esc(v.t)}<small>${esc(v.p)}</small></span></a>`;
  rL.innerHTML=V.slice(0,6).map(item).join('');
  rR.innerHTML=V.slice(6).map(item).join('');
}

/* filtri brand (portfolio) */
const bl=document.getElementById('bl');
if(bl){
  const cnt=id=>V.filter(v=>v.b.includes(id)).length;
  bl.innerHTML=B.map(b=>`<li><button type="button" aria-pressed="false" data-id="${b.id}"><span class="bn">${b.logo?`<img class="lg" src="${base}img/logos/${esc(b.logo)}" alt="">`:''}${esc(b.n)}</span><span class="bd">${esc(b.d)}</span><span class="bc">(${cnt(b.id)} video)</span></button></li>`).join('');
  const rails=document.querySelector('.rails'),slot=document.getElementById('mslot'),mq=matchMedia('(max-width:899px)');
  const place=()=>{if(!slot||!rails)return;if(mq.matches){slot.append(rails)}else{document.body.prepend(rails)}};
  place();mq.addEventListener('change',place);
  const status=document.getElementById('status');
  let cur=null;
  const apply=id=>{
    cur=id;
    document.body.classList.toggle('f',!!id);
    document.querySelectorAll('.it').forEach(a=>a.classList.toggle('on',!!id&&a.dataset.b.split(' ').includes(id)));
    bl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
    status.textContent='';
    if(!id)return;
    const nums=V.filter(v=>v.b.includes(id)).map(v=>'('+v.n+')').join(' ');
    const bb=document.createElement('b');bb.textContent=nums||'nessun video, per ora';
    const r=document.createElement('button');r.className='reset';r.type='button';r.textContent='mostra tutto';r.onclick=()=>apply(null);
    status.append('ecco dove sta scritto: ',bb,' per '+B.find(x=>x.id===id).n+'.',r);
    if(mq.matches&&rails){const f=document.querySelector('.it.on');f&&rails.scrollTo({left:f.offsetLeft-18,behavior:'smooth'})}
  };
  bl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)apply(cur===b.dataset.id?null:b.dataset.id)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur)apply(null)});
}

/* shop: tre schede, una alla volta */
const cats=document.getElementById('cats');
if(cats){
  let vol=0;
  const cover=s=>s.cat==='guide'
    ? `<div class="bk"><div class="pages" aria-hidden="true"><span>mappa · tratte · dove dormire · cosa evitare</span></div><div class="cover"><img src="${base}img/${esc(s.img)}" alt="" loading="lazy"><span class="band"><em>le guide di bianca</em><b>vol. ${++vol}</b></span></div></div>`
    : `<div class="pic" style="--tone:${s.tone||'#e4e1db'}"><img class="${s.fit||''}" src="${base}img/${esc(s.img)}" alt="" loading="lazy"></div>`;
  const card=s=>`<article class="card">
    ${cover(s)}
    <h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>
    <div class="row"><span class="price">${esc(s.p)}</span>${s.u?`<a class="buy" href="${esc(s.u)}" target="_blank" rel="noopener">${s.cta}</a>`:`<span class="buy off">in arrivo</span>`}</div>
  </article>`;
  document.querySelectorAll('[data-grid]').forEach(g=>{g.innerHTML=S.filter(x=>x.cat===g.dataset.grid).map(card).join('')});
  const ty=document.querySelector('[data-types]');
  if(ty)ty.innerHTML=S.filter(x=>x.cat==='consulenze').map(s=>`<li><span class="tn">${esc(s.t)}</span><span class="tm">${esc(s.dur)} · ${esc(s.p)}</span><span class="td">${esc(s.d)}</span></li>`).join('');
  const show=c=>{
    if(!CN[c])c='guide';
    cats.querySelectorAll('button[data-c]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.c===c)));
    document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!=='p-'+c);
    try{history.replaceState(null,'','#'+c)}catch(_){}
  };
  cats.addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(b)show(b.dataset.c)});
  cats.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const bs=[...cats.querySelectorAll('button[data-c]')];const i=bs.indexOf(document.activeElement);if(i<0)return;const n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];n.focus();show(n.dataset.c)});
  show(location.hash.slice(1));
}

/* copia mail */
const cp=document.getElementById('copy');
if(cp)cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('bianca@chimeragency.it');cp.textContent='copiato. ora scrivimi.'}catch(_){cp.textContent='bianca@chimeragency.it'}setTimeout(()=>cp.textContent="copia l'indirizzo",2400)});
}
