import Comments from '@/components/Comments/Comments'
import CommentsProvider from '@/context/CommentsProvider'
import React from 'react'

function CourseFooter({ comments,id }: any) {


    return (
        <div className='grid grid-cols-12'>
            <CommentsProvider>
                <Comments id={id} cmnt={comments.reverse()} />
            </CommentsProvider>
        </div>
    )
}

export default CourseFooter