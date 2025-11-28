import { AppSidebar } from "@/components/app-sidebar";
import { Outlet } from "react-router-dom";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";


const layout=()=>{
  
    return(
      
        <SidebarProvider>
          
      <AppSidebar />
      <SidebarInset>
            <header className="flex h-16 shrink-0 items-center gap-2 border-b">
          <div className="flex items-center gap-2 px-3">
            <SidebarTrigger children={undefined}   />

            <Separator orientation="vertical" className="mr-2 h-4" />
            
          </div>
        </header>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
    )
}
export default layout;
