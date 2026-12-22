import { ExternalLink, Moon, BookOpen } from 'lucide-react';
import { REFERENCES } from '../data/scienceData';

export function ReferencesFooter() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="references"
      className="relative border-t border-[#C9A9BC]/40 px-6 pt-20 pb-14 md:px-12 lg:px-16"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,248,245,0.96) 0%, #FCEBF1 60%, #F8DCE8 100%)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-[#7A6496]">
              <BookOpen className="h-4 w-4" />
              <span className="editorial-label">References &amp; Primary Sources</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#493747] sm:text-5xl">
              Grounded in Peer-Reviewed Science
            </h2>
          </div>

          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#493747]/30 bg-[#FFF8F5]/80 px-5 py-2.5 text-xs font-semibold text-[#493747] transition-colors hover:bg-[#493747] hover:text-[#FFF8F5] sm:self-auto"
          >
            <Moon className="h-3.5 w-3.5" />
            <span>Back to Beginning</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {REFERENCES.map((ref) => (
            <article
              key={ref.id}
              className="glass-cream flex flex-col justify-between rounded-[2rem] p-7"
            >
              <div>
                <span className="rounded-full bg-[#E9E0F5] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#493747]">
                  {ref.tag}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-[#493747]">
                  {ref.title}
                </h3>
                <p className="mt-2 text-sm text-[#5C4659]">
                  {ref.authors} ({ref.year}). <em>{ref.journal}</em>
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#644E61]">
                  {ref.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-[#C9A9BC]/35 pt-4">
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#493747] px-4 py-2 text-xs font-medium text-[#FFF8F5] transition-colors hover:bg-[#372835]"
                >
                  <span>Open Original Paper</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                {'pmcUrl' in ref && ref.pmcUrl && (
                  <a
                    href={ref.pmcUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A9BC] bg-[#FFF8F5] px-4 py-2 text-xs font-medium text-[#493747] transition-colors hover:bg-[#E9E0F5]"
                  >
                    <span>PubMed Central Mirror</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C9A9BC]/40 pt-7 text-xs text-[#644E61] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <Moon className="h-4 w-4 text-[#7A6496]" />
            <span className="font-serif text-base italic text-[#493747]">
              Between Two Worlds
            </span>
            <span>— Educational Digital Science Exhibition</span>
          </div>
          <p className="max-w-md sm:text-right">
            Educational resource only—not a medical diagnosis or treatment
            tool. All scientific figures and claims reflect the cited primary
            papers.
          </p>
        </div>
      </div>
    </footer>
  );
}
