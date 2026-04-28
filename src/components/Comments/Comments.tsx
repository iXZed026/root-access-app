"use client"
import CommentsHeader from './CommentsHeader'
import CommentsBody from './CommentsBody'
import CommentsFooter from './CommentsFooter'
import { useState } from 'react'


function Comments({ cmnt, id }: any) {

  const [comments, setComments] = useState(cmnt)
  const [showMoreCount, setShowMoreCount] = useState<number | null>(null)

  console.log("comments: ", comments);
  console.log("cmnt: ", cmnt);

  function getShowMoreHandler(cnt: number): void {
    setShowMoreCount(cnt)
  }

  return (
    <div
      className='
        lg:col-span-8 
        col-span-12 
        md:px-5
        py-5
        px-2 
        bg-[var(--light-bg)]
        dark:bg-[var(--dark-bg2)] 
        rounded-lg 
        gap-5'
    >
      {comments ? (
        <>
          <CommentsHeader id={id} comments={comments} setComments={setComments} />
          <CommentsBody comments={comments} showMoreCount={showMoreCount} />
          <CommentsFooter cmnt={cmnt} comments={comments} setComments={setComments} onMore={getShowMoreHandler} />
        </>

      ) : (
        <h2>Loading...</h2>
      )}
    </div>
  )
}

export default Comments