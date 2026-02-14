import express from 'express'
import { TeacherControllers } from './teacher.controller'
import { TeacherValidations } from './teacher.validation'
import validateZodSchema from '../../middleware/validateZodSchemaRequest'
import { auth } from '../../middleware/auth'

const router = express.Router()
router.post(
  '/',
  auth(), // ✅ checks user is logged in (JWT required)
  validateZodSchema(TeacherValidations.applyTeacherValidationSchema), // ✅ validates body
  TeacherControllers.applyTeacher // ✅ business logic
)

export const TeacherRoutes = router
