"use client"
import { UseSetCartsContext } from '@/context/CartProvider';
import { useMyProfileContext } from '@/context/MyProfileProvider'
import { useState } from 'react';
import Modal from '../Modal/Modal';
import { useRouter } from 'next/navigation';


function PaymentButton({ carts, calulatePayablePrice }: any) {

    const [modal, setModal] = useState<boolean>(false)
    const [modalInfo, setModalInfo] = useState({
        isSuccess: false,
        message: "",
    })

    const myProfile = useMyProfileContext() as any;
    const setCarts = UseSetCartsContext() as any;

    const router = useRouter();


    async function paymentHandler() {
        const newTransaction = {
            id: 1,
            items: carts,
            transactionAmout: calulatePayablePrice(),
            createdAt: new Date(),
            status: "paid"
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

            if (res.status === 200) {
                
                setModalInfo({
                    isSuccess: true,
                    message: `The payment transaction was completed successfully.`
                })
                
                setModal(true);
                setTimeout(() => {
                    setModal(false)
                    setCarts([]);
                    localStorage.removeItem("carts")
                    router.push("/profile/transactions");
                }, 6000)
                

            } else {
                console.log(data.message)
            }

        } catch (err) {
            console.error(`Failed to fetch /api/users/[id]/transactions ${err}`)
        }
    }

    return (
        <>
            {modal && (
                <Modal {...modalInfo} />
            )}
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
        </>
    )
}

export default PaymentButton