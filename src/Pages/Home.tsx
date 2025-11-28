import Skeleton from "@/components/Skeleton";
import { Button } from "@/components/ui/button";

import Modal from "@/components/ui/Modal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import axiosInstance from "@/config/axios.config";
import useCustomQuery from "@/hooks/useAuthenticatedQuery";
import type { Mytask } from "@/Interface";

import { yupResolver } from "@hookform/resolvers/yup";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";


interface mytasks{
task_status:string;

}

    
const Home=()=>{
   const userData = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
   const [isUpdating, setIsUpdating] = useState(false);
   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [tasksToEdit, setTasks] = useState<any>(null);
     const [queryVersion, setQueryVersion] = useState(1);
     const { data: tasksData, isLoading } = useCustomQuery({
    queryKey: ["tasks", `${queryVersion}`],
    url: "users/me?populate=tasks",
    config: { headers: { Authorization: `Bearer ${userData.jwt}` } },
  });
  
  const{ reset, handleSubmit, setValue, watch}= useForm<mytasks>();
     const selectedUser = watch("task_status");

     const onOpenEditModal = (mytask: Mytask) => {
         setTasks(mytask);
          setValue("task_status", mytask.task_status);
         setIsEditModalOpen(true);  // فقط افتح المودال، وتعبيته تصير بالـ useEffect
       };
        const onCloseEditModal = () => {
    reset();
    setIsEditModalOpen(false);
  };

    const onSubmitUt:SubmitHandler<mytasks>=async(data)=>{
        setIsUpdating(true);
console.log("upadte",data);
try {
     const payload = {
        data: {
          task_status: data.task_status,
         
        },
      };
      const { status } = await axiosInstance.put(`/tasks/${tasksToEdit.documentId}`, payload, 
         { headers: { Authorization: `Bearer ${userData.jwt}` } }
      );
       if (status === 200) {
        onCloseEditModal();
        setQueryVersion((prev) => prev + 1);
      }
    
} catch (error) {
    console.log("ERROR:", error);
    
}
finally {
      setIsUpdating(false);
    }
    }
  if (isLoading)
    return (
      <div className="space-y-1 p-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Skeleton key={idx} />
        ))}
      </div>
    );
    
    return(

        <div>
             <div className="sm:block">
                <Table>
                    <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>des</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
           <TableBody>
          {tasksData?.tasks?.length ? (tasksData.tasks.map((mytask:Mytask)=>(
<TableRow key={mytask.id}>
                  <TableCell data-label="ID" className="font-medium">{mytask.id}</TableCell>
                  <TableCell data-label="Title">{mytask.title}</TableCell>
                   <TableCell data-label="des">{mytask.description}</TableCell>
                  <TableCell data-label="Status">{mytask.task_status}</TableCell>
                  <TableCell data-label="Action">
                    <div className="flex items-center justify-end w-full space-x-3">
                      <Button variant="default" onClick={() => onOpenEditModal(mytask)} size="sm" >
                        Edit
                      </Button>
                     
                    </div>
                  </TableCell>
                </TableRow>

          ))): (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-4">
                  No tasks found
                </TableCell>
              </TableRow>
             
            )}
             </TableBody>

                </Table>
             </div>
             {/* Edit Modal */}
      <Modal isOpen={isEditModalOpen} closeModal={onCloseEditModal} title="Edit task">
        <form onSubmit={handleSubmit(onSubmitUt)} className="space-y-3">
         <Select onValueChange={(value) => setValue("task_status", value)} value={selectedUser || ""}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue  />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
  <SelectItem value="in-progress">In Progress</SelectItem>
  <SelectItem value="success">Success</SelectItem>
                    
                  </SelectContent>
                 
                </Select>
                
                



          <div className="flex items-center space-x-3 mt-4">
            <Button className="bg-blue-600" isLoading={isUpdating}>
              Update
            </Button>
            <Button type="button" className="bg-red-700" onClick={onCloseEditModal}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
        
        </div>
    )
}
export default Home;

