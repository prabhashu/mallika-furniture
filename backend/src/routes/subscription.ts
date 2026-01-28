import express, { Request, Response } from 'express';
// ✅ FIX: Added { } because User is a named export
import { User } from '../models/User'; 

const router = express.Router();

// ✅ SUBSCRIBE ENDPOINT (Simulates Payment Success)
router.post('/subscribe', async (req: Request, res: Response) => {
  try {
    const { userId } = req.body; // Sent from frontend

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Calculate Dates
    const now = new Date();
    const nextMonth = new Date();
    nextMonth.setDate(now.getDate() + 30); // Renew in 30 days

    // Update User
    user.subscription = {
      isElite: true,
      plan: 'monthly',
      startDate: now,
      nextBillingDate: nextMonth,
      status: 'active'
    };

    await user.save();

    res.json({ success: true, message: 'Elite Membership Activated!', subscription: user.subscription });
  } catch (error) {
    console.error(error); // Helpful for debugging
    res.status(500).json({ message: 'Server error subscribing' });
  }
});

// ✅ CANCEL ENDPOINT
router.post('/cancel', async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // We don't remove 'isElite' immediately. We just stop renewal.
    user.subscription.status = 'cancelled';
    
    // NOTE: They stay 'isElite' until the 'nextBillingDate' expires.

    await user.save();

    res.json({ success: true, message: 'Subscription cancelled.', subscription: user.subscription });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error cancelling' });
  }
});

// ✅ GET STATUS ENDPOINT
router.get('/status/:userId', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.subscription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching status' });
  }
});

export default router;