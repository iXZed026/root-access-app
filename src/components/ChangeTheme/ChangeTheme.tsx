"use client";
import { useEffect, useState } from "react";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";

function ChangeTheme() {
  const [isDark, setIsDark] = useState<boolean>(false);

  function changeThemeHandler(): void {
    setIsDark(prev => {
      const next: boolean = !prev;

      localStorage.setItem("darkTheme", String(next));
      updateHtmlTheme(next);

      return next;
    });
  }

  useEffect(() => {
    const saved: string | null = localStorage.getItem("darkTheme");

    if (saved !== null) {
      setIsDark(saved === "true");
    }
  }, []);

  function updateHtmlTheme(isDark: boolean): void {
    const html = document.documentElement;

    if (isDark) html.classList.add("dark");
    else html.classList.remove("dark");
  }

  return (
    <button className="click navbar-icon cursor-pointer" onClick={changeThemeHandler}>
      {isDark ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
    </button>
  );
}

export default ChangeTheme;