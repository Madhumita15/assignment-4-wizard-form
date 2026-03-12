import type { Path } from "react-hook-form"
import type { AcademicInfoType, AddressInfoType, PersonalInfoType } from "./form.type"

export type AcademicInputConfig = {
    label: string
    name: Path<AcademicInfoType>
    type: string
    required: boolean
}

export type AddressInputConfig = {
  label: string;
  name: Path<AddressInfoType>;
  type: string;
  required: boolean;
};

export type PersonalInputConfig = {
    label: string
    name: Path<PersonalInfoType>
    type: string
    required: boolean
}