
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect, createContext, useContext } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { HistoryProvider } from "./contexts/HistoryContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import TextSummarizer from "./pages/TextSummarizer";
import PdfSummarizer from "./pages/PdfSummarizer";
import ImageSummarizer from "./pages/ImageSummarizer";
import YoutubeSummarizer from "./pages/YoutubeSummarizer";
import FlashModes from "./pages/FlashModes";
import History from "./pages/History";
import Footer from "@/components/Footer";

// Protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div>Loading...</div>
        <Footer linkedinUrl="https://www.linkedin.com/in/vedh-vasala/" />
      </div>
    );
  }
  
  return user ? <>{children}</> : <Navigate to="/auth" />;
};

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <HistoryProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/text-summarizer" 
                  element={
                    <ProtectedRoute>
                      <TextSummarizer />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/pdf-summarizer" 
                  element={
                    <ProtectedRoute>
                      <PdfSummarizer />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/image-summarizer" 
                  element={
                    <ProtectedRoute>
                      <ImageSummarizer />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/youtube-summarizer" 
                  element={
                    <ProtectedRoute>
                      <YoutubeSummarizer />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/flash-modes" 
                  element={
                    <ProtectedRoute>
                      <FlashModes />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/history" 
                  element={
                    <ProtectedRoute>
                      <History />
                    </ProtectedRoute>
                  } 
                />
                {/* Removed the NotFound route */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </HistoryProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
