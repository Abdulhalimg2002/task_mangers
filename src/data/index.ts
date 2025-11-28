import type { ILoginInput, IRegisterInput, ITaskInput, IUser, updateU } from "@/Interface";

export const registerInputs: IRegisterInput[] = [
    {
        id: "username",
        label: "Username",
        name: "username",
        placeholder: "Enter your username",
        type: "text",
         validation: {
      required: true,
      minLength: 5,
    },
    },
    {
        id: "email",
        label: "Email",
        name: "email",
        placeholder: "Enter your email",
        type: "email",
         validation: {
      required: true,
      pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
    },
    },
    {
        id: "password",
        label: "Password",
        name: "password",
        placeholder: "Enter your password",
        type: "password",
        validation: {
      required: true,
      minLength: 6,
    },
    },
];
export const loginInputs: ILoginInput[] = [
    {
        id: "identifier",
        label: " Email",
        name: "identifier",
        placeholder: "Enter your email",
        type: "email",
         validation: {
      required: true,
      pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
    },
        
    },
    {
        id: "password",
        label: "Password",
        name: "password",
        placeholder: "Enter your password",
        type: "password",
           validation: {
      required: true,
      minLength: 6,
    },
        
    },

];
export const taskInputs = (users?: IUser[]): ITaskInput[] => [
  {
    name: "title",
    placeholder: "Enter title",
    type: "text",
    label: "Title",
    id: "title",
    validation: { required: true, minLength: 5 },
  },
  {
    name: "description",
    placeholder: "Enter description",
    label: "Description",
    id: "description",
    validation: { required: true, minLength: 10 },
  },
  {
    name: "dueDate",
    label: "Due Date",
    id: "dueDate",
    type: "date",
    validation: { required: true  },
  },
  {
    name: "userId",
    label: "Assign to",
    id: "userId",
    options: users?.map(user => ({ label: user.username, value: user.id })) || [],
    validation: { required: true },
  },
];
export const IupdateInput: updateU[] = [
  {
    name: "username",
    placeholder: "Username",
    type: "text",
    validation: {
      required: true,
      minLength: 5,
    },
  },
  {
    name: "email",
    placeholder: "Email",
    type: "email",
    validation: {
      required: true,
      pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
    },
  },

];


