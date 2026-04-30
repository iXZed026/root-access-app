"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CountQueuingStrategy } from 'stream/web'

function ShowMoreCourses({ courseCount }: { courseCount: number }) {

    const searchParams = useSearchParams();
    const to: number = Number(searchParams.get("to"));
    const [count, setCount] = useState<number>(to + 6)

    const showMoreHandler = (): void => {
        if (courseCount > count) {
            setCount(prev => prev + 6)
        } else {
            setCount(courseCount)
        }
    }

    function buildUrl(): string {
        const params = new URLSearchParams(searchParams?.toString() ?? '')
        params.set("to", String(count < courseCount ? count : courseCount))
        return `/courses?${params.toString()}`
    }


    return (
        <Link
            href={buildUrl()}
            scroll={false}
            className="green-button click"
            onClick={showMoreHandler}
        >
            Show More
        </Link>
    )
}

export default ShowMoreCourses
