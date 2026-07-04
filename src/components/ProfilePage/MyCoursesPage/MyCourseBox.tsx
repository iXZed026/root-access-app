"use client"
import { ICourse } from '@/app/api/courses/route'
import { ITransactions } from '@/app/api/users/[id]/transactions/route'
import { TMyCourses, TSetMyCourse, UseMyCoursesContext, UseSetMyCoursesContext } from '@/context/MyCoursesProvider'
import { TMyProfile, useMyProfileContext } from '@/context/MyProfileProvider'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { CgArrowRight } from 'react-icons/cg'

function MyCourseBox() {

    const myCourses = UseMyCoursesContext() as TMyCourses[];
    const setMyCourses = UseSetMyCoursesContext() as TSetMyCourse;
    const myProfile = useMyProfileContext() as TMyProfile;

    if (!myProfile) return

    useEffect(() => {
        async function fetchMyCourses() {
            try {
                const res = await fetch(`http://localhost:3000/api/users/${myProfile._id}/transactions`)
                const data = await res.json();

                if (res.status === 200) {
                    const transactions = data.data;
                    const courses = transactions.map((trans: ITransactions) => {
                        return trans.items
                    })
                    console.log("courses: ",courses)

                    let combineCourses: ICourse[] = [];

                    for (let i = 0; i < courses.length; i++) {
                        for (let j = 0; j < courses[i].length; j++) {
                            combineCourses.push(courses[i][j])
                        }
                    }

                    setMyCourses(combineCourses);

                }
            } catch (err) {
                console.error("Failed to fetch /users/[id]/myCourses: ", err)
            }
        }

        fetchMyCourses();
    }, [])

    return (
        <>
            {myCourses.length > 0 ? (
                <>
                    {myCourses.map((course: TMyCourses, key: number) => (
                        <div key={key} className='background1 rounded-t-lg overflow-hidden xl:col-span-3 md:col-span-4 col-span-6'>
                            <div>
                                <img
                                    className='w-full'
                                    src={course.courseImage} alt="course image"
                                />
                            </div>
                            <div className='flex flex-col gap-3'>
                                <div className='p-2'>
                                    <h3 className='mb-3 line-clamp-2'>{course.title}</h3>
                                    <h5 className='text-xs text-color'>{course.category}</h5>
                                </div>
                                <Link
                                    href={`/courses/${course._id}`}
                                    className='
                                        fcc
                                        text-xs 
                                        py-2.5 
                                        bg-green-400/20
                                        dark:bg-green-400/10 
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
                    ))}
                </>
            ) : (
                <div className="col-span-12 background1 h-70 fcc">
                    <p className='text-xl font-semibold'>You have no courses</p>
                </div>
            )}
        </>
    )
}

export default MyCourseBox