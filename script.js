// Enhanced animations + background particles
gsap.registerPlugin(ScrollTrigger);

// Respect reduced motion preference
const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Basic entrance for hero
if (prefersReduced) {
  gsap.set(['.hero-title', '.hero-sub', '.hero-actions .btn'], {opacity: 1, y: 0});
} else {
  gsap.from('.hero-title', {y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.1});
  gsap.from('.hero-sub', {y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.25});
  gsap.from('.hero-actions .btn', {y: 14, opacity: 0, duration: 0.7, stagger: 0.12, delay: 0.4});
}

// Subtle blob + avatar float (infinite)
if (!prefersReduced) {
  gsap.to('.blob', {y: 40, x: -16, rotation: 6, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut'});
  gsap.to('.avatar', {y: -14, rotation: 2, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut'});
}

// Staggered reveal for section titles and cards
  gsap.utils.toArray('.section-title').forEach((st, i) => {
  gsap.from(st, {y: 28, opacity: 0, duration: 0.9, delay: 0.12 + i * 0.06, ease: 'power3.out', stagger:0.05, scrollTrigger: {trigger: st, start: 'top 92%'}});
});

gsap.utils.toArray('.card').forEach(card => {
  gsap.from(card, {y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: {trigger: card, start: 'top 85%'}});
});

// Nav fade
if (!prefersReduced) gsap.from('.nav a', {opacity:0, y:6, duration:0.6, stagger:0.08, delay:0.2});

// Skills: drop-in with icon animation
if (prefersReduced) {
  gsap.set('.skill', {opacity: 1, y: 0});
} else {
  gsap.from('.skill', {
    y: -90,
    opacity: 0,
    duration: 1.05,
    ease: 'elastic.out(1,0.7)',
    stagger: 0.09,
    scrollTrigger: {trigger: '.skills', start: 'top 88%'}
  });

  // animate icons slightly after the chips appear
  gsap.utils.toArray('.skill').forEach((el, idx) => {
    const icon = el.querySelector('.icon');
    gsap.fromTo(icon, {scale: 0.6, rotation: -18, opacity: 0}, {scale: 1.05, rotation: 0, opacity: 1, duration: 0.95, delay: 0.25 + idx * 0.06, ease: 'elastic.out(1.2, 0.7)'});
  });
}

// Icon hover micro-interactions
document.querySelectorAll('.skill').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (prefersReduced) return;
    gsap.to(el, {scale: 1.07, boxShadow: '0 26px 64px rgba(3,8,20,0.7)', duration: 0.35});
    gsap.to(el.querySelector('.icon'), {rotation: 18, duration: 0.45, scale:1.06});
  });
  el.addEventListener('mouseleave', () => {
    if (prefersReduced) return;
    gsap.to(el, {scale: 1, boxShadow: '0 8px 18px rgba(3,8,20,0.45)', duration: 0.45});
    gsap.to(el.querySelector('.icon'), {rotation: 0, duration: 0.45, scale:1});
  });
});

// About text reveal + Telegram typing effect
const aboutText = document.getElementById('about-text');
const tgHandle = document.getElementById('tg-handle');
if (aboutText) {
  gsap.from(aboutText, {y: 18, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: {trigger: aboutText, start: 'top 92%'}});
}

// Typing effect for Telegram handle
function typeText(el, text, speed = 50) {
  if (!el) return;
  el.textContent = '';
  let i = 0;
  const id = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(id);
  }, speed);
}

if (tgHandle) {
  // show as scrolling into view
  ScrollTrigger.create({
    trigger: '#about-text',
    start: 'top 92%',
    onEnter: () => {
      typeText(tgHandle, '@Azikbo', 90);
      gsap.fromTo(tgHandle, {scale: 0.98, opacity: 0}, {scale:1, opacity:1, duration:0.6, ease:'power2.out'});
    }
  });
}

// type phone and show name animation once about enters
const telNode = document.querySelector('.hero-contact .tel-link');
const heroName = document.querySelector('.hero-name');
ScrollTrigger.create({
  trigger: '#about-text',
  start: 'top 92%',
  onEnter: () => {
    // animate hero name with glow and scale
    if (heroName && !prefersReduced) {
      gsap.fromTo(heroName, {scale: 0.96, opacity: 0.95}, {scale:1.03, opacity:1, duration:0.8, ease:'elastic.out(1,0.6)'});
      heroName.classList.add('hero-name-glow');
      setTimeout(()=> heroName.classList.remove('hero-name-glow'), 1800);
    }
    // show phone with typing effect in hero contact too
    if (telNode) {
      const phone = '+998 99 060 55 93';
      telNode.textContent = '';
      let idx = 0;
      const tid = setInterval(()=>{
        telNode.textContent += phone.charAt(idx);
        idx++;
        if (idx >= phone.length) clearInterval(tid);
      }, 28);
    }
  }
});

// Featured project preview subtle motion
if (!prefersReduced) {
  const fp = document.querySelector('.card.featured .featured-preview');
  if (fp) gsap.to(fp, {scale:1.04, rotation: 1.2, duration:5.2, repeat:-1, yoyo:true, ease:'sine.inOut'});
  const featuredCard = document.querySelector('.card.featured');
  if (featuredCard) {
    featuredCard.addEventListener('mouseenter', ()=>{ gsap.to(featuredCard, {y:-6, duration:0.35}); });
    featuredCard.addEventListener('mouseleave', ()=>{ gsap.to(featuredCard, {y:0, duration:0.35}); });
  }
}

