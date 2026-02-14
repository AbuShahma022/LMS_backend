import httpStatus from 'http-status'
import ApiError from '../../utils/ApiError'
import { Course } from './course.model'
import { Teacher } from '../teacher/teacher.model'
import { TCreateCourse } from './course.interface'
import mongoose from 'mongoose'

const createCourse = async (
  payload: TCreateCourse,
  userId: string
) => {
  // 🔐 check approved teacher
  const teacher = await Teacher.findOne({
    userId,
    isApproved: true
  })

  if (!teacher) {
    throw new ApiError(
      httpStatus.FORBIDDEN,
      'Only approved teachers can create courses'
    )
  }

  const course = await Course.create({
    ...payload,
    teacherId: teacher._id
  })

  return course
}

const getAllCourses = async () => {
 let courses =  await Course.find({ isPublished: true })
    .populate({
      path: 'teacherId',
      populate: {
        path: 'userId',
        select: 'name email'
      }
    })
    if (!courses.length) {
      throw new ApiError(httpStatus.NOT_FOUND, 'No published courses found')
    }
  return courses
}


const getSingleCourse = async (courseId: string) => {
  if (!mongoose.Types.ObjectId.isValid(courseId)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid course id')
  }

  const course = await Course.findById(courseId)
    .populate({
      path: 'teacherId',
      populate: {
        path: 'userId',
        select: 'name email'
      }
    })

  if (!course) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course not found')
  }

  return course
}


const updateCourse = async (
  courseId: string,
  payload: Partial<TCreateCourse>,
  userId: string
) => {
  const teacher = await Teacher.findOne({
    userId,
    isApproved: true
  })

  if (!teacher) {
    throw new ApiError(httpStatus.FORBIDDEN, 'Not an approved teacher')
  }

  const course = await Course.findOne({
    _id: courseId,
    teacherId: teacher._id
  })

  if (!course) {
    throw new ApiError(
      httpStatus.FORBIDDEN,
      'You are not the owner of this course'
    )
  }

  Object.assign(course, payload)
  await course.save()

  return course
}


const deleteCourse = async (courseId: string, userId: string) => {
  const teacher = await Teacher.findOne({
    userId,
    isApproved: true
  })

  if (!teacher) {
    throw new ApiError(httpStatus.FORBIDDEN, 'Not an approved teacher')
  }

  const course = await Course.findOneAndDelete({
    _id: courseId,
    teacherId: teacher._id
  })

  if (!course) {
    throw new ApiError(
      httpStatus.FORBIDDEN,
      'You are not the owner of this course'
    )
  }

  return null
}

const togglePublishCourse = async (
  courseId: string,
  userId: string
) => {
  const teacher = await Teacher.findOne({
    userId,
    isApproved: true
  })

  if (!teacher) {
    throw new ApiError(403, 'Not an approved teacher')
  }

  const course = await Course.findOne({
    _id: courseId,
    teacherId: teacher._id
  })

  if (!course) {
    throw new ApiError(403, 'Not your course')
  }

  course.isPublished = !course.isPublished
  await course.save()

  return course
}

const getMyCourses = async (userId: string) => {
  // 1️⃣ find teacher profile
  const teacher = await Teacher.findOne({ userId })

  if (!teacher) {
    throw new ApiError(
      httpStatus.FORBIDDEN,
      'You are not a teacher'
    )
  }

  // 2️⃣ find courses created by this teacher
  const courses = await Course.find({
    teacherId: teacher._id
  }).sort({ createdAt: -1 })

  return courses
}



export const CourseServices = {
  createCourse,
  getAllCourses,
  getSingleCourse,
  updateCourse,
  deleteCourse,
  togglePublishCourse,
  getMyCourses
}
