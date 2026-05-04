import React from 'react'
import CourseBox from '../CourseBox/CourseBox';
import Link from 'next/link';
import { BiRightArrowAlt } from 'react-icons/bi';

interface IProps {
    title?: "new" | "popular"
}

async function CoursesWrapper({ title }: IProps) {
    let sliceCourses = [
        { id: 1,off:60,title: "Nextjs course", users: [{ name: "dal" }, { name: "reza" }], score: 4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 239 },
        { id: 2,off:20,title: "Reactjs course", users: [{ name: "reza" }, { name: "reza" }], score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 882 },
        { id: 3,off:40,title: "Javascript course", users: [{ name: "amin" }, { name: "reza" }, { name: "reza" }], score: 4.5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 12 },
        { id: 4,off:6,title: "Talwind CSS course", users: [{ name: "saman" },], score: 4.3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 485 },
        { id: 5,off:10,title: "CSS course", users: [{ name: "sara" },], score: 3, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 637 },
        { id: 6,off:90,title: "Bootstrap course", users: [{ name: "soheil" },], score: 4.4, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 50 },
        { id: 7,off:80,title: "Github", users: [{ name: "farhad" }, { name: "reza" }, { name: "reza" }, { name: "reza" }], score: 5, price: 230, description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.", courseImage: "https://teh-1.s3.poshtiban.com/wordpress-uploads/2025/11/NuxtJs3.webp", usersCount: 29 },
    ];
    try {

        // const res = await fetch("http://localhost:3000/api/courses");
        // if (res.status === 200) {
        //     const courses = await res.json();

        switch (title?.toUpperCase()) {
            case "NEW":
                // sliceCourses = courses.slice(courses.length - 4);
                sliceCourses = sliceCourses.reverse().slice(0,4);
                break;
            case "POPULAR":
                // sliceCourses = courses.sort();
                sliceCourses = sliceCourses.sort((a, b) => b.users.length - a.users.length).slice(0, 4)
                break;
            default:    
                break;
        }


        //     }    
        // }else {
        //     console.error("internal error")
        // }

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
                    sliceCourses.map(course => (
                        <CourseBox key={course.id} {...course} />
                    ))
                }
            </div>
        </div>

    )
}

export default CoursesWrapper