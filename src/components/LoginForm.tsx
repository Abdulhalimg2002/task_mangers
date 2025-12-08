import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginInputs } from "@/data";
import { loginSchema } from "@/validation";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import InputErrorMessage from "./ui/InputErrorMessage";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "@/config/axios.config";
import toast from "react-hot-toast";

interface IFormInput {
  identifier: string;
  password: string;
}

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>({
    resolver: yupResolver(loginSchema),
  });

 const onSubmit: SubmitHandler<IFormInput> = async (data) => {
  setIsLoading(true);

  try {
    // 1️⃣ Login
    const loginResponse = await axiosInstance.post("/auth/local", {
      identifier: data.identifier,
      password: data.password,
    });
    const { jwt } = loginResponse.data;

    if (!jwt) throw new Error("JWT not received from login.");

    // 2️⃣ Fetch full user with role
    const userResponse = await axiosInstance.get("/users/me?populate=role", {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    const user = userResponse.data;

    if (!user) throw new Error("User not found after login.");

    // 3️⃣ Store user + token
    localStorage.setItem("loggedInUser", JSON.stringify({ token: jwt, user }));

    // 4️⃣ Show success toast
    toast.success("Login successful!", {
      position: "bottom-center",
      duration: 2000,
    });

    // 5️⃣ Redirect based on role
    if (user.role?.name === "Admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }

  } catch (error: any) {
    console.error("Login failed:", error);
    toast.error(error.response?.data?.error?.message || error.message || "Login failed!");
  } finally {
    setIsLoading(false);
  }
};



  const loginRender = loginInputs.map(
    ({ name, placeholder, type, label, id, validation }, idx) => (
      <Field key={idx}>
        <FieldLabel className="text-white" htmlFor={id}>{label}</FieldLabel>
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          {...register(name, validation)}
        />
        {errors[name] && <InputErrorMessage msg={errors[name]?.message} />}
      </Field>
    )
  );

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="bg-[#000000] border-[#471396] shadow-[#471396] shadow-xl ">
        <CardHeader>
          <CardTitle className="text-white">Login to your account</CardTitle>
          <CardDescription className="text-white">
            Enter your email or username below to login
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              {loginRender}

              <Field>
                <Button className="bg-[#471396]" type="submit" isLoading={isLoading}>
                  Login
                </Button>
                <FieldDescription className="text-center text-white">
                  Don&apos;t have an account? <Link to="/signup"><span className="hover:text-[#065084] underline"> Sign up</span></Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
