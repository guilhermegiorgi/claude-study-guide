"use client";

import { motion } from "framer-motion";
import { ArrowUp, BookMarked } from "lucide-react";
import { navSections } from "./data";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-border/60 bg-gradient-to-b from-background to-secondary/30">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[oklch(0.5_0.15_38)] text-white">
                <span className="font-serif text-base italic">C</span>
              </span>
              <span className="font-serif text-sm font-medium">
                Claude Study Guide
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Um guia de estudo sobre arquitetura, engenharia e workflows com
              Claude — desenvolvido para uma compreensão profunda do ecossistema
              de desenvolvimento da Anthropic.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="tag-pill">Anthropic</span>
              <span className="tag-pill">Messages API</span>
              <span className="tag-pill">MCP</span>
              <span className="tag-pill">RAG</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="link-sweep inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-[oklch(0.5_0.15_38)]"
                  >
                    <span className="section-num text-[0.6rem] text-muted-foreground">
                      {s.num}
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
              Referência
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-foreground/80">
              <li className="flex items-center gap-2">
                <BookMarked className="h-3.5 w-3.5 text-[oklch(0.5_0.15_38)]" />
                The Anthropic Engine Room
              </li>
              <li className="flex items-center gap-2">
                <BookMarked className="h-3.5 w-3.5 text-[oklch(0.5_0.15_38)]" />
                The Agent Blueprint
              </li>
            </ul>
            <a
              href="#inicio"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-xs font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-card"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Voltar ao topo
            </a>
          </div>
        </motion.div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
            Guia de Estudo · Arquitetura, Engenharia e Workflows com Claude
          </p>
          <p className="text-xs text-muted-foreground">
            Apresentação premium · Material de estudo
          </p>
        </div>
      </div>
    </footer>
  );
}
