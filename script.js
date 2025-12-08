document.addEventListener('DOMContentLoaded',()=>{

  // ---------- existing helpers (keeps previous behavior) ----------
  function closeAll(){
    document.querySelectorAll('.has-dropdown.open, .has-sub.open').forEach(el=>el.classList.remove('open'));
    const qa = document.getElementById('quick-actions'); if(qa) qa.classList.add('hidden');
    const pm = document.getElementById('profile-menu'); if(pm) pm.classList.add('hidden');
  }
  document.addEventListener('click', ()=>{ closeAll(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeAll(); });

  // ---------- tabs on virements page ----------
  document.querySelectorAll('.tab-btn').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      const target = btn.getAttribute('data-tab');
      // toggle active class
      document.querySelectorAll('.tab-btn').forEach(b=>{ b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
      btn.classList.add('active'); btn.setAttribute('aria-selected','true');
      document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
      const panel = document.getElementById(target); if(panel) panel.classList.add('active');
    });
  });

  // ---------- virement form handling ----------
  const form = document.getElementById('virement-form');
  const toast = document.getElementById('toast');
  function showToast(msg, timeout=2800){
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(()=> toast.classList.add('hidden'), timeout);
  }

  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      // simple validation
      const nom = document.getElementById('nom').value.trim();
      const email = document.getElementById('email').value.trim();
      const iban = document.getElementById('iban').value.trim();
      const montant = parseFloat(document.getElementById('montant').value);
      if(!nom || !email || !iban || !montant || isNaN(montant) || montant <= 0){
        showToast('Veuillez remplir correctement tous les champs du formulaire.');
        return;
      }
      // simulated submit
      showToast('Virement envoyé (simulation) — données factices.');
      // reset
      form.reset();
    });
  }

  const clearBtn = document.getElementById('clear-btn');
  if(clearBtn){
    clearBtn.addEventListener('click',()=>{ if(form) form.reset(); showToast('Formulaire effacé'); });
  }

  // keep other existing behaviors from current script (profile, quick-actions, dropdown toggles)
  document.querySelectorAll('.dropdown-toggle').forEach(toggle=>{
    toggle.addEventListener('click', (e)=>{
      e.stopPropagation();
      const parent = toggle.closest('.has-dropdown, .has-sub');
      if(!parent) return;
      const isOpen = parent.classList.toggle('open');
      document.querySelectorAll('.has-dropdown.open, .has-sub.open').forEach(el=>{
        if(el !== parent) el.classList.remove('open');
      });
      toggle.setAttribute('aria-expanded', isOpen);
      const targetId = toggle.getAttribute('data-target');
      if(targetId){
        const menu = document.getElementById(targetId);
        if(menu) menu.setAttribute('aria-hidden', !isOpen);
      }
    });
  });

  // profile/quick actions (if exist)
  const qaBtn = document.getElementById('quick-actions-btn');
  const qaMenu = document.getElementById('quick-actions');
  if(qaBtn && qaMenu) qaBtn.addEventListener('click',(e)=>{ e.stopPropagation(); qaMenu.classList.toggle('hidden'); });

  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  if(profileBtn && profileMenu) profileBtn.addEventListener('click',(e)=>{ e.stopPropagation(); profileMenu.classList.toggle('hidden'); });

  // simulated notification
  const notifBtn = document.getElementById('notif-btn');
  if(notifBtn) notifBtn.addEventListener('click', (e)=>{ e.stopPropagation(); alert('Notifications (démo).'); });

  // account details toggle (kept)
  document.querySelectorAll('.details-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const details = btn.nextElementSibling;
      details.classList.toggle('hidden');
      btn.textContent = details.classList.contains('hidden') ? 'Voir les opérations' : 'Masquer';
    })
  });

});
