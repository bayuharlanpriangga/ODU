import { useMemo, useState } from 'react';
import {
  ZIWEI_BRIGHTNESS_META,
  getZiWeiSanFangSiZheng,
  getZiWeiStarById,
  type OriasZiWeiBranch,
  type OriasZiWeiBrightness,
  type OriasZiWeiSiHuaId,
} from '../../../../lib/catalogs/Metaphysics/ziWei';
import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import { OriasZiWeiArtwork } from '../OriasZiWeiArtwork';
import {
  ZIWEI_CARD_SHELL,
  ZiWeiSparkle,
  resolveSiHuaTone,
  useZiWeiInspectProps,
} from './shared';

export interface OriasZiWeiPalaceStar {
  name: string;
  brightness?: OriasZiWeiBrightness;
}

export interface OriasZiWeiPalaceEntry {
  branch: OriasZiWeiBranch;
  /** Stem-Branch label (e.g. `'Ding Hai'`, `'Xin Si'`) */
  stemBranch: string;
  /** English/Indonesian palace title (e.g. `'Life Palace'`, `'Wealth & Prosperity'`) */
  title: string;
  /** Hanzi palace label (e.g. `'命宫'`, `'财帛宫'`) */
  hanzi: string;
  /** Major stars residing in this palace (empty array shows `'Kosong'`) */
  majorStars: readonly OriasZiWeiPalaceStar[];
  /** Auspicious auxiliary stars (rendered in sky blue) */
  auspiciousStars?: readonly string[];
  /** Malefic auxiliary stars (rendered in rose red) */
  maleficStars?: readonly string[];
  /** Active Si Hua transformation tags in this palace */
  siHua?: readonly (OriasZiWeiSiHuaId | string)[];
  /** 12 Life Stage Hanzi (e.g. `'絕'`, `'長生'`) */
  lifeStage?: string;
  /** Da Xian age range for this palace (e.g. `'5-14'`) */
  ageRange?: string;
  /** Highlights as Life Palace (命宫) */
  isLifePalace?: boolean;
  /** Highlights as Body Palace (身宫) */
  isBodyPalace?: boolean;
  interpretation?: OriasInterpretationItem;
}

export interface OriasZiWeiCenterSummary {
  bureauTitle: string;
  polarityLabel: string;
  lunarCaption: string;
  solarCaption: string;
  lifePalaceLabel: string;
  bodyPalaceLabel: string;
  mingZhu: string;
  shenZhu: string;
  daXianDirection: string;
  siHuaBindings: readonly {
    id: OriasZiWeiSiHuaId;
    starName: string;
  }[];
  interpretation?: OriasInterpretationItem;
}

export interface OriasZiWeiMingPanBoardProps {
  /** All 12 Palaces keyed by their Earthly Branch (`Zi`..`Hai`) */
  palaces: readonly OriasZiWeiPalaceEntry[];
  /** Center 2×2 Imperial Sanctuary metadata */
  center: OriasZiWeiCenterSummary;
  /** Optional initially focused branch for San Fang Si Zheng (三方四正) highlight */
  defaultFocusBranch?: OriasZiWeiBranch;
  className?: string;
  testId?: string;
}

/** Exact CSS Grid placement for the classic 4×4 Zi Wei Dou Shu Ming Pan (命盘) */
const BRANCH_GRID_AREA: Record<OriasZiWeiBranch, string> = {
  Si: 'lg:col-start-1 lg:row-start-1',
  Wu: 'lg:col-start-2 lg:row-start-1',
  Wei: 'lg:col-start-3 lg:row-start-1',
  Shen: 'lg:col-start-4 lg:row-start-1',
  Chen: 'lg:col-start-1 lg:row-start-2',
  You: 'lg:col-start-4 lg:row-start-2',
  Mao: 'lg:col-start-1 lg:row-start-3',
  Xu: 'lg:col-start-4 lg:row-start-3',
  Yin: 'lg:col-start-1 lg:row-start-4',
  Chou: 'lg:col-start-2 lg:row-start-4',
  Zi: 'lg:col-start-3 lg:row-start-4',
  Hai: 'lg:col-start-4 lg:row-start-4',
};

