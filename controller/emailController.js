const Email = require("../model/emailModel"); // Adjust the path as necessary
const chalk = require('chalk');

// GET /api/v1/email/all 
const getAllEmails = async (req, res) => {
  try {
    // Find all emails where send is true
    const allEmails = await Email.find({ });

    res.status(200).json({
      status: "success",
      count: allEmails.length,
      data: "Please Contact Admin :)",
    });
  } catch (error) {
    console.error("Error fetching  emails:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/v1/email/sent 
const getSentEmails = async (req, res) => {
  try {
    // Find all emails where send is true
    const sentEmails = await Email.find({ send: true });

    res.status(200).json({
      status: "success",
      count: sentEmails.length,
      data: sentEmails,
    });
  } catch (error) {
    console.error("Error fetching sent emails:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/v1/email/not-sent
const getNotSentEmails = async (req, res) => {
  try {
    // Find all emails where send is true
    const notSentEmails = await Email.find({ send: false });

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
    const result = await Email.deleteMany({ email: { $in: emailsToDelete } });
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
        const result = await Email.deleteMany({ email: { $regex: /@gmail\.com$/, $options: 'i' } });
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
    const unsentEmails = await Email.aggregate([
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

module.exports = {
  getAllEmails,
  getSentEmails,
  getNotSentEmails,
  deleteEmails,
  deleteGmailRecords,
  getUnsentEmails,
};
