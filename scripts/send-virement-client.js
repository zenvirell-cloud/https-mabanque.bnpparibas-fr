// Simple client-side fetch to submit the virement form to the serverless API
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('virement-form');
  const toast = document.getElementById('toast');

  function showToast(msg, timeout = 3000) {
    if (!toast) return alert(msg);
    toast.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), timeout);
  }

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      nom: (document.getElementById('nom') || {}).value || '',
      email: (document.getElementById('email') || {}).value || '',
      iban: (document.getElementById('iban') || {}).value || '',
      montant: (document.getElementById('montant') || {}).value || '',
      motif: (document.getElementById('motif') || {}).value || ''
    };

    // Basic client-side validation
    if (!data.nom || !data.email || !data.iban || !data.montant) {
      return showToast('Veuillez remplir correctement tous les champs.');
    }

    try {
      showToast('Envoi en cours...');
      const res = await fetch('/api/send-virement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (res.ok) {
        showToast('Virement simulé et email envoyé au bénéficiaire.');
        form.reset();
      } else {
        showToast(json.error || 'Erreur serveur');
        console.error('API error', json);
      }
    } catch (err) {
      console.error(err);
      showToast('Impossible d’envoyer la demande. Vérifie la configuration serveur.');
    }
  });
});
