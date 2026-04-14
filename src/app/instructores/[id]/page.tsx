import CourseInstructor from "@/components/CoursesPage/CioursePage/CourseBody/CourseInstructor";
import Instructores from "../page";
import CoursesWrapper from "@/components/CoursesWrapper/CoursesWrapper";
import CourseBox from "@/components/CourseBox/CourseBox";
import { BiLogoGithub, BiLogoInstagram, BiLogoTelegram } from "react-icons/bi";

interface IInstructoresParams {
    params: { id: string, }
}

async function page({ params }: IInstructoresParams) {

    const { id } = await params;

    let instructore = null
    let instCourses = null

    try {
        const insRes = await fetch(`http://localhost:3000/api/instructores/${id}`)
        const data = await insRes.json()

        if (insRes.status === 200) {
            instructore = await data.data;
            console.log(instructore)
            try {
                const courseRes = await fetch(`http://localhost:3000/api/courses/instructoreCourses`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(id)
                })
                const data = await courseRes.json();

                if (courseRes.status === 200) {
                    instCourses = await data.data;
                    console.log(instCourses)
                }
                console.log(courseRes.status)

            } catch (err) {
                console.error("Faild to fetch /courses/[id]: ", err)
            }
        }

    } catch (err) {
        console.error("Faild to fetch /instructores/[id]: ", err)
    }

    return (
        <>
            {instructore && instCourses ? (
                <div className="overflow-hidden mt-15">
                    <div className="page-animation">
                        <div className="grid grid-cols-10 gap-3 gap-y-20">
                            <div
                                className="
                                    xl:col-span-7 
                                    lg:col-span-6 
                                    col-span-12 
                                    grid 
                                    xl:grid-cols-9 
                                    lg:grid-cols-8 
                                    sm:grid-cols-12  
                                    grid-cols-6 
                                    gap-4
                            ">
                                {instCourses.map((course: any) => (
                                    <CourseBox key={course.id} {...course} />
                                ))}
                            </div>
                            <div className="xl:col-span-3 lg:col-span-4 col-span-12">
                                <CourseInstructor instructorId={id} >
                                    <div>
                                        <div className="mb-5">
                                            <p
                                                className="
                                                    text-justify 
                                                    text-xs 
                                                    leading-7
                                                    text-[var(--lightBlack-color)]
                                                    dark:text-[var(--lightWhite-color)]
                                                    "
                                            >
                                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel adipisci quod, ipsum dolorum et fugiat mollitia inventore eum deserunt commodi dicta ut illo consequuntur. Ullam dignissimos eaque dicta nam quae.
                                            </p>
                                        </div>
                                        <div className="flex justify-around">
                                            <a href="">
                                                <BiLogoInstagram className="text-2xl click" />
                                            </a>
                                            <a href="">
                                                <BiLogoTelegram className="text-2xl click" />
                                            </a>
                                            <a href="">
                                                <BiLogoGithub className="text-2xl click" />
                                            </a>
                                        </div>
                                        <div></div>
                                    </div>
                                </CourseInstructor>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <h2>loading</h2>
            )}
        </>
    )
}

export default page