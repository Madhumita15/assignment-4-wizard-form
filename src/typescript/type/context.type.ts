import type { ActionDispatch } from "react"
import type { InitialstateInterface } from "../interface/reducer.interface"
import type { actionType } from "./reducer.type"

export type FormContextType = {
    state: InitialstateInterface
    dispatch: ActionDispatch<[action: actionType]>
}