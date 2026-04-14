import Link from 'next/link'
import React, { ReactNode } from 'react'
import { IInstructor } from '../../../../../model/Instructor'

interface ICourseInstructorProps {
    instructorId: number | string,
    children?: ReactNode
}

async function CourseInstructor({ instructorId, children }: ICourseInstructorProps) {

    let instructore: IInstructor | null = null

    try {
        const res = await fetch(`http://localhost:3000/api/instructores/${instructorId}`)
        const data = await res.json();

        if (res.status === 200) {
            instructore = await data.data
            console.log(instructore)
            console.log(instructorId)
        }

    } catch (err) {
        console.error("Failded tp fetch /instructores/[id]: ", err)
    }

    return (
        <>
            {instructore && (
                <div
                    className='
                text-center
                lg:col-span-4 
                col-span-12 
                bg-[var(--light-bg)]
                dark:bg-[var(--dark-bg2)] 
                rounded-lg
                p-10
                fcc
                flex-col
                '
                >
                    <div className='w-24 h-24 mx-auto rounded-full overflow-hidden mb-5'>
                        <img
                            className='w-full h-full object-right'
                            src={instructore.avatar}
                            alt="istractor avatar"
                        />
                    </div>
                    <div className='mb-5'>
                        <h3 className='font-semibold mb-3'>{instructore.fullName}</h3>
                        <span
                            className='text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)] text-sm'
                        >
                            {instructore.stack}
                        </span>
                    </div>
                    <div>
                        {children ? children : (
                            <Link
                                href={`/instructores/${instructorId}`}
                                className='
                                bg-[var(--green-color)]/10 
                                px-5 
                                rounded-lg 
                                py-2 
                                text-[var(--green-color)] 
                                text-xs 
                                font-semibold 
                                click
                                '
                            >
                                Instructor Courses
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}

export default CourseInstructor