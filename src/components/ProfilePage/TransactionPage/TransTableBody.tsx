"use client"
import { ICourse } from '@/app/api/courses/route';
import { ITransactions } from '@/app/api/users/[id]/transactions/route';
import { TMyProfile, useMyProfileContext } from '@/context/MyProfileProvider';
import React, { useEffect, useState } from 'react';


function TransTabaleBody() {

  const [transactions, setTransactions] = useState<ITransactions[]>([])

  const myProfile = useMyProfileContext() as TMyProfile;

  function formatDateTime(date: Date | string): string {
    const dateObj = typeof date === 'string' ? new Date(date) : date;

    return dateObj.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/users/${myProfile._id}/transactions`);
        const data = await res.json();

        if (res.status === 200) {
          setTransactions(data.data)
        } else {
          console.error(data.message);
        }
      } catch (err) {
        console.error("Failed to fetch /api/users/[id]/transactions", err);
      }
    };

    fetchTransactions();
  }, []);


  return (
    <>
      {transactions.length > 0 ? (
        <>
          {transactions.map((trans: ITransactions, key: number) => (
            <>
              <tr className='background1 trans-table-body-tr [&>td]:py-1 mb-2' key={key}>
                <td className='w-15 font-bold'>{trans.id}</td>
                <td className='text-left'>
                  <ul className={`${trans.items.length > 2 ? "overflow-y-scroll flex" : "flex justify-center"} h-15  flex-col`}>
                    {trans.items.map((item: ICourse, count: number) => (
                      <li key={count}>{count + 1}. {item.title}</li>
                    ))}
                  </ul>
                </td>
                <td>{formatDateTime(trans.createdAt)}</td>
                <td>${trans.transactionAmout}</td>
                <td>
                  <button className='bg-green-500/30 py-1.5 rounded-md md:px-4 px-2 text-xs'>
                    {trans.status}
                  </button>
                </td>
              </tr>
            </>
          ))}
        </>
      ) : (
        <tr className='background1 h-50 text-left'>
          <td className="w-[20%]"></td>
          <td className="w-[20%]"></td>
          <td className="w-[20%] md:text-lg text-sm text-center leading-relaxed">
            <h4>There are no transactions</h4>
          </td>
          <td className="w-[20%]"></td>
          <td className="w-[20%]"></td>
        </tr>
      )}
    </>
  )
}

export default TransTabaleBody