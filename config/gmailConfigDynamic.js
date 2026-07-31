const { google } = require("googleapis");
const nodemailer = require("nodemailer");
const { generateEmailBody } = require("../data/emailBodyDynamic");
const path = require("path");

const sendEmailDynamic = async (user, recipientEmail, subject = "", message = "") => {
  try {
    // Sanitize emails
    const sender = user.email.replace(/['"]/g, "").trim();
    const recipient = recipientEmail.replace(/['"]/g, "").trim();

    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials({ refresh_token: user.refresh_token });
    const accessToken = (await oauth2Client.getAccessToken()).token;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: sender,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: user.refresh_token,
        accessToken,
      },
    });

    await transporter.sendMail({
      from: sender,
      to: recipient,
      subject,
      html: generateEmailBody(user.name),
      attachments: [
        {
          filename: "RAHUL GUPTA TR. OS RESUME.pdf", // Specify the filename you want in the email
          path: path.join(__dirname, "../RAHUL GUPTA TR. OS RESUME.pdf"), // Use the path to your PDF
        },
      ],
    });

    console.log(`✅ Sent from ${sender} → ${recipient}`);
  } catch (err) {
    console.error(`❌ Failed to send from ${user.email} → ${recipientEmail}`, err.message);
    throw err;
  }
};

module.exports = sendEmailDynamic;