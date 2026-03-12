import { TextField } from "@mui/material";
import type { FieldErrors, FieldValues, Path, UseFormRegister } from "react-hook-form";

interface DynamicInputType<T extends FieldValues> {
    type: string
    register: UseFormRegister<T>
    label: string
    error: FieldErrors<T>
    name: Path<T>
    required: boolean
}


// T is a generic type parameter.
// The component can work with any form type.
// So T is just a placeholder for a type.

const DynamicInput =<T extends FieldValues>({ type, register, label, error, name, required }:DynamicInputType<T>) => {
  const errors = error[name];
  const errorsMessage = errors?.message as string | undefined;
  return (
    <>
      <TextField
      sx={{display: 'flex', flexDirection: 'column'}}
        type={type}
        {...register(name)}
        label={
          required ? (
            <>
              {label}
              <span style={{ color: "red" }}>*</span>
            </>
          ) : (
            label
          )
        }
        error={!!errors}
        helperText={errorsMessage}
      />
    </>
  );
};
export default DynamicInput;
