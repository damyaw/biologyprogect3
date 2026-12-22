import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/scienceData';

export function SectionQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;

  const score = answers.reduce((acc, chosen, idx) => {
    return acc + (chosen === QUIZ_QUESTIONS[idx].correctIndex ? 1 : 0);
  }, 0);

  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (isAnswered ? 1 : 0)) / total) * 100);

  const handleChoose = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => [...prev, optionIndex]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  const scoreMessage = (() => {
    const pct = Math.round((score / total) * 100);
    if (pct >= 90) {
      return {
        title: 'Lucid Scholar',
        text: 'Remarkable command of sleep architecture, REM dissociation, and research limits. You read the threshold between worlds like a scientist.',
      };
    }
    if (pct >= 70) {
      return {
        title: 'Thoughtful Explorer',
        text: 'Strong understanding of both papers! You clearly separate myths from evidence across sleep paralysis, lucid dreaming, and sleep cycles.',
      };
    }
    if (pct >= 45) {
      return {
        title: 'Curious Dreamer',
        text: 'Solid start! Revisit the interactive hypnogram and research panels above to catch a few subtle distinctions.',
      };
    }
    return {
      title: 'Beginning the Journey',
      text: 'Sleep science is full of surprising discoveries. Explore the sections above and give the quiz another try anytime.',
    };
  })();

  return (
    <section
      id="quiz"
      className="relative px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      style={{
        background:
          'linear-gradient(180deg, rgba(252,235,241,0.5) 0%, rgba(233,224,245,0.56) 55%, rgba(255,248,245,0.95) 100%)',
      }}
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="editorial-label">Section F — Test Your Knowledge</span>
          <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.7rem)] font-light leading-[0.98] text-[#493747]">
            Quiet Reflections &amp;{' '}
            <span className="italic font-normal text-[#6B528A]">Quiz</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5C4659]">
            Twelve evidence-based questions drawn directly from Carley &amp;
            Farabi (2016) and Ableidinger &amp; Holzinger (2023). Receive
            immediate explanations after every answer.
          </p>
        </motion.div>

        <div className="glass-cream mt-12 rounded-[2.4rem] p-6 sm:p-10">
          {/* Progress header */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#644E61]">
              {finished
                ? 'Quiz Complete'
                : `Question ${currentIndex + 1} of ${total}`}
            </span>
            <span className="text-xs font-semibold tabular-nums text-[#7A6496]">
              {progressPercent}%
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#FCEBF1]">
            <motion.div
              className="h-full rounded-full bg-[#493747]"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div
                key={currentQ.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
                className="mt-8"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E6F88]">
                  Source: {currentQ.source}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#493747] sm:text-3xl">
                  {currentQ.question}
                </h3>

                <div className="mt-7 space-y-3">
                  {currentQ.options.map((option, idx) => {
                    const isPicked = selectedOption === idx;
                    const isRightOption = idx === currentQ.correctIndex;

                    let style =
                      'border-[#C9A9BC]/45 bg-[#FFF8F5]/85 text-[#493747] hover:border-[#7A6496] hover:bg-[#FCEBF1]/65';
                    if (isAnswered) {
                      if (isRightOption) {
                        style =
                          'border-[#5E7A69] bg-[#EAF2EC] text-[#2F4639] font-medium';
                      } else if (isPicked) {
                        style =
                          'border-[#A85F75] bg-[#FCE7ED] text-[#5C2B3B]';
                      } else {
                        style =
                          'border-[#C9A9BC]/25 bg-[#FFF8F5]/45 text-[#7F677B] opacity-70';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleChoose(idx)}
                        disabled={isAnswered}
                        className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-sm transition-all ${style}`}
                      >
                        <span className="flex items-center gap-3.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/25 font-serif text-sm italic">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{option}</span>
                        </span>
                        {isAnswered && isRightOption && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4B6E59]" />
                        )}
                        {isAnswered && isPicked && !isRightOption && (
                          <XCircle className="h-5 w-5 shrink-0 text-[#9B4D65]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Immediate explanation box */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`mt-6 rounded-2xl p-5 text-sm leading-relaxed ${
                        isCorrect
                          ? 'border border-[#5E7A69]/30 bg-[#EAF2EC]/85 text-[#2F4639]'
                          : 'border border-[#A85F75]/30 bg-[#FCE7ED]/85 text-[#4D2633]'
                      }`}
                    >
                      <p className="font-semibold">
                        {isCorrect
                          ? 'Correct!'
                          : 'Not quite — here is what the research says:'}
                      </p>
                      <p className="mt-1.5">{currentQ.explanation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-7 flex items-center justify-between">
                  <span className="text-xs text-[#7F677B]">
                    Score so far:{' '}
                    <strong className="font-semibold text-[#493747]">
                      {score}
                    </strong>{' '}
                    / {answers.length}
                  </span>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!isAnswered}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                      isAnswered
                        ? 'bg-[#493747] text-[#FFF8F5] shadow-md hover:bg-[#372835]'
                        : 'cursor-not-allowed bg-[#C9A9BC]/35 text-[#7F677B]'
                    }`}
                  >
                    <span>
                      {currentIndex + 1 < total ? 'Next Question' : 'View Final Score'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="mt-8 py-6 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E9E0F5] text-[#6B528A]">
                  <Sparkles className="h-7 w-7" />
                </div>

                <p className="mt-5 editorial-label">Your Exhibition Score</p>
                <p className="mt-2 font-serif text-6xl font-light text-[#493747] sm:text-7xl">
                  {score}{' '}
                  <span className="text-3xl italic text-[#8E6F88]">
                    / {total}
                  </span>
                </p>

                <h3 className="mt-4 font-serif text-3xl font-medium italic text-[#6B528A]">
                  {scoreMessage.title}
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#5C4659]">
                  {scoreMessage.text}
                </p>

                {/* Question-by-question mini dot review */}
                <div className="mx-auto mt-7 flex max-w-md flex-wrap justify-center gap-2">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const right = answers[idx] === q.correctIndex;
                    return (
                      <span
                        key={q.id}
                        title={`Q${idx + 1}: ${right ? 'Correct' : 'Incorrect'}`}
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                          right
                            ? 'bg-[#EAF2EC] text-[#355442] border border-[#5E7A69]/35'
                            : 'bg-[#FCE7ED] text-[#7D3A4F] border border-[#A85F75]/35'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#493747] px-7 py-3.5 text-sm font-medium text-[#FFF8F5] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#372835]"
                >
                  <RotateCcw className="h-4 w-4 text-[#F8DCE8]" />
                  <span>Restart Quiz</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
