import { Fragment, useId, useMemo, useState } from 'react';
import type { OriasAstrologyPlanetId } from '../../lib/catalogs/Icons/astrology';
import {
  HD_CONNECTION_DYNAMIC_META,
  ORIAS_HD_CENTERS,
  ORIAS_HD_CENTER_BY_ID,
  ORIAS_HD_CENTER_POLYGONS,
  ORIAS_HD_CHANNELS,
  ORIAS_HD_GATE_BY_NUMBER,
  ORIAS_HD_GATE_POSITIONS,
  ORIAS_HD_PLANETS,
  buildChannelHalves,
  computeHumanDesignSynastry,
  type OriasHdActivation,
  type OriasHdCenterId,
  type OriasHdCenterMeta,
  type OriasHdGateOwner,
  type OriasHdPlanetId,
  type OriasHdSynastryPerson,
} from '../../lib/utils/Charts/humanDesign';
import { OriasBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasAstrologyIcon } from '../Icons/Astrology/OriasAstrologyIcon';
import { OriasTabs } from '../Tabs/OriasTabs';
import type { OriasHdSelection } from './OriasHumanDesignChart';

export type OriasHdSynastryViewMode = 'combined' | 'electromagnetic' | 'personA' | 'personB';

export interface OriasHumanDesignSynastryChartProps {
  /** Person A — Royal Amethyst energy signature */
  personA: OriasHdSynastryPerson;
  /** Person B — Ruby Rose energy signature */
  personB: OriasHdSynastryPerson;
  /** Show left (Person A) and right (Person B) planetary columns (default true) */
  showPlanetColumns?: boolean;
  /** Show subtle numbers for inactive gates (default true) */
  showInactiveGates?: boolean;
  /** Show top identity badges & view mode tabs (default true) */
  showControls?: boolean;
  /** Show bottom color & electromagnetic legend (default true) */
  showLegend?: boolean;
  /** Controlled selection */
  selection?: OriasHdSelection;
  /** Callback when a center, channel, or gate is clicked or deselected */
  onSelectionChange?: (next: OriasHdSelection) => void;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const PERSON_A_COLOR = '#5227CC'; // Royal Amethyst
const PERSON_A_GLOW = 'rgba(82, 39, 204, 0.24)';

const PERSON_B_COLOR = '#E11D48'; // Ruby Rose
const PERSON_B_GLOW = 'rgba(225, 29, 72, 0.24)';

const CELESTIAL_SPARKLES = [
  { x: 156, y: 42, r: 4.8, color: '#FFD426', delay: '0s' },
  { x: 324, y: 46, r: 4.2, color: '#49A6F2', delay: '0.8s' },
  { x: 112, y: 204, r: 4.4, color: '#5227CC', delay: '1.4s' },
  { x: 368, y: 200, r: 4.8, color: '#E11D48', delay: '0.5s' },
  { x: 48, y: 380, r: 4.2, color: '#49A6F2', delay: '1.9s' },
  { x: 432, y: 376, r: 4.4, color: '#E11D48', delay: '1.1s' },
  { x: 84, y: 626, r: 4.6, color: '#FFD426', delay: '1.6s' },
  { x: 396, y: 624, r: 4.2, color: '#7C5AF0', delay: '2.2s' },
] as const;

function fourPointStarPath(cx: number, cy: number, r: number): string {
  const ir = r * 0.28;
  return `M ${cx} ${cy - r} Q ${cx + ir * 0.4} ${cy - ir * 0.4} ${cx + r} ${cy} Q ${cx + ir * 0.4} ${cy + ir * 0.4} ${cx} ${cy + r} Q ${cx - ir * 0.4} ${cy + ir * 0.4} ${cx - r} ${cy} Q ${cx - ir * 0.4} ${cy - ir * 0.4} ${cx} ${cy - r} Z`;
}

function getCenterShapePath(center: OriasHdCenterMeta): string {
  const pts = ORIAS_HD_CENTER_POLYGONS[center.id];
  if (center.shape === 'square') {
    const [x1, y1] = pts[0];
    const [x2, y2] = pts[2];
    const r = 11;
    return `M ${x1 + r} ${y1} H ${x2 - r} Q ${x2} ${y1} ${x2} ${y1 + r} V ${y2 - r} Q ${x2} ${y2} ${x2 - r} ${y2} H ${x1 + r} Q ${x1} ${y2} ${x1} ${y2 - r} V ${y1 + r} Q ${x1} ${y1} ${x1 + r} ${y1} Z`;
  }
  const cornerRadius = 4.5;
  const segments: string[] = [];
  for (let i = 0; i < pts.length; i += 1) {
    const prev = pts[(i - 1 + pts.length) % pts.length];
    const curr = pts[i];
    const next = pts[(i + 1) % pts.length];
    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const len1 = Math.hypot(v1x, v1y) || 1;
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const len2 = Math.hypot(v2x, v2y) || 1;
    const r = Math.min(cornerRadius, len1 * 0.25, len2 * 0.25);
    const pStartX = curr[0] + (v1x / len1) * r;
    const pStartY = curr[1] + (v1y / len1) * r;
    const pEndX = curr[0] + (v2x / len2) * r;
    const pEndY = curr[1] + (v2y / len2) * r;
    if (i === 0) {
      segments.push(`M ${pStartX.toFixed(2)} ${pStartY.toFixed(2)}`);
    } else {
      segments.push(`L ${pStartX.toFixed(2)} ${pStartY.toFixed(2)}`);
    }
    segments.push(
      `Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${pEndX.toFixed(2)} ${pEndY.toFixed(2)}`
    );
  }
  segments.push('Z');
  return segments.join(' ');
}

function HdPlanetGlyph({
  planet,
  active,
  tint,
}: {
  planet: OriasHdPlanetId;
  active: boolean;
  tint: string;
}) {
  if (planet === 'earth') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
        <circle
          cx="12"
          cy="12"
          r="7.5"
          fill={tint}
          fillOpacity={active ? 0.2 : 0.1}
          stroke={tint}
          strokeWidth="1.8"
        />
        <path
          d="M12 4.5V19.5M4.5 12H19.5"
          stroke={tint}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <OriasAstrologyIcon
      id={planet as OriasAstrologyPlanetId}
      size={15}
      active={active}
      showSpark={false}
    />
  );
}

