const express = require("express");
const { getSentEmails,getNotSentEmails,deleteEmails,getAllEmails,deleteGmailRecords } = require('../controller/emailController');
const { sendEmail } = require("../config/gmailConfig");
const chalk = require("chalk");
const { scrapeAllInfo } = require("../controller/scrapperController");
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


router.route("/scrape").get(scrapeAllInfo);


module.exports = router; 
