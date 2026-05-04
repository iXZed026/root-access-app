"use client"
import { TMyProfile, useMyProfileContext } from '@/context/MyProfileProvider';
import React, { useEffect, useRef, useState } from 'react'
import { FaRegEdit } from "react-icons/fa";
import { CgNametag } from "react-icons/cg";
import { MdOutlineManageAccounts } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";
import { IOnChangeInput, IOnSubmitForm } from '@/types/Events';
import Modal from '../Modal/Modal';
import { IModal } from '@/types/Modal';
import ProfileImage from '../ProfileImage/ProfileImage';


function ProfileFormEdit() {

    const profile: TMyProfile = useMyProfileContext() as TMyProfile

    //states
    //convert image url to base64
    const [base64, setBase64] = useState<string>("");
    const [nameInput, setNameInput] = useState<string>("");
    const [disabled, setDisabled] = useState<boolean>(true);
    //Modal
    const [modal, setModal] = useState<IModal>({
        isSuccess: true,
        isShow: false,
        message: "",
    })
    //refs
    const imageRef = useRef<HTMLImageElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => setNameInput(profile?.name ?? ""), [profile?.name])
    useEffect(() => setBase64(profile?.profileImage ?? ""), [profile?.profileImage])

    if (!profile) return null
    const { _id, userName, email, createdAt, profileImage } = profile



    async function changeImage(e: IOnChangeInput) {

        setDisabled(false);

        function convertToBase64(file: File): Promise<string> {
            return new Promise((resolve, reject) => {
                const reader = new FileReader()
                reader.readAsDataURL(file)

                reader.onload = () => resolve(reader.result as string)
                reader.onerror = reject
            })
        }

        try {
            const file = e.target.files?.[0]
            if (!file) return
            const base64Image = await convertToBase64(file)
            setBase64(base64Image);
            if (imageRef.current) imageRef.current.src = base64Image;
        } catch (err) {
            console.log(err)
        }
    }

    const changeNameHandler = (e: IOnChangeInput) => {
        setDisabled(false)
        setNameInput(e.target.value);
    }

    async function submitedEditForm(e: IOnSubmitForm) {
        e.preventDefault();

        setDisabled(true);

        try {
            const response = await fetch("http://localhost:3000/api/profile", {
                method: "PUT",
                body: JSON.stringify({
                    _id,
                    base64,
                    nameInput,
                })
            })

            const data = await response.json();

            if (response.status == 200) {
                console.log(data);
                setModal(prev => {
                    return { ...prev, isSuccess: true, isShow: true, message: data.message }
                });

                setTimeout(() => {
                    setModal((prev) => {
                        return { ...prev, isShow: false }
                    });
                    window.location.reload()
                }, 6000)

                setDisabled(false);

            } else {
                setModal((prev) => {
                    return { ...prev, isShow: true, message: data.message, isSuccess: false, }
                });

                setTimeout(() => {
                    setModal((prev: IModal) => {
                        return { ...prev, isShow: false }
                    });
                }, 6000)

                setDisabled(false);

            }

        } catch (err) {
            console.log("faild to fetch api put")
        }


    }

    return (
        <>
            {modal.isShow && <Modal {...modal} />}
            <form action="" className='fcc flex-col gap-5 sm:w-[400px] w-full py-8 profile-page-animation' onSubmit={submitedEditForm}>
                <div className='py-4'>
                    <label
                        htmlFor="profile"
                        className=' cursor-pointer'
                    >
                        <ProfileImage
                            className={"size-25 object-fill rounded-full mb-3"}
                            src={profileImage}
                            ref={imageRef}
                        />
                        <input
                            id='profile'
                            className='hidden'
                            type="file"
                            accept="image/*"
                            onChange={changeImage}
                        />
                        <div className='
                            fcc 
                            gap-1 
                            text-xs 
                            font-semibold 
                            hover:text-[var(--green-color)] 
                            hover:opacity-90 
                            transition-colors'
                        >
                            <FaRegEdit className='size-4' />
                            Change Profile
                        </div>
                    </label>
                </div>
                <div className='w-[80%] fcc flex-col gap-2 mb-3'>
                    <div className='w-full rounded-md border-1 border-gray-800/30 dark:border-gray-300/30 fsc relative'>
                        <input
                            className='w-full input outline-none  p-3 rounded-md'
                            type="text"
                            placeholder='Fullname...'
                            maxLength={40}
                            value={nameInput || ""}
                            onChange={changeNameHandler}
                        />
                        <CgNametag
                            className='absolute right-2 text-gray-800/80 dark:text-gray-400/70 text-2xl'
                        />
                    </div>
                    <div className='profile-input'>
                        <input
                            className='w-full input outline-none  p-3 rounded-md'
                            type="text"
                            disabled
                            value={userName || ""}
                        />
                        <MdOutlineManageAccounts
                            className='absolute right-2 text-gray-800/80 dark:text-gray-400/70 text-2xl'
                        />
                    </div>
                    <div className='profile-input'>
                        <input
                            className='w-full input outline-none  p-3 rounded-md'
                            type="text"
                            disabled
                            value={email || ""}
                        />
                        <MdOutlineMail
                            className='absolute right-2 text-gray-800/80 dark:text-gray-400/70 text-2xl'
                        />
                    </div>
                    <div className='w-full text-xs'>
                        <span>Create At</span><br />
                        <div className='flex items-center gap-1'>
                            <span className='pl-3 text-[var(--green-color)] text-xl font-extrabold'>-</span>
                            <span className='font-bold'>{createdAt?.replace("T", " ")}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <button
                        className={` ${disabled ? "disabled-button p-2.5" : "save-profile-button click"}`}
                        disabled={disabled}
                        ref={buttonRef}
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </>

    )
}

export default ProfileFormEdit