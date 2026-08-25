import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./HeroVisual";
import { HERO_PILLS } from "@/lib/portfolio-data";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-texture" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-label"
          >
            Software Engineer / Full-Stack Developer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl"
          >
            <span className="text-gradient">Nhlakanipho</span>
            <br />
            Nsundwane
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Full-stack developer building web, mobile, and backend systems with React, Node.js,
            TypeScript, and PostgreSQL — currently building BotSync, a mobile trading automation
            platform.
          </motion.p>

          <div className="mt-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Core stack
            </p>
            <div className="flex flex-wrap gap-2">
              {HERO_PILLS.map((pill, i) => (
                <motion.span
                  key={pill}
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.28 + i * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-foreground/85 backdrop-blur"
                >
                  {pill}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#projects">
                View Projects <ArrowRight />
              </a>
            </Button>
            <Button variant="outlineGlow" size="xl" asChild>
              <a href="#contact">
                <Mail /> Contact Me
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
