"use client"
import Link from 'next/link'
import { CiFolderOn } from "react-icons/ci";
import { GrTransaction } from "react-icons/gr";
import { IoLogOutOutline } from "react-icons/io5";
import { usePathname } from 'next/navigation';
import { IoSettingsOutline } from "react-icons/io5";
import LogoutBtn from '../Buttons/LogoutBtn';

type TProps = {
    closeHumbMenu?: () => void
}

function ProfileLinks({ closeHumbMenu }: TProps) {

    const path = usePathname()

    const links = [
        {
            id: 1,
            title: "Profile",
            href: "/profile",
            icon: IoSettingsOutline,
        },
        {
            id: 2,
            title: "My Courses",
            href: "/profile/my-courses",
            icon: CiFolderOn,
        },
        {
            id: 3,
            title: "Transactions",
            href: "/profile/transactions",
            icon: GrTransaction,
        },
    ]

    return (
        <ul className='text-sm gap-5 flex flex-col relative  h-[100%] py-5 mb-10'>
            {links.map(link => (
                <li
                    className={`${path === link.href ? "font-extrabold px-2 border-l-3 border-l-[--var(--green-color)] text-[var(--green-color)] profile-link-animation" : ""}`}
                    key={link.id}
                >
                    <Link
                        className='flex items-center gap-2 pl-3  mb-2 hover:text-[var(--green-color)] transition-colors text-xs text-md'
                        href={link.href}
                        onClick={closeHumbMenu}
                    >
                        <link.icon className='md:size-7 size-6' />
                        {link.title}
                    </Link>
                </li>
            ))}
            <li
                className="text-red-500 absolute md:bottom-10 bottom-25">
                <LogoutBtn
                    className=''
                />
            </li>
        </ul>
    )
}

export default ProfileLinks