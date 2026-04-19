"use client"

import { UseSetCartsContext } from "@/context/CartProvider"

function AddToCartButton({ course }: any) {

    const setCarts = UseSetCartsContext() as any;


    function addToCactHandler() {
        setCarts((prev: any) => [...prev, course])
    }

    return (
        <button
            className="button green-button text-xs md:font-semibold fcc md:w-40 md:h-10 w-25 h-8 click"
            onClick={addToCactHandler}
        >
            Add To Cart
        </button>
    )
}

export default AddToCartButton