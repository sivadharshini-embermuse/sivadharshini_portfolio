import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AmbientBackdrop2D } from './components/fallbacks/AmbientBackdrop2D';
import { ApiGatewaySection } from './components/layers/ApiGatewaySection';
import { BrowserHero } from './components/layers/BrowserHero';
import { DatabaseSection } from './components/layers/DatabaseSection';
import { FrontendPanels } from './components/layers/FrontendPanels';
import { ResponseContact } from './components/layers/ResponseContact';
import { ServicesSection } from './components/layers/ServicesSection';
import { CaseStudyDrawer } from './components/overlays/CaseStudyDrawer';
import { RecruiterMode } from './components/overlays/RecruiterMode';
import { TerminalDrawer } from './components/overlays/TerminalDrawer';
import { CustomCursor } from './components/ui/CustomCursor';
import { FilmGrain } from './components/ui/FilmGrain';
import { LayerRail } from './components/ui/LayerRail';
import { SkipLink } from './components/ui/SkipLink';
import { SystemHUD } from './components/ui/SystemHUD';
import { useSystem } from './context/SystemContext';
import { useDeviceProfile } from './hooks/useDeviceProfile';
import { usePortfolioData } from './hooks/usePortfolioData';
import type { LayerId } from './types/portfolio';

gsap.registerPlugin(ScrollTrigger);

const ExperienceCanvas = lazy(() => import('./three/ExperienceCanvas'));

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const LAYER_ORDER: Array<{ id: LayerId; elId: string }> = [
  { id: 'browser', elId: 'layer-browser' },
  { id: 'frontend', elId: 'layer-frontend' },
  { id: 'gateway', elId: 'layer-gateway' },
  { id: 'services', elId: 'layer-services' },
  { id: 'database', elId: 'layer-database' },
  { id: 'response', elId: 'layer-response' },
];

export default function App() {
  const { isMobile, prefersReducedMotion, supportsWebGL } = useDeviceProfile();
  const {
    requestLaunched,
    recruiterMode,
    activeProject,
    setActiveProject,
    webglFailed,
    setWebglFailed,
    updateHud,
  } = useSystem();
  const { profile, skills, projects, experience, sendProfileRequest, fetchSkillDetail } =
    usePortfolioData();

  const scrollProgressRef = useRef(0);
  const [backdropProgress, setBackdropProgress] = useState(0);

  const use3D =
    !recruiterMode && !isMobile && !prefersReducedMotion && supportsWebGL && !webglFailed;

  // Smooth scrolling (Lenis) + GSAP ScrollTrigger layer telemetry
  useEffect(() => {
    if (recruiterMode) return;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReducedMotion && !isMobile) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      });
      lenis.on('scroll', () => ScrollTrigger.update());
      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = p;
      setBackdropProgress(p);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    const triggers = LAYER_ORDER.map(({ id, elId }) => {
      const el = document.getElementById(elId);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => updateHud({ layer: id }),
        onEnterBack: () => updateHud({ layer: id }),
      });
    });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      triggers.forEach((t) => t?.kill());
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
    };
  }, [recruiterMode, prefersReducedMotion, isMobile, updateHud]);

  const handleSelectProjectById = (projectId: string) => {
    const found = projects.find((item) => item.id === projectId);
    if (found) setActiveProject(found);
  };

  return (
    <div className="relative min-h-screen w-full bg-void text-ink-primary">
      <SkipLink />
      <FilmGrain />
      <CustomCursor />
      <SystemHUD />

      {recruiterMode ? (
        <RecruiterMode
          profile={profile}
          skills={skills}
          projects={projects}
          experience={experience}
        />
      ) : (
        <>
          {use3D ? (
            <WebGLErrorBoundary onError={() => setWebglFailed(true)}>
              <Suspense fallback={<AmbientBackdrop2D progress={backdropProgress} />}>
                <ExperienceCanvas
                  displayName={profile.displayName}
                  scrollProgressRef={scrollProgressRef}
                  launched={requestLaunched}
                  onContextLost={() => setWebglFailed(true)}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <AmbientBackdrop2D progress={backdropProgress} />
          )}

          <LayerRail />

          <main className="relative z-10">
            <BrowserHero
              profile={profile}
              onSendRequest={sendProfileRequest}
              isFallbackView={!use3D}
            />
            <FrontendPanels profile={profile} />
            <ApiGatewaySection
              skills={skills}
              onFetchSkill={fetchSkillDetail}
              onSelectProjectById={handleSelectProjectById}
            />
            <ServicesSection
              projects={projects}
              onOpenProject={(project) => setActiveProject(project)}
            />
            <DatabaseSection experience={experience} />
            <ResponseContact profile={profile} />
          </main>
        </>
      )}

      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <TerminalDrawer
        profile={profile}
        projects={projects}
        onOpenProject={(project) => setActiveProject(project)}
      />
    </div>
  );
}
