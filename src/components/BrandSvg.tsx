export function LogoMark({ size = 32, transparent = false }: { size?: number; transparent?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
      <rect
        width="512"
        height="512"
        rx="112"
        fill={transparent ? '#FFFFFF' : '#F3F7FB'}
        fillOpacity={transparent ? 0.28 : 1}
      />
      <rect x="14" y="14" width="484" height="484" rx="100" fill="none" stroke="#0B3C61" strokeOpacity={transparent ? 0.72 : 1} strokeWidth="12" />
      <path d="M150 262V338C150 384 362 384 362 338V262L256 316Z" fill="#072B47" />
      <path d="M256 130L440 222L256 314L72 222Z" fill="#0B3C61" />
      <path d="M256 130L440 222L256 314" fill="#186AA5" opacity=".45" />
      <path d="M402 232V330" stroke="#F6C83E" strokeWidth="12" strokeLinecap="round" />
      <path
        d="M402 328C405.52 361.0 413.0 368.48 446 372C413.0 375.52 405.52 383.0 402 416C398.48 383.0 391.0 375.52 358 372C391.0 368.48 398.48 361.0 402 328Z"
        fill="#F6C83E"
      />
      <path
        d="M300 70C301.76 86.5 305.5 90.24 322 92C305.5 93.76 301.76 97.5 300 114C298.24 97.5 294.5 93.76 278 92C294.5 90.24 298.24 86.5 300 70Z"
        fill="#186AA5"
      />
      <path
        d="M118 134C119.28 146.0 122.0 148.72 134 150C122.0 151.28 119.28 154.0 118 166C116.72 154.0 114.0 151.28 102 150C114.0 148.72 116.72 146.0 118 134Z"
        fill="#F6C83E"
      />
    </svg>
  );
}

export function HeroLogo() {
  return (
    <svg viewBox="0 0 860 220" role="img" aria-label="Logo EduTech 4 ULIS by EduSpark" className="block h-auto w-full">
      <g transform="translate(24 24) scale(.3125)">
        <rect width="512" height="512" rx="112" fill="#FFFFFF" />
        <rect x="14" y="14" width="484" height="484" rx="100" fill="none" stroke="#0B3C61" strokeWidth="12" />
        <path d="M150 262V338C150 384 362 384 362 338V262L256 316Z" fill="#072B47" />
        <path d="M256 130L440 222L256 314L72 222Z" fill="#0B3C61" />
        <path d="M256 130L440 222L256 314" fill="#186AA5" opacity=".45" />
        <path d="M402 232V330" stroke="#F6C83E" strokeWidth="12" strokeLinecap="round" />
        <path
          d="M402 328C405.52 361.0 413.0 368.48 446 372C413.0 375.52 405.52 383.0 402 416C398.48 383.0 391.0 375.52 358 372C391.0 368.48 398.48 361.0 402 328Z"
          fill="#F6C83E"
        />
        <path
          d="M300 70C301.76 86.5 305.5 90.24 322 92C305.5 93.76 301.76 97.5 300 114C298.24 97.5 294.5 93.76 278 92C294.5 90.24 298.24 86.5 300 70Z"
          fill="#186AA5"
        />
        <path
          d="M118 134C119.28 146.0 122.0 148.72 134 150C122.0 151.28 119.28 154.0 118 166C116.72 154.0 114.0 151.28 102 150C114.0 148.72 116.72 146.0 118 134Z"
          fill="#F6C83E"
        />
      </g>
      <text x="210" y="116" fontFamily="Be Vietnam Pro, Arial, sans-serif" fontWeight="800" fontSize="72" fill="#0B3C61">
        Edu<tspan fill="#186AA5">Tech</tspan> 4 ULIS
      </text>
      <text x="214" y="164" fontFamily="Be Vietnam Pro, Arial, sans-serif" fontWeight="600" fontSize="28" fill="#4B6478">
        Nhóm EduSpark · Kết nối tri thức
      </text>
    </svg>
  );
}

