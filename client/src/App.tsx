import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import AdminGuard from "./components/AdminGuard";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Forms from "./pages/Forms";
import FormDetail from "./pages/FormDetail";
import AdminDashboard from "./pages/AdminDashboard";
import AdminFines from "./pages/AdminFines";
import AdminBirthday from "./pages/AdminBirthday";
import Board from "./pages/Board";

function AdminRoute({ component: Component }: { component: React.ComponentType }) {
  return (
    <AdminGuard>
      <Component />
    </AdminGuard>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/forms" component={Forms} />
      <Route path="/forms/:id" component={FormDetail} />
      <Route path="/board" component={Board} />
      <Route path="/admin">
        {() => <AdminRoute component={AdminDashboard} />}
      </Route>
      <Route path="/admin/fines">
        {() => <AdminRoute component={AdminFines} />}
      </Route>
      <Route path="/admin/birthday">
        {() => <AdminRoute component={AdminBirthday} />}
      </Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
