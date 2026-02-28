import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LanguageProvider } from "./contexts/LanguageContext";
import Index from "./pages/Index";
import BrowseMaterials from "./pages/BrowseMaterials";
import VendorDashboard from "./pages/VendorDashboard";
import SupplierDashboard from "./pages/SupplierDashboard";
import Orders from "./pages/Orders";
import InventoryAlerts from "./pages/InventoryAlerts";
import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";
import Chat from "./pages/Chat";
import RateReview from "./pages/RateReview";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/browse" element={<BrowseMaterials />} />
            <Route path="/vendor-dashboard" element={<VendorDashboard />} />
            <Route path="/supplier-dashboard" element={<SupplierDashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/inventory-alerts" element={<InventoryAlerts />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/rate-review" element={<RateReview />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
