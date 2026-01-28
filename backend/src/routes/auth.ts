import express from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/User'
import { authMiddleware } from '../middleware/auth'

const router = express.Router()

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    // Check if user exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // Create user
    const user = await User.create({
      email,
      password,
      name,
      // Subscription defaults are handled by the Mongoose Schema
    })

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
      expiresIn: '7d',
    })

    res.status(201).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        isAdmin: user.isAdmin,
        subscription: user.subscription, // ✅ FIX: Use new subscription object
      },
    })
  } catch (error: any) {
    console.error('Register error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
      expiresIn: '7d',
    })

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        isAdmin: user.isAdmin,
        subscription: user.subscription, // ✅ FIX: Use new subscription object
      },
    })
  } catch (error: any) {
    console.error('Login error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Admin Login
router.post('/admin-login', async (req, res) => {
  try {
    const { username, password } = req.body

    // Check against environment variables
    if (
      username === 'admin' &&
      password === process.env.ADMIN_PASSWORD
    ) {
      // Find or create admin user
      let adminUser = await User.findOne({ email: process.env.ADMIN_EMAIL })

      if (!adminUser) {
        adminUser = await User.create({
          email: process.env.ADMIN_EMAIL!,
          password: process.env.ADMIN_PASSWORD!,
          name: 'Administrator',
          isAdmin: true,
          // ✅ FIX: Initialize admin with Elite subscription
          subscription: {
            isElite: true,
            plan: 'monthly',
            status: 'active',
            startDate: new Date(),
            nextBillingDate: new Date(new Date().setFullYear(new Date().getFullYear() + 10)) // Long expiry
          }
        })
      }

      const token = jwt.sign(
        { userId: adminUser._id },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }
      )

      return res.json({
        token,
        user: {
          id: adminUser._id,
          email: adminUser.email,
          name: adminUser.name,
          isAdmin: adminUser.isAdmin,
          subscription: adminUser.subscription, // ✅ FIX: Use new subscription object
        },
      })
    }

    res.status(401).json({ message: 'Invalid admin credentials' })
  } catch (error: any) {
    console.error('Admin login error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Get current user
router.get('/me', authMiddleware, async (req: any, res) => {
  try {
    const user = await User.findById(req.userId).select('-password')
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json(user)
  } catch (error: any) {
    console.error('Get user error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Update profile
router.put('/profile', authMiddleware, async (req: any, res) => {
  try {
    const { name, phone, email } = req.body

    const user = await User.findByIdAndUpdate(
      req.userId,
      { name, phone, email },
      { new: true, runValidators: true }
    ).select('-password')

    res.json(user)
  } catch (error: any) {
    console.error('Update profile error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Change password
router.put('/password', authMiddleware, async (req: any, res) => {
  try {
    const { currentPassword, newPassword } = req.body

    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Verify current password
    const isMatch = await user.comparePassword(currentPassword)
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' })
    }

    // Update password
    user.password = newPassword
    await user.save()

    res.json({ message: 'Password updated successfully' })
  } catch (error: any) {
    console.error('Change password error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Activate membership (Old Legacy Route - Updated to use new Schema)
router.post('/membership', authMiddleware, async (req: any, res) => {
  try {
    const expiryDate = new Date()
    expiryDate.setDate(expiryDate.getDate() + 30) // Default to 30 days

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        // ✅ FIX: Update the subscription object instead of flat fields
        subscription: {
            isElite: true,
            plan: 'monthly',
            status: 'active',
            startDate: new Date(),
            nextBillingDate: expiryDate
        }
      },
      { new: true }
    ).select('-password')

    res.json(user)
  } catch (error: any) {
    console.error('Activate membership error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

export default router