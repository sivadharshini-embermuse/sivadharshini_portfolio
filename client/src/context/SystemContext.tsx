import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { setSoundEnabled } from '../services/sound';
import type { DataSource, LayerId, ProjectItem } from '../types/portfolio';

export interface HudTelemetry {
  layer: LayerId;
  statusCode: number | null;
  statusText: string;
  latencyMs: number | null;
  source: DataSource;
  endpoint: string;
  requestCount: number;
}

interface SystemContextValue {
  hud: HudTelemetry;
  updateHud: (partial: Partial<HudTelemetry>) => void;
  recordResponse: (payload: {
    statusCode: number;
    statusText: string;
    latencyMs: number;
    source: DataSource;
    endpoint: string;
  }) => void;
  requestLaunched: boolean;
  launchRequest: () => void;
  scrollProgress: number;
  setScrollProgress: (value: number) => void;
  recruiterMode: boolean;
  toggleRecruiterMode: () => void;
  setRecruiterMode: (value: boolean) => void;
  terminalOpen: boolean;
  toggleTerminal: () => void;
  setTerminalOpen: (value: boolean) => void;
  soundOn: boolean;
  toggleSound: () => void;
  activeProject: ProjectItem | null;
  setActiveProject: (project: ProjectItem | null) => void;
  webglFailed: boolean;
  setWebglFailed: (failed: boolean) => void;
  scrollToLayer: (layer: LayerId) => void;
}

const SystemContext = createContext<SystemContextValue | null>(null);

export const LAYER_META: Record<LayerId, { index: string; label: string; anchor: string }> = {
  browser: { index: '01', label: 'BROWSER', anchor: 'layer-browser' },
  frontend: { index: '02', label: 'FRONTEND', anchor: 'layer-frontend' },
  gateway: { index: '03', label: 'API_GATEWAY', anchor: 'layer-gateway' },
  services: { index: '04', label: 'SERVICES', anchor: 'layer-services' },
  database: { index: '05', label: 'DATABASE', anchor: 'layer-database' },
  response: { index: '06', label: '200_OK', anchor: 'layer-response' },
};

export function SystemProvider({ children }: { children: React.ReactNode }) {
  const [hud, setHud] = useState<HudTelemetry>({
    layer: 'browser',
    statusCode: null,
    statusText: 'IDLE',
    latencyMs: null,
    source: 'live',
    endpoint: '/api/profile',
    requestCount: 0,
  });

  const [requestLaunched, setRequestLaunched] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const updateHud = useCallback((partial: Partial<HudTelemetry>) => {
    setHud((prev) => ({ ...prev, ...partial }));
  }, []);

  const recordResponse = useCallback(
    (payload: {
      statusCode: number;
      statusText: string;
      latencyMs: number;
      source: DataSource;
      endpoint: string;
    }) => {
      setHud((prev) => ({
        ...prev,
        ...payload,
        requestCount: prev.requestCount + 1,
      }));
    },
    []
  );

  const launchRequest = useCallback(() => {
    setRequestLaunched(true);
  }, []);

  const toggleRecruiterMode = useCallback(() => {
    setRecruiterMode((prev) => !prev);
  }, []);

  const toggleTerminal = useCallback(() => {
    setTerminalOpen((prev) => !prev);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  }, []);

  const scrollToLayer = useCallback((layer: LayerId) => {
    setRecruiterMode(false);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(LAYER_META[layer].anchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  // Global keyboard shortcuts: "~" / "`" toggles terminal, Escape closes overlays
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((event.key === '`' || event.key === '~') && !isTypingField) {
        event.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (event.key === 'Escape') {
        if (terminalOpen) setTerminalOpen(false);
        else if (activeProject) setActiveProject(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalOpen, activeProject]);

  const value = useMemo<SystemContextValue>(
    () => ({
      hud,
      updateHud,
      recordResponse,
      requestLaunched,
      launchRequest,
      scrollProgress,
      setScrollProgress,
      recruiterMode,
      toggleRecruiterMode,
      setRecruiterMode,
      terminalOpen,
      toggleTerminal,
      setTerminalOpen,
      soundOn,
      toggleSound,
      activeProject,
      setActiveProject,
      webglFailed,
      setWebglFailed,
      scrollToLayer,
    }),
    [
      hud,
      updateHud,
      recordResponse,
      requestLaunched,
      launchRequest,
      scrollProgress,
      recruiterMode,
      toggleRecruiterMode,
      terminalOpen,
      toggleTerminal,
      soundOn,
      toggleSound,
      activeProject,
      webglFailed,
      scrollToLayer,
    ]
  );

  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}

export function useSystem(): SystemContextValue {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error('useSystem must be used inside SystemProvider');
  return ctx;
}
