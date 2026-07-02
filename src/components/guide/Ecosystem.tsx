"use client";

import { motion } from "framer-motion";
import { models, apiStages } from "./data";
import { SectionHeader } from "./SectionHeader";
import { Brain, Zap, Scale, ArrowRight, Database, RefreshCw } from "lucide-react";

const priorityIcon: Record<string, typeof Brain> = {
  Inteligência: Brain,
  Equilíbrio: Scale,
  Velocidade: Zap,
};

export function Ecosystem() {
  return (
    <section id="ecossistema" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          num="01"
          kicker="Ecossistema Claude"
          title="Três modelos, uma decisão estratégica."
          description="A arquitetura da Anthropic é segmentada por otimizações. A estratégia de Uso Multi-Modelo direciona subtarefas para o modelo mais adequado dentro de um mesmo workflow."
        />

        {/* Model cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {models.map((m, i) => {
            const Icon = priorityIcon[m.priority] ?? Brain;
            return (
              <motion.article
                key={m.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.1,
                }}
                className="premium-card glow-ring group relative flex flex-col overflow-hidden rounded-2xl p-7"
              >
                {/* accent top bar */}
                <div
                  className="absolute inset-x-0 top-0 h-1 opacity-80"
                  style={{ background: m.accent }}
                />

                <div className="flex items-center justify-between">
                  <span className="tag-pill" style={{ color: m.accent }}>
                    {m.tag}
                  </span>
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      background: `color-mix(in oklch, ${m.accent} 12%, transparent)`,
                      color: m.accent,
                    }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium tracking-tight">
                  {m.name}
                </h3>

                {/* meters */}
                <div className="mt-5 space-y-3">
                  <Meter label="Inteligência" value={m.intelligence} accent={m.accent} />
                  <Meter label="Velocidade" value={m.speed} accent={m.accent} />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {m.description}
                </p>

                <div className="mt-6 border-t border-border/60 pt-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Critério
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                    {m.criteria}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs font-medium" style={{ color: m.accent }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.accent }} />
                  {m.signal}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* API generation process */}
        <div className="mt-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
              Messages API
            </span>
            <span className="h-px flex-1 bg-border/60" />
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
              Processo de geração
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {apiStages.map((stage, i) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.08,
                }}
                className="group relative rounded-xl border border-border/70 bg-card/50 p-5 transition-colors hover:border-[oklch(0.62_0.14_42/0.4)]"
              >
                <div className="flex items-center justify-between">
                  <span className="section-num text-3xl font-light text-[oklch(0.5_0.15_38)]">
                    {stage.step}
                  </span>
                  {i < apiStages.length - 1 && (
                    <ArrowRight className="hidden md:block h-4 w-4 text-muted-foreground/40 transition-transform group-hover:translate-x-1" />
                  )}
                </div>
                <h4 className="mt-4 font-serif text-lg font-medium">
                  {stage.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {stage.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stateless callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-6 rounded-2xl border border-border/70 bg-gradient-to-br from-card to-secondary/40 p-7 md:grid-cols-[1.4fr_1fr] md:p-9"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[oklch(0.62_0.14_42/0.12)] text-[oklch(0.5_0.15_38)]">
                <RefreshCw className="h-4 w-4" />
              </div>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
                Natureza Stateless
              </span>
            </div>
            <h3 className="mt-4 font-serif text-2xl font-light leading-tight md:text-3xl">
              A API não retém estado. A memória é sua responsabilidade.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Cada requisição é independente. Para criar continuidade, o
              desenvolvedor mantém manualmente uma lista do histórico de{" "}
              <span className="code-chip">role/content</span> e reenvia toda a
              conversa a cada nova solicitação.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border/60 bg-background/60 p-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <Database className="h-3.5 w-3.5" />
              Gestão manual
            </div>
            <pre className="overflow-x-auto font-code text-[0.72rem] leading-relaxed text-foreground/90">
{`messages = [
  { role: "user", content: "Oi" },
  { role: "assistant", content: "Olá!" },
  { role: "user", content: "..." }   # +histórico
]`}
            </pre>
            <p className="text-[0.7rem] text-muted-foreground">
              Envio completo a cada turno → continuidade semântica.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Meter({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: string;
}) {
  const fill =
    value === "Alta" ? 1 : value === "Média" ? 0.6 : value === "Baixa" ? 0.3 : 0.5;
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono text-foreground/80">{value}</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${fill * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: accent }}
        />
      </div>
    </div>
  );
}
