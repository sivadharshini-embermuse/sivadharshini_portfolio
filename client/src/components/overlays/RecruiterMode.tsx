import { ArrowLeft, ExternalLink, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import type {
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '../../types/portfolio';

interface RecruiterModeProps {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
}

export function RecruiterMode({
  profile,
  skills,
  projects,
  experience,
}: RecruiterModeProps) {
  const { setRecruiterMode } = useSystem();

  return (
    <main className="relative z-10 min-h-screen bg-[#090B10] px-6 pb-20 pt-24 text-ink-primary sm:px-10">
      <div className="mx-auto max-w-4xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex items-center gap-5">
            {profile.photoUrl && (
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="h-20 w-20 shrink-0 rounded-2xl border border-white/15 object-cover object-top"
              />
            )}
            <div>
              <button
                type="button"
                onClick={() => setRecruiterMode(false)}
                className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-electric hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to 3D Journey
              </button>
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-2 text-lg text-ink-secondary">{profile.role}</p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {profile.location} · {profile.availability}
              </p>
            </div>
          </div>

          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2.5 rounded-full border border-warm/50 bg-warm/15 px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-warm transition-colors hover:bg-warm/25"
          >
            <FileDown className="h-4 w-4" />
            Download Resume.pdf
          </a>
        </div>

        {/* Summary */}
        <section className="border-b border-white/[0.08] py-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
            Summary
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-secondary">
            {profile.recruiterSummary}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-ink-primary hover:border-electric/50"
            >
              <Mail className="h-3.5 w-3.5 text-electric" />
              {profile.email}
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-ink-secondary hover:text-ink-primary"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-ink-secondary hover:text-ink-primary"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </section>

        {/* Skills */}
        <section className="border-b border-white/[0.08] py-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
            Core Capabilities
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill.slug}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-ink-primary">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase text-ink-muted">
                    {skill.category}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {skill.tools.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="border-b border-white/[0.08] py-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
            Selected Projects
          </h2>
          <div className="mt-4 space-y-5">
            {projects.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-primary">
                      {project.name}
                    </h3>
                    <p className="text-sm text-ink-secondary">{project.subtitle}</p>
                  </div>
                  <div className="flex gap-2 font-mono text-[11px]">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-electric hover:underline"
                      >
                        Live <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary"
                      >
                        Code <Github className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {project.built}
                </p>
                <p className="mt-2 text-sm text-ink-primary">{project.result}</p>
                <p className="mt-3 font-mono text-[11px] text-ink-muted">
                  {project.tech.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section className="py-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-warm">
            Experience & Education
          </h2>
          <div className="mt-4 space-y-4">
            {experience.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink-primary">
                    {item.role}
                  </h3>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-ink-secondary">
                  {item.org}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-secondary">
                  {item.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
