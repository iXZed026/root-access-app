"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

function ShowMoreCourses({ courseCount }: any) {

    const searchParams = useSearchParams()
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

    // تابع ساخت URL درست
    function buildUrl() {
        const params = new URLSearchParams(searchParams)
        params.set("to", count < courseCount ? count : courseCount)
        return `/courses?${params.toString()}`
    }

    return (
        <Link
            className="button-green-border"
            href={buildUrl()}
            onClick={showMoreHandler}
        >
            Show More
        </Link>
    )
}

export default ShowMoreCourses
