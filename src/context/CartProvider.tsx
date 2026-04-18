"use client"
import React, { createContext, useContext, useState } from 'react'
import { IChildren } from '@/types/Chilren'


const CartContext = createContext(null)
const SetCartContext = createContext(null)

function CartProvider({ children }: IChildren) {

    const [cart, setCart] = useState<any>(null)

    return (
        <CartContext.Provider value={cart}>
            <SetCartContext.Provider value={setCart as any}>
                {children}
            </SetCartContext.Provider>
        </CartContext.Provider>
    )
}


export function UseCartContext() {
    const context = useContext(CartContext)
    if (!context) return;
    return context
}

export function UseSetCartContext() {
    const context = useContext(SetCartContext)
    if (!context) return;
    return context
}


export default CartProvider