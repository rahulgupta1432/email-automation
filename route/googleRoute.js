const express = require("express");
const { google } = require("googleapis");
const User = require("../model/userModel");
const router = express.Router();


const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

// ----------------------------------------------
// STEP 1: Redirect user to Google consent page
// ----------------------------------------------
router.get("/login", (req, res) => {
  const scopes = [
    "https://mail.google.com/",
    "https://www.googleapis.com/auth/gmail.send",
    "https://www.googleapis.com/auth/userinfo.email",
  ];

  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: scopes,
  });

  console.log("Redirecting to Google Consent URL:", url);
  res.redirect(url);

});

// ----------------------------------------------
// STEP 2: Handle callback from Google
// ----------------------------------------------
router.get("/callback", async (req, res) => {
  const code = req.query.code;
  console.log("Auth Code:", code);

  if (!code) return res.status(400).send("Missing authorization code.");

  try {
    const { tokens } = await oauth2Client.getToken(code);
    console.log("✅ Tokens received:", tokens);

    oauth2Client.setCredentials(tokens);

        const oauth2 = google.oauth2({ auth: oauth2Client, version: "v2" });
    const userInfo = await oauth2.userinfo.get();
    const email = userInfo.data.email;
    const name = userInfo.data.name;

    // Save user in DB (or update if already exists)
    const user = await User.findOneAndUpdate(
      { email },
      {
        name,
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
        token_expiry: tokens.expiry_date,
      },
      { upsert: true, new: true }
    );

    console.log("✅ User saved to DB:", user);

    if(user){
        res.redirect(`https://seajob.vercel.app+${user._id}`);
    }else{
      res.get("/login"); 
    }

    // Save tokens.refresh_token to MongoDB for user
        res.status(200).json({ message: 'Gmail Connected successfully',code:200 });
  } catch (error) {
    console.error("❌ OAuth callback error:", error);
    return res.status(500).json({ message: 'Failed to connect Gmail', error: error.message });
  }
});

module.exports = router;
