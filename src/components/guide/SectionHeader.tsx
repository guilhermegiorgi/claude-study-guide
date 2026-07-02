"use client";

import { motion } from "framer-motion";

export function SectionHeader({
  num,
  kicker,
  title,
  description,
}: {
  num: string;
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="relative mb-12 md:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4 mb-5"
      >
        <span className="section-num text-xs text-[oklch(0.5_0.15_38)]">
          {num}
        </span>
        <span className="h-px w-10 bg-[oklch(0.5_0.15_38/0.4)]" />
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
          {kicker}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-[1.05] tracking-tight text-foreground max-w-3xl"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
