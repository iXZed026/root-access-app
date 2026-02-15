import { IChildren } from '@/types/Chilren'
import React from 'react'

function Container({ children }: IChildren) {
    return (
        <div
            className='w-[96%] xl:w-4/5 lg:w-[85%] md:w-[90%] mx-auto'
        >
            {children}
        </div>
    )
}

export default Container