type HarmonyRole = 'focus' | 'opposite' | 'triad' | null;

type PalaceThemeKey =
  | 'life'
  | 'siblings'
  | 'spouse'
  | 'children'
  | 'wealth'
  | 'health'
  | 'travel'
  | 'friends'
  | 'career'
  | 'property'
  | 'mental'
  | 'parents';

function resolvePalaceTheme(hanzi: string, title: string): PalaceThemeKey {
  const h = hanzi.trim();
  const t = title.toLowerCase();
  if (h.includes('命') || t.includes('life')) return 'life';
  if (h.includes('兄') || t.includes('sibling')) return 'siblings';
  if (h.includes('夫') || t.includes('spouse') || t.includes('marriage')) return 'spouse';
  if (h.includes('子') || t.includes('child')) return 'children';
  if (h.includes('财') || h.includes('財') || t.includes('wealth')) return 'wealth';
  if (h.includes('疾') || t.includes('health')) return 'health';
  if (h.includes('迁') || h.includes('遷') || t.includes('travel') || t.includes('migration')) return 'travel';
  if (h.includes('交') || h.includes('奴') || t.includes('friend') || t.includes('allies')) return 'friends';
  if (h.includes('官') || t.includes('career') || t.includes('ambition')) return 'career';
  if (h.includes('田') || t.includes('property') || t.includes('estate')) return 'property';
  if (h.includes('福') || t.includes('mental') || t.includes('karma') || t.includes('fortune')) return 'mental';
  return 'parents';
}

/**
 * 12 Bespoke Static 3D Pastel Thematic Corner Decorations — 1 unique motif per Palace domain
 */
