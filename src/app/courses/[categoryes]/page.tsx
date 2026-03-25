import CourseBox from '@/components/CourseBox/CourseBox';
import React from 'react'

async function Catgegory({ params }: any) {

    const { categoryes } = await params

    let courses = [];

    try {
        const res = await fetch(`http://localhost:3000/api/courses/${categoryes}`)
        if (res.status === 200) {
            const data = await res.json();
            courses = data.data
            console.log(courses)
        } else {
            const data = await res.json();
            console.log(data.message)
        }
    }
    catch (err) {
        console.error("Failed to fetch [category]", err)
    }
    return (
        <div>
            <div className="courses">
                {courses.length > 0 ? (
                    courses.map((course: any) => <CourseBox key={course.id} {...course} />
                    ))
                    : (
                        <h2>loading....</h2>
                    )}
            </div>
        </div>
    )
}

export default Catgegory