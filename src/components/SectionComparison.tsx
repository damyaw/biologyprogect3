import { useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal, Sparkles, Moon } from 'lucide-react';
import { COMPARISON_DIMENSIONS } from '../data/scienceData';

export function SectionComparison() {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [activeDimId, setActiveDimId] = useState<string>('awareness');

  const activeDim =
    COMPARISON_DIMENSIONS.find((d) => d.id === activeDimId) ??
    COMPARISON_DIMENSIONS[0];

  return (
    <section
      id="comparison"
      className="relative px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      style={{
        background:
          'linear-gradient(180deg, #FFF8F5 0%, #FCEBF1 52%, #FFF8F5 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <span className="editorial-label">
              Section D — Two Sides of the Threshold
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.8rem)] font-light leading-[0.98] text-[#493747]">
              Sleep Paralysis{' '}
              <span className="italic font-normal text-[#8E6F88]">vs.</span>{' '}
              Lucid Dreaming
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#5C4659]">
              Drag the divider below to slide between two extraordinary hybrid
              states rooted in REM sleep. Similar biology—very different lived
              experiences.
            </p>
          </div>
        </motion.div>

        {/* Interactive Split Comparison Slider */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mt-12 h-[390px] w-full overflow-hidden rounded-[2.4rem] border border-[#C9A9BC]/50 shadow-[0_28px_68px_-30px_rgba(73,55,71,0.22)] select-none sm:h-[420px]"
        >
          {/* Underlying right layer: Lucid Dreaming */}
          <div
            className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12"
            style={{
              background:
                'linear-gradient(135deg, #E9E0F5 0%, #D9CBEF 50%, #F8DCE8 100%)',
            }}
          >
            <div className="flex justify-end">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F5]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#493747]">
                <Sparkles className="h-3.5 w-3.5 text-[#7A6496]" />
                <span>Lucid Dreaming</span>
              </span>
            </div>

            <div className="ml-auto max-w-md text-right">
              <p className="font-serif text-4xl font-light italic leading-none text-[#493747] sm:text-5xl">
                Fluid Mind, Open Sky
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#493747]/90">
                Waking-like self-awareness unfolds inside an active REM dream.
                Frequently curious or empowering, with freedom to move inside
                the dream world—and occasional partial control.
              </p>
              <div className="mt-5 flex justify-end gap-2 text-[11px] font-semibold text-[#6B528A]">
                <span className="rounded-full bg-[#FFF8F5]/75 px-3 py-1">
                  REM-Linked
                </span>
                <span className="rounded-full bg-[#FFF8F5]/75 px-3 py-1">
                  High Awareness
                </span>
                <span className="rounded-full bg-[#FFF8F5]/75 px-3 py-1">
                  Often Positive
                </span>
              </div>
            </div>
          </div>

          {/* Clipped left layer: Sleep Paralysis */}
          <div
            className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12"
            style={{
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              background:
                'linear-gradient(135deg, #F3C9D9 0%, #E7BDCE 48%, #FCEBF1 100%)',
            }}
          >
            <div className="flex justify-start">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#493747] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFF8F5]">
                <Moon className="h-3.5 w-3.5 text-[#F8DCE8]" />
                <span>Sleep Paralysis</span>
              </span>
            </div>

            <div className="max-w-md text-left">
              <p className="font-serif text-4xl font-light italic leading-none text-[#493747] sm:text-5xl">
                Awake Mind, Paused Body
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#493747]/90">
                Conscious awareness meets lingering REM muscle atonia. Often
                distressing or frightening, with temporary inability to move or
                speak and vivid hypnagogic or hypnopompic hallucinations.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold text-[#493747]">
                <span className="rounded-full bg-[#FFF8F5]/78 px-3 py-1">
                  REM-Linked
                </span>
                <span className="rounded-full bg-[#FFF8F5]/78 px-3 py-1">
                  High Awareness
                </span>
                <span className="rounded-full bg-[#FFF8F5]/78 px-3 py-1">
                  Often Fearful
                </span>
              </div>
            </div>
          </div>

          {/* Divider line & glowing handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#493747]/70"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A9BC] bg-[#FFF8F5] text-[#493747] shadow-lg">
              <MoveHorizontal className="h-5 w-5" strokeWidth={1.6} />
            </div>
          </div>

          {/* Accessible invisible range input covering the whole slider */}
          <input
            type="range"
            min={10}
            max={90}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Slide to compare Sleep Paralysis and Lucid Dreaming"
            className="dream-range absolute inset-0 z-30 h-full w-full opacity-0"
          />
        </motion.div>

        <div className="mt-3 flex items-center justify-between px-2 text-[11px] font-medium text-[#7F677B]">
          <span>← Drag left for Lucid Dreaming</span>
          <span>Drag right for Sleep Paralysis →</span>
        </div>

        {/* Interactive 5-Dimension Comparative Breakdown */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Dimension selector pills */}
          <div className="flex flex-row flex-wrap gap-2 lg:col-span-4 lg:flex-col">
            {COMPARISON_DIMENSIONS.map((dim) => {
              const isActive = dim.id === activeDimId;
              return (
                <button
                  key={dim.id}
                  type="button"
                  onClick={() => setActiveDimId(dim.id)}
                  className={`flex items-center justify-between rounded-2xl px-5 py-4 text-left transition-all ${
                    isActive
                      ? 'bg-[#493747] text-[#FFF8F5] shadow-md'
                      : 'border border-[#C9A9BC]/40 bg-[#FFF8F5]/75 text-[#493747] hover:bg-[#FCEBF1]'
                  }`}
                >
                  <span className="font-serif text-xl font-medium">
                    {dim.label}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? 'bg-[#F8DCE8]' : 'bg-[#C9A9BC]/65'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Side-by-side detail panel */}
          <motion.div
            key={activeDim.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="glass-cream flex flex-col justify-between rounded-[2rem] p-7 sm:p-9 lg:col-span-8"
          >
            <div>
              <span className="editorial-label">Comparing Dimension</span>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#493747] sm:text-4xl">
                {activeDim.label}
              </h3>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Sleep Paralysis column */}
                <div className="rounded-2xl bg-[#FCEBF1]/80 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#493747]">
                      Sleep Paralysis
                    </span>
                    <Moon className="h-4 w-4 text-[#8E6F88]" />
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#FFF8F5]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${activeDim.paralysisLevel}%` }}
                      transition={{ duration: 0.55 }}
                      className="h-full rounded-full bg-[#B9829D]"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C4659]">
                    {activeDim.paralysis}
                  </p>
                </div>

                {/* Lucid Dreaming column */}
                <div className="rounded-2xl bg-[#E9E0F5]/80 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#493747]">
                      Lucid Dreaming
                    </span>
                    <Sparkles className="h-4 w-4 text-[#7A6496]" />
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#FFF8F5]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${activeDim.lucidLevel}%` }}
                      transition={{ duration: 0.55 }}
                      className="h-full rounded-full bg-[#7A6496]"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C4659]">
                    {activeDim.lucid}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#C9A9BC]/35 bg-[#FFF8F5]/75 px-5 py-4 text-xs leading-relaxed text-[#5C4659]">
              <strong className="font-semibold text-[#493747]">
                Shared insight:
              </strong>{' '}
              {activeDim.overlapNote}
              <span className="ml-2 text-[#8E6F88]">
                (Illustrative qualitative bars based on Ableidinger &amp; Holzinger, 2023)
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
