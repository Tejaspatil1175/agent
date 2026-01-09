const mongoose = require('mongoose')

const agentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  walletAddress: {
    type: String,
    required: true
  },
  spendingLimit: {
    type: Number,
    required: true
  },
  rules: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  transactionCount: {
    type: Number,
    default: 0
  },
  totalSpent: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model('Agent', agentSchema)
