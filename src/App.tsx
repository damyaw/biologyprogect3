import { Atmosphere } from './components/Atmosphere';
import { FloatingNav } from './components/FloatingNav';
import { HeroSection } from './components/HeroSection';
import { SectionSleep } from './components/SectionSleep';
import { SectionParalysis } from './components/SectionParalysis';
import { SectionLucidDream } from './components/SectionLucidDream';
import { SectionComparison } from './components/SectionComparison';
import { SectionResearch } from './components/SectionResearch';
import { SectionQuiz } from './components/SectionQuiz';
import { ReferencesFooter } from './components/ReferencesFooter';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FFF8F5] text-[#493747] selection:bg-[#E9E0F5] selection:text-[#493747]">
      {/* Subtle museum-paper texture overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Dreamy background stars & drifting pastel washes */}
      <Atmosphere />

      {/* Floating pill navigation & exploration progress indicator */}
      <FloatingNav />

      <main className="relative z-10">
        <HeroSection
          onExploreScience={() => scrollToSection('sleep')}
          onEnterDream={() => scrollToSection('lucid')}
        />
        <SectionSleep />
        <SectionParalysis />
        <SectionLucidDream />
        <SectionComparison />
        <SectionResearch />
        <SectionQuiz />
      </main>

      <ReferencesFooter />
    </div>
  );
}
