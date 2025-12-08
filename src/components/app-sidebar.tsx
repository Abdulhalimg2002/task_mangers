import * as React from "react";
import { User } from "lucide-react";
import { Link } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";

// Sample navigation data
const data = {
  navMain: [
    { title: "Home", url: "/admin" },
    { title: "Tasks", url: "tasks" },
    { title: "My Profile", url: "profile" },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  
  const storageKey = "loggedInUser";

  // قراءة بيانات المستخدم بأمان
  const userDataString = localStorage.getItem(storageKey);
  const userData = userDataString ? JSON.parse(userDataString) : null;
  const username = userData?.user?.username || "Guest";

  const onLogout = () => {
    localStorage.removeItem(storageKey);
    // Redirect مباشرة للـ login بعد logout
    location.replace("/login");
  };

  return (
    <Sidebar {...props} className="border-[#090040]">
      <SidebarHeader className="bg-[#090040] ">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg"  asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <User className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium text-white">{username}</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="bg-[#090040] ">
        <SidebarGroup>
          <SidebarMenu>
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <Link to={item.url} className="font-medium text-white">
                    {item.title}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}

            <Button
            variant={"loout"}
              size={"default"}
             
              onClick={onLogout}
            >
              Logout
            </Button>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
