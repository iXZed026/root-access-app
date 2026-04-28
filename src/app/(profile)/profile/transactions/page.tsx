import TransTabale from '@/components/ProfilePage/TransactionPage/TransTable'
import React from 'react'

function Transactions() {
  return (
    <div className='fkex-none profile-page profile-page-animation'>
      <div className=''>
        <div className='mb-5'>
          <h2 className='text-lg font-semibold'>My Transaction List</h2>
        </div>
        <div>
          <TransTabale />
        </div>
      </div>
    </div>
  )
}

export default Transactions