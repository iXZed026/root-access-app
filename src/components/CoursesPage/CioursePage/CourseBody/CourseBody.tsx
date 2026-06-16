import React from 'react'
import CourseInstructor from './CourseInstructor'
import CourseVideos from './CourseVideos'
import { ICourse } from '@/app/api/courses/route'

function CourseBody({ course }: { course: ICourse }) {
  return (
    <div className='grid grid-cols-12 gap-5 mb-20'>
      <CourseVideos videos={course.videos} _id={course._id} />
      <CourseInstructor instructorId={course.instructorId} />
    </div>
  )
}

export default CourseBody