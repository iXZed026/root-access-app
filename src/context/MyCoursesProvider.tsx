"use client"
import React, { createContext, useContext, useState } from 'react'
import { IChildren } from '@/types/Chilren'


const MyCoursesContext = createContext(null)
const SetMyCoursesContext = createContext(null)

function MyCoursesProvider({ children }: IChildren) {

    const [myCourses, setMyCourses] = useState<any>([])

    return (
        <MyCoursesContext.Provider value={myCourses}>
            <SetMyCoursesContext.Provider value={setMyCourses as any}>
                {children}
            </SetMyCoursesContext.Provider>
        </MyCoursesContext.Provider>
    )
}


export function UseMyCoursesContext() {
    const context = useContext(MyCoursesContext)
    if (!context) return;
    return context
}

export function UseSetMyCoursesContext() {
    const context = useContext(SetMyCoursesContext)
    if (!context) return;
    return context
}


export default MyCoursesProvider;