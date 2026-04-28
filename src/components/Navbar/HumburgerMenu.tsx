"use client"
import React, { useEffect, useRef, useState } from 'react'
import { CgMenu } from 'react-icons/cg'
import NavLinks from './NavLinks'
import ChangeTheme from '../ChangeTheme/ChangeTheme'
import Logo from '../Logo/Logo'

function HumburgerMenu() {

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [animationEnabled, setAnimationEnabled] = useState<boolean>(false)

  const navRef = useRef<HTMLDivElement | null>(null)


  useEffect(() => {
    setAnimationEnabled(false)
  }, [])

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent): void => {
      const target = e.target as Node
      if (navRef.current && !navRef.current.contains(target)) {
        closeNavbar()
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const openNavbar = (): void => {
    setAnimationEnabled(true)
    setIsOpen(true)
  }

  const closeNavbar = (): void => {
    setAnimationEnabled(true)
    setIsOpen(false)
  }

  return (
    <div className='md:hidden block'>
      <CgMenu
        className='sm:text-4xl text-3xl cursor-pointer click'
        onClick={openNavbar}
      />
      <div className='w-full'>
        <div className={
          `${isOpen === false ?
            "hidden" :
            `
              w-full
              h-[100vh] 
              fixed 
              top-0
              left-0 
              bg-black/40
              z-30
              `
          }`}
        >
          {/* BLACK SCREEN */}
        </div>
        <div
          className={
            `humb-navbar ${animationEnabled ? isOpen ? "openNavbar" : "closeNavbar" : "hidden"}
          `}
          ref={navRef}
        >
          <div className='py-9 fcc'>
            <Logo />
          </div>
          <div>
            <div className='mb-10'>
              <h3 className='mb-5 font-bold'>Links</h3>
              <NavLinks setIsOpen={setIsOpen} />
            </div>
            <div className=''>
              <h3 className='mb-5 font-bold'>Theme</h3>
              <div className='fsc'>
                <span className='text-sm'>Mode</span>
                <ChangeTheme />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HumburgerMenu