import mongoose, { Document, Schema } from 'mongoose'

interface OrderItem {
  productId: mongoose.Types.ObjectId
  name: string
  price: number
  quantity: number
  image: string
}

export interface IOrder extends Document {
  orderId: string
  userId?: mongoose.Types.ObjectId
  customerName: string
  email: string
  phone: string
  address: string
  city: string
  district: string
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  total: number
  status: 'Payment Pending' | 'Processing' | 'Preparing Order' | 'Ready for Pickup' | 'Out for Delivery' | 'Delivered' | 'Cancelled'
  paymentMethod: 'payhere' | 'whatsapp'
  paymentStatus: 'Pending' | 'Confirmed'
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const orderSchema = new Schema<IOrder>(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
    },
    district: {
      type: String,
      required: [true, 'District is required'],
    },
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
        },
        name: String,
        price: Number,
        quantity: Number,
        image: String,
      },
    ],
    subtotal: {
      type: Number,
      required: true,
    },
    deliveryFee: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: [
        'Payment Pending',
        'Processing',
        'Preparing Order',
        'Ready for Pickup',
        'Out for Delivery',
        'Delivered',
        'Cancelled',
      ],
      default: 'Payment Pending',
    },
    paymentMethod: {
      type: String,
      enum: ['payhere', 'whatsapp'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Confirmed'],
      default: 'Pending',
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

// Index for faster queries
orderSchema.index({ email: 1, createdAt: -1 })
orderSchema.index({ userId: 1, createdAt: -1 })
orderSchema.index({ status: 1 })

export const Order = mongoose.model<IOrder>('Order', orderSchema)