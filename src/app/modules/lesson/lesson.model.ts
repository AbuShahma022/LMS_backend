import { Schema, model, Types } from 'mongoose'

const lessonSchema = new Schema(
  {
    courseId: {
      type: Types.ObjectId,
      ref: 'course',
      required: true
    },

    title: {
      type: String,
      required: true
    },

    videoUrl: {
      type: String,
      required: true
    },

    duration: {
      type: Number, // in seconds
      required: true
    },

    order: {
      type: Number,
      default: 0
    },

    isPreview: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true, versionKey: false }
)

export const Lesson = model('lesson', lessonSchema)
