import { Router } from "express";
import { AuthRoutes } from "../modules/auth/auth.route";
import { UserRoutes } from "../modules/user/user.route";
import { TeacherRoutes } from '../modules/teacher/teacher.route'
import { CourseRoutes } from '../modules/course/course.route'
import { LessonRoutes } from '../modules/lesson/lesson.route'
import { EnrollmentRoutes } from '../modules/enrollment/enrollment.route'



interface IRoute {
    path: string;
    route: Router;
}

const router = Router();

const allRoutes: IRoute[] = [
    {
        path: "/auth",
        route: AuthRoutes
    },
    {
        path: "/user",
        route: UserRoutes,
    },

     {
    path: '/teachers',
    route: TeacherRoutes
  },
  {
  path: '/courses',
  route: CourseRoutes
},
{
  path: '/lessons',
  route: LessonRoutes
},
{
  path: '/enrollments',
  route: EnrollmentRoutes
},
{
  path: '/enrollments',
  route: EnrollmentRoutes
}


];

allRoutes.forEach(({ path, route }) => {
    router.use(path, route);
});
export default router;