import { TMyProfile, useMyProfileContext } from '@/context/MyProfileProvider';
import Link from 'next/link'
import { CiFolderOn } from "react-icons/ci";
import { GrTransaction } from "react-icons/gr";
import ProfileImage from '../ProfileImage/ProfileImage';
import LogoutBtn from '../Buttons/LogoutBtn';
import { IconType } from 'react-icons';

interface ILinks {
    id: number,
    title: string,
    href: string,
    icon: IconType,
}

function ProfileSummery() {

    const myProfile: TMyProfile = useMyProfileContext() as TMyProfile;

    if (!myProfile) return null

    const { name, userName, profileImage } = myProfile

    const links: ILinks[] = [
        {
            id: 1,
            title: "My Courses",
            href: "/profile/my-courses",
            icon: CiFolderOn,
        },
        {
            id: 2,
            title: "Transactions",
            href: "/profile/transactions",
            icon: GrTransaction,
        },
    ]

    return (
        <div className='profile-popup py-6.5'>
            <div
                className=" 
                    bg-[var(--light-bg)] 
                    dark:bg-[var(--dark-bg2)] 
                    p-5 
                    rounded-lg 
                    border-1 
                    border-gray-700/25 
                    dark:border-gray-300/25"
            >
                <div
                    className='flex items-start gap-4  mb-4'>
                    <ProfileImage
                        className='size-11 rounded-full object-fill'
                        src={profileImage}
                    />
                    <div className='text-sm flex flex-col gap-1'>
                        <span className='font-bold'>{name}</span>
                        <span
                            className='text-color'>
                            {userName}
                        </span>
                    </div>
                </div>
                <ul
                    className='
                        text-xs 
                        font-bold
                         border-y-1 
                        border-y-gray-700/20 
                        dark:border-y-gray-300/20 
                        py-5 
                        mb-3'
                >
                    <li className='mb-2'>
                        {links.map(link => (
                            <Link
                                className='
                                    flex 
                                    items-center
                                    gap-2 
                                    py-2 
                                    rounded-xl 
                                    px-1.5 
                                    transition-all 
                                    hover:bg-[var(--light-bg2)] 
                                    dark:hover:bg-gray-700/40'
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
                    <LogoutBtn
                        className='w-full py-2 '
                    />
                </div>
            </div>
        </div>
    )
}

export default ProfileSummery