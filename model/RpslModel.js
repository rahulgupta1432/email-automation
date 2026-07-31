const mongoose = require('mongoose');

const rpslSchema = new mongoose.Schema({
  email: { type: String, required: true }, // explicitly define email
  send:{
    type:Boolean,
    default:false
  }
},{ strict: false });

// Create the model
const Rpsl = mongoose.model('Rpsl', rpslSchema);

// Export the model
module.exports = Rpsl;
