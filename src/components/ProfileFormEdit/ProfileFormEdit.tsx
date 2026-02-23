"use client"
import { useMyProfileContext } from '@/context/MyProfileProvider';
import React from 'react'
import { FaRegEdit } from "react-icons/fa";
import { CgNametag } from "react-icons/cg";
import { MdOutlineManageAccounts } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";

function ProfileFormEdit() {

    const { name, userName, email, createdAt, profileImage } = useMyProfileContext();

    return (
        <form action="" className='fcc flex-col gap-5 w-[400px] mx-auto'>
            <div className='py-4'>
                <label
                    htmlFor="profile"
                    className=' cursor-pointer'
                >
                    <img
                        className='size-25 object-fill rounded-full mb-3'
                        src={profileImage}
                        alt="profile"
                    />
                    <input id='profile' className='hidden' type="file" />
                    <div className='fcc gap-1 text-xs font-semibold hover:text-[var(--green-color)] hover:opacity-90 transition-colors'>
                        <FaRegEdit className='size-4' />
                        Change Profile
                    </div>
                </label>
            </div>
            <div className='w-[80%] fcc flex-col gap-2 mb-3'>
                <div className='w-full rounded-md border-1 border-gray-800/30 dark:border-gray-300/30 fsc relative'>
                    <input
                        className='w-full input outline-none  p-3 rounded-md'
                        type="text"
                        placeholder='Fullname...'
                        maxLength={40}
                        value={name}
                    />
                    <CgNametag
                        className='absolute right-2 text-gray-800/80 dark:text-gray-400/70 text-2xl'
                    />
                </div>
                <div className='w-full rounded-md border-1 border-gray-800/30 dark:border-gray-300/30 bg-gray-300 dark:bg-[var(--dark-bg)] fsc relative'>
                    <input
                        className='w-full input outline-none  p-3 rounded-md'
                        type="text"
                        disabled
                        value={userName}
                    />
                    <MdOutlineManageAccounts
                        className='absolute right-2 text-gray-800/80 dark:text-gray-400/70 text-2xl'
                    />
                </div>
                <div className='w-full rounded-md border-1 border-gray-800/30 dark:border-gray-300/30 bg-gray-300 dark:bg-[var(--dark-bg)] fsc relative'>
                    <input
                        className='w-full input outline-none  p-3 rounded-md'
                        type="text"
                        disabled
                        value={email}
                    />
                    <MdOutlineMail
                        className='absolute right-2 text-gray-800/80 dark:text-gray-400/70 text-2xl'
                    />
                </div>
                <div className='w-full text-xs'>
                    <span>Create At</span><br />
                    <div className='flex items-center gap-1'>
                        <span className='pl-3 text-[var(--green-color)] text-xl font-extrabold'>-</span>
                        <span className='font-bold'>{createdAt?.replace("T", " ")}</span>
                    </div>
                </div>
            </div>
            <div>
                <button
                    className='bg-[var(--green-color)] text-[var(--black-color)] text-xs font-bold cursor-pointer px-2 py-2.5 rounded-lg'
                >
                    Save Changes
                </button>
            </div>
        </form>

    )
}

export default ProfileFormEdit