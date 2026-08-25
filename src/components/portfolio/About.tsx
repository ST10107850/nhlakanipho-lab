import { GraduationCap, Compass, Rocket } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import headshot from "@/assets/headshot-graduation-v2.png";

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: "Education",
    body: "Diploma in IT – Software Development, IIE Rosebank College (Distinction average).",
  },
  {
    icon: Rocket,
    title: "Specialisation",
    body: "Full-stack web apps, RESTful APIs, cross-platform mobile apps (Android/iOS), automation & trading tech.",
  },
  {
    icon: Compass,
    title: "Where I'm heading",
    body: "Growing into a skilled software engineer through further formal study — drawn to teams that invest in engineering craft through structured mentorship and bursary-style growth programmes.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="About" title="Engineer by training, builder by habit" />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="flex justify-center lg:justify-start">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] bg-gradient-accent opacity-25 blur-2xl"
              />
              <img
                src={headshot}
                alt="Portrait of Nhlakanipho Nsundwane, software engineer"
                loading="lazy"
                width={1015}
                height={1536}
                className="relative aspect-[4/5] w-64 rounded-[1.75rem] border border-primary/40 object-cover object-top shadow-card sm:w-80"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                Software developer with a Distinction-average Diploma in IT (Software Development)
                and 2+ years of commercial and freelance experience building full-stack web and
                mobile applications.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                My path ran from the diploma into a development internship, then into freelance
                client work, and now into co-building a live fintech automation product. Each step
                pushed me deeper into production concerns: reliable APIs, clean data models,
                repeatable environments, and shipping on a deadline.
              </p>
            </Reveal>

            <div className="mt-9 space-y-4">
              {HIGHLIGHTS.map((item, i) => (
                <Reveal key={item.title} delay={0.1 + i * 0.08}>
                  <div className="glow-border flex gap-4 rounded-xl border bg-surface/60 p-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                      <item.icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
