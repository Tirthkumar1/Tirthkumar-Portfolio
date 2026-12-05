import type { Content } from "@/data/content";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function ExperienceSection({
  experience: section,
}: {
  experience: Content["experience"];
}) {
  return (
    <Section id="experience" title={section.title} eyebrow={section.eyebrow}>
      <div className="relative pl-6">
        <div className="absolute left-1 top-0 h-full w-px bg-gradient-to-b from-sky-500/70 via-sky-400/30 to-transparent" />
        <div className="space-y-10">
          {section.entries.map((experience) => (
            <Reveal
              as="article"
              key={`${experience.company}-${experience.role}`}
              className="relative flex flex-col gap-2 pl-8"
            >
              {experience.current ? (
                <span className="absolute left-0 top-1 flex h-3 w-3 -translate-x-1/2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-3 w-3 rounded-full border border-sky-200 bg-sky-400" />
                </span>
              ) : (
                <span className="absolute left-0 top-1 h-3 w-3 -translate-x-1/2 rounded-full border border-sky-300/60 bg-slate-900" />
              )}
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                {experience.timeframe}
              </p>
              <h3 className="text-xl font-semibold text-slate-50">
                {experience.role}
              </h3>
              <p className="text-slate-300">
                {experience.location
                  ? `${experience.company} - ${experience.location}`
                  : experience.company}
              </p>
              <ul className="max-w-3xl space-y-2 text-sm text-slate-300">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-left">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
