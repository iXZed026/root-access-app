import CoursesImage from '@/components/CourseBox/CoursesImage';
import React from 'react'

async function Course({ params }: { params: { id: string } }) {

    const { id } = await params
    let course = null;

    try {
        const res = await fetch(`http://localhost:3000/api/courses/${id}`);
        const data = await res.json();
        if (res.status === 200) {
            course = data.data
        } else {
            console.error(data.message)
        }
    } catch (err) {
        console.error("Failed to fetch /courses/id: ", err)
    }

    function calculatePrice(Price: number, Discount: number): number {
        let realPrice = (Price * (100 - Discount)) / 100;
        return realPrice
    }


    return (
        <>
            {course ? (
                <div>
                    <div className='xl:flex-row flex flex-col gap-10 mt-20'>
                        <div className='xl:w-full md:w-4/5 mx-auto w-full'>
                            <CoursesImage courseImage={course.courseImage} />
                        </div>
                        <div className='xl:w-full md:w-4/5 mx-auto flex xl:gap-0 gap-10 justify-between flex-col'>
                            <div className='xl:text-left text-center'>
                                <h2 className='mb-8 text-3xl font-semibold'>{course.title}</h2>
                                <p
                                    className="
                                    leading-7 
                                    md:text-sm 
                                    text-xs  
                                    xl:text-justify 
                                    dark:text-[var(--lightWhite-color)] 
                                    text-[var(--lightBlack-color)]
                                    "
                                >
                                    {course.description} Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quis perspiciatis sit vero? Dolores amet aperiam, omnis minus similique nulla sequi dignissimos, tempore soluta aut exercitationem quasi! Accusamus aliquam ab voluptatem?</p>
                            </div>
                            <div className='fsc md:text-md text-sm font-semibold'>
                                <span>Discount</span>
                                <span className={`${course.off === 0 ? "hidden" : "text-red-600 dark:text-red-500"}`}>
                                    {course.off}% {course.off > 40 && "Amazing Discount"}
                                </span>
                            </div>
                            <div className='fsc md:text-xl text-md'>
                                <div className='fcc gap-3'>
                                    <span
                                        className={`${course.off > 0 ? "course-price opacity-80 md:text-md text-sm" : ""}`}
                                    >
                                        ${course.price}

                                    </span>
                                    <span className={`${course.off > 0 ? "initial" : "hidden"}`}>
                                        ${calculatePrice(course.price, course.off)}

                                    </span>
                                </div>
                                <button
                                    className="button green-button text-xs md:font-semibold fcc md:w-40 md:h-10 w-25 h-8 click">
                                    Add To Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <h2>Loading...</h2>
            )
            }
        </>
    )
}

export default Course