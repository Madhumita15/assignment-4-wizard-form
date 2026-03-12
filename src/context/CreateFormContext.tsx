import { createContext } from "react";
import type { FormContextType } from "../typescript/type/context.type";

 export const CreateFormContext = createContext<FormContextType | undefined>(undefined)