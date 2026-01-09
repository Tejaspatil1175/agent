const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const Escrow = require('../models/Escrow')

router.post('/create', auth, async (req, res) => {
  try {
    const { title, description, amount, sender, recipient, conditions } = req.body

    const escrow = new Escrow({
      userId: req.userId,
      title,
      description,
      amount,
      sender,
      recipient,
      conditions
    })

    await escrow.save()
    res.status(201).json(escrow)
  } catch (error) {
    console.error('Error creating escrow:', error)
    res.status(500).json({ error: 'Failed to create escrow' })
  }
})

router.get('/all', auth, async (req, res) => {
  try {
    const escrows = await Escrow.find({ userId: req.userId })
      .sort({ createdAt: -1 })
    res.json(escrows)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch escrows' })
  }
})

router.get('/:id', auth, async (req, res) => {
  try {
    const escrow = await Escrow.findOne({ _id: req.params.id, userId: req.userId })
    if (!escrow) {
      return res.status(404).json({ error: 'Escrow not found' })
    }
    res.json(escrow)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch escrow' })
  }
})

router.post('/:id/release', auth, async (req, res) => {
  try {
    const escrow = await Escrow.findOne({ _id: req.params.id, userId: req.userId })
    
    if (!escrow) {
      return res.status(404).json({ error: 'Escrow not found' })
    }

    if (escrow.status !== 'active') {
      return res.status(400).json({ error: 'Escrow is not active' })
    }

    escrow.status = 'released'
    escrow.completedAt = new Date()
    await escrow.save()

    res.json({ 
      message: 'Funds released successfully',
      escrow
    })
  } catch (error) {
    console.error('Error releasing funds:', error)
    res.status(500).json({ error: 'Failed to release funds' })
  }
})

router.post('/:id/refund', auth, async (req, res) => {
  try {
    const escrow = await Escrow.findOne({ _id: req.params.id, userId: req.userId })
    
    if (!escrow) {
      return res.status(404).json({ error: 'Escrow not found' })
    }

    if (escrow.status !== 'active') {
      return res.status(400).json({ error: 'Escrow is not active' })
    }

    escrow.status = 'refunded'
    escrow.completedAt = new Date()
    await escrow.save()

    res.json({ 
      message: 'Funds refunded successfully',
      escrow
    })
  } catch (error) {
    console.error('Error refunding:', error)
    res.status(500).json({ error: 'Failed to refund' })
  }
})

module.exports = router
