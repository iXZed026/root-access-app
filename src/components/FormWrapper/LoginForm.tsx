"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import useInput from '@/hooks/useInput'
import { IOnSubmitForm } from '@/types/Events';
import { useMyProfileContext, useSetMyProfileContext } from '@/context/MyProfileProvider';
import { useRouter } from 'next/navigation';
import Modal from '../Modal/Modal';
import { IModal } from '@/types/Modal';




function LoginForm() {

    //use input hook
    const [email, emailBinding, clearEmail] = useInput("");
    const [password, passwordBinding, clearPassword] = useInput("");

    const [error, setError] = useState<string>("");

    //Profile Context
    const myProfile = useMyProfileContext();
    const setMyProfile = useSetMyProfileContext() as any;

    //Modal
    const [modal, setModal] = useState<IModal>({
        isSuccess: false,
        isShow: false,
        message: "",
    })

    const router = useRouter();

    async function loginFormSubmit(e: IOnSubmitForm) {
        e.preventDefault();

        try {
            const response = await fetch(`http://localhost:3000/api/login`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password: password.trim(),
                })
            })

            const data = await response.json();

            if (response.status === 200) {
                setMyProfile(data.data);
                localStorage.setItem("userId", JSON.stringify(data.data._id));
                clearEmail();
                clearPassword();

                setError("");
                setModal((prev: any) => {
                    return { ...prev, isShow: true, message: data.message, isSuccess: true, }
                });

                setTimeout(() => {
                    setModal((prev: any) => {
                        return { ...prev, isShow: false }
                    });
                    router.push("/");
                }, 6000)

            } else {
                if (!data.message.includes("MongoServerSelectionError")) {
                    setError(data.message)
                } else {
                    setModal((prev: any) => {
                        return { ...prev, isShow: true, message: "Database Error,Please check ypur connection", isSuccess: false, }
                    });
                    setTimeout(() => {
                        setModal((prev: any) => {
                            return { ...prev, isShow: false, isSuccess: false, }
                        });
                    }, 6000)
                }
            }

        }
        catch (err) {

            console.log("fail to post request: ", err)
        }



    }

    return (
        <>
            {modal.isShow && <Modal {...modal} />}
            <form
                className='w-80 p-7 bg-[var(--white-color)] dark:bg-[var(--dark-bg2)] rounded-xl absolute top-4 z-2'
                onSubmit={loginFormSubmit}
            >
                <div>
                    <p className='text-2xl font-extrabold mb-2'>Login</p>
                    <p className='text-xs text-[var(--ligtBlack-color)] dark:text-[var(--lightWhite-color)] mb-3'>
                        <span>Haven't registered yet? </span>
                        <Link href="/register" className='font-semibold text-[var(--green-color)]'>Register</Link>
                    </p>
                </div>
                <div className='text-left mb-5 flex flex-col gap-2'>
                    <div className='min-h-7'>
                        {error.length > 0 ? <p className='text-red-500 text-sm font-bold'>{error}</p> : <p></p>}
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor='email' className='text-xs'>Enter your email.</label>
                        <input
                            className='input account-input'
                            id='email'
                            type="email"
                            maxLength={50}
                            placeholder='Email....'
                            {...emailBinding}
                        />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor='password' className='text-xs'>Enter your password.</label>
                        <input
                            className='input account-input'
                            id='password'
                            type="password"
                            maxLength={16}
                            placeholder='Password....'
                            {...passwordBinding}
                        />
                    </div>
                </div>
                <button type='submit' className='w-full button-gray py-3 rounded-md mb-10 click'>Login</button>

                <p className='text-xs'>
                    By subscribing to the site, you accept the accessRoot
                    <span className='text-[var(--green-color)] font-semibold'> rules </span>
                    and conditions.
                </p>
            </form>
        </>
    )
}

export default LoginForm