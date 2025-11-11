// src/main.tsx

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App";
import Home from "./routes/Home";
import Services from "./routes/Services";
import ServiceDetail from "./routes/ServiceDetail";
import CaseStudies from "./routes/CaseStudies";
import CaseStudyDetail from "./routes/CaseStudyDetails";
import Pricing from "./routes/Pricing";
import About from "./routes/About";
import Contact from "./routes/Contact";

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/services", element: <Services /> },
      { path: "/services/:slug", element: <ServiceDetail /> },
      { path: "/case-studies", element: <CaseStudies /> },
      { path: "/case-studies/:slug", element: <CaseStudyDetail /> },
      { path: "/pricing", element: <Pricing /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> }
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>
);
