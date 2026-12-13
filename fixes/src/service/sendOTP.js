import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

async function sendEmailOTP(mail, otp) {
  // env variables yahan (call ke waqt) padhte hain taake Vercel pe bhi sahi milein
  const user = process.env.PORTAL_EMAIL?.trim();
  const pass = process.env.PORTAL_PASSWORD?.replace(/\s/g, ""); // app password se spaces hata do

  if (!user || !pass) {
    throw new Error(
      "Email service configured nahi hai: PORTAL_EMAIL / PORTAL_PASSWORD environment variables missing hain",
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: user,
      to: mail,
      subject: "OTP Verification",
      text: `Your OTP is: ${otp}`,
    });
    return `OTP sent to ${mail} via email`;
  } catch (error) {
    console.log("Email Error:", error);
    throw new Error(`Error sending OTP: ${error.message}`);
  }
}

export { sendEmailOTP };
