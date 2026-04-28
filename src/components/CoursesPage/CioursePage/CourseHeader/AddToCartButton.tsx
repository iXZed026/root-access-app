"use client"

import Modal from "@/components/Modal/Modal";
import { UseCartsContext, UseSetCartsContext } from "@/context/CartProvider"
import { UseMyCoursesContext } from "@/context/MyCoursesProvider";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BiPlay } from "react-icons/bi";

function AddToCartButton({ course }: any) {

    const myCourses = UseMyCoursesContext() as any;

    const [modal, setModal] = useState<boolean>(false)
    const [modalInfo, setModalInfo] = useState({
        isSuccess: false,
        message: "",
    })

    const carts = UseCartsContext() as any;
    const setCarts = UseSetCartsContext() as any;

    function checkBtnHandler() {
        const isThere = myCourses.some((item: any) => item.id == course.id)
        console.log(myCourses)
        const AddToCartBTNStyle = "button text-xs md:font-semibold fcc md:w-40 md:h-10 w-25 h-8 opacity click"

        if (!isThere) {
            return <button
                className={` green-button ${AddToCartBTNStyle}`}
                onClick={addToCactHandler}
            >
                Add To Cart
            </button>
        } else {
            return <Link
                href={`/courses/${course.id}/${course.videos[0].courseId}`}
                className={`bg-gray-500 dark:bg-gray-700 gap-1 ${AddToCartBTNStyle}`}
            >
                <span>Watch videos</span>
                <BiPlay className="text-2xl" />
            </Link>
        }
    }


    function addToCactHandler() {
        const isThere = carts.some((cart: any) => cart.id === course.id)
        if (!isThere) {
            setCarts((prev: any) => {
                const newCourse = [...prev, course]
                localStorage.setItem("carts", JSON.stringify(newCourse))
                return newCourse
            })

            setModalInfo({
                isSuccess: true,
                message: `${course.title}, Added To Cart.`
            })

            setModal(true);
            setTimeout(() => {
                setModal(false)
            }, 6000)
        } else {
            setModalInfo({
                isSuccess: false,
                message: `${course.title}, has already been added to cart.`
            })

            setModal(true);
            setTimeout(() => setModal(false), 6000)
        }
    }


    return (
        <>
            {modal && (
                <Modal {...modalInfo} />
            )}
            {checkBtnHandler()}
        </>
    )
}

export default AddToCartButton