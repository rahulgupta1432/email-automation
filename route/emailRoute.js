const express = require("express");
const { getSentEmails,getNotSentEmails,deleteEmails,getAllEmails,deleteGmailRecords, sendBulkEmails } = require('../controller/emailController');
const { sendEmail } = require("../config/gmailConfig");
const chalk = require("chalk");
const { scrapeAllInfo } = require("../controller/scrapperController");
const Email = require("../model/emailModel");
const User = require("../model/userModel");
const Rpsl = require("../model/RpslModel");
const sendEmailDynamic = require("../config/gmailConfigDynamic");
const router = express.Router();

router.route('/all').get(getAllEmails);
router.route('/sent').get(getSentEmails);
router.route('/not-sent').get(getNotSentEmails);
router.route('/delete').delete(deleteEmails);
router.route('/delete-gmail').delete(deleteGmailRecords);



router.get('/send-one', async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email address is required in query" });
  }
  try {
    await sendEmail(email);
    console.log(chalk.green(`Manual API email sent to: ${email}`));
    return res.json({ success: true, message: `Email sent successfully to ${email}` });
  } catch (error) {
    console.log(chalk.red(`Failed to send manual API email to: ${email}`), error);
    return res.status(500).json({ success: false, message: "Failed to send email", error });
  }
});


router.route("/scrape").get(scrapeAllInfo);   //ITF Ship Be Sure


router.get("/submit", async (req, res) => {
  const { userId, role,subject } = req.query;
  if (!userId || !role) return res.status(400).json({ error: "userId and role required" });

  try {
    const user = await User.findById(userId);
    if (!user || !user.refresh_token) return res.status(400).json({ error: "User Gmail not connected" });

    const recipients = await Rpsl.find({ send: false });


    for (const rpsl of recipients) {
      try {
        // await sendEmailDynamic(user, rpsl.email, role);
        await sendEmailDynamic(user, rpsl.email, subject, "Test Message");
        await Rpsl.updateOne({ _id: rpsl._id }, { send: true });
      } catch (err) {
        console.log("Failed for recipient:", rpsl.email);
      }
    }

    res.json({ success: true, message: "All emails sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send emails" });
  }
});




// const testEmail = async () => {
//   const user = {
//     email: "sy1582351@gmail.com",
//     refresh_token: "1//0gb4857I0t-FpCgYIARAAGBASNwF-L9Ir_-Yt2UHx_IIhF9Cb0ieiDCxSaD9zdHEfoSp987rpRp_gQ--3J3d_GxRiSlRR3juUCPU"
//   };

//   const recipient = "rahul896916@gmail.com";

//   await sendEmailDynamic(user, recipient);
// };

// testEmail();




// v2
router.get("/send-bulk", sendBulkEmails);

module.exports = router; 
