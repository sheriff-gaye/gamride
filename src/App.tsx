
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from 'framer-motion';
import { UserProvider } from "./contexts/UserContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookRide from "./pages/BookRide";
import RideOptions from "./pages/RideOptions";
import DriverMatching from "./pages/DriverMatching";
import RideStatus from "./pages/RideStatus";
import Profile from "./pages/Profile";
import PaymentMethods from "./pages/PaymentMethods";
import RideHistory from "./pages/RideHistory";
import BecomeDriver from "./pages/BecomeDriver";
import DriverApplicationStatus from "./pages/DriverApplicationStatus";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Create a client
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AnimatePresence mode="wait">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Routes */}
              <Route path="/book" element={
                <ProtectedRoute>
                  <BookRide />
                </ProtectedRoute>
              } />
              <Route path="/options" element={
                <ProtectedRoute>
                  <RideOptions />
                </ProtectedRoute>
              } />
              <Route path="/matching" element={
                <ProtectedRoute>
                  <DriverMatching />
                </ProtectedRoute>
              } />
              <Route path="/status" element={
                <ProtectedRoute>
                  <RideStatus />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/payment-methods" element={
                <ProtectedRoute>
                  <PaymentMethods />
                </ProtectedRoute>
              } />
              <Route path="/ride-history" element={
                <ProtectedRoute>
                  <RideHistory />
                </ProtectedRoute>
              } />
              <Route path="/become-driver" element={
                <ProtectedRoute>
                  <BecomeDriver />
                </ProtectedRoute>
              } />
              <Route path="/driver-application-status" element={
                <ProtectedRoute>
                  <DriverApplicationStatus />
                </ProtectedRoute>
              } />
              <Route path="/settings" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </BrowserRouter>
      </TooltipProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
