import Comments from '@/components/Comments/Comments';
import VideoButtons from '@/components/CoursesPage/CioursePage/CourseVideo/VideoButtons';
import Video from '@/components/Video/Video';
import Link from 'next/link';
import { BiPlay, BiVideo } from 'react-icons/bi';
import { BsBox } from 'react-icons/bs';

async function CourseVideo({ params }: any) {
    const { id, videoId } = await params;

    let video = null;
    let sessions = null;
    let indexSession: number | null = null;


    try {
        const res = await fetch(`http://localhost:3000/api/courses/${id}/${videoId}`);
        const data = await res.json();
        if (res.status === 200) {
            video = data.data
            console.log("videooooooooooooo", video)
            sessions = data.sessions
            indexSession = sessions.findIndex((session: any) => {
                return session.courseId == videoId
            })

        }

    } catch (err) {
        console.error("Faild to Fetch /course/[id]/[videoId]: ", err)
    }


    return (
        <>
            {
                video ? (
                    <div className='overflow-hidden min-h-[100vh] mt-10 select-none' >
                        <div className='page-animation'>
                            <div className='grid grid-cols-12 gap-5 '>
                                <div className='lg:col-span-8 md:col-span-7 col-span-12'>
                                    <Video src={video.src} thumbnail={video.videoThumbnail} />
                                    <div
                                        className='
                                            md:px-5 
                                            py-5 
                                            px-2
                                            bg-[var(--light-bg)]
                                            dark:bg-[var(--dark-bg2)]  
                                            rounded-lg
                                        '

                                    >
                                        <div className='fsc mb-10 md:font-semibold'>
                                            <h2 className='md:text-lg flex items-center gap-2'>
                                                <BiVideo className='md:text-3xl text-2xl'/>
                                                {video.title}
                                            </h2>
                                            <span className='text-sm text-[var(--green-color)]'>
                                                Chapter {typeof indexSession == "number" && (indexSession + 1)}
                                            </span>
                                        </div>
                                        <div className='fsc'>
                                            {typeof indexSession == "number" && (
                                                <VideoButtons id={id} sessions={sessions} indexSession={indexSession} />
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className='
                                        xl:px-5
                                        lg:px-3
                                        py-5 
                                        px-2
                                        lg:col-span-4 
                                        md:col-span-5
                                        col-span-12 
                                        bg-[var(--light-bg)]
                                        dark:bg-[var(--dark-bg2)]
                                        rounded-lg
                                        '
                                >
                                    <div className=' mb-10 flex items-center gap-2'>
                                        <BsBox className='text-2xl' />
                                        <h2 className='font-semibold'>Sessions</h2>
                                    </div>
                                    <div>
                                        {sessions && (
                                            sessions.map((session: any) => (
                                                <Link
                                                    href={`/courses/${id}/${session.courseId}`}
                                                    className={`
                                                        fsc 
                                                        px-3
                                                        py-5
                                                        mb-5 
                                                        text-sm
                                                        bg-[var(--light-bg2)]
                                                        dark:bg-[var(--dark-bg)]
                                                        rounded-r-lg
                                                        ${session.courseId == videoId && "border-l-4 border-l-[var(--green-color)]"}
                                                        click
                                                        `}
                                                    key={session.courseId}
                                                >
                                                    <h4 className='line-clamp-1'>{session.title}</h4>
                                                    <div>
                                                        <BiPlay className='text-lg' />
                                                    </div>
                                                </Link>

                                            ))
                                        )}
                                    </div>

                                </div>
                                <div className='lg:col-span-8 md:col-span-7 col-span-12'>
                                    <Comments id={id} cmnt={video.comments} />
                                </div>

                            </div>
                        </div>
                    </div>
                ) : (
                    <h2>loading...</h2>
                )
            }
        </>
    )
}

export default CourseVideo