function PalaceThematicBackdrop({ hanzi, title }: { hanzi: string; title: string }) {
  const theme = resolvePalaceTheme(hanzi, title);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18.25px]"
    >
      <svg
        viewBox="0 0 88 88"
        fill="none"
        className="absolute right-1.5 bottom-7 h-16 w-16 opacity-65"
      >
        {theme === 'life' && (
          /* Life Palace: Imperial North Star Crown & Halo */
          <g>
            <circle cx="46" cy="48" r="28" fill="#F3EEFF" />
            <path
              d="M 22 60 L 18 36 L 34 45 L 46 26 L 58 45 L 74 36 L 70 60 Z"
              fill="#DDD6FE"
              stroke="#7C5AF0"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <rect x="22" y="58" width="48" height="8" rx="4" fill="#FFE680" stroke="#D99B00" strokeWidth="1.8" />
            <circle cx="46" cy="18" r="5" fill="#FFD426" stroke="#B45309" strokeWidth="1.6" />
          </g>
        )}

        {theme === 'siblings' && (
          /* Siblings: Twin Interlocking Jade Harmony Rings */
          <g>
            <circle cx="34" cy="48" r="19" fill="#E6F4FF" stroke="#38BDF8" strokeWidth="2.4" />
            <circle cx="34" cy="48" r="10" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.4" />
            <circle cx="56" cy="48" r="19" fill="#F3EEFF" fillOpacity="0.82" stroke="#7C5AF0" strokeWidth="2.4" />
            <circle cx="56" cy="48" r="10" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.4" />
            <ZiWeiSparkle cx={45} cy={24} r={4.2} />
          </g>
        )}

        {theme === 'spouse' && (
          /* Spouse / Marriage: Silk Ribbon Hearts & Crescent */
          <g>
            <circle cx="46" cy="48" r="26" fill="#FFF1F5" />
            <path
              d="M 46 66 C 46 66 22 51 22 36 C 22 27 29 22 36 22 C 41 22 44 25 46 29 C 48 25 51 22 56 22 C 63 22 70 27 70 36 C 70 51 46 66 46 66 Z"
              fill="#FECDD3"
              stroke="#E11D48"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M 30 34 C 30 30 34 28 38 28" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="64" cy="22" r="4" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
          </g>
        )}

        {theme === 'children' && (
          /* Children: Sprouting Dew Lotus Bud & Seed */
          <g>
            <circle cx="46" cy="52" r="24" fill="#ECFDF5" />
            <path d="M 46 66 V 42" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />
            <path
              d="M 46 52 C 32 52 24 44 26 36 C 34 36 42 42 46 52 Z"
              fill="#A7F3D0"
              stroke="#059669"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 46 46 C 60 46 68 38 66 30 C 58 30 50 36 46 46 Z"
              fill="#D1FAE5"
              stroke="#059669"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="46" cy="26" r="6" fill="#FFE680" stroke="#D97706" strokeWidth="1.8" />
          </g>
        )}

        {theme === 'wealth' && (
          /* Wealth & Prosperity: Golden Yuanbao Ingot & Lucky Coin */
          <g>
            <circle cx="46" cy="48" r="26" fill="#FFFBEB" />
            <path
              d="M 18 46 Q 28 52 46 52 Q 64 52 74 46 L 66 64 Q 46 70 26 64 Z"
              fill="#FDE68A"
              stroke="#D97706"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <ellipse cx="46" cy="44" rx="16" ry="10" fill="#FFD426" stroke="#B45309" strokeWidth="2" />
            <path d="M 38 41 Q 46 37 54 41" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <ZiWeiSparkle cx={66} cy={24} r={4.2} />
          </g>
        )}

        {theme === 'health' && (
          /* Health & Well-being: Healing Jade Calabash Gourd (葫芦) */
          <g>
            <circle cx="46" cy="50" r="26" fill="#ECFDF5" />
            <circle cx="46" cy="55" r="16" fill="#A7F3D0" stroke="#059669" strokeWidth="2.2" />
            <circle cx="46" cy="34" r="10.5" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
            <rect x="40" y="42" width="12" height="4" rx="2" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
            <path d="M 46 23 C 46 18 52 16 56 19" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {theme === 'travel' && (
          /* Travel & Migration: Celestial Wind-Compass Star */
          <g>
            <circle cx="46" cy="46" r="26" fill="#EFF8FF" stroke="#93D2FF" strokeWidth="1.8" strokeDasharray="4 4" />
            <polygon
              points="46,16 54,40 76,46 54,52 46,76 38,52 16,46 38,40"
              fill="#BAE6FD"
              stroke="#0284C7"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="46" cy="46" r="6" fill="#FFD426" stroke="#B45309" strokeWidth="1.6" />
          </g>
        )}

        {theme === 'friends' && (
          /* Friends & Allies: 3-Star Constellation Bridge */
          <g>
            <circle cx="46" cy="48" r="26" fill="#F5F3FF" />
            <path d="M 24 58 L 46 28 L 68 58 Z" stroke="#8B5CF6" strokeWidth="2.2" strokeDasharray="4 3" fill="#EDE9FE" fillOpacity="0.6" />
            <circle cx="46" cy="28" r="7" fill="#FFD426" stroke="#B45309" strokeWidth="1.8" />
            <circle cx="24" cy="58" r="6.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
            <circle cx="68" cy="58" r="6.5" fill="#DDD6FE" stroke="#6D3AE6" strokeWidth="1.8" />
          </g>
        )}

        {theme === 'career' && (
          /* Career & Ambition: Imperial Scroll & Summit Crown Peak */
          <g>
            <circle cx="46" cy="48" r="26" fill="#F4F0FF" />
            <path d="M 18 64 L 40 30 L 54 48 L 62 36 L 76 64 Z" fill="#DDD6FE" stroke="#6D3AE6" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M 34 40 L 40 30 L 46 40 Z" fill="#FFFFFF" />
            <ZiWeiSparkle cx={40} cy={20} r={4.6} />
          </g>
        )}

        {theme === 'property' && (
          /* Property & Real Estate: Curved Imperial Pavilion Roof & Gate */
          <g>
            <circle cx="46" cy="50" r="26" fill="#FFFBEB" />
            <path d="M 18 44 Q 46 20 74 44 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="26" y="44" width="40" height="22" rx="4" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
            <path d="M 40 66 V 54 A 6 6 0 0 1 52 54 V 66 Z" fill="#EDE9FE" stroke="#6D3AE6" strokeWidth="1.6" />
          </g>
        )}

        {theme === 'mental' && (
          /* Mental / Karma: Serene Blooming Wisdom Lotus */
          <g>
            <circle cx="46" cy="48" r="26" fill="#EEF2FF" />
            <path d="M 46 22 C 55 34 55 50 46 60 C 37 50 37 34 46 22 Z" fill="#C7D2FE" stroke="#4F46E5" strokeWidth="2" />
            <path d="M 46 60 C 30 56 22 44 24 34 C 34 38 42 48 46 60 Z" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
            <path d="M 46 60 C 62 56 70 44 68 34 C 58 38 50 48 46 60 Z" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
            <circle cx="46" cy="46" r="4" fill="#FFD426" stroke="#B45309" strokeWidth="1.4" />
          </g>
        )}

        {theme === 'parents' && (
          /* Parents & Ancestry: Heritage Pine Tree & Protective Halo */
          <g>
            <circle cx="46" cy="48" r="26" fill="#FFFBF2" />
            <rect x="42" y="54" width="8" height="14" rx="3" fill="#FDE68A" stroke="#B45309" strokeWidth="1.8" />
            <circle cx="46" cy="36" r="14" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
            <circle cx="34" cy="44" r="10" fill="#A7F3D0" stroke="#059669" strokeWidth="2" />
            <circle cx="58" cy="44" r="10" fill="#A7F3D0" stroke="#059669" strokeWidth="2" />
            <ZiWeiSparkle cx={46} cy={18} r={3.8} />
          </g>
        )}
      </svg>
    </div>
  );
}

