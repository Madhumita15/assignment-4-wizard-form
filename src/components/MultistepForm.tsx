import { useContext } from "react";
import AcademicDetails from "./AcademicDetails";
import AddressDetails from "./AddressDetails";
import PersonalDetails from "./PersonalDetails";
import Review from "./Review";
import { CreateFormContext } from "../context/CreateFormContext";
import { Box, Step, StepLabel, Stepper } from "@mui/material";

const MultistepForm = () => {
  const context = useContext(CreateFormContext);
  if (!context) {
    throw new Error("Form Context is not provided");
  }
  const { state } = context;

  const steps = [
    "Personal Details",
    "Academic Details",
    "Address Details",
    "Final Review",
  ];

  const renderstep = () => {
    switch (state.step) {
      case 1:
        return <PersonalDetails />;
      case 2:
        return <AcademicDetails />;
      case 3:
        return <AddressDetails />;
      case 4:
        return <Review />;
    }
  };

  return (
    <>
    <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Box sx={{width: '750px', paddingTop: '50px', }}>
        <Stepper activeStep={state.step - 1}>
          {steps.map((label) => (
            <Step sx={{color: 'white'}} key={label}>
              <StepLabel sx={{color: 'white'}}>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        {renderstep()}
      </Box>
      </Box>
    </>
  );
};
export default MultistepForm;
