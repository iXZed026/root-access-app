import { IVideo } from '@/app/api/courses/route'
import Link from 'next/link'
import { BiPlay } from 'react-icons/bi'
import { BsBox } from 'react-icons/bs'
import CourseSessions from './CourseSessions'

interface ICourseVideosProps {
    videos: IVideo[],
    _id: number | string
}

function CourseVideos({ videos, _id }: ICourseVideosProps) {


    return (
        <div
            className='
                md:px-5 
                py-5
                px-3
                lg:col-span-8 
                col-span-12 
                background2
                rounded-lg'
        >
            <div className='mb-10'>
                <h3 className='flex items-center gap-2 font-extrabold text-lg'>
                    <BsBox className='text-2xl' />
                    <span>Sessions</span>
                </h3>
            </div>
            <div>
                {videos.map((video: IVideo, count: number) => (
                    <div key={count}>
                        <CourseSessions video={video} count={count} _id={_id} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CourseVideos