import express from 'express'
import { CourseControllers } from './course.controller'
import { CourseValidations } from './course.validation'
import validateZodSchema from '../../middleware/validateZodSchemaRequest'
import { auth } from '../../middleware/auth'

const router = express.Router()

router.post(
  '/',
  auth(), // 🔐 must be logged in
  validateZodSchema(CourseValidations.createCourseValidationSchema),
  CourseControllers.createCourse
)
router.get(
  '/byOwner',
  auth(), // must be logged in
  CourseControllers.getCoursesbyowner
)

router.get('/', CourseControllers.getAllCourses)

router.get('/:id', CourseControllers.getSingleCourse)

router.patch(
  '/:id',
  auth(),
  validateZodSchema(CourseValidations.createCourseValidationSchema.partial()),
  CourseControllers.updateCourse
)

router.delete(
  '/:id',
  auth(),
  CourseControllers.deleteCourse
)

router.patch(
  '/:id/publish',
  auth(),
  CourseControllers.togglePublishCourse
)



export const CourseRoutes = router
