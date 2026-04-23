import TransTabale from '@/components/ProfilePage/TransactionPage/TransTabale'
import React from 'react'

function Transactions() {
  return (
    <div className='fkex-none profile-page'>
      <div className=''>
        <div>
          <h2>My Transaction List</h2>
        </div>
        <div>
          <TransTabale />
        </div>
      </div>
    </div>
  )
}

export default Transactions