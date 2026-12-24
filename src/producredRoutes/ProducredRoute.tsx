import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../contexts/authContext";

type ProducredRouteProps = {
    children:ReactNode;
}



export default function ProducredRoute({children}: ProducredRouteProps) {

  const {isAuthenticated} = useContext(AuthContext);
  return isAuthenticated ?(
    children
  ):(
    <Navigate to={"/auth/signin"}/>
  ) 

  
}