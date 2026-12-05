import { Suspense, lazy } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import { useLenis } from "./hooks/useLenis";
import ScrollProgress from "./components/ScrollProgress";
import ParticleBackground from "./components/ui/ParticleBackground";
import InteractiveOrbs from "./components/ui/InteractiveOrbs";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const CertificatesPage = lazy(() => import("./pages/Certificates"));

const App = () => {
  useLenis();

  return (
    <Router>
      <div className="min-h-screen">
        <InteractiveOrbs />
        <ParticleBackground />
        <ScrollProgress />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<div className="min-h-screen pt-24 text-center" style={{ color: 'var(--text-secondary)' }}>Loading dashboard...</div>}>
                <Dashboard />
              </Suspense>
            }
          />
          <Route
            path="/certificates"
            element={
              <Suspense fallback={<div className="min-h-screen pt-24 text-center" style={{ color: 'var(--text-secondary)' }}>Loading certificates...</div>}>
                <CertificatesPage />
              </Suspense>
            }
          />
        </Routes>
        <Footer />
        <SpeedInsights />
      </div>
    </Router>
  );
};

export default App;
