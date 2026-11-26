import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { defineSecret, defineString } from 'firebase-functions/params';
import { logger } from 'firebase-functions';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import nodemailer from 'nodemailer';

initializeApp();

// Secret: set once with `npx firebase-tools functions:secrets:set SMTP_PASSWORD`.
const SMTP_PASSWORD = defineSecret('SMTP_PASSWORD');

// Plain config: edit in functions/.env.
const SMTP_HOST = defineString('SMTP_HOST', { default: 'smtp.gmail.com' });
const SMTP_PORT = defineString('SMTP_PORT', { default: '465' });
const SMTP_USER = defineString('SMTP_USER');
const MAIL_FROM_NAME = defineString('MAIL_FROM_NAME', { default: 'Digityze International Careers' });
const SITE_URL = defineString('SITE_URL', { default: 'https://digityzeinternational.com' });
const LOGO_URL = defineString('LOGO_URL', { default: 'https://digityzeinternational.com/digityze%20logo%2001.png' });
const HERO_IMAGE_URL = defineString('HERO_IMAGE_URL', {
  default: 'https://knowledgepoint.com/wp-content/uploads/2021/07/AdobeStock_423577327-scaled.jpeg',
});

// Must match the Firestore database location (verified: asia-south1 / Mumbai).
const REGION = 'asia-south1';

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const formatIST = (date) =>
  date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }) + ' IST';

