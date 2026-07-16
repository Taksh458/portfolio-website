const root=document.documentElement;
const savedTheme=localStorage.getItem('portfolio-theme');
if(savedTheme==='light'||savedTheme==='dark') root.dataset.theme=savedTheme;

const themeToggle=document.getElementById('themeToggle');
themeToggle?.addEventListener('click',()=>{
  const next=root.dataset.theme==='light'?'dark':'light';
  root.dataset.theme=next;
  localStorage.setItem('portfolio-theme',next);
});

const menuToggle=document.getElementById('menuToggle');
const mobileNav=document.getElementById('mobileNav');
menuToggle?.addEventListener('click',()=>{
  const open=mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
});
mobileNav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  mobileNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded','false');
}));

document.querySelectorAll('.filter-button').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('.filter-button').forEach(item=>item.classList.remove('active'));
    button.classList.add('active');
    const filter=button.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card=>{
      card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter);
    });
  });
});

if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}
    });
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
}else{
  document.querySelectorAll('.reveal').forEach(element=>element.classList.add('visible'));
}

const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
