import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { IupdateInput } from "@/data";
import { Input } from "@/components/ui/input";
import InputErrorMessage from "@/components/ui/InputErrorMessage";
import Modal from "@/components/ui/Modal";
import toast from "react-hot-toast";
import axiosInstance from "@/config/axios.config";
import { loginSchemaU } from "@/validation";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";


interface Iuser {
  username: string;
  email: string;
  id?: number;
}
const Uprofile=()=>{
     const storageKey = "loggedInUser";
    
      // قراءة بيانات المستخدم بأمان
      const userDataString = localStorage.getItem(storageKey);
      const userData = userDataString ? JSON.parse(userDataString) : null;
      const username = userData?.user?.username || "Guest";
      // Mocked user data for now; in real app this could be fetched or passed as props
       const [isEditModalOpen, setIsEditModalOpen] = useState(false);
      const [isUpdating, setIsUpdating] = useState(false);
        const email = userData?.user?.email || "Not provided";
        const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
      } = useForm<Iuser>({
        resolver: yupResolver(loginSchemaU),
      });
    
       const onCloseEditModal = () => {
        reset();
        setIsEditModalOpen(false);
      };
    
      const onOpenEditModal = (user: Iuser) => {
        reset({
          username: user.username,
          email: user.email,
        });
        setIsEditModalOpen(true);
      };
    
      const onSubmit:SubmitHandler<Iuser>=async(data)=>{
        setIsUpdating(true);
        console.log(data);
          try {
          const { status } = await axiosInstance.put(
            `/users/${userData.user.id}`,
            data,
            {
              headers: {
                Authorization: `Bearer ${userData.jwt}`,
              },
            }
          );
    
          if (status === 200) {
            // تحديث بيانات المستخدم في localStorage
            const updatedUser = {
              ...userData,
              user: { ...userData.user, ...data },
            };
            localStorage.setItem(storageKey, JSON.stringify(updatedUser));
    
            toast.success("User updated successfully!", {
              position: "bottom-center",
            });
            onCloseEditModal();
          }
        } catch (error) {
          console.error(error);
          toast.error("Something went wrong!", { position: "bottom-center" });
        } finally {
          setIsUpdating(false);
        }
        
      }
       const renderupdate = IupdateInput.map(
        ({ name, placeholder, type, validation }, idx) => {
          return (
            <div key={idx}>
              <Input
                type={type}
                placeholder={placeholder}
                {...register(name, validation)}
              />
              {errors[name] && (
                <InputErrorMessage msg={errors[name]?.message} />
              )}
            </div>
          );
        }
      );
    return(
        <div className="flex justify-center mt-10">
      <Card className="w-full max-w-md bg-[#000000] border-[#000000] text-white">
        <CardHeader>
          <CardTitle className="text-white">My Profile</CardTitle>
          <CardAction>
            <Button  onClick={() => onOpenEditModal(userData.user)} className="bg-green-600" size="sm">
              Edit User
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 ">
            <div>
              <p className="text-sm font-medium  mb-1 text-white">Username</p>
              <p className="text-lg font-semibold text-white">{username}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-white mb-1">Email</p>
              <p className="text-lg font-semibold text-white">{email}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Modal
        isOpen={isEditModalOpen}
        closeModal={onCloseEditModal}
        title="Edit Profile"
      >
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          {renderupdate}

          <div className="flex items-center space-x-3 mt-4">
            <Button
              className="bg-indigo-700 hover:bg-indigo-800 shadow-md"
              isLoading={isUpdating}
            >
              Update
            </Button>
            <Button  type="button" onClick={onCloseEditModal}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
    )
}
export default Uprofile;