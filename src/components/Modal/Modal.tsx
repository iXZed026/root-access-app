import { IModal } from '@/types/Modal';
import React from 'react'
import { IoMdCheckmarkCircle } from "react-icons/io";
import { MdCancel } from "react-icons/md";

function Modal({ isSuccess, isShow, message }: IModal) {
    return (
        <div
            className={`
                    modal 
                    md:top-20 
                    top-0 
                    md:right-[10%]
                    right-0 
                    md:w-auto 
                    w-full 
                    text-left 
                    z-3 
                    background1
                    border-1
                    border-black/25
                    dark:border-white/15
                    relative`}>
            <div>
                {isSuccess ? (
                    <IoMdCheckmarkCircle className='text-3xl text-green-500' />
                ) : (
                    <MdCancel className='text-3xl text-red-500' />
                )
                }
            </div>
            <div>
                <h4 className='text-sm mb-0.5 font-bold'>{isSuccess ? "Successful" : "Unsuccessful"}</h4>
                <p className='w-full md:w-80 text-sm font-semibod [word-spacing:2px]'>{message}</p>
            </div>
            <div className={`w-0 h-0.5 ${isSuccess ? "bg-green-600" : "bg-red-600"} absolute  left-0 bottom-0 modal-line`}>
                {/* GREEN LINE */}
            </div>
        </div>
    )
}

export default Modal