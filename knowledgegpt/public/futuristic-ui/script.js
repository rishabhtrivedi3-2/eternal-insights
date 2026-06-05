const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w = canvas.width = innerWidth;
let h = canvas.height = innerHeight;

window.addEventListener('resize', () => {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
});

class Particle{
  constructor(){
    this.reset();
  }
  reset(){
    this.x = Math.random()*w;
    this.y = Math.random()*h;
    const a = Math.random()*Math.PI*2;
    const s = 0.2+Math.random()*0.8;
    this.vx = Math.cos(a)*s;
    this.vy = Math.sin(a)*s;
    this.r = 0.6+Math.random()*2.2;
    this.h = Math.random()*360;
  }
  step(){
    this.x += this.vx;
    this.y += this.vy;
    if(this.x<0||this.x>w||this.y<0||this.y>h) this.reset();
  }
  draw(){
    ctx.beginPath();
    ctx.fillStyle = `hsla(${this.h} 70% 60% / .9)`;
    ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
    ctx.fill();
  }
}

const particles = Array.from({length:120}, ()=>new Particle());

function loop(){
  ctx.clearRect(0,0,w,h);
  // subtle backdrop
  ctx.globalCompositeOperation = 'lighter';
  for(let p of particles){p.step();p.draw()}
  // lines
  ctx.strokeStyle = 'rgba(140,200,255,0.06)';
  for(let i=0;i<particles.length;i++){
    for(let j=i+1;j<particles.length;j++){
      const a = particles[i], b = particles[j];
      const dx = a.x-b.x, dy=a.y-b.y; const d = dx*dx+dy*dy;
      if(d<16000){
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
  }
  ctx.globalCompositeOperation = 'source-over';
  requestAnimationFrame(loop);
}
loop();

// form behaviour
const form = document.getElementById('prompt-form');
const input = document.getElementById('prompt');
form.addEventListener('submit', e =>{
  e.preventDefault();
  const v = input.value.trim();
  if(!v) return;
  const btn = document.getElementById('send');
  btn.disabled = true; btn.textContent = 'Thinking...';
  // small fake delay to simulate request
  setTimeout(()=>{ btn.disabled=false; btn.textContent='Send'; input.value=''; input.focus(); }, 900);
});
