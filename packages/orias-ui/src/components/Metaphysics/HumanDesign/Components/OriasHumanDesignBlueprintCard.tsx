import type { OriasInterpretationItem } from '../../../../lib/utils/Modals/interpretation';
import { OriasBadge } from '../../../AvatarTag/OriasBadge';
import {
  HD_CARD_SHELL,
  HdClayMedallion,
  HdSparkle,
  useHdInspectProps,
} from './shared';

export interface OriasHumanDesignBlueprintField {
  value: string;
  /** Optional subtitle/caption (e.g. `'Hermit'` for Profile `'2/5'`) */
  caption?: string;
  interpretation?: OriasInterpretationItem;
}

export interface OriasHumanDesignBlueprintCardProps {
  /** Human Design Energy Type (e.g. `'Manifesting Generator'`) */
  typeName: string;
  typeInterpretation?: OriasInterpretationItem;
  strategy: OriasHumanDesignBlueprintField;
  authority: OriasHumanDesignBlueprintField;
  profile: OriasHumanDesignBlueprintField;
  definition: OriasHumanDesignBlueprintField;
  signature: OriasHumanDesignBlueprintField;
  notSelf: OriasHumanDesignBlueprintField;
  incarnationCross: OriasHumanDesignBlueprintField & {
    /** Optional 4-gate notation (e.g. `'3/50 | 60/56'`) */
    gatesCode?: string;
  };
  className?: string;
  testId?: string;
}

function buildFallbackFieldItem(
  id: string,
  eyebrow: string,
  title: string,
  badge: string,
  summary: string,
): OriasInterpretationItem {
  return {
    id,
    eyebrow,
    badge,
    title,
    subtitle: eyebrow,
    tone: 'prism',
    keywords: [eyebrow, badge],
    summary,
  };
}

function BlueprintStatTile({
  label,
  tag,
  field,
  tone = 'prism',
  fallbackId,
  fallbackSummary,
}: {
  label: string;
  tag?: string;
  field: OriasHumanDesignBlueprintField;
  tone?: 'prism' | 'emerald' | 'rose' | 'sky';
  fallbackId: string;
  fallbackSummary: string;
}) {
  const item =
    field.interpretation ??
    buildFallbackFieldItem(
      fallbackId,
      `Human Design · ${label}`,
      field.value,
      tag ?? label,
      fallbackSummary,
    );
  const { inspecting, props: inspectProps } = useHdInspectProps(item);

  const valueColor =
    tone === 'emerald'
      ? 'text-[#047857]'
      : tone === 'rose'
        ? 'text-[#BE123C]'
        : tone === 'sky'
          ? 'text-[#0A549E]'
          : 'text-[#1A1429]';

  const borderIdle =
    tone === 'emerald'
      ? '#BCEAD6'
      : tone === 'rose'
        ? '#F7C6D6'
        : tone === 'sky'
          ? '#C2E1FC'
          : '#E6DFFA';

  const bgIdle =
    tone === 'emerald'
      ? 'linear-gradient(155deg, #FFFFFF 0%, #F2FDF8 100%)'
      : tone === 'rose'
        ? 'linear-gradient(155deg, #FFFFFF 0%, #FFF4F7 100%)'
        : tone === 'sky'
          ? 'linear-gradient(155deg, #FFFFFF 0%, #F3F9FF 100%)'
          : 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 100%)';

  return (
    <div
      {...inspectProps}
      className={`relative rounded-[18px] border-[1.5px] bg-white px-4 py-3 transition-all duration-150 ${
        inspecting ? 'cursor-pointer' : ''
      }`}
      style={
        inspecting
          ? undefined
          : {
              background: bgIdle,
              borderColor: borderIdle,
              boxShadow: HD_CARD_SHELL.subCardShadow,
            }
      }
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E678A]">
          {label}
        </span>
        {tag && (
          <span
            translate="no"
            className="notranslate rounded-full border border-[#E5DCFA] bg-white px-2 py-0.5 font-mono text-[9.5px] font-extrabold text-[#5227CC]"
          >
            {tag}
          </span>
        )}
      </div>
      <p className={`mt-1 font-display text-sm sm:text-[15px] font-extrabold ${valueColor}`}>
        {field.value}
      </p>
      {field.caption && (
        <p className="mt-0.5 text-[11px] font-medium text-[#646B82]">{field.caption}</p>
      )}
    </div>
  );
}

/**
 * OriasHumanDesignBlueprintCard — Playful Aura Compass & Life Cross Blueprint Card
 * Presents Energy Type, Strategy, Authority, Profile, Definition, Signature vs Not-Self,
 * and Incarnation Cross as individually inspectable tactile 3D Human Design tiles.
 */
