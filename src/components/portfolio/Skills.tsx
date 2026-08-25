import { Code2, Layout, Server, Database, Smartphone, Cloud, Wrench } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { SKILL_GROUPS } from "@/lib/portfolio-data";

const ICONS = { Code2, Layout, Server, Database, Smartphone, Cloud, Wrench } as const;

export function Skills() {
  return (
    <section id="skills" className="relative border-y border-border/60 bg-surface/25 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          label="Skills"
          title="The stack I ship with"
          description="Tools I use day to day across product, platform and mobile work."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => {
            const Icon = ICONS[group.icon];
            return (
              <Reveal key={group.category} delay={i * 0.07}>
                <div className="glow-border h-full rounded-2xl border bg-card p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{group.category}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-border/70 bg-surface-elevated/60 px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
