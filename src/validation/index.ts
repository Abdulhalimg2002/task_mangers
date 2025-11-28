import * as yup from "yup"
export const registerSchema = yup
  .object({
    username: yup
      .string()
      .required("Username is required")
      .min(5, "Username should be at least 5 charachters"),
    email: yup
      .string()
      .required("Email is required")
      .matches(/^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/, "Not a valid email address.") ,
    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password should be at least 6 charachters."),
  })
  .required();
  export const loginSchema = yup
  .object({
    identifier: yup
      .string()
      .required("Email is required")
      .matches(/^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/, "Not a valid email address."),
    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password should be at least 6 charachters."),
      
  })
  
  .required();
 
const todayStr = new Date().toISOString().split("T")[0];
export const taskSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Title is required")
    .min(5, "Title should be at least 5 characters"),

  description: yup
    .string()
    .trim()
    .required("Description is required")
    .min(10, "Description should be at least 10 characters."),

 dueDate: yup
  .string()
  .required("Due Date is required")
  .test("not-in-past", "Due date cannot be in the past", (value) => {
    if (!value) return false;
    return value >= todayStr;
  }),

  userId: yup
    .string()
    .required("Users is required"),
});
 export const loginSchemaU = yup
  .object({
   username: yup
      .string()
      .required("Username is required")
      .min(6,"the username must be least 6 charachters. "),
   email: yup
      .string()
      .required("Email is required")
      .matches(/^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/, "Not a valid email address.") ,
      
  })
  
  .required();
