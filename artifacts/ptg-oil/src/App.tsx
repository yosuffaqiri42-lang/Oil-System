import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";

import Dashboard from "@/pages/dashboard";
import Contracts from "@/pages/contracts";
import Products from "@/pages/products";
import Companies from "@/pages/companies";
import Prices from "@/pages/prices";
import Inventory from "@/pages/inventory";
import Dispatch from "@/pages/dispatch";
import Sales from "@/pages/sales";
import Expenses from "@/pages/expenses";
import Ledger from "@/pages/ledger";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/contracts" component={Contracts} />
        <Route path="/products" component={Products} />
        <Route path="/companies" component={Companies} />
        <Route path="/prices" component={Prices} />
        <Route path="/inventory" component={Inventory} />
        <Route path="/dispatch" component={Dispatch} />
        <Route path="/sales" component={Sales} />
        <Route path="/expenses" component={Expenses} />
        <Route path="/ledger" component={Ledger} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster position="bottom-left" dir="rtl" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
