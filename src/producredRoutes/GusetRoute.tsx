
import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/authContext";

type GusetRouteProps = {
  children: ReactNode;
};

export default function GusetRoute({ children }: GusetRouteProps) {
  const { isAuthenticated } = useContext(AuthContext);

  return isAuthenticated ? <Navigate to="/" /> : children;
}
