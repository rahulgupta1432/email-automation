const cron = require("node-cron");
const chalk = require('chalk'); // Ensure chalk is imported
const moment = require('moment-timezone'); // Ensure moment is imported
const Email = require('../model/emailModel')
const { transporter } = require('../config/gmailConfig')
const { getUnsentEmails} = require('../controller/emailController')
const { sendEmail } = require('../config/gmailConfig')

let isProcessing = false;

const scheduleEmails = () => {
    console.log("Starting email scheduling...");
    // Cron job: run every hour from 9AM to 1PM & 3PM TO 5PM IST, Monday to Friday (0 9-14,15-17 * * 1-5) 

    cron.schedule(
      // "0 9-12,15-17 * * 1-5", 
      // "0 9-12,15-17 * * 1-5",
      "*/1 * * * *",  //every minute for testing
      // "58 18 * * 1-5",
      async () => {
        if (isProcessing) {
          console.log(
            chalk.yellow(
              "Email processing is already in progress. Skipping this trigger."
            )
          );
          return; // Prevent concurrent execution
        }
  
        isProcessing = true; // Set the flag to indicate processing has started
        console.log(
          "Cron job triggered at:",
          moment().tz("Asia/Kolkata").format("YYYY-MM-DD HH:mm:ss")
        );
  
        const currentHour = moment().tz("Asia/Kolkata"); // Get the current time in IST
  
        // Check if it's after 5:10 PM
        // if (currentHour.isAfter(moment("17:10", "HH:mm"))) {
        //   console.log(chalk.blue("It's after business hours, no more emails will be sent today."));
        //   isProcessing = false; // Reset the flag if no emails will be sent
        //   return;
        // }
  
        try {
          const emailsToSend = await getUnsentEmails();
  
          if (emailsToSend.length === 0) {
            console.log(chalk.yellow("No unsent emails left to send."));
            return;
          }
  
          let count = 0;
          const intervalId = setInterval(async () => {
            if (count < emailsToSend.length) {
              const email = emailsToSend[count];
              try {
                // Double-check if the email is still unsent before sending
                const freshEmail = await Email.findById(email._id);
                if (!freshEmail || freshEmail.send === true || !email.email) {
                  console.log(
                    chalk.blue(
                      `Skipping email as it has already been sent or no email is defined: ${email.email}`
                    )
                  );
                  count++;
                  return;
                }
                
                // Send the email
                await sendEmail(email.email);
  
                // Update the email document's 'send' field to true after successful send
                await Email.updateOne(
                  { _id: email._id },
                  { $set: { send: true } }
                );
  
                count++; // Move this inside the try block to ensure it increments only after successful send
  
              } catch (error) {
                console.log(
                  chalk.red(`Failed to send email to: ${email.email}`),
                  error
                );
                // Optional: decide how to handle errors, such as retry or skipping
              }
            } else {
              clearInterval(intervalId); // Stop after sending all emails
              isProcessing = false; // Reset the flag
              const currentHour = moment().tz("Asia/Kolkata");
              if (currentHour.hour() === 17 && currentHour.minute() === 10) { // 5:10 PM
                transporter.close(); // Close the connection pool
                console.log(chalk.green("Transporter closed after all emails sent at 5:10 PM.")); // Log transporter closure
              }
            }
          }, 15000); // Send each email every 15 seconds
        } catch (error) {
          console.log(chalk.red("Error during email scheduling process"), error);
          isProcessing = false; // Reset the flag on error
        }
      },
      {
        timezone: "Asia/Kolkata",
      }
    );
  };

module.exports = scheduleEmails  