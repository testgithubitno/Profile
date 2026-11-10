import express from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3001);
const toAddress = process.env.EMAIL_TO || 'anveshbommana1234@gmail.com';

app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'portfolio-contact-api' });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please fill out all contact form fields before submitting.',
    });
  }

  const payload = {
    name: String(name).trim(),
    email: String(email).trim(),
    subject: String(subject).trim(),
    message: String(message).trim(),
  };

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Boolean(process.env.SMTP_SECURE === 'true'),
    auth: process.env.SMTP_USER && process.env.SMTP_PASS
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        }
      : undefined,
  });

  try {
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.SMTP_USER,
        to: toAddress,
        replyTo: payload.email,
        subject: `[Portfolio Contact] ${payload.subject}`,
        text: `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`,
        html: `
          <p><strong>Name:</strong> ${payload.name}</p>
          <p><strong>Email:</strong> ${payload.email}</p>
          <p><strong>Subject:</strong> ${payload.subject}</p>
          <p><strong>Message:</strong></p>
          <p>${payload.message.replace(/\n/g, '<br />')}</p>
        `,
      });
    } else {
      console.log('CONTACT MESSAGE (local capture):', payload);
    }

    return res.status(200).json({
      success: true,
      message:
        process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
          ? 'Your message was sent successfully.'
          : 'Your message was captured locally. Configure SMTP environment variables to enable email delivery.',
    });
  } catch (error) {
    console.error('Error sending contact message', error);
    return res.status(500).json({
      success: false,
      message: 'The message could not be sent right now. Please email me directly at anveshbommana1234@gmail.com.',
    });
  }
});

app.listen(port, () => {
  console.log(`Portfolio contact API running on http://localhost:${port}`);
});
