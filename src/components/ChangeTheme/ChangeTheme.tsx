"use client"
import { useEffect, useState } from 'react';
import { MdOutlineDarkMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";

function ChangeTheme() {

    const [isDark, setIsDark] = useState<boolean>(false);

    function changeThemeHandler() {
        setIsDark(prev => {
            const next = !prev;

            checkIsDark(next)

            localStorage.setItem("darkTheme", JSON.stringify(next));

            return next;
        });
    }




    useEffect(() => {
        const getIsDarkLS = JSON.parse(localStorage.getItem("darkTheme") as string)

        if (getIsDarkLS != "null") {
            setIsDark(getIsDarkLS)
            checkIsDark(getIsDarkLS)
        }

    }, [])

    function checkIsDark(getIsDarkLS: boolean) {
        const html = document.documentElement;
        html.className = getIsDarkLS ? "dark" : ""
    }




    return (
        <button
            className='navbar-icon cursor-pointer'
            onClick={changeThemeHandler}
        >
            {isDark ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
        </button>
    )
}

export default ChangeTheme