
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { registerInputs } from "@/data"
import { registerSchema } from "@/validation"
import { useForm, type SubmitHandler } from "react-hook-form"
import toast from "react-hot-toast";

import { yupResolver } from "@hookform/resolvers/yup";
import InputErrorMessage from "./ui/InputErrorMessage"
import { Button } from "./ui/button"
import { Link, useNavigate } from "react-router-dom"
import axiosInstance from "@/config/axios.config"
import type { IErrorResponse } from "@/Interface"
import type { AxiosError } from "axios"
import { useState } from "react"



interface IFormInput {
  username: string;
  email: string;
  password: string;
}

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
   const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
const {
    register,
    handleSubmit,
    formState: { errors }, 
  } = useForm<IFormInput>({
    resolver: yupResolver(registerSchema),
  });
  
  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    setIsLoading(true);
    console.log(data);
    try{
      const{status}=await axiosInstance.post("auth/local/register", data);
      if(status===200){
        toast.success(
          "You will navigate to the login page after 2 seconds to login.",
          {
            position: "bottom-center",
            duration: 1500,
            style: {
              backgroundColor: "black",
              color: "white",
              width: "fit-content",
            },
          }
        );
        setTimeout(()=>{
          navigate("/login");
        },2000);
       
      }

    }catch (error) {
      //  * 3 - Rejected => FAILED => (OPTIONAL)
      console.log(error);
      const errorObj = error as AxiosError<IErrorResponse>;
      // console.log(error);
      toast.error(`${errorObj.response?.data.error.message}`, {
        position: "bottom-center",
        duration: 4000,
      });
    }finally {
      setIsLoading(false);
    }
  }
  const registerrender=registerInputs.map(({name,validation,placeholder,type,label,id},idx)=>{
    return(
      <Field key={idx}>
              <FieldLabel className="text-white"  htmlFor={id}>{label}</FieldLabel>
              <Input id={id}  type={type} placeholder={placeholder}  {...register(name, validation)}  />
              {errors[name] && <InputErrorMessage msg={errors[name]?.message} />}
            </Field>

    )
  })
  return (
    <>

  
    <Card {...props} className="bg-[#000000] border-[#471396] shadow-[#471396] shadow-xl " >
      <CardHeader >
        <CardTitle className="text-white">Create an account</CardTitle>
        <CardDescription className="text-white">
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            
          {registerrender}
           
            <FieldGroup>
              <Field>
              <Button className="bg-[#471396]"  isLoading={isLoading}>
          {isLoading ? "Loading... " : "Register"}
        </Button>
                
                <FieldDescription className="px-6 text-center text-white">
                  Already have an account? <Link to={"/login"} ><span className="hover:text-[#065084] underline">Sign in</span></Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
    </>
  )
}


