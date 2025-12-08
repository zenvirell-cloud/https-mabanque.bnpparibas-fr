// enhanced script: carousel autoplay + controls, keep existing behaviors
document.addEventListener('DOMContentLoaded',()=>{
  // existing helpers
  function closeAll(){
    document.querySelectorAll('.has-dropdown.open, .has-sub.open').forEach(el=>el.classList.remove('open'));
    const qa = document.getElementById('quick-actions'); if(qa) qa.classList.add('hidden');
    const pm = document.getElementById('profile-menu'); if(pm) pm.classList.add('hidden');
  }
  document.addEventListener('click', ()=>{ closeAll(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeAll(); });

  // carousel logic
  const track = document.querySelector('.carousel-track');
  const prev = document.querySelector('.carousel-prev');
  const next = document.querySelector('.carousel-next');
  let index = 0;
  const items = track ? Array.from(track.children) : [];
  function showIndex(i){
    if(!track) return;
    index = (i + items.length) % items.length;
    const offset = -index * (items[0].getBoundingClientRect().width + 16);
    track.style.transform = `translateX(${offset}px)`;
  }
  if(prev) prev.addEventListener('click',()=> showIndex(index-1));
  if(next) next.addEventListener('click',()=> showIndex(index+1));
  // autoplay
  let autoplay = setInterval(()=> showIndex(index+1), 4500);
  if(track){
    track.addEventListener('mouseenter', ()=> clearInterval(autoplay));
    track.addEventListener('mouseleave', ()=> autoplay = setInterval(()=> showIndex(index+1),4500));
  }

  // details toggle
  document.querySelectorAll('.details-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const details = btn.nextElementSibling;
      details.classList.toggle('hidden');
      btn.textContent = details.classList.contains('hidden') ? 'Voir les opérations' : 'Masquer';
    })
  });

  // quick actions / profile / notifications (kept from previous)
  const qaBtn = document.getElementById('quick-actions-btn');
  const qaMenu = document.getElementById('quick-actions');
  if(qaBtn && qaMenu) qaBtn.addEventListener('click',(e)=>{ e.stopPropagation(); qaMenu.classList.toggle('hidden'); });
  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  if(profileBtn && profileMenu) profileBtn.addEventListener('click',(e)=>{ e.stopPropagation(); profileMenu.classList.toggle('hidden'); });
  const notifBtn = document.getElementById('notif-btn');
  if(notifBtn) notifBtn.addEventListener('click', (e)=>{ e.stopPropagation(); alert('Notifications (démo).'); });

});
