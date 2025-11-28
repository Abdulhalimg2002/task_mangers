import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface IProps {
  isAllowed: boolean | (() => boolean);
  redirectPath: string | (() => string);
  children: ReactNode;
  data?: unknown;
}

const ProtectedRoute = ({ isAllowed, redirectPath, children, data }: IProps) => {
  const allowed = typeof isAllowed === "function" ? isAllowed() : isAllowed;
  const path = typeof redirectPath === "function" ? redirectPath() : redirectPath;

  if (!allowed) return <Navigate to={path} replace state={data} />;
  return <>{children}</>;
};

export default ProtectedRoute;
