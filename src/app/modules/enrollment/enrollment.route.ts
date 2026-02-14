import express from 'express'
import { EnrollmentControllers } from './enrollment.controller'
import { auth } from '../../middleware/auth'

const router = express.Router()

router.post(
  '/:courseId',
  auth(), 
  EnrollmentControllers.enrollCourse
)

router.get(
  '/my_enrollment',
  auth(),
  EnrollmentControllers.getMyEnrolledCourses
)


export const EnrollmentRoutes = router
