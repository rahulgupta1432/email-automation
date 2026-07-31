const nodemailer = require("nodemailer");
const path = require("path");
const chalk = require("chalk");
const {emailBody,subject, getEmailTemplate} = require('../data/emailBody')
require("dotenv").config();

// Nodemailer setup
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.PROD_EMAIL,
      pass: process.env.PROD_GMAIL_PASSWORD,
    },
    pool: true, // Enable connection pooling
    maxConnections: 2, // Maximum number of parallel connections
    maxMessages: 100, // Max number of messages to send per connection
    rateLimit: true, 
  });


  // Function to send email
const sendEmail = async (recipient) => {
    const mailOptions = {
      from: process.env.PROD_EMAIL,
      to: recipient,
      subject: subject,
      html: emailBody,
      attachments: [
        {
          filename: "RAHUL GUPTA TR. OS RESUME.pdf", // Specify the filename you want in the email
          path: path.join(__dirname, "../RAHUL GUPTA TR. OS RESUME.pdf"), // Use the path to your PDF
        },
      ],
    };
  
    try {
      await transporter.sendMail(mailOptions);
      console.log(chalk.green(`Email sent to: ${recipient}`));
    } catch (error) {
      console.log(chalk.red(`Error sending email to: ${recipient}`), error);
      throw error;
    }
  };



  

const sendEmailByGetTemplate = async ({ email, user }) => {
  const mailOptions = {
    from: process.env.PROD_EMAIL,
    to: email, // company email
    subject: `Application for ${user.rank} - ${user.name}`||"Application for Seaman Job",
    html: getEmailTemplate(user), // 🔥 dynamic template
    attachments: [
      {
        filename: `${user.name || "resume"}.pdf`,
        // path: user.resumePath || path.join(__dirname, "../RAHUL GUPTA TR. OS RESUME.pdf"),
        path:  path.join(__dirname, "../RAHUL GUPTA TR. OS RESUME.pdf"),
      },
    ],
  };

  try {
    await transporter.sendMail(mailOptions);

    console.log(
      chalk.green(`✅ Email sent: ${user.email} → ${email}`)
    );

  } catch (error) {
    console.log(
      chalk.red(`❌ Failed: ${user.email} → ${email}`),
      error.message
    );

    throw error;
  }
};



  module.exports = { transporter, sendEmail,sendEmailByGetTemplate };
