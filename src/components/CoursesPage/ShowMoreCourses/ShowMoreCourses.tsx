"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

function ShowMoreCourses({ courseCount }: any) {

    const searchParams = useSearchParams()
    const to = Number(searchParams.get("to"));
    const [count, setCount] = useState<number>(to + 3)

    const showMoreHandler = () => {
        if (courseCount > count) {
            setCount(prev => prev + 3)
        } else {
            setCount(courseCount)
        }
    }


    function buildUrl() {
        const params = new URLSearchParams(searchParams)
        params.set("to", count < courseCount ? count : courseCount)
        return `/courses?${params.toString()}`
    }

    return (
        <Link
            href={buildUrl()}
            scroll={false}
            className="button-green-border"
            onClick={showMoreHandler}
        >
            Show More
        </Link>
    )
}

export default ShowMoreCourses
