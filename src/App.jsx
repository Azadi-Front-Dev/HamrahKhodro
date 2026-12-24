import "./App.css";
import { useRoutes } from "react-router-dom";
import ScrollToTop from "./Components/ScrollToTop";

import Home from "./Pages/Home";
import Signin from "./Pages/auth/Signin";
import Notfound from "./Pages/Notfound";
import Signup from "./Pages/auth/Signup";
import SendOTP from "./Pages/auth/SendOTP";
import Terms from "./Pages/auth/Terms";
import AdminLayout from "./layouts/AdminLayout";
import SupportPage from "./Pages/Support/SupportPage";
import AddVehiclePage from "./Pages/Vehicles/AddVehiclePage";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/Signin", element: <Signin /> },
  { path: "/terms", element: <Terms /> },
  { path: "/signup", element: <Signup /> },
  { path: "/verify", element: <SendOTP /> },
  { path: "/Support", element: <SupportPage /> },
  { path: "/vehicles/register", element: <AddVehiclePage /> },
  { path: "/Admin/*", element: <AdminLayout /> },
  { path: "*", element: <Notfound /> },
];

function App() {
  const router = useRoutes(routes);

  return (
    <>
      <ScrollToTop />
      {router}
    </>
  );
}

export default App;
