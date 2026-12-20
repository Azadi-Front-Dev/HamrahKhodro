import "./App.css";
import Home from "./Pages/Home";
import { useState } from "react";
import Login from "./Pages/auth/Login";
import Notfound from "./Pages/Notfound";
import Signin from "./Pages/auth/Signin";
import { useRoutes } from "react-router-dom";
import SendOTP from "./Pages/auth/SendOTP";

const routes = [
  // {path:'', element:<></>}
  { path: "/", element: <Home /> },
  { path: "/*", element: <Notfound /> },
  { path: "/login", element: <Login /> },
  { path: "/signin", element: <Signin /> },
  { path: "/verify", element: <SendOTP /> },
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
