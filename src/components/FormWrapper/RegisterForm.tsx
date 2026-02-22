"use client"
import Link from 'next/link'
import { IOnSubmitForm } from '@/types/Events';
import useInput from '@/hooks/useInput';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { IModal } from '@/types/Modal';
import Modal from '../Modal/Modal';

function RegisterForm() {

    //use input hook
    const [name, nameBinding, clearName] = useInput("");
    const [email, emailBinding, clearEmail] = useInput("");
    const [username, usernameBinding, clearUsername] = useInput("");
    const [password, passwordBinding, clearPassword] = useInput("");

    //Set Errors
    const [nameErr, setNameErr] = useState<string>("")
    const [emailErr, setEmailErr] = useState<string>("")
    const [userNameErr, setUserNameErr] = useState<string>("")
    const [passwordErr, setPasswordErr] = useState<string>("")

    const router = useRouter();

    //Modal
    const [modal, setModal] = useState<IModal>({
        isSuccess: true,
        isShow: false,
        message: "",
    })

    async function registerFormSubmit(e: IOnSubmitForm) {
        e.preventDefault();

        try {
            const response = await fetch(`http://localhost:3000/api/register`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name.trim(),
                    username: username.trim(),
                    email: email.trim(),
                    password: password.trim()
                })
            })

            const data = await response.json();


            if (response.status === 200) {
                console.log(data)
                clearName();
                clearEmail();
                clearUsername();
                clearPassword();
                setModal((prev: any) => {
                    return { ...prev, isShow: true, message: data.message, isSuccess: true, }
                });

                setTimeout(() => {
                    setModal((prev: any) => {
                        return { ...prev, isShow: false }
                    });
                    router.push("/login")
                }, 6000)
            } else {
                if (!data.message.includes("MongoServerSelectionError")) {
                    checkInputsError(data.message)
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

    function checkInputsError(Message: string) {

        console.log(Message)

        if (Message.includes("name")) {
            setNameErr("name is required")
        } else {
            setNameErr("")

        }

        if (Message.includes("userName")) {
            setUserNameErr("userName is required")
            if (Message.includes("dup")) {
                setUserNameErr("this username has already been registered.");
            }
        } else {
            setUserNameErr("")

        }

        if (Message.includes("email")) {
            setEmailErr("email is required");
            if (Message.includes("dup")) {
                setEmailErr("this email has already been registered.");
            }
        } else {
            setEmailErr("")

        }

        if (Message.includes("password")) {
            Message = Message.replace("Faild to fetch: ValidationError: password:", "")
            setPasswordErr(Message)
        } else {
            setPasswordErr("")

        }



    }

    return (
        <>
            {modal.isShow && <Modal {...modal} />}
            <form
                className='w-80 p-7 bg-[var(--white-color)] dark:bg-[var(--dark-bg2)] rounded-xl absolute top-4 z-2'
                onSubmit={registerFormSubmit}
            >
                <div className='mb-13'>
                    <p className='text-2xl font-extrabold mb-2'>Register</p>
                    <p className='text-xs text-[var(--ligtBlack-color)] dark:text-[var(--lightWhite-color)]'>
                        <span>Have you already registered? </span>
                        <Link href="/login" className='font-semibold text-[var(--green-color)]'>Login</Link>
                    </p>
                </div>
                <div className='text-left mb-10'>
                    <div className="flex flex-col gap-1">
                        <input
                            className={`account-input input ${nameErr ? "outline-1 outline-red-600 rounded-md" : ""}`}
                            id='fullname'
                            type="text"
                            placeholder='Fullname'
                            maxLength={40}
                            {...nameBinding}
                        />
                        <span className='text-red-500 text-xs font-semibold h-6'>{nameErr}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <input
                            className={`account-input input ${emailErr ? "outline-1 outline-red-600 rounded-md" : ""}`}
                            id='email'
                            type="email"
                            placeholder='Email'
                            maxLength={50}
                            {...emailBinding}
                        />
                        <span className='text-red-500 text-xs font-semibold h-6'>{emailErr}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <input
                            className={`account-input input ${userNameErr ? "outline-1 outline-red-600 rounded-md" : ""}`}
                            id='username'
                            type="text"
                            placeholder='Username'
                            maxLength={40}
                            {...usernameBinding}
                        />
                        <span className='text-red-500 text-xs font-semibold h-6'>{userNameErr}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <input
                            className={`account-input input ${passwordErr ? "outline-1 outline-red-600 rounded-md" : ""}`}
                            id='password'
                            type="password"
                            placeholder='Password'
                            maxLength={16}
                            {...passwordBinding}
                        />
                        <span className='text-red-500 text-xs font-semibold h-6'>{passwordErr}</span>
                    </div>
                </div>
                <button type='submit' className='w-full button-gray py-3 rounded-md mb-10 click'>Register</button>

                <p className='text-xs'>
                    By subscribing to the site, you accept the accessRoot
                    <span className='text-[var(--green-color)] font-semibold'> rules </span>
                    and conditions.
                </p>
            </form>
        </>
    )
}

export default RegisterForm