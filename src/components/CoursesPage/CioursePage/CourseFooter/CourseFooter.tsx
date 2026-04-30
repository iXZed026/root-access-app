import { IComment } from '@/app/api/courses/route'
import Comments from '@/components/Comments/Comments'
import CommentsProvider from '@/context/CommentsProvider'

interface ICourseFooterProps {
    comments: IComment[],
    id: number | string,
}

function CourseFooter({ comments, id }: ICourseFooterProps) {


    return (
        <div className='grid grid-cols-12'>
            <CommentsProvider>
                <Comments id={id} cmnt={comments} />
            </CommentsProvider>
        </div>
    )
}

export default CourseFooter