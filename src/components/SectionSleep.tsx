import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Activity, Moon, Sparkles, Clock } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import {
  SLEEP_STAGES,
  HYPNOGRAM_POINTS,
  SLEEP_PROPORTION_DATA,
  BRAIN_SWITCH_NODES,
  type SleepStageId,
} from '../data/scienceData';

function generateWavePath(waveType: string): string {
  const width = 420;
  const mid = 34;
  const points: string[] = [];

  for (let x = 0; x <= width; x += 2) {
    const t = x / width;
    let y = mid;
    if (waveType === 'alpha') {
      y = mid + Math.sin(t * Math.PI * 14) * 10 * (0.85 + 0.15 * Math.sin(t * Math.PI * 3));
    } else if (waveType === 'theta') {
      y = mid + Math.sin(t * Math.PI * 8.5) * 13 + Math.sin(t * Math.PI * 19) * 3;
    } else if (waveType === 'spindle') {
      // Baseline theta + distinct spindle burst + K-complex dip/peak
      const env = Math.exp(-Math.pow((t - 0.34) / 0.1, 2));
      const spindle = Math.sin(t * Math.PI * 38) * 14 * env;
      const kComplex =
        Math.exp(-Math.pow((t - 0.72) / 0.032, 2)) * 22 -
        Math.exp(-Math.pow((t - 0.77) / 0.035, 2)) * 20;
      y = mid + Math.sin(t * Math.PI * 8) * 5 + spindle + kComplex;
    } else if (waveType === 'delta') {
      y = mid + Math.sin(t * Math.PI * 4.2) * 24 + Math.cos(t * Math.PI * 2.1) * 4;
    } else {
      // REM: fast, low-amplitude desynchronized + sawtooth waves
      const saw = ((t * 11) % 1) * 2 - 1;
      y =
        mid +
        Math.sin(t * Math.PI * 28) * 6 +
        Math.sin(t * Math.PI * 45) * 2.5 +
        saw * 4.2;
    }
    points.push(`${x === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(' ');
}

export function SectionSleep() {
  const [selectedStageId, setSelectedStageId] = useState<SleepStageId>('rem');
  const [activeSwitchId, setActiveSwitchId] = useState<'scn' | 'vlpo' | 'arousal'>('vlpo');

  const activeStage = useMemo(
    () => SLEEP_STAGES.find((s) => s.id === selectedStageId) ?? SLEEP_STAGES[0],
    [selectedStageId],
  );

  const activeSwitch = useMemo(
    () => BRAIN_SWITCH_NODES.find((n) => n.id === activeSwitchId) ?? BRAIN_SWITCH_NODES[1],
    [activeSwitchId],
  );

  const wavePath = useMemo(
    () => generateWavePath(activeStage.waveType),
    [activeStage.waveType],
  );

  // Convert hypnogram points to SVG step path
  const hypnogramGeometry = useMemo(() => {
    const svgW = 760;
    const svgH = 260;
    const padL = 56;
    const padR = 24;
    const padT = 26;
    const padB = 42;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;

    const toX = (hr: number) => padL + (hr / 8) * plotW;
    const toY = (lvl: number) => padT + (lvl / 3.15) * plotH;

    let path = '';
    const segments: {
      x1: number;
      x2: number;
      y: number;
      stage: SleepStageId;
    }[] = [];

    for (let i = 0; i < HYPNOGRAM_POINTS.length; i += 1) {
      const pt = HYPNOGRAM_POINTS[i];
      const x = toX(pt.hour);
      const y = toY(pt.y);
      if (i === 0) {
        path += `M ${x} ${y}`;
      } else {
        const prev = HYPNOGRAM_POINTS[i - 1];
        const prevY = toY(prev.y);
        path += ` L ${x} ${prevY} L ${x} ${y}`;
        segments.push({
          x1: toX(prev.hour),
          x2: x,
          y: prevY,
          stage: prev.stage,
        });
      }
    }

    return { svgW, svgH, padL, padR, padT, padB, toX, toY, path, segments };
  }, []);

  return (
    <section
      id="sleep"
      className="relative px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,248,245,0.96) 0%, rgba(252,235,241,0.52) 55%, rgba(255,248,245,0.92) 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Asymmetric editorial section header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="editorial-label">Section A — Sleep Physiology</span>
            <h2 className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,5rem)] font-light leading-[0.98] text-[#493747]">
              Sleep Is <span className="italic font-normal">Not</span> an Off
              Switch
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#5C4659]">
              Far from being a passive shutdown, human sleep is an active,
              tightly regulated, and metabolically distinct state. Every night,
              the brain cycles dynamically between NREM and REM sleep—reshaping
              brain waves, hormones, and muscle tone in rhythms lasting roughly{' '}
              <strong className="font-semibold text-[#493747]">
                90 to 120 minutes
              </strong>
              .
            </p>
            <p className="mt-3 text-xs font-medium text-[#7F677B]">
              Primary source: Carley &amp; Farabi (2016),{' '}
              <em>Diabetes Spectrum</em>
            </p>
          </div>
        </motion.div>

        {/* Interactive Sleep-Cycle Hypnogram & Stage Inspector */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, delay: 0.08 }}
          className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left: Interactive Hypnogram Exhibition Board */}
          <div className="glass-cream rounded-[2rem] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="editorial-label">Interactive Night Architecture</p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#493747] sm:text-3xl">
                  The 8-Hour Sleep Cycle
                </h3>
                <p className="mt-1 text-xs text-[#644E61]">
                  Illustrative adult hypnogram. Click any stage pill or line
                  segment below to explore.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEBF1] px-3 py-1.5 text-[11px] font-medium text-[#493747]">
                <Clock className="h-3.5 w-3.5 text-[#7A6496]" />
                <span>~90–120 min / cycle</span>
              </div>
            </div>

            {/* Stage selector pills */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Select a sleep stage"
            >
              {SLEEP_STAGES.map((stage) => {
                const isSelected = stage.id === selectedStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                      isSelected
                        ? 'bg-[#493747] text-[#FFF8F5] shadow-md'
                        : 'border border-[#C9A9BC]/55 bg-[#FFF8F5]/80 text-[#493747] hover:bg-[#FCEBF1]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: isSelected ? '#F8DCE8' : stage.color,
                        }}
                      />
                      {stage.shortLabel}
                      <span className="hidden font-normal opacity-80 sm:inline">
                        {stage.id === 'wake'
                          ? 'Wake'
                          : stage.id === 'rem'
                            ? 'Dreaming'
                            : stage.id === 'n3'
                              ? 'Deep'
                              : stage.id === 'n1'
                                ? 'Light'
                                : 'Intermediate'}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* SVG Hypnogram */}
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#C9A9BC]/35 bg-[#FFF8F5]/70 p-3">
              <svg
                viewBox={`0 0 ${hypnogramGeometry.svgW} ${hypnogramGeometry.svgH}`}
                className="min-w-[540px] w-full"
                role="img"
                aria-label="Interactive sleep cycle hypnogram showing alternating NREM and REM stages across 8 hours"
              >
                {/* Half-night soft highlight */}
                <rect
                  x={hypnogramGeometry.padL}
                  y={hypnogramGeometry.padT}
                  width={(hypnogramGeometry.toX(4) - hypnogramGeometry.padL)}
                  height={hypnogramGeometry.svgH - hypnogramGeometry.padT - hypnogramGeometry.padB}
                  fill="#FCEBF1"
                  fillOpacity="0.45"
                />
                <rect
                  x={hypnogramGeometry.toX(4)}
                  y={hypnogramGeometry.padT}
                  width={(hypnogramGeometry.toX(8) - hypnogramGeometry.toX(4))}
                  height={hypnogramGeometry.svgH - hypnogramGeometry.padT - hypnogramGeometry.padB}
                  fill="#E9E0F5"
                  fillOpacity="0.42"
                />

                {/* Top region labels */}
                <text
                  x={hypnogramGeometry.toX(2)}
                  y={16}
                  textAnchor="middle"
                  className="fill-[#7F677B] text-[10px] font-semibold uppercase tracking-[0.14em]"
                >
                  First Half · Deeper N3 Dominates
                </text>
                <text
                  x={hypnogramGeometry.toX(6)}
                  y={16}
                  textAnchor="middle"
                  className="fill-[#6D5588] text-[10px] font-semibold uppercase tracking-[0.14em]"
                >
                  Second Half · REM Lengthens
                </text>

                {/* Horizontal stage guide lines & labels */}
                {[
                  { id: 'wake' as SleepStageId, label: 'Wake', lvl: 0 },
                  { id: 'n1' as SleepStageId, label: 'N1', lvl: 1 },
                  { id: 'rem' as SleepStageId, label: 'REM', lvl: 1.35 },
                  { id: 'n2' as SleepStageId, label: 'N2', lvl: 2 },
                  { id: 'n3' as SleepStageId, label: 'N3', lvl: 3 },
                ].map((row) => {
                  const y = hypnogramGeometry.toY(row.lvl);
                  const isActive = selectedStageId === row.id;
                  return (
                    <g key={row.id}>
                      <line
                        x1={hypnogramGeometry.padL}
                        x2={hypnogramGeometry.svgW - hypnogramGeometry.padR}
                        y1={y}
                        y2={y}
                        stroke={isActive ? '#7A6496' : '#C9A9BC'}
                        strokeOpacity={isActive ? 0.55 : 0.25}
                        strokeDasharray={isActive ? undefined : '3 5'}
                        strokeWidth={isActive ? 1.5 : 1}
                      />
                      <text
                        x={hypnogramGeometry.padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        className={`cursor-pointer text-[11px] font-semibold transition-colors ${
                          isActive ? 'fill-[#493747]' : 'fill-[#7F677B]'
                        }`}
                        onClick={() => setSelectedStageId(row.id)}
                      >
                        {row.label}
                      </text>
                    </g>
                  );
                })}

                {/* Main animated hypnogram path */}
                <motion.path
                  d={hypnogramGeometry.path}
                  fill="none"
                  stroke="#C9A9BC"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                />

                {/* Clickable highlighted stage bars */}
                {hypnogramGeometry.segments.map((seg, idx) => {
                  const isSelected = seg.stage === selectedStageId;
                  const stageObj = SLEEP_STAGES.find((s) => s.id === seg.stage);
                  return (
                    <g
                      key={idx}
                      onClick={() => setSelectedStageId(seg.stage)}
                      className="cursor-pointer"
                    >
                      {/* Wide hit area */}
                      <line
                        x1={seg.x1}
                        x2={seg.x2}
                        y1={seg.y}
                        y2={seg.y}
                        stroke="transparent"
                        strokeWidth={18}
                      />
                      <line
                        x1={seg.x1}
                        x2={seg.x2}
                        y1={seg.y}
                        y2={seg.y}
                        stroke={
                          isSelected
                            ? stageObj?.id === 'rem'
                              ? '#6B528A'
                              : '#493747'
                            : stageObj?.color ?? '#C9A9BC'
                        }
                        strokeWidth={isSelected ? 7.5 : seg.stage === 'rem' ? 5 : 3.2}
                        strokeLinecap="round"
                        opacity={isSelected ? 1 : 0.7}
                      />
                    </g>
                  );
                })}

                {/* Hour axis ticks */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((hr) => (
                  <text
                    key={hr}
                    x={hypnogramGeometry.toX(hr)}
                    y={hypnogramGeometry.svgH - 16}
                    textAnchor="middle"
                    className="fill-[#7F677B] text-[10px] font-medium"
                  >
                    {hr}h
                  </text>
                ))}
              </svg>
            </div>

            {/* Live animated EEG waveform preview */}
            <div className="mt-6 rounded-2xl border border-[#C9A9BC]/35 bg-[#FCEBF1]/45 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-[#7A6496]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#493747]">
                    Signature EEG Pattern
                  </span>
                </div>
                <span className="text-xs text-[#644E61]">{activeStage.waveLabel}</span>
              </div>
              <svg viewBox="0 0 420 68" className="mt-2 h-16 w-full">
                <line
                  x1="0"
                  x2="420"
                  y1="34"
                  y2="34"
                  stroke="#C9A9BC"
                  strokeOpacity="0.35"
                  strokeDasharray="2 4"
                />
                <AnimatePresence mode="wait">
                  <motion.path
                    key={activeStage.id}
                    d={wavePath}
                    fill="none"
                    stroke={activeStage.id === 'rem' ? '#6B528A' : '#493747'}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                  />
                </AnimatePresence>
              </svg>
            </div>
          </div>

          {/* Right: Selected Stage Detail Exhibition Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
                className="flex h-full flex-col justify-between rounded-[2rem] border border-[#C9A9BC]/45 p-7 shadow-[0_24px_56px_-28px_rgba(73,55,71,0.18)] sm:p-8"
                style={{ backgroundColor: activeStage.bgTint }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FFF8F5]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#493747]">
                      {activeStage.category}
                    </span>
                    <span className="font-serif text-3xl font-light italic text-[#644E61]">
                      {activeStage.shortLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#493747] sm:text-4xl">
                    {activeStage.name}
                  </h3>

                  {/* Qualitative brain vs. muscle indicators */}
                  <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-[#FFF8F5]/65 p-4">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#644E61]">
                        <span>Brain Activity</span>
                        <span className="tabular-nums text-[#493747]">
                          {activeStage.brainActivityScore >= 80
                            ? 'High'
                            : activeStage.brainActivityScore >= 45
                              ? 'Moderate'
                              : 'Slow'}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E9E0F5]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${activeStage.brainActivityScore}%` }}
                          transition={{ duration: 0.55 }}
                          className="h-full rounded-full bg-[#7A6496]"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#644E61]">
                        <span>Muscle Tone</span>
                        <span className="tabular-nums text-[#493747]">
                          {activeStage.muscleToneScore >= 80
                            ? 'Active'
                            : activeStage.muscleToneScore >= 30
                              ? 'Relaxed'
                              : 'Atonia'}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#F8DCE8]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${activeStage.muscleToneScore}%` }}
                          transition={{ duration: 0.55 }}
                          className="h-full rounded-full bg-[#493747]"
                        />
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-[10px] text-[#7F677B]">
                    *Bars illustrate relative physiological level described in
                    Carley &amp; Farabi (2016).
                  </p>

                  {/* Brain & Body descriptions */}
                  <div className="mt-6 space-y-4">
                    <div className="flex gap-3">
                      <Brain className="mt-0.5 h-4 w-4 shrink-0 text-[#7A6496]" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#493747]">
                          In the Brain
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#5C4659]">
                          {activeStage.brain}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Moon className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6F88]" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#493747]">
                          In the Body
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#5C4659]">
                          {activeStage.body}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Characteristics */}
                  <ul className="mt-6 space-y-2 border-t border-[#C9A9BC]/40 pt-5">
                    {activeStage.characteristics.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#493747]"
                      >
                        <Sparkles className="mt-1 h-3 w-3 shrink-0 text-[#7A6496]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl bg-[#FFF8F5]/60 px-4 py-3 text-xs text-[#644E61]">
                  <strong className="font-semibold text-[#493747]">
                    When it appears:
                  </strong>{' '}
                  {activeStage.nightTiming}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom asymmetric row: NREM vs REM Proportion Donut + Brain Switch & Metabolism */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Recharts NREM / REM Share */}
          <div className="glass-cream flex flex-col justify-between rounded-[2rem] p-7 lg:col-span-5">
            <div>
              <p className="editorial-label">Healthy Adult Night</p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#493747]">
                NREM vs. REM Proportion
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#644E61]">
                Values reflect the healthy adult ranges reported by Carley &amp;
                Farabi (2016): NREM 75%–80%, REM 20%–25%.
              </p>
            </div>

            <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
              <div className="h-[190px] w-[190px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={SLEEP_PROPORTION_DATA}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={80}
                      paddingAngle={4}
                      stroke="none"
                    >
                      {SLEEP_PROPORTION_DATA.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(_val, _name, item) => [
                        item?.payload?.range ?? '',
                        item?.payload?.name ?? '',
                      ]}
                      contentStyle={{
                        backgroundColor: '#FFF8F5',
                        border: '1px solid #C9A9BC',
                        borderRadius: '14px',
                        fontSize: '12px',
                        color: '#493747',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-4">
                {SLEEP_PROPORTION_DATA.map((item) => (
                  <div key={item.name} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <p className="font-serif text-3xl font-light leading-none text-[#493747]">
                        {item.range}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#644E61]">
                        {item.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Brain Sleep-Wake Switch */}
          <div className="glass-lavender rounded-[2rem] p-7 lg:col-span-7">
            <p className="editorial-label">How the Brain Orchestrates Sleep</p>
            <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#493747]">
              The Sleep–Wake Circuit
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {BRAIN_SWITCH_NODES.map((node, index) => {
                const isActive = node.id === activeSwitchId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveSwitchId(node.id)}
                    className={`rounded-2xl p-4 text-left transition-all ${
                      isActive
                        ? 'bg-[#493747] text-[#FFF8F5] shadow-lg'
                        : 'border border-[#C9A9BC]/45 bg-[#FFF8F5]/75 text-[#493747] hover:bg-[#FFF8F5]'
                    }`}
                  >
                    <span
                      className={`font-serif text-lg italic ${
                        isActive ? 'text-[#F8DCE8]' : 'text-[#7F677B]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <p className="mt-1 text-sm font-semibold leading-snug">
                      {node.id === 'scn'
                        ? 'SCN Clock'
                        : node.id === 'vlpo'
                          ? 'VLPO Switch'
                          : 'Arousal System'}
                    </p>
                    <p
                      className={`mt-1 text-[11px] ${
                        isActive ? 'text-[#E9E0F5]' : 'text-[#644E61]'
                      }`}
                    >
                      {node.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSwitch.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-5 rounded-2xl bg-[#FFF8F5]/80 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A6496]">
                  {activeSwitch.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4659]">
                  {activeSwitch.description}
                </p>
                <p className="mt-3 text-xs font-medium text-[#493747]">
                  Key role: {activeSwitch.role}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Metabolic & hormonal strip */}
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#C9A9BC]/40 pt-4 text-xs text-[#5C4659] sm:grid-cols-3">
              <div>
                <span className="font-semibold text-[#493747]">Growth Hormone</span>
                <p className="mt-0.5">Surges strongly during deep N3 sleep.</p>
              </div>
              <div>
                <span className="font-semibold text-[#493747]">Cortisol Rhythm</span>
                <p className="mt-0.5">Drops early in the night, rises toward morning.</p>
              </div>
              <div>
                <span className="font-semibold text-[#493747]">Metabolic Balance</span>
                <p className="mt-0.5">
                  Sleep loss alters glucose, insulin &amp; leptin/ghrelin.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
