import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  OriasBadge,
  type OriasBadgeShape,
  type OriasBadgeTone,
} from '../../AvatarTag/Badge/OriasBadge';
import { OriasButton, type OriasButtonVariant } from '../../Buttons/OriasButton';
import { OriasToggle } from '../../Buttons/OriasToggle';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import type { OriasDashboardTone } from '../../../lib/utils/Cards/dashboard';
import {
  blitGlowOrb,
  createTrailBuffer,
  drawTrailBuffer,
  getAmbientDpr,
  observeOriasCanvas,
  pushTrailPoint,
  resetTrailBuffer,
} from '../../../lib/utils/canvasRuntime';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { ORIAS_DASHBOARD_SHELL, SparkleBurstLayer } from './shared';

export type OriasModuleStatus = 'connected' | 'inactive' | 'warning' | 'beta';

export interface OriasModuleCardProps {
  /** Optional short category chip (omitted when clean single title is preferred) */
  category?: string;
  /** Module or integration name */
  title: string;
  /** Concise explanation of what this module does */
  description: string;
  /** Optional OriasAnimatedIcon ID inside sculpted medallion */
  iconId?: string;
  /** Accent palette (default `'ice'`) */
  tone?: OriasDashboardTone;
  /** Connection or operational status pill */
  status?: OriasModuleStatus;
  /** Optional custom status text overriding default label */
  statusLabel?: string;
  /** Unified floating badge silhouette perched on top rim (default `'cloud'`) */
  badgeShape?: OriasBadgeShape;
  /** Optional interactive enable/disable toggle */
  toggleable?: boolean;
  /** Controlled enabled state for toggle */
  enabled?: boolean;
  /** Default enabled state when uncontrolled */
  defaultEnabled?: boolean;
  /** Fired when user toggles the module */
  onToggle?: (next: boolean) => void;
  /** Bottom-left live counter/stat string (e.g. `"12 Titik Akhir Aktif"`) */
  metaLabel?: string;
  /** Optional tags displayed neatly below description */
  tags?: readonly string[];
  /** Primary action button label (e.g. `"Kelola"`, `"Konfigurasi"`) */
  actionLabel?: string;
  /** Action button variant (default `'ice'`) */
  actionVariant?: OriasButtonVariant;
  /** Action button icon ID (default `'arrow-chamfer'`) */
  actionIconId?: string;
  /** Callback when action button is clicked */
  onAction?: () => void;
  /** Optional custom footer overriding meta + action row */
  footer?: ReactNode;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  className?: string;
  testId?: string;
}

const MODULE_STATUS_SPEC: Record<
  OriasModuleStatus,
  {
    label: string;
    tone: OriasBadgeTone;
    live: boolean;
    circuitColor: string;
  }
> = {
  connected: {
    label: 'Terhubung',
    tone: 'emerald',
    live: true,
    circuitColor: '#10B981',
  },
  inactive: {
    label: 'Nonaktif',
    tone: 'ice',
    live: false,
    circuitColor: '#CBD5E1',
  },
  warning: {
    label: 'Perlu Tinjau',
    tone: 'citrine',
    live: false,
    circuitColor: '#F59E0B',
  },
  beta: {
    label: 'Beta',
    tone: 'prism',
    live: false,
    circuitColor: '#7C5AF0',
  },
};

/**
 * Self-contained full-width Arcane Rune Circuit Matrix canvas:
 * pre-computed PCB rune traces on resize, ring-buffer autonomous mana packets,
 * sprite-blitted vortex orbs, and zero shadowBlur / zero GC allocations.
 */
