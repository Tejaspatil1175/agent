const mongoose = require('mongoose')

const escrowSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  sender: {
    type: String,
    required: true
  },
  recipient: {
    type: String,
    required: true
  },
  conditions: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'released', 'refunded'],
    default: 'active'
  },
  transactionHash: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date
})

module.exports = mongoose.model('Escrow', escrowSchema)
