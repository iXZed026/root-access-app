"use client"
import React, { createContext, useContext, useState } from 'react'
import { IChildren } from '@/types/Chilren'
import { IComment } from '@/app/api/courses/route'

export type TComment = IComment
export type TSetComment = React.Dispatch<React.SetStateAction<TComment[]>>

const CommentsContext = createContext<TComment[] | null>(null)
const SetCommentsContext = createContext<TSetComment | null>(null)

function CommentsProvider({ children }: IChildren) {

    const [comments, setCommments] = useState<TComment[]>([])

    return (
        <CommentsContext.Provider value={comments}>
            <SetCommentsContext.Provider value={setCommments}>
                {children}
            </SetCommentsContext.Provider>
        </CommentsContext.Provider>
    )
}


export function UseCommentContext(): TComment[] | null {
    const context = useContext(CommentsContext)
    if (!context) return null;
    return context
}

export function UseSetCommentContext(): TSetComment | null {
    const context = useContext(SetCommentsContext)
    if (!context) return null;
    return context
}


export default CommentsProvider