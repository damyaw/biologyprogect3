import { useMemo } from 'react';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  kind: 'dot' | 'sparkle';
}

export function Atmosphere() {
  const stars = useMemo<StarSpec[]>(() => {
    // Deterministic gentle starfield distribution
    const items: StarSpec[] = [];
    for (let i = 0; i < 34; i += 1) {
      const seedA = (i * 37 + 13) % 100;
      const seedB = (i * 53 + 29) % 100;
      items.push({
        id: i,
        left: `${seedA}%`,
        top: `${seedB}%`,
        size: i % 5 === 0 ? 11 : i % 3 === 0 ? 4 : 2.5,
        delay: `${(i % 7) * 0.8}s`,
        duration: `${4.5 + (i % 4) * 1.2}s`,
        kind: i % 5 === 0 ? 'sparkle' : 'dot',
      });
    }
    return items;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Delicate dreamy ambient washes */}
      <div
        className="organic-blob-1 animate-drift-cloud absolute -top-28 -left-24 h-[520px] w-[520px] opacity-55"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, #F8DCE8 0%, rgba(248, 220, 232, 0.25) 55%, transparent 78%)',
        }}
      />
      <div
        className="organic-blob-2 animate-drift-cloud absolute top-[18%] -right-32 h-[580px] w-[580px] opacity-50"
        style={{
          animationDelay: '-11s',
          background:
            'radial-gradient(circle at 55% 45%, #E9E0F5 0%, rgba(233, 224, 245, 0.22) 55%, transparent 78%)',
        }}
      />
      <div
        className="organic-blob-1 animate-drift-cloud absolute bottom-[8%] left-[12%] h-[460px] w-[620px] opacity-45"
        style={{
          animationDelay: '-18s',
          background:
            'radial-gradient(circle at 50% 50%, #F3C9D9 0%, rgba(252, 235, 241, 0.16) 60%, transparent 80%)',
        }}
      />

      {/* Twinkling stars & delicate sparkles */}
      {stars.map((star) =>
        star.kind === 'sparkle' ? (
          <svg
            key={star.id}
            viewBox="0 0 24 24"
            width={star.size}
            height={star.size}
            className="animate-twinkle-soft absolute text-[#C9A9BC]"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            <path
              fill="currentColor"
              d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
            />
          </svg>
        ) : (
          <span
            key={star.id}
            className="animate-twinkle-soft absolute rounded-full bg-[#C9A9BC]"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ),
      )}
    </div>
  );
}
