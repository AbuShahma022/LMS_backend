import httpStatus from 'http-status'
import ApiError from '../../utils/ApiError'
import { Teacher } from './teacher.model'
import { TApplyTeacher } from './teacher.interface'

const applyTeacher = async (
  payload: TApplyTeacher,
  userId: string
) => {
  // prevent duplicate teacher profile
  const existingTeacher = await Teacher.findOne({ userId })

  if (existingTeacher) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Teacher profile already exists'
    )
  }

  const teacher = await Teacher.create({
    userId,
    ...payload
  })

  return teacher
}

export const TeacherServices = {
  applyTeacher
}