function PalaceCell({
  palace,
  harmonyRole,
  onFocus,
}: {
  palace: OriasZiWeiPalaceEntry;
  harmonyRole: HarmonyRole;
  onFocus: (branch: OriasZiWeiBranch) => void;
}) {
  const firstStarMeta = palace.majorStars[0]
    ? getZiWeiStarById(palace.majorStars[0].name)
    : undefined;

  const item: OriasInterpretationItem = palace.interpretation ?? {
    id: `ziwei-palace-${palace.branch.toLowerCase()}`,
    eyebrow: `Ming Pan · ${palace.stemBranch} (${palace.hanzi})`,
    badge: palace.ageRange ? `Da Xian ${palace.ageRange}` : palace.branch,
    title: palace.title,
    subtitle:
      palace.majorStars.length > 0
        ? palace.majorStars
            .map((s) => (s.brightness ? `${s.name} (${s.brightness})` : s.name))
            .join(' · ')
        : 'Istana Kosong (Meminjam Bintang Istana Seberang)',
    tone: 'prism',
    icon: firstStarMeta ? (
      <OriasZiWeiArtwork id={firstStarMeta.id} size={56} showAura={false} showSparkles={false} />
    ) : undefined,
    keywords: [
      palace.hanzi,
      palace.stemBranch,
      ...(palace.isLifePalace ? ['Life Palace'] : []),
      ...(palace.isBodyPalace ? ['Body Palace'] : []),
    ],
    summary: `Istana ${palace.title} (${palace.hanzi}) berada di cabang ${palace.stemBranch}${
      palace.majorStars.length > 0
        ? ` dengan bintang utama ${palace.majorStars.map((s) => s.name).join(', ')}.`
        : ' tanpa bintang utama langsung (membaca resonansi istana seberang).'
    }`,
  };

  const { inspecting, props: inspectProps } = useZiWeiInspectProps(item);

  const isFocus = harmonyRole === 'focus';
  const isConnected = harmonyRole === 'opposite' || harmonyRole === 'triad';

  const rimBg =
    isFocus || palace.isLifePalace
      ? ZIWEI_CARD_SHELL.rim
      : isConnected
        ? ZIWEI_CARD_SHELL.triadRim
        : ZIWEI_CARD_SHELL.softRim;

  const boxShadow = isFocus
    ? ZIWEI_CARD_SHELL.heroShadow
    : isConnected
      ? '0 4px 0 rgba(164, 144, 245, 0.62), 0 12px 24px -16px rgba(82, 39, 204, 0.24)'
      : ZIWEI_CARD_SHELL.innerShadow;

  return (
    <div
      {...inspectProps}
      data-testid={`ziwei-palace-${palace.branch.toLowerCase()}`}
      onClick={(e) => {
        if (inspecting && inspectProps.onClick) {
          (inspectProps.onClick as (ev: React.MouseEvent) => void)(e);
          return;
        }
        onFocus(palace.branch);
      }}
      className={`relative rounded-[20px] h-full transition-all duration-150 cursor-pointer ${
        BRANCH_GRID_AREA[palace.branch]
      } ${inspecting ? 'bg-white' : 'p-[1.75px]'}`}
      style={inspecting ? undefined : { background: rimBg, boxShadow }}
    >
      {/* Harmony Role Floating Chip (San Fang Si Zheng) */}
      {harmonyRole && !inspecting && (
        <span
          translate="no"
          className={`notranslate pointer-events-none absolute -top-2.5 left-3 z-20 rounded-full px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider shadow-xs ${
            isFocus
              ? 'bg-[#5227CC] text-white'
              : harmonyRole === 'opposite'
                ? 'border border-[#B6DEFC] bg-[#EFF8FF] text-[#0369A1]'
                : 'border border-[#DFD4FC] bg-[#F5F1FF] text-[#5227CC]'
          }`}
        >
          {isFocus ? 'Fokus' : harmonyRole === 'opposite' ? 'Seberang · 对宫' : 'Triad · 三合'}
        </span>
      )}

      <div
        className="relative rounded-[18.25px] h-full min-h-[172px] p-3.5 flex flex-col justify-between gap-2.5 text-[#1A1429]"
        style={{
          background:
            isFocus || palace.isLifePalace
              ? 'linear-gradient(168deg, #FBF8FF 0%, #F3ECFF 48%, #FFFFFF 92%)'
              : isConnected
                ? 'linear-gradient(168deg, #FFFFFF 0%, #F7F5FF 65%, #F2F9FF 100%)'
                : 'linear-gradient(172deg, #FFFFFF 0%, #FAF9FF 100%)',
        }}
      >
        {/* Bespoke Thematic Palace Decoration */}
        <PalaceThematicBackdrop hanzi={palace.hanzi} title={palace.title} />

        {/* Top Header: Stem-Branch + Palace Hanzi */}
        <div className="relative z-10 space-y-1">
          <div className="flex items-center justify-between gap-1.5">
            <span
              translate="no"
              className="notranslate inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[#6E678A]"
            >
              <span>{palace.stemBranch}</span>
              {palace.isBodyPalace && (
                <span className="rounded-full bg-[#FFF7D6] border border-[#F6DC84] px-1.5 py-0 text-[9.5px] font-extrabold text-[#B45309]">
                  身
                </span>
              )}
            </span>
            <span
              translate="no"
              className={`notranslate rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                palace.isLifePalace
                  ? 'bg-[#5227CC] text-white'
                  : 'border border-[#E5DCFA] bg-[#F6F3FF] text-[#5227CC]'
              }`}
            >
              {palace.hanzi}
            </span>
          </div>

          <h4 className="font-display text-[13.5px] font-extrabold text-[#1A1429] leading-snug">
            {palace.title}
          </h4>
        </div>

        {/* Middle: Major Stars + Auspicious/Malefic Stars */}
        <div className="relative z-10 flex-1 space-y-1.5">
          {palace.majorStars.length > 0 ? (
            <div className="space-y-1">
              {palace.majorStars.map((star) => {
                const bright = star.brightness
                  ? ZIWEI_BRIGHTNESS_META[star.brightness]
                  : null;
                return (
                  <div
                    key={star.name}
                    translate="no"
                    className="notranslate flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-bold text-[#1A1429] truncate">{star.name}</span>
                    {bright && (
                      <span
                        className="shrink-0 rounded-full border px-1.5 py-0 font-mono text-[9.5px] font-extrabold"
                        style={{
                          color: bright.color,
                          backgroundColor: bright.bg,
                          borderColor: bright.border,
                        }}
                      >
                        {bright.label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs italic font-medium text-[#9A91B8]">Kosong</p>
          )}

          {((palace.auspiciousStars && palace.auspiciousStars.length > 0) ||
            (palace.maleficStars && palace.maleficStars.length > 0)) && (
            <div className="flex flex-wrap gap-x-2 gap-y-0.5 pt-0.5 text-[10.5px] font-semibold">
              {palace.auspiciousStars?.map((s) => (
                <span key={s} translate="no" className="notranslate text-[#0284C7]">
                  {s}
                </span>
              ))}
              {palace.maleficStars?.map((s) => (
                <span key={s} translate="no" className="notranslate text-[#E11D48]">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Si Hua Tags + Life Stage + Da Xian Age Range */}
        <div className="relative z-10 pt-2 border-t border-[#EFEAF9] flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1 min-w-0">
            {palace.siHua?.map((tag) => {
              const t = resolveSiHuaTone(tag);
              return (
                <span
                  key={tag}
                  translate="no"
                  className="notranslate rounded-full border px-1.5 py-0 font-mono text-[9.5px] font-extrabold"
                  style={{
                    color: t.color,
                    backgroundColor: t.bg,
                    borderColor: t.border,
                  }}
                >
                  {t.label}
                </span>
              );
            })}
            {palace.lifeStage && (!palace.siHua || palace.siHua.length === 0) && (
              <span
                translate="no"
                className="notranslate font-mono text-[10.5px] font-bold text-[#7A819A]"
              >
                {palace.lifeStage}
              </span>
            )}
          </div>

          <div className="shrink-0 flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#6E678A]">
            {palace.lifeStage && palace.siHua && palace.siHua.length > 0 && (
              <span translate="no" className="notranslate text-[#9A91B8]">
                {palace.lifeStage}
              </span>
            )}
            {palace.ageRange && (
              <span translate="no" className="notranslate text-[#5227CC]">
                {palace.ageRange}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * OriasZiWeiMingPanBoard — Interactive 4×4 Zi Wei Dou Shu 12 Palaces Sacred Chart (命盘)
 * Features 12 bespoke static 3D thematic palace motifs, interactive San Fang Si Zheng (三方四正)
 * triad & opposite palace illumination, 2×2 Imperial Center Sanctuary, and Magic Inspection.
 */
export function OriasZiWeiMingPanBoard({
  palaces,
  center,
  defaultFocusBranch,
  className = '',
  testId = 'orias-ziwei-ming-pan',
}: OriasZiWeiMingPanBoardProps) {
  const initialBranch =
    defaultFocusBranch ??
    palaces.find((p) => p.isLifePalace)?.branch ??
    palaces[0]?.branch ??
    'Hai';

  const [focusBranch, setFocusBranch] = useState<OriasZiWeiBranch>(initialBranch);

  const harmony = useMemo(() => getZiWeiSanFangSiZheng(focusBranch), [focusBranch]);
  const palaceByBranch = useMemo(() => {
    const map = new Map<OriasZiWeiBranch, OriasZiWeiPalaceEntry>();
    for (const p of palaces) map.set(p.branch, p);
    return map;
  }, [palaces]);

  const focusPalace = palaceByBranch.get(focusBranch);
  const mingZhuStar = getZiWeiStarById(center.mingZhu.split('(')[0].trim());
  const shenZhuStar = getZiWeiStarById(center.shenZhu.split('(')[0].trim());

  const centerItem: OriasInterpretationItem = center.interpretation ?? {
    id: 'ziwei-center-sanctuary',
    eyebrow: `Zi Wei Dou Shu · ${center.polarityLabel}`,
    badge: center.bureauTitle,
    title: center.bureauTitle,
    subtitle: `${center.mingZhu} · ${center.shenZhu}`,
    tone: 'prism',
    icon: mingZhuStar ? (
      <OriasZiWeiArtwork id={mingZhuStar.id} size={56} showAura={false} showSparkles={false} />
    ) : undefined,
    keywords: [center.bureauTitle, center.polarityLabel, center.daXianDirection],
    summary: `Pusat Ming Pan dengan ${center.bureauTitle} (${center.polarityLabel}), Life Palace di ${center.lifePalaceLabel}, dan Body Palace di ${center.bodyPalaceLabel}.`,
  };
  const { inspecting: centerInspecting, props: centerInspectProps } =
    useZiWeiInspectProps(centerItem);

  const getRole = (branch: OriasZiWeiBranch): HarmonyRole => {
    if (branch === harmony.self) return 'focus';
    if (branch === harmony.opposite) return 'opposite';
    if (harmony.triad.includes(branch)) return 'triad';
    return null;
  };

  return (
    <section
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ZIWEI_CARD_SHELL.rim,
        boxShadow: ZIWEI_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-4 sm:p-5 pt-5 text-[#1A1429]"
        style={{ background: ZIWEI_CARD_SHELL.surface }}
      >
        {/* Classic 4×4 Ming Pan Grid on Desktop, Clean Stacked Center + 12 Palaces on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
          {/* CENTER 2×2 IMPERIAL SANCTUARY */}
          <div
            {...centerInspectProps}
            data-testid="ziwei-center-sanctuary"
            className={`relative rounded-[22px] sm:col-span-2 lg:col-start-2 lg:col-span-2 lg:row-start-2 lg:row-span-2 transition-all duration-150 ${
              centerInspecting ? 'cursor-pointer bg-white' : 'p-[2px]'
            }`}
            style={
              centerInspecting
                ? undefined
                : {
                    background: ZIWEI_CARD_SHELL.rim,
                    boxShadow: ZIWEI_CARD_SHELL.heroShadow,
                  }
            }
          >
            {!centerInspecting && (
              <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 right-4 z-20">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <ZiWeiSparkle cx={8} cy={8} r={6.5} />
                </svg>
              </span>
            )}

            <div
              className="relative rounded-[20px] h-full p-5 flex flex-col justify-between gap-4 text-[#1A1429]"
              style={{
                background:
                  'linear-gradient(155deg, #FFFFFF 0%, #F9F6FF 48%, #F3F9FF 84%, #FFFDF5 100%)',
              }}
            >
              {/* Unique Subtle Observatory Compass Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]"
              >
                <svg
                  viewBox="0 0 280 280"
                  fill="none"
                  className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 opacity-40"
                >
                  <circle cx="140" cy="140" r="110" stroke="#DFD5FA" strokeWidth="1.2" strokeDasharray="5 6" />
                  <circle cx="140" cy="140" r="72" stroke="#B6DEFC" strokeWidth="1.1" />
                  <polygon points="140,22 240,196 40,196" fill="none" stroke="#E5DCFA" strokeWidth="1.1" />
                </svg>
              </div>

              {/* 1. Bureau Title + Polarity Badge (Single-Row Aligned) + Lunar/Solar Calendar */}
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    translate="no"
                    className="notranslate font-display text-base sm:text-[17px] font-extrabold text-[#1A1429] leading-tight min-w-0 truncate"
                  >
                    {center.bureauTitle}
                  </h3>
                  <div className="shrink-0">
                    <OriasBadge tone="prism" size="sm" sparkle>
                      <span translate="no" className="notranslate">
                        {center.polarityLabel}
                      </span>
                    </OriasBadge>
                  </div>
                </div>

                <div className="space-y-0.5 text-[11.5px] font-medium text-[#646B82]">
                  <p translate="no" className="notranslate">
                    {center.lunarCaption}
                  </p>
                  <p translate="no" className="notranslate font-mono text-[10.5px] text-[#7A819A]">
                    {center.solarCaption}
                  </p>
                </div>
              </div>

              {/* 2. Life/Body Palace + Ming Zhu/Shen Zhu Ruling Stars */}
              <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-2 border-t border-[#EFEAF9]">
                <div className="rounded-[14px] border border-[#E6DFFA] bg-white/90 px-3 py-2">
                  <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#6E678A]">
                    Life Palace (命宫)
                  </span>
                  <span
                    translate="no"
                    className="notranslate font-display text-sm font-extrabold text-[#5227CC]"
                  >
                    {center.lifePalaceLabel}
                  </span>
                </div>

                <div className="rounded-[14px] border border-[#E6DFFA] bg-white/90 px-3 py-2">
                  <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#6E678A]">
                    Body Palace (身宫)
                  </span>
                  <span
                    translate="no"
                    className="notranslate font-display text-sm font-extrabold text-[#1A1429]"
                  >
                    {center.bodyPalaceLabel}
                  </span>
                </div>

                <div className="rounded-[14px] border border-[#E6DFFA] bg-white/90 px-3 py-2 flex items-center gap-2">
                  {mingZhuStar && (
                    <OriasZiWeiArtwork
                      id={mingZhuStar.id}
                      size={30}
                      showAura={false}
                      showSparkles={false}
                    />
                  )}
                  <div className="min-w-0">
                    <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#6E678A]">
                      Ming Zhu (命主)
                    </span>
                    <span
                      translate="no"
                      className="notranslate block font-display text-xs sm:text-sm font-extrabold text-[#1A1429] truncate"
                    >
                      {center.mingZhu}
                    </span>
                  </div>
                </div>

                <div className="rounded-[14px] border border-[#E6DFFA] bg-white/90 px-3 py-2 flex items-center gap-2">
                  {shenZhuStar && (
                    <OriasZiWeiArtwork
                      id={shenZhuStar.id}
                      size={30}
                      showAura={false}
                      showSparkles={false}
                    />
                  )}
                  <div className="min-w-0">
                    <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#6E678A]">
                      Shen Zhu (身主)
                    </span>
                    <span
                      translate="no"
                      className="notranslate block font-display text-xs sm:text-sm font-extrabold text-[#1A1429] truncate"
                    >
                      {center.shenZhu}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. Si Hua (Four Transformations) & San Fang Si Zheng Active Indicator */}
              <div className="relative z-10 space-y-2.5 pt-2 border-t border-[#EFEAF9]">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#6E678A]">
                    Si Hua (Four Transformations)
                  </span>
                  <span
                    translate="no"
                    className="notranslate font-mono text-[10px] font-bold text-[#5227CC]"
                  >
                    {center.daXianDirection}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {center.siHuaBindings.map((binding) => {
                    const t = resolveSiHuaTone(binding.id);
                    return (
                      <div
                        key={binding.id}
                        translate="no"
                        className="notranslate flex items-center justify-between gap-2 rounded-[11px] border px-2.5 py-1.5 text-xs"
                        style={{
                          backgroundColor: t.bg,
                          borderColor: t.border,
                        }}
                      >
                        <span className="font-mono text-[10.5px] font-extrabold" style={{ color: t.color }}>
                          {t.label}
                        </span>
                        <span className="font-display text-xs font-extrabold text-[#1A1429]">
                          {binding.starName}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Live San Fang Si Zheng (三方四正) Indicator */}
                <div className="rounded-[12px] border border-[#E5DCFA] bg-[#F7F4FF]/90 px-3 py-1.5 flex flex-wrap items-center justify-between gap-1.5 text-[10.5px]">
                  <span className="font-mono font-extrabold text-[#5227CC]">
                    三方四正 · {focusPalace?.title ?? focusBranch}
                  </span>
                  <span className="font-medium text-[#646B82]">
                    Klik istana lain untuk melihat triad
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 12 PALACES AROUND THE PERIMETER */}
          {palaces.map((palace) => (
            <PalaceCell
              key={palace.branch}
              palace={palace}
              harmonyRole={getRole(palace.branch)}
              onFocus={setFocusBranch}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
