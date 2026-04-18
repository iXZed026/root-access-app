import Link from 'next/link'
import React from 'react'
import { BiPlay } from 'react-icons/bi'
import { BsBox } from 'react-icons/bs'

function CourseVideos({ videos, _id }: any) {
    return (
        <div
            className='
                md:px-5 
                py-5
                px-3
                lg:col-span-8 
                col-span-12 
                bg-[var(--light-bg)] 
                dark:bg-[var(--dark-bg2)] 
                rounded-lg'
        >
            <div className='mb-10'>
                <h3 className='flex items-center gap-2 font-extrabold text-lg'>
                    <BsBox className='text-2xl' />
                    <span>Sessions</span>
                </h3>
            </div>
            <div>
                {videos.map((video: any, count: number) => (
                    <Link
                        href={`/courses/${_id}/${video.courseId}`}
                        className='fsc font-semibold p-4 bg-[var(--light-bg2)] dark:bg-[var(--dark-bg)] mb-2 rounded-lg click'
                        key={video.courseId}
                    >
                        <div className='flex gap-1'>
                            {count + 1}.
                            <span>{video.title}</span>
                        </div>
                        <BiPlay className='text-2xl' />
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default CourseVideos