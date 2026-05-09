

(function(){
  const container = document.getElementById('particles');
  for(let i=0;i<18;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random()*8+4;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
      opacity:${Math.random()*0.07+0.02};
    `;
    container.appendChild(p);
  }
})();


(function(){
  const words = ['MERN Stack Developer','Backend Developer','Node.js Engineer','React Developer'];
  let wi=0, ci=0, deleting=false;
  const el = document.getElementById('typewriter');
  function tick(){
    const word = words[wi];
    if(!deleting){
      el.textContent = word.slice(0, ++ci);
      if(ci===word.length){ deleting=true; setTimeout(tick,1800); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if(ci===0){ deleting=false; wi=(wi+1)%words.length; }
    }
    setTimeout(tick, deleting?60:90);
  }
  setTimeout(tick, 900);
})();


(function(){
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  },{threshold:0.12});
  els.forEach(el=>obs.observe(el));
})();


function goSlide(id, idx){
  const slider = document.getElementById(id);
  slider.querySelectorAll('img').forEach((img,i)=>img.classList.toggle('active',i===idx));
  slider.querySelectorAll('.slider-dots span').forEach((d,i)=>d.classList.toggle('on',i===idx));
}
const sliders=['s-kemet','s-salary','s-paperly','s-sport','s-todo','s-interno','s-jalebi','s-auth','s-booking'];
const state={};
sliders.forEach(id=>state[id]=0);
setInterval(()=>{
  sliders.forEach(id=>{
    const slider=document.getElementById(id);
    if(!slider)return;
    const imgs=slider.querySelectorAll('img');
    if(imgs.length<=1)return;
    state[id]=(state[id]+1)%imgs.length;
    goSlide(id,state[id]);
  });
},3000);


function openLightbox(src){ document.getElementById('lightbox-img').src=src; document.getElementById('lightbox').classList.add('active'); document.body.style.overflow='hidden'; }
function closeLightbox(){ document.getElementById('lightbox').classList.remove('active'); document.body.style.overflow=''; }
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeLightbox(); });


const ham=document.getElementById('hamburger');
const menu=document.getElementById('mobileMenu');
ham.addEventListener('click',()=>{ ham.classList.toggle('open'); menu.classList.toggle('open'); });
function closeMobile(){ ham.classList.remove('open'); menu.classList.remove('open'); }


async function submitContact(){
  const name    = document.getElementById('contact-name').value.trim();
  const email   = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  const btn      = document.getElementById('btn-send');
  const feedback = document.getElementById('form-feedback');

  
  if(!name || !email || !message){
    showFeedback('⚠️ Please fill in all fields.', '#f59e0b');
    return;
  }

  
  btn.disabled = true;
  btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin" style="margin-left:.5rem"></i>';
  feedback.style.display = 'none';

  try {
    const res  = await fetch('http://localhost:5000/api/contact', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, email, message }),
    });
    const data = await res.json();

    if(data.success){
      showFeedback('✅ Message sent successfully! I\'ll get back to you soon.', '#4ade80');
      document.getElementById('contact-name').value    = '';
      document.getElementById('contact-email').value   = '';
      document.getElementById('contact-message').value = '';
    } else {
      showFeedback('❌ ' + (data.message || 'Something went wrong.'), '#f87171');
    }
  } catch(err){
    showFeedback('❌ Could not reach the server. Make sure the backend is running.', '#f87171');
  }

  btn.disabled = false;
  btn.innerHTML = 'Send Message <i class="fas fa-paper-plane" style="margin-left:.5rem"></i>';
}

function showFeedback(msg, color){
  const el = document.getElementById('form-feedback');
  el.textContent    = msg;
  el.style.color    = color;
  el.style.display  = 'block';
}
