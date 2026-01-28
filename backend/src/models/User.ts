import mongoose, { Document, Schema } from 'mongoose'
import bcrypt from 'bcryptjs'

export interface IUser extends Document {
  email: string
  password: string
  name?: string
  phone?: string
  isAdmin: boolean
  
  // ✅ NEW: Detailed Subscription Object
  subscription: {
    isElite: boolean;
    plan: 'monthly' | 'none';
    startDate: Date | null;
    nextBillingDate: Date | null;
    status: 'active' | 'cancelled' | 'expired';
  };

  createdAt: Date
  updatedAt: Date
  comparePassword(candidatePassword: string): Promise<boolean>
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
    name: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    
    // ✅ NEW: Subscription Schema
    // This replaces the old simple 'isMember' field to support cancellations & renewals
    subscription: {
      isElite: { 
        type: Boolean, 
        default: false 
      },
      plan: { 
        type: String, 
        enum: ['monthly', 'none'], 
        default: 'none' 
      },
      startDate: { 
        type: Date, 
        default: null 
      },
      nextBillingDate: { 
        type: Date, 
        default: null 
      },
      status: { 
        type: String, 
        enum: ['active', 'cancelled', 'expired'], 
        default: 'expired' 
      }
    }
  },
  {
    timestamps: true,
  }
)

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return
  
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

// Method to compare passwords
userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password)
}

export const User = mongoose.model<IUser>('User', userSchema)