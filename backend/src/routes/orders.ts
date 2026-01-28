import express from 'express'
import { Order } from '../models/Order'
import { User } from '../models/User' // ✅ Import User to update subscription
import { authMiddleware, adminMiddleware } from '../middleware/auth'

const router = express.Router()

// ✅ HELPER: Auto-Activate Membership
// Checks if the order is paid and contains a membership item
const activateMembershipIfEligible = async (order: any) => {
  try {
    // Check if order is considered "paid" or "delivered"
    const isPaid = 
      order.paymentStatus === 'Confirmed' || 
      order.paymentStatus === 'Paid' || 
      order.status === 'Delivered' || 
      order.status === 'Completed' ||
      order.status === 'Processing'; // WhatsApp orders move to 'Processing' on payment confirm

    if (!isPaid) return;

    // Check if the order contains a Membership item
    const hasMembership = order.items.some((item: any) => 
      item.category === 'Membership' || 
      item.name.toLowerCase().includes('membership') ||
      (item.id && item.id.includes('MEMBERSHIP'))
    );

    if (hasMembership) {
      console.log(`💎 Membership detected in Order ${order._id}. Activating user...`);
      
      const user = await User.findOne({ email: order.email });
      
      if (user) {
        const now = new Date();
        const nextMonth = new Date();
        nextMonth.setDate(now.getDate() + 30); // 30 Day Subscription

        user.subscription = {
          isElite: true,
          plan: 'monthly',
          startDate: now,
          nextBillingDate: nextMonth,
          status: 'active'
        };

        await user.save();
        console.log(`✅ User ${user.email} subscription ACTIVATED successfully.`);
      } else {
        console.log(`⚠️ User ${order.email} not found. Skipping activation.`);
      }
    }
  } catch (error) {
    console.error('Error activating membership from order:', error);
  }
};

// Get all orders (admin gets all, users get their own)
router.get('/', authMiddleware, async (req: any, res) => {
  try {
    const user = await User.findById(req.userId)

    let orders

    if (user?.isAdmin) {
      // Admin gets all orders
      orders = await Order.find().sort({ createdAt: -1 })
    } else {
      // Users get their own orders
      orders = await Order.find({ email: user?.email }).sort({ createdAt: -1 })
    }

    res.json(orders)
  } catch (error: any) {
    console.error('Get orders error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Get single order
router.get('/:id', authMiddleware, async (req: any, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // Check if user owns this order or is admin
    const user = await User.findById(req.userId)

    if (!user?.isAdmin && order.email !== user?.email) {
      return res.status(403).json({ message: 'Access denied' })
    }

    res.json(order)
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Create order
router.post('/', async (req, res) => {
  try {
    // Generate order ID
    const orderId = `ORD-${Math.floor(Math.random() * 10000)}`

    const order = await Order.create({
      ...req.body,
      orderId,
    })

    res.status(201).json(order)
  } catch (error: any) {
    console.error('Create order error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Update order status (admin only)
router.put('/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // ✅ NEW: Check and Activate Membership if Status changed to success
    await activateMembershipIfEligible(order);

    res.json(order)
  } catch (error: any) {
    console.error('Update order status error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

// Confirm payment (admin only)
router.put('/:id/payment', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        paymentStatus: 'Confirmed',
        status: 'Processing',
      },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // ✅ NEW: Check and Activate Membership immediately on Payment Confirm
    await activateMembershipIfEligible(order);

    res.json(order)
  } catch (error: any) {
    console.error('Confirm payment error:', error)
    res.status(500).json({ message: error.message || 'Server error' })
  }
})

export default router