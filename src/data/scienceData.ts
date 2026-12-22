export type SleepStageId = 'wake' | 'n1' | 'n2' | 'n3' | 'rem';

export interface SleepStage {
  id: SleepStageId;
  shortLabel: string;
  name: string;
  category: 'Awake' | 'NREM Sleep' | 'REM Sleep';
  depthLevel: number; // 0 (wake) to 4 (deepest) for hypnogram
  color: string;
  bgTint: string;
  waveType: 'alpha' | 'theta' | 'spindle' | 'delta' | 'rem';
  waveLabel: string;
  brainActivityScore: number; // Illustrative qualitative 0-100 indicator
  muscleToneScore: number; // Illustrative qualitative 0-100 indicator
  brain: string;
  body: string;
  characteristics: string[];
  nightTiming: string;
  source: string;
}

export const SLEEP_STAGES: SleepStage[] = [
  {
    id: 'wake',
    shortLabel: 'W',
    name: 'Relaxed Wakefulness',
    category: 'Awake',
    depthLevel: 0,
    color: '#A9869B',
    bgTint: '#FCEBF1',
    waveType: 'alpha',
    waveLabel: 'Alpha waves (8–12 Hz) when eyes close',
    brainActivityScore: 95,
    muscleToneScore: 92,
    brain:
      'Ascending arousal pathways from the brainstem—using neurotransmitters such as acetylcholine, norepinephrine, serotonin, histamine, and orexin—keep the cerebral cortex alert and responsive to the outside world.',
    body:
      'Normal skeletal muscle tone, steady voluntary movement, regular breathing, and full responsiveness to light, sound, and touch.',
    characteristics: [
      'Balanced, responsive brain signals',
      'Alpha rhythm appears during quiet, eyes-closed rest',
      'Full voluntary muscle control',
      'Controlled by the ascending arousal system',
    ],
    nightTiming: 'Before sleep onset and during brief awakenings',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 'n1',
    shortLabel: 'N1',
    name: 'Stage N1 — Light Sleep',
    category: 'NREM Sleep',
    depthLevel: 1,
    color: '#C9A9BC',
    bgTint: '#F8DCE8',
    waveType: 'theta',
    waveLabel: 'Slower theta waves (4–7 Hz)',
    brainActivityScore: 68,
    muscleToneScore: 68,
    brain:
      'Cortical activation begins to slow as the sleep-promoting VLPO inhibits arousal centers. Alpha waves fade and are gradually replaced by slower theta activity.',
    body:
      'Muscle tone softens, slow rolling eye movements appear, and heart rate begins to ease. A sleeper can be awakened very easily during this gentle crossing.',
    characteristics: [
      'Transition doorway from wakefulness into sleep',
      'Slow, rolling eye movements',
      'Gradual relaxation of skeletal muscles',
      'Very low threshold for waking up',
    ],
    nightTiming: 'Usually the opening minutes of a sleep cycle',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 'n2',
    shortLabel: 'N2',
    name: 'Stage N2 — Intermediate Sleep',
    category: 'NREM Sleep',
    depthLevel: 2,
    color: '#D5AAC3',
    bgTint: '#F3C9D9',
    waveType: 'spindle',
    waveLabel: 'Sleep spindles & K-complexes',
    brainActivityScore: 52,
    muscleToneScore: 54,
    brain:
      'Two signature EEG patterns emerge: brief bursts called sleep spindles and sharp waveforms called K-complexes. Both help shield sleep by dampening responses to outside sensory stimuli.',
    body:
      'Heart rate, blood pressure, and metabolic rate decline further compared to wakefulness. Muscle tension continues to drop as the body settles into steady rest.',
    characteristics: [
      'Sleep spindles protect sleep continuity',
      'K-complexes suppress disruption from sounds',
      'Lowered autonomic activity and heart rate',
      'Accounts for the largest share of NREM sleep',
    ],
    nightTiming: 'Repeats across every 90–120 minute cycle all night',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 'n3',
    shortLabel: 'N3',
    name: 'Stage N3 — Deep Slow-Wave Sleep',
    category: 'NREM Sleep',
    depthLevel: 3,
    color: '#8E6F88',
    bgTint: '#E9E0F5',
    waveType: 'delta',
    waveLabel: 'High-amplitude delta waves (0.5–2 Hz)',
    brainActivityScore: 28,
    muscleToneScore: 36,
    brain:
      'Synchronized, slow, high-amplitude delta waves dominate the EEG. Cortical responsiveness reaches its lowest point—making N3 the hardest stage from which to awaken.',
    body:
      'The most physically restorative stage: metabolic rate drops, tissue repair and immune processes accelerate, and nocturnal growth hormone secretion surges strongly.',
    characteristics: [
      'Slow, powerful delta waves across the cortex',
      'Peak timing for growth hormone release',
      'Supports physical recovery and immune health',
      'Lowest blood pressure and heart rate variability',
    ],
    nightTiming: 'Heavily concentrated in the first half of the night',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 'rem',
    shortLabel: 'REM',
    name: 'REM Sleep — Dreaming State',
    category: 'REM Sleep',
    depthLevel: 1.4,
    color: '#7A6496',
    bgTint: '#E9E0F5',
    waveType: 'rem',
    waveLabel: 'Desynchronized wake-like EEG & sawtooth theta waves',
    brainActivityScore: 88,
    muscleToneScore: 6,
    brain:
      'Even though the body is asleep, the EEG becomes fast and desynchronized—remarkably similar to wakefulness. Bursts of rapid eye movements occur alongside vivid dreaming and active internal processing.',
    body:
      'Profound skeletal muscle atonia temporarily disconnects most voluntary muscles so dreams are not physically acted out. Meanwhile, breathing and heart rate fluctuate more dynamically.',
    characteristics: [
      'Wake-like, highly active cortical patterns',
      'Rapid bursts of eye movement under closed lids',
      'Profound muscle atonia (temporary paralysis)',
      'Primary stage for vivid dreams, SP & lucid dreaming',
    ],
    nightTiming: 'Episodes grow longer & more frequent in the second half of the night',
    source: 'Carley & Farabi (2016); Ableidinger & Holzinger (2023)',
  },
];

