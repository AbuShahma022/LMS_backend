import { Schema, model, Types } from 'mongoose'

const enrollmentSchema = new Schema(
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
    enrolledAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true, versionKey: false }
)

// prevent duplicate enroll
enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true })

export const Enrollment = model('enrollment', enrollmentSchema)
