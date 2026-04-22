import React from 'react'

function PaymentCart() {
  return (
    <div
      className='
        bg-[var(--light-bg)]
        dark:bg-[var(--dark-bg2)]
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
            <span>$200</span>
          </div>
          <div className='fsc text-[var(--green-color)]'>
            <span>Discount</span>
            <span>$69</span>
          </div>
          <div className='fsc mb-8'>
            <span>Wallet</span>
            <span>$0</span>
          </div>
          <div className='fsc text-lg font-semibold'>
            <span>Payable</span>
            <span>$200</span>
          </div>
        </div>

        <div>
          <button
            className='green-button w-full text-sm md:font-semibold fcc md:h-11 opacity click cursor-pointer'
          >
            Payment
          </button>
        </div>
      </div>

    </div>
  )
}

export default PaymentCart