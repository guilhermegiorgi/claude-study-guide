"use client";

import { motion } from "framer-motion";
import { technicalSections } from "./data";
import { SectionHeader } from "./SectionHeader";
import {
  CornerDownRight,
  Quote,
  AlertTriangle,
  Terminal,
  Repeat,
} from "lucide-react";

type Block = (typeof technicalSections)[number]["blocks"][number];

export function TechnicalGuide() {
  return (
    <section id="guia-tecnico" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          num="05"
          kicker="Guia Técnico"
          title="Claude API, Tool Use e Model Context Protocol."
          description="A especificação e os padrões de implementação para Arquitetos de Soluções e Engenheiros de IA — do fundamento ao deploy."
        />

        <div className="space-y-16 md:space-y-24">
          {technicalSections.map((section, si) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative scroll-mt-28"
            >
              {/* section marker */}
              <div className="mb-8 flex items-center gap-4">
                <span className="section-num text-5xl font-light text-[oklch(0.5_0.15_38/0.25)] md:text-6xl">
                  {section.num}
                </span>
                <div className="flex-1">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
                    {section.kicker}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium leading-tight tracking-tight md:text-3xl">
                    {section.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-5">
                {section.blocks.map((block, bi) => (
                  <BlockRenderer
                    key={bi}
                    block={block}
                    sectionIndex={si}
                    blockIndex={bi}
                  />
                ))}
              </div>

              {si < technicalSections.length - 1 && (
                <div className="dotted-divider mt-16 h-px w-full opacity-60" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlockRenderer({
  block,
  sectionIndex,
  blockIndex,
}: {
  block: Block;
  sectionIndex: number;
  blockIndex: number;
}) {
  const delay = blockIndex * 0.06;

  if (block.type === "paragraph") {
    return (
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
        className="text-base leading-relaxed text-foreground/85 md:text-[1.05rem]"
      >
        {block.content}
      </motion.p>
    );
  }

  if (block.type === "callout") {
    const isWarning = block.variant === "warning";
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
        className={`relative overflow-hidden rounded-xl border p-6 md:p-7 ${
          isWarning
            ? "border-[oklch(0.6_0.18_30/0.35)] bg-[oklch(0.6_0.18_30/0.06)]"
            : "border-[oklch(0.62_0.14_42/0.3)] bg-[oklch(0.62_0.14_42/0.05)]"
        }`}
      >
        <div
          className={`absolute left-0 top-0 h-full w-1 ${
            isWarning
              ? "bg-[oklch(0.6_0.18_30)]"
              : "bg-gradient-to-b from-[oklch(0.62_0.14_42)] to-[oklch(0.5_0.15_38)]"
          }`}
        />
        <div className="flex items-center gap-2.5">
          {isWarning ? (
            <AlertTriangle className="h-4 w-4 text-[oklch(0.55_0.18_30)]" />
          ) : (
            <Quote className="h-4 w-4 text-[oklch(0.5_0.15_38)]" />
          )}
          <span
            className={`font-mono text-[0.68rem] uppercase tracking-[0.22em] ${
              isWarning
                ? "text-[oklch(0.5_0.18_30)]"
                : "text-[oklch(0.5_0.15_38)]"
            }`}
          >
            {block.label}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/90 md:text-base">
          {block.content}
        </p>
      </motion.div>
    );
  }

  if (block.type === "split") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
        className="grid gap-4 md:grid-cols-2"
      >
        {[block.left, block.right].map((side, idx) => (
          <div
            key={idx}
            className="premium-card rounded-xl p-6"
          >
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[oklch(0.5_0.15_38)]">
              {side.label}
            </span>
            <h4 className="mt-2 font-serif text-xl font-medium leading-tight">
              {side.title}
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {side.desc}
            </p>
          </div>
        ))}
      </motion.div>
    );
  }

  if (block.type === "features") {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {block.items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + idx * 0.06,
            }}
            className="premium-card group rounded-xl p-6"
          >
            <div className="flex items-start gap-3">
              <CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.5_0.15_38)]" />
              <div>
                <h4 className="font-serif text-lg font-medium leading-tight">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (block.type === "streaming") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
        className="overflow-hidden rounded-xl border border-border/70 bg-[oklch(0.16_0.012_55)]"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.6_0.18_30/0.7)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.75_0.13_85/0.7)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.6_0.06_150/0.7)]" />
          </div>
          <span className="ml-2 flex items-center gap-1.5 font-code text-[0.68rem] text-white/50">
            <Terminal className="h-3 w-3" />
            streaming · eventos SSE
          </span>
        </div>
        <div className="divide-y divide-white/5">
          {block.events.map((ev) => (
            <div
              key={ev.step}
              className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
            >
              <span className="section-num shrink-0 text-sm text-[oklch(0.75_0.13_85)]">
                {ev.step}
              </span>
              <div className="flex-1">
                <code className="font-code text-sm text-[oklch(0.75_0.13_85)]">
                  {ev.name}
                </code>
                <p className="mt-0.5 text-xs text-white/55">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (block.type === "loop") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
        className="relative rounded-xl border border-border/70 bg-card/40 p-6 md:p-7"
      >
        <div className="mb-5 flex items-center gap-2">
          <Repeat className="h-4 w-4 text-[oklch(0.5_0.15_38)]" />
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
            Padrão While Loop
          </span>
        </div>
        <div className="space-y-4">
          {block.steps.map((step, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[oklch(0.62_0.14_42/0.4)] bg-[oklch(0.62_0.14_42/0.1)] font-code text-xs font-medium text-[oklch(0.5_0.15_38)]">
                  {step.step}
                </div>
                {idx < block.steps.length - 1 && (
                  <div className="my-1 h-8 w-px bg-gradient-to-b from-[oklch(0.62_0.14_42/0.4)] to-transparent" />
                )}
              </div>
              <div className="flex-1 pb-2">
                <h4 className="font-serif text-base font-medium">
                  {step.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return null;
}
