"use client"
import React, { useRef } from 'react'

function Video({ src }: { src: string }) {

    const videoRef = useRef<HTMLVideoElement>(null);

    function play() {
        videoRef.current?.play();
    }

    function pause() {
        videoRef.current?.pause();
    }

    const forward10 = () => {
        if (!videoRef.current) return;
        videoRef.current.currentTime += 10; 
    };
    return (
        <>
            <video
                src={src}
                className='w-full rounded-lg'
                ref={videoRef}
            >

            </video><br />
            {/* <button onClick={play}>play</button><br />
            <button onClick={pause}>pause</button><br />
            <button onClick={forward10}>forward10</button><br /> */}
        </>

    )
}

export default Video