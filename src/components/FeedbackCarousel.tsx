import { useEffect, useState } from 'react';
import { FeedbackItem } from '../data/edutechData';

interface FeedbackCarouselProps {
  items: FeedbackItem[];
}

export function FeedbackCarousel({ items }: FeedbackCarouselProps) {
  const [perView, setPerView] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768 ? 2 : 1
  );
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onResize = () => {
      setPerView(window.innerWidth >= 768 ? 2 : 1);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const maxIndex = Math.max(0, items.length - perView);

  useEffect(() => {
    if (index > maxIndex) {
      setIndex(maxIndex);
    }
  }, [index, maxIndex]);

  useEffect(() => {
    if (paused || maxIndex <= 0) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3600);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  const goPrev = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const goNext = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${(index * 100) / perView}%)`,
          }}
        >
          {items.map((fb, idx) => (
            <div
              key={`${fb.name}-${idx}`}
              className="shrink-0 px-2"
              style={{ width: `${100 / perView}%` }}
            >
              <div className="flex h-full items-center gap-4 rounded-2xl border border-white/85 bg-white/75 p-4 shadow-[0_8px_24px_rgba(11,60,97,0.07)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(11,60,97,0.12)]">
                {/* Portrait avatar frame zoomed toward subject's face */}
                <div
                  className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl text-center sm:h-28 sm:w-28 ${
                    fb.avatar
                      ? 'border-2 border-white/90 bg-[#E6F1F8] shadow-xs'
                      : 'border-2 border-dashed border-[#186AA5]/40 bg-[#F3F8FC]/90'
                  }`}
                >
                  {fb.avatar ? (
                    <img
                      src={fb.avatar}
                      alt={fb.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{
                        objectPosition: fb.avatarFocus || '50% 25%',
                        transformOrigin: fb.avatarFocus || '50% 25%',
                        transform: fb.avatarScale ? `scale(${fb.avatarScale})` : undefined,
                      }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <svg
                        viewBox="0 0 24 24"
                        className="h-8 w-8 text-[#186AA5]/65"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8.5" r="3.5" />
                        <path d="M5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5" strokeLinecap="round" />
                      </svg>
                      <span className="mt-1 px-1 text-[11px] font-semibold text-[var(--mut)]">
                        Ảnh đại diện
                      </span>
                    </>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-1 text-[13px]">
                    {'⭐'.repeat(Math.max(1, Math.min(5, fb.stars | 0)))}
                  </div>
                  <p className="m-0 mb-2 text-[14px] leading-relaxed text-[var(--ink)]">
                    “{fb.text}”
                  </p>
                  <div className="text-[13px] font-bold text-[var(--blue)]">
                    {fb.name}{' '}
                    <span className="font-medium text-[var(--mut)]">· {fb.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls & Dots */}
      {maxIndex > 0 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Phản hồi trước"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/85 bg-white/70 text-[16px] font-bold text-[var(--blue)] shadow-xs backdrop-blur-sm transition hover:bg-white"
          >
            ‹
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 cursor-pointer rounded-full border-0 transition-all ${
                  i === index
                    ? 'w-6 bg-[var(--blue)]'
                    : 'w-2.5 bg-[var(--blue)]/30 hover:bg-[var(--blue)]/55'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Phản hồi tiếp theo"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-white/85 bg-white/70 text-[16px] font-bold text-[var(--blue)] shadow-xs backdrop-blur-sm transition hover:bg-white"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
