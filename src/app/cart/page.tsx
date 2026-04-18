"use client"
import { useMyProfileContext } from '@/context/MyProfileProvider'
import React from 'react'

function Cart() {

  const myProfile = useMyProfileContext();
  console.log(myProfile)

  return (
    <div className='mt-10 overflow-hidden'>
      <div className="page-animation">
        Cart
      </div>
    </div>
  )
}

export default Cart