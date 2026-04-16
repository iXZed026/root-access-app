import Comments from '@/components/Comments/Comments'
import React from 'react'

function CourseFooter({ comments }: any) {


    return (
        <div className='grid grid-cols-12'>
            <Comments comments={comments}/>
        </div>
    )
}

export default CourseFooter