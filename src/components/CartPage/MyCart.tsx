"use client"
import { TCart } from '@/context/CartProvider';
import CartBox from './CartBox';


function MyCart({ carts }: { carts: TCart[] }) {


    return (
        <>
            <div
                className={`
                        background2
                        rounded-lg
                        md:p-5
                        p-1
                        md:col-span-8
                        col-span-12
                        `}
            >


                <div>
                    <h2 className='p-2 text-lg font-semibold mb-5'>My Carts</h2>
                </div>
                <div className={`h-83 ${carts.length > 3 ? "overflow-y-scroll" : ""}`}>
                    {carts.map((cart: TCart) => (
                        <CartBox cart={cart} key={cart._id} />
                    ))}
                </div >
            </div >

        </>
    )
}

export default MyCart