/**
 * OriasHumanDesignSynastryChart — Dedicated Connection / Composite Human Design BodyGraph
 * Strictly separated from single Natal `OriasHumanDesignChart`. Colors gates & channels by
 * owner (Person A Royal Amethyst vs Person B Ruby Rose vs Both Dual-Prism), illuminates every
 * Electromagnetic channel junction with a golden Citrine 4-point star, and computes the
 * official Connection Theme (9-0, 8-1, 7-2, 6-3, 5-4).
 */
export function OriasHumanDesignSynastryChart({
  personA,
  personB,
  showPlanetColumns = true,
  showInactiveGates = true,
  showControls = true,
  showLegend = true,
  selection: controlledSelection,
  onSelectionChange,
  ariaLabel = 'Diagram Human Design Synastry Connection BodyGraph Orias',
  className = '',
  testId = 'orias-hd-synastry-chart',
}: OriasHumanDesignSynastryChartProps) {
  const uid = useId().replace(/:/g, '');
  const prismGradId = `orias-hds-prism-${uid}`;
  const auraCoreGradId = `orias-hds-aura-${uid}`;
  const spineGradId = `orias-hds-spine-${uid}`;
  const glassFacetGradId = `orias-hds-glass-${uid}`;
  const crystalShadowId = `orias-hds-shadow-${uid}`;
  const stripePatternId = `orias-hds-stripe-${uid}`;

  const [viewMode, setViewMode] = useState<OriasHdSynastryViewMode>('combined');
  const [internalSelection, setInternalSelection] = useState<OriasHdSelection>(null);

  const activeSelection =
    controlledSelection !== undefined ? controlledSelection : internalSelection;

  const setSelection = (next: OriasHdSelection) => {
    if (controlledSelection === undefined) setInternalSelection(next);
    onSelectionChange?.(next);
  };

  const synastry = useMemo(
    () => computeHumanDesignSynastry(personA, personB),
    [personA, personB]
  );

  const connectionByChannelId = useMemo(
    () => new Map(synastry.connectionChannels.map((c) => [c.channel.id, c])),
    [synastry.connectionChannels]
  );

  const channelGeometries = useMemo(
    () => ORIAS_HD_CHANNELS.map((ch) => ({ channel: ch, geom: buildChannelHalves(ch) })),
    []
  );

  // Resolve effective active gate ownership & defined centers according to active viewMode
  const activeViewData = useMemo(() => {
    if (viewMode === 'personA') {
      const owners = new Map<number, OriasHdGateOwner>();
      for (const g of synastry.chartA.activeGates.keys()) owners.set(g, 'a');
      return {
        definedCenters: synastry.chartA.definedCenters,
        definedChannelIds: new Set(synastry.chartA.definedChannels.map((c) => c.id)),
        gateOwners: owners,
      };
    }
    if (viewMode === 'personB') {
      const owners = new Map<number, OriasHdGateOwner>();
      for (const g of synastry.chartB.activeGates.keys()) owners.set(g, 'b');
      return {
        definedCenters: synastry.chartB.definedCenters,
        definedChannelIds: new Set(synastry.chartB.definedChannels.map((c) => c.id)),
        gateOwners: owners,
      };
    }
    if (viewMode === 'electromagnetic') {
      const centers = new Set<OriasHdCenterId>();
      const chIds = new Set<string>();
      const owners = new Map<number, OriasHdGateOwner>();
      for (const item of synastry.electromagneticChannels) {
        chIds.add(item.channel.id);
        centers.add(item.channel.centers[0]);
        centers.add(item.channel.centers[1]);
        owners.set(item.channel.gates[0], item.gateAOwner);
        owners.set(item.channel.gates[1], item.gateBOwner);
      }
      return {
        definedCenters: centers,
        definedChannelIds: chIds,
        gateOwners: owners,
      };
    }
    return {
      definedCenters: synastry.combinedDefinedCenters,
      definedChannelIds: new Set(synastry.connectionChannels.map((c) => c.channel.id)),
      gateOwners: synastry.gateOwners,
    };
  }, [viewMode, synastry]);

  const highlighted = useMemo(() => {
    const centers = new Set<OriasHdCenterId>();
    const channels = new Set<string>();
    const gates = new Set<number>();

    if (!activeSelection) return { centers, channels, gates };

    if (activeSelection.kind === 'center') {
      centers.add(activeSelection.centerId);
      for (const ch of ORIAS_HD_CHANNELS) {
        if (
          ch.centers[0] === activeSelection.centerId ||
          ch.centers[1] === activeSelection.centerId
        ) {
          if (activeViewData.definedChannelIds.has(ch.id)) {
            channels.add(ch.id);
          }
        }
      }
      for (const g of ORIAS_HD_CENTER_BY_ID[activeSelection.centerId].gates) {
        const own = activeViewData.gateOwners.get(g);
        if (own && own !== 'none') gates.add(g);
      }
    } else if (activeSelection.kind === 'channel') {
      channels.add(activeSelection.channelId);
      const found = ORIAS_HD_CHANNELS.find((c) => c.id === activeSelection.channelId);
      if (found) {
        gates.add(found.gates[0]);
        gates.add(found.gates[1]);
        centers.add(found.centers[0]);
        centers.add(found.centers[1]);
      }
    } else if (activeSelection.kind === 'gate') {
      gates.add(activeSelection.gate);
      const pos = ORIAS_HD_GATE_BY_NUMBER[activeSelection.gate];
      if (pos) centers.add(pos.center);
      for (const ch of ORIAS_HD_CHANNELS) {
        if (ch.gates[0] === activeSelection.gate || ch.gates[1] === activeSelection.gate) {
          channels.add(ch.id);
          if (activeViewData.definedChannelIds.has(ch.id)) {
            centers.add(ch.centers[0]);
            centers.add(ch.centers[1]);
          }
        }
      }
    }

    return { centers, channels, gates };
  }, [activeSelection, activeViewData]);

  const getOwnerStroke = (owner: OriasHdGateOwner | undefined): string => {
    if (owner === 'a') return PERSON_A_COLOR;
    if (owner === 'b') return PERSON_B_COLOR;
    if (owner === 'both') return `url(#${stripePatternId})`;
    return 'transparent';
  };

  const getOwnerGlow = (owner: OriasHdGateOwner | undefined): string => {
    if (owner === 'a') return PERSON_A_GLOW;
    if (owner === 'b') return PERSON_B_GLOW;
    return 'rgba(124, 90, 240, 0.28)';
  };

  const formatOwnerLabel = (owner: OriasHdGateOwner | undefined): string => {
    if (owner === 'a') return personA.name;
    if (owner === 'b') return personB.name;
    if (owner === 'both') return `${personA.name} & ${personB.name}`;
    return 'Terbuka';
  };

  const toggleCenter = (centerId: OriasHdCenterId) => {
    setSelection(
      activeSelection?.kind === 'center' && activeSelection.centerId === centerId
        ? null
        : { kind: 'center', centerId }
    );
  };

  const toggleChannel = (channelId: string) => {
    setSelection(
      activeSelection?.kind === 'channel' && activeSelection.channelId === channelId
        ? null
        : { kind: 'channel', channelId }
    );
  };

  const toggleGate = (gate: number) => {
    setSelection(
      activeSelection?.kind === 'gate' && activeSelection.gate === gate
        ? null
        : { kind: 'gate', gate }
    );
  };

  // Build 13-planet table per person with both Design (Unconscious) & Personality (Conscious) side-by-side
  const renderPersonColumn = (owner: 'a' | 'b') => {
    const isA = owner === 'a';
    const person = isA ? personA : personB;
    const chart = isA ? synastry.chartA : synastry.chartB;
    const accent = isA ? PERSON_A_COLOR : PERSON_B_COLOR;

    const persMap = new Map<OriasHdPlanetId, OriasHdActivation>(
      person.personalityActivations.map((a) => [a.planet, a])
    );
    const desMap = new Map<OriasHdPlanetId, OriasHdActivation>(
      person.designActivations.map((a) => [a.planet, a])
    );

    const renderGateCell = (
      act: OriasHdActivation | undefined,
      side: 'design' | 'personality',
      planetLabel: string
    ) => {
      if (!act) {
        return (
          <span className="text-center font-mono text-[10px] text-[#CBD5E1] select-none">—</span>
        );
      }

      const isDesign = side === 'design';
      const isCellHighlighted = highlighted.gates.has(act.gate);
      const isShared = synastry.gateOwners.get(act.gate) === 'both';

      return (
        <button
          type="button"
          onClick={() => toggleGate(act.gate)}
          title={`${person.name} · ${isDesign ? 'Design' : 'Personality'} ${planetLabel}: Gate ${act.gate}.${act.line}`}
          className={`w-full px-1.5 py-1 rounded-[8px] border text-center inline-flex items-center justify-center gap-0.5 transition-all duration-150 cursor-pointer ${
            isCellHighlighted
              ? isDesign
                ? 'bg-[#FFE4EC] border-[#E53E6A] shadow-[0_2px_8px_-4px_rgba(229,62,106,0.45)]'
                : 'bg-[#ECE4FF] border-[#5227CC] shadow-[0_2px_8px_-4px_rgba(82,39,204,0.45)]'
              : 'bg-transparent border-transparent hover:bg-[#F5F7FC] hover:border-[#DCE5F5]'
          }`}
        >
          <span
            className={`font-mono text-[11px] font-extrabold tabular-nums leading-none ${
              isDesign ? 'text-[#C82353]' : 'text-[#1A1429]'
            }`}
          >
            {act.gate}
            <span
              className={`font-semibold ${isDesign ? 'text-[#E17393]' : 'text-[#78829A]'}`}
            >
              .{act.line}
            </span>
          </span>
          {isShared && (
            <span
              title="Aktif pada keduanya"
              className="text-[8.5px] leading-none text-[#E5B800] font-bold"
            >
              ✦
            </span>
          )}
        </button>
      );
    };

    return (
      <div
        data-testid={`${testId}-col-${owner}`}
        className={`relative overflow-hidden rounded-[20px] border p-2.5 flex flex-col gap-1 backdrop-blur-xs shadow-[0_10px_28px_-18px_rgba(82,39,204,0.22)] ${
          isA
            ? 'bg-gradient-to-b from-[#F5F1FF]/95 via-white/95 to-[#F6FAFF]/95 border-[#D6CBFA]'
            : 'bg-gradient-to-b from-[#FFF6F8]/95 via-white/95 to-[#FFF9FA]/95 border-[#F4CAD7]'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2.5px]"
          style={{
            background: isA
              ? 'linear-gradient(90deg, #5227CC 0%, #49A6F2 65%, #FFD426 100%)'
              : 'linear-gradient(90deg, #E11D48 0%, #FB7185 60%, #FFD426 100%)',
          }}
        />

        <div className="px-1.5 pt-1 pb-2 border-b border-[#EAEFF8] flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <p
              className="font-display text-xs font-extrabold leading-tight truncate flex items-center gap-1"
              style={{ color: accent }}
            >
              <span className="text-[10px]">✦</span>
              <span>{person.name}</span>
            </p>
            <p className="font-mono text-[9px] text-[#64748B] truncate mt-0.5">
              {chart.type} · {chart.profile}
            </p>
          </div>
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 ring-2 ring-white shadow-xs"
            style={{ backgroundColor: accent }}
          />
        </div>

        {/* Column sub-header: Design (Unconscious) | Personality (Conscious) */}
        <div className="grid grid-cols-[18px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1 px-1.5 pt-0.5 pb-1 border-b border-[#F1F5FA]">
          <span aria-hidden="true" />
          <span className="text-center font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#C82353]">
            Design
          </span>
          <span className="text-center font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#3F2A82]">
            Personality
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          {ORIAS_HD_PLANETS.map((planet) => {
            const dAct = desMap.get(planet.id);
            const pAct = persMap.get(planet.id);
            if (!dAct && !pAct) return null;

            const isRowHighlighted =
              (dAct ? highlighted.gates.has(dAct.gate) : false) ||
              (pAct ? highlighted.gates.has(pAct.gate) : false);

            return (
              <div
                key={`${owner}-${planet.id}`}
                className={`grid grid-cols-[18px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1 px-1.5 py-0.5 rounded-[11px] border transition-colors duration-150 ${
                  isRowHighlighted
                    ? isA
                      ? 'bg-[#F5F0FF]/90 border-[#D5C6FA]'
                      : 'bg-[#FFF0F4]/90 border-[#F7C6D5]'
                    : 'bg-white/80 border-transparent'
                }`}
              >
                <span className="inline-flex items-center justify-center" title={planet.label}>
                  <HdPlanetGlyph planet={planet.id} active={isRowHighlighted} tint={accent} />
                </span>
                {renderGateCell(dAct, 'design', planet.label)}
                {renderGateCell(pAct, 'personality', planet.label)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Build selected inspector readout details
  const inspectorContent = useMemo(() => {
    if (!activeSelection) return null;

    if (activeSelection.kind === 'channel') {
      const ch = ORIAS_HD_CHANNELS.find((c) => c.id === activeSelection.channelId);
      if (!ch) return null;
      const conn = connectionByChannelId.get(ch.id);
      const [g1, g2] = ch.gates;
      const own1 = synastry.gateOwners.get(g1) ?? 'none';
      const own2 = synastry.gateOwners.get(g2) ?? 'none';
      const dynMeta = conn ? HD_CONNECTION_DYNAMIC_META[conn.dynamic] : null;

      return {
        title: `Kanal ${ch.id} · ${ch.labelId}`,
        badge: dynMeta ? { label: dynMeta.label, tone: dynMeta.badgeTone } : null,
        subtitle: dynMeta
          ? dynMeta.summary
          : 'Kanal ini belum terhubung penuh pada gabungan kedua peta.',
        details: `Gate ${g1} (${formatOwnerLabel(own1)}) ↔ Gate ${g2} (${formatOwnerLabel(own2)})`,
      };
    }

    if (activeSelection.kind === 'center') {
      const center = ORIAS_HD_CENTER_BY_ID[activeSelection.centerId];
      const defA = synastry.chartA.definedCenters.has(center.id);
      const defB = synastry.chartB.definedCenters.has(center.id);
      const defBoth = synastry.combinedDefinedCenters.has(center.id);
      const statusLabel =
        defA && defB
          ? 'Terdefinisi Keduanya'
          : defA
            ? `Dari ${personA.name}`
            : defB
              ? `Dari ${personB.name}`
              : defBoth
                ? 'Terhubung Electromagnetic'
                : 'Terbuka Bersama';

      return {
        title: `Pusat ${center.labelId}`,
        badge: {
          label: statusLabel,
          tone: (defBoth && !defA && !defB
            ? 'citrine'
            : defA && !defB
              ? 'amethyst'
              : defB && !defA
                ? 'rose'
                : 'ice') as 'citrine' | 'amethyst' | 'rose' | 'ice',
        },
        subtitle: center.theme,
        details: `${personA.name}: ${defA ? 'Aktif' : 'Terbuka'} · ${personB.name}: ${
          defB ? 'Aktif' : 'Terbuka'
        }`,
      };
    }

    const gate = activeSelection.gate;
    const owner = synastry.gateOwners.get(gate) ?? 'none';
    const pos = ORIAS_HD_GATE_BY_NUMBER[gate];
    const center = pos ? ORIAS_HD_CENTER_BY_ID[pos.center] : null;

    return {
      title: `Gate ${gate}`,
      badge: {
        label: formatOwnerLabel(owner),
        tone: (owner === 'a'
          ? 'amethyst'
          : owner === 'b'
            ? 'rose'
            : owner === 'both'
              ? 'citrine'
              : 'ice') as 'citrine' | 'amethyst' | 'rose' | 'ice',
      },
      subtitle: center ? `Berada di Pusat ${center.labelId} · ${center.theme}` : '',
      details:
        owner === 'none'
          ? 'Gate ini terbuka pada kedua peta.'
          : `Energi Gate ${gate} dibawa oleh ${formatOwnerLabel(owner)}.`,
    };
  }, [activeSelection, connectionByChannelId, synastry, personA.name, personB.name]);

  return (
    <div data-testid={testId} className={`w-full space-y-4 ${className}`}>
      {/* Dedicated Connection Header Controls (OriasBadge + OriasTabs, zero generic pills) */}
      {showControls && (
        <div className="w-full max-w-[908px] mx-auto flex flex-col items-center gap-2.5">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <OriasBadge shape="cloud" tone="amethyst" size="sm" sparkle>
              <span>{personA.name}</span>
            </OriasBadge>
            <OriasBadge shape="crown" tone="citrine" size="sm">
              <span>
                {synastry.theme.ratio} · {synastry.theme.label}
              </span>
            </OriasBadge>
            <OriasBadge shape="cloud" tone="rose" size="sm" sparkle>
              <span>{personB.name}</span>
            </OriasBadge>
          </div>

          <OriasTabs<OriasHdSynastryViewMode>
            ariaLabel="Mode tampilan BodyGraph Synastry"
            track="none"
            size="xs"
            value={viewMode}
            onChange={(next) => {
              setViewMode(next);
              setSelection(null);
            }}
            tabs={[
              { id: 'combined', label: 'Gabungan' },
              { id: 'electromagnetic', label: 'Electromagnetic' },
              { id: 'personA', label: personA.name },
              { id: 'personB', label: personB.name },
            ]}
          />
        </div>
      )}

      {/* 3-Column Composition: Person A | Composite BodyGraph | Person B */}
      <div
        className={
          showPlanetColumns
            ? 'w-full max-w-[908px] mx-auto grid grid-cols-1 lg:grid-cols-[198px_minmax(0,1fr)_198px] gap-4 items-center'
            : 'flex justify-center'
        }
      >
        {showPlanetColumns && (
          <div className="order-2 lg:order-1">{renderPersonColumn('a')}</div>
        )}

        {/* Center: Connection BodyGraph SVG */}
        <div className="order-1 lg:order-2 flex justify-center w-full">
          <div className="relative w-full max-w-[476px]">
            <svg
              viewBox="0 0 480 680"
              role="img"
              aria-label={ariaLabel}
              onClick={() => setSelection(null)}
              className="w-full h-auto block select-none overflow-visible"
            >
              <defs>
                <linearGradient id={prismGradId} x1="60" y1="24" x2="420" y2="656" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#5227CC" />
                  <stop offset="38%" stopColor="#49A6F2" />
                  <stop offset="70%" stopColor="#E11D48" />
                  <stop offset="100%" stopColor="#FFD426" />
                </linearGradient>

                <radialGradient id={auraCoreGradId} cx="50%" cy="52%" r="50%">
                  <stop offset="0%" stopColor="#EFEAFE" stopOpacity="0.6" />
                  <stop offset="48%" stopColor="#FFEBF2" stopOpacity="0.34" />
                  <stop offset="78%" stopColor="#FFFBE6" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>

                <linearGradient id={spineGradId} x1="240" y1="16" x2="240" y2="668" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFD426" stopOpacity="0" />
                  <stop offset="15%" stopColor="#FFD426" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#E11D48" stopOpacity="0.32" />
                  <stop offset="85%" stopColor="#5227CC" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
                </linearGradient>

                <linearGradient id={glassFacetGradId} x1="0%" y1="0%" x2="85%" y2="85%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
                  <stop offset="44%" stopColor="#FFFFFF" stopOpacity="0.16" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>

                <filter id={crystalShadowId} x="-22%" y="-22%" width="144%" height="144%">
                  <feDropShadow dx="0" dy="4" stdDeviation="4.5" floodColor="#5227CC" floodOpacity="0.13" />
                </filter>

                {/* Dual-Owner (Person A + Person B) Diagonal Stripe Pattern */}
                <pattern
                  id={stripePatternId}
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="4" height="8" fill={PERSON_A_COLOR} />
                  <rect x="4" width="4" height="8" fill={PERSON_B_COLOR} />
                </pattern>

                {ORIAS_HD_CENTERS.map((center) => (
                  <Fragment key={`defs-${center.id}`}>
                    <linearGradient
                      id={`orias-hds-c-${center.id}-${uid}`}
                      x1="15%"
                      y1="0%"
                      x2="85%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor={center.fillStart} />
                      <stop offset="100%" stopColor={center.fillEnd} />
                    </linearGradient>
                    <clipPath id={`orias-hds-clip-${center.id}-${uid}`}>
                      <path d={getCenterShapePath(center)} />
                    </clipPath>
                  </Fragment>
                ))}
              </defs>

              {/* LAYER 0: SACRED GEOMETRY CELESTIAL AURA */}
              <g aria-hidden="true">
                <ellipse cx="240" cy="368" rx="224" ry="306" fill={`url(#${auraCoreGradId})`} />
                <line
                  x1="240"
                  y1="14"
                  x2="240"
                  y2="670"
                  stroke={`url(#${spineGradId})`}
                  strokeWidth="1.5"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="240"
                  cy="378"
                  r="142"
                  fill="none"
                  stroke={`url(#${prismGradId})`}
                  strokeWidth="1"
                  strokeOpacity="0.34"
                />
                <circle
                  cx="240"
                  cy="378"
                  r="186"
                  fill="none"
                  stroke={`url(#${prismGradId})`}
                  strokeWidth="1.05"
                  strokeDasharray="2 7"
                  strokeOpacity="0.48"
                  className="orias-bc-orbit-spin-slow"
                />
                {CELESTIAL_SPARKLES.map((sp, idx) => (
                  <path
                    key={idx}
                    d={fourPointStarPath(sp.x, sp.y, sp.r)}
                    fill={sp.color}
                    stroke="#5227CC"
                    strokeWidth="0.45"
                    strokeLinejoin="round"
                    className="orias-bc-twinkle"
                    style={{ animationDelay: sp.delay }}
                  />
                ))}
              </g>

              {/* LAYER 1 + LAYER 2: UNIFIED BODYGRAPH CONDUITS & 9 CENTERS */}
              <g filter={`url(#${crystalShadowId})`}>
                {/* 1. ALL 36 CHANNELS */}
                <g data-testid={`${testId}-channels`}>
                  {channelGeometries.map(({ channel, geom }) => {
                    const isHighlighted = highlighted.channels.has(channel.id);
                    const isDimmed = activeSelection !== null && !isHighlighted;
                    return (
                      <g key={`track-${channel.id}`}>
                        <path
                          d={geom.fullPath}
                          fill="none"
                          stroke={isDimmed ? '#E1E8F4' : '#CBD8EE'}
                          strokeWidth="5.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d={geom.fullPath}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="3.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    );
                  })}

                  {channelGeometries.map(({ channel, geom }) => {
                    const [gA, gB] = channel.gates;
                    const ownA = activeViewData.gateOwners.get(gA);
                    const ownB = activeViewData.gateOwners.get(gB);
                    const activeA = ownA && ownA !== 'none' ? ownA : undefined;
                    const activeB = ownB && ownB !== 'none' ? ownB : undefined;
                    const isDefined = activeViewData.definedChannelIds.has(channel.id);
                    const conn = connectionByChannelId.get(channel.id);
                    const isElectromagnetic =
                      conn?.dynamic === 'electromagnetic' &&
                      (viewMode === 'combined' || viewMode === 'electromagnetic');

                    const hasAny = Boolean(activeA || activeB);
                    const isHighlighted = highlighted.channels.has(channel.id);
                    const isDimmed = activeSelection !== null && !isHighlighted;

                    return (
                      <g
                        key={channel.id}
                        role="button"
                        tabIndex={0}
                        data-testid={`${testId}-channel-${channel.id}`}
                        aria-label={`Kanal ${channel.id} ${channel.labelId}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleChannel(channel.id);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleChannel(channel.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <path
                          d={geom.fullPath}
                          fill="none"
                          stroke="transparent"
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {(isHighlighted || (isElectromagnetic && !isDimmed)) && hasAny && (
                          <path
                            d={geom.fullPath}
                            fill="none"
                            stroke="#FFD426"
                            strokeWidth={isHighlighted ? '10' : '8.2'}
                            strokeOpacity={isHighlighted ? '0.52' : '0.38'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}

                        {!isHighlighted && !isDimmed && activeA && !isElectromagnetic && (
                          <path
                            d={geom.halfAPath}
                            fill="none"
                            stroke={getOwnerGlow(activeA)}
                            strokeWidth="7.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                        {!isHighlighted && !isDimmed && activeB && !isElectromagnetic && (
                          <path
                            d={geom.halfBPath}
                            fill="none"
                            stroke={getOwnerGlow(activeB)}
                            strokeWidth="7.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}

                        {activeA && (
                          <path
                            d={geom.halfAPath}
                            fill="none"
                            stroke={getOwnerStroke(activeA)}
                            strokeWidth={isDefined ? '4.4' : '3.8'}
                            strokeOpacity={isDimmed ? 0.2 : 1}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                        {activeB && (
                          <path
                            d={geom.halfBPath}
                            fill="none"
                            stroke={getOwnerStroke(activeB)}
                            strokeWidth={isDefined ? '4.4' : '3.8'}
                            strokeOpacity={isDimmed ? 0.2 : 1}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}

                        {/* Golden Citrine Spark at the Junction of Every Electromagnetic Channel! */}
                        {isElectromagnetic && !isDimmed && (
                          <g className="pointer-events-none">
                            <circle
                              cx={geom.midX}
                              cy={geom.midY}
                              r="6.2"
                              fill="#FFF8D4"
                              stroke="#1A1429"
                              strokeWidth="1.2"
                            />
                            <path
                              d={fourPointStarPath(geom.midX, geom.midY, 4.8)}
                              fill="#FFD426"
                              stroke="#5227CC"
                              strokeWidth="0.6"
                            />
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* 2. ALL 9 ENERGY CENTERS */}
                <g data-testid={`${testId}-centers`}>
                  {ORIAS_HD_CENTERS.map((center) => {
                    const isDefined = activeViewData.definedCenters.has(center.id);
                    const isHighlighted = highlighted.centers.has(center.id);
                    const isDimmed = activeSelection !== null && !isHighlighted;
                    const shapePath = getCenterShapePath(center);

                    return (
                      <g
                        key={center.id}
                        role="button"
                        tabIndex={0}
                        data-testid={`${testId}-center-${center.id}`}
                        aria-label={`Pusat ${center.labelId} (${isDefined ? 'Terdefinisi' : 'Terbuka'})`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCenter(center.id);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleCenter(center.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none transition-opacity duration-200"
                        style={{ opacity: isDimmed ? 0.36 : 1 }}
                      >
                        <path
                          d={shapePath}
                          fill={isDefined ? `url(#orias-hds-c-${center.id}-${uid})` : '#FFFFFF'}
                          stroke={isHighlighted ? '#5227CC' : isDefined ? center.stroke : '#C9D6EC'}
                          strokeWidth={isHighlighted ? '2.6' : isDefined ? '1.9' : '1.45'}
                        />
                        {isDefined && (
                          <path
                            d={shapePath}
                            fill={`url(#${glassFacetGradId})`}
                            clipPath={`url(#orias-hds-clip-${center.id}-${uid})`}
                            className="pointer-events-none"
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              </g>

              {/* LAYER 3: ALL 64 GATE BADGES COLORED BY OWNER */}
              <g data-testid={`${testId}-gates`}>
                {ORIAS_HD_GATE_POSITIONS.map((gp) => {
                  const owner = activeViewData.gateOwners.get(gp.gate);
                  const isActive = Boolean(owner && owner !== 'none');
                  if (!isActive && !showInactiveGates) return null;

                  const isHighlighted = highlighted.gates.has(gp.gate);
                  const isDimmed = activeSelection !== null && !isHighlighted;

                  const bgFill = !isActive
                    ? 'transparent'
                    : owner === 'a'
                      ? PERSON_A_COLOR
                      : owner === 'b'
                        ? PERSON_B_COLOR
                        : '#1A1429';

                  return (
                    <g
                      key={gp.gate}
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleGate(gp.gate);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleGate(gp.gate);
                        }
                      }}
                      className="cursor-pointer focus:outline-none transition-opacity duration-150"
                      style={{ opacity: isDimmed ? 0.25 : 1 }}
                    >
                      {isActive && (
                        <circle
                          cx={gp.x}
                          cy={gp.y}
                          r={isHighlighted ? 9.5 : 8}
                          fill={bgFill}
                          stroke={owner === 'both' || isHighlighted ? '#FFD426' : '#FFFFFF'}
                          strokeWidth={owner === 'both' || isHighlighted ? '1.6' : '1.1'}
                        />
                      )}
                      <text
                        x={gp.x}
                        y={gp.y + 0.5}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={isActive ? '8.2' : '7.4'}
                        fontWeight={isActive ? '800' : '600'}
                        fontFamily="var(--font-mono, monospace)"
                        fill={isActive ? '#FFFFFF' : '#7B87A1'}
                      >
                        {gp.gate}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>

        {showPlanetColumns && (
          <div className="order-3">{renderPersonColumn('b')}</div>
        )}
      </div>

      {/* Interactive Inspector Readout Card */}
      {inspectorContent && (
        <div
          data-testid={`${testId}-inspector`}
          className="w-full max-w-[540px] mx-auto rounded-[20px] bg-white border border-[#D4DBE6] p-3.5 shadow-[0_12px_28px_-18px_rgba(82,39,204,0.28)] space-y-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-display text-sm font-extrabold text-[#1A1429]">
                  {inspectorContent.title}
                </h4>
                {inspectorContent.badge && (
                  <OriasBadge shape="cloud" tone={inspectorContent.badge.tone} size="sm">
                    {inspectorContent.badge.label}
                  </OriasBadge>
                )}
              </div>
              {inspectorContent.subtitle && (
                <p className="text-xs text-[#4A5168] leading-relaxed">
                  {inspectorContent.subtitle}
                </p>
              )}
              <p className="font-mono text-[11px] font-semibold text-[#5227CC]">
                {inspectorContent.details}
              </p>
            </div>
            <OriasButton variant="outline" size="sm" onClick={() => setSelection(null)}>
              Tutup
            </OriasButton>
          </div>
        </div>
      )}

      {/* Clean Owner & Electromagnetic Legend (No parenthesized counts) */}
      {showLegend && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-mono text-[#545A6E]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-white border border-[#DCE4F2]">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PERSON_A_COLOR }} />
            <span className="font-bold text-[#1A1429]">{personA.name}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-white border border-[#DCE4F2]">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PERSON_B_COLOR }} />
            <span className="font-bold text-[#1A1429]">{personB.name}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-white border border-[#DCE4F2]">
            <span
              className="w-2.5 h-2.5 rounded-full border border-[#FFD426]"
              style={{
                background: `linear-gradient(135deg, ${PERSON_A_COLOR} 50%, ${PERSON_B_COLOR} 50%)`,
              }}
            />
            <span className="font-bold text-[#1A1429]">Keduanya</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#FFFDF2] border border-[#F3D878]">
            <span className="text-[#E5B800] font-extrabold">✦</span>
            <span className="font-bold text-[#1A1429]">Electromagnetic</span>
          </span>
        </div>
      )}
    </div>
  );
}
