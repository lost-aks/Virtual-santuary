import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import DemoHome from "@/pages/demo-home";
import Environments from "@/pages/environments";
import Progress from "@/pages/progress";
import DemoProgress from "@/pages/demo-progress";
import DemoCommunity from "@/pages/demo-community";
import DemoBreathing from "@/pages/demo-breathing";
import Community from "@/pages/community";
import Breathing from "@/pages/breathing";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Demo routes - accessible without authentication */}
      <Route path="/demo" component={DemoHome} />
      <Route path="/demo/environments" component={Environments} />
      <Route path="/demo/progress" component={DemoProgress} />
      <Route path="/demo/community" component={DemoCommunity} />
      <Route path="/demo/breathing" component={DemoBreathing} />
      
      {/* Regular authenticated routes */}
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/environments" component={Environments} />
          <Route path="/progress" component={Progress} />
          <Route path="/community" component={Community} />
          <Route path="/breathing" component={Breathing} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
