import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Paper} from "@mui/material";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { CreateFormContext } from "../context/CreateFormContext";
import type { AcademicInfoType } from "../typescript/type/form.type";
import type { GlobalFormType } from "../typescript/type/global.type";
import { AcademicInput } from "../services/json/inputsData/academic.input";
import DynamicInput from "./DynamicInput";
import { AcademicSchema } from "../services/validation/form.validation";

const AcademicDetails = () => {
  const context = useContext(CreateFormContext);
  if (!context) {
    throw new Error("Form Context is not provided");
  }
  const { state, dispatch } = context;
  console.log("academic data", state.data);

  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm<AcademicInfoType>({
    resolver: yupResolver(AcademicSchema),
    defaultValues: {
      institute: state.data.institute,
      department: state.data.department,
      degree: state.data.degree,
      marks: state.data.marks,
    },
  });

  const onSubmit = (data: GlobalFormType) => {
    console.log("data", data);
    dispatch({ type: "UPDATE_FIELD", payload: data });
    dispatch({ type: "NEXT_STEP" });
  };

  const handleBack = () => {
    dispatch({ type: "PREV_STEP" });
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: 'column',
          justifyContent: "center",
          marginTop: "30px",
                    gap: 3

        }}
      >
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
          {AcademicInput.map((input) => (
            <DynamicInput
              key={input.name}
              name={input.name}
              register={register}
              error={errors}
              label={input.label}
              required={input.required}
              type={input.type}
            />
          ))}

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              gap: 4,
              justifyContent: 'right',
              mt: 4,
            }}
          >
            <Button
              variant='contained'
              color='error'
              onClick={handleBack}
              sx={{
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: 1,
                
              }}
            >
              Back
            </Button>

            <Button
              variant='contained'
              color='success'
              type="submit"
             
              sx={{
                
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: 1,
              }}
            >
              Next
            </Button>
          </Box>
        </form>
         </Paper>
      </Box>
    </>
  );
};
export default AcademicDetails;
