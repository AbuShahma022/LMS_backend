import httpStatus from 'http-status'
import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { EnrollmentServices } from './enrollment.service'

const enrollCourse = catchAsync(async (req, res) => {
  const { courseId } = req.params

  const result = await EnrollmentServices.enrollCourse(
    courseId,
    req.user.userId
  )

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Enrolled successfully',
    data: result
  })
})

const getMyEnrolledCourses = catchAsync(async (req, res) => {
  const result = await EnrollmentServices.getMyEnrolledCourses(
    req.user.userId
  )

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'My enrolled courses fetched successfully',
    data: result
  })
})

export const EnrollmentControllers = {
  enrollCourse,
  getMyEnrolledCourses
}