// Illustrative typical adult 8-hour hypnogram (~4–5 cycles of 90–120 min)
// Clearly labeled in UI as an illustrative architecture diagram based on Carley & Farabi (2016).
export interface HypnogramPoint {
  hour: number;
  stage: SleepStageId;
  y: number; // 0 = Wake, 1 = N1, 1.4 = REM, 2 = N2, 3 = N3
}

export const HYPNOGRAM_POINTS: HypnogramPoint[] = [
  { hour: 0.0, stage: 'wake', y: 0 },
  { hour: 0.15, stage: 'n1', y: 1 },
  { hour: 0.28, stage: 'n2', y: 2 },
  { hour: 0.45, stage: 'n3', y: 3 },
  { hour: 1.05, stage: 'n3', y: 3 },
  { hour: 1.2, stage: 'n2', y: 2 },
  { hour: 1.38, stage: 'rem', y: 1.35 },
  { hour: 1.55, stage: 'rem', y: 1.35 },
  { hour: 1.68, stage: 'n2', y: 2 },
  { hour: 1.9, stage: 'n3', y: 3 },
  { hour: 2.55, stage: 'n3', y: 3 },
  { hour: 2.75, stage: 'n2', y: 2 },
  { hour: 2.95, stage: 'rem', y: 1.35 },
  { hour: 3.3, stage: 'rem', y: 1.35 },
  { hour: 3.45, stage: 'n2', y: 2 },
  { hour: 3.7, stage: 'n3', y: 3 },
  { hour: 4.1, stage: 'n3', y: 3 },
  { hour: 4.3, stage: 'n2', y: 2 },
  { hour: 4.55, stage: 'rem', y: 1.35 },
  { hour: 5.05, stage: 'rem', y: 1.35 },
  { hour: 5.2, stage: 'n2', y: 2 },
  { hour: 5.65, stage: 'n1', y: 1 },
  { hour: 5.8, stage: 'n2', y: 2 },
  { hour: 6.1, stage: 'rem', y: 1.35 },
  { hour: 6.68, stage: 'rem', y: 1.35 },
  { hour: 6.82, stage: 'n2', y: 2 },
  { hour: 7.2, stage: 'n1', y: 1 },
  { hour: 7.35, stage: 'rem', y: 1.35 },
  { hour: 7.88, stage: 'rem', y: 1.35 },
  { hour: 8.0, stage: 'wake', y: 0 },
];

