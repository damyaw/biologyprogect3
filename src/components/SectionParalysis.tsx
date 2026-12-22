import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Wind, Orbit, Info, ShieldCheck } from 'lucide-react';
import { PARALYSIS_HOTSPOTS, type ParalysisHotspot } from '../data/scienceData';

function HotspotIcon({ id }: { id: ParalysisHotspot['id'] }) {
  if (id === 'intruder') return <Eye className="h-4 w-4" strokeWidth={1.7} />;
  if (id === 'incubus') return <Wind className="h-4 w-4" strokeWidth={1.7} />;
  return <Orbit className="h-4 w-4" strokeWidth={1.7} />;
}

export function SectionParalysis() {
  const [selectedId, setSelectedId] = useState<ParalysisHotspot['id']>('incubus');

  const activeSpot = useMemo(
    () =>
      PARALYSIS_HOTSPOTS.find((h) => h.id === selectedId) ??
      PARALYSIS_HOTSPOTS[0],
    [selectedId],
  );

  return (
    <section
      id="paralysis"
      className="relative overflow-hidden px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,248,245,0.94) 0%, rgba(248,220,232,0.58) 50%, rgba(233,224,245,0.55) 100%)',
      }}
    >
      {/* Oversized subtle watermark serif typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -left-10 select-none font-serif text-[clamp(5rem,14vw,13rem)] font-light italic leading-none text-[#C9A9BC]/18"
      >
        Stillness
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered poetic-scientific intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="editorial-label">Section B — Sleep Paralysis</span>
          <h2 className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,4.9rem)] font-light leading-[0.98] text-[#493747]">
            Awake in Mind,{' '}
            <span className="italic font-normal text-[#6B4E6B]">Paused</span> in
            Body
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#5C4659]">
            Sleep paralysis occurs when the brain’s normal REM-sleep safety
            lock—called <strong className="font-semibold text-[#493747]">muscle atonia</strong>—lingers
            briefly while conscious awareness wakes up. It feels vivid and
            startling, yet it is a temporary, well-documented overlap between
            sleep and wakefulness.
          </p>
        </motion.div>

        {/* Three calm explanatory pillars explaining the mechanism */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Why It Happens',
              text: 'REM sleep combines active dreaming with temporary paralysis of voluntary muscles. If awareness switches on before atonia switches off, the sleeper enters a brief hybrid state.',
            },
            {
              num: '02',
              title: 'Why You Cannot Move',
              text: 'Signals for movement are temporarily blocked during REM atonia so people do not physically act out dreams. Speech and limb motion pause until the REM state fully ends.',
            },
            {
              num: '03',
              title: 'Why Hallucinations Occur',
              text: 'While eyes may open inside the real bedroom, dream imagery, threat-detection circuits, and sensory cues can bleed across the boundary—creating lifelike internal perceptions.',
            },
          ].map((card, i) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: i * 0.08 }}
              className="rounded-3xl border border-[#C9A9BC]/40 bg-[#FFF8F5]/68 p-6 backdrop-blur-sm"
            >
              <span className="font-serif text-2xl italic text-[#8E6F88]">
                {card.num}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#493747]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4659]">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Main Interactive Human Silhouette + Scientific Panel */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Artistic Body Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="glass-cream relative rounded-[2.4rem] p-6 sm:p-8 lg:col-span-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="editorial-label">Interactive Body Map</span>
              <span className="text-xs text-[#644E61]">
                Tap a glowing node to explore
              </span>
            </div>

            <div className="relative mx-auto max-w-[440px]">
              <svg
                viewBox="0 0 440 460"
                className="w-full overflow-visible"
                role="img"
                aria-label="Interactive human figure illustration showing the three main scientific categories of sleep paralysis hallucinations"
              >
                <defs>
                  <radialGradient id="spAura" cx="50%" cy="46%" r="50%">
                    <stop offset="0%" stopColor="#E9E0F5" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#F8DCE8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#FFF8F5" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="bodyGrad" x1="20%" y1="0%" x2="80%" y2="100%">
                    <stop offset="0%" stopColor="#6D546A" />
                    <stop offset="60%" stopColor="#493747" />
                    <stop offset="100%" stopColor="#3B2B3A" />
                  </linearGradient>
                  <linearGradient id="driftRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C9A9BC" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#7A6496" stopOpacity="0.25" />
                  </linearGradient>
                </defs>

                {/* Serene ambient halo */}
                <circle cx="220" cy="220" r="196" fill="url(#spAura)" />

                {/* Floating spatial orientation rings (evokes vestibular sense calmly) */}
                <ellipse
                  cx="220"
                  cy="245"
                  rx="168"
                  ry="68"
                  fill="none"
                  stroke="url(#driftRing)"
                  strokeWidth="1.1"
                  strokeDasharray="4 6"
                  transform="rotate(-12 220 245)"
                />
                <ellipse
                  cx="220"
                  cy="245"
                  rx="140"
                  ry="180"
                  fill="none"
                  stroke="#C9A9BC"
                  strokeOpacity="0.28"
                  strokeWidth="0.9"
                />

                {/* Soft presence cloud shadow behind upper right for Intruder region */}
                <motion.ellipse
                  cx="260"
                  cy="126"
                  rx="76"
                  ry="54"
                  fill="#E9E0F5"
                  animate={{
                    opacity: selectedId === 'intruder' ? 0.85 : 0.25,
                    scale: selectedId === 'intruder' ? 1.06 : 0.96,
                  }}
                  transition={{ duration: 0.45 }}
                />

                {/* Graceful peaceful standing/floating human silhouette */}
                <g transform="translate(0, 8)">
                  {/* Head */}
                  <circle cx="220" cy="112" r="34" fill="url(#bodyGrad)" />
                  {/* Neck */}
                  <rect x="206" y="140" width="28" height="24" rx="10" fill="url(#bodyGrad)" />
                  {/* Torso & shoulders (calm artistic form) */}
                  <path
                    d="M 158 188 C 162 165, 190 156, 220 156 C 250 156, 278 165, 282 188 L 274 282 C 272 298, 258 310, 244 316 L 246 404 C 246 416, 234 422, 224 416 L 220 342 L 216 416 C 206 422, 194 416, 194 404 L 196 316 C 182 310, 168 298, 166 282 Z"
                    fill="url(#bodyGrad)"
                  />
                  {/* Draped serene arms */}
                  <path
                    d="M 164 178 C 142 192, 134 238, 144 284 C 148 294, 160 294, 162 282 C 158 242, 164 212, 174 198 Z"
                    fill="#584255"
                  />
                  <path
                    d="M 276 178 C 298 192, 306 238, 296 284 C 292 294, 280 294, 278 282 C 282 242, 276 212, 266 198 Z"
                    fill="#584255"
                  />

                  {/* Subtle anatomical highlight inside chest for Incubus */}
                  <motion.ellipse
                    cx="220"
                    cy="226"
                    rx="34"
                    ry="24"
                    fill="#F8DCE8"
                    animate={{
                      opacity: selectedId === 'incubus' ? 0.55 : 0.16,
                      rx: selectedId === 'incubus' ? [32, 38, 32] : 30,
                    }}
                    transition={{
                      duration: 3.6,
                      repeat: selectedId === 'incubus' ? Infinity : 0,
                      ease: 'easeInOut',
                    }}
                  />
                  {/* Subtle diaphragm arc */}
                  <path
                    d="M 188 250 Q 220 236 252 250"
                    fill="none"
                    stroke="#FCEBF1"
                    strokeWidth="1.4"
                    strokeOpacity="0.65"
                    strokeDasharray="3 4"
                  />
                  {/* Delicate glowing neural halo inside head */}
                  <motion.path
                    d="M 200 108 Q 220 90 240 108"
                    fill="none"
                    stroke="#F8DCE8"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    animate={{ opacity: [0.35, 0.9, 0.35] }}
                    transition={{ duration: 3.4, repeat: Infinity }}
                  />
                </g>

                {/* Interactive Hotspot Nodes */}
                {PARALYSIS_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === selectedId;
                  return (
                    <g
                      key={spot.id}
                      onClick={() => setSelectedId(spot.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(spot.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${spot.title}`}
                      className="cursor-pointer outline-none"
                    >
                      {/* Pulsing halo */}
                      <circle
                        cx={spot.position.x}
                        cy={spot.position.y}
                        r={isActive ? 26 : 19}
                        fill={isActive ? '#7A6496' : '#F3C9D9'}
                        fillOpacity={isActive ? 0.25 : 0.4}
                        className="animate-pulse-halo"
                      />
                      {/* Outer delicate ring */}
                      <circle
                        cx={spot.position.x}
                        cy={spot.position.y}
                        r={isActive ? 16 : 12}
                        fill={isActive ? '#493747' : '#FFF8F5'}
                        stroke={isActive ? '#F8DCE8' : '#7A6496'}
                        strokeWidth={isActive ? 2.5 : 1.6}
                      />
                      {/* Inner dot */}
                      <circle
                        cx={spot.position.x}
                        cy={spot.position.y}
                        r={isActive ? 5 : 4}
                        fill={isActive ? '#F8DCE8' : '#493747'}
                      />
                      {/* Floating label tag */}
                      <g
                        transform={`translate(${
                          spot.id === 'vestibular'
                            ? spot.position.x - 134
                            : spot.position.x + 22
                        }, ${spot.position.y - 11})`}
                      >
                        <rect
                          width="112"
                          height="24"
                          rx="12"
                          fill="#FFF8F5"
                          fillOpacity={isActive ? 0.96 : 0.82}
                          stroke={isActive ? '#493747' : '#C9A9BC'}
                          strokeWidth="1"
                        />
                        <text
                          x="56"
                          y="15.5"
                          textAnchor="middle"
                          className="fill-[#493747] text-[10px] font-semibold"
                        >
                          {spot.id === 'intruder'
                            ? 'Intruder'
                            : spot.id === 'incubus'
                              ? 'Incubus'
                              : 'Vestibular-Motor'}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom accessible tab selector mirroring the hotspots */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {PARALYSIS_HOTSPOTS.map((spot) => {
                const isActive = spot.id === selectedId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#493747] text-[#FFF8F5] shadow-md'
                        : 'border border-[#C9A9BC]/50 bg-[#FFF8F5]/80 text-[#493747] hover:bg-[#FCEBF1]'
                    }`}
                  >
                    <HotspotIcon id={spot.id} />
                    <span>
                      {spot.id === 'intruder'
                        ? 'Intruder'
                        : spot.id === 'incubus'
                          ? 'Incubus'
                          : 'Vestibular-Motor'}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Calm Scientific Explanation Panel */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpot.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.34 }}
                className="glass-rose rounded-[2.2rem] p-7 sm:p-10"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F5]/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6496]">
                  <HotspotIcon id={activeSpot.id} />
                  <span>{activeSpot.regionLabel}</span>
                </div>

                <h3 className="mt-5 font-serif text-4xl font-light leading-tight text-[#493747] sm:text-5xl">
                  {activeSpot.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#5C4659]">
                  {activeSpot.summary}
                </p>

                <div className="mt-7 space-y-5">
                  <div>
                    <p className="editorial-label">What People May Experience</p>
                    <ul className="mt-3 space-y-2.5">
                      {activeSpot.sensoryExperience.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#493747]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7A6496]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#C9A9BC]/40 bg-[#FFF8F5]/75 p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#493747]">
                      <Info className="h-4 w-4 text-[#7A6496]" />
                      <span>Scientific Mechanism</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C4659]">
                      {activeSpot.scientificMechanism}
                    </p>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-[#E9E0F5]/70 px-5 py-4 text-sm text-[#493747]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6B528A]" />
                    <p>{activeSpot.keyTakeaway}</p>
                  </div>
                </div>

                <p className="mt-6 text-xs text-[#7F677B]">
                  Note: Throughout history, different cultures explained these
                  sensations with folklore or supernatural stories. Modern sleep
                  science explains them as normal, harmless—if startling—REM
                  sleep physiology.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
