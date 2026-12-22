import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Moon,
  Sparkles,
  Clock,
  Cloud,
  Flame,
  Layers,
  X,
} from 'lucide-react';
import { DREAM_ELEMENTS, type DreamElement } from '../data/scienceData';

function ElementGlyph({ icon }: { icon: DreamElement['icon'] }) {
  switch (icon) {
    case 'moon':
      return <Moon className="h-5 w-5" strokeWidth={1.6} />;
    case 'mirror':
      return <Sparkles className="h-5 w-5" strokeWidth={1.6} />;
    case 'stairs':
      return <Layers className="h-5 w-5" strokeWidth={1.6} />;
    case 'clock':
      return <Clock className="h-5 w-5" strokeWidth={1.6} />;
    case 'cloud':
      return <Cloud className="h-5 w-5" strokeWidth={1.6} />;
    default:
      return <Flame className="h-5 w-5" strokeWidth={1.6} />;
  }
}

export function SectionLucidDream() {
  const [selectedId, setSelectedId] = useState<string>('definition');
  const [lucidMode, setLucidMode] = useState<boolean>(true);
  const [panelOpen, setPanelOpen] = useState<boolean>(true);

  const activeElement = useMemo(
    () => DREAM_ELEMENTS.find((e) => e.id === selectedId) ?? DREAM_ELEMENTS[0],
    [selectedId],
  );

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setPanelOpen(true);
  };

  return (
    <section
      id="lucid"
      className="relative overflow-hidden px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      style={{
        background: lucidMode
          ? 'radial-gradient(ellipse 90% 70% at 50% 15%, #E9E0F5 0%, #F8DCE8 46%, #FFF8F5 100%)'
          : 'radial-gradient(ellipse 90% 70% at 50% 25%, #D9CBE8 0%, #EED5E2 55%, #F8ECF2 100%)',
        transition: 'background 0.8s ease',
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Asymmetric header with interactive Lucidity Lens toggle */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="editorial-label">
              Section C — Interactive Dreamscape
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.9rem,5.8vw,5.2rem)] font-light leading-[0.96] text-[#493747]">
              Inside the{' '}
              <span className="italic font-normal text-[#6B528A]">Lucid</span>{' '}
              Dream
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5C4659]">
              Step into the dream exhibition. Click any glowing symbol floating
              across the lavender sky to uncover what science knows about
              becoming aware inside a dream—and why awareness does not always
              mean full control.
            </p>
          </div>

          {/* Interactive Non-Lucid vs Lucid atmosphere switch */}
          <div className="glass-cream inline-flex self-start rounded-full p-1.5 lg:self-end">
            <button
              type="button"
              onClick={() => setLucidMode(false)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                !lucidMode
                  ? 'bg-[#644E61] text-[#FFF8F5] shadow-sm'
                  : 'text-[#644E61] hover:text-[#493747]'
              }`}
            >
              Non-Lucid Fog
            </button>
            <button
              type="button"
              onClick={() => setLucidMode(true)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                lucidMode
                  ? 'bg-[#493747] text-[#FFF8F5] shadow-sm'
                  : 'text-[#644E61] hover:text-[#493747]'
              }`}
            >
              Lucid Clarity
            </button>
          </div>
        </motion.div>

        {/* Full-bleed dreamy interactive scene */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Expansive Art-Exhibition Dream Canvas */}
          <div
            className={`relative min-h-[500px] overflow-hidden rounded-[2.6rem] border border-[#C9A9BC]/50 shadow-[0_28px_72px_-32px_rgba(73,55,71,0.2)] transition-all duration-700 lg:col-span-8 sm:min-h-[560px]`}
            style={{
              background: lucidMode
                ? 'linear-gradient(160deg, #E9E0F5 0%, #FCEBF1 52%, #FFF8F5 100%)'
                : 'linear-gradient(160deg, #D5C5E2 0%, #E7CFDB 56%, #F1DFE8 100%)',
            }}
          >
            {/* Atmospheric cloud mist (softens when Non-Lucid Fog is active) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                lucidMode ? 'opacity-20' : 'opacity-70 backdrop-blur-[2px]'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 30% 40%, rgba(255,248,245,0.6), transparent 60%), radial-gradient(circle at 75% 65%, rgba(233,224,245,0.65), transparent 62%)',
              }}
            />

            {/* Illustrated dreamscape SVG backdrop with constellation tethers */}
            <svg
              viewBox="0 0 800 560"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Soft arching dream portals */}
              <circle
                cx="400"
                cy="290"
                r="235"
                fill="none"
                stroke="#C9A9BC"
                strokeOpacity={lucidMode ? '0.42' : '0.18'}
                strokeDasharray="3 8"
              />
              <circle
                cx="400"
                cy="290"
                r="165"
                fill="none"
                stroke="#7A6496"
                strokeOpacity={lucidMode ? '0.26' : '0.1'}
                strokeWidth="1"
              />

              {/* Delicate constellation lines connecting dream objects */}
              <motion.path
                d="M 400 112 L 144 268 L 224 425 L 400 330 L 568 425 L 640 257 L 400 112"
                fill="none"
                stroke="#7A6496"
                strokeWidth="1"
                strokeDasharray="4 6"
                animate={{ strokeOpacity: lucidMode ? 0.45 : 0.14 }}
                transition={{ duration: 0.6 }}
              />

              {/* Rolling pastel cloud horizon at bottom */}
              <path
                d="M -20 460 C 60 400, 150 410, 210 442 C 280 390, 390 385, 460 434 C 540 386, 650 398, 720 438 C 760 420, 810 435, 830 465 L 830 580 L -20 580 Z"
                fill="#FFF8F5"
                fillOpacity="0.68"
              />
              <path
                d="M -10 500 C 100 448, 220 460, 310 492 C 400 450, 520 448, 630 486 C 710 462, 780 472, 820 505 L 820 580 L -10 580 Z"
                fill="#FCEBF1"
                fillOpacity="0.72"
              />

              {/* Subtle floating sparkles */}
              {[
                [120, 90],
                [275, 140],
                [565, 120],
                [690, 165],
                [95, 390],
                [715, 370],
                [310, 240],
                [505, 225],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={idx % 2 === 0 ? 2.6 : 1.8}
                  fill="#7A6496"
                  fillOpacity={lucidMode ? 0.5 : 0.2}
                />
              ))}
            </svg>

            {/* Scene top badge explaining mode */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-6">
              <span className="rounded-full bg-[#FFF8F5]/75 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#493747] backdrop-blur-sm">
                {lucidMode
                  ? 'Lucid Mode: Metacognitive Clarity'
                  : 'Non-Lucid Mode: Unquestioned Dream Flow'}
              </span>
              <span className="text-xs font-medium text-[#5C4659]">
                {DREAM_ELEMENTS.findIndex((e) => e.id === selectedId) + 1} /{' '}
                {DREAM_ELEMENTS.length} elements
              </span>
            </div>

            {/* Clickable Floating Dream Elements */}
            <div className="absolute inset-0">
              {DREAM_ELEMENTS.map((el, index) => {
                const isSelected = el.id === selectedId;
                return (
                  <motion.button
                    key={el.id}
                    type="button"
                    onClick={() => handleSelect(el.id)}
                    style={{
                      left: `${el.xPercent}%`,
                      top: `${el.yPercent}%`,
                    }}
                    animate={{
                      y: [0, index % 2 === 0 ? -9 : 8, 0],
                    }}
                    transition={{
                      duration: 5.5 + index * 0.7,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 focus:outline-none`}
                    aria-label={`Explore ${el.label}: ${el.subtitle}`}
                  >
                    <span
                      className={`relative flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 sm:h-16 sm:w-16 ${
                        isSelected
                          ? 'border-[#FFF8F5] bg-[#493747] text-[#FFF8F5] shadow-[0_14px_38px_-10px_rgba(73,55,71,0.55)]'
                          : 'border-[#C9A9BC]/70 bg-[#FFF8F5]/82 text-[#493747] shadow-[0_12px_30px_-14px_rgba(73,55,71,0.28)] group-hover:bg-[#E9E0F5]'
                      }`}
                    >
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="animate-pulse-halo absolute inset-[-8px] rounded-full border border-[#7A6496]/55"
                        />
                      )}
                      <ElementGlyph icon={el.icon} />
                    </span>

                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm transition-colors ${
                        isSelected
                          ? 'bg-[#493747] text-[#FFF8F5]'
                          : 'bg-[#FFF8F5]/80 text-[#493747]'
                      }`}
                    >
                      {el.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Subtle bottom prompt */}
            <div className="pointer-events-none absolute right-6 bottom-5 left-6 flex items-center justify-center">
              <p className="rounded-full bg-[#FFF8F5]/75 px-4 py-1.5 text-center text-xs text-[#644E61] backdrop-blur-sm">
                {lucidMode
                  ? '“I realize I am dreaming.” Click each floating symbol to reveal the science.'
                  : 'In non-lucid sleep, impossible events feel ordinary. Switch to Lucid Clarity to compare.'}
              </p>
            </div>
          </div>

          {/* Right: Editorial Floating Insight Card */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <AnimatePresence mode="wait">
              {panelOpen ? (
                <motion.div
                  key={activeElement.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="glass-cream flex h-full flex-col justify-between rounded-[2.2rem] p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#E9E0F5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#493747]">
                        <ElementGlyph icon={activeElement.icon} />
                        <span>{activeElement.label}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setPanelOpen(false)}
                        aria-label="Hide explanation card"
                        className="rounded-full p-1.5 text-[#7F677B] transition-colors hover:bg-[#FCEBF1] hover:text-[#493747]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#7A6496]">
                      {activeElement.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl font-medium leading-tight text-[#493747]">
                      {activeElement.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#5C4659]">
                      {activeElement.body}
                    </p>

                    <div className="mt-6 rounded-2xl border border-[#C9A9BC]/40 bg-[#FCEBF1]/65 p-4 text-sm font-medium text-[#493747]">
                      {activeElement.highlight}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#C9A9BC]/35 pt-4">
                    <p className="text-[11px] text-[#7F677B]">
                      Source: {activeElement.factTag}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {DREAM_ELEMENTS.map((el) => (
                        <button
                          key={el.id}
                          type="button"
                          onClick={() => setSelectedId(el.id)}
                          className={`h-2 rounded-full transition-all ${
                            el.id === selectedId
                              ? 'w-7 bg-[#493747]'
                              : 'w-2 bg-[#C9A9BC]/70 hover:bg-[#7A6496]'
                          }`}
                          aria-label={`Select ${el.label}`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-cream flex h-full flex-col items-center justify-center rounded-[2.2rem] p-8 text-center"
                >
                  <Sparkles className="h-7 w-7 text-[#7A6496]" />
                  <p className="mt-3 font-serif text-2xl text-[#493747]">
                    Choose a Dream Symbol
                  </p>
                  <p className="mt-2 text-sm text-[#644E61]">
                    Click any floating emblem in the lavender sky to open its
                    scientific explanation.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPanelOpen(true)}
                    className="mt-5 rounded-full bg-[#493747] px-5 py-2 text-xs font-semibold text-[#FFF8F5]"
                  >
                    Reopen Current Card
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
