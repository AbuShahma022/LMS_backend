import express from 'express'
import { LessonControllers } from './lesson.controller'
import { LessonValidations } from './lesson.validation'
import validateZodSchema from '../../middleware/validateZodSchemaRequest'
import { auth } from '../../middleware/auth'

const router = express.Router()

router.post(
  '/',
  auth(),
  validateZodSchema(LessonValidations.createLessonValidationSchema),
  LessonControllers.createLesson
)

router.get(
  '/course/:courseId',
  auth(),
  LessonControllers.getLessonsByCourse
)

export const LessonRoutes = router
