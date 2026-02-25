"use client"
import Link from 'next/link'
import { CiFolderOn } from "react-icons/ci";
import { GrTransaction } from "react-icons/gr";
import { IoLogOutOutline } from "react-icons/io5";
import { usePathname } from 'next/navigation';
import { IoSettingsOutline } from "react-icons/io5";


function ProfileLinks() {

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
            href: "/",
            icon: GrTransaction,
        },
    ]

    return (
        <ul className='text-sm gap-3 flex md:flex-col relative  h-[100%] py-5 mb-10'>
            {links.map(link => (
                <li
                    className={`${path === link.href ? "font-extrabold px-2 border-l-3 border-l-[--var(--green-color)] text-[var(--green-color)] profile-link-animation" : ""}`}
                    key={link.id}
                >
                    <Link
                        className='flex items-center md:gap-2 gap-0.5 md:pl-3 pl-0.1 py-.5 mb-2 hover:text-[var(--green-color)] transition-colors text-xs text-md'
                        href={link.href}>
                        <link.icon className='md:size-7 size-5' />
                        {link.title}
                    </Link>
                </li>
            ))}
            <li
                className="text-red-500 absolute bottom-5">
                <Link
                    className='flex items-center md:gap-2 gap-0.5 md:pl-3 pl-0.1 py-.5 mb-2 hover:text-red-400 transition-colors text-xs text-md'
                    href={""}>
                    <IoLogOutOutline className='md:size-7 size-5' />
                    Logout
                </Link>
            </li>
        </ul>
    )
}

export default ProfileLinks