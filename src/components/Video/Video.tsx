"use client"
import React, { useRef, useState } from 'react'
import { BiPlay } from 'react-icons/bi';

function Video({ src, thumbnail }: {
    src: string,
    thumbnail: string,
}) {

    const [playVideo, setPlayVideo] = useState<boolean>(false)
    const [videoImg, setVideoImg] = useState<string>(thumbnail)
    const videoRef = useRef<HTMLVideoElement>(null);


    function playVideoHandler(): void {
        if (!videoRef.current) return;
        setPlayVideo(true)
        videoRef.current.play()
    }



    return (
        <div className='mb-3'>

            <div className={`relative rounded-lg overflow-hidden ${playVideo ? "hidden" : "block"}`}>
                <img
                    className={`w-full`}
                    src="../../../images/course-no-image.png"
                    alt="Thumbnail"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                    {videoImg && (
                        <BiPlay
                            className='
                                text-8xl 
                                text-green-500 
                                cursor-pointer 
                                click opacity 
                                active:scale-500 
                                transition-all'
                            onClick={playVideoHandler}
                        />
                    )}
                </div>
            </div>
            <div className={`${playVideo ? "block" : "hidden"}`}>
                <video
                    src={src}
                    className={`w-full rounded-lg`}
                    ref={videoRef}
                    controls
                />
            </div>
        </div>

    )
}

export default Video;
