import express from 'express'
import { Product } from '../models/Product'
import { authMiddleware, adminMiddleware } from '../middleware/auth'

const router = express.Router()

// Get all products
router.get('/', async (req, res) => {
  try {
    const { category, subCategory, search } = req.query

    let query: any = {}

    if (category) {
      query.category = category
    }

    if (subCategory) {
      query.subCategory = subCategory
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ]
    }

    const products = await Product.find(query).sort({ createdAt: -1 })
    res.json(products)
  } catch (error: any) {
    console.error('Get products error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Get new arrivals
router.get('/new', async (req, res) => {
  try {
    const products = await Product.find({ isNew: true })
      .sort({ createdAt: -1 })
      .limit(6)
    res.json(products)
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Get hot selling items
router.get('/hot', async (req, res) => {
  try {
    const products = await Product.find({ isHot: true })
      .sort({ createdAt: -1 })
      .limit(6)
    res.json(products)
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json(product)
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Create product (admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (error: any) {
    console.error('Create product error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Update product (admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json(product)
  } catch (error: any) {
    console.error('Update product error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Delete product (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json({ message: 'Product deleted successfully' })
  } catch (error: any) {
    console.error('Delete product error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

export default router