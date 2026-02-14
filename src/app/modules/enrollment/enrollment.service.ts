import httpStatus from 'http-status'
import ApiError from '../../utils/ApiError'
import { Enrollment } from './enrollment.model'
import { Course } from '../course/course.model'
import { Teacher } from '../teacher/teacher.model'

const enrollCourse = async (courseId: string, userId: string) => {
  // 1 course must exist & be published
  const course = await Course.findById(courseId)

  if (!course || !course.isPublished) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      'Course not available for enrollment'
    )
  }

  //  prevent teacher enrolling in own course
  const teacher = await Teacher.findOne({ userId })

  if (teacher && course.teacherId.toString() === teacher._id.toString()) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'You cannot enroll in your own course'
    )
  }

  //  prevent duplicate enrollment (extra safety)
  const exists = await Enrollment.findOne({ userId, courseId })

  if (exists) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Already enrolled in this course'
    )
  }

  //  create enrollment
  const enrollment = await Enrollment.create({
    userId,
    courseId
  })

  return enrollment
}

const getMyEnrolledCourses = async (userId: string) => {
  const enrollments = await Enrollment.find({ userId })
    .populate({
      path: 'courseId',
      populate: {
        path: 'teacherId',
        populate: {
          path: 'userId',
          select: 'name email'
        }
      }
    })
    .sort({ createdAt: -1 })

  return enrollments
}



export const EnrollmentServices = {
  enrollCourse,
  getMyEnrolledCourses
}
