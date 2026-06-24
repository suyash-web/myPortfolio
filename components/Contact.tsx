"use client";

import { Mail, Linkedin, Github, FileDown } from "lucide-react";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";

const LINKS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "LinkedIn", value: "suyash-dhir", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "suyash-web", href: profile.github, Icon: Github },
  { label: "Resume", value: "Download PDF", href: profile.resumeHref, Icon: FileDown },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lo2 mb-3">05 - Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl max-w-2xl">Let&apos;s talk.</h2>
          <p className="mt-4 max-w-lg text-lo leading-relaxed">
            Open to robotics, ML engineering, and applied AI roles. Reach out directly. Happy to
            walk through any project in more depth.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid sm:grid-cols-2 gap-3">
          {LINKS.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-4 p-5 rounded-xl border border-line bg-panel hover:border-signal/50 transition-colors group"
            >
              <span className="w-10 h-10 rounded-full bg-panel2 flex items-center justify-center text-lo group-hover:text-signal transition-colors">
                <Icon size={18} />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-lo2">
                  {label}
                </span>
                <span className="block text-sm text-hi">{value}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.2} className="mt-16 pt-8 border-t border-line flex flex-wrap justify-between gap-4 font-mono text-xs text-lo2">
          <span>{profile.name} - {profile.location}</span>
          <span>Built with Next.js, React Three Fiber, Framer Motion</span>
        </Reveal>
      </div>
    </section>
  );
}
