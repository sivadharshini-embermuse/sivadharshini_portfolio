import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import type { ProfileData, ProjectItem } from '../../types/portfolio';

interface TerminalEntry {
  id: number;
  command?: string;
  lines: string[];
  tone?: 'default' | 'electric' | 'warm' | 'error';
}

interface TerminalDrawerProps {
  profile: ProfileData;
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

export function TerminalDrawer({
  profile,
  projects,
  onOpenProject,
}: TerminalDrawerProps) {
  const { terminalOpen, setTerminalOpen, scrollToLayer } = useSystem();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 0,
      tone: 'electric',
      lines: [
        'follow-the-request console v1.0',
        'Type "help" to list available commands. Press Esc or ~ to close.',
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (terminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [terminalOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!terminalOpen) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const nextId = Date.now() + Math.random();

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'close') {
      setTerminalOpen(false);
      return;
    }

    if (cmd === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          id: nextId,
          command: raw,
          tone: 'default',
          lines: [
            'help      — show this command list',
            'projects  — list all project server stations',
            'hire      — jump to contact / show direct email',
            'clear     — clear console output',
            'exit      — close terminal drawer',
          ],
        },
      ]);
      return;
    }

    if (cmd === 'projects') {
      setHistory((prev) => [
        ...prev,
        {
          id: nextId,
          command: raw,
          tone: 'electric',
          lines: projects.map(
            (p) => `${p.stationCode}  ${p.name}  [${p.tech.slice(0, 3).join(', ')}]`
          ),
        },
      ]);
      if (projects[0]) {
        onOpenProject(projects[0]);
      }
      return;
    }

    if (cmd === 'hire') {
      setHistory((prev) => [
        ...prev,
        {
          id: nextId,
          command: raw,
          tone: 'warm',
          lines: [
            `Status: ${profile.availability}`,
            `Direct email: ${profile.email}`,
            'Routing camera to 06 / 200 OK contact layer...',
          ],
        },
      ]);
      window.setTimeout(() => {
        setTerminalOpen(false);
        scrollToLayer('response');
      }, 450);
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: nextId,
        command: raw,
        tone: 'error',
        lines: [`Unknown command "${cmd}". Type "help" for available commands.`],
      },
    ]);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div
      className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-8"
      role="dialog"
      aria-label="Command console"
    >
      <div className="glass-panel-strong mx-auto max-w-3xl overflow-hidden rounded-2xl border border-electric/35 shadow-electric">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[11px]">
          <div className="flex items-center gap-2 text-electric">
            <span className="h-2 w-2 rounded-full bg-electric" />
            <span>guest@portfolio:~</span>
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(false)}
            aria-label="Close terminal"
            className="text-ink-muted transition-colors hover:text-ink-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-64 space-y-3 overflow-y-auto bg-[#06080D]/90 p-4 font-mono text-xs leading-relaxed">
          {history.map((entry) => (
            <div key={entry.id}>
              {entry.command && (
                <div className="text-ink-muted">
                  <span className="text-electric">$</span> {entry.command}
                </div>
              )}
              {entry.lines.map((line, i) => (
                <div
                  key={i}
                  className={
                    entry.tone === 'electric'
                      ? 'text-electric'
                      : entry.tone === 'warm'
                        ? 'text-warm'
                        : entry.tone === 'error'
                          ? 'text-signal-error'
                          : 'text-ink-secondary'
                  }
                >
                  {line}
                </div>
              ))}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/[0.08] bg-[#070A10] px-4 py-3 font-mono text-xs"
        >
          <span className="text-electric">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help | projects | hire"
            className="flex-1 bg-transparent text-ink-primary placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="submit"
            className="rounded border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-ink-secondary hover:border-electric/40 hover:text-electric"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