export const SLEEP_PROPORTION_DATA = [
  { name: 'NREM Sleep (N1–N3)', value: 77.5, range: '75%–80%', color: '#C9A9BC' },
  { name: 'REM Sleep', value: 22.5, range: '20%–25%', color: '#7A6496' },
];

export interface SwitchNode {
  id: 'scn' | 'vlpo' | 'arousal';
  title: string;
  subtitle: string;
  description: string;
  role: string;
}

export const BRAIN_SWITCH_NODES: SwitchNode[] = [
  {
    id: 'scn',
    title: 'Suprachiasmatic Nucleus (SCN)',
    subtitle: 'Central Circadian Clock',
    description:
      'Located in the hypothalamus, the SCN keeps internal biological time across the ~24-hour day and sends timing signals that guide when sleepiness rises and when alertness returns.',
    role: 'Modulates sleep–wake timing & cortisol rhythm',
  },
  {
    id: 'vlpo',
    title: 'Ventrolateral Preoptic Nucleus (VLPO)',
    subtitle: 'Sleep-Promoting Switch',
    description:
      'To fall and stay asleep, inhibitory neurons in the VLPO actively quiet down the brain’s wake-promoting systems—showing that sleep is deliberately turned on, not merely passive exhaustion.',
    role: 'Inhibits arousal centers to initiate & maintain sleep',
  },
  {
    id: 'arousal',
    title: 'Ascending Arousal System',
    subtitle: 'Wake-Promoting Network',
    description:
      'Subcortical brainstem nuclei—including the locus coeruleus, raphe nuclei, tuberomammillary nucleus, and tegmental regions—release acetylcholine, norepinephrine, serotonin, histamine, and orexin to sustain cortical awareness.',
    role: 'Drives alertness & conscious responsiveness',
  },
];

export interface ParalysisHotspot {
  id: 'intruder' | 'incubus' | 'vestibular';
  title: string;
  regionLabel: string;
  summary: string;
  sensoryExperience: string[];
  scientificMechanism: string;
  keyTakeaway: string;
  position: { x: number; y: number };
}

export const PARALYSIS_HOTSPOTS: ParalysisHotspot[] = [
  {
    id: 'intruder',
    title: 'Intruder Hallucinations',
    regionLabel: 'Perception & Threat Detection',
    summary:
      'Sensing an unseen presence, perceiving shadowy figures, or hearing sounds such as footsteps or soft voices while unable to move.',
    sensoryExperience: [
      'Feeling that someone or something is nearby in the room',
      'Seeing indistinct silhouettes or dream-like visual forms',
      'Hearing footsteps, humming, or muffled sounds',
    ],
    scientificMechanism:
      'Researchers describe this pattern as involving hypervigilant threat-detection networks activating during a mixed wake–REM state. Because the conscious mind perceives itself as awake yet immobilized, internal dream imagery can blend seamlessly with the real bedroom.',
    keyTakeaway:
      'These perceptions are internally generated by the sleeping–waking brain—not external beings.',
    position: { x: 255, y: 122 },
  },
  {
    id: 'incubus',
    title: 'Incubus Hallucinations',
    regionLabel: 'Chest & Breathing Sensations',
    summary:
      'A sensation of heavy pressure or weight on the chest or abdomen, sometimes paired with feelings of shallow breathing or tightness.',
    sensoryExperience: [
      'Perceived weight or gentle-to-heavy pressure across the chest',
      'Feeling as though taking a deep breath takes effort',
      'Occasional chest tightness or temporary breathlessness sensation',
    ],
    scientificMechanism:
      'During normal REM sleep, skeletal muscle atonia temporarily relaxes many voluntary muscles, including auxiliary chest-wall muscles used for deep breaths, while the diaphragm continues working automatically. A partly awake mind can notice this mismatch and interpret it as external pressure.',
    keyTakeaway:
      'Automatic breathing continues via the diaphragm even when deep voluntary breaths feel restricted.',
    position: { x: 266, y: 248 },
  },
  {
    id: 'vestibular',
    title: 'Vestibular-Motor Hallucinations',
    regionLabel: 'Balance, Space & Motion',
    summary:
      'Unusual sensations of floating, flying, falling, spinning, or viewing one’s own body from slightly outside.',
    sensoryExperience: [
      'Floating gently above the bed or sinking softly downward',
      'Sensations of spinning, drifting, or swift movement',
      'Out-of-body experiences (feeling spatially shifted)',
    ],
    scientificMechanism:
      'Unlike intruder and incubus patterns, vestibular-motor sensations are less directly tied to threat perception and instead reflect temporary desynchronization in brain regions that integrate balance, spatial orientation, and body-position signals during REM transitions.',
    keyTakeaway:
      'They demonstrate how the brain actively builds our sense of where the body sits in space.',
    position: { x: 162, y: 298 },
  },
];

