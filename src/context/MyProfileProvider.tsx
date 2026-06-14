"use client"
import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { IChildren } from "@/types/Chilren";
import { IComment, ICourse } from "@/app/api/courses/route";

export type TMyProfile = {
    _id: string
    name: string
    userName: string
    password: string
    email: string
    profileImage: string
    walletAmount: number
    userAccess: string
    courses: ICourse[]
    comments: IComment[]
    createdAt: string
    updatedAt: string
    __v: number
}

export type TSetMyProfile = Dispatch<SetStateAction<TMyProfile | null>>

const MyProfileContext = createContext<TMyProfile | null>(null)
const SetMyProfileContext = createContext<React.Dispatch<React.SetStateAction<TMyProfile | null>> | null>(null)

function MyProfileProvider({ children }: IChildren) {

    const [myProfile, setMyProfile] = useState<TMyProfile | null>(null);

        //     {
        //     _id: "1",
        //     name: "Danyal Lotfi",
        //     userName: "ixzed026",
        //     password: "Da222322232223",
        //     email: "danyal.titanka24@gmail.com",
        //     profileImage: "/images/Me.jpg",
        //     walletAmount: 200,
        //     userAccess: "user",
        //     courses: [],
        //     comments: [],
        //     createdAt: "2025/13/2",
        //     updatedAt: "danyal",
        //     __v: 22,
        // }



    useEffect(() => {
        async function getUserProfile() {
            try {
                const response = await fetch(`http://localhost:3000/api/profile`)
                const userProfileData = await response.json()

                if (response.status === 200) {
                    setMyProfile(userProfileData.data)
                }

            }
            catch (err) {
                new Error("Cant fetch profile data");
            }

        }

        getUserProfile()
    }, [])

    return (
        <MyProfileContext.Provider value={myProfile}>
            <SetMyProfileContext.Provider value={setMyProfile}>
                {children}
            </SetMyProfileContext.Provider>
        </MyProfileContext.Provider>
    )
}

export function useMyProfileContext() {
    return useContext(MyProfileContext)
}

export function useSetMyProfileContext() {
    return useContext(SetMyProfileContext)
}

export default MyProfileProvider