"use client"
import { IChildren } from "@/types/Chilren";
import { createContext, useContext, useEffect, useState } from "react";

const MyProfileContext = createContext("");
const SetMyProfileContext = createContext("");

function MyProfileProvider({ children }: IChildren) {

    const [myProfile, setMyProfile] = useState<any>({});

    useEffect(() => {
        async function getUserProfile() {
            const getIdLs = JSON.parse(localStorage.getItem("userId") as string)

            if (getIdLs) {
                const response = await fetch(`http://localhost:3000/api/profile`, {
                    method: "POST",
                    body: JSON.stringify(getIdLs)
                })

                const userProfileData = await response.json();
                setMyProfile(userProfileData)

            }
        }
        getUserProfile();

    }, [])

    console.log(myProfile)

    return (
        <MyProfileContext.Provider value={myProfile}>
            <SetMyProfileContext.Provider value={setMyProfile as any}>
                {children}
            </SetMyProfileContext.Provider>
        </MyProfileContext.Provider>
    );
}

export function useMyProfileContext() {
    const context = useContext(MyProfileContext)
    if (context) {
        return context;
    }
}

export function useSetMyProfileContext() {
    const context = useContext(SetMyProfileContext)
    if (context) {
        return context;
    }
}

export default MyProfileProvider