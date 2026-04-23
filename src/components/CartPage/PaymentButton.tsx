"use client"
import { useMyProfileContext } from '@/context/MyProfileProvider'
import React from 'react'

function PaymentButton({ carts, calulatePayablePrice }: any) {

    const myProfile = useMyProfileContext() as any;

    async function paymentHandler() {
        const newTransaction = {
            id: 1,
            items: carts,
            transactionAmout: calulatePayablePrice(),
            createdAt: new Date(),
            status:"paid"
        }

        try {
            const res = await fetch(`http://localhost:3000/api/users/${myProfile?._id}/transactions`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: myProfile?._id,
                    newTransaction,
                })
            })
            const data = await res.json();

            if(res.status === 200){
                console.log(data.data)
            }else {
                console.log(data.message)
            }

        } catch (err) {
            console.error(`Failed to fetch /api/users/[id]/transactions ${err}`)
        }
    }

    return (
        <button
            className='
            green-button 
            w-full 
            text-sm 
            md:font-semibold 
            fcc 
            md:h-11 
            opacity 
            click 
            cursor-pointer'
            onClick={paymentHandler}
        >
            Payment
        </button>
    )
}

export default PaymentButton