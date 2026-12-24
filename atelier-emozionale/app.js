(() => {
const $=s=>document.querySelector(s), f=$('#form'), b=$('.menu'), n=$('#nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Chiudi':'Menu'});
n.addEventListener('click',e=>{if(e.target.closest('a')&&n.classList.contains('open'))b.click()});
if(!f)return;
const q=new URLSearchParams(location.search).get('cosa'); if(q&&[...f.cosa.options].some(o=>o.value===q||o.text===q))f.cosa.value=q;
document.querySelectorAll('[data-kit]').forEach(a=>a.addEventListener('click',()=>{f.cosa.value=a.dataset.kit}));
f.addEventListener('submit',e=>{
  e.preventDefault();
  const v=k=>f[k].value.trim(), r=[`Ciao! Sono ${v('nome')}.`];
  v('occasione')&&r.push(`Occasione: ${v('occasione')}.`);
  v('cosa')&&r.push(`Mi serve: ${v('cosa')}.`);
  v('msg')&&r.push(v('msg'));
  const t=encodeURIComponent(r.join('\n'));
  if(e.submitter?.value==='mail') location.href=`mailto:m.arena@live.com?subject=${encodeURIComponent('Ho un’idea')}&body=${t}`;
  else window.open(`https://wa.me/393534529339?text=${t}`,'_blank','noopener');
});
})();
