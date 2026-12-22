import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from 'recharts';
import { AlertCircle, CheckCircle2, Compass, HelpCircle, Microscope } from 'lucide-react';
import {
  PRISMA_STEPS,
  PREVALENCE_DATA,
  COOCCURRENCE_DATA,
  VERIFIED_CORRELATION_EXAMPLES,
  EPISTEMIC_ITEMS,
  type EpistemicCategory,
} from '../data/scienceData';

const TABS: {
  id: EpistemicCategory;
  label: string;
  icon: typeof CheckCircle2;
  badgeStyle: string;
}[] = [
  {
    id: 'established',
    label: 'Established Findings',
    icon: CheckCircle2,
    badgeStyle: 'bg-[#E9E0F5] text-[#493747]',
  },
  {
    id: 'correlation',
    label: 'Correlations',
    icon: Compass,
    badgeStyle: 'bg-[#F8DCE8] text-[#493747]',
  },
  {
    id: 'hypothesis',
    label: 'Hypotheses',
    icon: Microscope,
    badgeStyle: 'bg-[#FCEBF1] text-[#644E61]',
  },
  {
    id: 'open',
    label: 'Unanswered Questions',
    icon: HelpCircle,
    badgeStyle: 'bg-[#FFF8F5] text-[#644E61] border border-[#C9A9BC]',
  },
];

