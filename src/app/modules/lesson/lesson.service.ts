import httpStatus from 'http-status'
import ApiError from '../../utils/ApiError'
import { Lesson } from './lesson.model'
import { Course } from '../course/course.model'
import { Teacher } from '../teacher/teacher.model'
import { TCreateLesson } from './lesson.interface'
import { Enrollment } from '../enrollment/enrollment.model'

import { Types } from 'mongoose'

const createLesson = async (
  payload: TCreateLesson,
  userId: string
) => {
  // 1️⃣ check teacher
  const teacher = await Teacher.findOne({
    userId,
    isApproved: true
  })

  if (!teacher) {
    throw new ApiError(
      httpStatus.FORBIDDEN,
      'Only approved teachers can add lessons'
    )
  }

  // 2️⃣ check course ownership
  const course = await Course.findOne({
    _id: payload.courseId,
    teacherId: teacher._id
  })

  if (!course) {
    throw new ApiError(
      httpStatus.FORBIDDEN,
      'You are not the owner of this course'
    )
  }

  // 3️⃣ create lesson
  const lesson = await Lesson.create(payload)

  return lesson
}


const getLessonsByCourse = async (
  courseId: string,
  userId?: string
) => {
  
  // 1️⃣ not logged in → preview only
  if (!userId) {
    return Lesson.find({ courseId, isPreview: true })
  }

  // 2️⃣ find teacher correctly
  const teacher = await Teacher.findOne({
    userId: new Types.ObjectId(userId)
  })

  if (teacher) {
    const ownCourse = await Course.findOne({
      _id: courseId,
      teacherId: teacher._id
    })

    if (ownCourse) {
      // ✅ teacher owns course → return ALL lessons
      return Lesson.find({ courseId })
    }
  }

  // 3️⃣ check enrollment
  const enrolled = await Enrollment.findOne({
    userId: new Types.ObjectId(userId),
    courseId
  })

  if (enrolled) {
    return Lesson.find({ courseId })
  }

  // 4️⃣ fallback → preview only
  return Lesson.find({ courseId, isPreview: true })
}


export const LessonServices = {
  createLesson,
  getLessonsByCourse
}
