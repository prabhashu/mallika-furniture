import express from 'express'
import { Settings } from '../models/Settings'
import { authMiddleware, adminMiddleware } from '../middleware/auth'

const router = express.Router()

// Get settings
router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne()

    if (!settings) {
      settings = await Settings.create({})
    }

    res.json(settings)
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Update delivery rate (admin only)
router.put('/delivery', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { deliveryRate } = req.body

    let settings = await Settings.findOne()

    if (!settings) {
      settings = await Settings.create({ deliveryRate })
    } else {
      settings.deliveryRate = deliveryRate
      await settings.save()
    }

    res.json(settings)
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Update featured deal (admin only)
router.put('/featured', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { featuredDealId } = req.body

    let settings = await Settings.findOne()

    if (!settings) {
      settings = await Settings.create({ featuredDealId })
    } else {
      settings.featuredDealId = featuredDealId
      await settings.save()
    }

    res.json(settings)
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

export default router