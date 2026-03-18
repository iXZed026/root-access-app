import CoursesFilter from '@/components/CoursesPage/CoursesFilter/CoursesFilter'
import CoursesInfo from '@/components/CoursesPage/CoursesInfo/CoursesInfo'
import CoursesSort from '@/components/CoursesPage/CoursesSort/CoursesSort'
import ShowCourses from '@/components/CoursesPage/ShowCourses/ShowCourses'
import React from 'react'

function Courses() {
    return (
        <div>
            <div>
                <CoursesInfo />
            </div>
            <div>
                <ShowCourses />
                <div>
                    <CoursesFilter />
                    <CoursesSort />
                </div>
            </div>
        </div>
    )
}

export default Courses