export function BenefitsBanner() {
  return (
    <div
      className="mb-5 overflow-hidden rounded-xl bg-[var(--blue)] text-[var(--onblue)]"
      role="img"
      aria-label="Minh họa: ý tưởng, công cụ EdTech, giờ học sinh động"
    >
      <svg viewBox="0 0 900 190" className="block h-auto w-full">
        <rect width="900" height="190" fill="#0B3C61" />
        <g fontFamily="Be Vietnam Pro,Arial" fontWeight="700" textAnchor="middle">
          <circle cx="150" cy="78" r="42" fill="#F6C83E" />
          <path d="M150 54a17 17 0 0 1 10 31c-3 2.5-4 5-4 8.5h-12c0-3.5-1-6-4-8.5a17 17 0 0 1 10-31z" fill="#0B3C61" />
          <rect x="143" y="97" width="14" height="5" rx="2.5" fill="#0B3C61" />
          <text x="150" y="152" fill="#fff" fontSize="16">
            Ý tưởng
          </text>
          <rect x="370" y="36" width="160" height="96" rx="10" fill="#fff" />
          <rect x="384" y="50" width="62" height="31" rx="5" fill="#159A84" />
          <rect x="454" y="50" width="62" height="31" rx="5" fill="#F6C83E" />
          <rect x="384" y="88" width="62" height="31" rx="5" fill="#F6C83E" />
          <rect x="454" y="88" width="62" height="31" rx="5" fill="#159A84" />
          <text x="450" y="160" fill="#fff" fontSize="16">
            Công cụ EdTech
          </text>
          <circle cx="750" cy="62" r="17" fill="#F6C83E" />
          <circle cx="705" cy="94" r="14" fill="#159A84" />
          <circle cx="795" cy="94" r="14" fill="#DCEBF7" />
          <path d="M726 138q24-35 48 0z" fill="#F6C83E" />
          <path d="M684 138q21-28 42 0zM774 138q21-28 42 0z" fill="#159A84" />
          <text x="750" y="168" fill="#fff" fontSize="16">
            Giờ học sinh động
          </text>
        </g>
        <path
          d="M210 78h115M320 72l8 6-8 6M560 78h80M634 72l8 6-8 6"
          stroke="#F6C83E"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function WordwallIllustration() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full">
      <g fill="#fff" stroke="#0B3C61" strokeWidth="3">
        <rect x="20" y="18" width="50" height="28" rx="6" />
        <rect x="20" y="74" width="50" height="28" rx="6" />
        <rect x="130" y="18" width="50" height="28" rx="6" />
        <rect x="130" y="74" width="50" height="28" rx="6" />
      </g>
      <path d="M70 32L130 88M70 88L130 32" stroke="#159A84" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function BlooketIllustration() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full">
      <rect x="60" y="30" width="80" height="64" rx="14" fill="#0B3C61" />
      <circle cx="82" cy="58" r="9" fill="#fff" />
      <circle cx="118" cy="58" r="9" fill="#fff" />
      <circle cx="84" cy="59" r="4" fill="#0B3C61" />
      <circle cx="120" cy="59" r="4" fill="#0B3C61" />
      <path d="M88 78q12 8 24 0" stroke="#F6C83E" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M100 30V16" stroke="#0B3C61" strokeWidth="4" />
      <circle cx="100" cy="14" r="6" fill="#F6C83E" />
    </svg>
  );
}

export function QuizizzIllustration() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full">
      <g fill="#fff" stroke="#0B3C61" strokeWidth="3">
        <rect x="30" y="16" width="140" height="24" rx="8" />
        <rect x="30" y="48" width="140" height="24" rx="8" />
        <rect x="30" y="80" width="140" height="24" rx="8" />
      </g>
      <circle cx="48" cy="60" r="7" fill="#159A84" />
      <path d="M62 60h70" stroke="#0B3C61" strokeWidth="4" strokeLinecap="round" />
      <path d="M42 28l5 5 9-10" stroke="#159A84" strokeWidth="3" fill="none" />
    </svg>
  );
}

export function PadletIllustration() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full">
      <rect x="22" y="20" width="52" height="48" fill="#fff" transform="rotate(-6 48 44)" />
      <rect x="78" y="14" width="52" height="48" fill="#D5ECEA" transform="rotate(4 104 38)" />
      <rect x="128" y="44" width="52" height="48" fill="#DCEBF7" transform="rotate(-3 154 68)" />
      <rect x="56" y="66" width="52" height="44" fill="#fff" transform="rotate(3 82 88)" />
      <path d="M32 36h30M88 30h30M138 60h30M66 84h30" stroke="#0B3C61" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function AiIllustration() {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full">
      <rect x="34" y="22" width="110" height="54" rx="14" fill="#fff" stroke="#0B3C61" strokeWidth="3" />
      <path d="M60 76l-8 16 24-16z" fill="#fff" stroke="#0B3C61" strokeWidth="3" />
      <path d="M52 40h70M52 56h44" stroke="#0B3C61" strokeWidth="4" strokeLinecap="round" />
      <path d="M160 50l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#F6C83E" />
    </svg>
  );
}
