const mongoose = require("mongoose");

const requestMessageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  name:{
    type: String,
    required: true,
  },
  email:{
    type: String,
    required: true
  },
  phone:{
    type: String,
    required: true
  },
  subject:{
    type: String,
    required: true
  },
  message:{
    type: String,
    required: true
  },    
  status: {
    type: String,
    enum: ["resolved", "pending", "rejected"],
  },
},{
    timestamps: true, // add createdAt & updatedAt
});

// Create the model
const RequestMessage = mongoose.model("RequestMessage", requestMessageSchema);

// Export the model
module.exports = RequestMessage;