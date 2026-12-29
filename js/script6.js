(()=>{const d=document.getElementById('sd'),i=d.querySelector('input'),r=d.querySelector('ul');
const esc=v=>String(v).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
i.oninput=()=>{const w=i.value.toLowerCase().split(/\s+/).filter(Boolean);if(!w.length){r.innerHTML='';return}
const f=(window.KP||[]).filter(p=>{const h=[p.id,p.name,p.fab,p.cat,p.col,p.colour,p.work].join(' ').toLowerCase();return w.every(x=>h.includes(x))});
r.innerHTML=f.length?f.map(p=>`<li><a href="#product" data-sku="${esc(p.id)}"><b>${esc(p.name)}</b> (${esc(p.id)})<br><small>${esc(p.colour||p.fab)}</small></a></li>`).join(''):'<li>No products found.</li>'};
window.addEventListener('click',e=>{if(e.target.closest('a[href="#search"]')){e.preventDefault();e.stopPropagation();d.showModal();i.focus()}},true);
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('button'))d.close();else if(e.target.closest('a'))setTimeout(()=>d.close())})})()