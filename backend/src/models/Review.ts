import mongoose, { Document, Schema } from 'mongoose';

// 1. Create an Interface representing a document in MongoDB
export interface IReview extends Document {
  productId: string;
  user: string;
  rating: number;
  comment: string;
  date: Date;
}

// 2. Create a Schema corresponding to the document interface
const reviewSchema: Schema = new Schema({
  productId: {
    type: String,
    required: true,
    index: true // Helps search reviews faster
  },
  user: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// 3. Create and Export the Model
export default mongoose.model<IReview>('Review', reviewSchema);