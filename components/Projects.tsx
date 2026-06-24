"use client";

import { useState } from "react";
import { projects, stages, type Stage } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects() {
  const [filter, setFilter] = useState<Stage | "all">("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.stages.includes(filter));

  return (
    <section id="projects" className="relative py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lo2 mb-3">03 - Projects</p>
            <h2 className="font-display text-3xl sm:text-4xl max-w-2xl">Built, not just studied.</h2>
          </div>
          <div className="flex gap-2 font-mono text-xs">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-full border transition-colors ${
                filter === "all" ? "border-signal text-signal" : "border-line text-lo hover:text-hi"
              }`}
            >
              All
            </button>
            {stages.map((s) => (
              <button
                key={s.id}
                onClick={() => setFilter(s.id)}
                className="px-3 py-1.5 rounded-full border transition-colors"
                style={{
                  borderColor: filter === s.id ? s.color : "#232733",
                  color: filter === s.id ? s.color : "#8B90A0",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
