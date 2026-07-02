"use client";

import { useEffect, useState } from "react";
import { navSections } from "./data";
import { motion, useScroll, useSpring } from "framer-motion";

export function Navigation() {
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* progress bar */}
      <motion.div
        className="progress-bar fixed left-0 top-0 z-[60] h-[2px] w-full origin-left"
        style={{ scaleX }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-nav py-3" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6">
          <a
            href="#inicio"
            className="group flex items-center gap-2.5 shrink-0"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[oklch(0.5_0.15_38)] text-white">
              <span className="font-serif text-base italic">C</span>
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[oklch(0.75_0.13_85)] animate-pulse-soft" />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-sm font-medium text-foreground">
                Claude Study Guide
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                Anthropic · v1
              </span>
            </span>
          </a>

          <nav className="no-scrollbar hidden md:flex items-center gap-1 overflow-x-auto">
            {navSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`group relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active === s.id
                    ? "text-[oklch(0.5_0.15_38)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="section-num text-[0.6rem] opacity-60">
                  {s.num}
                </span>
                {s.label}
                {active === s.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-[oklch(0.62_0.14_42/0.1)] ring-1 ring-[oklch(0.62_0.14_42/0.25)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <a
            href="#questionario"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-card"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.75_0.13_85)]" />
            Revisão
          </a>
        </div>
      </header>
    </>
  );
}
