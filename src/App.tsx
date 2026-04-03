import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Cursor, CursorFollow, CursorProvider } from "./components/animate-ui/components/animate/cursor";
import { useEffect, useState } from "react";
import Intro from "./components/Intro";


const queryClient = new QueryClient();

const App = () => {

  // Intro First Time
  const [showIntro, setShowIntro] = useState<boolean>(true);
  useEffect(()=> {
    const timer: ReturnType<typeof setTimeout> = setTimeout(() => {
      setShowIntro(false);
    }, 2000) // 2.5 Sec

    return () => clearTimeout(timer)
  })


  return (
    <>
      {showIntro ? (
        <Intro />
      ) : (
        <QueryClientProvider client={queryClient}>
          <CursorProvider>
            <Cursor />
            <CursorFollow>Developer Lala</CursorFollow>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </CursorProvider>
        </QueryClientProvider>
      )}
    </>
  );

  
};

export default App;
