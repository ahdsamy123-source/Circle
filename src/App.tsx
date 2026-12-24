import {HeroUIProvider} from "@heroui/react";
import './App.css'
import { ToastProvider} from "@heroui/toast";
import NotFound from "./pages/NotFound";
import MainLayout from "./layouts/MainLayout";
import Feed from "./pages/Feed";
import AuthLayout from "./layouts/AuthLayout";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProducredRoute from "./producredRoutes/ProducredRoute";
import GusetRoute from "./producredRoutes/GusetRoute";
import CounterContextProvider from "./contexts/CounterContext";
import { AuthContextProvider } from "./contexts/authContext";
import PostDetails from "./components/PostDetails";
import CreatePost from "./components/CreatePost";


const router= createBrowserRouter([
  {path:'',element: <MainLayout/> , children:[
    {index:true,element:<ProducredRoute><Feed/></ProducredRoute>},
    {path:":postId",element:<ProducredRoute><PostDetails/></ProducredRoute>},
{path:"create-post",element:<ProducredRoute><CreatePost/></ProducredRoute>},     {path:'',element:<NotFound/>}
  ],
},
  {
     path:'auth',element: <AuthLayout/> , children:[
    {path:"signin",element:<GusetRoute><Signin/></GusetRoute>},
    {path:"signup",element:<GusetRoute><Signup/></GusetRoute>},

  ],
  },
])



function App() {

  return (
    <>
<AuthContextProvider>
  <CounterContextProvider>
  
    <HeroUIProvider>
      <ToastProvider placement="top-center" />
       <RouterProvider router={router}></RouterProvider>
       
    </HeroUIProvider>
    
</CounterContextProvider>
</AuthContextProvider>


    </>
  )
}

export default App
