import Link from 'next/link'
import React from 'react'
import { BsArrowRight } from 'react-icons/bs'
import { CgArrowRight } from 'react-icons/cg'
import { FaArrowRight } from 'react-icons/fa'

function MyCourseBox() {
    return (
        <div className='background1 lg:col-span-3 md:col-span-4 col-span-6'>
            <div>
                <img
                    className='w-full'
                    src="../../images/course-no-image.png" alt="course image"
                />
            </div>
            <div className='flex flex-col gap-3'>
                <div className='p-2'>
                    <h3 className='mb-3 line-clamp-2'>Title</h3>
                    <h5 className='text-xs text-color'>Instructor name</h5>
                </div>
                <Link
                    href={`/courses/${1}`}
                    className='
                        fcc
                        text-xs 
                        py-2.5 
                        bg-green-400/10 
                        opacity
                        click
                        text-[var(--green-color)]
                        '
                >
                    <span>Continue learning</span>
                    <CgArrowRight className='text-lg' />
                </Link>
            </div>
        </div>
    )
}

export default MyCourseBox