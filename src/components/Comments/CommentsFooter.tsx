"use client"
import { TComment } from '@/context/CommentsProvider'
import React, { use, useEffect, useState } from 'react'

interface ICommentsFooterProps {
  comments: TComment[]
  onMore: (cnt: number) => void
}

function CommentsFooter({ comments, onMore }: ICommentsFooterProps) {

  const [showMoreCount, setShowMoreCount] = useState<number>(2)

  useEffect(() => {
    onMore(showMoreCount);
  }, [showMoreCount])


  function showMoreBtnHandler(): void {
    if (comments.length > showMoreCount) {
      setShowMoreCount(prev => prev + 3)
    } else {
      setShowMoreCount(comments.length)
    }
  }

  return (
    < div className='fcc' >
      {comments.length > showMoreCount && (
        <button
          className='green-button button opacity text-xs'
          onClick={showMoreBtnHandler}
        >
          Show more
        </button>

      )}
    </div >
  )
}

export default CommentsFooter