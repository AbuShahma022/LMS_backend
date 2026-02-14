import { Schema, model, Types } from 'mongoose'

const teacherSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    bio: {
      type: String,
      required: true
    },
    expertise: {
      type: [String],
      required: true
    },
    experience: {
      type: Number,
      required: true
    },
    qualification: {
      type: String,
      required: true
    },
    isApproved: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true, versionKey: false }
)

export const Teacher = model('teacher', teacherSchema)