export interface DreamElement {
  id: string;
  label: string;
  subtitle: string;
  icon: 'moon' | 'mirror' | 'stairs' | 'clock' | 'cloud' | 'lantern';
  title: string;
  body: string;
  highlight: string;
  factTag: string;
  xPercent: number;
  yPercent: number;
}

export const DREAM_ELEMENTS: DreamElement[] = [
  {
    id: 'definition',
    label: 'The Moon',
    subtitle: 'What is lucid dreaming?',
    icon: 'moon',
    title: 'Knowing You Are Dreaming',
    body:
      'A lucid dream happens when a sleeper realizes they are dreaming while the dream is still unfolding. Unlike ordinary dreaming—where impossible scenes feel completely normal—lucid dreaming brings waking-like self-awareness directly inside the dreamscape.',
    highlight: 'Core feature: conscious insight during an ongoing dream.',
    factTag: 'Ableidinger & Holzinger (2023)',
    xPercent: 50,
    yPercent: 20,
  },
  {
    id: 'metacognition',
    label: 'Dream Mirror',
    subtitle: 'How awareness emerges',
    icon: 'mirror',
    title: 'A Spark of Self-Reflection',
    body:
      'To become lucid, the brain regains a level of metacognition—thinking about one’s own thoughts. Neuroscience literature links this heightened awareness during REM sleep to renewed activity in frontolateral and prefrontal regions that are normally quieter during standard non-lucid dreaming.',
    highlight: 'It represents a hybrid blend of REM dreaming and reflective consciousness.',
    factTag: 'Cognitive neuroscience synthesis',
    xPercent: 18,
    yPercent: 48,
  },
  {
    id: 'control',
    label: 'Floating Stairs',
    subtitle: 'Can you control it?',
    icon: 'stairs',
    title: 'Awareness ≠ Automatic Control',
    body:
      'Many people picture lucid dreaming as total movie-director control over every scene. In reality, scientific literature draws a careful distinction: lucid dreaming primarily means being aware that you are dreaming. Some lucid dreamers can shape aspects of their dream, while others simply observe it unfold.',
    highlight: 'Not all lucid dreams can be controlled—lucidity and control are separate dimensions.',
    factTag: 'Ableidinger & Holzinger (2023)',
    xPercent: 80,
    yPercent: 46,
  },
  {
    id: 'rem',
    label: 'Cloud Canopy',
    subtitle: 'Connection with REM sleep',
    icon: 'cloud',
    title: 'Born Inside REM Architecture',
    body:
      'Lucid dreams are most closely associated with REM sleep, when the cortex shows wake-like desynchronized activity and vivid imagery thrives. Because REM sleep already carries high neural activation—alongside muscle atonia—the brain is uniquely poised for a rare crossover with conscious insight.',
    highlight: 'Most lucid dreams occur during the same active REM stage as sleep paralysis.',
    factTag: 'Carley & Farabi (2016); Ableidinger & Holzinger (2023)',
    xPercent: 28,
    yPercent: 76,
  },
  {
    id: 'prevalence',
    label: 'Pocket Clock',
    subtitle: 'How common is it?',
    icon: 'clock',
    title: 'More Common Than Once Thought',
    body:
      'Estimates cited in Ableidinger & Holzinger (2023) suggest that around 55% of people have experienced at least one lucid dream in their lifetime, and roughly 23% experience them regularly—about once a month or more.',
    highlight: 'Over half of people may experience lucidity at least once.',
    factTag: 'Prevalence cited in Ableidinger & Holzinger (2023)',
    xPercent: 71,
    yPercent: 76,
  },
  {
    id: 'research',
    label: 'Starlight Lantern',
    subtitle: 'What science investigates',
    icon: 'lantern',
    title: 'Studying Dreams in the Lab & Beyond',
    body:
      'Research on lucid dreaming combines large-scale self-report questionnaires, longitudinal dream journals, randomized trials, and observational EEG sleep-lab recordings. Despite growing interest, the review emphasizes that direct empirical studies examining lucid dreaming alongside sleep paralysis remain sparse and methodologically diverse.',
    highlight: 'Future studies need standardized tools to measure awareness reliably.',
    factTag: 'Ableidinger & Holzinger (2023)',
    xPercent: 50,
    yPercent: 59,
  },
];

