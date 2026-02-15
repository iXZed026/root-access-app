import { ChangeEvent, MouseEvent } from "react"

//ON CLICK
export type IOnClickButton = MouseEvent<HTMLButtonElement>
export type IOnClickInput = MouseEvent<HTMLOptionElement>

//ON CHNAGE
export type IOnChangeInput = ChangeEvent<HTMLInputElement>