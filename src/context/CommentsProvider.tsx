"use client"
import React, { createContext, useContext, useState } from 'react'
import { IChildren } from '@/types/Chilren'


const CommentsContext = createContext(null)
const SetCommentsContext = createContext(null)

function CommentsProvider({ children }: IChildren) {

    const [comments, setCommments] = useState<any>(null)

    return (
        <CommentsContext.Provider value={comments}>
            <SetCommentsContext.Provider value={setCommments as any}>
                {children}
            </SetCommentsContext.Provider>
        </CommentsContext.Provider>
    )
}


export function UseCommentContext() {
    const context = useContext(CommentsContext)
    if (!context) return;
    return context
}

export function UseSetCommentContext() {
    const context = useContext(SetCommentsContext)
    if (!context) return;
    return context
}


export default CommentsProvider