export function OriasHumanDesignBlueprintCard({
  typeName,
  typeInterpretation,
  strategy,
  authority,
  profile,
  definition,
  signature,
  notSelf,
  incarnationCross,
  className = '',
  testId = 'orias-hd-blueprint-card',
}: OriasHumanDesignBlueprintCardProps) {
  const crossItem =
    incarnationCross.interpretation ??
    buildFallbackFieldItem(
      'hd-incarnation-cross',
      'Human Design · Incarnation Cross',
      incarnationCross.value,
      incarnationCross.gatesCode ?? 'Life Theme',
      `Incarnation Cross ${incarnationCross.value} menggambarkan tema panggilan hidup utama dari 4 gerbang Sun & Earth (Design + Personality).`,
    );
  const { inspecting: crossInspecting, props: crossInspectProps } = useHdInspectProps(crossItem);

  const resolvedTypeItem =
    typeInterpretation ??
    buildFallbackFieldItem(
      'hd-type',
      'Human Design · Energy Type',
      typeName,
      authority.value,
      `Tipe energi ${typeName} menentukan cara auramu berinteraksi dengan dunia dan strategi alami untuk mengambil keputusan.`,
    );
  const { inspecting: typeInspecting, props: typeInspectProps } = useHdInspectProps(resolvedTypeItem);

  return (
    <article
      data-testid={testId}
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: HD_CARD_SHELL.rim,
        boxShadow: HD_CARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] p-5 sm:p-6 space-y-4 text-[#1A1429]"
        style={{ background: HD_CARD_SHELL.surface }}
      >
        {/* Unique Thematic Backdrop: Lively Aura Ripple Rings · 3D 4-Point Incarnation Cross · Profile Gems */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        >
          <svg
            viewBox="0 0 680 340"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Soft Aura Pastel Waves top-right & bottom-left */}
            <circle cx="622" cy="46" r="108" fill="#F5F0FF" opacity="0.6" />
            <circle cx="622" cy="46" r="82" stroke="#D7C8FA" strokeWidth="1.6" strokeDasharray="5 6" />
            <circle cx="622" cy="46" r="56" stroke="#F7B8CC" strokeWidth="1.5" strokeDasharray="4 5" />
            <circle cx="622" cy="46" r="32" fill="#FFF9E6" stroke="#F0CC59" strokeWidth="1.6" />

            {/* Playful 3D 4-Point Incarnation Cross Medallion in Top-Center-Right */}
            <g transform="translate(348 14)">
              {/* Vertical Personality Arm */}
              <rect x="21" y="2" width="10" height="48" rx="5" fill="#EDE6FF" stroke="#5227CC" strokeWidth="1.6" />
              {/* Horizontal Design Arm */}
              <rect x="2" y="21" width="48" height="10" rx="5" fill="#FFEAF1" stroke="#E11D48" strokeWidth="1.6" />
              {/* 4 Corner Gate Pearls */}
              <circle cx="26" cy="4" r="4.5" fill="#7C5AF0" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="26" cy="48" r="4.5" fill="#7C5AF0" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="4" cy="26" r="4.5" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="48" cy="26" r="4.5" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />
              {/* Golden Center Gem */}
              <circle cx="26" cy="26" r="7" fill="#FFF3BF" stroke="#D99B00" strokeWidth="1.6" />
              <HdSparkle cx={26} cy={26} r={4} />
            </g>

            {/* Floating Playful 3D Center Confetti & Energy Dots */}
            <g transform="translate(454 24)">
              <path d="M12 0 L24 12 L12 24 L0 12 Z" transform="translate(0 2.5)" fill="#E6C967" opacity="0.55" />
              <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="#FFF9DC" stroke="#D99B00" strokeWidth="1.5" strokeLinejoin="round" />
            </g>
            <g transform="translate(284 22)">
              <path d="M11 0 L22 18 H0 Z" transform="translate(0 2.5)" fill="#8FE0BE" opacity="0.55" />
              <path d="M11 0 L22 18 H0 Z" fill="#E8FDF4" stroke="#059669" strokeWidth="1.5" strokeLinejoin="round" />
            </g>

            {/* Bottom-Left Subtle Aura Arc & Diamond Accent */}
            <circle cx="32" cy="322" r="68" stroke="#CBE4FD" strokeWidth="1.4" strokeDasharray="4 6" opacity="0.7" />
            <g transform="translate(16 286)">
              <rect x="0" y="2" width="16" height="16" rx="4.5" fill="#F5B2C8" opacity="0.55" />
              <rect x="0" y="0" width="16" height="16" rx="4.5" fill="#FFF0F5" stroke="#E11D48" strokeWidth="1.4" />
            </g>

            <HdSparkle cx={434} cy={52} r={4.6} fill="#7DC5FA" stroke="#2563EB" />
            <HdSparkle cx={522} cy={30} r={4.8} fill="#F43F5E" stroke="#BE123C" />
            <HdSparkle cx={622} cy={46} r={5.4} />
          </svg>
        </div>

        {/* Energy Type Header Pill */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div
            {...typeInspectProps}
            className={`inline-flex items-center gap-3 rounded-[18px] px-2 py-1 -mx-2 transition-all ${
              typeInspecting ? 'cursor-pointer' : ''
            }`}
          >
            <HdClayMedallion sizeClass="w-11 h-11 rounded-[15px]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2.8 L20.5 12 L12 21.2 L3.5 12 Z"
                  fill="#FFF3BF"
                  stroke="#D99B00"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="3" fill="#5227CC" />
              </svg>
            </HdClayMedallion>
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E678A]">
                Energy Type
              </span>
              <h3
                translate="no"
                className="notranslate font-display text-lg sm:text-xl font-extrabold text-[#1A1429] leading-tight"
              >
                {typeName}
              </h3>
            </div>
          </div>

          <OriasBadge tone="emerald" size="sm" sparkle>
            <span translate="no" className="notranslate">
              {authority.value} Authority
            </span>
          </OriasBadge>
        </div>

        {/* Core 6 Blueprint Tiles */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <BlueprintStatTile
            label="Strategi"
            field={strategy}
            fallbackId="hd-strategy"
            fallbackSummary={`Strategi ${strategy.value} membantu menghindari resistensi dan membuka aliran peluang paling selaras dengan auramu.`}
          />
          <BlueprintStatTile
            label="Otoritas"
            tag="Inner Compass"
            field={authority}
            tone="emerald"
            fallbackId="hd-authority"
            fallbackSummary={`Otoritas ${authority.value} adalah kompas tubuh yang paling dapat dipercaya dalam mengambil keputusan penting.`}
          />
          <BlueprintStatTile
            label="Profil"
            tag="Role"
            field={profile}
            tone="sky"
            fallbackId="hd-profile"
            fallbackSummary={`Profil ${profile.value} menggambarkan kostum peran sadar (baris pertama) dan karakter bawah sadar (baris kedua).`}
          />
          <BlueprintStatTile
            label="Definisi"
            field={definition}
            fallbackId="hd-definition"
            fallbackSummary={`Pola ${definition.value} menunjukkan cara energi mengalir menghubungkan pusat-pusat terdefinisi di dalam BodyGraph.`}
          />
          <BlueprintStatTile
            label="Signature"
            tag="Aligned"
            field={signature}
            tone="emerald"
            fallbackId="hd-signature"
            fallbackSummary={`Rasa ${signature.value} menjadi sinyal alami bahwa kamu sedang hidup selaras dengan Strategi & Otoritas.`}
          />
          <BlueprintStatTile
            label="Not-Self"
            tag="Signal"
            field={notSelf}
            tone="rose"
            fallbackId="hd-not-self"
            fallbackSummary={`Munculnya ${notSelf.value} adalah alarm lembut untuk berhenti sejenak dan kembali mendengar kompas Otoritasmu.`}
          />
        </div>

        {/* Featured Incarnation Cross Ribbon Banner */}
        <div
          {...crossInspectProps}
          className={`relative z-10 rounded-[18px] border-[1.5px] bg-white px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-all duration-150 ${
            crossInspecting ? 'cursor-pointer' : 'border-[#D7C9FA]'
          }`}
          style={
            crossInspecting
              ? undefined
              : {
                  background: 'linear-gradient(125deg, #FFFFFF 0%, #F7F2FF 55%, #FFF8FB 100%)',
                  boxShadow: HD_CARD_SHELL.subCardShadow,
                }
          }
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-[#DFD4FA] bg-white shadow-[0_2px_0_rgba(218,208,246,0.7)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <line x1="12" y1="3" x2="12" y2="21" stroke="#5227CC" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="3" y1="12" x2="21" y2="12" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="12" cy="12" r="3.2" fill="#FFD426" stroke="#B45309" strokeWidth="1.2" />
              </svg>
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E678A]">
                Incarnation Cross
              </span>
              <p className="font-display text-sm sm:text-[15px] font-extrabold text-[#4A1FD1] truncate">
                {incarnationCross.value}
              </p>
            </div>
          </div>

          {incarnationCross.gatesCode && (
            <span
              translate="no"
              className="notranslate shrink-0 self-start sm:self-center rounded-full border border-[#D7C9FA] bg-white px-3 py-1 font-mono text-[11px] font-extrabold text-[#5227CC] shadow-[0_2px_0_rgba(218,208,246,0.65)]"
            >
              {incarnationCross.gatesCode}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
