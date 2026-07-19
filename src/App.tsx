/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Verticals from "./components/Verticals";
import Sponsors from "./components/Sponsors";
import CulturalEvents from "./components/CulturalEvents";
import RunForCause from "./components/RunForCause";
import Team from "./components/Team";
import Contact from "./components/Contact";
import FadeInSection from "./components/FadeInSection";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 font-sans relative">
      {/* Global Galactic Background */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none" 
        style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, transparent 100vh, black 120vh, black 100%)", maskImage: "linear-gradient(to bottom, transparent 0%, transparent 100vh, black 120vh, black 100%)" }}
      >
        <div className="absolute inset-0 bg-[url('/vibe-image.png')] bg-cover bg-center bg-fixed opacity-15 mix-blend-screen" />
        <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[10%] right-[-10%] w-[60vw] h-[60vw] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <FadeInSection>
            <About />
          </FadeInSection>
          <FadeInSection>
            <Stats />
          </FadeInSection>
          <FadeInSection>
            <Verticals />
          </FadeInSection>
          <FadeInSection>
            <Sponsors />
          </FadeInSection>
          <FadeInSection>
            <CulturalEvents />
          </FadeInSection>
          <FadeInSection>
            <RunForCause />
          </FadeInSection>
          <FadeInSection>
            <Team />
          </FadeInSection>
        </main>
        <FadeInSection>
          <Contact />
        </FadeInSection>
      </div>
    </div>
  );
}
