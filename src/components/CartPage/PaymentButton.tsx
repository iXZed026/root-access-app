"use client"
import { TCart, TSetCart, UseSetCartsContext } from '@/context/CartProvider';
import { TMyProfile, useMyProfileContext } from '@/context/MyProfileProvider'
import { useState } from 'react';
import Modal from '../Modal/Modal';
import { useRouter } from 'next/navigation';
import { IModalInfo } from '../CoursesPage/CioursePage/CourseHeader/AddToCartButton';
import { ITransactions } from '@/app/api/users/[id]/transactions/route';

interface IPaymentButtonProps {
    carts: TCart[],
    calulatePayablePrice: () => number
}

function PaymentButton({ carts, calulatePayablePrice }: IPaymentButtonProps) {

    const [modal, setModal] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false)
    const [modalInfo, setModalInfo] = useState<IModalInfo>({
        isSuccess: false,
        message: "",
    })

    const myProfile = useMyProfileContext() as TMyProfile;
    const setCarts = UseSetCartsContext() as TSetCart;

    const router = useRouter();

    async function paymentHandler() {
        if (!myProfile || !myProfile._id) {
            setModalInfo({
                isSuccess: false,
                message: "Please login first!"
            });
            setModal(true);
            setTimeout(() => setModal(false), 4000);
            return;
        }

        if (carts.length === 0) {
            setModalInfo({
                isSuccess: false,
                message: "Your cart is empty!"
            });
            setModal(true);
            setTimeout(() => setModal(false), 4000);
            return;
        }

        setLoading(true);

        console.log("carts",carts)

        const newTransaction: ITransactions = {
            items: carts.map(item => ({
                _id: item._id?.toString() || '',
                courseId: item._id?.toString() || '',
                title: item.title,
                price: item.price,
                courseImage : item.courseImage,
                category: item.category,
            })),
            transactionAmount: calulatePayablePrice(),
            createdAt: new Date().toISOString(),
            status: "Paid"
        }

        try {
            const res = await fetch(`http://localhost:3000/api/users/${myProfile._id}/transactions`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: myProfile._id,
                    newTransaction,
                })
            })
            
            const data = await res.json();

            if (res.status === 200) {


                // const myCourseRes = await ()

                setModalInfo({
                    isSuccess: true,
                    message: `Payment successful! Amount: $${newTransaction.transactionAmount.toFixed(2)}`
                })

                setModal(true);
                
                setTimeout(() => {
                    setModal(false);
                    setCarts([]);
                    localStorage.removeItem("carts");
                    router.push("/profile/my-courses");
                }, 3000)

            } else {
                setModalInfo({
                    isSuccess: false,
                    message: data.message || "Payment failed. Please try again."
                });
                setModal(true);
                setTimeout(() => setModal(false), 4000);
                console.error(data.message)
            }

        } catch (err) {
            setModalInfo({
                isSuccess: false,
                message: "Network error. Please check your connection."
            });
            setModal(true);
            setTimeout(() => setModal(false), 4000);
            console.error(`Failed to fetch /api/users/[id]/transactions ${err}`)
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            {modal && <Modal {...modalInfo} />}
            
            <button
                className={`
                    w-full 
                    text-sm 
                    md:font-semibold 
                    fcc 
                    md:h-11 
                    h-10
                    opacity 
                    click 
                    cursor-pointer
                    transition-all duration-300
                    ${loading ? 'green-button opacity-50 cursor-not-allowed' : 'green-button'}
                `}
                onClick={paymentHandler}
                disabled={loading || carts.length === 0}
            >
                {loading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                    </>
                ) : (
                    `Payment $${calulatePayablePrice().toFixed(2)}`
                )}
            </button>
        </>
    )
}

export default PaymentButton