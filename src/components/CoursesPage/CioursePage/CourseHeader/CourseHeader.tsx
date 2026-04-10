import CoursesImage from '@/components/CourseBox/CoursesImage';
import React from 'react'

interface ICourseHeaderProps {
    title: string,
    courseImage: string,
    off: number,
    price: number,
    description: string,
}

function CourseHeader({ title, courseImage, off, price, description }: ICourseHeaderProps) {

    function calculatePrice(Price: number, Discount: number): number {
        let realPrice = (Price * (100 - Discount)) / 100;
        return realPrice
    }

    return (
        <div className='mb-20'>
            <div className='xl:flex-row flex flex-col gap-10 mt-20'>
                <div className='xl:w-full md:w-4/5 mx-auto w-full'>
                    <CoursesImage courseImage={courseImage} />
                </div>
                <div className='xl:w-full md:w-4/5 mx-auto flex xl:gap-0 gap-10 justify-between flex-col'>
                    <div className='xl:text-left text-center'>
                        <h2 className='mb-8 text-3xl font-semibold'>{title}</h2>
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
                            {description} Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quis perspiciatis sit vero? Dolores amet aperiam, omnis minus similique nulla sequi dignissimos, tempore soluta aut exercitationem quasi! Accusamus aliquam ab voluptatem?</p>
                    </div>
                    <div className='fsc md:text-md text-sm font-semibold'>
                        <span>Discount</span>
                        <span className={`${off === 0 ? "hidden" : "text-red-600 dark:text-red-500"}`}>
                            {off}% {off > 40 && "Amazing Discount"}
                        </span>
                    </div>
                    <div className='fsc md:text-xl text-md'>
                        <div className='fcc gap-3'>
                            <span
                                className={`${off > 0 ? "course-price opacity-80 md:text-md text-sm" : ""}`}
                            >
                                ${price}

                            </span>
                            <span className={`${off > 0 ? "initial" : "hidden"}`}>
                                ${calculatePrice(price, off)}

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
    )
}

export default CourseHeader