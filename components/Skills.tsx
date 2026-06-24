"use client";

import { useState } from "react";
import { skillGroups, infraSkills, stages } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lo2 mb-3">02 - Stack</p>
          <h2 className="font-display text-3xl sm:text-4xl max-w-2xl">
            Tools, grouped by what they&apos;re for.
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, gi) => {
            const stage = stages.find((s) => s.id === group.stage)!;
            return (
              <Reveal key={group.stage} delay={gi * 0.08}>
                <h3
                  className="font-mono text-xs uppercase tracking-wider mb-4 pb-3 border-b border-line"
                  style={{ color: stage.color }}
                >
                  {stage.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      onMouseEnter={() => setHovered(item)}
                      onMouseLeave={() => setHovered(null)}
                      className="px-3 py-1.5 rounded-full text-xs font-mono border transition-all duration-200 cursor-default"
                      style={{
                        borderColor: hovered === item ? stage.color : "#232733",
                        color: hovered === item ? stage.color : "#8B90A0",
                        backgroundColor: hovered === item ? `${stage.color}14` : "transparent",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-12 pt-8 border-t border-line">
          <h3 className="font-mono text-xs uppercase tracking-wider text-lo2 mb-4">
            Infrastructure &amp; Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {infraSkills.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-full text-xs font-mono border border-line text-lo"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
