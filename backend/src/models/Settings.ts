import mongoose, { Document, Schema } from 'mongoose'

export interface ISettings extends Document {
  deliveryRate: number
  featuredDealId?: string
  updatedAt: Date
}

const settingsSchema = new Schema<ISettings>(
  {
    deliveryRate: {
      type: Number,
      default: 80,
    },
    featuredDealId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

export const Settings = mongoose.model<ISettings>('Settings', settingsSchema)