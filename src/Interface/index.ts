import type { JSX } from "react";

export interface IRegisterInput {
  name: "email" | "username" | "password";
  placeholder: string;
  type: string;
  label: string;
  id: string;validation: {
    required?: boolean;
    minLength?: number;
    pattern?: RegExp;
  };


}
export interface ILoginInput {
  name: "identifier" | "password";
  placeholder: string;
  type: string;
   label: string;
  id: string;
   validation: {
    required?: boolean;
    minLength?: number;
    pattern?: RegExp;
  };

}
export interface IErrorResponse {
  error: {
    details?: {
      errors: {
        message: string;
      }[];
    };
    message?: string;
  };
}
export interface ITask {
  id:string
  title:string;
  description:string;
  dueDate:string;
  userId: string;
  user:IUser;
  task_status:string;
   documentId?: string;
   

}
export interface ustatus{
  id:string
  name:"pending"|"in-progress"|"success"
}

export interface Mytask{
  id:string
  title:string;
  description:string;
  dueDate:string;
  status:ustatus;
   task_status:string;
   documentId?: string;
}
export interface IUser {
  id: string;
  username: string;
  email?: string;
  role?: { name: string;  };
}
export interface ITaskInput {
  name: "title" | "description" | "dueDate" | "userId"; 
  placeholder?: string;
  type?: string;  // optional
  label: string;
  id: string;
  options?: { label: string; value: string }[]; // important for select
  validation?: {
    required?: boolean;
    minLength?: number;
    pattern?: RegExp;
  };
}
export interface updateU {
  name: "email" | "username";
  placeholder: string;
  type: string;
  validation: {
    required?: boolean;
    minLength?: number;
    pattern?: RegExp;
  };
}
export interface CardData {
  title: string;       // العنوان اللي رح يظهر
  count: number;       // الرقم الرئيسي
  icon: JSX.Element;   // الأيقونة
  // وصف اختياري
}
