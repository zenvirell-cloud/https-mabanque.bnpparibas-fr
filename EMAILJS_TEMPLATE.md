```text
Instructions for creating the EmailJS template (example)

1) Create an EmailJS account (https://www.emailjs.com/) and add a Mail Service:
   - Example: use Gmail, or another SMTP provider via EmailJS integrations.

2) Create a new email template (Template ID => TEMPLATE_ID).
   - In the template body you can use the variables we pass:
     - to_name, to_email, nom, iban, montant, motif, bic, date, bordereau_text
   - Example HTML for the template:

   <h2>Confirmation de Virement</h2>
   <p>Bonjour {{nom}},</p>
   <p>Nous confirmons la réception d’une demande de virement :</p>
   <ul>
     <li><strong>Montant :</strong> {{montant}} EUR</li>
     <li><strong>IBAN bénéficiaire :</strong> {{iban}}</li>
     <li><strong>BIC :</strong> {{bic}}</li>
     <li><strong>Motif :</strong> {{motif}}</li>
     <li><strong>Date :</strong> {{date}}</li>
   </ul>
   <pre style="background:#f7f7f7;padding:10px;border-radius:4px">{{bordereau_text}}</pre>
   <p>-- Ceci est un message automatique. Ne pas répondre.</p>
   <hr>
   <small>Email sent via EmailJS.com</small>

3) Copy the Template ID, Service ID and your Public Key (USER_ID).
4) Edit scripts/send-virement-emailjs.js and replace:
   - YOUR_EMAILJS_USER_ID
   - YOUR_EMAILJS_SERVICE_ID
   - YOUR_EMAILJS_TEMPLATE_ID

5) Push changes and open the page, fill the form and click Envoyer.
   - The script will open the generated PDF in a new tab and send the email via EmailJS.
   - If the email does not arrive, check Spam; EmailJS test logs; and the browser console.

Notes about attachments:
- This client-side implementation opens the generated PDF in a new tab for immediate download/view.
- Attaching a PDF file programmatically to EmailJS can be done but requires adding base64 attachment data to the template or using EmailJS REST API with attachments. If you want the PDF attached inside the email, I can add that variant once you confirm.
```
