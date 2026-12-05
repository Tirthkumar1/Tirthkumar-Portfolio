import type { Content } from "@/data/content";
import { Section } from "./Section";

export function AboutSection({ about }: { about: Content["about"] }) {
  return (
    <Section id="about" title={about.title} eyebrow={about.eyebrow}>
      {about.paragraphs.map((paragraph) => (
        <p key={paragraph} className="leading-relaxed text-slate-300 text-center sm:text-left">
          {paragraph}
        </p>
      ))}
    </Section>
  );
}
