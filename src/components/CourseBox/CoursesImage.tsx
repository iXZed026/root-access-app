"use client"
import React, { useState } from 'react'

function CoursesImage({ courseImage }: { courseImage: string }) {

    const [src, setSrc] = useState<string>("../../images/course-no-image.png")


    return (
        <img
            className='sm:rounded-xl rounded-md sm:h-auto h-full w-full'
            src={src}
            onLoad={() => {
                setSrc("../../images/course-no-image.png")
            }}
            onError={() => {
                setSrc("../../images/course-no-image.png")
            }}
            alt="course img"
        />
    )
}

export default CoursesImage