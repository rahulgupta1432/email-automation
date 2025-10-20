const cron = require("node-cron");
const chalk = require("chalk");
const moment = require("moment-timezone");
const User = require("../model/userModel");
const RPSL = require("../model/RpslModel");
const { sendEmailDynamic } = require("../config/gmailConfigDynamic");

let isProcessing = false;

const cleanEmail = (email) => email.replace(/['"]/g, "").trim();

const scheduleEmailsDynamic = () => {
  console.log("Starting dynamic email scheduling...");

  cron.schedule(
    "0 9-12,15-17 * * 1-5",
    async () => {
      if (isProcessing) {
        console.log(chalk.yellow("Email processing already in progress. Skipping."));
        return;
      }

      isProcessing = true;
      console.log("Cron triggered:", moment().tz("Asia/Kolkata").format("YYYY-MM-DD HH:mm:ss"));

      try {
        const users = await User.find({ refresh_token: { $exists: true } });

        for (const user of users) {
          const userEmail = cleanEmail(user.email);

          const emailsToSend = await RPSL.find({ send: false, email: { $exists: true, $ne: "" } });

          for (const rpsl of emailsToSend) {
            const recipientEmail = cleanEmail(rpsl.email);

            try {
              await sendEmailDynamic({ ...user, email: userEmail }, recipientEmail);

              await RPSL.updateOne({ _id: rpsl._id }, { send: true });

              await new Promise((resolve) => setTimeout(resolve, 15000)); // 15 sec delay
            } catch (err) {
              console.log(chalk.red(`❌ Failed for ${recipientEmail}`));
            }
          }
        }
      } catch (err) {
        console.log(chalk.red("Error in scheduler", err));
      } finally {
        isProcessing = false;
      }
    },
    { timezone: "Asia/Kolkata" }
  );
};

module.exports = scheduleEmailsDynamic;
