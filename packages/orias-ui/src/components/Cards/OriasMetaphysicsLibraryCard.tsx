import type { ReactNode } from 'react';

export interface OriasMetaphysicsLibraryCardProps {
  /** Category eyebrow (e.g. `'Astrology · Guides'`, `'BaZi · Empat Pilar'`, `'Zi Wei · Ming Pan'`) */
  category: string;
  /** Optional reading time caption (e.g. `'7 min read'`) */
  readingTime?: string;
  /** Article headline */
  title: string;
  /** Concise 2–3 line article summary */
  excerpt: string;
  /** Optional custom icon or system artwork (e.g. `<OriasAstrologyIcon />`, `<OriasBaziArtwork />`) */
  icon?: ReactNode;
  /** Optional 3D arcane seal character or short mark (e.g. `'✦'`, `'八字'`, `'紫微'`, `'Φ'`, `'☉'`) */
  seal?: string;
  /** Optional short topical keywords shown cleanly in the footer */
  tags?: readonly string[];
  /** Action CTA text (default `'Baca'`) */
  ctaLabel?: string;
  /** Optional link href (renders `<a>` when provided) */
  href?: string;
  /** Click handler when the scroll card is triggered */
  onClick?: () => void;
  /** Optional bookmark state */
  bookmarked?: boolean;
  /** Optional bookmark toggle callback */
  onBookmarkToggle?: (next: boolean) => void;
  className?: string;
  testId?: string;
}

const SCROLL_RIM =
  'linear-gradient(135deg, #6A3EE6 0%, #49A6F2 48%, #FFD426 100%)';
const SCROLL_SURFACE =
  'linear-gradient(170deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 84%, #FFFDF4 100%)';
const SCROLL_SHADOW =
  '0 5px 0 rgba(196, 184, 240, 0.72), 0 16px 30px -20px rgba(64, 34, 152, 0.28)';

