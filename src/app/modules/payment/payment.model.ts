import { Schema, model, Types } from 'mongoose'

const paymentSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: 'User',
      required: true
    },

    courseId: {
      type: Types.ObjectId,
      ref: 'course',
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    currency: {
      type: String,
      default: 'USD'
    },

    provider: {
      type: String,
      enum: ['stripe', 'sslcommerz', 'razorpay'],
      required: true
    },

    status: {
      type: String,
      enum: ['pending', 'success', 'failed'],
      default: 'pending'
    },

    transactionId: {
      type: String
    },

    paymentIntentId: {
      type: String // for Stripe
    }
  },
  { timestamps: true }
)

export const Payment = model('payment', paymentSchema)
