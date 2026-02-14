import httpStatus from 'http-status'
import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { CourseServices } from './course.service'

const createCourse = catchAsync(async (req, res) => {
  const result = await CourseServices.createCourse(
    req.body,
    req.user.userId // 👈 from JWT
  )

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Course created successfully',
    data: result
  })
})

const getAllCourses = catchAsync(async (req, res) => {
  const result = await CourseServices.getAllCourses()

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Courses fetched successfully',
    data: result
  })
})

const getSingleCourse = catchAsync(async (req, res) => {
  const { id } = req.params
  const result = await CourseServices.getSingleCourse(id)

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Course fetched successfully',
    data: result
  })
})

const updateCourse = catchAsync(async (req, res) => {
  const { id } = req.params

  const result = await CourseServices.updateCourse(
    id,
    req.body,
    req.user.userId
  )

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Course updated successfully',
    data: result
  })
})

const deleteCourse = catchAsync(async (req, res) => {
  const { id } = req.params

  let result = await CourseServices.deleteCourse(id, req.user.userId)

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Course deleted successfully',
    data: result
  })
})

const togglePublishCourse = catchAsync(async (req, res) => {
  const { id } = req.params
  

  const result = await CourseServices.togglePublishCourse(
    id,
    req.user.userId
  )

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: `Course ${
      result.isPublished ? 'published' : 'unpublished'
    } successfully`,
    data: result
  })
})

const getCoursesbyowner = catchAsync(async (req, res) => {
  const result = await CourseServices.getMyCourses(
    req.user.userId
  )

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'courses by owner fetched successfully',
    data: result
  })
})




export const CourseControllers = {
  createCourse,
  getAllCourses,
  getSingleCourse,
  updateCourse,
  deleteCourse,
  togglePublishCourse,
  getCoursesbyowner
  
}
