import { Switch, Route, Router } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth";
import ProtectedRoute from "@/components/ProtectedRoute";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import Profile from "@/pages/profile";
import Transfer from "@/pages/transfer";
import Account from "@/pages/account";
import Admin from "@/pages/admin";
import Preferences from "@/pages/preferences";
import OurStory from "@/pages/about/our-story";
import Careers from "@/pages/about/careers";
import InvestorRelations from "@/pages/about/investor-relations";
import Contact from "@/pages/about/contact";
import Security from "@/pages/legal/security";
import Privacy from "@/pages/legal/privacy";
import Terms from "@/pages/legal/terms";
import AccessibilityPage from "@/pages/legal/accessibility";

// Get BASE_PATH from window (injected by server)
declare global {
  interface Window {
    BASE_PATH?: string;
  }
}

function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard">
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/profile">
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      </Route>
      <Route path="/transfer">
        <ProtectedRoute>
          <Transfer />
        </ProtectedRoute>
      </Route>
      <Route path="/account/:id">
        <ProtectedRoute>
          <Account />
        </ProtectedRoute>
      </Route>
      <Route path="/admin">
        <ProtectedRoute>
          <Admin />
        </ProtectedRoute>
      </Route>
      <Route path="/preferences">
        <ProtectedRoute>
          <Preferences />
        </ProtectedRoute>
      </Route>
      <Route path="/about/our-story" component={OurStory} />
      <Route path="/about/careers" component={Careers} />
      <Route path="/about/investor-relations" component={InvestorRelations} />
      <Route path="/about/contact" component={Contact} />
      <Route path="/legal/security" component={Security} />
      <Route path="/legal/privacy" component={Privacy} />
      <Route path="/legal/terms" component={Terms} />
      <Route path="/legal/accessibility" component={AccessibilityPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Configure router base from window.BASE_PATH (injected at runtime)
  const basePath = window.BASE_PATH || '';

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router base={basePath}>
            <AppRoutes />
          </Router>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
