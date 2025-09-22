const express = require("express");
const moment = require("moment-timezone");
const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');
require("dotenv").config();
const chalk = require("chalk");
const connectDB = require("./config/db");
const emailRoute = require('./route/emailRoute')
const scheduleEmails = require('./utilis/scheduleEmails')
// const { restrictToPostman } = require('./middleware/authMiddleware');
const { scrapeRPSL } = require("./temp"); // export function from scraper.js


const app = express();
const PORT = process.env.PORT || 5000;

const Flag = process.env.Flag === 'true';

connectDB();

app.use(express.json());
app.use(xss());
app.use(mongoSanitize());

// Start the email scheduler only on weekdays
const isWeekday = moment().isoWeekday() < 6;

if (isWeekday) {
  scheduleEmails();
} else {
  console.log(chalk.blue("Today is a weekend, no emails will be sent."));
}

// Add a route for the root URL
app.get("/", (req, res) => {
  res.send("Welcome to the Email Scheduler!"); // Simple response for root URL
});

// app.use('/api/v1/email',restrictToPostman,emailRoute)
app.use('/api/v1/email',emailRoute)




app.get("/rpsl", async (req, res) => {
  try {
    console.log(chalk.blue("Scraping RPSL data..."));
    const data = await scrapeRPSL();
    console.log(chalk.green("RPSL data scraped successfully."));
    res.json(data);
  } catch (err) {
    res.status(500).send("Failed to fetch RPSL data");
  }
});

// Start the server
if (Flag) {
  var server = app.listen(PORT, () => {
    console.log(chalk.green(`Server is running on port ${PORT}`));
  });
} else {
  console.log(chalk.red("Server is disabled by Flag = false. Not starting the server."));
}

app.all('*', (req, res, next) => {
   return res.status(404).json({
    status: "fail",
    message: `Can't find ${req.originalUrl} on this server!`,
  });
});

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error(chalk.red("Uncaught Exception! Shutting down..."));
  console.error(err);
  process.exit(1); // Exit the process with failure
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error(chalk.red("Unhandled Rejection! Shutting down..."));
  console.error(err);
  server.close(() => {
    process.exit(1); // Exit the process with failure
  });
});

