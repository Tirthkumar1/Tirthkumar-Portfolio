import type { Content } from "@/data/content";
import { Section } from "./Section";

export function ContactSection({ contact, profile }: { contact: Content["contact"]; profile: Content["profile"] }) {
  return (
    <Section id="contact" title={contact.title} eyebrow={contact.eyebrow}>
      <div className="grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/50 to-slate-900/80 p-8 text-sm text-slate-200 shadow-xl shadow-black/10">
        <p className="text-center text-base text-slate-200 sm:text-left sm:text-lg">
          {contact.intro}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center sm:text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{contact.email}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block text-base font-medium text-slate-100 transition hover:text-sky-200"
            >
              {profile.email}
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center sm:text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{contact.phone}</p>
            <a
              href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
              className="mt-2 block text-base font-medium text-slate-100 transition hover:text-sky-200"
            >
              {profile.phone}
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center sm:text-left">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{contact.address}</p>
          <p className="mt-2 text-base text-slate-200">
            {profile.address}
          </p>
        </div>
      </div>
    </Section>
  );
}
