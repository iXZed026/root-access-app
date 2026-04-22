"use client"
import MyCart from '@/components/CartPage/MyCart';
import PaymentCart from '@/components/CartPage/PaymentCart';
import { UseCartsContext } from '@/context/CartProvider';
import { useMyProfileContext } from '@/context/MyProfileProvider'
import Link from 'next/link';
import { BsCartX } from 'react-icons/bs';

function Cart() {

  const carts = UseCartsContext() as any;
  const myProfile = useMyProfileContext();

  return (
    <>
      {
        carts.length > 0 ? (
          <>
            <div className='mt-10 overflow-hidden'>
              <div className="page-animation grid grid-cols-12 gap-5">
                <MyCart carts={carts} />
                <PaymentCart />
              </div>
            </div>
          </>
        ) : (
          <div className='min-h-[calc(100vh-88px)] rounded-lg fcc'>
            <div className='fcc flex-col gap-4 text-center px-2'>
              <BsCartX  className='empty-cart md:text-7xl text-6xl' />
              <span className='text-sm font-semibold'>Your cart is empty.</span>
              <p className='text-sm  text-color'>
                Please select your desired courses and add them to your cart.
              </p>
              <Link
                href={"/courses?category=all&to=6"}
                className='text-xs text-[var(--green-color)] opacity click font-semibold'>
                Go To Shoap
              </Link>
            </div>
          </div>
        )
      }
    </>
  )
}

export default Cart