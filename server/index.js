require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: true })); // Allow your frontend; tighten in production
app.use(express.json());

// Validate required env
const required = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  console.warn(
    `[WARN] Missing env: ${missing.join(', ')}. Set them in .env. Emails will fail until configured.`
  );
}

// Nodemailer transporter (lazy init so missing env doesn't crash)
let transporter = null;
function getTransporter() {
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return transporter;
}

// POST /api/quote - receive quote form and send email
app.post('/api/quote', async (req, res) => {
  const { firstName, lastName, phone, email, homeAddress, serviceType, message, consent } = req.body || {};

  if (!firstName || !email || !phone || !homeAddress || !serviceType) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: firstName, email, phone, homeAddress, serviceType',
    });
  }

  const fullName = [firstName, lastName].filter(Boolean).join(' ');
  const toEmail = process.env.MAIL_TO || 'ciyvi94@gmail.com';

  const mailOptions = {
    from: `"Natalie's Scrub Squad Quote" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
    to: toEmail,
    replyTo: email,
    subject: `New Quote Request from ${fullName}`,
    text: `
New quote request from your Natalie's Scrub Squad website:

Name:         ${fullName}
Email:        ${email}
Phone:        ${phone}
Home Address: ${homeAddress}
Service Type: ${serviceType}

Message:
${message || '(none)'}

SMS/Marketing consent: ${consent ? 'Yes' : 'No'}

---
Reply directly to this email to respond to the customer.
    `.trim(),
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><style>body{font-family:sans-serif;max-width:540px;margin:0 auto;padding:20px;}</style></head>
<body>
  <h2>New Quote Request</h2>
  <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
  <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
  <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
  <p><strong>Home Address:</strong> ${escapeHtml(homeAddress)}</p>
  <p><strong>Service Type:</strong> ${escapeHtml(serviceType)}</p>
  <p><strong>Message:</strong></p>
  <p>${escapeHtml(message || '(none)')}</p>
  <p><strong>SMS/Marketing consent:</strong> ${consent ? 'Yes' : 'No'}</p>
  <hr>
  <p><em>Reply to this email to respond to the customer.</em></p>
</body>
</html>
    `.trim(),
  };

  try {
    await getTransporter().sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Quote request sent successfully.' });
  } catch (err) {
    console.error('Email send error:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to send email. Please try again later.',
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'scrub-squad-api' });
});

function escapeHtml(s) {
  if (typeof s !== 'string') return '';
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

app.listen(PORT, () => {
  console.log(`Natalie's Scrub Squad API running on http://localhost:${PORT}`);
});
