(() => {
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  function closeMenu() { nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Abrir menu'); document.body.classList.remove('menu-open'); }
  menuButton?.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu'); nav.classList.toggle('is-open',open); document.body.classList.toggle('menu-open',open); });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown',e => { if(e.key==='Escape') closeMenu(); });
  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){ nav.querySelectorAll('a').forEach(a=>a.classList.toggle('is-active',a.hash===`#${entry.target.id}`)); }}),{rootMargin:'-35% 0px -55% 0px'}).observe && sections.forEach(s=>new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('is-active',a.hash===`#${entry.target.id}`));}}),{rootMargin:'-35% 0px -55% 0px'}).observe(s));
})();
