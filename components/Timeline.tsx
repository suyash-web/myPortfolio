"use client";

import { timeline } from "@/lib/data";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lo2 mb-3">04 - Timeline</p>
          <h2 className="font-display text-3xl sm:text-4xl max-w-2xl">Education &amp; experience.</h2>
        </Reveal>

        <div className="mt-14 relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
          <div className="space-y-10">
            {timeline.map((entry, i) => (
              <Reveal key={entry.id} delay={i * 0.06} className="relative pl-8">
                <span
                  className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                    entry.kind === "education" ? "border-pulse bg-pulse/20" : "border-signal bg-signal/20"
                  }`}
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg">{entry.org}</h3>
                  <span className="font-mono text-[11px] text-lo2">{entry.period}</span>
                </div>
                <p className="text-sm text-lo mt-0.5">
                  {entry.role} · {entry.location}
                </p>
                {entry.bullets.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5">
                    {entry.bullets.map((b, bi) => (
                      <li key={bi} className="text-sm text-hi/90 flex gap-2">
                        <span className="text-lo2 mt-1">·</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
