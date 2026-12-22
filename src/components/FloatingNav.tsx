import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Menu, X } from 'lucide-react';

export interface NavSection {
  id: string;
  label: string;
  shortLabel: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'hero', label: 'Prologue', shortLabel: 'Intro' },
  { id: 'sleep', label: 'Understanding Sleep', shortLabel: 'Sleep' },
  { id: 'paralysis', label: 'Sleep Paralysis', shortLabel: 'Paralysis' },
  { id: 'lucid', label: 'Lucid Dreaming', shortLabel: 'Lucid' },
  { id: 'comparison', label: 'Comparison', shortLabel: 'Compare' },
  { id: 'research', label: 'Research Findings', shortLabel: 'Research' },
  { id: 'quiz', label: 'Knowledge Quiz', shortLabel: 'Quiz' },
];

export function FloatingNav() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [visitedIds, setVisitedIds] = useState<string[]>(['hero']);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);

      const viewportMid = window.innerHeight * 0.38;
      let current = 'hero';
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
      setVisitedIds((prev) => (prev.includes(current) ? prev : [...prev, current]));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const percent = Math.round(progress * 100);
  const activeIndex = NAV_SECTIONS.findIndex((s) => s.id === activeId);

  return (
    <>
      {/* Subtle top exploration progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#F8DCE8]/60 backdrop-blur-sm">
        <motion.div
          className="h-full origin-left bg-[#7A6496]"
          style={{ scaleX: progress }}
          transition={{ duration: 0.12 }}
        />
      </div>

      {/* Desktop floating editorial pill nav */}
      <header className="fixed top-5 left-1/2 z-40 hidden -translate-x-1/2 lg:block">
        <nav
          aria-label="Exhibition sections"
          className="glass-cream flex items-center gap-1 rounded-full px-3 py-2"
        >
          <button
            type="button"
            onClick={() => jumpTo('hero')}
            className="mr-2 flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[#493747] transition-colors hover:bg-[#FCEBF1]"
            aria-label="Back to top"
          >
            <Moon className="h-3.5 w-3.5 text-[#7A6496]" strokeWidth={1.6} />
            <span className="font-serif text-sm font-medium italic tracking-wide">
              Between Worlds
            </span>
          </button>

          <span className="h-4 w-px bg-[#C9A9BC]/45" aria-hidden="true" />

          {NAV_SECTIONS.slice(1).map((section) => {
            const isActive = activeId === section.id;
            const isVisited = visitedIds.includes(section.id);
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => jumpTo(section.id)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#FFF8F5]'
                    : 'text-[#493747]/80 hover:bg-[#FCEBF1] hover:text-[#493747]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-active"
                    className="absolute inset-0 z-0 rounded-full bg-[#493747]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {section.shortLabel}
                  {!isActive && isVisited && (
                    <span
                      className="h-1 w-1 rounded-full bg-[#C9A9BC]"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </button>
            );
          })}

          <span className="mx-1.5 h-4 w-px bg-[#C9A9BC]/45" aria-hidden="true" />

          <div
            className="flex items-center gap-1.5 pr-2 text-[11px] font-semibold tracking-wider text-[#644E61]"
            title="Exhibition exploration progress"
          >
            <span className="tabular-nums">{percent}%</span>
          </div>
        </nav>
      </header>

      {/* Mobile floating compact header */}
      <header className="fixed top-4 right-4 left-4 z-40 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => jumpTo('hero')}
          className="glass-cream flex items-center gap-2 rounded-full px-4 py-2 text-[#493747]"
        >
          <Moon className="h-3.5 w-3.5 text-[#7A6496]" strokeWidth={1.7} />
          <span className="font-serif text-base font-medium italic">
            Between Two Worlds
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="glass-cream flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-[#493747]"
        >
          <span className="tabular-nums text-[#644E61]">{percent}%</span>
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.7} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.7} />
          )}
        </button>
      </header>

      {/* Mobile drawer menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-cream fixed top-16 right-4 left-4 z-40 rounded-3xl p-4 lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#C9A9BC]/35 pb-2.5">
              <span className="editorial-label">Chapters</span>
              <span className="text-xs font-medium text-[#644E61]">
                {activeIndex + 1} / {NAV_SECTIONS.length}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1">
              {NAV_SECTIONS.map((sec, idx) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpTo(sec.id)}
                    className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                      isActive
                        ? 'bg-[#493747] text-[#FFF8F5]'
                        : 'text-[#493747] hover:bg-[#FCEBF1]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-serif text-base italic ${
                          isActive ? 'text-[#F8DCE8]' : 'text-[#8D6F89]'
                        }`}
                      >
                        0{idx}
                      </span>
                      <span className="font-medium">{sec.label}</span>
                    </span>
                    {visitedIds.includes(sec.id) && !isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C9A9BC]" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle right-side chapter rail on desktop */}
      <aside
        aria-label="Chapter progress indicator"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              className="group flex items-center gap-2.5 py-0.5"
              aria-label={`Jump to ${sec.label}`}
            >
              <span
                className={`text-[10px] font-semibold tracking-[0.16em] uppercase transition-all ${
                  isActive
                    ? 'translate-x-0 text-[#493747] opacity-100'
                    : 'translate-x-1 text-[#7F677B] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {sec.shortLabel}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? 'h-6 w-1.5 bg-[#493747]'
                    : 'h-1.5 w-1.5 bg-[#C9A9BC] group-hover:bg-[#7A6496]'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
