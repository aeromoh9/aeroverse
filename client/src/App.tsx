import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { StarBackground } from "./components/StarBackground";
import Home from "./pages/Home";
import RocketEngines from "./pages/RocketEngines";
import Calculators from "./pages/Calculators";
import Courses from "./pages/Courses";
import Astronauts from "./pages/Astronauts";
import Missions from "./pages/Missions";
import Articles from "./pages/Articles";
import About from "./pages/About";
import Contact from "./pages/Contact";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/rocket-engines" component={RocketEngines} />
      <Route path="/calculators" component={Calculators} />
      <Route path="/courses" component={Courses} />
      <Route path="/astronauts" component={Astronauts} />
      <Route path="/missions" component={Missions} />
      <Route path="/articles" component={Articles} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <div className="relative min-h-screen bg-background text-foreground">
              <StarBackground />
              <Navigation />
              <main className="relative z-10">
                <Router />
              </main>
              <Footer />
            </div>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
