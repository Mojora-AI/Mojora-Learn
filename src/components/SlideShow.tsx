import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize, Sun, Moon, X } from "lucide-react";
import { slides } from "@/lib/slides-registry";

function useScale(viewport: React.RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const update = () => {
      const { clientWidth: w, clientHeight: h } = el;
      setScale(Math.min(w / 1920, h / 1080));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewport]);
  return scale;
}

export function SlideShow() {
  const [mounted, setMounted] = useState(false);
  const [index, setIndex] = useState(0);
  const [grid, setGrid] = useState(false);
  const [dark, setDark] = useState(true);
  const viewportRef = useRef<HTMLDivElement>(null);
  const scale = useScale(viewportRef);

  useEffect(() => { setMounted(true); }, []);


  // theme class on html
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
  }, [dark]);

  const go = (n: number) => setIndex((i) => Math.max(0, Math.min(slides.length - 1, n)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(index + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(index - 1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(slides.length - 1);
      else if (e.key.toLowerCase() === "g") setGrid((g) => !g);
      else if (e.key === "Escape") setGrid(false);
      else if (e.key.toLowerCase() === "f") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  const current = slides[index];
  const Comp = current.Component;

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-foreground">


      <TopBar
        index={index}
        total={slides.length}
        section={current.section}
        title={current.title}
        onGrid={() => setGrid(true)}
        dark={dark}
        toggleDark={() => setDark((d) => !d)}
        onFullscreen={() => document.documentElement.requestFullscreen?.()}
      />

      <div ref={viewportRef} className="slide-viewport flex-1">
        <div className="slide-wrapper" style={{ transform: `translate(-50%, -50%) scale(${scale})`, left: "50%", top: "50%", marginLeft: 0, marginTop: 0, transformOrigin: "center center" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="slide-content"
            >
              <Comp />
            </motion.div>
          </AnimatePresence>
        </div>

        <NavControls
          index={index}
          total={slides.length}
          onPrev={() => go(index - 1)}
          onNext={() => go(index + 1)}
        />
      </div>

      {grid && (
        <GridOverview
          current={index}
          onPick={(i) => { setIndex(i); setGrid(false); }}
          onClose={() => setGrid(false)}
        />
      )}
    </div>
  );
}

function TopBar(props: {
  index: number; total: number; section: string; title: string;
  onGrid: () => void; dark: boolean; toggleDark: () => void; onFullscreen: () => void;
}) {
  const pct = ((props.index + 1) / props.total) * 100;
  return (
    <header className="relative z-20 border-b gold-border bg-background/80 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <Logo />
          <div className="hidden md:flex items-center gap-3 pl-4 border-l border-border">
            <span className="text-[11px] tracking-[0.3em] uppercase text-[var(--gold)]">{props.section}</span>
            <span className="text-sm text-muted-foreground">{props.title}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <IconBtn label="Grid (G)" onClick={props.onGrid}><LayoutGrid className="w-4 h-4" /></IconBtn>
          <IconBtn label="Fullscreen (F)" onClick={props.onFullscreen}><Maximize className="w-4 h-4" /></IconBtn>
          <IconBtn label="Theme" onClick={props.toggleDark}>
            {props.dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </IconBtn>
          <div className="ml-3 text-xs tabular-nums text-muted-foreground">
            {props.index + 1} <span className="text-[var(--gold)]">/</span> {props.total}
          </div>
        </div>
      </div>
      <div className="h-[2px] bg-border/40">
        <motion.div
          className="h-full"
          style={{ background: "linear-gradient(90deg, var(--gold-deep), var(--gold), var(--gold-soft))" }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </header>
  );
}

function IconBtn({ children, onClick, label }: { children: ReactNode; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className="p-2 rounded-md text-muted-foreground hover:text-[var(--gold)] hover:bg-secondary/60 transition"
    >
      {children}
    </button>
  );
}

import mojoraLogo from "@/assets/mojora-learn.svg";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src={mojoraLogo}
        alt="Mojora AI"
        className="w-9 h-9 rounded-md object-cover"
      />
      <div className="leading-none">
        <div className="font-display text-base font-semibold tracking-wide">Mojora<span className="text-[var(--gold)]"> Learn</span></div>
        <div className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground mt-0.5">NextGen Lehrdemo</div>
      </div>
    </div>
  );
}

function NavControls({ index, total, onPrev, onNext }: { index: number; total: number; onPrev: () => void; onNext: () => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-3">
      <button
        onClick={onPrev}
        disabled={index === 0}
        className="pointer-events-auto glass rounded-full px-3 py-2.5 hover:text-[var(--gold)] disabled:opacity-30 disabled:cursor-not-allowed transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div className="pointer-events-auto glass rounded-full px-4 py-2 text-xs tabular-nums">
        {index + 1} / {total}
      </div>
      <button
        onClick={onNext}
        disabled={index === total - 1}
        className="pointer-events-auto glass rounded-full px-3 py-2.5 hover:text-[var(--gold)] disabled:opacity-30 disabled:cursor-not-allowed transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

function GridOverview({ current, onPick, onClose }: { current: number; onPick: (i: number) => void; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl overflow-y-auto"
    >
      <div className="sticky top-0 flex items-center justify-between px-8 py-5 border-b gold-border bg-background/80 backdrop-blur">
        <div>
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--gold)]">Übersicht</div>
          <div className="font-display text-2xl">Alle Folien</div>
        </div>
        <button onClick={onClose} className="p-2 rounded-md hover:text-[var(--gold)]">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="px-8 py-8 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {slides.map((s, i) => {
          const Comp = s.Component;
          return (
            <div
              key={s.id}
              onClick={() => onPick(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(i)}
              className="group text-left cursor-pointer"
            >
              <div className={`relative aspect-video overflow-hidden rounded-lg border ${i === current ? "border-[var(--gold)]" : "gold-border"} bg-card`}>
                <div style={{ transform: "scale(0.18)", transformOrigin: "top left", width: 1920, height: 1080, pointerEvents: "none" }}>
                  <div className="slide-content"><Comp /></div>
                </div>
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-background/80 text-[10px] tabular-nums">
                  {i + 1}
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[10px] tracking-[0.25em] uppercase text-[var(--gold)]">{s.section}</span>
              </div>
              <div className="text-sm text-foreground group-hover:text-[var(--gold)] transition">{s.title}</div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
