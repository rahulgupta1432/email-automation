const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  firstName: String,
  lastName: String,
  email: { type: String, required: true, unique: true },
    phone: String,
  address: String,

  indos: String,
  passport: String,
  passportExpiry: String,

  cdc: String,
  cdcExpiry: String,

  sid: String,
  sidExpiry: String,

  gprYear: String,
  gprLocation: String,
  gprCertNo: String,
  gprIssueDate: String,

  basicSafetyCertNo: String,
  basicSafetyDate: String,
  basicSafetyLocation: String,

  stsdsdCertNo: String,
  stsdsdDate: String,
  stsdsdLocation: String,

  yellowFeverDate: String,
  covidStatus: String,

  hscYear: String,
  hscPercent: String,
  college: String,
  rank:String,
  resumePath: String,
  password: String,
  role:String,
  access_token: String,
  refresh_token: String,
  token_expiry: Date,
  tokenVersion: {
    type: Number,
    default: 0,
  },
});

const User = mongoose.model('User', userSchema);

// Export the model
module.exports = User;