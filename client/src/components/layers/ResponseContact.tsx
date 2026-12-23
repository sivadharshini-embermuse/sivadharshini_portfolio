import {
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { submitContactForm } from '../../services/api';
import { playOkChime } from '../../services/sound';
import type { ProfileData } from '../../types/portfolio';
import { MagneticButton } from '../ui/MagneticButton';

export function ResponseContact({ profile }: { profile: ProfileData }) {
  const { recordResponse } = useSystem();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: 'ok' | 'error';
    text: string;
    refId?: string;
    fields?: Record<string, string>;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      const { response, status, latencyMs } = await submitContactForm({
        name,
        email,
        subject,
        message,
        website,
      });

      recordResponse({
        statusCode: status,
        statusText: status === 201 ? 'SENT' : status === 429 ? 'LIMIT' : 'ERR',
        latencyMs,
        source: status === 503 ? 'fallback' : 'live',
        endpoint: '/api/contact',
      });

      if (response.ok) {
        playOkChime();
        setFeedback({
          kind: 'ok',
          text: response.message ?? 'Message transmitted successfully.',
          refId: response.referenceId,
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setFeedback({
          kind: 'error',
          text: response.error ?? 'Could not send message. Please check your details.',
          fields: response.fields,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="layer-response"
      aria-labelledby="heading-response"
      className="relative flex min-h-screen w-full flex-col justify-between px-6 pb-16 pt-28 sm:px-12 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left: 200 OK reveal */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-electric">
            <span className="h-2 w-2 rounded-full bg-electric shadow-[0_0_10px_#2EE6FF]" />
            <span>HTTP/1.1 200 OK</span>
          </div>

          <h2
            id="heading-response"
            className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-ink-primary"
          >
            Response Delivered.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-secondary">
            The request completed its journey. If you have a role, product idea, or
            engineering challenge in mind, send a payload below.
          </p>

          {/* Direct contact links */}
          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="glass-panel flex w-full max-w-sm items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors hover:border-electric/45"
            >
              <span className="flex items-center gap-3 font-mono text-xs text-ink-primary">
                <Mail className="h-4 w-4 text-electric" />
                {profile.email}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-electric" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </span>
            </button>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:border-white/25 hover:text-ink-primary"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:border-electric/40 hover:text-electric"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="glass-panel inline-flex items-center gap-2 rounded-full border-warm/30 bg-warm/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-warm transition-colors hover:border-warm"
              >
                <FileDown className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </div>

        {/* Right: real POST /api/contact form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel-strong space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="text-electric">POST /api/contact</span>
              <span className="text-ink-muted">Validated · Rate Limited</span>
            </div>

            {/* Hidden honeypot for spam bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Leave blank</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-[#07090E]/80 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-electric/60 focus:outline-none"
                />
                {feedback?.fields?.name && (
                  <p className="mt-1 font-mono text-[11px] text-signal-error">
                    {feedback.fields.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#07090E]/80 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-electric/60 focus:outline-none"
                />
                {feedback?.fields?.email && (
                  <p className="mt-1 font-mono text-[11px] text-signal-error">
                    {feedback.fields.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry or engineering role"
                className="w-full rounded-xl border border-white/10 bg-[#07090E]/80 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-electric/60 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick note about the role, scope, or timeline..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#07090E]/80 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-electric/60 focus:outline-none"
              />
              {feedback?.fields?.message && (
                <p className="mt-1 font-mono text-[11px] text-signal-error">
                  {feedback.fields.message}
                </p>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border px-4 py-3 font-mono text-xs ${
                  feedback.kind === 'ok'
                    ? 'border-electric/40 bg-electric/10 text-electric'
                    : 'border-signal-error/40 bg-signal-error/10 text-signal-error'
                }`}
              >
                {feedback.refId && (
                  <span className="mr-2 rounded bg-electric/20 px-1.5 py-0.5 text-[10px]">
                    {feedback.refId}
                  </span>
                )}
                {feedback.text}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                Tip: press <kbd className="rounded border border-white/15 px-1.5 py-0.5 text-ink-secondary">~</kbd> for terminal
              </span>
              <MagneticButton
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2.5 rounded-full border border-electric/55 bg-electric/15 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink-primary shadow-electric transition-colors hover:bg-electric/25 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-electric" />
                    Transmitting...
                  </>
                ) : (
                  <>
                    <span>Send Payload</span>
                    <Send className="h-3.5 w-3.5 text-electric" />
                  </>
                )}
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>

      {/* Minimal footer */}
      <footer className="mx-auto mt-20 flex w-full max-w-6xl flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted sm:flex-row sm:items-center">
        <span>{profile.name} · Built with React, Three.js & Node.js</span>
        <span>Press ~ for command console</span>
      </footer>
    </section>
  );
}
