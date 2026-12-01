import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { PageLoader } from './components/PageLoader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { Triage } from './components/Triage';
import { Services } from './components/Services';
import { Ballpark } from './components/Ballpark';
import { Area } from './components/Area';
import { Process } from './components/Process';
import { Proof } from './components/Proof';
import { Voices } from './components/Voices';
import { Plan } from './components/Plan';
import { Faq } from './components/Faq';
import { AfterHours } from './components/AfterHours';
import { Footer } from './components/Footer';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [wipePhase, setWipePhase] = useState<'idle' | 'in' | 'out'>('idle');
  const wipeTimerRef = useRef<number[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    let raf = 0;
    const onRaf = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(onRaf);
    };
    raf = requestAnimationFrame(onRaf);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const clearWipeTimers = () => {
    for (const id of wipeTimerRef.current) {
      window.clearTimeout(id);
    }
    wipeTimerRef.current = [];
  };

  const handleNavigate = useCallback((href: string) => {
    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      targetEl.scrollIntoView({ behavior: 'auto' });
      return;
    }

    clearWipeTimers();
    setWipePhase('in');

    const t1 = window.setTimeout(() => {
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(top, { immediate: true });
      } else {
        window.scrollTo(0, top);
      }
      setWipePhase('out');

      const t2 = window.setTimeout(() => {
        setWipePhase('idle');
      }, 650);
      wipeTimerRef.current.push(t2);
    }, 550);

    wipeTimerRef.current.push(t1);
  }, []);

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleLoaderComplete = useCallback(() => {
    // Loader sets html.ml-ready; nothing extra needed
  }, []);

  return (
    <>
      <PageLoader onComplete={handleLoaderComplete} />

      <div
        className={`mlld-wipe ${
          wipePhase === 'in' ? 'is-in' : wipePhase === 'out' ? 'is-out' : ''
        }`}
        aria-hidden="true"
      />

      <a href="#main-content" className="visually-hidden">
        Skip to main content
      </a>

      <Header onNavigate={handleNavigate} />

      <main id="main-content">
        <Hero onNavigate={handleNavigate} />
        <Ticker />
        <Triage onNavigate={handleNavigate} />
        <Services />
        <Ballpark />
        <Area />
        <Process />
        <Proof />
        <Voices />
        <Plan />
        <Faq />
        <AfterHours />
      </main>

      <Footer onNavigate={handleNavigate} onScrollTop={handleScrollTop} />
    </>
  );
}

export default App;
