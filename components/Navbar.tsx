"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import GoogleTranslate from "./GoogleTranslate";
import LanguageButtons from "./LanguageButtons";
import { siteConfig } from "@/config/site";

const links = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Vehicles", href: "#vehicles" },
  { name: "Reviews", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 right-0 w-full bg-white/60 dark:bg-gray-900/60 backdrop-blur shadow z-50">
      <div className="flex justify-between p-4 max-w-6xl mx-auto items-center">
        {/* Logo */}
        <h1 className="font-bold">{siteConfig.companyName}</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <a key={l.name} href={l.href} className="hover:text-blue-500">
              {l.name}
            </a>
          ))}

          <LanguageButtons />
          <GoogleTranslate />
          <ThemeToggle />
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden rounded-full border border-gray-400/30 p-2 transition-colors duration-300 hover:bg-black/10 dark:hover:bg-white/10"
          aria-label="Toggle navigation"
        >
          <span className="block relative w-6 h-6">
            {/* Top */}
            <span
              className={`absolute left-0 top-1 h-0.5 w-6 bg-black dark:bg-white rounded-full transition-transform duration-300 origin-center
              ${open ? "translate-y-2 rotate-45" : ""}`}
            />

            {/* Middle */}
            <span
              className={`absolute left-0 top-2.5 h-0.5 w-6 bg-black dark:bg-white rounded-full transition-all duration-300
              ${open ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"}`}
            />

            {/* Bottom */}
            <span
              className={`absolute left-0 top-4 h-0.5 w-6 bg-black dark:bg-white rounded-full transition-transform duration-300 origin-center
              ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute topo-0 left-0 right-0 md:hidden overflow-hidden transition-all duration-300 bg-white/99 dark:bg-gray-900/99 backdrop-blur
        ${open ? "max-h-96 py-4" : "max-h-0 py-0"}`}
      >
        <div className="flex flex-col items-center gap-2.5 text-sm">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={() => setOpen(false)}
              className="hover:text-blue-500"
            >
              {l.name}
            </a>
          ))}

          <LanguageButtons />
          <GoogleTranslate />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
