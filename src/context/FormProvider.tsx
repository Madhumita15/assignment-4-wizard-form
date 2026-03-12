import { useReducer, type ReactNode } from "react";
import { CreateFormContext } from "./CreateFormContext";
import { initialstate, reducerFn } from "../reducer/formReducers";
import { useEffect } from "react";
import type { InitialstateInterface } from "../typescript/interface/reducer.interface";

const FormProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducerFn, initialstate, () => {
    try {
      const storeData = localStorage.getItem("formdata");
      return storeData ? JSON.parse(storeData) as InitialstateInterface : initialstate;
    } catch {
      return initialstate;
    }

  });

  useEffect(() => {
    localStorage.setItem("formdata", JSON.stringify(state));
  }, [state]);
  return (
    <CreateFormContext value={{ state, dispatch }}>
      {children}
    </CreateFormContext>
  );
};

export default FormProvider;
