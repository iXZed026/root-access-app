"use client"

import { TComment } from "@/context/CommentsProvider"

interface ICommentsBodyProps {
  comments: TComment[],
  showMoreCount: number | null,
}

function CommentsBody({ comments, showMoreCount }: ICommentsBodyProps) {

  return (
    <>
      {showMoreCount ? (
        comments.slice(0, showMoreCount).map((comment: TComment, key: number) => (
          <div
            className='
              comment
              background1
              rounded-lg
              mb-5
              p-4'
            key={key}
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
                <span className='text-color'>
                  {comment.commentedAt}
                </span>
              </div>
            </div>

            <div className='py-5'>
              <p
                className='text-sm text-color whitespace-pre-wrap wrap-break-word'
              >
                {comment.message}

              </p>
            </div>
          </div>
        ))
      ) : (
        <h2>loading...</h2>
      )}
    </>
  )
}

export default CommentsBody