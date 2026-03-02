import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { PrivacyNotice, TermsOfService, RefundPolicy } from "./components/Legal";

function usePage() {
  const [page, setPage] = useState(window.location.hash || "#home");
  useEffect(() => {
    const handler = () => setPage(window.location.hash || "#home");
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  return page;
}

export default function App() {
  const page = usePage();

  const legalPages = {
    "#privacy": <PrivacyNotice />,
    "#terms": <TermsOfService />,
    "#refunds": <RefundPolicy />,
  };

  if (legalPages[page]) {
    return (
      <div className="min-h-screen bg-white text-gray-900 antialiased">
        <Header />
        <main>{legalPages[page]}</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <Stats />
        <Testimonials />
        <Pricing />
        <HowItWorks />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
