import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoute from "./Route/app.route.jsx";
import { AuthProvider } from "./auth/state/authContext.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <AppRoute />
  </AuthProvider>,
);
