"use client"
import useInput from "@/hooks/useInput"
import { useState } from "react"
import { BiPlus, BiSend } from "react-icons/bi"
import { BsSend } from "react-icons/bs"
import { FaComments } from "react-icons/fa"
import Modal from "../Modal/Modal"
import { TComment, TSetComment } from "@/context/CommentsProvider"
import { IComment } from "@/app/api/courses/route"
import { TMyProfile, useMyProfileContext } from "@/context/MyProfileProvider"

interface ICommentsHeader {
    comments: TComment[]
    setComments: React.Dispatch<React.SetStateAction<TComment[]>>
    id: number | string
}

function CommentsHeader({ comments, setComments, id }: ICommentsHeader) {

    const [showTextA, setShowTextA] = useState<boolean>(false)
    const [isAnimation, setIsAnimation] = useState<boolean>(false);
    const [showModal, setShowModal] = useState<boolean>(false)

    const myProfile = useMyProfileContext() as TMyProfile

    const [message, messageBinding, clearMessage] = useInput("");


    function showSendComment() {
        setShowTextA(prev => !prev)
        setIsAnimation(true);
    }

    async function sendComment() {

        if (message.trim().length < 1) return;

        const now = new Date();
        
        const newComment: TComment = {
            userId: comments.length + 1,
            message: message.trim(),
            fullName: myProfile?.name,
            email: myProfile.email,
            commentedAt: now.toISOString(),
            profile: myProfile.profileImage,
        }


        try {
            const res = await fetch(`http://localhost:3000/api/courses/${id}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newComment)
            })

            const data = await res.json();

            if (res.status === 200) {
                setComments((prev: TComment[]) => [newComment, ...prev]);
                clearMessage();
                setShowModal(true)
                setShowTextA(false)
                setTimeout(() => setShowModal(false), 6000)
            } else {
                console.error(data.message)
            }

        } catch (err) {
            console.error("Failed to fetch /api/courses/[id] POST", err)
        }


    }


    return (
        <>
            {showModal && <Modal isSuccess={true} message={"Your Comment sended Successfuly!"} />}
            <div className="mb-5">
                <div className='fsc mb-5'>
                    <div className='flex items-center gap-2 '>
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
                                border-2
                                border-black/60
                                dark:border-white/60
                                background1
                            "
                            name="" id=""
                            placeholder="Add Your Comment"
                            {...messageBinding}
                        >

                        </textarea>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={sendComment} className="fcc text-xs font-semibold cursor-pointer green-button click opacity gap-1">
                            Send
                            <BsSend className="text-lg gap-2" />
                        </button>
                        <button onClick={showSendComment} className="text-xs font-semibold cursor-pointer bg-red-600 click opacity px-4 py-2 rounded-lg">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CommentsHeader