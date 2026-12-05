import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  ARTICLE_FONT_SCALE_SPECS,
  ARTICLE_SURFACE_THEMES,
  buildArticleCitation,
  computeArticleViewportProgress,
  tokenizeParagraphWithGlossary,
  type OriasArticleFontScale,
  type OriasArticleGlossaryEntry,
  type OriasArticleInfoboxItem,
  type OriasArticleLayout,
  type OriasArticleReadingSurface,
  type OriasArticleReference,
  type OriasArticleSection,
} from '../../lib/utils/Cards/article';
import { OriasAccordionItem, type OriasAccordionTone } from './OriasAccordion';
import { OriasPopover, type OriasPopoverTone } from '../Modals/OriasPopover';

export interface OriasArticleCardProps {
  /** Article headline */
  title: string;
  /** Optional subtitle / deck shown right under the headline */
  subtitle?: string;
  /** Category or academic discipline label (e.g. 'Ensiklopedia · Psikologi') */
  category?: string;
  /** Author or editorial team name */
  author?: string;
  /** Last updated label (e.g. 'Desember 2026') */
  updatedAt?: string;
  /** Concise TL;DR highlight box shown above the main body */
  summary?: string;
  /** Introductory lead paragraph (rendered with optional Orias Illuminated Drop-Cap tile) */
  lead?: string;
  /** Structured educational chapters */
  sections?: readonly OriasArticleSection[];
  /** Wikipedia-style side infobox facts (rendered prominently in layout='wiki') */
  infoboxTitle?: string;
  infoboxSubtitle?: string;
  infoboxEmblem?: ReactNode;
  infoboxItems?: readonly OriasArticleInfoboxItem[];
  /** Interactive glossary definitions highlighted automatically across paragraphs via OriasPopover */
  glossary?: readonly OriasArticleGlossaryEntry[];
  /** Numbered references / bibliography shown in a Magis Playful OriasAccordionItem */
  references?: readonly OriasArticleReference[];
  /** Card layout mode: 'wiki' (2-col with infobox & TOC), 'editorial' (1-col focused essay), or 'ringkas' (expandable preview) */
  layout?: OriasArticleLayout;
  /** Initial reading surface theme ('porcelain' | 'parchment' | 'night') */
  defaultSurface?: OriasArticleReadingSurface;
  /** Initial typography scale ('sm' | 'md' | 'lg') */
  defaultFontScale?: OriasArticleFontScale;
  /** Enable Orias Illuminated Crystal Drop-Cap medallion on the lead paragraph (default true) */
  dropCap?: boolean;
  /** Show interactive reading toolbar (A-/A+, surface theme, bookmark, citation copy) */
  showToolbar?: boolean;
  /** Show live top Reading Progress Crystal Rail with comet star head */
  showReadingProgress?: boolean;
  /** Controlled expanded state for layout='ringkas' */
  expanded?: boolean;
  /** Initial expanded state for layout='ringkas' (default false) */
  defaultExpanded?: boolean;
  /** Callback when expanded state changes in layout='ringkas' */
  onExpandedChange?: (next: boolean) => void;
  /** Optional bookmark callback */
  onBookmarkToggle?: (bookmarked: boolean) => void;
  /** Optional custom React content rendered after structured sections */
  children?: ReactNode;
  /** Optional extra className */
  className?: string;
  /** Optional test ID */
  testId?: string;
}

