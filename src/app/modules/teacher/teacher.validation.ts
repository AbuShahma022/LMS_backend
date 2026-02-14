import { z } from 'zod'

const applyTeacherValidationSchema = z.object({
  body: z.object({
    bio: z.string().min(10, 'Bio is required'),
    expertise: z.array(z.string()).min(1, 'At least one expertise required'),
    experience: z.number().min(0),
    qualification: z.string().min(2)
  })
})

export const TeacherValidations = {
  applyTeacherValidationSchema
}
