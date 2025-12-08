document.addEventListener('DOMContentLoaded',()=>{
  // menu toggle (mobile)
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if(menuToggle && mainNav){
    menuToggle.addEventListener('click',()=>{
      mainNav.classList.toggle('mobile-open');
      menuToggle.setAttribute('aria-expanded', mainNav.classList.contains('mobile-open'));
    });
  }

  // account details toggle
  document.querySelectorAll('.details-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const details = btn.nextElementSibling;
      details.classList.toggle('hidden');
      btn.textContent = details.classList.contains('hidden') ? 'Voir les opérations' : 'Masquer';
    })
  });

  // simulated actions
  const refresh = document.getElementById('refresh');
  if(refresh) refresh.addEventListener('click',()=>{ alert('Actualisation simulée — données factices.'); });

  const exp = document.getElementById('export');
  if(exp) exp.addEventListener('click',()=>{ alert('Export simulé — fonctionnalité pédagogique.'); });
});
