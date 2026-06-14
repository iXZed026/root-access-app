import CourseBox from "@/components/CourseBox/CourseBox";
import CoursesFilter from "@/components/CoursesPage/CoursesFilter/CoursesFilter";
import CoursesInfo from "@/components/CoursesPage/CoursesInfo/CoursesInfo";
import ShowMoreCourses from "@/components/CoursesPage/ShowMoreCourses/ShowMoreCourses";
import { ICourse } from "../api/courses/route";

interface ICoursesSearchParams {
    to?: string;
    category?: string;
    [key: string]: string | undefined;
}

interface ICoursesProps {
    searchParams: Promise<ICoursesSearchParams>;
}


async function Courses({ searchParams }: ICoursesProps) {

    const { to, category } = await searchParams

    let courses: ICourse[] | [] = [];
    let courseCount: number | undefined;

    try {
        const res = await
            fetch(
                `http://localhost:3000/api/courses?to=${to ? to : 6}&category=${category ? category : 'all'}`
            );
        const data = await res.json();

        if (res.status === 200) {
            courses = data.data;
            courseCount = data.count
            console.log("count: ",data.count)
        } else {
            console.error("/courses: ", data.message, "", res.status)
        }
    }
    catch (err) {
        console.error("Faild to fetch /course: ", err);
    }


    return (
        <div className="overflow-hidden">
            <div className="page-animation">
                <div>
                    <CoursesInfo />
                </div>
                <div className='lg:flex gap-4'>
                    <div className='lg:w-120 w-full mb-3'>
                        <CoursesFilter />
                    </div>
                    <div className="w-full">
                        <div className="courses mb-10">
                            {courses.length > 0 ? (
                                courses.map((course: ICourse,key) => (
                                    <CourseBox key={key} {...course} />
                                )
                                ))
                                : (
                                    <div className="w-full col-span-12 h-[63vh] fcc">
                                        <h2
                                            className="
                                                animate-spin 
                                                border-t-6 
                                                border-t-green-600 
                                                rounded-full p-6
                                                "
                                        >

                                        </h2>
                                    </div>
                                )}
                        </div>
                        <div className="fcc">
                            {courses.length !== courseCount && courses.length > 0 && (
                                <ShowMoreCourses courseCount={courseCount as number} />
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Courses