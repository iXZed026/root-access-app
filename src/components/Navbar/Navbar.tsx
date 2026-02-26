"use client"
import NavLinks from './NavLinks'
import Link from 'next/link'
import Container from '../Container/Container'
import Logo from '../Logo/Logo'
import ChangeTheme from '../ChangeTheme/ChangeTheme'
import { usePathname } from 'next/navigation'
import { useMyProfileContext } from '@/context/MyProfileProvider'
import { FaRegUser } from "react-icons/fa";
import { BsCart3 } from "react-icons/bs";
import ProfileSummery from './ProfileSummery'


function Navbar() {

    const path = usePathname();

    const myProfile = useMyProfileContext();


    return (
        <header
            className={`${path == "/login" || path == "/register" ? "hidden" : "header-utilites fcc md:mb-6 mb-1"}`}>
            <Container>
                <div className='fsc'>
                    <div className='fsc gap-11'>
                        <Logo />
                        <NavLinks />
                    </div>
                    <div className='fcc md:gap-6 gap-4'>
                        <ChangeTheme />
                        {myProfile && Object.keys(myProfile).length !== 0 ? (
                            <>
                                <div>
                                    <BsCart3
                                        className='navbar-icon'
                                    />
                                </div>
                                <div className='relative profile'>
                                    <Link href="/profile">
                                        <FaRegUser className='navbar-icon ' />
                                    </Link>
                                    <ProfileSummery />
                                </div>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className='button button-green-border'
                            >
                                Login | Signup
                            </Link>
                        )}
                    </div>
                </div>
            </Container>
        </header >
    )
}

export default Navbar