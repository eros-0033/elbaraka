import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(192,57,43,0.3), rgba(230,126,34,0.2), rgba(192,57,43,0.3), transparent)",
        }}
      />
    </div>
  );
}

function Home() {
  return (
    <div
      className="grain-overlay"
      style={{ background: "hsl(22, 44%, 6%)", minHeight: "100dvh" }}
    >
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Services />
        <SectionDivider />
        <WhyUs />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <Gallery />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
