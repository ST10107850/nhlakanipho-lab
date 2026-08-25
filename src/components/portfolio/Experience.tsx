import { motion } from "framer-motion";
import { ArrowUp, Briefcase } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { EXPERIENCE } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-y border-border/60 bg-surface/25 py-24 md:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading label="Experience" title="Where I've done the work" />

        <div className="relative mt-14 pl-8 sm:pl-12">
          <motion.span
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            style={{ originY: 0 }}
            className="absolute left-2 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:left-3"
          />

          <div className="space-y-12">
            {EXPERIENCE.map((item, i) => (
              <Reveal key={item.role} delay={i * 0.08}>
                <div className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[1.65rem] top-1.5 size-3 rounded-full border-2 border-primary bg-background shadow-glow sm:-left-[2.4rem]"
                  />
                  <p className="text-xs font-medium uppercase tracking-wider text-primary">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{item.role}</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <Briefcase className="size-3.5" /> {item.company}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-muted-foreground">
                        <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary/70" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  {item.linkToProjects ? (
                    <a
                      href="#projects"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-80"
                    >
                      <ArrowUp className="size-4" /> See Projects
                    </a>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
