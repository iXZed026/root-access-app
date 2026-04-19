"use client"
import MyCart from '@/components/CartPage/MyCart';
import PaymentCart from '@/components/CartPage/PaymentCart';
import { useMyProfileContext } from '@/context/MyProfileProvider'
import React from 'react'

function Cart() {

  const myProfile = useMyProfileContext();

  return (
    <div className='mt-10 overflow-hidden'>
      <div className="page-animation grid grid-cols-12 gap-5">
        <MyCart />
        <PaymentCart />
      </div>
    </div>
  )
}

export default Cart