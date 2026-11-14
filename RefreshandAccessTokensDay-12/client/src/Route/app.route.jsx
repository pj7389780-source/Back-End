import { createBrowserRouter, RouterProvider } from "react-router";
import Register from "../auth/ui/Page/Register";
import Profile from "../auth/ui/Page/Profile";

const AppRoute = () => {
  const router = createBrowserRouter([
    {
      path: "/register",
      element: <Register />,
    },
    {
      path:"/profile",
      element:<Profile/>
    }
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoute;
