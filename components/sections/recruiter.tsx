"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarClock, Check, Copy, Download, FileText, Mail, MapPin, Phone } from "lucide-react";
import { RECRUITER, SITE } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/effects/spotlight-card";
import { Reveal } from "@/components/effects/reveal";
import { Button } from "@/components/ui/button";

/** Days left until the joining date (0 once it has passed). Computed on the client to avoid hydration drift. */
function useDaysToJoin(dateISO: string) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(`${dateISO}T00:00:00+05:30`).getTime();
    const tick = () => setDays(Math.max(0, Math.ceil((target - Date.now()) / 86_400_000)));
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, [dateISO]);
  return days;
}

export function Recruiter() {
  const days = useDaysToJoin(SITE.joiningDate);
  const [copied, setCopied] = useState(false);

  const copyPitch = async () => {
    try {
      await navigator.clipboard.writeText(RECRUITER.pitch);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  const joinLabel =
    days === null ? "Joining 16 Jan 2027" : days > 0 ? `Can join in ${days} day${days === 1 ? "" : "s"}` : "Available to join now";

  return (
    <section id="hire" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="For recruiters"
          title="Quick view: everything you screen for"
          subtitle="Stack, domain, notice period and locations on one card. Copy the summary for your ATS or grab the resume."
        />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <SpotlightCard className="p-7">
              <div className="flex flex-wrap items-center gap-2">
                {RECRUITER.roles.map((r) => (
                  <span key={r} className="glass rounded-full px-3 py-1 text-xs font-semibold">
                    {r}
                  </span>
                ))}
              </div>

              <dl className="mt-6 divide-y divide-[hsl(var(--line))]">
                {RECRUITER.facts.map((f) => (
                  <div key={f.label} className="grid gap-1 py-3 sm:grid-cols-[130px_1fr] sm:gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{f.label}</dt>
                    <dd className="text-sm">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={copyPitch} aria-live="polite">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied to clipboard" : "Copy candidate summary"}
                </Button>
                <a href={SITE.resumePath} download="Vivek_Mishra_Full_Stack_Developer_Resume.pdf">
                  <Button variant="secondary">
                    <Download size={16} /> Download resume
                  </Button>
                </a>
                <a href={SITE.resumePath} target="_blank" rel="noreferrer">
                  <Button variant="outline">
                    <FileText size={16} /> View PDF
                  </Button>
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard className="flex h-full flex-col justify-between p-7">
              <div>
                <p className="eyebrow flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                  </span>
                  Open to work
                </p>
                <motion.p
                  key={joinLabel}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl"
                >
                  <span className="text-gradient">{joinLabel}</span>
                </motion.p>
                <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                  <CalendarClock size={16} /> Last working day 15 Jan 2027 · joining from 16 Jan 2027
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <MapPin size={16} /> {SITE.preferredLocations}
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent("Opportunity for Full Stack Developer (MERN)")}`}
                  className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-all hover:-translate-y-0.5"
                >
                  <Mail size={16} /> {SITE.email}
                </a>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-all hover:-translate-y-0.5"
                >
                  <Phone size={16} /> {SITE.phone}
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
