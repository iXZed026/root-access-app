"use client"
import React from 'react'
import TransTabaleBodu from './TransTableBody'

function TransTabale() {
    return (
        <table className='w-full  border-spacing-y-3 border-separate'>
            <thead className='lg:text-sm text-xs'>
                <tr className='[&>th]:py-4'>
                    <th>ID</th>
                    <th>Items</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody className='text-center md:text-sm text-xs'>
                <TransTabaleBodu />
            </tbody>
        </table>
    )
}

export default TransTabale