function CrystalStarIcon({
  size = 14,
  fill = '#FFD426',
  stroke = '#1A1429',
  className = '',
}: {
  size?: number;
  fill?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3L12 2Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function surfaceToPopoverTone(surface: OriasArticleReadingSurface): OriasPopoverTone {
  if (surface === 'night') return 'astral';
  if (surface === 'parchment') return 'citrine';
  return 'prism';
}

function surfaceToAccordionTone(surface: OriasArticleReadingSurface): OriasAccordionTone {
  if (surface === 'night') return 'astral';
  if (surface === 'parchment') return 'citrine';
  return 'prism';
}

interface GlossaryParagraphProps {
  text: string;
  glossary: readonly OriasArticleGlossaryEntry[];
  surface: OriasArticleReadingSurface;
  theme: (typeof ARTICLE_SURFACE_THEMES)[OriasArticleReadingSurface];
  isDropCap?: boolean;
}

function GlossaryParagraph({
  text,
  glossary,
  surface,
  theme,
  isDropCap = false,
}: GlossaryParagraphProps) {
  const trimmed = text.trim();
  const hasDropCap = isDropCap && trimmed.length > 1;
  const firstLetter = hasDropCap ? trimmed.slice(0, 1) : '';
  const bodyText = hasDropCap ? trimmed.slice(1) : text;

  const tokens = useMemo(
    () => tokenizeParagraphWithGlossary(bodyText, glossary),
    [bodyText, glossary]
  );

  const popoverTone = surfaceToPopoverTone(surface);
  const termColor = surface === 'night' ? '#FFD426' : '#5227CC';
  const termHoverBg =
    surface === 'night'
      ? 'hover:bg-[#7C5AF0]/25'
      : surface === 'parchment'
      ? 'hover:bg-[#FFF0BD]'
      : 'hover:bg-[#EFEAFE]';

  return (
    <p className="orias-article-prose" style={{ color: theme.body }}>
      {hasDropCap && (
        <span className="orias-article-dropcap-tile select-none" aria-hidden="true">
          <span>{firstLetter}</span>
          <svg
            width="10"
            height="10"
            viewBox="0 0 16 16"
            fill="none"
            className="absolute -top-1.5 -right-1.5"
          >
            <path
              d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
              fill="#FFD426"
              stroke="#1A1429"
              strokeWidth="0.7"
            />
          </svg>
        </span>
      )}
      {hasDropCap && <span className="sr-only">{firstLetter}</span>}

      {tokens.map((tok, idx) => {
        if (tok.type === 'text') {
          return <span key={idx}>{tok.value}</span>;
        }

        return (
          <OriasPopover
            key={`${tok.entry.term}-${idx}`}
            inline
            placement="top"
            align="center"
            tone={popoverTone}
            badge={tok.entry.category ?? 'Glosarium'}
            title={tok.entry.term}
            widthClass="w-[min(300px,82vw)]"
            trigger={
              <span
                className={`orias-article-term font-semibold ${termHoverBg}`}
                style={{ color: termColor }}
              >
                {tok.value}
              </span>
            }
            content={<span>{tok.entry.shortDef}</span>}
            footer={
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] opacity-80">
                <CrystalStarIcon size={10} fill="#FFD426" stroke="none" />
                <span>Glosarium Interaktif Orias</span>
              </span>
            }
          />
        );
      })}
    </p>
  );
}

/**
 * OriasArticleCard — Magical Playful Long-Form Educational & Encyclopedia Card
 * Combines WCAG-AAA effortless reading comfort with signature Orias Magis Playful craft:
 * - Prismatic 4-color gradient grimoire frame + tactile 3D crystal plinth shadow + corner sparkles
 * - Interactive hanging Citrine silk/crystal bookmark ribbon
 * - Live Comet-Head Reading Progress Crystal Rail + auto word count & reading time
 * - Illuminated Crystal Drop-Cap medallion + Arcane Chapter Medallions & Constellation Dividers
 * - Interactive OriasPopover glossary definitions + OriasAccordionItem deep-dives & references
 * - 3 hybrid layouts ('wiki', 'editorial', 'ringkas') & 3 WCAG-AAA surfaces (Porselen, Hangat, Malam)
 */
export function OriasArticleCard({
  title,
  subtitle,
  category = 'Ensiklopedia Orias',
  author,
  updatedAt,
  summary,
  lead,
  sections = [],
  infoboxTitle,
  infoboxSubtitle,
  infoboxEmblem,
  infoboxItems = [],
  glossary = [],
  references = [],
  layout = 'wiki',
  defaultSurface = 'porcelain',
  defaultFontScale = 'md',
  dropCap = true,
  showToolbar = true,
  showReadingProgress = true,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  onBookmarkToggle,
  children,
  className = '',
  testId = 'orias-article-card',
}: OriasArticleCardProps) {
  const uid = useId().replace(/:/g, '');
  const articleRef = useRef<HTMLElement | null>(null);
  const surface = defaultSurface;
  const fontScale = defaultFontScale;
  const [bookmarked, setBookmarked] = useState(false);
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [progress, setProgress] = useState(14);
  const [activeSectionId, setActiveSectionId] = useState<string>(sections[0]?.id ?? '');
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);

  const isExpanded =
    layout !== 'ringkas'
      ? true
      : controlledExpanded !== undefined
      ? controlledExpanded
      : internalExpanded;

  const theme = ARTICLE_SURFACE_THEMES[surface];
  const scaleSpec = ARTICLE_FONT_SCALE_SPECS[fontScale];
  const isNight = surface === 'night';
  const isParchment = surface === 'parchment';
  const accordionTone = surfaceToAccordionTone(surface);

  const grimoireShellClass =
    surface === 'night'
      ? 'orias-article-grimoire-night'
      : surface === 'parchment'
      ? 'orias-article-grimoire-parchment'
      : 'orias-article-grimoire-porcelain';

  useEffect(() => {
    if (!showReadingProgress) return;
    const handleScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const next = computeArticleViewportProgress(
        rect.top,
        rect.height,
        window.innerHeight
      );
      setProgress(Math.max(8, next));

      if (sections.length > 1) {
        let current = sections[0].id;
        for (const sec of sections) {
          const secEl = document.getElementById(`${uid}-${sec.id}`);
          if (secEl) {
            const top = secEl.getBoundingClientRect().top;
            if (top <= 160) current = sec.id;
          }
        }
        setActiveSectionId(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [showReadingProgress, sections, uid]);

  const handleToggleExpand = () => {
    const next = !isExpanded;
    if (controlledExpanded === undefined) {
      setInternalExpanded(next);
    }
    onExpandedChange?.(next);
  };

  const handleToggleBookmark = () => {
    const next = !bookmarked;
    setBookmarked(next);
    onBookmarkToggle?.(next);
  };

  const handleCopyCitation = async () => {
    const text = buildArticleCitation({ title, author, updatedAt, category });
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Clipboard may be unavailable in non-secure contexts
    }
    setCopiedCitation(true);
    window.setTimeout(() => setCopiedCitation(false), 1800);
  };

  const hasInfobox = Boolean(infoboxTitle || infoboxEmblem || infoboxItems.length > 0);
  const showWikiSidebar = layout === 'wiki' && (hasInfobox || sections.length > 1);

  const proseVars: CSSProperties = {
    ['--orias-article-font-size' as string]: `${scaleSpec.fontSizePx}px`,
    ['--orias-article-line-height' as string]: String(scaleSpec.lineHeight),
  };

  const toolbarPillSurface = isNight
    ? 'bg-[#261B4D] border-[#513C99] text-[#E5E9F8] shadow-[0_3px_0_rgba(8,4,24,0.65)]'
    : isParchment
    ? 'bg-[#FFFDF7] border-[#DFC99B] text-[#352A1D] shadow-[0_3px_0_rgba(196,158,76,0.34)]'
    : 'bg-white border-[#D6CCF9] text-[#1A1429] shadow-[0_3px_0_rgba(147,210,255,0.58)]';

  const headerDividerColor = isNight
    ? 'rgba(124, 90, 240, 0.32)'
    : isParchment
    ? 'rgba(217, 179, 102, 0.45)'
    : 'rgba(147, 210, 255, 0.45)';

  return (
    <article
      ref={articleRef}
      data-testid={testId}
      data-orias-article-layout={layout}
      data-orias-article-surface={surface}
      className={`orias-article-shell rounded-[26px] transition-colors duration-300 ${grimoireShellClass} ${className}`}
      style={{
        color: theme.body,
        ...proseVars,
      }}
    >
      {/* Floating Twin Orias Stardust Sparkles at Top-Left Corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -left-2 z-20 inline-flex items-start gap-0.5"
      >
        <CrystalStarIcon
          size={17}
          fill="#FFD426"
          stroke="#1A1429"
          className="orias-tooltip-glint"
        />
        <CrystalStarIcon
          size={10}
          fill="#49A6F2"
          stroke="none"
          className="mt-3 -ml-1 orias-tooltip-glint"
        />
      </span>

      {/* Interactive Hanging Citrine Bookmark Ribbon (Top-Right Edge) */}
      <button
        type="button"
        onClick={handleToggleBookmark}
        aria-pressed={bookmarked}
        aria-label={bookmarked ? 'Lepas pita penanda artikel' : 'Pasang pita penanda artikel'}
        title={bookmarked ? 'Tersimpan di penanda' : 'Tandai artikel ini'}
        data-testid={`${testId}-ribbon`}
        className="orias-article-bookmark-ribbon absolute top-0 right-6 sm:right-9 z-20 w-9 flex flex-col items-center justify-start pt-2.5 pb-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD426]"
        style={{
          height: bookmarked ? '60px' : '40px',
          background: bookmarked
            ? 'linear-gradient(180deg, #FFD426 0%, #FFB800 100%)'
            : isNight
            ? 'linear-gradient(180deg, #3A2976 0%, #261954 100%)'
            : 'linear-gradient(180deg, #EFEAFE 0%, #DDD2FE 100%)',
          boxShadow: bookmarked
            ? '0 8px 18px -6px rgba(229, 184, 0, 0.72)'
            : '0 6px 12px -6px rgba(82, 39, 204, 0.35)',
          transform: bookmarked ? 'translateY(0)' : 'translateY(-4px)',
        }}
      >
        <CrystalStarIcon
          size={bookmarked ? 15 : 12}
          fill={bookmarked ? '#5227CC' : isNight ? '#FFD426' : '#5227CC'}
          stroke="none"
        />
      </button>

      {/* 1. Live Comet-Head Reading Progress Crystal Rail */}
      {showReadingProgress && (
        <div
          aria-hidden="true"
          className="relative h-[6px] w-full rounded-t-[24px] overflow-hidden"
          style={{
            backgroundColor: isNight
              ? 'rgba(124,90,240,0.22)'
              : isParchment
              ? 'rgba(217,179,102,0.28)'
              : 'rgba(147,210,255,0.28)',
          }}
        >
          <div
            className="relative h-full transition-[width] duration-200 ease-out rounded-r-full"
            style={{
              width: `${progress}%`,
              background:
                'linear-gradient(90deg, #5227CC 0%, #49A6F2 48%, #93D2FF 78%, #FFD426 100%)',
              boxShadow: '0 0 12px rgba(255, 212, 38, 0.65)',
            }}
          >
            {/* Glowing Comet Head Tip */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FFFDF0] shadow-[0_0_8px_2px_#FFD426]" />
          </div>
        </div>
      )}

      {/* 2. Arcane Grimoire Header & Tactile Reading Toolbar */}
      <header
        className="relative px-5 sm:px-8 pt-6 pb-5 border-b pr-16 sm:pr-20"
        style={{ borderColor: headerDividerColor }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Category Gem Pill & Updated Date */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide border shadow-[0_2.5px_0_rgba(82,39,204,0.16)]"
              style={{
                background: isNight
                  ? 'linear-gradient(135deg, #2D1F5E 0%, #1F2D59 100%)'
                  : isParchment
                  ? 'linear-gradient(135deg, #FFF7D6 0%, #FFEBB0 100%)'
                  : 'linear-gradient(135deg, #EFEAFE 0%, #E4F3FF 100%)',
                borderColor: isNight ? '#7C5AF0' : isParchment ? '#E0B243' : '#93D2FF',
                color: isNight ? '#FFD426' : isParchment ? '#7A5300' : '#5227CC',
              }}
            >
              <CrystalStarIcon
                size={12}
                fill="#FFD426"
                stroke={isNight ? '#1A132F' : '#5227CC'}
              />
              <span>{category}</span>
            </span>

            {updatedAt && (
              <span className="text-[11px] font-medium" style={{ color: theme.muted }}>
                Diperbarui {updatedAt}
              </span>
            )}
          </div>

          {/* Citation Action */}
          {showToolbar && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCitation}
                data-testid={`${testId}-cite`}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-extrabold border transition-transform active:translate-y-[1px] cursor-pointer ${
                  copiedCitation
                    ? 'bg-[#5227CC] text-white border-[#3A1799] shadow-[0_3px_0_#2C0F7A]'
                    : toolbarPillSurface
                }`}
              >
                <span>{copiedCitation ? '✓ Sitasi Disalin' : 'Sitasi'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Display Headline & Subtitle */}
        <div className="mt-5 max-w-[74ch]">
          <h2
            className="font-display text-2xl sm:text-[31px] font-extrabold tracking-tight leading-[1.16] text-balance"
            style={{ color: theme.heading }}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className="mt-2.5 text-[15px] sm:text-base leading-relaxed"
              style={{ color: theme.muted }}
            >
              {subtitle}
            </p>
          )}

          {(author || glossary.length > 0) && (
            <div
              className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs"
              style={{ color: theme.muted }}
            >
              {author && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD426]" />
                  <span>
                    Disusun oleh{' '}
                    <strong style={{ color: theme.heading }}>{author}</strong>
                  </span>
                </span>
              )}
              {glossary.length > 0 && (
                <span>
                  · Klik istilah bergaris ombak untuk melihat definisi glosarium
                </span>
              )}
            </div>
          )}
        </div>
      </header>

      {/* 3. Main Educational Body (Adaptive Wiki 2-Col / Editorial 1-Col / Ringkas Collapsible) */}
      <div className="relative px-5 sm:px-8 py-6 sm:py-7">
        <div
          className={
            !isExpanded ? 'max-h-[340px] overflow-hidden relative' : 'relative'
          }
        >
          <div
            className={
              showWikiSidebar
                ? 'orias-article-wiki-grid'
                : layout === 'editorial'
                ? 'max-w-[66ch] mx-auto'
                : ''
            }
          >
            {/* Primary Prose Column */}
            <div className="min-w-0 space-y-6">
              {/* Enchanted TL;DR Inti Cepat Scroll */}
              {summary && (
                <div
                  className="relative rounded-[18px] p-4 sm:p-5 border-[1.75px] overflow-hidden"
                  style={{
                    background: isNight
                      ? 'linear-gradient(135deg, rgba(45,31,94,0.85) 0%, rgba(22,42,84,0.8) 100%)'
                      : isParchment
                      ? 'linear-gradient(135deg, #FFF8DF 0%, #FFF0BD 100%)'
                      : 'linear-gradient(135deg, #F5F1FF 0%, #EAF6FF 60%, #FFFBE8 100%)',
                    borderColor: isNight ? '#7C5AF0' : isParchment ? '#E2B84F' : '#93D2FF',
                    boxShadow: isNight
                      ? '0 4px 0 0 rgba(10, 6, 28, 0.65)'
                      : isParchment
                      ? '0 4px 0 0 rgba(196, 158, 76, 0.35)'
                      : '0 4px 0 0 rgba(147, 210, 255, 0.55)',
                  }}
                >
                  {/* Prismatic Left Crystal Spine */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-[5px]"
                    style={{
                      background:
                        'linear-gradient(180deg, #5227CC 0%, #49A6F2 54%, #FFD426 100%)',
                    }}
                  />
                  <div className="pl-2.5">
                    <div
                      className="flex items-center justify-between gap-2 text-[11px] font-mono font-extrabold uppercase tracking-wider mb-1.5"
                      style={{
                        color: isNight ? '#FFD426' : isParchment ? '#7A5300' : '#5227CC',
                      }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <CrystalStarIcon
                          size={12}
                          fill="#FFD426"
                          stroke={isNight ? '#1A132F' : '#5227CC'}
                        />
                        <span>Inti Cepat · Ringkasan Grimoire</span>
                      </span>
                      <span aria-hidden="true" className="opacity-65">
                        ✦
                      </span>
                    </div>
                    <p
                      className="text-sm leading-relaxed font-semibold"
                      style={{ color: theme.heading }}
                    >
                      {summary}
                    </p>
                  </div>
                </div>
              )}

              {/* Lead Paragraph with Sculpted Illuminated Crystal Drop-Cap Tile */}
              {lead && (
                <div className="flow-root">
                  <GlossaryParagraph
                    text={lead}
                    glossary={glossary}
                    surface={surface}
                    theme={theme}
                    isDropCap={dropCap}
                  />
                </div>
              )}

              {/* Structured Educational Chapters */}
              {sections.map((sec, secIdx) => (
                <section
                  key={sec.id}
                  id={`${uid}-${sec.id}`}
                  className="scroll-mt-24 space-y-4 pt-2"
                >
                  {/* Arcane Chapter Heading + Constellation Hairline */}
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-[11px] font-mono text-xs font-extrabold border"
                        style={{
                          background: isNight
                            ? 'linear-gradient(135deg, #5227CC 0%, #7C5AF0 100%)'
                            : 'linear-gradient(135deg, #5227CC 0%, #49A6F2 100%)',
                          borderColor: isNight ? '#9B7DF7' : '#5227CC',
                          color: '#FFFFFF',
                          boxShadow: isNight
                            ? '0 3px 0 #26106B'
                            : '0 3px 0 rgba(147, 210, 255, 0.75)',
                        }}
                      >
                        {String(secIdx + 1).padStart(2, '0')}
                      </span>
                      <h3
                        className="font-display text-lg sm:text-[21px] font-extrabold tracking-tight"
                        style={{ color: theme.heading }}
                      >
                        {sec.title}
                      </h3>
                    </div>

                    {/* Constellation Hairline Divider */}
                    <div className="mt-2.5 flex items-center gap-2" aria-hidden="true">
                      <span
                        className="h-[2px] flex-1 rounded-full"
                        style={{
                          background: isNight
                            ? 'linear-gradient(90deg, rgba(124,90,240,0.65) 0%, rgba(73,166,242,0.4) 60%, rgba(255,212,38,0) 100%)'
                            : 'linear-gradient(90deg, rgba(82,39,204,0.32) 0%, rgba(73,166,242,0.36) 55%, rgba(255,212,38,0.45) 100%)',
                        }}
                      />
                      <CrystalStarIcon
                        size={10}
                        fill={isNight ? '#FFD426' : '#5227CC'}
                        stroke="none"
                      />
                    </div>
                  </div>

                  {/* Chapter Paragraphs */}
                  <div className="space-y-4">
                    {sec.paragraphs.map((para, pIdx) => (
                      <GlossaryParagraph
                        key={`${sec.id}-p-${pIdx}`}
                        text={para}
                        glossary={glossary}
                        surface={surface}
                        theme={theme}
                      />
                    ))}
                  </div>

                  {/* Enchanted Callout Note */}
                  {sec.callout && (
                    <aside
                      className="relative rounded-[16px] p-4 border-[1.5px] overflow-hidden"
                      style={{
                        background:
                          sec.callout.tone === 'warning'
                            ? isNight
                              ? 'linear-gradient(135deg, rgba(72,52,14,0.65) 0%, rgba(45,32,12,0.7) 100%)'
                              : 'linear-gradient(135deg, #FFFBEB 0%, #FFF2BF 100%)'
                            : sec.callout.tone === 'magic'
                            ? isNight
                              ? 'linear-gradient(135deg, rgba(60,36,125,0.62) 0%, rgba(36,24,78,0.72) 100%)'
                              : 'linear-gradient(135deg, #F6F1FF 0%, #EBE3FE 100%)'
                            : isNight
                            ? 'linear-gradient(135deg, rgba(20,52,96,0.65) 0%, rgba(18,34,68,0.72) 100%)'
                            : 'linear-gradient(135deg, #F0F8FF 0%, #DFF1FF 100%)',
                        borderColor:
                          sec.callout.tone === 'warning'
                            ? '#E5B800'
                            : sec.callout.tone === 'magic'
                            ? '#8B6CF3'
                            : '#49A6F2',
                        boxShadow:
                          sec.callout.tone === 'warning'
                            ? '0 3.5px 0 rgba(212,163,0,0.34)'
                            : sec.callout.tone === 'magic'
                            ? '0 3.5px 0 rgba(124,90,240,0.3)'
                            : '0 3.5px 0 rgba(73,166,242,0.34)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-1"
                        style={{
                          backgroundColor:
                            sec.callout.tone === 'warning'
                              ? '#E5B800'
                              : sec.callout.tone === 'magic'
                              ? '#5227CC'
                              : '#49A6F2',
                        }}
                      />
                      <div className="pl-2">
                        <p
                          className="font-display text-xs font-extrabold tracking-tight flex items-center gap-1.5 mb-1"
                          style={{
                            color:
                              sec.callout.tone === 'warning'
                                ? isNight
                                  ? '#FFD426'
                                  : '#7A5300'
                                : sec.callout.tone === 'magic'
                                ? isNight
                                  ? '#D5C5FF'
                                  : '#5227CC'
                                : isNight
                                ? '#93D2FF'
                                : '#0A549E',
                          }}
                        >
                          <CrystalStarIcon
                            size={11}
                            fill={
                              sec.callout.tone === 'warning'
                                ? '#FFD426'
                                : sec.callout.tone === 'magic'
                                ? '#7C5AF0'
                                : '#49A6F2'
                            }
                            stroke="none"
                          />
                          <span>{sec.callout.title}</span>
                        </p>
                        <p
                          className="text-[13.5px] leading-relaxed"
                          style={{ color: theme.body }}
                        >
                          {sec.callout.body}
                        </p>
                      </div>
                    </aside>
                  )}

                  {/* Enchanted Editorial Blockquote */}
                  {sec.quote && (
                    <blockquote
                      className="relative rounded-[18px] px-5 py-4 border-[1.5px] overflow-hidden"
                      style={{
                        borderColor: isNight ? '#5C43AD' : '#D5C8FB',
                        background: isNight
                          ? 'linear-gradient(135deg, rgba(42,30,86,0.72) 0%, rgba(25,20,56,0.75) 100%)'
                          : isParchment
                          ? 'linear-gradient(135deg, #FFFDF7 0%, #F7EDD6 100%)'
                          : 'linear-gradient(135deg, #FAF8FF 0%, #F1F6FF 100%)',
                        boxShadow: isNight
                          ? '0 4px 0 rgba(10,6,28,0.6)'
                          : '0 4px 0 rgba(147,210,255,0.45)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-1.5"
                        style={{
                          background:
                            'linear-gradient(180deg, #5227CC 0%, #49A6F2 60%, #FFD426 100%)',
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-3.5 opacity-70"
                      >
                        <CrystalStarIcon size={12} fill="#FFD426" stroke="none" />
                      </span>
                      <p
                        className="pl-2 font-display text-[15.5px] italic font-semibold leading-relaxed"
                        style={{ color: theme.heading }}
                      >
                        “{sec.quote.text}”
                      </p>
                      {sec.quote.author && (
                        <footer
                          className="pl-2 mt-2 text-xs font-mono font-bold"
                          style={{ color: isNight ? '#FFD426' : '#5227CC' }}
                        >
                          — {sec.quote.author}
                        </footer>
                      )}
                    </blockquote>
                  )}

                  {/* Magis Playful OriasAccordionItem for Deep-Dive */}
                  {sec.deepDive && (
                    <OriasAccordionItem
                      title={`Pelajari Lebih Dalam: ${sec.deepDive.title}`}
                      tone={accordionTone}
                      testId={`${testId}-deepdive-${sec.id}`}
                    >
                      <p>{sec.deepDive.content}</p>
                    </OriasAccordionItem>
                  )}
                </section>
              ))}

              {/* Custom Children Slot */}
              {children}

              {/* Magis Playful OriasAccordionItem for References & Bibliography */}
              {references.length > 0 && (
                <div className="pt-2">
                  <OriasAccordionItem
                    title={`Referensi & Daftar Pustaka (${references.length})`}
                    emblem="§"
                    tone={accordionTone}
                    testId={`${testId}-references`}
                  >
                    <ol className="space-y-2.5">
                      {references.map((ref, idx) => (
                        <li
                          key={ref.id}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed"
                        >
                          <span
                            className="shrink-0 inline-flex items-center justify-center px-1.5 py-0.5 rounded-[7px] font-mono text-[11px] font-extrabold border"
                            style={{
                              backgroundColor: isNight ? '#2D205A' : '#EFEAFE',
                              borderColor: isNight ? '#6E52D4' : '#D5C7FB',
                              color: isNight ? '#FFD426' : '#5227CC',
                            }}
                          >
                            [{idx + 1}]
                          </span>
                          <span>
                            <strong style={{ color: theme.heading }}>{ref.label}</strong>
                            {ref.detail && (
                              <span style={{ color: theme.muted }}>. {ref.detail}</span>
                            )}
                            {ref.url && (
                              <a
                                href={ref.url}
                                target="_blank"
                                rel="noreferrer"
                                className="ml-1.5 font-semibold underline"
                                style={{ color: isNight ? '#93D2FF' : '#0A549E' }}
                              >
                                Tautan ↗
                              </a>
                            )}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </OriasAccordionItem>
                </div>
              )}
            </div>

            {/* Secondary Wikipedia Column: Enchanted Grimoire Infobox Relic + Sticky Mini TOC */}
            {showWikiSidebar && (
              <aside className="orias-article-infobox space-y-4">
                {hasInfobox && (
                  <div className="orias-article-infobox-card relative rounded-[22px] overflow-hidden">
                    {/* Starry Arcane Infobox Header */}
                    <div
                      className="relative px-4 py-3.5 overflow-hidden"
                      style={{
                        background:
                          'linear-gradient(135deg, #27155E 0%, #1C133D 56%, #132C5E 100%)',
                      }}
                    >
                      {/* Decorative Mini Constellation Stars */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2.5 right-3"
                      >
                        <CrystalStarIcon size={13} fill="#FFD426" stroke="none" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2 right-8 opacity-75"
                      >
                        <CrystalStarIcon size={8} fill="#93D2FF" stroke="none" />
                      </span>

                      <div className="flex items-center gap-1.5 text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#93D2FF]">
                        <CrystalStarIcon size={10} fill="#FFD426" stroke="none" />
                        <span>Infobox Relik</span>
                      </div>
                      {infoboxTitle && (
                        <h4 className="mt-1 font-display text-base font-extrabold text-white leading-snug">
                          {infoboxTitle}
                        </h4>
                      )}
                      {infoboxSubtitle && (
                        <p className="text-[11px] font-medium text-[#D5CEFF] mt-0.5">
                          {infoboxSubtitle}
                        </p>
                      )}
                    </div>

                    {/* Glowing Arcane Pedestal Behind Emblem */}
                    {infoboxEmblem && (
                      <div
                        className="relative px-4 py-4 flex items-center justify-center border-b"
                        style={{
                          borderColor: headerDividerColor,
                          background: isNight
                            ? 'radial-gradient(circle at 50% 50%, rgba(124,90,240,0.34) 0%, rgba(27,19,56,0.9) 70%)'
                            : isParchment
                            ? 'radial-gradient(circle at 50% 50%, rgba(255,232,148,0.52) 0%, rgba(255,253,248,0.92) 72%)'
                            : 'radial-gradient(circle at 50% 50%, rgba(224,214,255,0.55) 0%, rgba(235,246,255,0.45) 48%, rgba(255,255,255,0.95) 75%)',
                        }}
                      >
                        {infoboxEmblem}
                      </div>
                    )}

                    {/* Fact Table Rows */}
                    {infoboxItems.length > 0 && (
                      <dl className="divide-y" style={{ borderColor: headerDividerColor }}>
                        {infoboxItems.map((item, idx) => (
                          <div
                            key={`${item.label}-${idx}`}
                            className="px-4 py-2.5 grid grid-cols-[94px_1fr] gap-2 text-xs items-baseline"
                            style={{ borderColor: headerDividerColor }}
                          >
                            <dt
                              className="font-semibold"
                              style={{ color: theme.muted }}
                            >
                              {item.label}
                            </dt>
                            <dd
                              className="font-bold leading-snug"
                              style={{
                                color: item.accent
                                  ? isNight
                                    ? '#FFD426'
                                    : '#5227CC'
                                  : theme.heading,
                              }}
                            >
                              {item.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                )}

                {/* Prismatic Sticky Mini Table of Contents */}
                {sections.length > 1 && (
                  <nav
                    aria-label="Daftar isi artikel"
                    className={`rounded-[20px] p-4 ${
                      isNight
                        ? 'orias-accordion-astral'
                        : isParchment
                        ? 'orias-accordion-parchment'
                        : 'orias-accordion-prism'
                    }`}
                  >
                    <p
                      className="flex items-center gap-1.5 text-[10px] font-mono font-extrabold uppercase tracking-wider mb-2.5"
                      style={{ color: isNight ? '#FFD426' : '#5227CC' }}
                    >
                      <CrystalStarIcon size={10} fill="#FFD426" stroke="none" />
                      <span>Peta Bab Artikel</span>
                    </p>
                    <ul className="space-y-1.5">
                      {sections.map((sec, idx) => {
                        const active = activeSectionId === sec.id;
                        return (
                          <li key={sec.id}>
                            <a
                              href={`#${uid}-${sec.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                setActiveSectionId(sec.id);
                                const target = document.getElementById(
                                  `${uid}-${sec.id}`
                                );
                                target?.scrollIntoView({
                                  behavior: 'smooth',
                                  block: 'start',
                                });
                              }}
                              className="flex items-start gap-2 rounded-[11px] px-2.5 py-2 text-xs transition-all border"
                              style={{
                                background: active
                                  ? isNight
                                    ? 'linear-gradient(135deg, rgba(124,90,240,0.34), rgba(73,166,242,0.22))'
                                    : 'linear-gradient(135deg, #EFEAFE 0%, #E5F4FF 100%)'
                                  : 'transparent',
                                borderColor: active
                                  ? isNight
                                    ? '#7C5AF0'
                                    : '#93D2FF'
                                  : 'transparent',
                                color: active
                                  ? isNight
                                    ? '#FFD426'
                                    : '#5227CC'
                                  : theme.body,
                                fontWeight: active ? 800 : 600,
                              }}
                            >
                              <span
                                className="font-mono text-[10px] mt-0.5 shrink-0"
                                style={{
                                  color: active
                                    ? isNight
                                      ? '#FFD426'
                                      : '#5227CC'
                                    : theme.muted,
                                }}
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="leading-snug">{sec.title}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                )}
              </aside>
            )}
          </div>

          {/* Smooth Surface-Matched Fade Curtain When Collapsed in layout="ringkas" */}
          {!isExpanded && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
              style={{
                background:
                  surface === 'night'
                    ? 'linear-gradient(to bottom, rgba(23,16,46,0) 0%, #17102E 86%)'
                    : surface === 'parchment'
                    ? 'linear-gradient(to bottom, rgba(250,244,230,0) 0%, #F7EFDD 86%)'
                    : 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, #F8FBFF 86%)',
              }}
            />
          )}
        </div>

        {/* Tactile 3D Arcane Pill Expand/Collapse CTA for layout="ringkas" */}
        {layout === 'ringkas' && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={handleToggleExpand}
              data-testid={`${testId}-expand-toggle`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold border-2 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
              style={{
                background: isExpanded
                  ? isNight
                    ? '#281C54'
                    : '#FFFFFF'
                  : 'linear-gradient(135deg, #5227CC 0%, #6D3CEB 58%, #49A6F2 100%)',
                borderColor: isExpanded
                  ? isNight
                    ? '#7C5AF0'
                    : '#93D2FF'
                  : '#3C199E',
                color: isExpanded
                  ? isNight
                    ? '#FFD426'
                    : '#5227CC'
                  : '#FFFFFF',
                boxShadow: isExpanded
                  ? isNight
                    ? '0 4px 0 rgba(8,4,24,0.65)'
                    : '0 4px 0 rgba(147,210,255,0.62)'
                  : '0 4.5px 0 #31128A, 0 14px 26px -12px rgba(82,39,204,0.58)',
              }}
            >
              <CrystalStarIcon
                size={13}
                fill="#FFD426"
                stroke={isExpanded ? 'none' : '#1A1429'}
              />
              <span>
                {isExpanded
                  ? 'Ringkas Kembali'
                  : `Baca Artikel Lengkap (${sections.length} bab)`}
              </span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
