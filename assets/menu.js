
const menu=document.querySelector('#menu'),links=document.querySelector('#links');
menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('open'));
links.onclick=()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')};
document.addEventListener('keydown',e=>{if(e.key==='Escape' && links.classList.contains('open')){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});