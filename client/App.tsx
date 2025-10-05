import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import NationalDashboard from "./pages/dashboard/National";
import StateDashboard from "./pages/dashboard/State";
import DistrictDashboard from "./pages/dashboard/District";
import IADashboard from "./pages/dashboard/IA";
import EADashboard from "./pages/dashboard/EA";
import ProjectExecution from "./pages/project/Execution";
import { AuthProvider } from "@/hooks/useAuth";
import AccessDenied from "./pages/AccessDenied";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard/national" element={<NationalDashboard />} />
            <Route path="/dashboard/state" element={<StateDashboard />} />
            <Route path="/dashboard/district" element={<DistrictDashboard />} />
            <Route path="/dashboard/ia" element={<IADashboard />} />
            <Route path="/dashboard/ea" element={<EADashboard />} />
            <Route path="/project/:id" element={<ProjectExecution />} />
            <Route path="/access-denied" element={<AccessDenied />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
