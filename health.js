module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasSmtp = Boolean(
    (process.env.SMTP_USER || process.env.GMAIL_USER) &&
      (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD)
  );

  let provider = 'none';
  if (hasResend) provider = 'resend';
  else if (hasSmtp) provider = 'smtp';

  return res.status(200).json({
    ok: true,
    emailConfigured: hasResend || hasSmtp,
    provider,
    recipientMode: process.env.LEAD_TO_EMAIL ? 'custom_env' : 'default_marketifyai_gmail',
  });
};
