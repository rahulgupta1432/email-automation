const nodemailer = require("nodemailer");
const path = require("path");
const chalk = require("chalk");
const {emailBody,subject} = require('../data/emailBody')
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
          filename: "VIJAY-RESUME.pdf", // Specify the filename you want in the email
          path: path.join(__dirname, "../VIJAY-RESUME.pdf"), // Use the path to your PDF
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

  module.exports = { transporter, sendEmail };
