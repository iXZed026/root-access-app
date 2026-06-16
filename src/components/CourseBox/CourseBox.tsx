import Link from 'next/link'
import { BsStarFill } from 'react-icons/bs'
import { BiUser } from 'react-icons/bi'
import CoursesImage from './CoursesImage';
import { IInteructor } from '@/app/api/instructores/[id]/route';

interface ICourseBoxProps {
    _id: string | number,
    title: string,
    description: string,
    courseImage: string,
    off: number,
    score: number,
    usersCount: number,
    price: number,
    instructorId: number | string
}


async function CourseBox(props: ICourseBoxProps) {

    const { _id, title, description, courseImage, off, score, usersCount, price, instructorId } = props;

    let instructore: IInteructor | null = null

    function calculatePrice(Price: number, Discount: number): number {
        let realPrice: number = (Price * (100 - Discount)) / 100;
        return realPrice
    }


    try {
        const res = await fetch(`http://localhost:3000/api/instructores/${instructorId}`);
        const data = await res.json();

        console.log(data)
        if (res.status === 200) {
            instructore = data.data
        }


    } catch (err) {
        console.error("Failed to fetch api\instructores\[_id]: ", err)
    }

    return (
        <Link href={`/courses/${_id}`} className='xl:col-span-3 md:col-span-4 col-span-6'>
            <div className='course-box-body flex sm:flex-col gap-1'>
                <div className='sm:w-full w-5/6 fcc'>
                    <CoursesImage courseImage={courseImage} />
                </div>
                <div className='md:p-3 p-2 flex flex-col sm:gap-4 gap-3 justify-between w-full'>
                    <div>
                        <h3 className='font-bold sm:line-clamp-2 sm:h-11 line-clamp-1 sm:mb-0'>{title}</h3>
                        <p
                            className='course-box-description sm:block hidden'
                        >
                            {description} Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>
                    </div>
                    {instructore && (
                        <div className='fsc text-color text-sm'>
                            <div className='flex items-center  sm:gap-2 gap-1'>
                                <img
                                    src={`/${instructore.avatar}`}
                                    className='w-6 h-6 rounded-full'
                                    alt="profile"
                                />
                                {instructore.fullName}
                            </div>
                            <div className='flex items-center sm:gap-2 gap-1'>
                                <BsStarFill className='text-md text-amber-500' />
                                {score}
                            </div>
                        </div>
                    )}
                    <div className={`
                     text-color text-sm fsc
                            `}>
                        <div className='fcc gap-1'>
                            <BiUser className='text-xl' />
                            {usersCount}
                        </div>
                        <div className='fcc gap-2'>
                            <div className='fcc flex-col text-xs'>
                                <span className='
                                    bg-[var(--green-color)] 
                                    px-2 
                                    py-1 
                                    rounded-sm 
                                    text-black
                                    font-semibold
                                    '
                                >
                                    %{off}
                                </span>
                                <span className='text-[var(--green-color)]'>Discount</span>
                            </div>
                            <div className='fcc flex-col'>
                                <span
                                    className={`
                                ${off > 0 ?
                                            "course-price opacity-60 text-xs" :
                                            "text-[var(--green-color)] "
                                        }`}
                                >
                                    ${price}
                                </span>
                                <span
                                    className={`
                                    text-[var(--green-color)]  
                                    ${off > 0 ?
                                            "font-semibold" :
                                            "hidden "
                                        }
                                `}>
                                    ${calculatePrice(price, off)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default CourseBox