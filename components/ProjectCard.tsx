"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import { stages } from "@/lib/data";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: open ? 0 : rotateX, rotateY: open ? 0 : rotateY, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group rounded-2xl border border-line bg-panel hover:border-signal/50 transition-colors duration-300"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left p-6 sm:p-7"
        aria-expanded={open}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex gap-1.5 mb-3">
              {project.stages.map((s) => {
                const stage = stages.find((st) => st.id === s)!;
                return (
                  <span
                    key={s}
                    className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border"
                    style={{ borderColor: `${stage.color}55`, color: stage.color }}
                  >
                    {stage.label}
                  </span>
                );
              })}
            </div>
            <h3 className="font-display text-xl sm:text-2xl">{project.title}</h3>
            <p className="text-sm text-lo mt-1.5">{project.tagline}</p>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }} className="flex-shrink-0 mt-1 text-lo">
            <ChevronDown size={20} />
          </motion.div>
        </div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-line/70 grid sm:grid-cols-2 gap-6">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-lo2 mb-2">Problem</h4>
            <p className="text-sm text-lo leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-lo2 mb-2">Solution</h4>
            <p className="text-sm text-lo leading-relaxed">{project.solution}</p>
          </div>
          <div className="sm:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-lo2 mb-2">Stack</h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <span key={t} className="text-xs font-mono px-2 py-1 rounded-md bg-panel2 text-lo border border-line">
                  {t}
                </span>
              ))}
            </div>
          </div>
          {project.results && (
            <div className="sm:col-span-2">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-lo2 mb-2">Results</h4>
              <ul className="space-y-1.5">
                {project.results.map((r, i) => (
                  <li key={i} className="text-sm text-hi flex gap-2">
                    <span className="text-signal">→</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="sm:col-span-2 flex items-center justify-between pt-2">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-lo hover:text-signal"
              >
                <Github size={14} /> View code
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-lo2">
                <Github size={14} /> Repo link pending
              </span>
            )}
            {project.placeholderAssets && (
              <span className="text-[11px] font-mono text-lo2 italic">media / diagrams pending</span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
