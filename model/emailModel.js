const mongoose = require('mongoose');

// Define the schema
const emailSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/\S+@\S+\.\S+/, 'Please enter a valid email address'],
  },
  send: {
    type: Boolean,
    default: false,
  }
},{
    timestamps:true
});

// Create the model
const Email = mongoose.model('Email', emailSchema);

// Export the model
module.exports = Email;
