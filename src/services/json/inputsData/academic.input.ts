
import type { AcademicInputConfig } from "../../../typescript/type/input.type"



export const AcademicInput: AcademicInputConfig[]= [
    {
        label: "Institute Name",
        name: "institute",
        type: "text",
        required: true
    },
    {
        label: "Degree Name",
        name: "degree",
        type: "text",
        required: true
    },
    {
        label: "Enter Marks",
        name: "marks",
        type: "text",
        required: true
    },
    {
        label: "Department Name",
        name: "department",
        type: "text",
        required: false
    },

]