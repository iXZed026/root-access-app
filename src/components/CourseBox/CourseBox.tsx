import Link from 'next/link'
import React from 'react'
import { BsStarFill } from 'react-icons/bs'
import { BiUser } from 'react-icons/bi'

function CourseBox() {
    return (
        <Link href={`courses/1`} className='xl:col-span-3 md:col-span-4 col-span-6'>
            <div className='course-box-body'>
                <div>
                    <img
                        className='rounded-xl'
                        src="https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp"
                        alt="course img"
                    />
                </div>
                <div className='md:p-3 p-2 flex flex-col gap-6'>
                    <div>
                        <h3 className='font-bold mb-2'>NextJs Course</h3>
                        <p
                            className='leading-relaxed text-xs font-semibold text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)]'
                        >
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                    </div>
                    <div className='fsc text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)] text-sm'>
                        <div className='flex items-center  sm:gap-2 gap-1'>
                            <img src="../../../images/emptyProfile.png" className='w-6 rounded-full' alt="profile" />
                            Saeedi rad
                        </div>
                        <div className='flex items-center sm:gap-2 gap-1'>
                            <BsStarFill className='text-md text-amber-500' />
                            5.0
                        </div>
                    </div>
                    <div className='fsc text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)] text-sm'>
                        <div className='fcc gap-1'>
                            <BiUser className='text-xl' />
                            125
                        </div>
                        <div className='font-bold'>
                            <span className='text-[var(--green-color)]'>$120</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default CourseBox