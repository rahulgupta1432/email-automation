const Email = require("../model/emailModel"); // Adjust the path as necessary
const chalk = require('chalk');
const User = require("../model/userModel");
const { sendEmail, sendEmailByGetTemplate } = require("../config/gmailConfig");
const RPSL = require("../model/RpslModel");
const Itf = require("../model/itfModel");


// GET /api/v1/email/all 
const getAllEmails = async (req, res) => {
  try {
    const {type} = req.query;
    if(type && type === "itf"){
      const allEmails = await Itf.find({ });
      return res.status(200).json({
        status: "success",
        count: allEmails.length,
        data: "Please Contact Admin!",
      });
    }
    // Find all emails where send is true
    const allEmails = await RPSL.find({ });

    res.status(200).json({
      status: "success",
      count: allEmails.length,
      data: "Please Contact Admin!",
    });
  } catch (error) {
    console.error("Error fetching  emails:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/v1/email/sent 
const getSentEmails = async (req, res) => {
  try {
    const {type} = req.query;
    if(type && type === "itf"){
      const sentEmails = await Itf.find({ send: true });
      return res.status(200).json({
        status: "success",
        count: sentEmails.length,
        data: sentEmails,
      });
    }else{

      // Find all emails where send is true
      const sentEmails = await RPSL.find({ send: true });
      
      res.status(200).json({
        status: "success",
        count: sentEmails.length,
        data: sentEmails,
      });
    }
  } catch (error) {
    console.error("Error fetching sent emails:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/v1/email/not-sent
const getNotSentEmails = async (req, res) => {
  try {
    // Find all emails where send is true
    const notSentEmails = await RPSL.find({ send: false });

    res.status(200).json({
      status: "success",
      count: notSentEmails.length,
      data: notSentEmails,
    });
  } catch (error) {
    console.error("Error fetching sent emails:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/v1/delete
const deleteEmails = async (req, res) => {
  // Ensure that the request body contains the emails
  const emailsToDelete = req.body.emails;

  // Check if the emails are provided in the request
  if (!Array.isArray(emailsToDelete) || emailsToDelete.length === 0) {
    return res.status(400).json({ message: 'Please provide an array of emails to delete.' });
  }

  try {
    const result = await RPSL.deleteMany({ email: { $in: emailsToDelete } });
    res.status(200).json({ message: 'Emails deleted successfully', result });
  } catch (error) {
    console.error('Error deleting emails:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};


// DELETE /api/ve/email/delete-gmail
const deleteGmailRecords = async (req, res) => {
    try {
        // Use Mongoose to delete records with @gmail.com in the email field
        const result = await RPSL.deleteMany({ email: { $regex: /@gmail\.com$/, $options: 'i' } });
        // Check how many records were deleted
        if (result.deletedCount > 0) {
            return res.status(200).json({ message: `${result.deletedCount} records deleted successfully.` });
        } else {
            return res.status(404).json({ message: 'No records found with @gmail.com' });
        }
    } catch (error) {
        console.error('Error deleting records:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};


// Function to get random unsent emails from the collection
const getUnsentEmails = async () => {
  try {
    const unsentEmails = await RPSL.aggregate([
      { $match: { send: false } }, // Filter emails where send is false
      { $sample: { size: 50 } }, // Get random 10 emails
    ]);
    
    if (unsentEmails.length === 0) {
      console.log(chalk.yellow("No unsent emails found."));
      return []; // Return empty array or handle appropriately
    }
    
    return unsentEmails;
  } catch (error) {
    console.log(
      chalk.red("Error fetching unsent emails from the database"),
      error
    );
    throw error;
  }
};


const getUnsentITFEmails = async () => {
  try {
    const unsentEmails = await Itf.aggregate([
      { $match: { send: false } }, // Filter emails where send is false
      { $sample: { size: 50 } }, // Get random 10 emails
    ]);
    
    if (unsentEmails.length === 0) {
      console.log(chalk.yellow("No unsent emails found."));
      return []; // Return empty array or handle appropriately
    }
    
    return unsentEmails;
  } catch (error) {
    console.log(
      chalk.red("Error fetching unsent emails from the database"),
      error
    );
    throw error;
  }
};



// v2


const DAILY_LIMIT = 50;      // per user
const MAX_RETRY = 3;
const DELAY = 3000;         // 2 sec

const delay = (ms) => new Promise(res => setTimeout(res, ms));

const randomDelay = () => Math.floor(Math.random() * 3000) + 2000;

const sendBulkEmails = async (req, res) => {
  try {
    const users = await User.find();
    const companies = await RPSL.find({ email: { $ne: "" } });

    let report = [];
    let created = 0;

    for (const user of users) {

      // 🔥 STEP 1: AUTO CREATE ENTRIES (IMPORTANT)
      for (const company of companies) {
        try {
          await RPSL.create({
            email: company.email,
            userId: user._id,
            companyId: company._id,
            status: "pending"
          });
          created++;
        } catch (err) {
          console.log("Loop Catch Error",err)
          // duplicate ignore
        }
      }

      // 🧠 DAILY COUNT
      const start = new Date();
      start.setHours(0, 0, 0, 0);

      const end = new Date();
      end.setHours(23, 59, 59, 999);

      const sentToday = await RPSL.countDocuments({
        userId: user._id,
        status: "sent",
        createdAt: { $gte: start, $lte: end }
      });

      if (sentToday >= DAILY_LIMIT) {
        report.push({
          user: user.email,
          status: "SKIPPED",
          reason: "Daily limit reached"
        });
        continue;
      }

      // 📧 FETCH PENDING
      const emails = await RPSL.find({
        userId: user._id,
        status: { $in: ["pending", "failed"] },
        retryCount: { $lt: MAX_RETRY }
      }).limit(DAILY_LIMIT - sentToday);
      console.log(chalk.blue(`Sending emails for user: ${user.email}, Count: ${emails.length}`));

      for (const mail of emails) {
        try {
          mail.lastAttemptAt = new Date();
          await mail.save();

          await sendEmailByGetTemplate({
            email: mail.email,
            user: user
          });

          // ✅ SUCCESS
          mail.status = "sent";
          mail.send = true;
          mail.sentAt = new Date();
          await mail.save();

          report.push({
            user: user.email,
            to: mail.email,
            status: "SENT"
          });

          console.log(`✅ ${user.email} → ${mail.email}`);

        } catch (err) {
          // ❌ FAIL
          mail.status = "failed";
          mail.retryCount += 1;
          mail.lastError = err.message;
          await mail.save();

          report.push({
            user: user.email,
            to: mail.email,
            status: "FAILED"
          });

          console.log(`❌ ${user.email} → ${mail.email}`);
        }

        await delay(DELAY);
      }

      await delay(randomDelay()); //random delay because sent seprate mails
    }

    return res.json({
      success: true,
      message: "Create + Send completed",
      createdEntries: created,
      report
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};





module.exports = {
  getAllEmails,
  getSentEmails,
  getNotSentEmails,
  deleteEmails,
  deleteGmailRecords,
  getUnsentEmails,
  sendBulkEmails,
  getUnsentITFEmails
};
