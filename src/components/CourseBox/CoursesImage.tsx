"use client"
import React, { useEffect, useState } from 'react'

function CoursesImage({ courseImage }: { courseImage: string }) {

    const [imgSrc, setImgSrc] = useState<string>(courseImage || "/images/course-no-image.png");

    useEffect(() => {
        setImgSrc(courseImage || "/images/course-no-image.png");
    }, [courseImage]);

    return (
        <img
            className='sm:rounded-xl rounded-md sm:h-auto h-full w-full'
            src={imgSrc}
            onError={() => {
                setImgSrc("/images/course-no-image.png");
            }}
            alt="course img"
        />
    )
}

export default CoursesImage