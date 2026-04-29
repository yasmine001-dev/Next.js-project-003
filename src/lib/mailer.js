import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export async function sendVerificationEmail(email, token) {
  const appUrl =
    process.env.APP_URL ||
    process.env.NEXTAUTH_URL ||
    "http://localhost:3000";
  const verifyUrl = `${appUrl}/api/auth/verify-email?token=${token}`;

  await transporter.sendMail({
    from: `"Makeup Store" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: "Verify your email",
    html: `
      <h2>Welcome to Makeup Store</h2>
      <p>Click the button below to verify your email:</p>
      <a href="${verifyUrl}" 
         style="background:#e11d48;color:white;padding:12px 24px;
                border-radius:6px;text-decoration:none;display:inline-block">
        Verify Email
      </a>
      <p>This link expires in 24 hours.</p>
    `,
  });
}
