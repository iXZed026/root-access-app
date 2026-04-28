"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Dispatch, SetStateAction } from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { GrNext } from 'react-icons/gr';

interface IChangeThemeProps {
    setIsOpen?: Dispatch<SetStateAction<boolean>>
}

interface IPage {
    id: number,
    pageName: string,
    href: string,
}

function NavLinks(props: IChangeThemeProps) {

    const { setIsOpen } = props;

    const path = usePathname();

    const pages: IPage[] = [
        { id: 1, pageName: "Home", href: "/" },
        { id: 2, pageName: "Courses", href: "/courses?category=all&to=6" },
        { id: 3, pageName: "About", href: "/about" },
    ]

    return (
        <nav className='text-sm'>
            <ul className='md:flex-row flex  flex-col md:gap-6 gap-3'>
                {pages.map(page => (
                    <li key={page.id}>
                        <Link
                            href={page.href}
                            className={
                                `
                                w-full 
                                fsc
                                hover:text-[var(--green-color)] 
                                transition-all 
                                py-1 
                                click
                                ${path === page.href ? "font-extrabold" : ""}
                                `}
                            onClick={() => setIsOpen && setIsOpen(false)}
                        >
                            {page.pageName}
                            <GrNext className='md:hidden' />
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default NavLinks

