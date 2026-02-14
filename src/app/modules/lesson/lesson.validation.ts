import { z } from 'zod'

const createLessonValidationSchema = z.object({
  body: z.object({
    courseId: z.string(),
    title: z.string().min(3),
    videoUrl: z.string().url(),
    duration: z.number().min(1),
    order: z.number().optional(),
    isPreview: z.boolean().optional()
  })
})

export const LessonValidations = {
  createLessonValidationSchema
}
