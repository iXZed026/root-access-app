import { useMyProfileContext } from '@/context/MyProfileProvider';
import Link from 'next/link'
import React from 'react'
import { CiFolderOn } from "react-icons/ci";
import { GrTransaction } from "react-icons/gr";
import { IoLogOutOutline } from "react-icons/io5";
import ProfileImage from '../ProfileImage/ProfileImage';

function ProfileSummery() {

    const myProfile = useMyProfileContext();

    if (!myProfile) return null

    const { name, userName, profileImage } = myProfile

    const links = [
        {
            id: 1,
            title: "My Courses",
            href: "/my-courses",
            icon: CiFolderOn,
        },
        {
            id: 2,
            title: "Transactions",
            href: "/transactions",
            icon: GrTransaction,
        },
    ]

    return (
        <div className='profile-popup py-6.5'>
            <div className=" bg-[var(--ligt-bg)] dark:bg-[var(--dark-bg2)] p-5 rounded-lg border-1 border-gray-700/25 dark:border-gray-300/25">
                <div
                    className='flex items-start gap-4  mb-4'>
                    <ProfileImage
                        className='size-11 rounded-full object-fill'
                        src={profileImage}
                    />
                    <div className='text-sm flex flex-col gap-1'>
                        <span className='font-bold'>{name}</span>
                        <span
                            className='text-[var(--ligtBlack-color)] dark:text-[var(--lightWhite-color)]'>
                            {userName}
                        </span>
                    </div>
                </div>
                <ul
                    className='text-xs font-bold border-y-1 border-y-gray-700/20 dark:border-y-gray-300/20 py-5 mb-3'
                >
                    <li className='mb-2'>
                        {links.map(link => (
                            <Link
                                className='flex items-center gap-2 py-2 rounded-xl px-1.5 transition-all hover:bg-[var(--light-bg2)] dark:hover:bg-gray-700/40'
                                href={link.href}
                                key={link.id}
                            >
                                <link.icon className='text-2xl' />
                                {link.title}
                            </Link>
                        ))}
                    </li>
                </ul>
                <div className='text-xs font-extrabold '>
                    <button
                        className='w-full py-2 text-red-500 cursor-pointer hover:text-red-400 transition-all flex items-center gap-1'
                    >
                        <IoLogOutOutline className='text-2xl' />
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProfileSummery