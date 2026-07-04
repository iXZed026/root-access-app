"use client"
import { ITransactions } from '@/app/api/users/[id]/transactions/route';
import { TMyProfile, useMyProfileContext } from '@/context/MyProfileProvider';
import React, { useEffect, useState } from 'react';

function TransTabaleBody() {

  const [transactions, setTransactions] = useState<ITransactions[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const myProfile = useMyProfileContext() as TMyProfile;

  // تابع فرمت کردن تاریخ به شکل مرتب و زیبا
  function formatDateTime(date: Date | string): string {
    if (!date) return "تاریخ نامشخص";
    
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      
      // بررسی معتبر بودن تاریخ
      if (isNaN(dateObj.getTime())) {
        return "تاریخ نامعتبر";
      }

      // فرمت: "June 18, 2026 - 10:30"
      return dateObj.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      
    } catch (error) {
      return "تاریخ نامشخص";
    }
  }

  // تابع برای گرفتن وضعیت تراکنش با رنگ مناسب
  function getStatusColor(status: string): string {
    switch (status?.toLowerCase()) {
      case 'paid':
        return 'bg-green-500/20 text-green-700 border-green-500/40';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-700 border-yellow-500/40';
      case 'failed':
        return 'bg-red-500/20 text-red-700 border-red-500/40';
      case 'canceled':
        return 'bg-gray-500/20 text-gray-700 border-gray-500/40';
      default:
        return 'bg-blue-500/20 text-blue-700 border-blue-500/40';
    }
  }

  useEffect(() => {
    // بررسی وجود myProfile و _id
    if (!myProfile || !myProfile._id) {
      setLoading(false);
      return;
    }

    const fetchTransactions = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const res = await fetch(`http://localhost:3000/api/users/${myProfile._id}/transactions`);
        const data = await res.json();

        if (res.status === 200) {
          setTransactions(data.data || []);
        } else {
          setError(data.message || "Failed to fetch transactions");
          console.error(data.message);
        }
      } catch (err) {
        const errorMessage = "Failed to fetch transactions";
        setError(errorMessage);
        console.error(errorMessage, err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [myProfile?._id]);

  // نمایش لودینگ
  if (loading) {
    return (
      <tr>
        <td colSpan={5} className="text-center py-8">
          <div className="flex justify-center items-center gap-3">
            <div className="w-6 h-6 border-2 border-t-2 border-blue-500 rounded-full animate-spin"></div>
            <span className="text-gray-500">Loading transactions...</span>
          </div>
        </td>
      </tr>
    );
  }

  // نمایش خطا
  if (error) {
    return (
      <tr>
        <td colSpan={5} className="text-center py-8">
          <div className="flex flex-col items-center gap-3">
            <p className="text-red-500">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              Try Again
            </button>
          </div>
        </td>
      </tr>
    );
  }

  // نمایش لیست تراکنش‌ها
  return (
    <>
      {transactions.length > 0 ? (
        transactions.map((trans: ITransactions, key: number) => (
          <tr 
            className='background1 trans-table-body-tr [&>td]:py-2 mb-2 hover:opacity-80 transition-opacity' 
            key={key}
          >
            <td className='w-15 font-bold text-center'>{key + 1}</td>
            <td className='text-left'>
              <ul className={`${trans.items?.length > 2 ? "overflow-y-auto" : ""} max-h-16 flex flex-col gap-0.5`}>
                {trans.items?.map((item, count: number) => (
                  <li key={count} className="text-xs md:text-sm truncate max-w-[200px] md:max-w-[300px]">
                    {count + 1}. {item.title}
                  </li>
                ))}
              </ul>
            </td>
            <td className="text-xs md:text-sm whitespace-nowrap">
              {formatDateTime(trans.createdAt)}
            </td>
            <td className="font-semibold text-sm md:text-base">
              ${trans.transactionAmount?.toFixed(2) || '0.00'}
            </td>
            <td>
              <span className={`
                py-1 px-2 md:py-1.5 md:px-4 rounded-md text-xs font-medium
                border ${getStatusColor(trans.status)}
                transition-all duration-200 inline-block
              `}>
                {trans.status || 'Pending'}
              </span>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={5} className="text-center py-12">
            <div className="flex flex-col items-center gap-3">
              {/* آیکون خالی */}
              <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h4 className="text-lg md:text-xl text-gray-400 font-medium">No Transactions Yet</h4>
              <p className="text-sm text-gray-400">Start shopping to see your transactions here</p>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

export default TransTabaleBody