"use client"

import { ICourse } from "@/app/api/courses/route";
import Modal from "@/components/Modal/Modal";
import { TCart, TSetCart, UseCartsContext, UseSetCartsContext } from "@/context/CartProvider"
import { TMyCourses, UseMyCoursesContext } from "@/context/MyCoursesProvider";
import { TMyProfile, useMyProfileContext } from "@/context/MyProfileProvider";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BiPlay } from "react-icons/bi";

export interface IModalInfo {
    isSuccess: boolean,
    message: string,
}

function AddToCartButton({ course }: { course: ICourse }) {

    const myCourses = UseMyCoursesContext() as TMyCourses[];
    const myProfile = useMyProfileContext() as TMyProfile;

    const [modal, setModal] = useState<boolean>(false)
    const [modalInfo, setModalInfo] = useState<IModalInfo>({
        isSuccess: false,
        message: "",
    })

    const router = useRouter();

    const carts = UseCartsContext() as TCart[];
    const setCarts = UseSetCartsContext() as TSetCart;

    function checkBtnHandler() {
        const isThere = myCourses.some((item: TMyCourses) => item.id == course.id)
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
        if (!myProfile) return router.push("/register")
        const isThere = carts.some((cart: TCart) => cart.id === course.id)
        if (!isThere) {
            setCarts((prev: ICourse[]) => {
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