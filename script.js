document.addEventListener('DOMContentLoaded',()=>{
  // profile dropdown
  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  if(profileBtn && profileMenu){
    profileBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      profileMenu.classList.toggle('hidden');
      profileBtn.setAttribute('aria-expanded', !profileMenu.classList.contains('hidden'));
    });
  }

  // quick actions
  const qaBtn = document.getElementById('quick-actions-btn');
  const qaMenu = document.getElementById('quick-actions');
  if(qaBtn && qaMenu){
    qaBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      qaMenu.classList.toggle('hidden');
    });
    document.addEventListener('click', (e)=>{
      if(!qaBtn.contains(e.target) && !qaMenu.contains(e.target)){
        qaMenu.classList.add('hidden');
      }
    });
  }

  // notifications demo
  const notifBtn = document.getElementById('notif-btn');
  const notifCount = document.getElementById('notif-count');
  if(notifBtn && notifCount){
    notifBtn.addEventListener('click', (e)=>{ e.stopPropagation(); alert('Notifications (démo) — aucune notification réelle.'); });
  }

  // dropdown toggles for nav (click to open)
  function setupDropdownToggle(parentSelector){
    const parents = document.querySelectorAll(parentSelector);
    parents.forEach(parent=>{
      const toggle = parent.querySelector('.dropdown-toggle');
      const targetId = toggle ? toggle.getAttribute('data-target') : null;
      const menu = targetId ? document.getElementById(targetId) : parent.querySelector('.dropdown, .sub');
      if(toggle && menu){
        toggle.addEventListener('click', (e)=>{
          e.stopPropagation();
          const open = parent.classList.toggle('open');
          toggle.setAttribute('aria-expanded', open);
        });
      }
    });
  }
  setupDropdownToggle('.has-dropdown');
  setupDropdownToggle('.has-sub');

  // close dropdowns on outside click
  document.addEventListener('click', ()=>{
    document.querySelectorAll('.has-dropdown.open, .has-sub.open').forEach(el=>{
      el.classList.remove('open');
      const toggle = el.querySelector('.dropdown-toggle');
      if(toggle) toggle.setAttribute('aria-expanded', 'false');
    });
    const qa = document.getElementById('quick-actions'); if(qa) qa.classList.add('hidden');
    const pMenu = document.getElementById('profile-menu'); if(pMenu) pMenu.classList.add('hidden');
  });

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
