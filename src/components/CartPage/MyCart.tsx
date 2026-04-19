"use client"
import { UseCartsContext } from '@/context/CartProvider';
import React from 'react'
import { MdDelete } from 'react-icons/md';


function MyCart() {

    const carts = UseCartsContext() as any;

    function calculatePrice(Price: number, Discount: number): number {
        let realPrice = (Price * (100 - Discount)) / 100;
        return realPrice
    }

    console.log(carts[0])


    return (
        <>
            {carts.length > 0 ? (
                <div
                    className='
                    bg-[var(--light-bg)]
                    dark:bg-[var(--dark-bg2)]
                    rounded-lg
                    md:p-5
                    p-3
                    md:col-span-8
                    col-span-12
                '
                >
                    <div>
                        <h2 className='text-lg font-semibold mb-5'>My Carts</h2>
                    </div>
                    <div>
                        {carts.map((cart: any) => (
                            <div className='fsc mb-5' key={cart.id}>
                                <div className='flex w-80 gap-3'>
                                    <img
                                        className='md:w-100 sm:w-80 w-70 rounded-lg'
                                        src={`../..${cart.courseImage}`} alt=""
                                    />
                                    <div className='w-full py-2 md:font-semibold'>
                                        <h3 className='md:mb-5 mb-3 text-sm'>{cart.title}</h3>
                                        <h3
                                            className='text-xs text-[var(--lightBlack-color) dark:text-[var(--lightWhite-color)]'
                                        >
                                            {cart.category[0].toUpperCase() + cart.category.slice(1)}

                                        </h3>
                                    </div>
                                </div>
                                <div className='flex  w-40 fcc gap-3'>
                                    <div className='w-full fcc flex-col gap-1'>
                                        <span
                                            className='text-sm course-price'
                                        >
                                            ${cart.price}
                                        </span>
                                        <span
                                            className=' font-semibold text-[var(--green-color)]'
                                        >
                                            ${calculatePrice(cart.price, cart.off)}
                                        </span>
                                    </div>
                                    <div className='fcc flex-col gap-1'>
                                        <div>
                                            <button className='py-1 px-1.5 bg-[var(--green-color)] text-xs rounded-md'>
                                                %{cart.off}
                                            </button >
                                        </div>
                                        <div>
                                            <span className='text-xs'>Discount</span>
                                        </div>
                                    </div>
                                    <div className=''>
                                        <MdDelete className='text-red-500 text-2xl click p[acity cursor-pointer' />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <span>loading....</span>
            )}
        </>
    )
}

export default MyCart