import transporter from "../config/mailer.js";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;

/**
 * Send a new repair lead notification email to the admin.
 */
export const sendAdminLeadNotification = async (lead) => {
  const fullName = `${lead.firstName} ${lead.lastName}`.trim();
  const issuesList =
    Array.isArray(lead.issues) && lead.issues.length > 0
      ? lead.issues.join(", ")
      : "No issues specified";

  const subject = `New Repair Lead: ${lead.brand} ${lead.model} (${lead.device}) - ${fullName}`;

  const text = [
    "New Repair Request Received",
    "---------------------------",
    `Customer: ${fullName}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Device: ${lead.device}`,
    `Brand: ${lead.brand}`,
    `Model: ${lead.model}`,
    `Issues: ${issuesList}`,
    `Message: ${lead.message || "N/A"}`,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b;">
      <div style="background: #2563eb; color: #ffffff; padding: 16px 24px; border-radius: 8px 8px 0 0;">
        <h2 style="margin: 0; font-size: 18px;">New Repair Request Received</h2>
      </div>
      <div style="border: 1px solid #e2e8f0; border-top: none; padding: 20px 24px; border-radius: 0 0 8px 8px;">
        <p style="margin-top: 0;">A new repair lead has been submitted via <strong>RepairWidget</strong>:</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 130px;"><strong>Customer</strong></td><td>${fullName}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Email</strong></td><td><a href="mailto:${lead.email}">${lead.email}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Phone</strong></td><td><a href="tel:${lead.phone}">${lead.phone}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Device</strong></td><td>${lead.device}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Brand</strong></td><td>${lead.brand}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Model</strong></td><td>${lead.model}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Issues</strong></td><td>${issuesList}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Message</strong></td><td>${lead.message || "—"}</td></tr>
        </table>
      </div>
    </div>
  `;

  return await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: ADMIN_EMAIL,
    replyTo: lead.email,
    subject,
    text,
    html,
  });
};

/**
 * Send a confirmation email to the client who submitted the repair request.
 */
export const sendClientLeadConfirmation = async (lead) => {
  const fullName = `${lead.firstName} ${lead.lastName}`.trim();
  const issuesList =
    Array.isArray(lead.issues) && lead.issues.length > 0
      ? lead.issues.join(", ")
      : "General Diagnostics";

  const subject = `RepairWidget Team - We Received Your Repair Request - ${lead.brand} ${lead.model}`;

  const text = [
    `Hi ${fullName},`,
    "",
    "Thank you for submitting your repair request with RepairWidget. Our team has received your details and will contact you shortly.",
    "",
    "Your Request Summary:",
    `Device: ${lead.device}`,
    `Brand: ${lead.brand}`,
    `Model: ${lead.model}`,
    `Issues: ${issuesList}`,
    "",
    "Best regards,",
    "RepairWidget Team",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b;">
      <div style="background: #2563eb; color: #ffffff; padding: 16px 24px; border-radius: 8px 8px 0 0;">
        <h2 style="margin: 0; font-size: 18px;">Repair Request Confirmation</h2>
      </div>
      <div style="border: 1px solid #e2e8f0; border-top: none; padding: 20px 24px; border-radius: 0 0 8px 8px;">
        <p style="margin-top: 0;">Hi <strong>${fullName}</strong>,</p>
        <p>Thank you for submitting your repair request. Our team has received your details and will get back to you shortly.</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin: 16px 0;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 110px;"><strong>Device</strong></td><td>${lead.device}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Brand</strong></td><td>${lead.brand}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Model</strong></td><td>${lead.model}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Issues</strong></td><td>${issuesList}</td></tr>
        </table>
        <p style="margin-bottom: 0; color: #64748b; font-size: 13px;">Best regards,<br/><strong>RepairWidget Team</strong></p>
      </div>
    </div>
  `;

  return await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: lead.email,
    subject,
    text,
    html,
  });
};

export const sendEmail = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome to Our Website",
      text: `Hello ${name}, ${message}`,
      html: `
        <h2>Hello ${name}!</h2>
        <p>${message}</p>
        <p>Thank you for contacting us.</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "Email sent successfully!",
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("Email error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send email",
    });
  }
};
