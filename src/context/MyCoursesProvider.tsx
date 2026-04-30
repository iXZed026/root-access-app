"use client"
import React, { createContext, useContext, useState } from 'react'
import { IChildren } from '@/types/Chilren'
import { ICourse } from '@/app/api/courses/route'

export type TMyCourses = ICourse
export type TSetMyCourse = React.Dispatch<React.SetStateAction<TMyCourses[]>>

const MyCoursesContext = createContext<TMyCourses[] | null>(null)
const SetMyCoursesContext = createContext<TSetMyCourse | null>(null)

function MyCoursesProvider({ children }: IChildren) {

    const [myCourses, setMyCourses] = useState<TMyCourses[]>([])

    return (
        <MyCoursesContext.Provider value={myCourses}>
            <SetMyCoursesContext.Provider value={setMyCourses}>
                {children}
            </SetMyCoursesContext.Provider>
        </MyCoursesContext.Provider>
    )
}


export function UseMyCoursesContext(): TMyCourses[] | null {
    const context = useContext(MyCoursesContext)
    if (!context) return null;
    return context
}

export function UseSetMyCoursesContext(): TSetMyCourse | null {
    const context = useContext(SetMyCoursesContext)
    if (!context) return null;
    return context
}


export default MyCoursesProvider;