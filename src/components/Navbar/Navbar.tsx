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
import HumburgerMenu from './HumburgerMenu'


function Navbar() {

    const path = usePathname();

    const myProfile = useMyProfileContext();


    return (
        <header
            className={`${path == "/login" || path == "/register" ? "hidden" : "header-utilites fcc "}`}>
            <Container>
                <div className='fsc'>
                    <div className='fsc gap-11 md:w-auto w-full'>
                        <HumburgerMenu />
                        <div className='md:block hidden'>
                            <Logo />
                        </div>
                        <div className='md:block hidden'>
                            <NavLinks />
                        </div>

                    </div>
                    <div className='md:hidden md:flex-none flex items-center justify-center w-full '>
                        <Logo />
                    </div>
                    <div className='md:fcc fec md:gap-6 gap-2 md:w-auto w-full'>
                        <div className='md:flex md:items-end hidden'>
                            <ChangeTheme />
                        </div>
                        {/* {myProfile && Object.keys(myProfile).length !== 0 ? ( */}
                        {1 ? (
                            <>
                                <div>
                                    <Link href={`/cart`}>
                                        <BsCart3
                                            className='navbar-icon click'
                                        />
                                    </Link>
                                </div>
                                <div className='relative profile'>
                                    <Link href="/profile">
                                        <FaRegUser className='navbar-icon' />
                                    </Link>
                                    <ProfileSummery />
                                </div>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className='button green-button text-xs click'
                            >
                                Sign in
                            </Link>
                        )}
                    </div>
                </div>
            </Container>
        </header >
    )
}

export default Navbar