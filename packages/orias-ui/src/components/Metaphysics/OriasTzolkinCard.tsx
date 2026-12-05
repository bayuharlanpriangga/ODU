import {
  ORIAS_TZOLKIN_CASTLES,
  ORIAS_TZOLKIN_NAWALS,
  TZOLKIN_COLOR_META,
  getTzolkinCastleById,
  getTzolkinNawalById,
  type OriasTzolkinCastleData,
  type OriasTzolkinCastleId,
  type OriasTzolkinNawalData,
  type OriasTzolkinNawalId,
} from '../../lib/catalogs/Metaphysics/tzolkin';
import {
  OriasTzolkinCastleArtwork,
  OriasTzolkinNawalArtwork,
} from './OriasTzolkinArtwork';

export type OriasTzolkinCardSize = 'sm' | 'md' | 'lg';

export interface OriasTzolkinNawalCardProps {
  nawal?: OriasTzolkinNawalData;
  nawalId?: OriasTzolkinNawalId;
  size?: OriasTzolkinCardSize;
  selected?: boolean;
  interactive?: boolean;
  showSubtitle?: boolean;
  onClick?: (nawal: OriasTzolkinNawalData) => void;
  className?: string;
  testId?: string;
}

export interface OriasTzolkinCastleCardProps {
  castle?: OriasTzolkinCastleData;
  castleId?: OriasTzolkinCastleId;
  size?: OriasTzolkinCardSize;
  selected?: boolean;
  interactive?: boolean;
  onClick?: (castle: OriasTzolkinCastleData) => void;
  className?: string;
  testId?: string;
}

const NAWAL_SIZE_CLASS: Record<OriasTzolkinCardSize, { width: string; title: string; sub: string }> = {
  sm: { width: 'w-full max-w-[172px]', title: 'text-xs', sub: 'text-[10px]' },
  md: { width: 'w-[196px]', title: 'text-sm', sub: 'text-[11px]' },
  lg: { width: 'w-[248px]', title: 'text-base', sub: 'text-xs' },
};

const CASTLE_SIZE_CLASS: Record<OriasTzolkinCardSize, { width: string; title: string; sub: string }> = {
  sm: { width: 'w-full max-w-[240px]', title: 'text-xs', sub: 'text-[10.5px]' },
  md: { width: 'w-full max-w-[290px]', title: 'text-sm', sub: 'text-[11px]' },
  lg: { width: 'w-full max-w-[340px]', title: 'text-base', sub: 'text-xs' },
};

/**
 * OriasTzolkinNawalCard — Color-Matched Interactive Tzolk'in Solar Seal (Nawal) Asset Card
 */
export function OriasTzolkinNawalCard({
  nawal,
  nawalId,
  size = 'sm',
  selected = false,
  interactive = true,
  showSubtitle = true,
  onClick,
  className = '',
  testId,
}: OriasTzolkinNawalCardProps) {
  const resolved =
    nawal ?? (nawalId ? getTzolkinNawalById(nawalId) : undefined) ?? ORIAS_TZOLKIN_NAWALS[0];
  const colorMeta = TZOLKIN_COLOR_META[resolved.color];
  const p = colorMeta.palette;
  const dim = NAWAL_SIZE_CLASS[size];

  return (
    <button
      type="button"
      data-testid={testId ?? `orias-tzolkin-nawal-${resolved.id}`}
      data-tzolkin-color={resolved.color}
      onClick={onClick ? () => onClick(resolved) : undefined}
      style={{
        borderColor: selected ? p.primary : p.border,
        boxShadow: selected
          ? `0 0 0 2px ${p.primary}, 0 6px 0 0 ${p.midTint}, 0 18px 32px -14px rgba(26,20,41,0.28)`
          : `0 4px 0 0 ${p.midTint}, 0 12px 22px -14px rgba(26,20,41,0.2)`,
      }}
      className={`group relative overflow-hidden rounded-[18px] border-[1.5px] bg-white p-2.5 text-left select-none transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] ${
        interactive ? 'hover:-translate-y-1.5 active:translate-y-0' : ''
      } ${onClick ? 'cursor-pointer' : 'cursor-default'} ${dim.width} ${className}`}
    >
      {/* Top Seal Rail */}
      <div className="flex items-center justify-between gap-1.5 px-0.5 pb-1.5">
        <span
          className="px-1.5 py-0.5 rounded-[7px] border font-mono text-[9.5px] font-bold"
          style={{
            backgroundColor: p.softBg,
            borderColor: p.border,
            color: p.ink,
          }}
        >
          #{String(resolved.number).padStart(2, '0')}
        </span>
        <span className="font-mono text-[10px] font-semibold text-[#545A6E] truncate">
          {resolved.mayanName}
        </span>
      </div>

      {/* Bespoke Color-Matched Nawal Artwork */}
      <div
        className="relative aspect-square w-full rounded-[13px] overflow-hidden border"
        style={{ borderColor: p.midTint, backgroundColor: p.softBg }}
      >
        <OriasTzolkinNawalArtwork nawal={resolved} />
      </div>

      {/* Bottom Nameplate */}
      <div className="pt-2 px-0.5 text-center">
        <p className={`font-display font-bold text-[#1A1429] leading-tight truncate ${dim.title}`}>
          {resolved.name}
        </p>
        {showSubtitle && (
          <p
            className={`font-medium leading-tight truncate mt-0.5 ${dim.sub}`}
            style={{ color: p.ink }}
          >
            {resolved.nameId}
          </p>
        )}
      </div>
    </button>
  );
}

