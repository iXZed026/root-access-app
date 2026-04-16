"use client"
import React, { useState } from 'react'

function CommentsBody({ comments }: any) {

  const [getComments, setGetComments] = useState<any>(comments)

  return (
    <>
      {getComments.map((comment: any) => (
        <div
          className='
          bg-[var(--light-bg2)]
          dark:bg-[var(--dark-bg)]
          rounded-lg
          mb-3 
          p-4'
          key={comment.userId}
        >
          <div className='flex gap-2'>
            <div>
              <img
                className='rounded-full w-10 h-10'
                src={`../../..${comment.profile}`}
                alt="User profile"
              />
            </div>
            <div className='text-xs flex flex-col gap-1'>
              <h5 className='font-semibold'>{comment.fullName}</h5>
              <span className='text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)]'>
                {comment.commentedAt}
              </span>
            </div>
          </div>

          <div className='py-5'>
            <p
              className='text-sm text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)]'
            >
              {comment.message}

            </p>
          </div>
        </div>
      ))}
    </>
  )
}

export default CommentsBody