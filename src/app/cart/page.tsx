"use client"
import EmptyCart from '@/components/CartPage/EmptyCart';
import MyCart from '@/components/CartPage/MyCart';
import PaymentCart from '@/components/CartPage/PaymentCart';
import { UseCartsContext } from '@/context/CartProvider';
import { useMyProfileContext } from '@/context/MyProfileProvider'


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
                <PaymentCart carts={carts}/>
              </div>
            </div>
          </>
        ) : (
          <EmptyCart />
        )
      }
    </>
  )
}

export default Cart