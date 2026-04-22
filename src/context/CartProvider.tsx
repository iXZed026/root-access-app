"use client"
import React, { createContext, useContext, useEffect, useState } from 'react'
import { IChildren } from '@/types/Chilren'


const CartsContext = createContext(null)
const SetCsartContext = createContext(null)

function CartProvider({ children }: IChildren) {

    const [carts, setCarts] = useState<any>([])

    useEffect(() => {
        const getCartLS = JSON.parse(localStorage.getItem("carts") as string)
        if (getCartLS) {
            setCarts(getCartLS)
        }
    }, [])

    return (
        <CartsContext.Provider value={carts}>
            <SetCsartContext.Provider value={setCarts as any}>
                {children}
            </SetCsartContext.Provider>
        </CartsContext.Provider>
    )
}


export function UseCartsContext() {
    const context = useContext(CartsContext)
    if (!context) return;
    return context
}

export function UseSetCartsContext() {
    const context = useContext(SetCsartContext)
    if (!context) return;
    return context
}


export default CartProvider