function ScrollStar({
  cx,
  cy,
  r = 4.5,
  fill = '#FFD426',
  stroke = '#B45309',
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const k = r * 0.28;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + k * 0.5} ${cy - k * 0.5} ${cx + r} ${cy}`,
    `Q ${cx + k * 0.5} ${cy + k * 0.5} ${cx} ${cy + r}`,
    `Q ${cx - k * 0.5} ${cy + k * 0.5} ${cx - r} ${cy}`,
    `Q ${cx - k * 0.5} ${cy - k * 0.5} ${cx} ${cy - r} Z`,
  ].join(' ');
  return <path d={d} fill={fill} stroke={stroke} strokeWidth="1.05" strokeLinejoin="round" />;
}

/**
 * OriasMetaphysicsLibraryCard — Universal Magical-Playful Enchanted Scroll Library Card
 * Designed for encyclopedia & article directories across all Orias Metaphysics systems.
 * Features sculpted 3D gilded Archmage scroll rollers on both ends, celestial starlight
 * corner filigree, carved arcane stamp seal, bookmark toggle, and compact mobile-first proportions.
 */
export function OriasMetaphysicsLibraryCard({
  category,
  readingTime,
  title,
  excerpt,
  icon,
  seal = '✦',
  tags,
  ctaLabel = 'Baca',
  href,
  onClick,
  bookmarked = false,
  onBookmarkToggle,
  className = '',
  testId = 'orias-metaphysics-library-card',
}: OriasMetaphysicsLibraryCardProps) {
  const Tag = href ? 'a' : 'article';
  const interactiveProps = href
    ? { href, onClick }
    : onClick
      ? {
          role: 'button' as const,
          tabIndex: 0,
          onClick,
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick();
            }
          },
        }
      : {};

  return (
    <Tag
      {...interactiveProps}
      data-testid={testId}
      className={`group relative flex items-stretch h-full text-left focus:outline-none transition-transform duration-200 hover:-translate-y-1 ${
        href || onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Left 3D Gilded Archmage Scroll Roller Rod */}
      <div
        aria-hidden="true"
        className="relative z-20 -mr-1.5 flex flex-col items-center justify-between py-0.5 select-none"
      >
        {/* Top Golden Finial Knob */}
        <span className="relative h-2.5 w-3.5 rounded-t-full border border-[#C68A00] bg-gradient-to-b from-[#FFF9D6] via-[#FFD426] to-[#E5A800] shadow-xs">
          <span className="absolute top-0.5 left-1 h-1 w-1 rounded-full bg-white/90" />
        </span>
        {/* Sculpted Prism-Lavender Roller Shaft with Twin Gold Silk Collar Rings */}
        <span className="relative flex flex-1 w-3 flex-col items-center justify-between py-2.5 rounded-full border-[1.5px] border-[#C4B2F8] bg-gradient-to-r from-[#EAE3FF] via-[#FFFFFF] to-[#DDD2FB] shadow-[0_4px_0_rgba(182,166,240,0.58)]">
          <span className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B00] via-[#FFE678] to-[#D99B00]" />
          <span className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B00] via-[#FFE678] to-[#D99B00]" />
        </span>
        {/* Bottom Golden Finial Knob */}
        <span className="h-2.5 w-3.5 rounded-b-full border border-[#C68A00] bg-gradient-to-t from-[#FFF9D6] via-[#FFD426] to-[#E5A800] shadow-xs" />
      </div>

      {/* Center Enchanted Scroll Parchment Body */}
      <div
        className="relative flex-1 my-1 rounded-[15px] p-[1.85px]"
        style={{
          background: SCROLL_RIM,
          boxShadow: SCROLL_SHADOW,
        }}
      >
        {/* Playful Corner Citrine Star Perched on Outer Rim */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 right-3.5 z-30"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <ScrollStar cx={7} cy={7} r={5.4} />
          </svg>
        </span>

        <div
          className="relative h-full rounded-[13.25px] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col justify-between gap-3 text-[#1A1429]"
          style={{ background: SCROLL_SURFACE }}
        >
          {/* Delicate Inner Arcane Hairline Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] rounded-[9.5px] border border-[#ECE4FB]"
          />

          {/* Playful Static 3D Celestial Stardust & Crescent Scene Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[13.25px]"
          >
            <svg
              viewBox="0 0 170 90"
              fill="none"
              className="absolute right-1 top-1 h-20 w-36 opacity-75"
            >
              {/* Flowing Stardust Ribbon Arc */}
              <path
                d="M 28 16 Q 92 48 158 14"
                stroke="#DFD4FC"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              {/* Soft Pastel Crescent Moon Charm */}
              <path
                d="M 134 22 A 11 11 0 1 0 134 44 A 8 8 0 1 1 134 22 Z"
                fill="#FFF5C4"
                stroke="#E0A500"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              {/* Orbiting Stardust Gems */}
              <ScrollStar cx={96} cy={30} r={4.1} fill="#7DC5FA" stroke="#2563EB" />
              <ScrollStar cx={150} cy={50} r={3.4} fill="#DDD6FE" stroke="#6D3AE6" />
              <circle cx="72" cy="22" r="2.2" fill="#FFD426" />
              <circle cx="118" cy="48" r="1.8" fill="#93D2FF" />
            </svg>
          </div>

          {/* Content Top & Middle */}
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {/* 3D Sculpted Icon Medallion */}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-[#DFD4FC] bg-gradient-to-br from-[#FFFFFF] via-[#F7F3FF] to-[#FFFDF2] shadow-[0_2.5px_0_rgba(202,190,240,0.6)]">
                  {icon ?? (
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <ScrollStar cx={10} cy={10} r={7.2} fill="#FFD426" stroke="#6D3AE6" />
                      <circle cx="10" cy="10" r="2.1" fill="#FFFFFF" />
                    </svg>
                  )}
                </span>
                <span className="font-mono text-[10.5px] font-extrabold tracking-wide text-[#5227CC] truncate">
                  {category}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {readingTime && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E6DFFA] bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-[#646B82]">
                    <span aria-hidden="true" className="text-[#D99B00]">✦</span>
                    <span>{readingTime}</span>
                  </span>
                )}
                {onBookmarkToggle && (
                  <button
                    type="button"
                    aria-label={bookmarked ? 'Hapus bookmark' : 'Simpan artikel'}
                    aria-pressed={bookmarked}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onBookmarkToggle(!bookmarked);
                    }}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all cursor-pointer ${
                      bookmarked
                        ? 'border-[#F6DC84] bg-[#FFFBEB] text-[#D97706] shadow-[0_2px_0_rgba(246,220,132,0.6)]'
                        : 'border-[#E5DCFA] bg-white/95 text-[#7A819A] hover:border-[#C4B5FD] hover:text-[#5227CC]'
                    }`}
                  >
                    <svg
                      width="12.5"
                      height="12.5"
                      viewBox="0 0 16 16"
                      fill={bookmarked ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    >
                      <path
                        d="M4 2.5H12V13.5L8 10.8L4 13.5V2.5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <h3 className="font-display text-[15px] sm:text-base font-extrabold text-[#1A1429] leading-snug group-hover:text-[#5227CC] transition-colors">
              {title}
            </h3>

            <p className="text-xs leading-relaxed text-[#5A627A] line-clamp-2 sm:line-clamp-3">
              {excerpt}
            </p>
          </div>

          {/* Footer: Carved 3D Arcane Seal + Topical Tags + Tactile Read Pill */}
          <div className="relative z-10 pt-2.5 border-t border-[#EFEAF9] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {seal && (
                <span
                  translate="no"
                  className="notranslate relative inline-flex h-7 min-w-[28px] shrink-0 items-center justify-center rounded-[8px] border-[1.6px] border-[#7C5AF0] bg-gradient-to-br from-[#FFFFFF] via-[#F5F0FF] to-[#EBF6FF] px-1.5 font-display text-[10px] font-black text-[#5227CC] shadow-[0_2.5px_0_rgba(186,170,242,0.72)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[2px] rounded-[5px] border border-[#7C5AF0]/20"
                  />
                  <span>{seal}</span>
                </span>
              )}

              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-1 min-w-0">
                  {tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E6DFFA] bg-white/95 px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#6E678A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#DFD4FC] bg-[#F5F1FF] px-2.5 py-1 font-display text-[11.5px] font-extrabold text-[#5227CC] shadow-[0_2px_0_rgba(202,190,240,0.6)] transition-all group-hover:bg-[#5227CC] group-hover:text-white group-hover:border-[#5227CC]">
              <span>{ctaLabel}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path
                  d="M5 11L11 5M11 5H6.5M11 5V9.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {/* Right 3D Gilded Archmage Scroll Roller Rod */}
      <div
        aria-hidden="true"
        className="relative z-20 -ml-1.5 flex flex-col items-center justify-between py-0.5 select-none"
      >
        <span className="relative h-2.5 w-3.5 rounded-t-full border border-[#C68A00] bg-gradient-to-b from-[#FFF9D6] via-[#FFD426] to-[#E5A800] shadow-xs">
          <span className="absolute top-0.5 left-1 h-1 w-1 rounded-full bg-white/90" />
        </span>
        <span className="relative flex flex-1 w-3 flex-col items-center justify-between py-2.5 rounded-full border-[1.5px] border-[#C4B2F8] bg-gradient-to-l from-[#EAE3FF] via-[#FFFFFF] to-[#DDD2FB] shadow-[0_4px_0_rgba(182,166,240,0.58)]">
          <span className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B00] via-[#FFE678] to-[#D99B00]" />
          <span className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B00] via-[#FFE678] to-[#D99B00]" />
        </span>
        <span className="h-2.5 w-3.5 rounded-b-full border border-[#C68A00] bg-gradient-to-t from-[#FFF9D6] via-[#FFD426] to-[#E5A800] shadow-xs" />
      </div>
    </Tag>
  );
}
