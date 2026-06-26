const mongoose = require('mongoose');

// Define the schema
const emailSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'rpsl',
    required: true,
  },
  itfId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'itf',
  },
  status: {
    type: String,
    enum: ['pending', 'sent', 'failed'],
    default: 'pending',
  },
  send: {
    type: Boolean,
    default: false,
  },
  retryCount: {
    type: Number,
    default: 0
  },
  // ❌ Last error store (debugging ke liye)
    lastError: {
      type: String,
      default: null,
    },

    // 📅 Last attempt kab hua
    lastAttemptAt: {
      type: Date,
      default: null,
    },

    // 📅 Actually kab send hua
    sentAt: {
      type: Date,
      default: null,
    },
},
  {
    strict: false, // allow any field dynamically
    timestamps: true, // add createdAt & updatedAt
  });
// 🔥 UNIQUE COMBINATION (MOST IMPORTANT)
// Ek user ek company ko sirf ek baar mail bheje
emailSchema.index({ userId: 1, companyId: 1 }, { unique: true });


// 🔥 FAST QUERY INDEX (performance boost)
emailSchema.index({ userId: 1, status: 1 });
emailSchema.index({ createdAt: 1 });


// Create model
const Email = mongoose.model("Email", emailSchema);

module.exports = Email;