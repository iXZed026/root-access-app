"use client"
import React, { use, useEffect, useState } from 'react'

function CommentsFooter({ comments, setComments, onMore }: any) {

  const [showMoreCount, setShowMoreCount] = useState<number>(2)

  useEffect(() => {
    onMore(showMoreCount);
  }, [showMoreCount])


  function showMoreBtnHandler() {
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