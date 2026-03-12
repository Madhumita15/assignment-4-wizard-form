import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Paper} from "@mui/material";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { CreateFormContext } from "../context/CreateFormContext";
import type { PersonalInfoType } from "../typescript/type/form.type";
import type { GlobalFormType } from "../typescript/type/global.type";
import { PersonalInput } from "../services/json/inputsData/personal.input";
import DynamicInput from "./DynamicInput";
import { PersonalSchema } from "../services/validation/form.validation";



const PersonalDetails = () => {
  const context = useContext(CreateFormContext);
  if (!context) {
    throw new Error("Form Context is not provided");
  }
  const { state, dispatch } = context;

  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm<PersonalInfoType>({
    resolver: yupResolver(PersonalSchema),
    defaultValues: {
      firstname: state.data.firstname,
      lastname: state.data.lastname,
      email: state.data.email,
      phone: state.data.phone,
    },
  });

  const onSubmit = (data: GlobalFormType) => {
    console.log("data", data);
    dispatch({ type: "UPDATE_FIELD", payload: data });
    dispatch({ type: "NEXT_STEP" });
  };
  return (
    <>
    <Box sx={{display: 'flex', alignItems: 'center',flexDirection: 'column', gap: 3, justifyContent: 'center', marginTop: '30px'}}>
       <Paper
          elevation={3}
          sx={{
            width: "70%",
            p: 4,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          }}>
         
       
        <form
          onSubmit={handleSubmit(onSubmit)}
          style={{
             display: "flex",
          flexDirection: "column",
          gap: '15px',
          
          }}
        >
        {PersonalInput.map((input) => (
          <DynamicInput<PersonalInfoType>
            key={input.name}
            name={input.name}
            label={input.label}
            register={register}
            type={input.type}
            error={errors}
            required={input.required}
          />
        ))}

        <Button sx={{margin: 'auto',}} color="success" type="submit" variant="contained">
          Next
        </Button>
      </form>
      </Paper>
    </Box>
      
    </>
  );
};

export default PersonalDetails;
