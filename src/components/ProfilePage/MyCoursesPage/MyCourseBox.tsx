"use client"
import { ICourse } from '@/app/api/courses/route'
import { ITransactionItem, ITransactions } from '@/app/api/users/[id]/transactions/route'
import { TMyCourses, TSetMyCourse, UseMyCoursesContext, UseSetMyCoursesContext } from '@/context/MyCoursesProvider'
import { TMyProfile, useMyProfileContext } from '@/context/MyProfileProvider'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { CgArrowRight } from 'react-icons/cg'

function MyCourseBox() {

    const myCourses = UseMyCoursesContext() as TMyCourses[];
    const setMyCourses = UseSetMyCoursesContext() as TSetMyCourse;
    const myProfile = useMyProfileContext() as TMyProfile;

    useEffect(() => {
        async function fetchMyCourses() {
            if (!myProfile?._id) return;

            try {
                const res = await fetch(`http://localhost:3000/api/users/${myProfile._id}/transactions`)
                const data = await res.json();

                if (res.status === 200) {
                    const transactions: ITransactions[] = data.data || [];

                    const combineCourses: TMyCourses[] = transactions.flatMap((trans: ITransactions) =>
                        (trans.items || []).map((item: ITransactionItem) => ({
                            _id: item.courseId || item._id || '',
                            title: item.title,
                            courseImage: item.courseImage,
                            category: item.category || 'Course',
                            price: item.price,
                            description: '',
                            videos: [],
                            instructorId: '',
                            off: 0,
                            score: 0,
                            usersCount: 0,
                            comments: [],
                        } as TMyCourses))
                    );

                    setMyCourses(combineCourses);
                }
            } catch (err) {
                console.error("Failed to fetch /users/[id]/myCourses: ", err)
            }
        }

        fetchMyCourses();
    }, [myProfile?._id, setMyCourses]);

    if (!myProfile) return null;

    return (
        <>
            {myCourses.length > 0 ? (
                <>
                    {myCourses.map((course: TMyCourses, key: number) => {
                        const courseHref = course._id ? `/courses/${course._id}` : '/courses';

                        return (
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
                                    href={courseHref}
                                    className='
                                        fcc
                                        text-xs 
                                        py-2.5 
                                        bg-green-400/20
                                        dark:bg-green-400/10 
                                        opacity
                                        click
                                        text-(--green-color)
                                        '
                                >
                                    <span>Continue learning</span>
                                    <CgArrowRight className='text-lg' />
                                </Link>
                            </div>
                        </div>
                        )
                    })}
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