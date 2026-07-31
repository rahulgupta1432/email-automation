const mongoose = require('mongoose');

const ItfSchema = new mongoose.Schema({
  email: { type: String, required: true }, // explicitly define email,
  type: { type: String, default: "ITF" },
  send: { type: Boolean, default: false },
  
},{ strict: false,
  timestamps: true,
 });

// Create the model
const Itf = mongoose.model('Itf', ItfSchema);

// Export the model
module.exports = Itf;
