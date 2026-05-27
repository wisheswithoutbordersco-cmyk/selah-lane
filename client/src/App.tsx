import { Switch, Route, Router } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/Home";
import JournalPage from "@/pages/Journal";
import SanctuaryPage from "@/pages/Sanctuary";
import ProfilePage from "@/pages/Profile";
import PlansIndex, { PlanDetailPage, PlanDayPage } from "@/pages/Plans";
import BibleReader, { BibleHighlights } from "@/pages/Bible";
import { Layout } from "@/components/Layout";
import { RadioProvider } from "@/components/RadioContext";

// Client-only QueryClient — no server queryFn.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: Infinity, retry: false, refetchOnWindowFocus: false },
    mutations: { retry: false },
  },
});

function AppRouter() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/journal" component={JournalPage} />
        <Route path="/bible" component={BibleReader} />
        <Route path="/bible/highlights" component={BibleHighlights} />
        <Route path="/sanctuary" component={SanctuaryPage} />
        <Route path="/plans" component={PlansIndex} />
        <Route path="/plans/:slug" component={PlanDetailPage} />
        <Route path="/plans/:slug/day/:day" component={PlanDayPage} />
        <Route path="/profile" component={ProfilePage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <SonnerToaster theme="dark" position="top-center" richColors />
        <RadioProvider>
          <Router hook={useHashLocation}>
            <AppRouter />
          </Router>
        </RadioProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