export function SectionResearch() {
  const [activeTab, setActiveTab] = useState<EpistemicCategory>('established');

  const filteredEpistemic = useMemo(
    () => EPISTEMIC_ITEMS.filter((item) => item.category === activeTab),
    [activeTab],
  );

  return (
    <section
      id="research"
      className="relative px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      style={{
        background:
          'linear-gradient(180deg, #FFF8F5 0%, rgba(233,224,245,0.48) 55%, rgba(252,235,241,0.5) 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="editorial-label">
              Section E — Evidence &amp; Limits
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.9rem)] font-light leading-[0.98] text-[#493747]">
              What Does Research{' '}
              <span className="italic font-normal text-[#6B528A]">Actually</span>{' '}
              Say?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#5C4659]">
              Every statistic below comes directly from{' '}
              <strong className="font-semibold text-[#493747]">
                Ableidinger &amp; Holzinger (2023)
              </strong>{' '}
              (<em>Journal of Clinical Medicine</em>, 12(10), 3437) and studies
              explicitly cited within it—with no invented figures or exaggerated
              claims.
            </p>
          </div>
        </motion.div>

        {/* Key verified metrics strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: '6', label: 'Databases Searched', sub: 'MEDLINE, Scopus, WoS, PsycInfo, PsycArticles, PSYNDEX' },
            { value: '107', label: 'Initial Records', sub: 'Identified before duplicate removal' },
            { value: '10', label: 'Included Studies', sub: 'Met all empirical review criteria' },
            { value: '1–1,928', label: 'Sample Size Range', sub: 'Participants across included studies' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className="glass-cream rounded-[1.8rem] p-6"
            >
              <p className="font-serif text-4xl font-light leading-none text-[#493747] sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.13em] text-[#7A6496]">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-[#644E61]">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* PRISMA Literature Screening Flow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="glass-cream mt-10 rounded-[2rem] p-7 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="editorial-label">Systematic Review Methods</p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#493747] sm:text-3xl">
                PRISMA Selection Pipeline
              </h3>
            </div>
            <span className="text-xs text-[#644E61]">
              Ableidinger &amp; Holzinger (2023)
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-4">
            {PRISMA_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-2xl border border-[#C9A9BC]/40 bg-[#FFF8F5]/75 p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg italic text-[#8E6F88]">
                      Step {item.step}
                    </span>
                    <span className="rounded-full bg-[#E9E0F5] px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#493747]">
                      {item.count}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-sm font-semibold text-[#493747]">
                    {item.label}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C4659]">
                    {item.detail}
                  </p>
                </div>

                {/* Progress proportion bar */}
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#FCEBF1]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(8, (item.count / 107) * 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.1 }}
                    className="h-full rounded-full bg-[#7A6496]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Data Visualizations Row: Recharts Prevalence & Co-occurrence + Verified Correlation Examples */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Chart 1: Cited Prevalence Estimates */}
          <div className="glass-cream rounded-[2rem] p-7 lg:col-span-6">
            <p className="editorial-label">Cited Prevalence Estimates</p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#493747]">
              Lucid Dreaming Frequency
            </h3>
            <p className="mt-1.5 text-xs text-[#644E61]">
              Figures cited within Ableidinger &amp; Holzinger (2023) /
              PMC10218966.
            </p>
            <div className="mt-5 h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={PREVALENCE_DATA}
                  layout="vertical"
                  margin={{ top: 6, right: 26, left: 10, bottom: 6 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 4"
                    horizontal={false}
                    stroke="#C9A9BC"
                    strokeOpacity={0.35}
                  />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: '#644E61', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={132}
                    tick={{ fill: '#493747', fontSize: 11, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(val) => [`${val}%`, 'Estimated Share']}
                    contentStyle={{
                      backgroundColor: '#FFF8F5',
                      border: '1px solid #C9A9BC',
                      borderRadius: '14px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="value" radius={[0, 12, 12, 0]} barSize={34}>
                    {PREVALENCE_DATA.map((entry) => (
                      <Cell key={entry.label} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Survey Co-Occurrence */}
          <div className="glass-cream rounded-[2rem] p-7 lg:col-span-6">
            <p className="editorial-label">Cited Survey Breakdown</p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#493747]">
              Co-Occurrence of Both States
            </h3>
            <p className="mt-1.5 text-xs text-[#644E61]">
              Survey respondents cited in the review (remaining ~26.1% reported
              neither state).
            </p>
            <div className="mt-5 h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={COOCCURRENCE_DATA}
                  margin={{ top: 10, right: 16, left: -12, bottom: 6 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 4"
                    vertical={false}
                    stroke="#C9A9BC"
                    strokeOpacity={0.35}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#493747', fontSize: 11, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 60]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: '#644E61', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(val) => [`${val}%`, 'Respondents']}
                    contentStyle={{
                      backgroundColor: '#FFF8F5',
                      border: '1px solid #C9A9BC',
                      borderRadius: '14px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="value" radius={[12, 12, 0, 0]} barSize={56}>
                    {COOCCURRENCE_DATA.map((entry) => (
                      <Cell key={entry.label} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Study Examples + Scientific Limitations */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="glass-lavender rounded-[2rem] p-7 lg:col-span-6">
            <p className="editorial-label">Selected Study Correlations</p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#493747]">
              Examples from Table 1
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C4659]">
              Most of the 10 included studies reported positive correlations
              between sleep paralysis and lucid dreaming. Because methods varied
              sharply, the review did not combine them into a single pooled
              effect size.
            </p>
            <div className="mt-5 space-y-3">
              {VERIFIED_CORRELATION_EXAMPLES.map((ex) => (
                <div
                  key={ex.study}
                  className="rounded-2xl bg-[#FFF8F5]/80 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif text-xl font-medium text-[#493747]">
                      {ex.study}
                    </span>
                    <span className="rounded-full bg-[#E9E0F5] px-3 py-0.5 text-xs font-semibold tabular-nums text-[#493747]">
                      r = {ex.r}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#7A6496]">
                    {ex.design} · {ex.sample}
                  </p>
                  <p className="mt-1.5 text-xs text-[#5C4659]">{ex.note}</p>
                </div>
              ))}
              <p className="pt-1 text-[11px] text-[#644E61]">
                The 10 included studies also encompassed a randomized trial, an
                observational EEG study, and additional surveys (e.g., Raduga et
                al., 2020 on REM-dissociated phenomena).
              </p>
            </div>
          </div>

          <div className="glass-rose rounded-[2rem] p-7 lg:col-span-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-[#7A6496]" />
              <p className="editorial-label">Scientific Limitations</p>
            </div>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#493747]">
              Why Researchers Stay Cautious
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#5C4659]">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#493747]" />
                <span>
                  <strong className="font-semibold text-[#493747]">
                    Sparse literature:
                  </strong>{' '}
                  Only 10 empirical studies directly measured both phenomena
                  together.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#493747]" />
                <span>
                  <strong className="font-semibold text-[#493747]">
                    Diverse methods:
                  </strong>{' '}
                  Designs range from a 1-person longitudinal diary to large
                  online questionnaires (n = 1,928) and rare EEG recordings.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#493747]" />
                <span>
                  <strong className="font-semibold text-[#493747]">
                    No proof of causation:
                  </strong>{' '}
                  A positive correlation shows that two experiences tend to
                  appear together—not that one triggers the other.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#493747]" />
                <span>
                  <strong className="font-semibold text-[#493747]">
                    Standardization needed:
                  </strong>{' '}
                  The authors conclude that future studies need shared,
                  standardized measures and clearer definitions.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Epistemic Clarity Explorer: Established vs Correlations vs Hypotheses vs Open Questions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="mt-12 rounded-[2.2rem] border border-[#C9A9BC]/45 bg-[#FFF8F5]/72 p-7 backdrop-blur-sm sm:p-9"
        >
          <div className="max-w-2xl">
            <span className="editorial-label">How Certain Is Science?</span>
            <h3 className="mt-1.5 font-serif text-3xl font-medium text-[#493747]">
              Distinguishing Facts from Hypotheses
            </h3>
          </div>

          <div
            className="mt-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter scientific claims by evidence level"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#493747] text-[#FFF8F5] shadow-md'
                      : 'border border-[#C9A9BC]/50 bg-[#FFF8F5] text-[#493747] hover:bg-[#FCEBF1]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredEpistemic.map((item) => {
                const tabMeta = TABS.find((t) => t.id === item.category);
                return (
                  <div
                    key={item.title}
                    className="flex flex-col justify-between rounded-2xl border border-[#C9A9BC]/35 bg-[#FFF8F5]/90 p-5"
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          tabMeta?.badgeStyle ?? ''
                        }`}
                      >
                        {item.badge}
                      </span>
                      <h4 className="mt-3 font-serif text-xl font-medium leading-snug text-[#493747]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#5C4659]">
                        {item.detail}
                      </p>
                    </div>
                    <p className="mt-4 text-[11px] font-medium text-[#8E6F88]">
                      Source: {item.source}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
