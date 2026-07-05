const mongoose = require("mongoose");

const paymentDetailSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  utr:{
    type: String,
    unique: true,
    required: true,
  },
  amount:{
    type: Number,
    required: true
  },
  imagePath: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["success", "pending", "failed"]
  },
},{
    timestamps: true, // add createdAt & updatedAt
});

// Create the model
const PaymentDetail = mongoose.model("PaymentDetail", paymentDetailSchema);

// Export the model
module.exports = PaymentDetail;