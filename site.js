// garland bulbs in the top band
(function(){
  const bulbs=document.getElementById('bulbs'),cols=['#FFD54A','#FF5A5A','#6FD3FF','#9BE36B'];
  if(bulbs){for(let i=0;i<24;i++){const x=25+i*50,y=4+30*Math.abs(Math.sin((x/200)*Math.PI));const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',x);c.setAttribute('cy',y+5);c.setAttribute('r',6);c.setAttribute('fill',cols[i%4]);c.style.animation=`tw ${1.2+(i%5)*.3}s ease-in-out infinite alternate`;bulbs.appendChild(c)}}
  document.head.insertAdjacentHTML('beforeend','<style>@keyframes tw{from{opacity:.35}to{opacity:1}}#boots{animation:kick 1.6s ease-in-out infinite;transform-origin:900px 22px}@keyframes kick{50%{transform:rotate(4deg)}}</style>');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // snow
  const s=document.getElementById('snow');
  if(s&&!reduce){for(let i=0;i<40;i++){const f=document.createElement('div');f.className='flake';f.textContent='•';f.style.left=Math.random()*100+'vw';f.style.fontSize=(6+Math.random()*10)+'px';f.style.animationDuration=(8+Math.random()*10)+'s';f.style.animationDelay=(-Math.random()*18)+'s';s.appendChild(f)}}
  // one character at a time comes alive
  const items=[...document.querySelectorAll('.feature .item, .who .picks a')];let k=0;
  if(items.length&&!reduce)setInterval(()=>{items.forEach(i=>i.classList.remove('alive'));const it=items[k++%items.length];void it.offsetWidth;it.classList.add('alive')},1800);
})();
