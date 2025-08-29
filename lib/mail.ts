import nodemailer from 'nodemailer';
import { Resend } from 'resend';

export async function sendRequestEmail(
  to: string,
  publicUrl: string,
  kind: string,
  dueDate?: string
) {
  const subject = 'Demande de pièce – dossier de vente';
  const html = `<p>Merci de fournir la pièce ${kind}.<br/><a href="${publicUrl}">Uploader le fichier</a></p>`;
  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({ from: process.env.SMTP_FROM!, to, subject, html });
  } else {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
    await transporter.sendMail({ from: process.env.SMTP_FROM, to, subject, html });
  }
}
