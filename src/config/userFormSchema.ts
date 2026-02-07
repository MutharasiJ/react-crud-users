export const userFormSchema = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: "First name is required",
    pattern: {
      value: /^[A-Z][a-zA-Z]*$/,
      message: "First letter must be Capital"
    }
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: "Last name is required",
    pattern: {
      value: /^[A-Z][a-zA-Z]*$/,
      message: "First letter must be Capital"
    }
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: "Phone number is required",
    pattern: {
      value: /^[6-9]\d{9}$/,
      message: "Enter valid 10 digit mobile number"
    }
  },
  
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: "Email is required",
    pattern: {
      value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
      message: "Email must end with @gmail.com"
    }
  }
] as const;
