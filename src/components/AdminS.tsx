import useCustomQuery from "@/hooks/useAuthenticatedQuery";


import {
  Card,
  CardAction,
  CardDescription,
 
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { BadgeCheck, BadgeMinus, CircleFadingArrowUp, ClipboardList, Users } from "lucide-react";
import type { CardData } from "@/Interface";

const AdminS=()=>{
  
    const userData = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    // Fetch users
const { data: usersData, isLoading: usersLoading } = useCustomQuery({
  queryKey: ["users-count"],
  url: "users?populate=role",
  config: { headers: { Authorization: `Bearer ${userData.jwt}` } },
});

// Fetch tasks
const { data: tasksData, isLoading: tasksLoading } = useCustomQuery({
  queryKey: ["tasks-count"],
  url: "tasks?populate=user",
  config: { headers: { Authorization: `Bearer ${userData.jwt}` } },
});

// Users count (excluding Admin)
const usersCount =
  usersData?.filter((u: any) => u.role?.name !== "Admin").length || 0;

// Tasks total
const tasksCount = tasksData?.data?.length || 0;

// Status counts
const pendingCount = tasksData?.data?.filter((t: any) => t.task_status === "pending").length || 0;
const inProgressCount = tasksData?.data?.filter((t: any) => t.task_status === "in-progress").length || 0;
const successCount = tasksData?.data?.filter((t: any) => t.task_status === "success").length || 0;
  const cards: CardData[] = [
  { title: "Users", count: usersCount, icon: <Users /> },
  { title: "Pending", count: pendingCount, icon: <BadgeMinus /> },
  { title: "In-Progress", count: inProgressCount, icon: <CircleFadingArrowUp /> },
  { title: "Success", count: successCount, icon: <BadgeCheck /> },
  { title: "Tasks", count: tasksCount, icon: <ClipboardList /> },
];
  if (usersLoading || tasksLoading) {
    return <div className="flex justify-center py-10">Loading...</div>;
  }
  
    return(
         

        
          <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
     {cards.map((cards,index)=>(
      <Card
  key={index}
  className="@container/card bg-[#0C0C0C] text-white shadow-lg border border-gray-800 rounded-2xl  bg-none!"
>
  <CardHeader>
    <CardDescription className="text-gray-400">
      {cards.title}
    </CardDescription>

    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
      {cards.count}
    </CardTitle>

    <CardAction className="text-white">
      {cards.icon}
    </CardAction>
  </CardHeader>
</Card>


          ))}
   
     
    </div>
    )
}
export default AdminS;