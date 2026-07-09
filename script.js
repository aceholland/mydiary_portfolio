const spreadsEl=[...document.querySelectorAll('.spread')];
const leaves=spreadsEl.flatMap(s=>[...s.querySelectorAll('.leaf')]);
spreadsEl.forEach(s=>s.remove());
const pagesEl=document.createElement('div'); pagesEl.className='pages';
const book=document.getElementById('book');
book.insertBefore(pagesEl, document.querySelector('.nav'));
const leftbase=document.createElement('div'); leftbase.className='leftbase';
leftbase.appendChild(leaves[0]); pagesEl.appendChild(leftbase);
const n=Math.floor(leaves.length/2); // number of flip units
const units=[];
for(let k=0;k<n;k++){
  const front=leaves[2*k+1], back=leaves[2*k+2];
  const pf=document.createElement('div'); pf.className='pageflip';
  const f=document.createElement('div'); f.className='front'; f.appendChild(front);
  const b=document.createElement('div'); b.className='back'; if(back) b.appendChild(back);
  pf.appendChild(f); pf.appendChild(b);
  pagesEl.appendChild(pf); units.push(pf);
}
const dotsEl=document.getElementById('dots');
let i=0;
units.forEach((u,k)=>{ const d=document.createElement('span'); d.onclick=()=>{i=k+1<=i?k:k+1; render();}; dotsEl.appendChild(d); });
function render(){
  units.forEach((u,k)=>{ u.classList.toggle('flipped', k<i); u.style.zIndex = k<i ? 100+k : n-k; });
  dotsEl.querySelectorAll('span').forEach((d,k)=>d.classList.toggle('on',k===i-1));
}
function go(dir){ i=Math.min(units.length,Math.max(0,i+dir)); render(); }
render();
render();
 