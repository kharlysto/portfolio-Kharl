const menu=document.querySelector('.menu');const nav=document.querySelector('.navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));document.getElementById('year').textContent=new Date().getFullYear();
// Scroll-driven editorial reveals, with accessibility fallback.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && 'IntersectionObserver' in window){
 const targets=document.querySelectorAll('.section-meta,.section-heading,.project-title,.feature-image,.project-description,.screen-grid figure,.decision-list article,.video-card,.second-project,.systems-grid article,.pipeline,.skills-list>div,.parallel-grid,.about-portrait,.about-grid>div,.personal-strip,.tool-note');
 targets.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',`${Math.min(i%4,3)*90}ms`)});
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -25px 0px'});
 targets.forEach(el=>observer.observe(el));
}
// Videos intentionally have no sound; their media files also have audio tracks removed.
document.querySelectorAll('video').forEach(v=>{v.muted=true;v.defaultMuted=true;v.volume=0;v.addEventListener('volumechange',()=>{if(!v.muted||v.volume!==0){v.muted=true;v.volume=0}})});
const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
let ticking=false;window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;ticking=false});ticking=true}},{passive:true});
