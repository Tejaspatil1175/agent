const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const User = require('../models/User')

router.post('/connect', auth, async (req, res) => {
  try {
    const { address } = req.body

    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    user.walletAddress = address
    await user.save()

    res.json({ 
      message: 'Wallet connected successfully',
      walletAddress: address
    })
  } catch (error) {
    console.error('Wallet connection error:', error)
    res.status(500).json({ error: 'Failed to connect wallet' })
  }
})

router.get('/balance/:address', auth, async (req, res) => {
  try {
    const { address } = req.params
    res.json({ 
      address,
      balance: '0'
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch balance' })
  }
})

router.get('/transactions/:address', auth, async (req, res) => {
  try {
    const { address } = req.params
    res.json({ 
      transactions: []
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' })
  }
})

module.exports = router
