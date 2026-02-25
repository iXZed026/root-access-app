"use client"
import { createContext, useContext, useEffect, useState } from "react";
import { IChildren } from "@/types/Chilren";

type UserProfile = {
    _id: string
    name: string
    userName: string
    password: string
    email: string
    profileImage: string
    walletAmount: number
    userAccess: string
    courses: any[]
    comments: any[]
    createdAt: string
    updatedAt: string
    __v: number
}

const MyProfileContext = createContext<UserProfile | null>(null)
const SetMyProfileContext = createContext<React.Dispatch<React.SetStateAction<UserProfile | null>> | null
>(null)

function MyProfileProvider({ children }: IChildren) {

    const [myProfile, setMyProfile] = useState<UserProfile | null>(null)

    useEffect(() => {
        async function getUserProfile() {
            const getIdLs = JSON.parse(localStorage.getItem("userId") as string)

            if (getIdLs) {
                const response = await fetch(`http://localhost:3000/api/profile`, {
                    method: "POST",
                    body: JSON.stringify(getIdLs)
                })

                const userProfileData = await response.json()
                setMyProfile(userProfileData.data)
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