import Skeleton from "@/components/Skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import InputErrorMessage from "@/components/ui/InputErrorMessage";
import { Label } from "@/components/ui/label";
import Modal from "@/components/ui/Modal";
import Paginator from "@/components/ui/Paginator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Textarea from "@/components/ui/Textarea";
import axiosInstance from "@/config/axios.config";
import { taskInputs } from "@/data";
import useCustomQuery from "@/hooks/useAuthenticatedQuery";
import type { ITask, IUser } from "@/Interface";
import { taskSchema } from "@/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState, useEffect, type ChangeEvent } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";

interface ITasks {
  title: string;
  description: string;
  dueDate: string;
  userId: string;
}

const Tasks = () => {
  const userData = JSON.parse(localStorage.getItem("loggedInUser") || "{}");

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [queryVersion, setQueryVersion] = useState(1);
  const [isUpdating, setIsUpdating] = useState(false);
   const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [sortBy, setSortBy] = useState<string>("DESC");

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [tasksToEdit, setTasks] = useState<any>(null);
   const [isOpenConfirmModal, setIsOpenConfirmModal] = useState(false);

  const { data: tasksData, isLoading } = useCustomQuery({
    queryKey: ["tasks", `${queryVersion}`],
    url: "tasks?populate=user",
    config: { headers: { Authorization: `Bearer ${userData.jwt}` } },
  });

  const { data: users } = useCustomQuery({
    queryKey: ["users"],
    url: "users?populate=role",
    config: { headers: { Authorization: `Bearer ${userData.jwt}` } },
  });
    const {  data, isFetching } = useCustomQuery({
    queryKey: [`tasks-page-${page}`, `${pageSize}`, `${sortBy}`], //**todos */
    url: `/tasks?pagination[pageSize]=${pageSize}&pagination[page]=${page}&sort=createdAt:${sortBy}`,
    config: {
      headers: {
        Authorization: `Bearer ${userData.jwt}`,
      },
    },
  });

  const { register, reset, handleSubmit, setValue, watch, formState: { errors } } =
    useForm<ITasks>({
      resolver: yupResolver(taskSchema),
    });

  const selectedUser = watch("userId");

  const onCloseAddModal = () => {
    reset();
    setIsOpenModal(false);
  };

  const onOpenAddModal = () => setIsOpenModal(true);

  const onOpenEditModal = (task: ITask) => {
    setTasks(task);
    setIsEditModalOpen(true);  // فقط افتح المودال، وتعبيته تصير بالـ useEffect
  };
   const onClickPrev = () => {
    setPage((prev) => prev - 1);
  };
  const onClickNext = () => {
    setPage((prev) => prev + 1);
  };
 const onChangePageSize = (value: string) => {
  setPageSize(Number(value));
};
 const onChangeSortBy = (value: string) => {
  setSortBy(value);
};

  const onCloseEditModal = () => {
    reset();
    setIsEditModalOpen(false);
  };
   const closeConfirmModal = () => {
    setTasks({
      id: 0,
      title: "",
      description: "",
      dueDate: "",
      userId: "",
      user: { id: "", username: "" },
      
    });
    setIsOpenConfirmModal(false);
  };
   const openConfirmModal = (task: ITask) => {
    setTasks(task);
    setIsOpenConfirmModal(true);
  };

  // 🔥 الحل السحري: تعبئة حقول التعديل بعد فتح المودال
  useEffect(() => {
    if (isEditModalOpen && tasksToEdit) {
      reset({
        title: tasksToEdit.title || "",
        description: tasksToEdit.description || "",
        dueDate: tasksToEdit.date || "",
        userId: tasksToEdit.user?.id ? String(tasksToEdit.user.id) : "",
      });
    }
  }, [isEditModalOpen, tasksToEdit]);

  const onSubmitA: SubmitHandler<ITasks> = async (data) => {
    setIsUpdating(true);

    try {
      const { status } = await axiosInstance.post(`/tasks`, {
        data: {
          title: data.title,
          description: data.description,
          date: data.dueDate,
          task_status: "pending",
          user: {
            connect: [{ id: data.userId }],
          },
        },
      });

      if (status === 200 || status === 201) {
        onCloseAddModal();
        setQueryVersion((prev) => prev + 1);
      }
    } catch (error: any) {
      console.log("ERROR:", error.response?.data);
    } finally {
      setIsUpdating(false);
    }
  };
  const onRemove = async () => {
    try {
      const { status } = await axiosInstance.delete(`/tasks/${tasksToEdit.documentId}`, {
        headers: { Authorization: `Bearer ${userData.jwt}` },
      });
      if (status === 200 || status === 204) {
        toast.error("The tasks is deleted", {
          position: "bottom-center",
          duration: 1500,
          style: { backgroundColor: "red", color: "white", width: "fit-content" },
        });
        closeConfirmModal();
        setQueryVersion((prev) => prev + 1);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onSubmitU: SubmitHandler<ITasks> = async (data) => {
    setIsUpdating(true);
    console.log("Update Data:", data);
    try {
      const payload = {
        data: {
          title: data.title,
          description: data.description,
          date: data.dueDate,
          task_status: tasksToEdit.task_status,
          user: {
            connect: [{ id: data.userId }],
          },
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
  };

  if (isLoading)
    return (
      <div className="space-y-1 p-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Skeleton key={idx} />
        ))}
      </div>
    );

  return (
    <div>

      <div className="flex w-fit mx-auto my-10 gap-x-2">
        <Button onClick={onOpenAddModal} variant="default" size="sm">
          Add new task
        </Button>
        <Select value={sortBy} onValueChange={onChangeSortBy}>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Sort by" />
  </SelectTrigger>

  <SelectContent>
    <SelectItem value="ASC">Oldest</SelectItem>
    <SelectItem value="DESC">Latest</SelectItem>
  </SelectContent>
</Select>
<Select value={String(pageSize)} onValueChange={onChangePageSize}>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Page Size" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="10">10</SelectItem>
    <SelectItem value="50">50</SelectItem>
    <SelectItem value="100">100</SelectItem>
  </SelectContent>
</Select>


       
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {tasksData?.data?.length ? (
              tasksData.data.map((task: ITask) => (
                <TableRow key={task.id}>
                  <TableCell data-label="ID" className="font-medium">{task.id}</TableCell>
                  <TableCell data-label="Title">{task.title}</TableCell>
                  <TableCell data-label="User">{task.user?.username || "No user"}</TableCell>
                  <TableCell data-label="Status">{task.task_status}</TableCell>
                  <TableCell data-label="Action">
                    <div className="flex items-center justify-end w-full space-x-3">
                      <Button variant="default" size="sm" onClick={() => onOpenEditModal(task)}>
                        Edit
                      </Button>
                      <Button variant="default" size="sm" onClick={() => openConfirmModal(task)}>Remove</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-4">
                  No tasks found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="sm:hidden space-y-4">
        {tasksData?.data?.length ? (
          tasksData.data.map((task: ITask) => (
            <div key={task.id} className="bg-white rounded-lg shadow p-4 border">
              <div className="space-y-2">
                <div>
                  <span className="font-medium text-muted-foreground">ID: </span>
                  <span className="font-medium">{task.id}</span>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Title: </span>
                  <span>{task.title}</span>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">User: </span>
                  <span>{task.user?.username || "No user"}</span>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">Status: </span>
                  <span>{task.task_status}</span>
                </div>
                <div className="flex items-center justify-end space-x-3 pt-2">
                  <Button variant="default" size="sm" onClick={() => onOpenEditModal(task)}>
                    Edit
                  </Button>
                  <Button variant="default" size="sm">Remove</Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4">
            No tasks found
          </div>
        )}
      </div>
            {data?.meta && (
  <Paginator
    isLoading={isLoading || isFetching}
    total={data.meta.pagination.total}
    page={page}
    pageCount={data.meta.pagination.pageCount}
    onClickPrev={onClickPrev}
    onClickNext={onClickNext}
  />
)}

      {/* Add Modal */}
      <Modal isOpen={isOpenModal} closeModal={onCloseAddModal} title="Add a new task">
        <form onSubmit={handleSubmit(onSubmitA)} className="space-y-3">
          {taskInputs(users).map(({ name, placeholder, type, label }, idx) => (
            <div key={idx} className="space-y-1">
              <Label>{label}</Label>

              {name === "description" ? (
                <Textarea placeholder={placeholder} {...register(name)} />

              ) : name === "userId" ? (
                <Select onValueChange={(value) => setValue("userId", value)} value={selectedUser || ""}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a User" />
                  </SelectTrigger>
                  <SelectContent>
                    {users
                      ?.filter((u: IUser) => u.role?.name !== "Admin")
                      .map((u: IUser) => (
                        <SelectItem key={u.id} value={String(u.id)}>
                          {u.username}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>

              ) : (
                <Input type={type} placeholder={placeholder} {...register(name)} />
              )}

              {errors[name] && <InputErrorMessage msg={errors[name]?.message} />}
            </div>
          ))}


          <div className="flex items-center space-x-3 mt-4">
            <Button className="bg-blue-600" isLoading={isUpdating}>
              Done
            </Button>
            <Button type="button" className="bg-red-700" onClick={onCloseAddModal}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={isEditModalOpen} closeModal={onCloseEditModal} title="Edit task">
        <form onSubmit={handleSubmit(onSubmitU)} className="space-y-3">
          {taskInputs(users).map(({ name, placeholder, type, label }, idx) => (
            <div key={idx} className="space-y-1">
              <Label>{label}</Label>

              {name === "description" ? (
                <Textarea placeholder={placeholder} {...register(name)} />

              ) : name === "userId" ? (
                <Select onValueChange={(value) => setValue("userId", value)} value={selectedUser || ""}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a User" />
                  </SelectTrigger>
                  <SelectContent>
                    {users
                      ?.filter((u: IUser) => u.role?.name !== "Admin")
                      .map((u: IUser) => (
                        <SelectItem key={u.id} value={String(u.id)}>
                          {u.username}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>

              ) : (
                <Input type={type} placeholder={placeholder} {...register(name)} />
              )}

              {errors[name] && <InputErrorMessage msg={errors[name]?.message} />}
            </div>
          ))}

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
      {/* Confirm Remove Modal */}
      <Modal
        isOpen={isOpenConfirmModal}
        closeModal={closeConfirmModal}
        title="Are you sure you want to remove this task from your store ?"
         description="Deleting this task will remove it permanently from your inventory. Any associated data, sales history, and other related information will also be deleted. Please make sure this is the intended action."
      >
       <div className="flex items-center space-x-3 mt-4">
          <Button  onClick={onRemove}>
            Yes, Remove
          </Button>
          <Button  type="button" onClick={closeConfirmModal}>
            Cancel
          </Button>
        </div>
      </Modal>


    </div>
  );
};

export default Tasks;
