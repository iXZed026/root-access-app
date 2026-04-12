import Link from 'next/link'
import React from 'react'

function CourseInstructor() {
    return (
        <div
            className='
                text-center
                lg:col-span-4 
                col-span-12 
                bg-[var(--light-bg)]
                dark:bg-[var(--dark-bg2)] 
                rounded-lg
                p-8
                '
        >
            <div className='w-24 h-24 mx-auto rounded-full overflow-hidden mb-5'>
                <img
                    className='w-full h-full object-right'
                    src="../..../../images/course-no-image.png"
                    alt="istractor avatar"
                />
            </div>
            <div className='mb-10'>
                <h3 className='font-semibold mb-3'>Danyal Lotfi</h3>
                <span
                    className='text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)] text-sm'
                >
                    Fullstach Developer
                </span>
            </div>
            <div>
                <Link 
                href={"/"}
                className='bg-[var(--green-color)]/10 px-5 rounded-lg py-2 text-[var(--green-color)] text-xs font-semibold'
                >
                    Instructor’s Courses
                </Link>
            </div>
        </div>
    )
}

export default CourseInstructor