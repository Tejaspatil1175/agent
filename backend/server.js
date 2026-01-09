const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const mongoose = require('mongoose')

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agentpay')
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err))

const authRoutes = require('./routes/auth')
const walletRoutes = require('./routes/wallet')
const paywallRoutes = require('./routes/paywall')
const agentRoutes = require('./routes/agent')
const escrowRoutes = require('./routes/escrow')
const invoiceRoutes = require('./routes/invoice')

app.use('/api/auth', authRoutes)
app.use('/api/wallet', walletRoutes)
app.use('/api/paywall', paywallRoutes)
app.use('/api/agent', agentRoutes)
app.use('/api/escrow', escrowRoutes)
app.use('/api/invoice', invoiceRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'AgentPay API is running' })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
