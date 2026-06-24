"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const LINKS = [
  { href: "#pipeline", label: "Pipeline" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#timeline", label: "Timeline" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/85 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-mono text-sm text-hi tracking-tight">
          S.DHIR <span className="text-signal">/</span> <span className="text-lo">robotics</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-wider text-lo">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-signal transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.resumeHref}
          className="font-mono text-xs uppercase tracking-wider border border-line px-3 py-1.5 rounded-full hover:border-signal hover:text-signal transition-colors"
        >
          Resume ↓
        </a>
      </nav>
    </header>
  );
}
