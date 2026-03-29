"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

function NavLinks() {

    const path = usePathname();

    const pages = [
        { id: 1, pageName: "Home", href: "/" },
        { id: 2, pageName: "Courses", href: "/courses?category=all&to=3" },
        { id: 3, pageName: "About", href: "/about" },
    ]

    return (
        <nav className='text-sm md:block hidden'>
            <ul className='fcc gap-6'>
                {pages.map(page => (
                    <li className='click' key={page.id}>
                        <Link
                            href={page.href}
                            className={`hover:text-[var(--green-color)] transition-all ${path === page.href ? "font-extrabold" : ""}`}
                        >
                            {page.pageName}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default NavLinks