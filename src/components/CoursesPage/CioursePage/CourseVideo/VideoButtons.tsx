import Link from 'next/link'
import { BiLeftArrowAlt, BiRightArrowAlt } from 'react-icons/bi'

function VideoButtons({ id, sessions, indexSession }: any) {

    return (
        <>
            <div>
                <Link
                    className={`course-button click ${indexSession == 0 ? "hidden" : "fcc"}`}
                    href={`/courses/${id}/${sessions[indexSession - 1]?.courseId}`}
                >
                    <BiLeftArrowAlt className='text-xl ' />
                    Prev
                </Link>
            </div>

            <div>
                <Link
                    className={`course-button click ${sessions.length - 1 == indexSession ? "hidden" : "fcc"}`}
                    href={`/courses/${id}/${sessions[indexSession + 1]?.courseId}`}>
                    Next
                    <BiRightArrowAlt className='text-xl ' />
                </Link>
            </div>
        </>
    )
}

export default VideoButtons