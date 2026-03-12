import type { GlobalFormType } from "./global.type";

export type actionType =
  | { type: "UPDATE_FIELD"; payload: GlobalFormType }
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" };