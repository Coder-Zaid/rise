import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ValueHighlights from "@/components/sections/ValueHighlights";
import ProgramsSection from "@/components/sections/ProgramsSection";
import MentorshipStatement from "@/components/sections/MentorshipStatement";
import DirectorsDesk from "@/components/sections/DirectorsDesk";
import FacultySection from "@/components/sections/FacultySection";
import ResultsSection from "@/components/sections/ResultsSection";
import MouseSpotlight from "@/components/ui/mouse-spotlight";
import AnimatedGradientBg from "@/components/ui/animated-gradient-bg";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--background-primary)] overflow-hidden">
      {/* Premium Animated Background */}
      <AnimatedGradientBg />
      
      {/* Subtle Mouse Parallax Spotlight */}
      <MouseSpotlight />
      
      {/* Navigation */}
      <div className="relative z-20">
        <Navigation />
      </div>

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <div className="section-divider"></div>
        <ValueHighlights />
        <div className="section-divider"></div>
        <ProgramsSection />
        <div className="section-divider"></div>
        <MentorshipStatement />
        <div className="section-divider"></div>
        <DirectorsDesk />
        <div className="section-divider"></div>
        <FacultySection />
        <div className="section-divider"></div>
        <ResultsSection />
      </main>

      {/* Footer */}
      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
}
