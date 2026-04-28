import Link from 'next/link'
import { BsStarFill } from 'react-icons/bs'
import { BiUser } from 'react-icons/bi'
import CoursesImage from './CoursesImage';

interface ICourseBoxProps {
    id: string | number,
    title: string,
    description: string,
    courseImage: string,
    score: number,
    usersCount: number,
    price: number,
}


function CourseBox(props: ICourseBoxProps) {

    const { id, title, description, courseImage, score, usersCount, price, } = props;

    console.log(courseImage)

    return (
        <Link href={`/courses/${id}`} className='xl:col-span-3 md:col-span-4 col-span-6'>
            <div className='course-box-body flex sm:flex-col gap-1'>
                <div className='sm:w-full w-5/6 fcc'>
                    <CoursesImage courseImage={courseImage} />
                </div>
                <div className='md:p-3 p-2 flex flex-col sm:gap-6 gap-3 justify-between w-full'>
                    <div>
                        <h3 className='font-bold sm:line-clamp-2 sm:h-11 line-clamp-1 sm:mb-0'>{title}</h3>
                        <p
                            className='course-box-description sm:block hidden'
                        >
                            {description} Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                    </div>
                    <div className='fsc text-color text-sm'>
                        <div className='flex items-center  sm:gap-2 gap-1'>
                            <img
                                src="../../../images/emptyProfile.png"
                                className='w-6 rounded-full'
                                alt="profile"
                            />
                            Saeedi rad
                        </div>
                        <div className='flex items-center sm:gap-2 gap-1'>
                            <BsStarFill className='text-md text-amber-500' />
                            {score}
                        </div>
                    </div>
                    <div className='fsc text-color text-sm'>
                        <div className='fcc gap-1'>
                            <BiUser className='text-xl' />
                            {usersCount}
                        </div>
                        <div className='font-bold'>
                            <span className='text-[var(--green-color)]'>${price}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default CourseBox