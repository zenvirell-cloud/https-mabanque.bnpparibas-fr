// script.js - minimal interactivity for the demo
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.details-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const details = btn.nextElementSibling;
      details.classList.toggle('hidden');
      btn.textContent = details.classList.contains('hidden') ? 'Voir les opérations' : 'Masquer';
    })
  })

  document.getElementById('refresh').addEventListener('click',()=>{
    alert('Actualisation simulée — données factices.');
  })

  document.getElementById('export').addEventListener('click',()=>{
    alert('Export simulé — fonctionnalité pédagogique.');
  })
})
