
import { createBrowserRouter } from "react-router";

export const Router = createBrowserRouter([
  {
    path: "/",
    lazy:async()=>{
        return{Component:(await import("../App")).default};
    },
    hydrateFallbackElement:<h1>Loading...</h1>,

    children: [
      {
        index: true,
        lazy: async () => {
          return { Component: (await import("../Pages/TaskList")).default };
        },

      },
      {
        path: "Completed",
        lazy: async () => {
          return { Component: (await import("../Pages/CompletedTasks")).default,
          };
        },
      },
    ],
  },
]);
