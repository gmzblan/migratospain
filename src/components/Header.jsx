import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="text-2xl font-bold tracking-tight">
          <span className="text-red-600">Migra</span>
          <span className="text-amber-500">To</span>
          <span className="text-red-600">Spain</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#services" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Services</a>
          <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
          <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">How It Works</a>
          <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">FAQ</a>
          <a
            href="#contact"
            className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            Get Started
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <a href="#services" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-gray-600">Services</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-gray-600">Pricing</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-gray-600">How It Works</a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-gray-600">FAQ</a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-red-600 px-6 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get Started
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
