import httpStatus from 'http-status'
import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { TeacherServices } from './teacher.service'

const applyTeacher = catchAsync(async (req, res) => {
  const result = await TeacherServices.applyTeacher(
    req.body,
    req.user.userId // 👈 from JWT
  )

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Teacher application submitted',
    data: result
  })
})

export const TeacherControllers = {
  applyTeacher
}
