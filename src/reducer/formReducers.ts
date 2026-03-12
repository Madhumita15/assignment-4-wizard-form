import type { InitialstateInterface } from "../typescript/interface/reducer.interface";
import type { actionType } from "../typescript/type/reducer.type";


export const initialstate: InitialstateInterface = {
  step: 1,
  data: {
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    presentaddress: "",
    city: "",
    state: "",
    institute: "",
    marks: "",
    degree: "",
    department: "",
  },
};



export const reducerFn = (state = initialstate, action: actionType) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, data: { ...state.data, ...action.payload } };

    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };

    case "PREV_STEP":
      return { ...state, step: state.step - 1 };

    default:
      return state;
  }
};
