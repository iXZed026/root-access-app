"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'

function ShowMoreCourses({ courseCount }: any) {

    const [count, setCount] = useState<number>(6)



    const showMoreHandler = () => {
        if (courseCount > count) {
            setCount(prev => prev + 3)
        } else {
            setCount(courseCount)

        }
    }

    useEffect(() => {
        setCount(6)
    }, [])

    return (
        <Link
            className="button-green-border"
            href={`courses?to=${count < courseCount ? count : courseCount}`}
            onClick={showMoreHandler}
        >
            Show More

        </Link>
    )
}

export default ShowMoreCourses