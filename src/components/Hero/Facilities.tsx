import React from 'react'
import { SiConcourse } from "react-icons/si";
import { FaComputer } from "react-icons/fa6";
import { SiCyberdefenders } from "react-icons/si";

function Facilities() {

    const facilities = [
        { id: 1, title: "Various topics", icon: SiConcourse },
        { id: 2, title: "Special training", icon: SiCyberdefenders },
        { id: 3, title: "IT", icon: FaComputer },
    ]

    return (
        <div className='fsc text-gray-700 dark:text-gray-400'>
            {facilities.map(facilitie => (
                <div className='fcc gap-2 font-semibold' key={facilitie.id}>
                    <facilitie.icon className='md:size-7 size-6 text-[var(--green-color)]' /> 
                    <span
                        className='md:text-sm text-xs font-bold '
                    >
                        {facilitie.title}

                    </span>
                </div>
            ))}
        </div>
    )
}

export default Facilities