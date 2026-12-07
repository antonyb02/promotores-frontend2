import { RouterProvider } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { appRouter } from "./app.router";
import { Toaster } from "sonner";
import { AuthProvider } from "./auth/context/AuthProvider";
import { AuthTaquillaProvider } from "./auth/context/taquilla/AuthTaquillaProvider";

const queryClient = new QueryClient();

export const PromotoresListas = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AuthTaquillaProvider>
          <Toaster
            toastOptions={{
              classNames: {
                toast: "bg-zinc-900 text-white border-zinc-800", // Estilo general
                success: "!bg-emerald-600 !text-white !border-emerald-700",
                error: "!bg-red-600 !text-white !border-red-700",
                warning: "bg-amber-500 text-black border-amber-600",
                info: "bg-blue-600 text-white border-blue-700",
              },
            }}
          />
          <RouterProvider router={appRouter}></RouterProvider>
        </AuthTaquillaProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};
