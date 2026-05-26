"use client"
import { TMyCourses, UseMyCoursesContext } from '@/context/MyCoursesProvider';
import Link from 'next/link'
import React from 'react'
import { BiLock, BiPlay } from 'react-icons/bi'

function CourseSessions({ video, count, _id }: any) {

    const myCourses = UseMyCoursesContext() as TMyCourses[];


    function checkUserHaveCourse() {
        const isHave: boolean = myCourses.some(item => item.id === _id)
        if (isHave) {
            return <Link
                href={`/courses/${_id}/${video.courseId}`}
                className='
                    fsc 
                    font-semibold 
                    p-4 
                    background1 
                    mb-2 
                    rounded-lg 
                    click 
                    opacity'
            >
                <div className='flex gap-1'>
                    {count + 1}.
                    <span>{video.title}</span>
                </div>
                <BiPlay className='text-2xl' />
            </Link>
        } else {
            return <div
                className='
                    fsc
                    font-semibold
                    p-4
                    background1 
                    opacity-60 
                    mb-2 
                    rounded-lg 
                    cursor-not-allowed
                    '
            >
                <div className='flex gap-1'>
                    {count + 1}.
                    <span>{video.title}</span>
                </div>
                <BiLock className='text-xl' />
            </div>
        }
    }



    return (
        <>
            {checkUserHaveCourse()}
        </>
    )
}

export default CourseSessions