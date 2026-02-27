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
        <div className='fsc text-[var(--lightBlack-color)] dark:text-[var(--lightWhite-color)]'>
            {facilities.map(facilitie => (
                <div className='fcc gap-1' key={facilitie.id}>
                    <facilitie.icon className='size-7' />
                    <span
                        className='text-sm font-bold'
                    >
                        {facilitie.title}

                    </span>
                </div>
            ))}
        </div>
    )
}

export default Facilities