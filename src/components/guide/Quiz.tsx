"use client";

import { motion } from "framer-motion";
import { quiz } from "./data";
import { SectionHeader } from "./SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDown } from "lucide-react";

export function Quiz() {
  return (
    <section id="questionario" className="relative py-24 md:py-32">
      {/* subtle backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 right-0 h-96 w-96 rounded-full opacity-[0.07] blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.14 42), transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeader
          num="02"
          kicker="Questionário de Revisão"
          title="Dez perguntas. Respostas curtas, precisão total."
          description="Teste sua compreensão do ecossistema Claude — da seleção de modelos ao MCP. Clique em cada pergunta para revelar a resposta."
        />

        <Accordion
          type="single"
          collapsible
          defaultValue="q-0"
          className="space-y-3"
        >
          {quiz.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: (i % 5) * 0.06,
              }}
            >
              <AccordionItem
                value={`q-${i}`}
                className="group premium-card overflow-hidden rounded-xl border-b-0 data-[state=open]:border-[oklch(0.62_0.14_42/0.4)]"
              >
                <AccordionTrigger className="hover:no-underline px-5 py-5 md:px-7 md:py-6">
                  <div className="flex items-start gap-4 text-left">
                    <span className="section-num mt-0.5 shrink-0 text-sm text-[oklch(0.5_0.15_38)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <span className="tag-pill mb-2 inline-block">
                        {item.tag}
                      </span>
                      <p className="font-serif text-base font-medium leading-snug text-foreground md:text-lg">
                        {item.q}
                      </p>
                    </div>
                  </div>
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[oklch(0.5_0.15_38)]" />
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <div className="answer-glow px-5 py-5 md:px-7 md:py-6">
                    <div className="flex gap-4">
                      <span className="mt-0.5 shrink-0">
                        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[oklch(0.5_0.15_38)]">
                          Resposta
                        </span>
                      </span>
                      <p className="text-sm leading-relaxed text-foreground/90 md:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
