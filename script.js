document.addEventListener('DOMContentLoaded',()=>{
  // profile dropdown
  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  if(profileBtn && profileMenu){
    profileBtn.addEventListener('click', (e)=>{
      profileMenu.classList.toggle('hidden');
      profileBtn.setAttribute('aria-expanded', !profileMenu.classList.contains('hidden'));
    });
  }

  // quick actions
  const qaBtn = document.getElementById('quick-actions-btn');
  const qaMenu = document.getElementById('quick-actions');
  if(qaBtn && qaMenu){
    qaBtn.addEventListener('click', ()=>{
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
    notifBtn.addEventListener('click', ()=>{ alert('Notifications (démo) — aucune notification réelle.'); });
  }

  // messages counter demo
  const msgCountEl = document.getElementById('msg-count');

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
