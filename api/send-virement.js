// Serverless handler for Vercel
// Primary: Postmark API (recommended)
// Fallback: SMTP via Nodemailer (Zoho SMTP) if POSTMARK_API_TOKEN is not configured
// Env vars to set on Vercel:
// - POSTMARK_API_TOKEN (preferred)
// - FROM_EMAIL
// OR for SMTP fallback (Zoho):
// - SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, FROM_EMAIL

const postmark = require('postmark');
const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { nom, email, iban, montant, motif } = req.body || {};
  if (!nom || !email || !iban || !montant) {
    return res.status(400).json({ error: 'Champs manquants' });
  }

  const subject = `Confirmation du virement — Banque Démo`;
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0f1724;">
      <h2>Confirmation de virement</h2>
      <p>Bonjour ${nom},</p>
      <p>Nous confirmons la réception d’une demande de virement :</p>
      <ul>
        <li><strong>Montant :</strong> € ${Number(montant).toFixed(2)}</li>
        <li><strong>IBAN bénéficiaire :</strong> ${iban}</li>
        <li><strong>Motif :</strong> ${motif || '—'}</li>
      </ul>
      <p>Ceci est une simulation pédagogique &mdash; aucune opération réelle n'a été effectuée.</p>
      <p>Si vous n'avez pas initié cette demande, merci de contacter immédiatement votre conseiller.</p>
      <hr>
      <small>Banque Démo — Données factices</small>
    </div>
  `;

  const from = process.env.FROM_EMAIL || 'no-reply@' + (process.env.MAIL_DOMAIN || 'example.com');
  const postmarkKey = process.env.POSTMARK_API_TOKEN;

  try {
    if (postmarkKey) {
      const client = new postmark.ServerClient(postmarkKey);
      await client.sendEmail({
        From: from,
        To: email,
        Subject: subject,
        HtmlBody: html
      });
      return res.status(200).json({ ok: true, provider: 'postmark' });
    }

    // SMTP fallback (Zoho)
    const smtpHost = process.env.SMTP_HOST;
    if (smtpHost) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 465),
        secure: (String(process.env.SMTP_SECURE || 'true') === 'true'),
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from,
        to: email,
        subject,
        html,
      });
      return res.status(200).json({ ok: true, provider: 'smtp' });
    }

    return res.status(500).json({ error: "Aucun fournisseur d'email configuré (POSTMARK_API_TOKEN ou SMTP_* manquant)." });
  } catch (err) {
    console.error('send error', err && err.response ? err.response.body : err);
    return res.status(500).json({ error: 'Erreur envoi email', details: err && err.message ? err.message : String(err) });
  }
};
