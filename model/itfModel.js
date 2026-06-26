const mongoose = require('mongoose');

const ItfSchema = new mongoose.Schema({
  email: { type: String, required: true }, // explicitly define email,
  type: { type: String, default: "ITF" }
},{ strict: false });

// Create the model
const Itf = mongoose.model('Itf', ItfSchema);

// Export the model
module.exports = Itf;