function applicantEmail(app, { reference, submittedAt }) {
  const firstName = app.fullName.trim().split(/\s+/)[0];
  const site = SITE_URL.value();
  const siteLabel = site.replace(/^https?:\/\//, '');
  const replyTo = SMTP_USER.value();

  const details = [
    ['Position', app.jobTitle],
    ['Application reference', reference],
    ['Submitted on', submittedAt],
  ];

  const steps = [
    ['Application review', 'Our hiring team will carefully review your profile, experience and resume against the requirements of the role.'],
    ['Introductory call', 'If your profile is shortlisted, we will reach out by email or phone to schedule a short introductory call.'],
    ['Next steps', 'During the call, we will walk you through the role, answer your questions and discuss the next stage of the process.'],
  ];

  const subject = `Application Received – ${app.jobTitle} | Digityze International`;

  const text = [
    `Dear ${firstName},`,
    '',
    `Thank you for your interest in joining Digityze International and for applying for the ${app.jobTitle} position. We have successfully received your application and resume.`,
    '',
    'APPLICATION SUMMARY',
    ...details.map(([k, v]) => `${k}: ${v}`),
    '',
    'WHAT HAPPENS NEXT',
    ...steps.map(([t, d], i) => `${i + 1}. ${t} – ${d}`),
    '',
    'Due to the volume of applications we receive, we may not be able to respond to every applicant individually. If you are shortlisted, you will hear from us directly.',
    '',
    `If you have any questions in the meantime, or need to update any details of your application, simply reply to this email or write to us at ${replyTo}. Please quote your application reference (${reference}) in any correspondence.`,
    '',
    'We appreciate the time you have taken to apply and wish you the very best.',
    '',
    'Warm regards,',
    '',
    'Talent Acquisition Team',
    'Digityze International',
    `${replyTo} | ${siteLabel}`,
    '',
    '—',
    `You are receiving this email because an application was submitted on ${siteLabel} using this email address.`,
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#1e293b;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">We've received your application for ${esc(app.jobTitle)}. Here's what happens next.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0">

        <!-- Logo bar -->
        <tr><td style="padding:22px 28px 18px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td style="vertical-align:middle">
              <a href="${esc(site)}" style="text-decoration:none">
                <img src="${esc(LOGO_URL.value())}" width="150" height="51" alt="Digityze International" style="display:block;border:0;outline:none;width:150px;height:auto;max-width:150px">
              </a>
            </td>
            <td align="right" style="vertical-align:middle;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#64748b">Careers</td>
          </tr></table>
        </td></tr>

        <!-- Hero: same look as the job page (rounded image, dark gradient, title bottom-right) -->
        <tr><td style="padding:0 16px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate">
            <tr>
              <td background="${esc(HERO_IMAGE_URL.value())}" bgcolor="#0f172a" valign="bottom" height="280"
                  style="height:280px;border-radius:20px;background-color:#0f172a;background-image:url('${esc(HERO_IMAGE_URL.value())}');background-size:cover;background-position:center 15%;background-repeat:no-repeat">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate">
                  <tr>
                    <td valign="bottom" align="right" height="280"
                        style="height:280px;border-radius:20px;padding:0 26px 26px;text-align:right;background-color:rgba(2,6,23,0.35);background-image:linear-gradient(to top,rgba(2,6,23,0.92) 0%,rgba(2,6,23,0.45) 45%,rgba(2,6,23,0) 100%)">
                      <div style="font-size:30px;line-height:1.15;font-weight:bold;color:#ffffff;letter-spacing:-0.3px">${esc(app.jobTitle)}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td></tr>

        <tr><td style="padding:30px 32px 8px">
          <h1 style="margin:0 0 20px;font-size:22px;line-height:1.3;color:#0f172a">Thank you for your application</h1>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.7">Dear ${esc(firstName)},</p>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.7">Thank you for your interest in joining <strong>Digityze International</strong> and for applying for the <strong>${esc(app.jobTitle)}</strong> position. We have successfully received your application and resume.</p>
        </td></tr>

        <tr><td style="padding:8px 32px 8px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px">
            <tr><td style="padding:18px 20px 6px;font-size:12px;font-weight:bold;letter-spacing:0.8px;text-transform:uppercase;color:#64748b">Application summary</td></tr>
            ${details
              .map(
                ([k, v]) => `<tr><td style="padding:6px 20px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                <td style="font-size:14px;color:#64748b;width:45%;vertical-align:top">${esc(k)}</td>
                <td style="font-size:14px;color:#0f172a;font-weight:bold;vertical-align:top">${esc(v)}</td>
              </tr></table>
            </td></tr>`
              )
              .join('')}
            <tr><td style="height:12px;line-height:12px;font-size:0">&nbsp;</td></tr>
          </table>
        </td></tr>

        <tr><td style="padding:24px 32px 8px">
          <h2 style="margin:0 0 14px;font-size:17px;color:#0f172a">What happens next</h2>
          ${steps
            .map(
              ([t, d], i) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:14px"><tr>
            <td style="width:36px;vertical-align:top">
              <div style="width:26px;height:26px;border-radius:13px;background:#003366;color:#ffffff;font-size:13px;font-weight:bold;line-height:26px;text-align:center">${i + 1}</div>
            </td>
            <td style="vertical-align:top;font-size:14px;line-height:1.6">
              <div style="font-weight:bold;color:#0f172a">${esc(t)}</div>
              <div style="color:#475569">${esc(d)}</div>
            </td>
          </tr></table>`
            )
            .join('')}
        </td></tr>

        <tr><td style="padding:8px 32px 8px">
          <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#475569">Due to the volume of applications we receive, we may not be able to respond to every applicant individually. If you are shortlisted, you will hear from us directly.</p>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#475569">If you have any questions in the meantime, or need to update any details of your application, simply reply to this email or write to us at <a href="mailto:${esc(replyTo)}" style="color:#003366">${esc(replyTo)}</a>. Please quote your application reference <strong style="color:#0f172a">${esc(reference)}</strong> in any correspondence.</p>
          <p style="margin:0 0 24px;font-size:15px;line-height:1.7">We appreciate the time you have taken to apply and wish you the very best.</p>
          <p style="margin:0 0 4px;font-size:15px;line-height:1.6">Warm regards,</p>
          <p style="margin:0;font-size:15px;line-height:1.6"><strong>Talent Acquisition Team</strong><br>Digityze International</p>
        </td></tr>

        <tr><td style="padding:28px 32px 0"><div style="border-top:1px solid #e2e8f0"></div></td></tr>
        <tr><td style="padding:16px 32px 28px;font-size:12px;line-height:1.6;color:#94a3b8">
          <a href="mailto:${esc(replyTo)}" style="color:#64748b;text-decoration:none">${esc(replyTo)}</a> &nbsp;·&nbsp;
          <a href="${esc(site)}" style="color:#64748b;text-decoration:none">${esc(siteLabel)}</a><br>
          You are receiving this email because an application was submitted on ${esc(siteLabel)} using this email address.
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

export const onCareerApplicationCreated = onDocumentCreated(
  { document: 'careerApplications/{id}', region: REGION, secrets: [SMTP_PASSWORD], retry: false },
  async (event) => {
    const snap = event.data;
    if (!snap) return;
    const app = snap.data();

    const reference = `DGI-${event.params.id.slice(0, 8).toUpperCase()}`;
    const submittedAt = formatIST(app.createdAt?.toDate?.() ?? new Date());

    const port = Number(SMTP_PORT.value());
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST.value(),
      port,
      secure: port === 465,
      auth: { user: SMTP_USER.value(), pass: SMTP_PASSWORD.value().replace(/\s+/g, '') },
    });

    let status = 'sent';
    try {
      await transporter.sendMail({
        from: `"${MAIL_FROM_NAME.value().replace(/"/g, '')}" <${SMTP_USER.value()}>`,
        to: app.email,
        replyTo: SMTP_USER.value(),
        ...applicantEmail(app, { reference, submittedAt }),
      });
    } catch (err) {
      status = 'failed';
      logger.error('Applicant confirmation email failed', { id: event.params.id, error: err.message });
    }

    await getFirestore()
      .doc(snap.ref.path)
      .update({ reference, emailStatus: { applicant: status, at: FieldValue.serverTimestamp() } });
  }
);
