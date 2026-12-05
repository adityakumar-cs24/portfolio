import React from "react";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Projects from "../components/sections/Projects";
import EngineeringLab from "../components/sections/EngineeringLab";
import CodingProfiles from "../components/sections/CodingProfiles";
import Skills from "../components/sections/Skills";
import Certificates from "../components/Certificates";
import Contact from "../components/sections/Contact";

const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <EngineeringLab />
      <CodingProfiles />
      <Certificates />
      <Contact />
    </main>
  );
};

export default Home;
