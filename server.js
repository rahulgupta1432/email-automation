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
const googleRoute = require('./route/googleRoute');
// const scrapeAllAgents = require('./controller/scrapperController')
const projectRoute = require('./route/projectRoute')
const cors=require('cors');




const app = express();
const PORT = process.env.PORT || 5000;
const OpenAI = require("openai");








const client = new OpenAI({
  apiKey: process.env.QWEN_API_KEY,
  baseURL: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1", // Qwen endpoint
});

// Simple route to test AI
app.get("/api/qwen", async (req, res) => {
  try {
    // Get user input from query parameter
    const userMessage = req.query.message || "Tell me about Mumbai";

    // Make API call to Qwen model
    const response = await client.chat.completions.create({
      model: "qwen-max", // or "qwen-turbo", "qwen-coder"
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: userMessage },
      ],
    });

    // Send response back
    res.json({
      success: true,
      message: userMessage,
      reply: response.choices[0].message.content,
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({
      success: false,
      error: err.message || "Something went wrong",
    });
  }
});



// const Flag = process.env.Flag == 'true';

connectDB();

app.use(express.json());
app.use(xss());
app.use(mongoSanitize());
app.use(cors());

// Start the email scheduler only on weekdays
// const isWeekday = moment().isoWeekday() < 6;

// if (isWeekday) {
//   scheduleEmails();
// } else {
//   console.log(chalk.blue("Today is a weekend, no emails will be sent."));
// }







// Add a route for the root URL
app.get("/", (req, res) => {
  res.send("Welcome to the Email Scheduler!"); // Simple response for root URL
});

// app.use('/api/v1/email',restrictToPostman,emailRoute)
app.use('/api/v1/email',emailRoute)
app.use('/api/v1/google', googleRoute);
app.use('/api/v1/project', projectRoute);



app.use((err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'Internal Server Error';

    res.status(err.statusCode).json({
        status: "failure",
        code: err.statusCode,
        message: err.message,
        data: []
    });
});

app.use((data, req, res, next) => {
    data.message = data.message || 'Fetch Successfully';
    data.data = data.data||[] ;

    res.status(data.statusCode).json({
        code: data.statusCode,
        message: data.message,
        data:data.data
    });
});





app.get("/rpsl", async (req, res) => {
  try {
    console.log(chalk.blue("Scraping RPSL data..."));
    const data = await scrapeRPSL();
    console.log(chalk.green("RPSL data scraped successfully."));
    res.json(data);
  } catch (err) {
    console.log(chalk.red("Error scraping RPSL data:"), err);
    res.status(500).send("Failed to fetch RPSL data");
  }
});

// Start the server
// app.listen(PORT, () => {
//   console.log(chalk.green(`Server is running on port ${PORT}`));
// });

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
const server = app.listen(PORT, () => {
  console.log(chalk.green(`Server is running on port ${PORT}`));
});

process.on("unhandledRejection", (err) => {
  console.error(chalk.red("Unhandled Rejection! Shutting down..."));
  console.error(err);

  server.close(() => {
    process.exit(1);
  });
});