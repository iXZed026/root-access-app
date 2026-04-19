"use client"
import React, { createContext, useContext, useState } from 'react'
import { IChildren } from '@/types/Chilren'


const CartsContext = createContext(null)
const SetCsartContext = createContext(null)

function CartProvider({ children }: IChildren) {

    const [carts, setCarts] = useState<any>({title:"Next js"})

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