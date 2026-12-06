import { SpeedInsights } from "@vercel/speed-insights/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import { useLenis } from "./hooks/useLenis";
import ScrollProgress from "./components/ScrollProgress";
import ParticleBackground from "./components/ui/ParticleBackground";
import InteractiveOrbs from "./components/ui/InteractiveOrbs";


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
        </Routes>
        <Footer />
        <SpeedInsights />
      </div>
    </Router>
  );
};

export default App;
