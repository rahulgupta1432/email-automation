const express = require("express");
const { getSentEmails,getNotSentEmails,deleteEmails,getAllEmails,deleteGmailRecords } = require('../controller/emailController')
const router = express.Router();

router.route('/all').get(getAllEmails);
router.route('/sent').get(getSentEmails);
router.route('/not-sent').get(getNotSentEmails);
router.route('/delete').delete(deleteEmails);
router.route('/delete-gmail').delete(deleteGmailRecords);


module.exports = router; 
