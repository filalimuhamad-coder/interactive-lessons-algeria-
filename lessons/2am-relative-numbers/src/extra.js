/* ---------- pro: golden confetti + chime ---------- */
function goldConfetti(x, y){
  const cols = ['#ffd659','#f6c343','#fff3b0','#f59e0b','#fb7185','#38bdf8','#a78bfa','#34d399'];
  const ring = document.createElement('div'); ring.className = 'flashring'; ring.style.left = x + 'px'; ring.style.top = y + 'px';
  document.body.appendChild(ring); setTimeout(() => ring.remove(), 900);
  for(let i=0;i<46;i++){
    const c = document.createElement('div'); c.className = 'confetti';
    c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.background = cols[i % cols.length];
    if(i % 3 === 0){ c.style.width = '9px'; c.style.height = '9px'; c.style.borderRadius = '50%'; }
    c.style.setProperty('--dx', ((Math.random()-.5) * 620) + 'px');
    c.style.setProperty('--dy', (-140 + Math.random() * 520) + 'px');
    c.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
    c.style.animationDelay = (Math.random() * .12) + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 1900);
  }
}
sfx.chime = function(){ [1318, 1568, 2093, 2637].forEach((f, i) => tone(f, .4, 'sine', .07, .28 + i * .08)); };