/**
 * OriasTzolkinCastleCard — Color-Matched Interactive Tzolk'in Castle Asset Card (5 Castles)
 */
export function OriasTzolkinCastleCard({
  castle,
  castleId,
  size = 'md',
  selected = false,
  interactive = true,
  onClick,
  className = '',
  testId,
}: OriasTzolkinCastleCardProps) {
  const resolved =
    castle ?? (castleId ? getTzolkinCastleById(castleId) : undefined) ?? ORIAS_TZOLKIN_CASTLES[0];
  const colorMeta = TZOLKIN_COLOR_META[resolved.color];
  const p = colorMeta.palette;
  const dim = CASTLE_SIZE_CLASS[size];

  return (
    <button
      type="button"
      data-testid={testId ?? `orias-tzolkin-castle-${resolved.id}`}
      data-tzolkin-color={resolved.color}
      onClick={onClick ? () => onClick(resolved) : undefined}
      style={{
        borderColor: selected ? p.primary : p.border,
        boxShadow: selected
          ? `0 0 0 2px ${p.primary}, 0 6px 0 0 ${p.midTint}, 0 20px 36px -14px rgba(26,20,41,0.3)`
          : `0 4px 0 0 ${p.midTint}, 0 14px 26px -16px rgba(26,20,41,0.22)`,
      }}
      className={`group relative overflow-hidden rounded-[20px] border-[1.5px] bg-white p-3 text-left select-none transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49A6F2] ${
        interactive ? 'hover:-translate-y-1.5 active:translate-y-0' : ''
      } ${onClick ? 'cursor-pointer' : 'cursor-default'} ${dim.width} ${className}`}
    >
      {/* Top Castle Header */}
      <div className="flex items-center justify-between gap-2 px-0.5 pb-2">
        <span
          className="px-2 py-0.5 rounded-full border font-mono text-[10px] font-bold"
          style={{
            backgroundColor: p.softBg,
            borderColor: p.border,
            color: p.ink,
          }}
        >
          {colorMeta.label} · {resolved.direction}
        </span>
        <span className="font-mono text-[10px] font-semibold text-[#545A6E]">
          {resolved.kinRange}
        </span>
      </div>

      {/* Bespoke Color-Matched Fantasy Castle Artwork */}
      <div
        className="relative aspect-[220/180] w-full rounded-[14px] overflow-hidden border"
        style={{ borderColor: p.midTint, backgroundColor: p.softBg }}
      >
        <OriasTzolkinCastleArtwork castle={resolved} />
      </div>

      {/* Bottom Nameplate */}
      <div className="pt-2.5 px-0.5">
        <p className={`font-display font-bold text-[#1A1429] leading-snug truncate ${dim.title}`}>
          {resolved.name}
        </p>
        <p
          className={`font-medium leading-tight truncate mt-0.5 ${dim.sub}`}
          style={{ color: p.ink }}
        >
          {resolved.nameId} · {resolved.court}
        </p>
      </div>
    </button>
  );
}
