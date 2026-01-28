import mongoose, { Document, Schema } from 'mongoose'

export interface IProduct extends Document {
  name: string
  price: number
  category: string
  subCategory?: string
  description: string
  image: string
  stock: number
  isNewArrival: boolean // CHANGED: Renamed from isNew to isNewArrival
  isHot: boolean
  createdAt: Date
  updatedAt: Date
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Furniture', 'Electronics'],
    },
    subCategory: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    // CHANGED: Renamed key to isNewArrival to fix TS2353 error
    isNewArrival: {
      type: Boolean,
      default: false,
    },
    isHot: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

// Index for faster queries
productSchema.index({ category: 1, subCategory: 1 })
// CHANGED: Updated index to match new field name
productSchema.index({ isNewArrival: 1, isHot: 1 })

export const Product = mongoose.model<IProduct>('Product', productSchema)