function ModuleRuneCanvas({
  powered,
  color,
}: {
  powered: boolean;
  color: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = Math.max(150, canvas.clientWidth || 300);
    let h = Math.max(96, canvas.clientHeight || 135);
    let dpr = getAmbientDpr(1.5);

    const sx = 44;
    const sy = 44;
    let routes: { x: number; y: number }[][] = [];

    const rebuildRoutes = () => {
      const ex = w - 34;
      routes = [
        [
          { x: sx, y: sy - 10 },
          { x: w * 0.34, y: sy - 10 },
          { x: w * 0.42, y: sy - 24 },
          { x: w * 0.72, y: sy - 24 },
          { x: ex, y: sy - 8 },
        ],
        [
          { x: sx, y: sy + 4 },
          { x: w * 0.48, y: sy + 4 },
          { x: w * 0.56, y: sy + 18 },
          { x: w * 0.8, y: sy + 18 },
          { x: ex, y: sy + 4 },
        ],
        [
          { x: sx, y: sy + 16 },
          { x: w * 0.28, y: sy + 16 },
          { x: w * 0.38, y: sy + 36 },
          { x: w * 0.68, y: sy + 36 },
          { x: w * 0.78, y: sy + 24 },
        ],
        [
          { x: sx + 8, y: sy - 18 },
          { x: w * 0.24, y: sy - 28 },
          { x: w * 0.58, y: sy - 28 },
          { x: w * 0.66, y: sy - 12 },
          { x: ex - 10, y: sy - 12 },
        ],
      ];
    };

    const drawStaticTracks = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = powered
        ? 'rgba(148, 163, 184, 0.26)'
        : 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let r = 0; r < routes.length; r++) {
        const route = routes[r];
        ctx.moveTo(route[0].x, route[0].y);
        for (let i = 1; i < route.length; i++) ctx.lineTo(route[i].x, route[i].y);
      }
      ctx.stroke();

      ctx.fillStyle = powered ? '#FFFFFF' : '#E2E8F0';
      ctx.strokeStyle = powered ? color : '#CBD5E1';
      ctx.globalAlpha = powered ? 0.52 : 0.32;
      ctx.lineWidth = 1;
      for (let r = 0; r < routes.length; r++) {
        const route = routes[r];
        for (let i = 1; i < route.length - 1; i++) {
          ctx.beginPath();
          ctx.arc(route[i].x, route[i].y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      w = Math.max(150, canvas.clientWidth || 300);
      h = Math.max(96, canvas.clientHeight || 135);
      dpr = getAmbientDpr(1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      rebuildRoutes();
      if (!powered) drawStaticTracks();
    };
    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }

    // When toggled OFF: draw static dormant PCB tracks ONCE and use 0.00% CPU!
    if (!powered) {
      drawStaticTracks();
      return () => {
        ro?.disconnect();
      };
    }

    const orbs = Array.from({ length: 7 }, (_, i) => ({
      u: i / 7,
      speed: 0.2 + (i % 3) * 0.08,
      branch: i % 4,
      trail: createTrailBuffer(14),
    }));

    const vortexMotes = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      radius: 19 + (i % 3) * 8 + Math.random() * 6,
      speed: (i % 2 === 0 ? 1 : -1) * (1.0 + Math.random() * 1.1),
      size: 1.2 + Math.random() * 1.4,
      isGold: i % 4 === 0,
    }));

    const stopLoop = observeOriasCanvas(
      canvas,
      ({ dt, elapsed: t }) => {
        drawStaticTracks();

        for (let i = 0; i < orbs.length; i++) {
          const orb = orbs[i];
          orb.u += orb.speed * dt;
          if (orb.u >= 1) {
            orb.u -= 1;
            orb.branch = Math.floor(Math.random() * routes.length);
            resetTrailBuffer(orb.trail);
          }
          const route = routes[orb.branch];
          const segCount = route.length - 1;
          const scaled = (orb.u < 0 ? 0 : orb.u > 0.999 ? 0.999 : orb.u) * segCount;
          const idx = Math.floor(scaled);
          const frac = scaled - idx;
          const a = route[idx];
          const b = route[idx + 1];
          const px = a.x + (b.x - a.x) * frac;
          const py = a.y + (b.y - a.y) * frac;

          pushTrailPoint(orb.trail, px, py);
          const col = orb.branch === 1 ? '#FFD426' : color;
          drawTrailBuffer(ctx, orb.trail, col, 2.5, 0.88);
          blitGlowOrb(ctx, px, py, 2.2, col, 0.96, true);
        }

        // Rotating dashed rune halo ring behind 3D icon socket
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(t * 0.55);
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1.1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Swirling live arcane vortex (sprite-blitted, zero shadowBlur)
        for (let i = 0; i < vortexMotes.length; i++) {
          const vm = vortexMotes[i];
          vm.angle += vm.speed * dt;
          const r = vm.radius + Math.sin(t * 2.5 + vm.angle) * 3;
          const px = sx + Math.cos(vm.angle) * r;
          const py = sy + Math.sin(vm.angle) * r;
          blitGlowOrb(ctx, px, py, vm.size, vm.isGold ? '#FFD426' : color, 0.72, false);
        }
        ctx.globalAlpha = 1;
      },
      { targetFps: 45, rootMargin: '60px', initialElapsed: Math.random() * 12 },
    );

    return () => {
      stopLoop();
      ro?.disconnect();
    };
  }, [powered, color]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 w-full h-[135px] select-none"
    />
  );
}

