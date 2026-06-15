import CourseBox from '../CourseBox/CourseBox';
import Link from 'next/link';
import { BiRightArrowAlt } from 'react-icons/bi';
import { ICourse } from '@/app/api/courses/route';

interface IProps {
    title?: "new" | "popular"
}



async function CoursesWrapper({ title }: IProps) {

    let courses: ICourse[] | [] = [];


    try {


        const res = await fetch(`http://localhost:3000/api/courses/special`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(title)
        })


        if (res.status === 200) {
            const data = await res.json();
            courses = data.data

        } else {
            // data = sliceCourses
            console.error("internal error")
        }

    } catch (err) {
        console.error("faild to fetch courses: ", err);
    }

    function newTitle(title?: string): string {
        if (!title) return "";
        return title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
    }



    return (
        <div className='min-h-[60vh] py-10 select-none mt-10'>
            {title?.trim() !== "all" && (
                title?.trim() !== "" && (
                    <div className='py-4 md:mb-10 mb-5 fsc dark:border-y-white/80'>
                        <h2 className='md:text-2xl text-xl font-bold'>
                            {newTitle(title)}
                            <span className='text-[var(--green-color)]'> Root Access Courses</span>
                        </h2>
                        <Link
                            className='fcc gap-.5 hover:text-[var(--green-color)] transition-all'
                            href={"/courses?category=all&to=6"}
                        >
                            <span className='md:text-md text-sm font-semibold'>
                                Show All
                            </span>
                            <BiRightArrowAlt className='text-2xl' />
                        </Link>
                    </div>

                )


            )}
            <div className='grid sm:grid-cols-12 grid-cols-6 sm:gap-6 gap-3 box-wrapper'>
                {

                    courses.length > 0 ? (
                        courses.map((course) => (
                            <div key={course._id} className='col-span-6 sm:col-span-4 md:col-span-3'>
                                <CourseBox  {...course} />
                            </div>
                        ))
                    ) : (
                        <div className='col-span-full h-20 fcc text-lg font-semibold text-gray-500'>
                            No courses found
                        </div>
                    )

                }
            </div>
        </div>

    )
}

export default CoursesWrapper