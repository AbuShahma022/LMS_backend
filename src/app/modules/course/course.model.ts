import { Schema, model, Types } from 'mongoose'

const courseSchema = new Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },

    teacherId: {
      type: Types.ObjectId,
      ref: 'teacher', // 👈 IMPORTANT
      required: true
    },

    isPublished: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true , versionKey: false }
)

export const Course = model('course', courseSchema)
