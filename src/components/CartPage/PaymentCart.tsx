import React from 'react'
import PaymentButton from './PaymentButton';
import { TCart } from '@/context/CartProvider';

function PaymentCart({ carts }: { carts: TCart[] }) {

  function calculateTotalPrice(): number {
    const totalPrice: number = carts.reduce((sum: number, item: TCart) => sum + item.price, 0);
    return totalPrice
  }

  function calculateTotalDiscount(): number {
    const discountPrice = carts.reduce((sum: number, item: TCart) => sum + ((item.off * item.price) / 100), 0);
    return discountPrice
  }

  function calulatePayablePrice(): number {
    const payabalePrice = calculateTotalPrice() - calculateTotalDiscount()
    return payabalePrice
  }

  return (
    <div
      className='
        background2
        rounded-lg
        md:p-5
        p-3
        md:col-span-4
         col-span-12
    '>

      <div className='md:w-auto sm:w-100 mx-auto flex justify-between flex-col min-h-50'>
        <div>
          <h2 className='text-lg font-semibold'>Summery Order</h2>
        </div>

        <div className='py-9 mb-2 flex flex-col gap-5 text-sm'>
          <div className='fsc'>
            <span>Total Price</span>
            <span>${calculateTotalPrice()}</span>
          </div>
          <div className='fsc text-[var(--green-color)]'>
            <span>Discount</span>
            <span>${calculateTotalDiscount()}</span>
          </div>
          <div className='fsc mb-8'>
            <span>Wallet</span>
            <span>$0</span>
          </div>
          <div className='fsc text-lg font-semibold'>
            <span>Payable</span>
            <span>${calulatePayablePrice()}</span>
          </div>
        </div>

        <div>
          <PaymentButton
            carts={carts}
            calulatePayablePrice={calulatePayablePrice}
          />
        </div>
      </div>
    </div>
  )
}

export default PaymentCart