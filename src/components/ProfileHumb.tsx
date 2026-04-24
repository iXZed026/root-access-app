"use client"
import React, { useEffect, useRef, useState } from 'react'
import ProfileLinks from './ProfileLinks/ProfileLinks'
import Logo from './Logo/Logo';
import { FaAnglesLeft } from "react-icons/fa6";
import { FaAnglesRight } from "react-icons/fa6";

function ProfileHumb() {

    const [active, setActive] = useState<boolean>(false);

    const menuRef = useRef<HTMLDivElement>(null);

    const openHumbMenu = () => {
        setActive(true);
    }

    const closeHumbMenu = () => {
        setActive(false);
    }

    useEffect(() => {

        function clickHandler(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                closeHumbMenu()
            }
        }

        document.addEventListener("mousedown", clickHandler);

        return () => {
            document.removeEventListener("mousedown", clickHandler);
        }

    }, [])


    return (
        <div className={`md:hidden  top-0 left-0 z-20 fixed ${active ? "w-full bg-black/50" : ""}`}>
            <div className="flex items-center h-[100vh]">
                <div
                    className={`profile-humb-menu ${active ? "active-profile-menu" : "deactive-profile-menu"}`}
                    ref={menuRef}
                >
                    <div className={`${active ? "profile-humb-items" : "hidden"}`}>
                        <div className="mb-6">
                            <Logo />
                        </div>
                        <div>
                            <h2 className='py-1 text-xs'>Quick Access</h2>
                        </div>
                        <ProfileLinks closeHumbMenu={closeHumbMenu} />
                    </div>
                </div>
                <div
                    className={`${active ? "" : "fixed"} profile-humb-button  click`}
                    onClick={!active ? openHumbMenu : closeHumbMenu}
                >
                    <button className=' text-sm text-white dark:text-black'>
                        {active ? <FaAnglesLeft /> : <FaAnglesRight />}
                    </button>
                </div>
            </div>
        </div >
    )
}

export default ProfileHumb