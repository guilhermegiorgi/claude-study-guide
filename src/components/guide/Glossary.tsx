"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { glossary } from "./data";
import { SectionHeader } from "./SectionHeader";
import { Icon } from "./Icon";
import { Search } from "lucide-react";

export function Glossary() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (g) =>
        g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="glossario" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          num="04"
          kicker="Glossário de Termos Principais"
          title="O vocabulário do ecossistema."
          description="As definições essenciais que sustentam toda a engenharia em torno do Claude — do token ao Model Context Protocol."
        />

        {/* search */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mb-8 max-w-md"
        >
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar termos ou definições…"
            className="w-full rounded-full border border-border bg-card/60 py-3 pl-11 pr-4 text-sm text-foreground backdrop-blur-sm transition-colors placeholder:text-muted-foreground/70 focus:border-[oklch(0.62_0.14_42/0.5)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.14_42/0.15)]"
          />
        </motion.div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((g) => (
              <motion.article
                key={g.term}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="premium-card group relative flex flex-col gap-3 rounded-xl p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[oklch(0.62_0.14_42/0.1)] text-[oklch(0.5_0.15_38)] transition-colors group-hover:bg-[oklch(0.62_0.14_42/0.2)]">
                    <Icon name={g.icon} className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-serif text-base font-medium tracking-tight text-foreground">
                    {g.term}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {g.def}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Nenhum termo encontrado para “{query}”.
          </p>
        )}
      </div>
    </section>
  );
}
