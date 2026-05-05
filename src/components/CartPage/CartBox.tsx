import { TCart, TSetCart, UseCartsContext, UseSetCartsContext } from '@/context/CartProvider';
import { MdDelete } from 'react-icons/md';
import Course from '../../../model/Course';
import { useEffect } from 'react';

function CartBox({ cart }: { cart: TCart }) {

    const carts = UseCartsContext() as TCart[]
    const setCarts = UseSetCartsContext() as TSetCart


    function calculatePrice(Price: number, Discount: number): number {
        let realPrice: number = (Price * (100 - Discount)) / 100;
        return realPrice
    }

    const removeCourseFromCart = (ID: number): void => {
        const newCarts: TCart[] = carts.filter((cart: TCart) => cart.id !== ID)
        setCarts(() => {
            if (newCarts.length > 0) {
                localStorage.setItem("carts", JSON.stringify(newCarts))
            } else {
                localStorage.removeItem("carts")
            }
            return newCarts
        });
    }

    return (
        <div
            className='
                fsc
                mb-3 
                background1 
                rounded-lg
                overflow-hidden'
            key={cart.id}
        >
            <div className='flex w-80 md:gap-3 gap-1'>
                <div className='md:w-110  sm:w-85 w-80'>
                    < img
                        className='w-full'
                        src={`${cart.courseImage}`} alt=""
                    />
                </div>
                <div className='w-full py-2 md:font-semibold'>
                    <h3 className='md:mb-5 mb-3 text-sm line-clamp-1'>{cart.title}</h3>
                    <h3
                        className='text-xs text-color'
                    >
                        {cart.category[0].toUpperCase() + cart.category.slice(1)}

                    </h3>
                </div>
            </div>
            <div className='flex  w-40 fec md:gap-5 sm:gap-10 gap-2 md:mr-2'>
                <div className=' fcc flex-col gap-1'>
                    <span
                        className={`${cart.off === 0 && "hidden"} md:text-sm text-xs course-price`}
                    >
                        ${cart.price}
                    </span>
                    <span
                        className='md:text-lg text-xs font-semibold text-[var(--green-color)]'
                    >
                        ${calculatePrice(cart.price, cart.off)}
                    </span>
                </div>
                <div className="fcc flex-col md:gap-1">
                    <div>
                        <button
                            className={`
                                ${cart.off === 0 && "hidden"}
                                py-1 
                                px-1.5 
                                bg-[var(--green-color)] 
                                text-xs
                                rounded-md`
                            }
                        >
                            %{cart.off}
                        </button >
                    </div>
                    <div>
                        <span className='text-xs  text-center fcc'>
                            {cart.off === 0 ? "No Discount" : "Discount"}
                        </span>
                    </div>
                </div>
                <div>
                    <MdDelete
                        className='
                            text-red-500
                            md:text-2xl 
                            text-3xl 
                            click
                            opacity 
                            cursor-pointer'
                        onClick={() => removeCourseFromCart(cart.id)}
                    />
                </div>
            </div>
        </div >
    )
}

export default CartBox