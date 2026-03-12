
import type { PersonalInputConfig } from "../../../typescript/type/input.type"




export const PersonalInput: PersonalInputConfig[] = [
    {
        label: "First Name",
        name: "firstname",
        type: "text",
        required: true
    },
    {
        label: "Last Name",
        name: "lastname",
        type: "text",
        required: true
    },
    {
        label: "Email",
        name: "email",
        type: "text",
        required: true
    },
    {
        label: "Phone Number",
        name: "phone",
        type: "text",
        required: false
    }

]
