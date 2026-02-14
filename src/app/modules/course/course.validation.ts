import { z } from 'zod'

const createCourseValidationSchema = z.object({
  body: z.object({
    title: z.string().min(5),
    description: z.string().min(10),
    price: z.number().min(0)
  })
})

export const CourseValidations = {
  createCourseValidationSchema
}