export interface ComparisonDimension {
  id: string;
  label: string;
  paralysis: string;
  lucid: string;
  overlapNote: string;
  paralysisLevel: number; // Illustrative visual bar 0-100
  lucidLevel: number;
}

export const COMPARISON_DIMENSIONS: ComparisonDimension[] = [
  {
    id: 'awareness',
    label: 'Awareness',
    paralysis:
      'Heightened waking-like awareness of surroundings while still partially transitioning through REM sleep.',
    lucid:
      'Heightened metacognitive awareness inside a dream—knowing clearly, “I am dreaming right now.”',
    overlapNote: 'Both feature notably higher conscious awareness than ordinary non-lucid REM dreams.',
    paralysisLevel: 85,
    lucidLevel: 88,
  },
  {
    id: 'movement',
    label: 'Movement',
    paralysis:
      'Temporary inability to move the physical body or speak because REM muscle atonia persists into consciousness.',
    lucid:
      'Physical body remains in REM atonia as usual, yet the dreamer experiences fluid movement inside the dream body.',
    overlapNote: 'Physiologically, REM atonia protects the sleeping physical body in both states.',
    paralysisLevel: 8,
    lucidLevel: 76,
  },
  {
    id: 'emotion',
    label: 'Emotional Experience',
    paralysis:
      'Frequently unsettling, frightening, or distressing—linked in research with anxiety, helplessness, and poor sleep quality.',
    lucid:
      'Often reported as positive, curious, calming, or empowering—linked more with constructive daydreaming and sensory imagery.',
    overlapNote: 'Emotional tone is one of the sharpest contrasts highlighted by Ableidinger & Holzinger (2023).',
    paralysisLevel: 24,
    lucidLevel: 82,
  },
  {
    id: 'control',
    label: 'Dream Control',
    paralysis:
      'Marked by a perceived lack of control over body movement and unfolding hallucinations until the episode ends.',
    lucid:
      'Some dreamers can influence elements of the dream, though control is partial and does not happen in every lucid dream.',
    overlapNote: 'Scientific reviews warn against assuming lucidity automatically grants full dream control.',
    paralysisLevel: 12,
    lucidLevel: 62,
  },
  {
    id: 'rem',
    label: 'Relationship with REM Sleep',
    paralysis:
      'A dissociated REM state where muscle atonia and dream imagery intrude into waking consciousness (at sleep onset or waking).',
    lucid:
      'A dissociated REM state where waking-like self-reflection emerges within an active REM dream.',
    overlapNote: 'Both sit along the same permeable boundary between REM sleep and wakefulness.',
    paralysisLevel: 92,
    lucidLevel: 92,
  },
];

// PRISMA screening numbers directly from Ableidinger & Holzinger (2023) / PMC10218966
export const PRISMA_STEPS = [
  {
    step: '01',
    label: 'Records Identified',
    count: 107,
    detail:
      'Searched across 6 databases: MEDLINE (PubMed), Scopus, Web of Science, PsycInfo, PsycArticles, and PSYNDEX.',
  },
  {
    step: '02',
    label: 'After Duplicates Removed',
    count: 44,
    detail:
      'Unique documents remaining for title, abstract, and eligibility screening.',
  },
  {
    step: '03',
    label: 'Excluded During Screening',
    count: 35,
    detail:
      '20 lacked empirical measures (e.g., reviews, book chapters) and 15 did not measure both sleep paralysis and lucid dreaming.',
  },
  {
    step: '04',
    label: 'Final Included Studies',
    count: 10,
    detail:
      '9 retained from screening + 1 added via citation tracking (after removing 1 study with duplicate data).',
  },
];

