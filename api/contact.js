import { Resend } from 'resend';

export default async function handler(req, res) {
  // CORS & Method check
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const { name, email, subject, message } = req.body || {};

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (!cleanSubject || !cleanMessage || cleanMessage.length < 5) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed: Subject and Message (minimum 5 characters) are required.',
      });
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed: Please enter a valid email address.',
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    // Primary recipient email matching the Resend free account
    const primaryEmail = 'kyushkumar212@gmail.com';
    let toEmail = process.env.RECIPIENT_EMAIL || primaryEmail;

    // If API key is not configured, return 503 service unavailable so client can trigger direct email fallback
    if (!apiKey) {
      console.warn('RESEND_API_KEY is not configured in environment variables.');
      return res.status(503).json({
        success: false,
        devMode: true,
        error: 'Email service is not configured (RESEND_API_KEY missing in environment variables).',
        recipientEmail: primaryEmail,
      });
    }

    const resend = new Resend(apiKey);

    const emailText = `
New Portfolio Contact Message!

From: ${cleanName ? cleanName : 'Anonymous Visitor'} ${cleanEmail ? `<${cleanEmail}>` : '(No email provided)'}
Subject: ${cleanSubject}

Message:
--------------------------------------------------
${cleanMessage}
--------------------------------------------------

Sent on: ${new Date().toLocaleString()}
    `.trim();

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
        <h2 style="color: #2563eb; margin-top: 0; border-bottom: 2px solid #2563eb; padding-bottom: 8px;">New Portfolio Contact Message</h2>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600; width: 90px;">Name:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 500;">${cleanName || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 500;">
              ${cleanEmail ? `<a href="mailto:${cleanEmail}" style="color: #2563eb; text-decoration: none;">${cleanEmail}</a>` : 'Not specified'}
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Subject:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 500;">${cleanSubject}</td>
          </tr>
        </table>

        <div style="background: #f8fafc; border-left: 4px solid #2563eb; padding: 16px; border-radius: 4px; margin-bottom: 20px;">
          <h4 style="margin: 0 0 10px 0; color: #334155;">Message:</h4>
          <p style="margin: 0; color: #1e293b; white-space: pre-wrap; line-height: 1.6;">${cleanMessage.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
        </div>

        <p style="font-size: 12px; color: #94a3b8; margin: 0;">Sent via Kyush Kumar's Portfolio Let's Connect Form</p>
      </div>
    `.trim();

    const sendPayload = {
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [toEmail],
      subject: `[Portfolio Contact] ${cleanSubject}${cleanName ? ` - ${cleanName}` : ''}`,
      text: emailText,
      html: emailHtml,
    };

    if (cleanEmail) {
      sendPayload.replyTo = cleanEmail;
    }

    let result = await resend.emails.send(sendPayload);

    // Free tier auto-heal: If Resend blocked delivery because the target email didn't match the registered free account email,
    // automatically extract the registered email and retry sending directly to it for free!
    if (result.error && typeof result.error.message === 'string' && result.error.message.includes('only send testing emails to your own email address')) {
      console.warn('Resend free-tier sandbox mismatch. Retrying with verified account email:', primaryEmail);
      sendPayload.to = [primaryEmail];
      result = await resend.emails.send(sendPayload);
    }

    if (result.error) {
      console.error('Resend delivery error:', result.error);
      return res.status(500).json({
        success: false,
        error: result.error.message || 'Delivery failed via email provider.',
        recipientEmail: primaryEmail,
      });
    }

    return res.status(200).json({ success: true, id: result.data?.id });
  } catch (error) {
    console.error('API Contact Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal Server Error',
      recipientEmail: 'kyushkumar212@gmail.com',
    });
  }
}
