"use client"
import { IChildren } from '@/types/Chilren';
import { usePathname } from 'next/navigation';

function FooterWrapper({ children }: IChildren) {

    const path = usePathname();

    return (
        <footer className={`${path == "/login" || path == "/register" ? "hidden" : "footer"}`}>
            {children}
        </footer>

    )
}

export default FooterWrapper