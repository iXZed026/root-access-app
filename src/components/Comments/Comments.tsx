"use client"
import CommentsHeader from './CommentsHeader'
import CommentsBody from './CommentsBody'
import CommentsFooter from './CommentsFooter'
import { Dispatch, SetStateAction, useState } from 'react'
import { TComment, TSetComment } from '@/context/CommentsProvider'

interface ICoummentsProps {
  cmnt: TComment[],
  id: number | string,
}



function Comments({ cmnt, id }: ICoummentsProps) {

  const [comments, setComments] = useState<TComment[]>(cmnt)
  const [showMoreCount, setShowMoreCount] = useState<number | null>(null)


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
          background2
          rounded-lg 
          gap-5'
    >
      {comments ? (
        <>
          <CommentsHeader id={id} comments={comments} setComments={setComments} />
          <CommentsBody comments={comments} showMoreCount={showMoreCount} />
          <CommentsFooter comments={comments} onMore={getShowMoreHandler} />
        </>

      ) : (
        <h2>Loading...</h2>
      )}
    </div>
  )
}

export default Comments