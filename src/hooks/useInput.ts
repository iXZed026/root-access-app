"use client";
import { IOnChangeInput } from "@/types/Events";
import { useState, ChangeEvent } from "react";

type UseInputReturn = [
    string,
    {
        value: string;
        onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    },
    () => void
];

function useInput(initialValue: string): UseInputReturn {
    const [input, setInput] = useState<string>(initialValue);

    function clearInput() {
        setInput("");
    }

    function changeInput(e: IOnChangeInput) {
        setInput(e.target.value);
    }

    const inputAttributeBinding = {
        value: input,
        onChange: changeInput,
    };

    return [input, inputAttributeBinding, clearInput];
}

export default useInput;
