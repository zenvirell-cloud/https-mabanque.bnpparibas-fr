// Client-side handler using EmailJS + jsPDF
// IMPORTANT: replace the placeholders below with your EmailJS values:
// - YOUR_EMAILJS_USER_ID (public key)
// - YOUR_EMAILJS_SERVICE_ID
// - YOUR_EMAILJS_TEMPLATE_ID
//
// Template expectation: create a template in EmailJS that uses the keys
// below (to_name, to_email, nom, iban, montant, motif, bic, date, bordereau_text)

(function () {
  // Initialize EmailJS - replace USER_ID with your public key from EmailJS
  emailjs.init('YOUR_EMAILJS_USER_ID');

  const form = document.getElementById('virement-form');
  const toast = document.getElementById('toast');

  function showToast(msg, timeout = 3500) {
    if (!toast) return alert(msg);
    toast.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), timeout);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nom = (document.getElementById('nom') || {}).value || '';
    const email = (document.getElementById('email') || {}).value || '';
    const iban = (document.getElementById('iban') || {}).value || '';
    const montant = (document.getElementById('montant') || {}).value || '';
    const motif = (document.getElementById('motif') || {}).value || '';
    const bic = (document.getElementById('bic') || {}).value || '';

    if (!nom || !email || !iban || !montant) {
      return showToast('Veuillez remplir correctement tous les champs.');
    }

    // Build a simple bordereau text (also used in the pdf)
    const date = new Date().toLocaleString();
    const bordereauText = `Date: ${date}\nNom et Prénom: ${nom}\nMontant: ${Number(montant).toFixed(2)}\nNuméro de Compte: ${iban}\nBIC: ${bic || '—'}\nMotif: ${motif || '—'}`;

    try {
      showToast('Génération du bordereau...');

      // Generate PDF using jsPDF
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const lines = bordereauText.split('\n');
      let y = 20;
      doc.setFontSize(12);
      lines.forEach(line => {
        doc.text(line, 20, y);
        y += 8;
      });

      // Create data URL for the PDF (you may open it for user)
      const pdfDataUrl = doc.output('datauristring');

      // Optionally open the PDF in a new tab so the user can download/see it
      window.open(pdfDataUrl, '_blank');

      showToast('Envoi de l’email (EmailJS)...');

      // Prepare template params — adapt to your EmailJS template variable names
      const templateParams = {
        to_name: nom,
        to_email: email,
        nom,
        iban,
        montant: Number(montant).toFixed(2),
        motif,
        bic,
        date,
        bordereau_text: bordereauText
        // If you configure your template to accept a link, you can pass pdfDataUrl too.
      };

      // Send via EmailJS — replace SERVICE_ID and TEMPLATE_ID
      const serviceID = 'YOUR_EMAILJS_SERVICE_ID';
      const templateID = 'YOUR_EMAILJS_TEMPLATE_ID';

      await emailjs.send(serviceID, templateID, templateParams);

      showToast('Email envoyé (vérifiez les spams).');
      form.reset();
    } catch (err) {
      console.error('EmailJS error', err);
      showToast('Erreur envoi email — consulte la console.');
    }
  });
})();
