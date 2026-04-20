"use client"
import MyCart from '@/components/CartPage/MyCart';
import PaymentCart from '@/components/CartPage/PaymentCart';
import { UseCartsContext } from '@/context/CartProvider';
import { useMyProfileContext } from '@/context/MyProfileProvider'
import React from 'react'

function Cart() {

  const carts = UseCartsContext() as any;
  const myProfile = useMyProfileContext();

  return (
    <div className='mt-10 overflow-hidden'>
      <div className="page-animation grid grid-cols-12 gap-5">
        <MyCart carts={carts}/>
        <PaymentCart />
      </div>
    </div>
  )
}

export default Cart