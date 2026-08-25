import { Mail } from "lucide-react";
import { FaLinkedin as Linkedin } from "react-icons/fa";
import { SiGithub as Github } from "react-icons/si";
import { EMAIL, GITHUB_LINK, LINKEDIN_LINK, NAV_LINKS } from "@/lib/portfolio-data";
import logoMark from "@/assets/logo-mark.png";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-surface/30 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="relative size-14 shrink-0 overflow-hidden" aria-hidden>
            <img
              src={logoMark}
              alt=""
              className="absolute -left-[50%] -top-[50%] h-[200%] w-[200%] object-contain"
            />
          </span>
          <div>
          <p className="font-display text-lg font-bold">
            Nhlakanipho Nsundwane<span className="text-primary">.</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Software Engineer · Full-Stack Developer
          </p>
          </div>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-2">
          <a
            href={GITHUB_LINK}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Github className="size-4" />
          </a>
          <a
            href={LINKEDIN_LINK}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Email"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Mail className="size-4" />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-5 text-xs text-muted-foreground sm:px-8">
        © {new Date().getFullYear()} Nhlakanipho Nsundwane. All rights reserved.
      </p>
    </footer>
  );
}
