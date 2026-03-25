import CourseBox from "@/components/CourseBox/CourseBox";
import ShowMoreCourses from "@/components/CoursesPage/ShowMoreCourses/ShowMoreCourses";
import Link from "next/link";

async function Courses({ searchParams }: any) {

    const params = await searchParams

    let courses = [];
    let courseCount;

    try {
        const res = await fetch(`http://localhost:3000/api/courses?to=${params.to ? params.to : 3}&category=${params.category ? params.category : false}`);

        if (res.status === 200) {
            const data = await res.json();
            courses = data.data;
            courseCount = data.count
            console.log(data)
        } else {
            console.log(res.status)
        }
    }
    catch (err) {
        console.error("Faild to fetch /course: ", err);
    }


    return (
        <div>
            <div className="courses mb-10">
                {courses.length > 0 ? (
                    courses.map((course: any) => <CourseBox key={course.id} {...course} />
                    ))
                    : (
                        <h2>loading....</h2>
                    )}
            </div>
            <div className="fcc">
                {courses.length !== courseCount && (
                    <ShowMoreCourses courseCount={courseCount} />
                )}
            </div>

        </div>
    )
}

export default Courses