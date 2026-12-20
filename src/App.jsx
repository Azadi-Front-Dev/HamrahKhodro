import "./App.css";
import Home from "./Pages/Home";
import { useState } from "react";
import Signin from "./Pages/auth/Signin";
import Notfound from "./Pages/Notfound";
import Signup from "./Pages/auth/Signup";
import { useRoutes } from "react-router-dom";
import SendOTP from "./Pages/auth/SendOTP";
import Terms from "./Pages/auth/Terms";
import AdminLayout from "./layouts/AdminLayout";
import SupportPage from "./Pages/Support/SupportPage";

const routes = [
  // {path:'', element:<></>}
  { path: "/", element: <Home /> },
  { path: "/*", element: <Notfound /> },
  { path: "/Signin", element: <Signin /> },
  { path: "/terms", element: <Terms /> },
  { path: "/signup", element: <Signup /> },
  { path: "/verify", element: <SendOTP /> },
  { path: "/Support", element: <SupportPage /> },
  { path: "/Admin", element: <AdminLayout /> },
];
function App() {
  const router = useRoutes(routes);

  return (
    <>
      <div className=""></div>
      {router}
    </>
  );
}

export default App;
