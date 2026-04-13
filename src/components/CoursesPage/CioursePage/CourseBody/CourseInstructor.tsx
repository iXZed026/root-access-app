import Link from 'next/link'
import React from 'react'
import { IInstructor } from '../../../../../model/Instructor';

async function CourseInstructor({ instractorId }: { instractorId: number }) {

    let instructore: IInstructor | null = null

    try {
        const res = await fetch(`http://localhost:3000/api/instructores/${instractorId}`)
        const data = await res.json();

        if (res.status === 200) {
            instructore = await data.data
            console.log(instructore)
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
                p-8
                '
                >
                    <div className='w-24 h-24 mx-auto rounded-full overflow-hidden mb-5'>
                        <img
                            className='w-full h-full object-right'
                            src={instructore.avatar}
                            alt="istractor avatar"
                        />
                    </div>
                    <div className='mb-10'>
                        <h3 className='font-semibold mb-3'>{instructore.fullName}</h3>
                        <span
                            className='text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)] text-sm'
                        >
                            {instructore.stack}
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
            )}
        </>
    )
}

export default CourseInstructor