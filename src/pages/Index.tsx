import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import ScrollToTop from "@/components/ScrollToTop";
import LazyLive from "@/components/LazyLive";
import AskSection from "@/components/chat/AskSection";
import TorontoSkyline from "@/components/TorontoSkyline";

const Index = () => {
  // The anchors don't exist until React renders, so honour a #hash on arrival.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <AskSection />
        <LazyLive />
        <Contact />
      </main>

      {/* Toronto skyline footer */}
      <footer className="relative border-t border-border bg-background">
        {/* aspect-ratio wrapper ensures full SVG is visible at any viewport width */}
        <div style={{ aspectRatio: "1440 / 320", width: "100%" }}>
          <TorontoSkyline
            className="pointer-events-none block h-full w-full"
            preserveAspectRatio="xMidYMid meet"
          />
        </div>
        <p className="pb-8 pt-1 text-center text-xs text-muted-foreground">
          Toronto · Western University · {new Date().getFullYear()}
        </p>
      </footer>

      <ScrollToTop />
    </div>
  );
};

export default Index;
