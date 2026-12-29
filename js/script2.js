(()=>{const o=document.getElementById('intro');if(location.hash&&location.hash!=='#home'){o.remove();return}const q=c=>o.querySelector(c);let started=false;
const run=(el,frames,delay,duration,easing='ease-in-out')=>el.animate(frames,{delay,duration,easing,fill:'forwards'});
const bell=()=>{try{const a=new AudioContext();[[620,.18],[1240,.08],[1672,.05]].forEach(([f,v])=>{const s=a.createOscillator(),g=a.createGain();s.frequency.value=f;g.gain.setValueAtTime(v,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+2.6);s.connect(g).connect(a.destination);s.start();s.stop(a.currentTime+2.7)});setTimeout(()=>a.close(),3000)}catch(e){}};
o.addEventListener('click',()=>{if(started)return;started=true;o.style.cursor='default';bell();
run(q('.name'),[{opacity:1},{opacity:0}],0,700);const el=q('.ele');let t0;const lift=n=>{t0??=n;const u=Math.min(1,(n-t0)/1800),i=Math.round(31*u*u*(3-2*u));el.style.backgroundPositionX=i/31*100+'%';if(u<1)requestAnimationFrame(lift)};requestAnimationFrame(lift);run(el,[{opacity:1,scale:1},{opacity:0,scale:1.15}],2300,800);
run(q('.stage'),[{scale:1,opacity:1},{scale:1.14,opacity:1,offset:.3},{scale:1.3,opacity:1,offset:.7},{scale:2,opacity:0}],1500,4800);
run(q('.seam'),[{opacity:0},{opacity:1,offset:.45},{opacity:0}],2000,1900);
run(q('.warm'),[{opacity:0},{opacity:1,offset:.25},{opacity:.7,offset:.55},{opacity:0}],2400,3000);
run(q('.l'),[{transform:'rotateY(0deg)'},{transform:'rotateY(100deg)'}],2900,2300);
run(q('.r'),[{transform:'rotateY(0deg)'},{transform:'rotateY(-100deg)'}],2900,2300);
run(q('.mist'),[{opacity:0,scale:.8},{opacity:.95,scale:1.1,offset:.4},{opacity:0,scale:1.5}],2800,3400);
for(let i=0;i<40;i++){const d=document.createElement('i');d.className='dust';d.style.left=20+Math.random()*60+'%';d.style.top=20+Math.random()*70+'%';o.append(d);run(d,[{opacity:0,translate:'0 0'},{opacity:1,offset:.4},{opacity:0,translate:(Math.random()*120-60)+'px '+(-40-Math.random()*120)+'px'}],2700+Math.random()*1200,2200)}
setTimeout(()=>o.remove(),6350)});q('button').focus()})()