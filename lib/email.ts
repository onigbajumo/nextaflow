import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_PORT === "465",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  plan: string;
  amount: string;
  gateway: string;
}

export async function sendUserConfirmationEmail(customer: CustomerDetails) {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: Arial, sans-serif; background: #0d0d0d; color: #ffffff; margin: 0; padding: 0; }
        .wrapper { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
        .logo { font-size: 24px; font-weight: 600; color: #c5f135; margin-bottom: 32px; }
        .card { background: #1a1a1a; border: 1px solid #6366f1; border-radius: 16px; padding: 32px; }
        h1 { font-size: 22px; font-weight: 500; color: #ffffff; margin: 0 0 8px; }
        .subtitle { color: #9ca3af; font-size: 14px; font-weight: 300; margin: 0 0 28px; }
        .plan-badge { display: inline-block; background: #6366f1; color: #fff; border-radius: 8px; padding: 4px 14px; font-size: 13px; margin-bottom: 24px; }
        .info-row { display: flex; justify-content: space-between; border-bottom: 1px solid #2a2a2a; padding: 10px 0; font-size: 14px; }
        .info-label { color: #9ca3af; font-weight: 300; }
        .info-value { color: #ffffff; font-weight: 400; }
        .amount { font-size: 28px; font-weight: 600; color: #c5f135; margin: 24px 0 8px; }
        .footer { margin-top: 32px; font-size: 12px; color: #6b7280; text-align: center; }
        .divider { border: none; border-top: 1px solid #2a2a2a; margin: 24px 0; }
        .next-steps { background: #111; border-radius: 10px; padding: 20px; margin-top: 20px; }
        .next-steps h3 { font-size: 14px; color: #c5f135; margin: 0 0 12px; }
        .next-steps li { font-size: 13px; color: #9ca3af; font-weight: 300; margin-bottom: 6px; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="logo">Nextaflow</div>
        <div class="card">
          <h1>Payment Confirmed!</h1>
          <p class="subtitle">Thank you for subscribing to Nextaflow. Your account is being set up.</p>

          <div class="plan-badge">${customer.plan} Plan</div>

          <div class="info-row">
            <span class="info-label">Name</span>
            <span class="info-value">${customer.name}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email</span>
            <span class="info-value">${customer.email}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Phone</span>
            <span class="info-value">${customer.phone}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Address</span>
            <span class="info-value">${customer.address}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Payment Method</span>
            <span class="info-value">${customer.gateway}</span>
          </div>

          <div class="amount">${customer.amount}/month</div>

          <div class="next-steps">
            <h3>What happens next?</h3>
            <ul>
              <li>Our team will contact you within 24 hours to complete your onboarding.</li>
              <li>You will receive your login credentials via email shortly.</li>
              <li>Your subscription renews automatically each month.</li>
            </ul>
          </div>
        </div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} Nextaflow by Edoubleone. All rights reserved.<br/>
          Questions? Email us at <a href="mailto:info@edoubleone.net" style="color:#6366f1;">info@edoubleone.net</a>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"Nextaflow" <${process.env.SMTP_USER}>`,
    to: customer.email,
    subject: `Welcome to Nextaflow — Your ${customer.plan} Plan is Active!`,
    html,
  });
}

export async function sendAdminNotificationEmail(customer: CustomerDetails) {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: Arial, sans-serif; background: #f9fafb; color: #111827; margin: 0; padding: 0; }
        .wrapper { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
        .header { background: #6366f1; border-radius: 12px 12px 0 0; padding: 24px 32px; }
        .header h1 { color: #fff; font-size: 20px; font-weight: 600; margin: 0; }
        .header p { color: #c7d2fe; font-size: 13px; margin: 4px 0 0; }
        .body { background: #ffffff; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; padding: 32px; }
        .plan-badge { display: inline-block; background: #c5f135; color: #0d0d0d; border-radius: 6px; padding: 4px 14px; font-size: 13px; font-weight: 600; margin-bottom: 24px; }
        .info-row { display: flex; justify-content: space-between; border-bottom: 1px solid #f3f4f6; padding: 10px 0; font-size: 14px; }
        .info-label { color: #6b7280; font-weight: 400; }
        .info-value { color: #111827; font-weight: 500; }
        .amount-block { background: #f3f4f6; border-radius: 10px; padding: 16px 20px; margin-top: 20px; text-align: center; }
        .amount-block .amount { font-size: 28px; font-weight: 700; color: #6366f1; }
        .amount-block .label { font-size: 12px; color: #9ca3af; }
        .footer { margin-top: 24px; font-size: 12px; color: #9ca3af; text-align: center; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="header">
          <h1>New Subscription</h1>
          <p>A new customer has subscribed to Nextaflow</p>
        </div>
        <div class="body">
          <div class="plan-badge">${customer.plan} Plan</div>

          <div class="info-row">
            <span class="info-label">Full Name</span>
            <span class="info-value">${customer.name}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email</span>
            <span class="info-value">${customer.email}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Phone</span>
            <span class="info-value">${customer.phone}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Address</span>
            <span class="info-value">${customer.address}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Gateway</span>
            <span class="info-value">${customer.gateway}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Date</span>
            <span class="info-value">${new Date().toLocaleString("en-NG", { timeZone: "Africa/Lagos" })} (WAT)</span>
          </div>

          <div class="amount-block">
            <div class="amount">${customer.amount}/mo</div>
            <div class="label">Recurring monthly subscription</div>
          </div>
        </div>
        <div class="footer">Nextaflow Admin Notification — Do not reply to this email.</div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"Nextaflow Notifications" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `New Subscription: ${customer.name} — ${customer.plan} Plan (${customer.amount}/mo)`,
    html,
  });
}
