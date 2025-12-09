// email-sender.js
const nodemailer = require('nodemailer');

const user = process.env.EMAIL_USER;
const pass = process.env.EMAIL_PASS;

if (!user || !pass) {
  console.error('EMAIL_USER and EMAIL_PASS environment variables are required.');
  process.exit(1);
}

async function sendTestEmail() {
  let transporter = nodemailer.createTransport({
    service: 'gmail', // change if you use another provider
    auth: { user, pass }
  });

  const mailOptions = {
    from: user,
    to: user,
    subject: 'Test email from Node.js',
    text: 'Hello — this is a test email sent from Node.js + nodemailer!'
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Message sent:', info.messageId || info.response);
  } catch (err) {
    console.error('Error sending mail:', err);
  }
}

sendTestEmail();
require('dotenv').config();
