import * as yup from "yup";

export const PersonalSchema = yup.object({
  firstname: yup.string().required("First Name is required"),
  lastname: yup.string().required("Last Name is required"),
  email: yup.string().required("Email is required").email("Invalid Email"),
});

export const AddressSchema = yup.object({
  presentaddress: yup.string().required("Present Address is required"),
  city: yup.string().required("City is required"),
});

export  const AcademicSchema = yup.object({
    institute: yup.string().required("Institute Name is required"),
    degree: yup.string().required("Degree is required"),
    marks: yup.string().required("Marks is required"),
  });