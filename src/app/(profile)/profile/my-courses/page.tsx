import MyCourseBox from '@/components/ProfilePage/MyCoursesPage/MyCourseBox'
import React from 'react'

function MyCourses() {



  return (
    <div className='profile-page profile-page-animation'>
      <div className='mb-5'>
        <h2 className='text-lg font-semibold'>
          My Courses
        </h2>
      </div>
      <div className='grid grid-cols-12 gap-3'>
        <MyCourseBox />
      </div>
    </div>
  )
}

export default MyCourses