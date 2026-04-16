import React from 'react'
import CommentsHeader from './CommentsHeader'
import CommentsBody from './CommentsBody'
import CommentsFooter from './CommentsFooter'

function Comments({ comments }: any) {
  return (
    <div className='lg:col-span-8 col-span-12 p-5 bg-[var(--light-bg)] dark:bg-[var(--dark-bg2)] rounded-lg gap-5'>
      <CommentsHeader comments={comments}/>
      <CommentsBody comments={comments}/>
      <CommentsFooter />
    </div>
  )
}

export default Comments