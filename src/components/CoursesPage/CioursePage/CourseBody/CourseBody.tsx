import React from 'react'
import CourseInstructor from './CourseInstructor'
import CourseVideos from './CourseVideos'

function CourseBody({ course }: any) {
  return (
    <div className='grid grid-cols-12 gap-5'>
      <CourseVideos videos={course.videos} _id={course.id} />
      <CourseInstructor instractorId={course.instractorId} />
    </div>
  )
}

export default CourseBody