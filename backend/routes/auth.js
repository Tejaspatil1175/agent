const express = require('express')
const router = express.Router()
const axios = require('axios')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')

router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body

    const response = await axios.get(
      `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${credential}`
    )

    const { id, email, name, picture } = response.data

    let user = await User.findOne({ googleId: id })

    if (!user) {
      user = new User({
        googleId: id,
        email,
        name,
        picture
      })
      await user.save()
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        picture: user.picture
      }
    })
  } catch (error) {
    console.error('Auth error:', error)
    res.status(500).json({ error: 'Authentication failed' })
  }
})

router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-__v')
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' })
  }
})

module.exports = router
