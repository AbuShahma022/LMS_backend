export interface TCreateLesson {
  courseId: string
  title: string
  videoUrl: string
  duration: number
  order?: number
  isPreview?: boolean
}
