"use client";

import { motion } from "framer-motion";
import { essays } from "./data";
import { SectionHeader } from "./SectionHeader";
import { Icon } from "./Icon";
import { Feather } from "lucide-react";

export function Essays() {
  return (
    <section id="redacao" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          num="03"
          kicker="Sugestões de Temas para Redação"
          title="Cinco ensaios para análise crítica."
          description="Perguntas abertas que estimulam a síntese de conceitos complexos. Não há respostas prontas — apenas o exercício do raciocínio arquitetural."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {essays.map((e, i) => (
            <motion.article
              key={e.num}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.08,
              }}
              className={`premium-card glow-ring group relative flex flex-col overflow-hidden rounded-2xl p-7 ${
                i === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              } ${i === 4 ? "lg:col-span-1" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="section-num text-4xl font-light text-[oklch(0.5_0.15_38)]">
                  {e.num}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[oklch(0.62_0.14_42/0.1)] text-[oklch(0.5_0.15_38)] transition-colors group-hover:bg-[oklch(0.62_0.14_42/0.18)]">
                  <Icon name={e.icon} className="h-5 w-5" />
                </div>
              </div>

              <h3 className="mt-6 font-serif text-xl font-medium leading-snug tracking-tight md:text-2xl">
                {e.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {e.prompt}
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                <Feather className="h-3.5 w-3.5 text-[oklch(0.5_0.15_38)]" />
                <span className="font-mono uppercase tracking-[0.18em]">
                  Formato ensaio
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
