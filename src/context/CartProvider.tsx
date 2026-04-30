"use client"
import React, { createContext, useContext, useEffect, useState } from 'react'
import { IChildren } from '@/types/Chilren'
import { ICourse } from '@/app/api/courses/route'

export type TCart = ICourse
export type TSetCart = React.Dispatch<React.SetStateAction<TCart[]>>

const CartsContext = createContext<TCart[] | null>(null)
const SetCsartContext = createContext<TSetCart | null>(null)

function CartProvider({ children }: IChildren) {

    const [carts, setCarts] = useState<TCart[]>([])

    useEffect(() => {
        const getCartLS = JSON.parse(localStorage.getItem("carts") as string)
        if (getCartLS) {
            setCarts(getCartLS)
        }
    }, [])

    return (
        <CartsContext.Provider value={carts}>
            <SetCsartContext.Provider value={setCarts}>
                {children}
            </SetCsartContext.Provider>
        </CartsContext.Provider>
    )
}


export function UseCartsContext(): TCart[] | null {
    const context = useContext(CartsContext)
    if (!context) return null;
    return context
}

export function UseSetCartsContext(): TSetCart | null {
    const context = useContext(SetCsartContext)
    if (!context) return null;
    return context
}


export default CartProvider