import axios from "axios";
import { useState ,createContext, type ReactNode, type Dispatch, type SetStateAction, useEffect} from "react";
import type { User } from "../interfaces/User";





type AuthContextProviderProps = {
  children: ReactNode;
};


type AuthContextType = {
  isAuthenticated: boolean;
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
  user?:User;
  Logout: () => void;
};



export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  user: undefined,
  Logout: () => {},
}); 




export function AuthContextProvider({ children }: AuthContextProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = 
  useState(!!localStorage.getItem("token"));


const [user, setUser] = useState<User >();

useEffect(() => {
  if(localStorage.getItem("token")) {
    getUseProfile();
  }
}, [isAuthenticated]);


function getUseProfile() {
    axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: {
        token: localStorage.getItem("token")   
    }
}).then((res) => {
  const user: User = res.data.data.user;
  setUser(user);
}).catch((error) => {

if(error.response && error.response.status == 401) {
  localStorage.removeItem("token");
  setIsAuthenticated(false);
}

}).finally(() => {

})
}


function Logout() {
  localStorage.removeItem("token");
  setIsAuthenticated(false);
  setUser(undefined);
}



  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, user ,Logout }}>
      {children}
    </AuthContext.Provider>
  );
}
