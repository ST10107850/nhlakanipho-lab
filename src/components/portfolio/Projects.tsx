import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown, Code2, Star } from "lucide-react";
import { SiGithub as Github } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "./Reveal";
import { PROJECTS, GITHUB_LINK, type Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * 8);
        rx.set(-py * 8);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      className={cn("glow-border rounded-3xl border bg-card shadow-card", className)}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(project.flagship ?? false);
  const flipped = index % 2 === 1;

  return (
    <Reveal delay={index * 0.05}>
      <TiltCard className={cn("overflow-hidden", project.flagship && "border-primary/35")}>
        <div
          className={cn(
            "grid gap-0 lg:grid-cols-2",
            flipped && "lg:[&>figure]:order-2",
          )}
        >
          <figure className="relative m-0 aspect-[16/10] overflow-hidden bg-surface">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.name} interface preview`}
                loading="lazy"
                width={1280}
                height={800}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            ) : (
              <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--teal)_28%,transparent),transparent_42%),linear-gradient(145deg,var(--surface-elevated),var(--surface))] p-8 text-center">
                <div>
                  <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary shadow-glow">
                    <Code2 className="size-6" />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-foreground">Project visual coming soon</p>
                  <p className="mt-1 text-xs text-muted-foreground">Custom DBRS preview in preparation</p>
                </div>
              </div>
            )}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-card/85 via-transparent to-transparent"
            />
          </figure>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              {project.flagship ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                  <Star className="size-3" /> Flagship
                </span>
              ) : null}
              <span className="text-xs text-muted-foreground">{project.period}</span>
            </div>

            <h3
              className={cn(
                "mt-3 font-bold",
                project.flagship ? "text-3xl sm:text-4xl" : "text-2xl",
              )}
            >
              {project.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-primary">{project.role}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{project.tagline}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-border/70 bg-surface-elevated/60 px-2.5 py-1 text-xs text-foreground/75"
                >
                  {t}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-primary transition-opacity hover:opacity-80"
            >
              {open ? "Hide details" : "View details"}
              <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
            </button>

            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                      Key features
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {project.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-sm text-muted-foreground">
                          <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-foreground/70">
                      Challenge & solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.challenge}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="hero" size="lg" asChild>
                <a href={project.demo} target="_blank" rel="noreferrer noopener">
                  Live Demo <ArrowUpRight />
                </a>
              </Button>
              {project.github ? (
                <Button variant="outlineGlow" size="lg" asChild>
                  <a href={project.github} target="_blank" rel="noreferrer noopener">
                    <Github /> GitHub
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/8 blur-[130px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          label="Projects"
          title="Products I've built and shipped"
          description="Live products, freelance engagements and client work — with the engineering trade-offs behind each."
        />

        <div className="mt-14 space-y-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>

        {GITHUB_LINK.startsWith("http") ? (
          <Reveal className="mt-12 flex justify-center">
            <Button variant="outlineGlow" size="xl" asChild>
              <a href={GITHUB_LINK} target="_blank" rel="noreferrer noopener">
                <Github /> View All Projects on GitHub
              </a>
            </Button>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