// Prevalence & cited survey co-occurrence figures from Ableidinger & Holzinger (2023) / PMC10218966
export const PREVALENCE_DATA = [
  { label: 'At least 1 lucid dream\n(lifetime est.)', value: 55, color: '#8E6F88' },
  { label: 'Regular lucid dreams\n(≥ once a month)', value: 23, color: '#C9A9BC' },
];

export const COOCCURRENCE_DATA = [
  { label: 'Lucid dreams only', value: 50, color: '#8E6F88' },
  { label: 'Both LD & SP', value: 16.3, color: '#B48AA8' },
  { label: 'Sleep paralysis only', value: 7.6, color: '#E3B4C8' },
];

export const VERIFIED_CORRELATION_EXAMPLES = [
  {
    study: 'Conesa (2002)',
    design: 'Longitudinal case study',
    sample: 'n = 1',
    r: 0.31,
    note: '10-year dream-tracking case study examining LD & SP transitions.',
  },
  {
    study: 'Biehl (2022)',
    design: 'Online survey',
    sample: 'n = 436',
    r: 0.276,
    note: 'Positive, statistically significant correlation (p < 0.001).',
  },
];

export type EpistemicCategory = 'established' | 'correlation' | 'hypothesis' | 'open';

export interface EpistemicItem {
  category: EpistemicCategory;
  badge: string;
  title: string;
  detail: string;
  source: string;
}

