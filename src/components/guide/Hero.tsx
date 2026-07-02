"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-20"
    >
      {/* Mesh grid backdrop */}
      <div className="absolute inset-0 mesh-grid" />

      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-orb absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.14 42 / 0.55), transparent 65%)",
          }}
        />
        <div
          className="animate-orb-slow absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.13 85 / 0.5), transparent 65%)",
          }}
        />
        <div
          className="animate-orb absolute -bottom-32 left-1/4 h-[26rem] w-[26rem] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.5 0.15 38 / 0.45), transparent 65%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="tag-pill inline-flex items-center gap-2">
            <Sparkles className="h-3 w-3" />
            Guia de Estudo · Anthropic
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6"
        >
          Arquitetura · Engenharia · Workflows
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
          className="font-serif text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-light leading-[0.98] tracking-[-0.02em]"
        >
          <span className="text-gradient-ink">O Motor do </span>
          <span className="text-gradient-coral animate-shimmer italic">
            Claude
          </span>
          <br />
          <span className="text-gradient-ink">decifrado.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mx-auto mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground"
        >
          Um guia profundo do ecossistema de desenvolvimento da Anthropic — da
          seleção de modelos a arquiteturas complexas de agentes, RAG,
          ferramentas e o Model Context Protocol.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#ecossistema"
            className="group inline-flex items-center gap-2 rounded-full bg-[oklch(0.5_0.15_38)] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[oklch(0.45_0.16_36)] hover:shadow-[0_12px_32px_-8px_oklch(0.5_0.15_38/0.6)]"
          >
            Iniciar estudo
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#glossario"
            className="link-sweep inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-card"
          >
            Ver glossário
          </a>
        </motion.div>

        {/* meta strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60"
        >
          {[
            { k: "10", v: "Questões" },
            { k: "05", v: "Ensaios" },
            { k: "15", v: "Termos" },
          ].map((s) => (
            <div
              key={s.v}
              className="bg-background/80 px-4 py-5 backdrop-blur-sm"
            >
              <div className="section-num text-2xl text-[oklch(0.5_0.15_38)]">
                {s.k}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.25em]">
            Role
          </span>
          <div className="animate-scroll-cue">
            <ArrowDown className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
