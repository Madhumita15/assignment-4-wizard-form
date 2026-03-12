import type { AddressInputConfig } from "../../../typescript/type/input.type";

export const AddressInput: AddressInputConfig[] = [
  {
    label: "Present Address",
    name: "presentaddress",
    type: "text",
    required: true,
  },
  {
    label: "Enter City",
    name: "city",
    type: "text",
    required: true,
  },
  {
    label: "Enter State",
    name: "state",
    type: "text",
    required: false,
  },
];