export const EPISTEMIC_ITEMS: EpistemicItem[] = [
  {
    category: 'established',
    badge: 'Established Finding',
    title: 'Sleep is active and cyclic, not a switched-off brain',
    detail:
      'Normal adult sleep alternates between NREM (75%–80%) and REM (20%–25%) in cycles of roughly 90–120 minutes. Deep N3 sleep dominates early in the night, while REM episodes lengthen later.',
    source: 'Carley & Farabi (2016)',
  },
  {
    category: 'established',
    badge: 'Established Finding',
    title: 'REM sleep combines high cortical activity with muscle atonia',
    detail:
      'During REM sleep, EEG patterns resemble wakefulness while skeletal muscle tone drops profoundly—preventing most voluntary body movement.',
    source: 'Carley & Farabi (2016)',
  },
  {
    category: 'established',
    badge: 'Established Finding',
    title: 'Emotional tone and perceived control sharply differentiate SP and LD',
    detail:
      'While both are REM-linked states with heightened awareness, sleep paralysis is typically distressing and marked by immobility, whereas lucid dreaming is frequently experienced as positive or curious.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    category: 'correlation',
    badge: 'Observed Correlation',
    title: 'Sleep paralysis and lucid dreaming frequently correlate positively',
    detail:
      'Most of the 10 included studies in the 2023 review reported positive, statistically significant correlations between experiencing sleep paralysis and lucid dreaming (e.g., Biehl 2022: r = 0.276, p < 0.001; Conesa 2002: r = 0.31).',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    category: 'correlation',
    badge: 'Observed Correlation',
    title: 'Distinct psychological traits accompany each phenomenon',
    detail:
      'Research links dissociation to both states, while sleep paralysis correlates more strongly with anxiety and poor sleep quality, and lucid dreaming correlates with constructive daydreaming and sensory imagery.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    category: 'correlation',
    badge: 'Observed Correlation',
    title: 'Sleep disruption is linked to metabolic and hormonal changes',
    detail:
      'Altered or shortened sleep is associated with disrupted glucose regulation, insulin sensitivity, and shifts in appetite-regulating hormones such as leptin and ghrelin.',
    source: 'Carley & Farabi (2016)',
  },
  {
    category: 'hypothesis',
    badge: 'Scientific Hypothesis',
    title: 'Shared tendency toward “dissociated” REM states',
    detail:
      'A leading hypothesis proposes that people who experience both sleep paralysis and lucid dreaming may share an underlying readiness for hybrid states where features of wakefulness and REM sleep overlap.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    category: 'hypothesis',
    badge: 'Scientific Hypothesis',
    title: 'Metacognition may allow transitions between SP and LD',
    detail:
      'Some researchers hypothesize that remaining calm and reflective during sleep paralysis might help shift awareness into a dreamlike state—though rigorous controlled evidence for this remains limited.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    category: 'open',
    badge: 'Unanswered Question',
    title: 'Does one state actually cause the other?',
    detail:
      'Most available studies are cross-sectional surveys, so correlation cannot prove causation. Scientists still do not know whether sleep paralysis triggers lucid dreaming, vice versa, or whether a third factor drives both.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    category: 'open',
    badge: 'Unanswered Question',
    title: 'How can researchers standardize measurements across labs?',
    detail:
      'Because existing research spans single-person case studies (n = 1) to large surveys (n = 1,928) plus rare EEG studies, the field still lacks uniform definitions and standardized experimental methods.',
    source: 'Ableidinger & Holzinger (2023)',
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      'Roughly what share of total sleep time does NREM sleep represent in a healthy adult?',
    options: ['20%–25%', '45%–50%', '75%–80%', '90%–95%'],
    correctIndex: 2,
    explanation:
      'According to Carley & Farabi (2016), healthy adults spend approximately 75%–80% of total sleep time in NREM sleep (stages N1, N2, and N3) and the remaining 20%–25% in REM sleep.',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 2,
    question:
      'About how long does one complete NREM–REM sleep cycle typically last?',
    options: [
      '20 to 30 minutes',
      '45 to 60 minutes',
      '90 to 120 minutes',
      '3 to 4 hours',
    ],
    correctIndex: 2,
    explanation:
      'Normal adult sleep alternates dynamically between NREM and REM sleep in cycles lasting roughly 90 to 120 minutes across the night.',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 3,
    question:
      'Which two EEG waveforms are classic hallmarks of Stage N2 sleep that help protect sleep from outside noise?',
    options: [
      'Alpha bursts and gamma waves',
      'Sleep spindles and K-complexes',
      'Delta spikes and beta waves',
      'Sawtooth waves and slow eye rolls',
    ],
    correctIndex: 1,
    explanation:
      'Stage N2 is characterized by sleep spindles and K-complexes, which help maintain sleep continuity by dampening cortical responses to external sensory stimuli.',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 4,
    question:
      'Which statement best describes how deep N3 sleep and REM sleep are distributed across the night?',
    options: [
      'Both occur equally in every single cycle',
      'REM dominates early; deep N3 dominates right before morning',
      'Deep N3 dominates the first half; REM grows longer in the second half',
      'N3 only occurs once right before waking up',
    ],
    correctIndex: 2,
    explanation:
      'Deep slow-wave sleep (N3) is concentrated heavily in the first half of the night, whereas REM episodes lengthen and become more frequent in the second half.',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 5,
    question:
      'Why is a person unable to move their body during sleep paralysis?',
    options: [
      'The brain completely shuts down during the episode',
      'REM skeletal muscle atonia persists even though awareness returns',
      'Oxygen stops flowing to the muscles during Stage N3',
      'The circadian clock locks the spinal cord every hour',
    ],
    correctIndex: 1,
    explanation:
      'Sleep paralysis happens when normal REM-sleep muscle atonia temporarily overlaps with waking-like consciousness—so the mind feels alert while voluntary muscles remain paused.',
    source: 'Carley & Farabi (2016); Ableidinger & Holzinger (2023)',
  },
  {
    id: 6,
    question:
      'What physiological mechanism helps explain “incubus” hallucinations (a feeling of pressure on the chest)?',
    options: [
      'Heavy air pressure inside dark bedrooms',
      'REM atonia affecting auxiliary breathing muscles while the diaphragm keeps working',
      'Complete stopping of the heart during dreams',
      'Increased alpha waves inside the lungs',
    ],
    correctIndex: 1,
    explanation:
      'During REM atonia, auxiliary chest muscles relax while the diaphragm keeps breathing automatically. A partially awake mind can misinterpret this unfamiliar respiratory sensation as pressure on the chest.',
    source: 'Ableidinger & Holzinger (2023) & sleep physiology research',
  },
  {
    id: 7,
    question:
      'Sensations of floating, flying, falling, or out-of-body experiences during sleep paralysis are classified as:',
    options: [
      'Intruder hallucinations',
      'Incubus hallucinations',
      'Vestibular-motor hallucinations',
      'K-complex sensations',
    ],
    correctIndex: 2,
    explanation:
      'Vestibular-motor hallucinations involve altered perception of movement, balance, and spatial orientation—such as floating, spinning, or out-of-body feelings.',
    source: 'Sleep paralysis literature cited in review',
  },
  {
    id: 8,
    question:
      'What is the core scientific definition of a lucid dream?',
    options: [
      'Any dream you remember clearly the next morning',
      'A dream in which the dreamer becomes aware they are dreaming',
      'A dream that you can always control with 100% precision',
      'A dream that occurs exclusively during deep Stage N3 sleep',
    ],
    correctIndex: 1,
    explanation:
      'Lucid dreaming is defined by becoming aware that you are dreaming while the dream is happening. Controlling the dream is sometimes possible, but it is NOT guaranteed in every lucid dream.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    id: 9,
    question:
      'According to the Ableidinger & Holzinger (2023) systematic review, how many empirical studies met the final inclusion criteria?',
    options: ['10 studies', '44 studies', '107 studies', '250 studies'],
    correctIndex: 0,
    explanation:
      'The review initially identified 107 documents across 6 databases, narrowed them to 44 after duplicate removal, and ultimately included 10 empirical studies examining both sleep paralysis and lucid dreaming.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    id: 10,
    question:
      'What overall relationship did most of the 10 included studies find between sleep paralysis and lucid dreaming?',
    options: [
      'They never happen to the same person',
      'A strong negative correlation',
      'A positive and statistically significant correlation',
      'Proof that lucid dreaming directly causes sleep paralysis',
    ],
    correctIndex: 2,
    explanation:
      'Most reviewed studies reported a positive, statistically significant correlation (for instance, r = 0.276, p < 0.001 in Biehl 2022). However, correlation does not prove that one causes the other.',
    source: 'Ableidinger & Holzinger (2023)',
  },
  {
    id: 11,
    question:
      'Which brain structure acts as the central circadian clock modulating sleep–wake timing?',
    options: [
      'The Suprachiasmatic Nucleus (SCN)',
      'The occipital visual lobe',
      'The diaphragm nerve',
      'The spinal reflex arc',
    ],
    correctIndex: 0,
    explanation:
      'Carley & Farabi (2016) describe the suprachiasmatic nucleus (SCN) as the central circadian clock that modulates the sleep-promoting VLPO and coordinates daily sleep–wake timing.',
    source: 'Carley & Farabi (2016)',
  },
  {
    id: 12,
    question:
      'Which of the following is a major limitation highlighted by Ableidinger & Holzinger (2023)?',
    options: [
      'Too many identical large-scale clinical trials already exist',
      'Direct research studying both states is sparse and uses very diverse methods',
      'No participant has ever reported both phenomena',
      'Lucid dreaming cannot be studied scientifically',
    ],
    correctIndex: 1,
    explanation:
      'The authors emphasize that literature examining both states together is sparse (10 included studies) and methodologically heterogeneous (sample sizes from n = 1 to n = 1,928), calling for standardized research methods.',
    source: 'Ableidinger & Holzinger (2023)',
  },
];

