import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Home from "@/Pages/Home";
import Admin from "@/Pages/Dashboard/Admin";
import Login from "@/Pages/Login";
import Signup from "@/Pages/Singup";

import ErrorHandler from "@/components/errors/ErrorHandler";
import Tasks from "@/Pages/Dashboard/Tasks";
import MyProfile from "@/Pages/Dashboard/MyProfile";

import Layout from "@/Pages/Dashboard/Layout";
import LayoutU from "@/Pages/LayoutU";
import Uprofile from "@/Pages/Uprofile";


// Helper to get logged-in user
const getUserData = () => {
  const dataString = localStorage.getItem("loggedInUser");
  const data = dataString ? JSON.parse(dataString) : null;
  const token = data?.token || null;
  const user = data?.user || null;
  const isAdmin = user?.role?.name === "Admin";
  return { token, user, isAdmin };
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
 
      <Route
        path="/login"
        element={
          <ProtectedRoute
            isAllowed={() => !getUserData().token}
            redirectPath={() => (getUserData().isAdmin ? "/admin" : "/")}
          >
            <Login />
          </ProtectedRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <ProtectedRoute
            isAllowed={() => !getUserData().token}
            redirectPath={() => (getUserData().isAdmin ? "/admin" : "/")}
          >
            <Signup />
          </ProtectedRoute>
        }
      />
      {/*Route user */}
      <Route path="/" element={<LayoutU/>} errorElement={<ErrorHandler />}>
  <Route
        index
        element={
          <ProtectedRoute
            isAllowed={() => {
              const { token, isAdmin } = getUserData();
              return !!token && !isAdmin;
            }}
            redirectPath="/login"
          >
            <Home />
          </ProtectedRoute>
        }
      />
      <Route path="MProfile"  element={
          <ProtectedRoute
            isAllowed={() => {
              const { token, isAdmin } = getUserData();
              return !!token && !isAdmin;
            }}
            redirectPath="/login"
          >
            <Uprofile />
          </ProtectedRoute>
        }></Route>
      </Route>
       {/*Route admin */}
    
      <Route path="/admin"  element={<Layout/>} errorElement={<ErrorHandler />} >
<Route
        index
        element={
          <ProtectedRoute
            isAllowed={() => {
              const { token, isAdmin } = getUserData();
              return !!token && isAdmin;
            }}
            redirectPath="/login"
          >
            <Admin />
          </ProtectedRoute>
        }
      />
<Route
        path="Tasks"
        element={
          <ProtectedRoute
            isAllowed={() => {
              const { token, isAdmin } = getUserData();
              return !!token && isAdmin;
            }}
            redirectPath="/login"
          >
            <Tasks />
          </ProtectedRoute>
        }
        />
        <Route
        path="profile"
        element={
          <ProtectedRoute
            isAllowed={() => {
              const { token, isAdmin } = getUserData();
              return !!token && isAdmin;
            }}
            redirectPath="/login"
          >
            <MyProfile />
          </ProtectedRoute>
        }
        />
 </Route>
 

      
    </>
  )
);

export default router;
