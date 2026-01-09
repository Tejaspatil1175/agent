const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const Paywall = require('../models/Paywall')

router.post('/create', auth, async (req, res) => {
  try {
    const { title, description, price, contentUrl, walletAddress } = req.body

    const paywall = new Paywall({
      userId: req.userId,
      title,
      description,
      price,
      contentUrl,
      walletAddress
    })

    await paywall.save()
    res.status(201).json(paywall)
  } catch (error) {
    console.error('Error creating paywall:', error)
    res.status(500).json({ error: 'Failed to create paywall' })
  }
})

router.get('/all', auth, async (req, res) => {
  try {
    const paywalls = await Paywall.find({ userId: req.userId })
      .sort({ createdAt: -1 })
    res.json(paywalls)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch paywalls' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const paywall = await Paywall.findById(req.params.id)
    if (!paywall) {
      return res.status(404).json({ error: 'Paywall not found' })
    }
    res.json(paywall)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch paywall' })
  }
})

router.post('/:id/process', async (req, res) => {
  try {
    const { transactionHash } = req.body
    const paywall = await Paywall.findById(req.params.id)
    
    if (!paywall) {
      return res.status(404).json({ error: 'Paywall not found' })
    }

    paywall.purchases += 1
    await paywall.save()

    res.json({ 
      message: 'Payment processed successfully',
      contentUrl: paywall.contentUrl
    })
  } catch (error) {
    console.error('Error processing payment:', error)
    res.status(500).json({ error: 'Failed to process payment' })
  }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    const paywall = await Paywall.findOne({ 
      _id: req.params.id, 
      userId: req.userId 
    })
    
    if (!paywall) {
      return res.status(404).json({ error: 'Paywall not found or unauthorized' })
    }

    await Paywall.findByIdAndDelete(req.params.id)
    res.json({ message: 'Paywall deleted successfully' })
  } catch (error) {
    console.error('Error deleting paywall:', error)
    res.status(500).json({ error: 'Failed to delete paywall' })
  }
})

module.exports = router