export const REFERENCES = [
  {
    id: 'source-1',
    tag: 'Primary Source 1',
    authors: 'Ableidinger, S., & Holzinger, B.',
    year: '2023',
    title:
      'Sleep Paralysis and Lucid Dreaming—Between Waking and Dreaming: A Review about Two Extraordinary States.',
    journal: 'Journal of Clinical Medicine, 12(10), 3437.',
    doi: 'https://doi.org/10.3390/jcm12103437',
    url: 'https://www.mdpi.com/2077-0383/12/10/3437',
    pmcUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10218966/',
    summary:
      'Systematic PRISMA review across 6 databases (107 records identified, 10 empirical studies included) analyzing the overlap, emotional differences, and statistical correlations between sleep paralysis and lucid dreaming.',
  },
  {
    id: 'source-2',
    tag: 'Primary Source 2',
    authors: 'Carley, D. W., & Farabi, S. S.',
    year: '2016',
    title: 'Physiology of Sleep.',
    journal: 'Diabetes Spectrum, 29(1), 5–9.',
    doi: 'https://doi.org/10.2337/diaspect.29.1.5',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4755451/',
    summary:
      'Comprehensive review of human sleep architecture, NREM (N1–N3) and REM stages, 90–120 minute sleep cycles, ascending arousal and VLPO/SCN neurocircuitry, and metabolic/hormonal regulation.',
  },
];
