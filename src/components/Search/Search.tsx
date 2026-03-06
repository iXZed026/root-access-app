"use client"
import React from 'react'
import { VscSearch } from "react-icons/vsc";

function Search() {
    return (
        <form action="" className='w-full'>
            <div className='fcc relative bg-[var(--light-bg)] dark:bg-[var(--dark-bg2)] min-h-10 border-1 border-gray-600/30 rounded-md'>
                <input
                    className='w-full outline-0 p-3.5'
                    type="text"
                    placeholder='Search for a course...'
                />
                <button className='click border-1 border-gray-700/30 bg-[var(--green-color)] absolute right-0 w-12 h-full fcc cursor-pointer rounded-r-md hover:opacity-75 transition-all'>
                    <VscSearch className='size-5'/>
                </button>
            </div>
        </form>
    )
}

export default Search