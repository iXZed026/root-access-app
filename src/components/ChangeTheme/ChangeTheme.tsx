"use client"
import { IOnClickButton } from '@/types/Events';
import React, { useState } from 'react'
import { MdOutlineDarkMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";

function ChangeTheme() {

    const [isDark, setIsDark] = useState<boolean>(false);

    const changeThemeHandler = (e: IOnClickButton) => {

        const html = document.documentElement;

        if (isDark) {
            html.className = "dark"
        } else {
            html.className = ""
        }

        setIsDark((prev => !prev))

    }


    return (
        <button
            className='navbar-icon cursor-pointer'
            onClick={changeThemeHandler}
        >
            {isDark ? <MdOutlineDarkMode /> : <MdOutlineLightMode />}
        </button>
    )
}

export default ChangeTheme