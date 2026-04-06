"use client";
import { useEffect, useState } from "react";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

function ChangeTheme() {
  const [isDark, setIsDark] = useState(false);

  function changeThemeHandler() {
    setIsDark(prev => {
      const next = !prev;

      localStorage.setItem("darkTheme", String(next));
      updateHtmlTheme(next);

      return next;
    });
  }

  useEffect(() => {
    const saved = localStorage.getItem("darkTheme");

    if (saved !== null) {
      setIsDark(saved === "true");
    }
  }, []);

  function updateHtmlTheme(isDark: boolean) {
    const html = document.documentElement;

    if (isDark) html.classList.add("dark");
    else html.classList.remove("dark");
  }

  return (
    <button className="click md:block hidden navbar-icon cursor-pointer" onClick={changeThemeHandler}>
      {isDark ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
    </button>
  );
}

export default ChangeTheme;