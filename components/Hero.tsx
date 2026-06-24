"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile, stats } from "@/lib/data";

const ArmScene = dynamic(() => import("./ArmScene"), { ssr: false });

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-noise">
      <ArmScene />
      <div className="absolute inset-0 bg-gradient-to-b from-void/10 via-transparent to-void pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-24 pb-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-signal mb-5"
        >
          MS Robotics &amp; Autonomous Systems (AI) - Arizona State University
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-semibold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-balance max-w-3xl"
        >
          Full-stack autonomy,
          <br />
          <span className="text-lo">engineered end to end.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-lo leading-relaxed"
        >
          I build across the robotics stack from{" "}
          <span className="text-pulse">perception</span> (3D scene reconstruction,
          open-vocabulary understanding) to{" "}
          <span className="text-signal">planning</span> (ROS 2 navigation, SLAM) to{" "}
          <span className="text-ember">actuation</span> (embedded control, real hardware).
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-full bg-signal text-void font-medium text-sm hover:bg-white transition-colors"
          >
            View Projects
          </a>
          <a
            href={profile.resumeHref}
            className="px-5 py-2.5 rounded-full border border-line text-hi font-medium text-sm hover:border-signal hover:text-signal transition-colors"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full border border-line text-hi font-medium text-sm hover:border-signal hover:text-signal transition-colors"
          >
            Contact
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl border-t border-line pt-6"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-lo2">{s.label}</dt>
              <dd className="font-display text-2xl mt-1">
                {s.value} <span className="text-sm text-lo font-body">{s.unit}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
