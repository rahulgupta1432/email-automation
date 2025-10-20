const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: { type: String, required: true, unique: true },
  role:String,
  access_token: String,
  refresh_token: String,
  token_expiry: Date,
});

const User = mongoose.model('User', userSchema);

// Export the model
module.exports = User;