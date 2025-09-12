const mongoose = require('mongoose');

const rpslSchema = new mongoose.Schema({
},{ strict: false });

// Create the model
const Rpsl = mongoose.model('Rpsl', rpslSchema);

// Export the model
module.exports = Rpsl;
