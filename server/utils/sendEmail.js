import nodemailer from "nodemailer";

export const sendEmail = async (email, subject, message) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      service: process.env.SMTP_SERVICE,
      port: Number(process.env.SMTP_PORT), // ensure number
      secure: Number(process.env.SMTP_PORT) === 465, // SSL for port 465
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const options = {
      from: process.env.SMTP_MAIL,
      to: email, // ✅ must not be undefined
      subject: subject,
      html: message,
    };

    await transporter.sendMail(options);
    console.log(`📧 Email sent to ${email}`);
  } catch (error) {
    console.error("Email sending error:", error);
    throw error;
  }
};
