document.addEventListener('DOMContentLoaded',()=>{

  // close everything helper
  function closeAll(){
    document.querySelectorAll('.has-dropdown.open, .has-sub.open').forEach(el=>el.classList.remove('open'));
    const qa = document.getElementById('quick-actions'); if(qa) qa.classList.add('hidden');
    const pm = document.getElementById('profile-menu'); if(pm) pm.classList.add('hidden');
  }

  // dropdown-toggle handlers: will only run if dropdown-toggle elements exist
  document.querySelectorAll('.dropdown-toggle').forEach(toggle=>{
    toggle.addEventListener('click', (e)=>{
      e.stopPropagation();
      const parent = toggle.closest('.has-dropdown, .has-sub');
      if(!parent) return;
      const isOpen = parent.classList.toggle('open');
      // close others
      document.querySelectorAll('.has-dropdown.open, .has-sub.open').forEach(el=>{
        if(el !== parent) el.classList.remove('open');
      });
      // set aria
      toggle.setAttribute('aria-expanded', isOpen);
      const targetId = toggle.getAttribute('data-target');
      if(targetId){
        const menu = document.getElementById(targetId);
        if(menu) menu.setAttribute('aria-hidden', !isOpen);
      }
    });
  });

  // quick actions
  const qaBtn = document.getElementById('quick-actions-btn');
  const qaMenu = document.getElementById('quick-actions');
  if(qaBtn && qaMenu){
    qaBtn.addEventListener('click', (e)=>{ e.stopPropagation(); qaMenu.classList.toggle('hidden'); });
  }

  // profile menu
  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  if(profileBtn && profileMenu){
    profileBtn.addEventListener('click', (e)=>{ e.stopPropagation(); profileMenu.classList.toggle('hidden'); });
  }

  // notifications demo
  const notifBtn = document.getElementById('notif-btn');
  if(notifBtn) notifBtn.addEventListener('click', (e)=>{ e.stopPropagation(); alert('Notifications (démo) — aucune notification réelle.'); });

  // close on outside click
  document.addEventListener('click', ()=>{ closeAll(); });

  // keyboard: Esc closes
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeAll();
  });

  // details toggle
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
