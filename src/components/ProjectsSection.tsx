import type { App, Content } from "@/data/content";
import { formatUrl } from "@/utils/formatUrl";
import { Section } from "./Section";
import { Badge } from "./Badge";
import { Reveal } from "./Reveal";

const cardClass =
  "group flex h-full flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-sm text-slate-200 shadow-lg shadow-black/10 transition duration-300 text-center sm:text-left";
const linkCardClass =
  "cursor-pointer hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70";

export function ProjectsSection({
  projects,
}: {
  projects: Content["projects"];
}) {
  return (
    <Section id="projects" title={projects.title} eyebrow={projects.eyebrow}>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.entries.map((project, index) => {
          const content = (
            <>
              <div className="space-y-3">
                <div className="flex flex-col items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-slate-400 sm:flex-row sm:gap-3">
                  <span>{project.timeframe}</span>
                  {project.link ? (
                    <span className="text-sky-300 transition group-hover:text-sky-200">
                      {formatUrl(project.link)}
                      {" ->"}
                    </span>
                  ) : null}
                </div>
                <h3 className="text-2xl font-semibold text-slate-50 transition group-hover:text-sky-100">
                  {project.name}
                </h3>
                <p className="text-base leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                {project.tech.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </>
          );

          return (
            <Reveal
              key={project.name}
              from={index % 2 === 0 ? "left" : "right"}
              delay={Math.floor(index / 2) * 150}
              className="h-full"
            >
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} – ${formatUrl(project.link)} (${projects.openInNewTab})`}
                  className={`${cardClass} ${linkCardClass}`}
                >
                  {content}
                </a>
              ) : (
                <article className={cardClass}>{content}</article>
              )}
            </Reveal>
          );
        })}

        <Reveal
          from={projects.entries.length % 2 === 0 ? "left" : "right"}
          delay={Math.floor(projects.entries.length / 2) * 150}
          className="flex h-full flex-col justify-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center shadow-lg shadow-black/10 sm:text-left"
        >
          <h3 className="text-lg font-semibold text-slate-100">
            {projects.appsTitle}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{projects.appsIntro}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-6 sm:justify-start sm:gap-10">
            {projects.apps.map((app) => (
              <li key={app.name}>
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${app.name} – ${app.status} (${projects.openInNewTab})`}
                  className="group flex w-24 flex-col items-center gap-3 rounded-2xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
                >
                  <AppIconTile
                    app={app}
                    logoComingSoon={projects.logoComingSoon}
                  />
                  <span className="text-sm font-medium text-slate-100 transition group-hover:text-sky-200">
                    {app.name}
                  </span>
                  <span className="-mt-2 text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
                    {app.status}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

function AppIconTile({
  app,
  logoComingSoon,
}: {
  app: App;
  logoComingSoon: string;
}) {
  const base =
    "flex h-20 w-20 items-center justify-center rounded-[1.4rem] shadow-lg shadow-black/30 transition duration-300 group-hover:-translate-y-1 group-hover:scale-105";

  if (app.icon.type === "placeholder") {
    return (
      <span
        title={logoComingSoon}
        className={`${base} border-2 border-dashed border-slate-500/70 bg-slate-900/70 text-lg font-semibold tracking-wider text-slate-400`}
      >
        {app.icon.initials}
      </span>
    );
  }

  return (
    <span
      className={`${base} text-4xl text-white`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${app.icon.from}, ${app.icon.to})`,
      }}
    >
      <span aria-hidden="true">{app.icon.glyph}</span>
    </span>
  );
}
