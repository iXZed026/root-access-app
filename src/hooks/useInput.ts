// hooks/useInput.ts
"use client";
import { useState, ChangeEvent } from "react";

type TInputElement = HTMLInputElement | HTMLTextAreaElement;

type UseInputReturn = [
    string,
    {
        value: string;
        onChange: (e: ChangeEvent<TInputElement>) => void;
    },
    () => void
];

function useInput(initialValue: string): UseInputReturn {
    const [input, setInput] = useState<string>(initialValue);

    function clearInput() {
        setInput("");
    }

    function changeInput(e: ChangeEvent<TInputElement>) {
        setInput(e.target.value);
    }

    const inputAttributeBinding = {
        value: input,
        onChange: changeInput,
    };

    return [input, inputAttributeBinding, clearInput];
}

export default useInput;