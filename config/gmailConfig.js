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


const sendEmailMultiples = async (recipient, candidate) => {
  if (!candidate) {
    throw new Error("Candidate details are required.");
  }

  // Get resume link from Google Sheet
  const resumeUrl = candidate["Upload Latest Resume (PDF)"];

  if (!resumeUrl) {
    throw new Error(
      `Resume link missing for ${candidate["Full Name"] || "candidate"}`
    );
  }

  // Extract Google Drive file ID from the URL
  const url = new URL(resumeUrl);
  const fileId =
    url.searchParams.get("id") ||
    url.pathname.match(/\/file\/d\/([^/]+)/)?.[1];

  if (!fileId || url.hostname !== "drive.google.com") {
    throw new Error("Invalid Google Drive resume link.");
  }

  // Connect to Google Drive
  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(
      __dirname,
      "../config/seaconnect-511707-00643d9b2c29.json"
    ),
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });

  const drive = google.drive({
    version: "v3",
    auth,
  });

  // Download the candidate's PDF from Google Drive
  const response = await drive.files.get(
    {
      fileId,
      alt: "media",
    },
    {
      responseType: "stream",
    }
  );

  // Generate filename using candidate's name
  const candidateName = (
    candidate["Full Name"] || "Candidate"
  ).replace(/[<>:"/\\|?*\x00-\x1F]/g, "_").trim();

  const resumeFilename = `${candidateName} Resume.pdf`;

  const mailOptions = {
    from: process.env.PROD_EMAIL,
    to: recipient,

    subject: `Application for ${
      candidate["Applying Rank"] || "Trainee OS"
    } - ${
      candidate["Full Name"] || "Candidate"
    }`,

    html: buildEmailBody(candidate),

    attachments: [
      {
        filename: resumeFilename,
        content: response.data,
        contentType: "application/pdf",
      },
    ],
  };

  try {
    const info = await transporter.sendMail(mailOptions);

    console.log(
      chalk.green(`Email sent to: ${recipient}`)
    );

    console.log(`Resume attached: ${resumeFilename}`);

    return info;
  } catch (error) {
    console.log(
      chalk.red(`Error sending email to: ${recipient}`),
      error.message
    );

    throw error;
  }
};  



  

// const sendEmailByGetTemplate = async ({ email, user }) => {
//   const mailOptions = {
//     from: process.env.PROD_EMAIL,
//     to: email, // company email
//     subject: `Application for ${user.rank} - ${user.name}`||"Application for Seaman Job",
//     html: getEmailTemplate(user), // 🔥 dynamic template
//     attachments: [
//       {
//         filename: `${user.name || "resume"}.pdf`,
//         // path: user.resumePath || path.join(__dirname, "../RAHUL GUPTA TR. OS RESUME.pdf"),
//         path:  path.join(__dirname, "../RAHUL GUPTA TR. OS RESUME.pdf"),
//       },
//     ],
//   };

//   try {
//     await transporter.sendMail(mailOptions);

//     console.log(
//       chalk.green(`✅ Email sent: ${user.email} → ${email}`)
//     );

//   } catch (error) {
//     console.log(
//       chalk.red(`❌ Failed: ${user.email} → ${email}`),
//       error.message
//     );

//     throw error;
//   }
// };



  module.exports = { transporter, sendEmail,sendEmailMultiples };
