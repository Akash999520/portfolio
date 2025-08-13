// --- Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// --- Theme toggle (persisted)
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) document.body.classList.toggle('light', savedTheme === 'light');

function updateToggleIcon(){
  themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
}
updateToggleIcon();

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateToggleIcon();
});

// --- Smooth scroll & active nav
const links = document.querySelectorAll('.nav-link');
const sections = [...document.querySelectorAll('section[id]')];

links.forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if(!target) return;
    window.scrollTo({ top: target.offsetTop - 70, behavior:'smooth' });
  });
});

function setActive(){
  const scrollPos = window.scrollY + 80;
  let current = sections[0]?.id;
  sections.forEach(sec=>{
    if (scrollPos >= sec.offsetTop) current = sec.id;
  });
  links.forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', setActive);
setActive();

// --- Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('show'); io.unobserve(entry.target); }
  });
},{threshold:.2});
revealEls.forEach(el=>io.observe(el));

// --- Animate skill bars when visible
const bars = document.querySelectorAll('.bar span');
const barObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const fill = e.target.getAttribute('data-fill') || '0';
      e.target.style.width = fill + '%';
      barObs.unobserve(e.target);
    }
  });
},{threshold:.4});
bars.forEach(b=>barObs.observe(b));

// --- Typing effect
(function typingEffect(){
  const el = document.getElementById('typingText');
  if(!el) return;
  const words = JSON.parse(el.getAttribute('data-words') || '[]');
  let wi = 0, ci = 0, del = false;
  function tick(){
    const word = words[wi] || '';
    ci += del ? -1 : 1;
    el.textContent = word.slice(0, ci);
    if(!del && ci === word.length){ del = true; setTimeout(tick, 1200); return; }
    if(del && ci === 0){ del = false; wi = (wi+1)%words.length; }
    setTimeout(tick, del ? 40 : 90);
  }
  tick();
})();

// --- Contact form (mailto fallback)
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e)=>{
    // Let mailto open; optional toast:
    setTimeout(()=>alert('Thanks! Your email client will open to send this message.'), 10);
  });
}