/* Background particles canvas */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = canvas.width = innerWidth;
  let height = canvas.height = innerHeight;
  const particles = [];
  const blobs = [];
  const count = Math.min(80, Math.floor((width * height) / 15000));
  const blobCount = Math.max(2, Math.min(4, Math.floor((width * height) / 300000)));

  function rand(min, max){ return Math.random() * (max - min) + min }

  function create() {
    // create large gradient blobs
    for (let i=0;i<blobCount;i++){
      blobs.push({
        x: rand(0, width),
        y: rand(0, height),
        r: rand(Math.min(width,height)*0.25, Math.min(width,height)*0.55),
        vx: rand(-0.025, 0.025),
        vy: rand(-0.01, 0.01),
        color0: 'rgba(124,92,255,0.18)',
        color1: 'rgba(255,123,211,0.12)'
      });
    }

    for (let i=0;i<count;i++){
      particles.push({
        x: rand(0, width),
        y: rand(0, height),
        r: rand(0.8, 3.2),
        vx: rand(-0.3, 0.3),
        vy: rand(-0.1, 0.4),
        alpha: rand(0.05, 0.22)
      });
    }
  }

  function resize(){ width = canvas.width = innerWidth; height = canvas.height = innerHeight; particles.length = 0; blobs.length = 0; create(); }
  addEventListener('resize', resize);

  function draw(){
    ctx.clearRect(0,0,width,height);

    // layered soft background: moving large gradient blobs
    ctx.globalCompositeOperation = 'lighter';
    blobs.forEach(b => {
      b.x += b.vx; b.y += b.vy;
      if (b.x < -b.r) b.x = width + b.r; if (b.x > width + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = height + b.r; if (b.y > height + b.r) b.y = -b.r;
      const rg = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      rg.addColorStop(0, b.color0);
      rg.addColorStop(0.5, b.color1);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI*2); ctx.fill();
    });

    // subtle overlay gradient
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0,0,width,height);
    g.addColorStop(0, 'rgba(10,12,20,0.25)');
    g.addColorStop(1, 'rgba(6,16,28,0.25)');
    ctx.fillStyle = g; ctx.fillRect(0,0,width,height);

    // particles on top
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = width + 10; if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10; if (p.y > height + 10) p.y = -10;
      ctx.beginPath(); ctx.fillStyle = 'rgba(255,255,255,' + p.alpha + ')'; ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  create(); draw();
})();

// Pulse GitHub nav link gently to draw attention
const gh = document.querySelector('.nav-github');
if (gh && !prefersReduced) {
  gsap.fromTo(gh, {scale:0.98, boxShadow: '0 6px 18px rgba(124,92,255,0.06)'}, {scale:1.02, boxShadow:'0 26px 90px rgba(124,92,255,0.16)', duration:2.2, repeat:-1, yoyo:true, ease:'sine.inOut'});
}

// Animate profile photo and project images
const profile = document.querySelector('.profile-photo');
if (profile) {
  // entrance
  gsap.from(profile, {y: 40, opacity: 0, scale: 0.96, duration: 1.1, ease: 'elastic.out(1,0.6)', delay: 0.35});
  // subtle hover shine via class toggling
  profile.addEventListener('mouseenter', ()=>{ profile.classList.add('animate'); profile.classList.add('shimmer'); });
  profile.addEventListener('mouseleave', ()=>{ profile.classList.remove('animate'); setTimeout(()=>profile.classList.remove('shimmer'), 500); });
}

// Project images shimmer + entrance
gsap.utils.toArray('.project-img').forEach((img, i)=>{
  if (!prefersReduced) {
    gsap.from(img, {y: 26, opacity:0, duration:0.9, delay: 0.2 + i*0.08, ease:'power3.out'});
    // add shimmer animation shortly after entrance
    setTimeout(()=> img.classList.add('animate'), 450 + i*80);
    img.addEventListener('mouseenter', ()=>{
      gsap.to(img, {scale:1.04, rotation: -0.6, duration:0.45, ease:'power3.out'});
    });
    img.addEventListener('mouseleave', ()=>{
      gsap.to(img, {scale:1, rotation: 0, duration:0.45, ease:'power3.out'});
    });
  } else {
    img.style.opacity = 1;
  }
});

// parallax reaction to mouse for hero and featured
if (!prefersReduced) {
  const heroRight = document.querySelector('.hero-right');
  window.addEventListener('mousemove', (e)=>{
    const cx = innerWidth/2; const cy = innerHeight/2;
    const dx = (e.clientX - cx) / cx; const dy = (e.clientY - cy) / cy;
    if (heroRight) gsap.to(heroRight, {x: dx * 18, y: dy * 6, rotation: dx * 2, duration: 0.9, ease: 'power3.out'});
    const fp = document.querySelector('.card.featured');
    if (fp) gsap.to(fp, {x: dx * 10, y: dy * 4, duration: 0.9, ease:'power3.out'});
  });

  // card tilt effect on mouse move
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('mousemove', (ev)=>{
      const r = card.getBoundingClientRect();
      const mx = (ev.clientX - r.left) / r.width - 0.5;
      const my = (ev.clientY - r.top) / r.height - 0.5;
      gsap.to(card, {rotationY: mx * 8, rotationX: -my * 8, transformPerspective:600, transformOrigin:'center', duration:0.45, ease:'power3.out'});
    });
    card.addEventListener('mouseleave', ()=> gsap.to(card, {rotationY:0, rotationX:0, duration:0.6, ease:'power3.out'}));
  });
}