/**
 * OriasModuleCard — Arcane Rune Socket & Power-Up Cartridge
 * Features live autonomous circuit packets linking the OriasToggle power switch
 * directly into the sculpted 3D icon socket, a unified floating Cloud badge
 * perched cleanly on the top rim, and gold hardware contact pins below.
 */
export function OriasModuleCard({
  category,
  title,
  description,
  iconId = 'puzzle',
  tone = 'ice',
  status,
  statusLabel,
  badgeShape = 'cloud',
  toggleable = false,
  enabled,
  defaultEnabled = true,
  onToggle,
  metaLabel,
  tags,
  actionLabel,
  actionVariant = 'ice',
  actionIconId = 'arrow-chamfer',
  onAction,
  footer,
  loading = false,
  className = '',
  testId = 'orias-module-card',
}: OriasModuleCardProps) {
  const [internalEnabled, setInternalEnabled] = useState(defaultEnabled);
  const [powerBurst, setPowerBurst] = useState(0);
  const isEnabled = enabled ?? internalEnabled;
  const spec = DASHBOARD_TONE_SPEC[tone];

  const resolvedStatus: OriasModuleStatus | undefined =
    status ?? (toggleable ? (isEnabled ? 'connected' : 'inactive') : undefined);
  const statusSpec = resolvedStatus ? MODULE_STATUS_SPEC[resolvedStatus] : null;
  const isPowered = !toggleable || isEnabled;
  const circuitColor = isPowered ? '#7C5AF0' : '#CBD5E1';

  const handleToggle = (next: boolean) => {
    if (enabled === undefined) {
      setInternalEnabled(next);
    }
    if (next) {
      setPowerBurst((k) => k + 1);
    }
    onToggle?.(next);
  };

  return (
    <article
      data-testid={testId}
      data-enabled={toggleable ? (isEnabled ? 'true' : 'false') : undefined}
      className={`group relative rounded-[24px] p-[1.5px] transition-all duration-300 hover:-translate-y-1 ${className}`}
      style={{
        background: isPowered
          ? ORIAS_DASHBOARD_SHELL.rim
          : ORIAS_DASHBOARD_SHELL.dormantRim,
        boxShadow: isPowered
          ? ORIAS_DASHBOARD_SHELL.shadow
          : ORIAS_DASHBOARD_SHELL.dormantShadow,
      }}
    >
      <SparkleBurstLayer burstKey={powerBurst} className="top-7 left-9" />

      {/* Unified Floating Status Badge Perched on Top Rim */}
      {statusSpec && (
        <div className="pointer-events-none absolute -top-4 right-5 z-20">
          <OriasBadge
            shape={badgeShape}
            tone={statusSpec.tone}
            size="sm"
            live={statusSpec.live}
          >
            {statusLabel ?? statusSpec.label}
          </OriasBadge>
        </div>
      )}

      <div
        className="relative rounded-[22.5px] overflow-hidden h-full flex flex-col justify-between text-[#1A1429]"
        style={{
          background: isPowered
            ? ORIAS_DASHBOARD_SHELL.surfaceMelt
            : ORIAS_DASHBOARD_SHELL.dormantSurfaceMelt,
        }}
      >
        <ModuleRuneCanvas powered={isPowered} color={circuitColor} />

        {loading ? (
          <div className="p-6 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-start justify-between gap-3">
              <OriasSkeleton variant="rect" width={48} height={48} className="rounded-[14px]" />
              <OriasSkeleton variant="pill" width={68} height={24} />
            </div>
            <div className="space-y-2">
              <OriasSkeleton variant="rect" width="75%" height={20} />
              <OriasSkeleton variant="text" lines={2} />
            </div>
            <div className="pt-3 border-t border-[#E9ECF2] flex items-center justify-between">
              <OriasSkeleton variant="pill" width={110} height={16} />
              <OriasSkeleton variant="pill" width={86} height={32} />
            </div>
          </div>
        ) : (
          <>
            {/* Seamless Arcane Rune Socket Row */}
            <div className="relative z-10 px-5 pt-5 pb-2">
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className={`shrink-0 w-12 h-12 rounded-[15px] border-[1.5px] inline-flex items-center justify-center transition-all duration-300 ${
                    isPowered
                      ? 'shadow-[0_4px_0_rgba(82,39,204,0.14),0_0_20px_-4px_rgba(73,166,242,0.5)]'
                      : 'grayscale opacity-75 bg-[#F1F4FA] border-[#D5DCE9]'
                  }`}
                  style={
                    isPowered
                      ? {
                          background: ORIAS_DASHBOARD_SHELL.medallionBg,
                          borderColor: ORIAS_DASHBOARD_SHELL.medallionBorder,
                        }
                      : undefined
                  }
                >
                  <OriasAnimatedIcon
                    iconId={iconId}
                    size={21}
                    variant="duotone-purple"
                    compact
                  />
                </span>

                {toggleable && (
                  <div className="shrink-0 flex items-center bg-white/95 rounded-full px-1.5 py-1 border border-[#E6EDF8] shadow-[0_2px_8px_-4px_rgba(26,20,41,0.1)]">
                    <OriasToggle
                      checked={isEnabled}
                      onChange={handleToggle}
                      ariaLabel={`Aktifkan modul ${title}`}
                      size="sm"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Clean Airy Body */}
            <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                {category && (
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#6F7894]">
                    {category}
                  </p>
                )}
                <h3 className="font-display text-lg font-extrabold text-[#1A1429] leading-snug">
                  {title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#5A627A]">
                  {description}
                </p>
              </div>

              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4F7FC] text-[#47506B] border border-[#E3EAF6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Recessed Hardware Dock Footer with Gold Cartridge Contact Pins */}
            {(footer || metaLabel || actionLabel) && (
              <div
                className="relative z-10 px-5 py-3.5 border-t flex items-center justify-between gap-3 text-xs"
                style={{
                  background: ORIAS_DASHBOARD_SHELL.footerBg,
                  borderColor: ORIAS_DASHBOARD_SHELL.footerBorder,
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-5 flex items-end gap-1 opacity-75"
                >
                  {[0, 1, 2, 3].map((pin) => (
                    <span
                      key={pin}
                      className="w-2.5 h-[3px] rounded-t-[2px]"
                      style={{
                        background: isPowered ? '#EAB308' : '#CBD5E1',
                      }}
                    />
                  ))}
                </span>
                {footer ?? (
                  <>
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          background: isPowered ? spec.solidColor : '#94A3B8',
                        }}
                      />
                      <span
                        className="font-mono font-bold tabular-nums truncate"
                        style={{
                          color: isPowered ? spec.textColor : '#64748B',
                        }}
                      >
                        {metaLabel ?? ''}
                      </span>
                    </span>
                    {actionLabel && (
                      <OriasButton
                        variant={actionVariant}
                        size="sm"
                        iconId={actionIconId}
                        onClick={onAction}
                      >
                        <span>{actionLabel}</span>
                      </OriasButton>
                    )}
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
