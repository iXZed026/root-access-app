import { IChildren } from '@/types/Chilren'
import React, { createContext, useContext, useState } from 'react'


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


export function useCommentContext() {
    const context = useContext(CommentsContext)
    if (!context) return;
    return context
}

export function useSetCommentContext() {
    const context = useContext(SetCommentsContext)
    if (!context) return;
    return context
}


export default CommentsProvider