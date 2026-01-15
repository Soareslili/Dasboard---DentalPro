import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";

import Index from "./pages/index";
import Pacientes from "./pages/Pacientes";
import Consultas from "./pages/Consultas";
import Financeiro from "./pages/Financeiro";
import NotFound from "./pages/NotFound";
import Estoque from "./pages/Estoque";
import Dentistas from "./pages/Dentistas";
import Configuracoes from "./pages/Configuracoes";
import Tratamentos from "./pages/Tratamentos";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/pacientes" element={<Pacientes />} />
        <Route path="/consultas" element={<Consultas />} />
        <Route path="/financeiro" element={<Financeiro />} />
        <Route path="/estoque" element={<Estoque />} />
        <Route path="/dentistas" element={<Dentistas />} />
          <Route path="/tratamentos" element={<Tratamentos />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

