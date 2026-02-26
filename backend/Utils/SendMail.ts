import nodemailer, { SendMailOptions } from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;

if (!SMTP_USER || !SMTP_PASS) {
  throw new Error("SMTP_USER and SMTP_PASS must be set in .env");
}

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

/**
 * Sends an email with verification link
 * @param toEmail Recipient email
 * @param verificationLink Verification URL
 */
const sendMail = async (toEmail: string, verificationLink: string): Promise<boolean> => {
  const mailOptions: SendMailOptions = {
    from: `"Tradeved" <${SMTP_USER}>`,
    to: toEmail,
    subject: "Verify your email – Tradeved Docs & Blogs",
  html: `
        <div style="margin:0; padding:0; background:#f4f6f9; font-family: Arial, sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
            <tr>
              <td align="center">

                <table width="600" cellpadding="0" cellspacing="0"
                  style="background:#ffffff; border-radius:8px; overflow:hidden; border:1px solid #e5e5e5;">

                  <!-- Header -->
                  <tr>
                    <td style="background:#1f2937; padding:25px; text-align:center;">
                      <h2 style="color:#ffffff; margin:0;">
                        Tradeved Admin Panel
                      </h2>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding:35px; color:#333;">
                      
                      <p style="font-size:14px;">
                        Hello,
                      </p>

                      <p style="font-size:14px; line-height:1.6;">
                        Your admin account has been created for managing and publishing blogs
                        on <strong>Tradeved</strong>.
                      </p>

                      <p style="font-size:14px; line-height:1.6;">
                        Please verify your email address to activate your admin access.
                      </p>

                      <div style="text-align:center; margin:30px 0;">
                        <a href="${verificationLink}"
                          style="
                            background:#2563eb;
                            color:#ffffff;
                            padding:12px 24px;
                            text-decoration:none;
                            border-radius:5px;
                            font-weight:bold;
                            display:inline-block;
                          ">
                          Verify Admin Account
                        </a>
                      </div>

                      <p style="font-size:13px; color:#666;">
                        If the button does not work, copy and paste the link below:
                      </p>

                      <p style="font-size:12px; word-break:break-all; color:#2563eb;">
                        ${verificationLink}
                      </p>

                      <p style="font-size:13px; color:#888; margin-top:30px;">
                        If you did not request this access, please ignore this email.
                      </p>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background:#f9fafb; padding:15px; text-align:center; font-size:12px; color:#999;">
                      © ${new Date().getFullYear()} Tradeved Admin System
                    </td>
                  </tr>

                </table>

              </td>
            </tr>
          </table>
        </div>
      `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.messageId);
    return true;
  } catch (err) {
    console.error("Error sending email:", err);
    return false;
  }
};

export default sendMail;
