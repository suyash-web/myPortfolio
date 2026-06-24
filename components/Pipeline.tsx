"use client";

import { stages } from "@/lib/data";
import Reveal from "./Reveal";

export default function Pipeline() {
  return (
    <section id="pipeline" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lo2 mb-3">01 - Identity</p>
          <h2 className="font-display text-3xl sm:text-4xl max-w-2xl">
            One pipeline, not two skill lists.
          </h2>
          <p className="mt-4 max-w-xl text-lo leading-relaxed">
            Robotics and AI aren&apos;t separate tracks here every project below sits somewhere
            on the same loop a real autonomous system runs: understand the scene, decide what to
            do, then act on real hardware.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden border border-line">
          {stages.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1} className="bg-panel p-7 relative">
              <span
                className="absolute top-0 left-0 h-1 w-full"
                style={{ backgroundColor: s.color }}
              />
              <p className="font-mono text-[11px] uppercase tracking-wider text-lo2 mb-2">
                Stage {i + 1} / 3
              </p>
              <h3 className="font-display text-xl mb-3" style={{ color: s.color }}>
                {s.label}
              </h3>
              <p className="text-sm text-lo leading-relaxed">{s.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
