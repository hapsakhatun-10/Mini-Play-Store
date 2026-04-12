import React, { StrictMode } from "react";
import "./index.css";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import InstallApps from "./installApps/InstallApps";
import NotFoundPage from "./Pages/NotFoundPage";
import Homepage from "./Pages/Homepage";
import Apps from "./UI/Apps";
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <Homepage />,
        loader: async () => {
          const res = await fetch("/data.json");
          return res.json();
        },
      },
     {
  path: "apps",
  element: <Apps />,
  loader: async () => {
    const res = await fetch("/data.json");
    return res.json();
  },
},
      {
        path: "installApps",
        element: <InstallApps />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);