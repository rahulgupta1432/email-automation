require("dotenv").config();

const restrictToPostman = (req, res, next) => {
  const userAgent = req.headers['user-agent'];
  const apiKey = req.headers['apikey']; // Assuming you're sending the API key in the 'x-api-key' header
  const validApiKey = process.env.API_KEY; // Replace with your actual API key

  // Check if the User-Agent contains 'PostmanRuntime' and if the API key is valid
  if (userAgent && userAgent.includes("PostmanRuntime") && apiKey === validApiKey) {
      next(); // Allow the request to proceed
  } else {
      return res.status(403).json({ message: "This API is restricted!" });
  }
};

module.exports = { restrictToPostman };
