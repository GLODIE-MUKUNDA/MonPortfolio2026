const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const open=menuButton.getAttribute('aria-expanded')==='true';
    menuButton.setAttribute('aria-expanded',String(!open));
    nav.classList.toggle('open',!open);
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    menuButton.setAttribute('aria-expanded','false');
    nav.classList.remove('open');
  }));
}

const progress=document.querySelector('.reading-progress');
const backToTop=document.querySelector('.back-to-top');
const updateScrollUI=()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  if(progress) progress.style.width=(max>0?scrollY/max*100:0)+'%';
  if(backToTop) backToTop.classList.toggle('visible',scrollY>520);
};
addEventListener('scroll',updateScrollUI,{passive:true});
updateScrollUI();

const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  }),{threshold:.12});
  revealItems.forEach(item=>observer.observe(item));
}else revealItems.forEach(item=>item.classList.add('is-visible'));

const copyButton=document.querySelector('.copy-email');
const copyFeedback=document.querySelector('.copy-feedback');
if(copyButton){
  copyButton.addEventListener('click',async()=>{
    const email=copyButton.dataset.email;
    try{
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent='Adresse e-mail copiée.';
    }catch(error){
      copyFeedback.textContent='Vous pouvez me joindre à : '+email;
    }
    window.setTimeout(()=>{copyFeedback.textContent='';},3500);
  });
}

const year=document.querySelector('#year');
if(year) year.textContent=new Date().getFullYear();
