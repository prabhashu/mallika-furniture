import express, { Request, Response } from 'express';
import Review from '../models/Review'; // Importing the model you just created

const router = express.Router();

// @route   GET /api/reviews/:productId
// @desc    Get all reviews for a specific product
// @access  Public
router.get('/:productId', async (req: Request, res: Response) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({ date: -1 });
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ success: false, message: 'Server Error fetching reviews' });
  }
});

// @route   POST /api/reviews
// @desc    Add a new review
// @access  Public (or Private if you add auth middleware later)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { productId, user, rating, comment } = req.body;

    // Basic Validation
    if (!productId || !user || !rating || !comment) {
      return res.status(400).json({ success: false, message: 'Please provide all fields' });
    }

    const newReview = new Review({
      productId,
      user,
      rating,
      comment,
      date: new Date()
    });

    const savedReview = await newReview.save();
    res.status(201).json(savedReview);
  } catch (error) {
    console.error('Error saving review:', error);
    res.status(500).json({ success: false, message: 'Server Error saving review' });
  }
});

export default router;