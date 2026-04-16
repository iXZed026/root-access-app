"use client"
import Email from "next-auth/providers/email"
import { useState } from "react"
import { BiPlus, BiSend } from "react-icons/bi"
import { BsSend } from "react-icons/bs"
import { FaComments } from "react-icons/fa"


function CommentsHeader({ comments }: any) {

    const [showTextA, setShowTextA] = useState<boolean>(false)
    const [isAnimation, setIsAnimation] = useState<boolean>(false);

    function showSendComment() {
        setShowTextA(prev => !prev)
        setIsAnimation(true);
    }

    function sendComment() {
        const newComment = {
            id: comments.length + 1,
            title: "Great job!",
            fullName: "Sara",
            email: "sara@gmail.com",
            commentedAt:"2025/2/3",
            profile:"/images/course-npp-image.png"
        }
        comments.push(newComment)
        console.log(comments)
    }

    return (
        <div className="mb-5">
            <div className='fsc mb-1'>
                <div className='flex items-center gap-2 mb-5'>
                    <FaComments className='text-4xl' />
                    <h3 className='text-xl font-bold'>Comments</h3>
                </div>
                <div>
                    <button
                        className='fcc green-button text-xs font-semibold cursor-pointer click opacity'
                        onClick={showSendComment}
                    >
                        <BiPlus className="text-lg" />
                        <span>Add Comment</span>
                    </button>
                </div>
            </div>

            <div
                className={`${isAnimation && showTextA ? "open-send-comment" : "close-send-comment"}`}
            >
                <div className="mb-3">
                    <textarea
                        className="
                            w-full
                            h-40
                            p-2 
                            text-sm 
                            rounded-lg 
                            border-[1px]
                            border-black/60
                            dark:border-white/60
                            bg-[var(--light-bg2)]
                             dark:bg-[var(--dark-bg)]
                            "
                        name="" id=""
                        placeholder="Add Your Comment"
                    >

                    </textarea>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={sendComment} className="fcc text-xs font-semibold cursor-pointer green-button click opacity gap-1">
                        Send
                        <BsSend className="text-lg gap-2" />
                    </button>
                    <button className="text-xs font-semibold cursor-pointer bg-red-600 click opacity px-4 py-2 rounded-lg">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CommentsHeader