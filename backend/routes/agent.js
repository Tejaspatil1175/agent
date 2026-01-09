const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const Agent = require('../models/Agent')

router.post('/create', auth, async (req, res) => {
  try {
    const { name, description, walletAddress, spendingLimit, rules } = req.body

    const agent = new Agent({
      userId: req.userId,
      name,
      description,
      walletAddress,
      spendingLimit,
      rules
    })

    await agent.save()
    res.status(201).json(agent)
  } catch (error) {
    console.error('Error creating agent:', error)
    res.status(500).json({ error: 'Failed to create agent' })
  }
})

router.get('/all', auth, async (req, res) => {
  try {
    const agents = await Agent.find({ userId: req.userId })
      .sort({ createdAt: -1 })
    res.json(agents)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch agents' })
  }
})

router.get('/:id', auth, async (req, res) => {
  try {
    const agent = await Agent.findOne({ _id: req.params.id, userId: req.userId })
    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' })
    }
    res.json(agent)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch agent' })
  }
})

router.post('/:id/execute', auth, async (req, res) => {
  try {
    const { amount, recipient, reason } = req.body
    const agent = await Agent.findOne({ _id: req.params.id, userId: req.userId })
    
    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' })
    }

    if (!agent.isActive) {
      return res.status(400).json({ error: 'Agent is not active' })
    }

    if (amount > agent.spendingLimit) {
      return res.status(400).json({ error: 'Amount exceeds spending limit' })
    }

    agent.transactionCount += 1
    agent.totalSpent += amount
    await agent.save()

    res.json({ 
      message: 'Payment executed successfully',
      agent
    })
  } catch (error) {
    console.error('Error executing payment:', error)
    res.status(500).json({ error: 'Failed to execute payment' })
  }
})

router.get('/:id/logs', auth, async (req, res) => {
  try {
    res.json({ logs: [] })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch logs' })
  }
})

module.exports = router
