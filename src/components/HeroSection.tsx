import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles, Compass } from 'lucide-react';

interface HeroSectionProps {
  onExploreScience: () => void;
  onEnterDream: () => void;
}

export function HeroSection({ onExploreScience, onEnterDream }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const silhouetteY = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pt-28 pb-20 md:px-12 lg:px-16"
      style={{
        background:
          'radial-gradient(ellipse 85% 65% at 72% 24%, rgba(233, 224, 245, 0.82) 0%, rgba(248, 220, 232, 0.52) 48%, rgba(255, 248, 245, 0.96) 100%)',
      }}
    >
      {/* Floating translucent pastel cloud layers */}
      <div
        aria-hidden="true"
        className="animate-drift-cloud pointer-events-none absolute -bottom-16 -left-24 h-64 w-[520px] rounded-full bg-[#FCEBF1]/85 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-drift-cloud pointer-events-none absolute -bottom-20 right-[-6%] h-72 w-[560px] rounded-full bg-[#E9E0F5]/80 blur-3xl"
        style={{ animationDelay: '-13s' }}
      />

      <motion.div
        style={{ opacity: fadeOut }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10"
      >
        {/* Left editorial typography column */}
        <motion.div
          style={{ y: titleY }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#C9A9BC]/55 bg-[#FFF8F5]/75 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#7A6496]" />
            <span className="editorial-label">An Interactive Science Exhibition</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08 }}
            className="font-serif text-[clamp(3.3rem,7.2vw,6.8rem)] font-light leading-[0.94] tracking-[-0.02em] text-[#493747]"
          >
            BETWEEN
            <br />
            <span className="italic font-normal text-[#6B4E6B]">TWO</span>{' '}
            WORLDS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#5C4659] sm:text-lg"
          >
            Understanding the mysterious boundary between sleep and consciousness.
            Explore how the brain builds sleep, why temporary paralysis can meet
            waking awareness, and what peer-reviewed research really reveals about
            lucid dreaming.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreScience}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#493747] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FFF8F5] shadow-[0_14px_34px_-12px_rgba(73,55,71,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#372835]"
            >
              <Compass className="h-4 w-4 text-[#F8DCE8] transition-transform duration-300 group-hover:rotate-12" />
              <span>Explore the Science</span>
            </button>

            <button
              type="button"
              onClick={onEnterDream}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#493747]/35 bg-[#FFF8F5]/75 px-7 py-3.5 text-sm font-medium tracking-wide text-[#493747] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7A6496] hover:bg-[#E9E0F5]/80"
            >
              <Sparkles className="h-4 w-4 text-[#7A6496] transition-transform duration-300 group-hover:scale-110" />
              <span>Enter the Dream</span>
            </button>
          </motion.div>

          {/* Subtle source credit line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#C9A9BC]/40 pt-5 text-xs text-[#644E61]"
          >
            <span>Grounded in peer-reviewed research:</span>
            <span className="font-medium text-[#493747]">
              Ableidinger &amp; Holzinger (2023)
            </span>
            <span className="hidden text-[#C9A9BC] sm:inline">•</span>
            <span className="font-medium text-[#493747]">
              Carley &amp; Farabi (2016)
            </span>
          </motion.div>
        </motion.div>

        {/* Right artistic moon + sleeping silhouette with neural constellation */}
        <motion.div
          style={{ y: silhouetteY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.14 }}
          className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-6"
        >
          <div className="relative aspect-square w-full max-w-[520px]">
            {/* Outer delicate orbital rings */}
            <svg
              viewBox="0 0 520 520"
              className="h-full w-full overflow-visible"
              role="img"
              aria-label="Artistic illustration of a serene moon above a sleeping human silhouette containing subtle glowing brain wave constellations"
            >
              <defs>
                <radialGradient id="heroMoonGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF8F5" stopOpacity="1" />
                  <stop offset="48%" stopColor="#F8DCE8" stopOpacity="0.88" />
                  <stop offset="78%" stopColor="#E9E0F5" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#E9E0F5" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="moonDisc" x1="15%" y1="10%" x2="85%" y2="90%">
                  <stop offset="0%" stopColor="#FFF8F5" />
                  <stop offset="60%" stopColor="#FCEBF1" />
                  <stop offset="100%" stopColor="#E9E0F5" />
                </linearGradient>
                <linearGradient id="sleeperFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#624B61" />
                  <stop offset="55%" stopColor="#493747" />
                  <stop offset="100%" stopColor="#3B2B3A" />
                </linearGradient>
                <linearGradient id="dreamWave" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F8DCE8" stopOpacity="0" />
                  <stop offset="35%" stopColor="#F8DCE8" stopOpacity="0.95" />
                  <stop offset="70%" stopColor="#E9E0F5" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#E9E0F5" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="veilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E9E0F5" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#F3C9D9" stopOpacity="0.62" />
                </linearGradient>
              </defs>

              {/* Ambient glow behind frame */}
              <circle cx="265" cy="245" r="235" fill="url(#heroMoonGlow)" />

              {/* Organic arch framing the exhibition piece */}
              <path
                d="M 88 308 C 80 155, 165 66, 265 66 C 365 66, 444 150, 442 308 C 440 400, 392 448, 265 448 C 142 448, 94 402, 88 308 Z"
                fill="url(#veilGrad)"
                stroke="#C9A9BC"
                strokeWidth="1"
                strokeOpacity="0.55"
              />

              {/* Delicate celestial rings */}
              <ellipse
                cx="265"
                cy="255"
                rx="222"
                ry="88"
                fill="none"
                stroke="#C9A9BC"
                strokeOpacity="0.48"
                strokeDasharray="3 7"
                transform="rotate(-14 265 255)"
              />
              <circle
                cx="265"
                cy="248"
                r="196"
                fill="none"
                stroke="#C9A9BC"
                strokeOpacity="0.3"
                strokeWidth="0.9"
              />

              {/* Animated floating moon */}
              <motion.g style={{ y: moonY }} className="animate-float-slow">
                <circle cx="305" cy="176" r="88" fill="#FFF8F5" fillOpacity="0.35" />
                <circle
                  cx="305"
                  cy="176"
                  r="64"
                  fill="url(#moonDisc)"
                  stroke="#C9A9BC"
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />
                {/* Soft moon phase shadow */}
                <path
                  d="M 305 112 A 64 64 0 0 1 305 240 A 48 64 0 0 0 305 112 Z"
                  fill="#E9E0F5"
                  fillOpacity="0.65"
                />
                {/* Tiny stars orbiting moon */}
                <circle cx="212" cy="134" r="2.2" fill="#493747" fillOpacity="0.45" />
                <circle cx="388" cy="138" r="2.6" fill="#7A6496" fillOpacity="0.55" />
                <path
                  d="M192 178 L194.2 185 L201 187 L194.2 189 L192 196 L189.8 189 L183 187 L189.8 185 Z"
                  fill="#7A6496"
                  fillOpacity="0.6"
                />
              </motion.g>

              {/* Soft dream clouds cradling the sleeper */}
              <path
                d="M 62 390 C 90 356, 138 352, 168 370 C 194 342, 250 342, 282 368 C 322 340, 386 350, 418 378 C 446 376, 466 392, 462 418 C 458 438, 434 452, 392 454 L 122 454 C 78 454, 42 422, 62 390 Z"
                fill="#FFF8F5"
                fillOpacity="0.86"
              />
              <path
                d="M 100 412 C 128 386, 178 388, 206 404 C 242 380, 294 384, 326 408 C 358 392, 404 398, 432 424 L 420 456 L 106 456 Z"
                fill="#FCEBF1"
                fillOpacity="0.72"
              />

              {/* Artistic sleeping human silhouette (resting peaceful side profile) */}
              <g transform="translate(0, 10)">
                {/* Soft hair & flowing pillow drape */}
                <path
                  d="M 122 356 C 118 320, 134 278, 170 264 C 192 254, 212 246, 232 250 C 266 256, 282 282, 280 308 C 296 318, 304 326, 316 330 C 344 338, 378 344, 408 366 C 422 376, 426 394, 412 406 C 378 418, 296 424, 206 418 C 148 414, 124 392, 122 356 Z"
                  fill="url(#sleeperFill)"
                />
                {/* Graceful raised shoulder / blanket contour */}
                <path
                  d="M 278 338 C 314 328, 360 338, 398 366 C 362 370, 326 378, 282 374 Z"
                  fill="#6E556E"
                  fillOpacity="0.45"
                />
                {/* Subtle calm closed eyelash */}
                <path
                  d="M 244 303 Q 252 310 260 303"
                  fill="none"
                  stroke="#F8DCE8"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.7"
                />

                {/* Subtle glowing brain constellation visualization inside head */}
                <g opacity="0.92">
                  <ellipse
                    cx="208"
                    cy="288"
                    rx="42"
                    ry="29"
                    fill="#E9E0F5"
                    fillOpacity="0.2"
                    stroke="#F8DCE8"
                    strokeOpacity="0.38"
                    strokeWidth="0.9"
                    strokeDasharray="2 3"
                  />
                  {/* Neural constellation lines */}
                  <path
                    d="M 180 292 L 194 276 L 214 272 L 234 282 L 226 300 L 204 304 L 180 292 M 194 276 L 204 304 M 214 272 L 226 300"
                    fill="none"
                    stroke="#F8DCE8"
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                  {/* Nodes */}
                  <motion.circle
                    cx="180"
                    cy="292"
                    r="2.4"
                    fill="#FFF8F5"
                    animate={{ opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 3.2, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="194"
                    cy="276"
                    r="3.2"
                    fill="#F8DCE8"
                    animate={{ opacity: [0.95, 0.4, 0.95], r: [2.6, 3.6, 2.6] }}
                    transition={{ duration: 4.1, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="214"
                    cy="272"
                    r="2.8"
                    fill="#E9E0F5"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3.5, delay: 0.7, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="234"
                    cy="282"
                    r="2.5"
                    fill="#FFF8F5"
                    animate={{ opacity: [1, 0.45, 1] }}
                    transition={{ duration: 3.9, delay: 0.3, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="226"
                    cy="300"
                    r="2.3"
                    fill="#F3C9D9"
                    animate={{ opacity: [0.45, 0.95, 0.45] }}
                    transition={{ duration: 4.4, delay: 1.1, repeat: Infinity }}
                  />
                  <motion.circle
                    cx="204"
                    cy="304"
                    r="2.8"
                    fill="#E9E0F5"
                    animate={{ opacity: [0.9, 0.4, 0.9] }}
                    transition={{ duration: 3.1, delay: 0.5, repeat: Infinity }}
                  />
                </g>
              </g>

              {/* Flowing EEG-inspired silk wave arching from mind to moon */}
              <motion.path
                d="M 192 270 C 175 215, 224 198, 250 188 C 272 180, 290 198, 310 176 C 328 158, 355 150, 392 162"
                fill="none"
                stroke="url(#dreamWave)"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.5 }}
              />
              <motion.path
                d="M 218 278 C 212 240, 240 226, 266 218 C 288 212, 314 218, 344 198"
                fill="none"
                stroke="#F8DCE8"
                strokeWidth="1"
                strokeOpacity="0.65"
                strokeDasharray="4 5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.6, ease: 'easeInOut', delay: 0.9 }}
              />
            </svg>

            {/* Floating poetic caption tag */}
            <div className="glass-cream animate-float-gentle absolute -left-2 bottom-10 hidden rounded-2xl px-4 py-2.5 sm:block">
              <p className="font-serif text-sm italic text-[#493747]">
                “Neither fully awake nor completely asleep.”
              </p>
              <p className="mt-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#7F677B]">
                Dissociated REM consciousness
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll invitation cue */}
      <button
        type="button"
        onClick={onExploreScience}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#644E61] transition-colors hover:text-[#493747]"
        aria-label="Scroll to Section A: Understanding Sleep"
      >
        <span className="text-[10px] font-semibold tracking-[0.22em] uppercase">
          Begin Exhibition
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
        </motion.div>
      </button>
    </section>
  );
}
