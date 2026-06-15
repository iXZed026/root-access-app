import { IComment, ICourse } from '@/app/api/courses/route';
import CourseBody from '@/components/CoursesPage/CioursePage/CourseBody/CourseBody';
import CourseFooter from '@/components/CoursesPage/CioursePage/CourseFooter/CourseFooter';
import CourseHeader from '@/components/CoursesPage/CioursePage/CourseHeader/CourseHeader';


async function Course({ params }: { params: { id: string } }) {

    const { id } = await params
    let course: ICourse | null = null;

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



    return (
        <>
            {course ? (
                <div className='overflow-hidden'>
                    <div className="page-animation">
                        <CourseHeader {...course} />
                        <CourseBody course={course} />
                        <CourseFooter id={course._id} comments={course.comments.reverse()} />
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