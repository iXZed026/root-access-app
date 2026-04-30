import { IVideo } from '@/app/api/courses/route'
import Link from 'next/link'
import { BiLeftArrowAlt, BiRightArrowAlt } from 'react-icons/bi'

interface IVideoButtonsProps {
    id: string | number
    sessions: IVideo[]
    indexSession: number
}

function VideoButtons({ id, sessions, indexSession }: IVideoButtonsProps) {

    const prevSession = sessions[indexSession - 1];
    const nextSession = sessions[indexSession + 1];

    return (
        <>
            <div>
                <Link
                    className={`course-button click ${indexSession == 0 ? "hidden" : "fcc"}`}
                    href={`/courses/${id}/${prevSession?.courseId}`}
                >
                    <BiLeftArrowAlt className='text-xl ' />
                    Prev
                </Link>
            </div>

            <div>
                <Link
                    className={`course-button click ${sessions.length - 1 == indexSession ? "hidden" : "fcc"}`}
                    href={`/courses/${id}/${nextSession?.courseId}`}>
                    Next
                    <BiRightArrowAlt className='text-xl ' />
                </Link>
            </div>
        </>
    )
}

export default VideoButtons