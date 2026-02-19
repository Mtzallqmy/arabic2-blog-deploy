import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Sitemap from "./pages/Sitemap";
import CategoryArticles from "./pages/CategoryArticles";
import CategoryMedicine from "./pages/CategoryMedicine";
import CategoryTech from "./pages/CategoryTech";
import CategoryWritings from "./pages/CategoryWritings";
import CategoryBooks from "./pages/CategoryBooks";
import NotificationsDemo from "./pages/NotificationsDemo";
import AdminPosts from "./pages/AdminPosts";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path={"/"} component={Home} />
          <Route path={"/about"} component={About} />
          <Route path={"/contact"} component={Contact} />
          <Route path={"/privacy"} component={Privacy} />
          <Route path={"/terms"} component={Terms} />
          <Route path={"/sitemap"} component={Sitemap} />
          <Route path={"/category/articles"} component={CategoryArticles} />
          <Route path={"/category/articles/:subcategory"} component={CategoryArticles} />
          <Route path={"/category/medicine"} component={CategoryMedicine} />
          <Route path={"/category/tech"} component={CategoryTech} />
          <Route path={"/category/writings"} component={CategoryWritings} />
          <Route path={"/category/writings/:subcategory"} component={CategoryWritings} />
          <Route path={"/category/books"} component={CategoryBooks} />
          <Route path={"/notifications"} component={NotificationsDemo} />
          <Route path={"/admin/posts"} component={AdminPosts} />
          <Route path={"/404"} component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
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
