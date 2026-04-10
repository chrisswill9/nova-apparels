import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/EnhancedCartContext";
import Home from "./pages/Home";
import Collections from "./pages/Collections";
import ProductDetail from "./pages/ProductDetail";
import AdvancedProductPage from "./pages/AdvancedProductPage";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import AdminDashboard from "./pages/AdminDashboard";
import ProductPage from "./pages/ProductPage";
import OptimizedProductPageV2 from "./pages/OptimizedProductPageV2";
import ProductPageSingleProduct from "./pages/ProductPageSingleProduct";
import LeatherProductDetail from "./pages/LeatherProductDetail";
import SecurePayment from "./pages/SecurePayment";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/collections"} component={Collections} />
      <Route path={"/product/:slug"} component={ProductDetail} />
      <Route path={"/product-showcase"} component={AdvancedProductPage} />
      <Route path={"/product"} component={ProductPageSingleProduct} />
      <Route path={"/checkout"} component={Checkout} />
      <Route path={"/account"} component={Account} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/product-page"} component={ProductPage} />
      <Route path={"/product-v2"} component={OptimizedProductPageV2} />
      <Route path={"/products/:slug"} component={LeatherProductDetail} />
      <Route path={"/secure-payment"} component={SecurePayment} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <ThemeProvider
          defaultTheme="light"
          // switchable
        >
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;
