import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { FaLinkedin as Linkedin } from "react-icons/fa";
import { SiGithub as Github } from "react-icons/si";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal, SectionHeading } from "./Reveal";
import { EMAIL, PHONE, GITHUB_LINK, LINKEDIN_LINK } from "@/lib/portfolio-data";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "The message could not be sent.");
      }

      form.reset();
      toast.success("Message sent", {
        description: "Thanks for reaching out — I'll get back to you shortly.",
      });
    } catch (error) {
      toast.error("Message not sent", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again or contact me directly by email.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          label="Contact"
          title="Let's build something"
          description="Open to software engineering roles and freelance work. Drop a message and I'll reply soon."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="space-y-3">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface/50 p-4 transition-colors hover:border-primary/60"
            >
              <Mail className="size-5 text-primary" />
              <span className="text-sm break-all">{EMAIL}</span>
            </a>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface/50 p-4 transition-colors hover:border-primary/60"
            >
              <Phone className="size-5 text-primary" />
              <span className="text-sm">{PHONE}</span>
            </a>
            <a
              href={GITHUB_LINK}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-surface/50 p-4 transition-colors hover:border-primary/60"
            >
              <Github className="size-5 text-primary" />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href={LINKEDIN_LINK}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-surface/50 p-4 transition-colors hover:border-primary/60"
            >
              <Linkedin className="size-5 text-primary" />
              <span className="text-sm">LinkedIn</span>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-border bg-surface/50 p-6 shadow-card sm:p-8"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input id="name" name="name" required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about the role or project..."
                />
              </div>
              <Button
                type="submit"
                variant="hero"
                size="xl"
                disabled={sending}
                className="mt-6 w-full sm:w-auto"
              >
                {sending ? "Sending..." : "Send Message"} <Send />
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
