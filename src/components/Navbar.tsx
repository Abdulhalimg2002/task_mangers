import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet"

import { Menu } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "./ui/button"

const Navbar = () => {
   const { pathname } = useLocation();
    const storageKey = "loggedInUser";
      const onLogout = () => {
    localStorage.removeItem(storageKey);
    setTimeout(() => {
      location.replace(pathname);
    }, 1500);
  };
  return (
    <header className="border-b">
      <div className="container flex items-center justify-between h-16">

        {/* Logo */}
        <div className="text-xl font-bold"></div>

        {/* Desktop Menu */} 
        <div className="hidden md:flex">
          <NavigationMenu>
            <NavigationMenuList className="text-white ">
              <NavigationMenuItem>
             <NavigationMenuLink href="/"  > Home</NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink href="/MProfile" > Profile</NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button
              className="bg-indigo-500 text-white p-2 rounded-md cursor-pointer"
              onClick={onLogout}
            >
              Logout
            </Button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="p-2 border rounded-md">
              <Menu className="h-5 w-5" />
            </SheetTrigger>

            <SheetContent side="left" className="w-64 p-4">
              <SheetTitle className="hidden">Menu</SheetTitle>
              <SheetDescription className="hidden">
                Navigation 
              </SheetDescription>
              <div className="flex flex-col gap-3">

               
               <Link to="/">Home</Link>
                <Link to={"/MProfile"}>Profile</Link>
                 <Button 
                 size={"sm"} 
                 variant={"destructive"}
                 
              className="bg-indigo-500 text-white pl-2 rounded-md cursor-pointer"
              onClick={onLogout}
            >
              Logout
            </Button>

              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  )
}

export default Navbar
