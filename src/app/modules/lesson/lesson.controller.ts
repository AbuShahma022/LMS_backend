import httpStatus from 'http-status'
import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { LessonServices } from './lesson.service'

const createLesson = catchAsync(async (req, res) => {
  const result = await LessonServices.createLesson(
    req.body,
    req.user.userId
  )

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Lesson added successfully',
    data: result
  })
})

const getLessonsByCourse = catchAsync(async (req, res) => {
  const { courseId } = req.params
 

  const result = await LessonServices.getLessonsByCourse(
    courseId,
    req.user?.userId // optional
  )
  
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Lessons fetched successfully',
    data: result
  })
})

export const LessonControllers = {
  createLesson,
  getLessonsByCourse
}
