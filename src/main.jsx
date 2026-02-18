import { createRoot } from "react-dom/client";
import "./index.css";
import { Router } from "./Router/Router.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense } from "react";
import { LoaderCircle } from "lucide-react";
import { RouterProvider } from "react-router";
const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <>
    <QueryClientProvider client={queryClient}>
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen">
           
              <LoaderCircle className="animate-spin" />
            
          </div>
        }>
        <RouterProvider router={Router} />
      </Suspense>
    </QueryClientProvider>
  </>
);
