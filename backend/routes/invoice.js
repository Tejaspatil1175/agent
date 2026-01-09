const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const Invoice = require('../models/Invoice')

router.post('/create', auth, async (req, res) => {
  try {
    const { invoiceNumber, client, clientEmail, amount, description, walletAddress, dueDate } = req.body

    const existingInvoice = await Invoice.findOne({ invoiceNumber })
    if (existingInvoice) {
      return res.status(400).json({ error: 'Invoice number already exists' })
    }

    const invoice = new Invoice({
      userId: req.userId,
      invoiceNumber,
      client,
      clientEmail,
      amount,
      description,
      walletAddress,
      dueDate
    })

    await invoice.save()
    res.status(201).json(invoice)
  } catch (error) {
    console.error('Error creating invoice:', error)
    res.status(500).json({ error: 'Failed to create invoice' })
  }
})

router.get('/all', auth, async (req, res) => {
  try {
    const invoices = await Invoice.find({ userId: req.userId })
      .sort({ createdAt: -1 })
    res.json(invoices)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch invoices' })
  }
})

router.get('/:id', auth, async (req, res) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, userId: req.userId })
    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' })
    }
    res.json(invoice)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch invoice' })
  }
})

router.post('/:id/mark-paid', auth, async (req, res) => {
  try {
    const { transactionHash } = req.body
    const invoice = await Invoice.findOne({ _id: req.params.id, userId: req.userId })
    
    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' })
    }

    if (invoice.status === 'paid') {
      return res.status(400).json({ error: 'Invoice is already paid' })
    }

    invoice.status = 'paid'
    invoice.paidAt = new Date()
    if (transactionHash) {
      invoice.transactionHash = transactionHash
    }
    await invoice.save()

    res.json({ 
      message: 'Invoice marked as paid',
      invoice
    })
  } catch (error) {
    console.error('Error marking invoice as paid:', error)
    res.status(500).json({ error: 'Failed to update invoice' })
  }
})

module.exports = router
