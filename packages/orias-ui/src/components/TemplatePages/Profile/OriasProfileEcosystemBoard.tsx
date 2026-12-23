import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { OriasBadge } from '../../AvatarTag/Badge/OriasBadge';
import { OriasTag } from '../../AvatarTag/Tag/OriasTag';
import { OriasTooltip } from '../../Modals/OriasTooltip';
import { filterActiveQuests } from '../../../lib/utils/TemplatePages/profileEcosystem';
import {
  ACCENT_CYCLE,
  AURA_MAP,
  ArcaneCornerBracket,
  Star4Svg,
  renderBorderlessAppLogo,
  type OriasProfileEcosystemAccent,
  type OriasProfileEcosystemApp,
  type OriasProfileEcosystemKind,
} from './ecosystemShared';
import { AkuntansiCard } from './Ecosystems/AkuntansiCard';
import { HabitTrackerCard } from './Ecosystems/HabitTrackerCard';
import { MetafisikaCard } from './Ecosystems/MetafisikaCard';
import { ProgrammingCard } from './Ecosystems/ProgrammingCard';
import { QuestListSection } from './Ecosystems/QuestListSection';

function resolveEcosystemKind(app: OriasProfileEcosystemApp): OriasProfileEcosystemKind | 'custom' {
  if (app.kind) return app.kind;
  if (app.metaphysics || /metafisika|metaphysics/i.test(app.id)) return 'metafisika';
  if (app.cadenceStats && app.cadenceStats.length > 0) return 'habit-tracker';
  if (app.programming || /programming|coding|belajar/i.test(app.id)) return 'programming';
  if (app.accounting || /akuntansi|accounting|keuangan/i.test(app.id)) return 'akuntansi';
  return 'custom';
}

const BURN_SPARKS = [
  { sx: '-170px', sy: '28px', sr: '-110deg', sd: '0.72s', delay: '20ms', size: 13, color: '#FFD426', kind: 'star' },
  { sx: '-125px', sy: '92px', sr: '95deg', sd: '0.78s', delay: '60ms', size: 10, color: '#7C5CFF', kind: 'star' },
  { sx: '-82px', sy: '46px', sr: '-65deg', sd: '0.64s', delay: '10ms', size: 7, color: '#49A6F2', kind: 'dot' },
  { sx: '-48px', sy: '148px', sr: '130deg', sd: '0.84s', delay: '90ms', size: 12, color: '#FFD426', kind: 'star' },
  { sx: '-18px', sy: '86px', sr: '-80deg', sd: '0.68s', delay: '30ms', size: 9, color: '#93D2FF', kind: 'star' },
  { sx: '14px', sy: '185px', sr: '145deg', sd: '0.88s', delay: '110ms', size: 14, color: '#FFD426', kind: 'star' },
  { sx: '56px', sy: '64px', sr: '85deg', sd: '0.66s', delay: '15ms', size: 11, color: '#7C5CFF', kind: 'star' },
  { sx: '95px', sy: '135px', sr: '-125deg', sd: '0.82s', delay: '75ms', size: 13, color: '#49A6F2', kind: 'star' },
  { sx: '140px', sy: '42px', sr: '105deg', sd: '0.74s', delay: '35ms', size: 10, color: '#FFD426', kind: 'star' },
  { sx: '198px', sy: '96px', sr: '-95deg', sd: '0.86s', delay: '95ms', size: 14, color: '#7C5CFF', kind: 'star' },
  { sx: '248px', sy: '52px', sr: '120deg', sd: '0.82s', delay: '65ms', size: 11, color: '#FFD426', kind: 'star' },
  { sx: '295px', sy: '148px', sr: '-140deg', sd: '0.92s', delay: '140ms', size: 12, color: '#49A6F2', kind: 'star' },
  { sx: '355px', sy: '76px', sr: '90deg', sd: '0.88s', delay: '125ms', size: 10, color: '#FFD426', kind: 'star' },
  { sx: '415px', sy: '165px', sr: '-115deg', sd: '0.95s', delay: '165ms', size: 13, color: '#7C5CFF', kind: 'star' },
  { sx: '-210px', sy: '138px', sr: '115deg', sd: '0.86s', delay: '115ms', size: 11, color: '#49A6F2', kind: 'star' },
  { sx: '125px', sy: '220px', sr: '160deg', sd: '0.94s', delay: '150ms', size: 9, color: '#FFD426', kind: 'dot' },
  { sx: '220px', sy: '215px', sr: '-135deg', sd: '0.96s', delay: '175ms', size: 11, color: '#93D2FF', kind: 'star' },
  { sx: '335px', sy: '210px', sr: '140deg', sd: '0.98s', delay: '190ms', size: 8, color: '#FFD426', kind: 'dot' },
] as const;

const ICON_BURST_SPARKS = [
  { sx: '-34px', sy: '-22px', sr: '-90deg', size: 10, color: '#FFD426' },
  { sx: '34px', sy: '-24px', sr: '95deg', size: 11, color: '#7C5CFF' },
  { sx: '-38px', sy: '14px', sr: '110deg', size: 9, color: '#49A6F2' },
  { sx: '38px', sy: '16px', sr: '-115deg', size: 10, color: '#FFD426' },
  { sx: '0px', sy: '-36px', sr: '70deg', size: 12, color: '#FFD426' },
  { sx: '0px', sy: '34px', sr: '-80deg', size: 9, color: '#49A6F2' },
] as const;

export interface OriasProfileEcosystemBoardProps {
  ecosystems: readonly OriasProfileEcosystemApp[];
  defaultExpandedEcosystemId?: string | null;
  nowMs: number;
  testId: string;
}

/**
 * OriasProfileEcosystemBoard — Borderless Ecosystem Web Logo Dock + Arcane Framed Magic Board
 * Orchestrates burn-reveal transitions and delegates card bodies to split ecosystem modules.
 */
export function OriasProfileEcosystemBoard({
  ecosystems,
  defaultExpandedEcosystemId = null,
  nowMs,
  testId,
}: OriasProfileEcosystemBoardProps) {
  const rawUid = useId().replace(/:/g, '');
  const burnFilterId = `orias-burn-edge-${rawUid}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [activeAppId, setActiveAppId] = useState<string | null>(defaultExpandedEcosystemId);
  const [renderedAppId, setRenderedAppId] = useState<string | null>(defaultExpandedEcosystemId);
  const [phase, setPhase] = useState<'open' | 'closing'>('open');
  const [burnXPercent, setBurnXPercent] = useState<number>(10);
  const [revealKey, setRevealKey] = useState<number>(0);
  const [burstIconId, setBurstIconId] = useState<string | null>(null);

  useEffect(() => {
    if (activeAppId !== null && !ecosystems.some((app) => app.id === activeAppId)) {
      setActiveAppId(null);
      setRenderedAppId(null);
    }
  }, [ecosystems, activeAppId]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleIconClick = (appId: string, buttonEl: HTMLButtonElement) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    const containerRect = containerRef.current?.getBoundingClientRect();
    const btnRect = buttonEl.getBoundingClientRect();
    if (containerRect && containerRect.width > 0) {
      const centerX = btnRect.left - containerRect.left + btnRect.width / 2;
      const pct = Math.max(5, Math.min(95, (centerX / containerRect.width) * 100));
      setBurnXPercent(pct);
    }

    setBurstIconId(appId);
    setRevealKey((k) => k + 1);

    if (activeAppId === appId) {
      setActiveAppId(null);
      setPhase('closing');
      closeTimerRef.current = window.setTimeout(() => {
        setRenderedAppId(null);
        setPhase('open');
        closeTimerRef.current = null;
      }, 390);
      return;
    }

    setActiveAppId(appId);
    setRenderedAppId(appId);
    setPhase('open');
  };

  const renderedIndex = renderedAppId
    ? ecosystems.findIndex((app) => app.id === renderedAppId)
    : -1;
  const renderedApp = renderedIndex >= 0 ? ecosystems[renderedIndex] : null;
  const renderedAccent: OriasProfileEcosystemAccent =
    renderedApp?.accent ?? ACCENT_CYCLE[Math.max(0, renderedIndex) % ACCENT_CYCLE.length];
  const renderedAura = AURA_MAP[renderedAccent];

  const activeQuests = useMemo(
    () => filterActiveQuests(renderedApp?.quests, nowMs),
    [renderedApp?.quests, nowMs]
  );

  if (ecosystems.length === 0) return null;

  const renderedKind = renderedApp ? resolveEcosystemKind(renderedApp) : null;

  return (
    <div ref={containerRef} className="mt-6 space-y-4" data-testid={`${testId}-ecosystems`}>
      {/* Ecosystem Icon Dock */}
      <div
        role="group"
        aria-label="Ekosistem web terhubung"
        className="flex flex-wrap items-center gap-5 sm:gap-6 px-1 py-1"
      >
        {ecosystems.map((app, index) => {
          const isOpen = activeAppId === app.id;
          const accent = app.accent ?? ACCENT_CYCLE[index % ACCENT_CYCLE.length];
          const aura = AURA_MAP[accent];

          return (
            <OriasTooltip key={app.id} placement="top" content={app.name}>
              <button
                type="button"
                aria-label={app.name}
                aria-expanded={isOpen}
                aria-controls={`${testId}-eco-panel-${app.id}`}
                onClick={(e) => handleIconClick(app.id, e.currentTarget)}
                data-testid={`${testId}-eco-tab-${app.id}`}
                className="group relative inline-flex items-center justify-center w-11 h-11 bg-transparent border-0 p-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/50 focus-visible:rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-full blur-[11px] transition-opacity duration-300 ${
                    isOpen ? 'opacity-85 scale-110' : 'opacity-0 group-hover:opacity-60'
                  }`}
                  style={{ background: aura.softGlow }}
                />

                {burstIconId === app.id && revealKey > 0 && (
                  <span key={`burst-${revealKey}`} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
                    <span
                      className="orias-eco-icon-ring absolute left-1/2 top-1/2 w-10 h-10 rounded-full border-2"
                      style={{ borderColor: aura.primary, boxShadow: `0 0 12px ${aura.softGlow}` }}
                    />
                    {ICON_BURST_SPARKS.map((sp, i) => (
                      <span
                        key={i}
                        className="orias-eco-spark-spread absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5"
                        style={
                          {
                            '--sx': sp.sx,
                            '--sy': sp.sy,
                            '--sr': sp.sr,
                            '--sd': '0.58s',
                            '--sdelay': `${i * 22}ms`,
                          } as CSSProperties
                        }
                      >
                        <Star4Svg size={sp.size} color={sp.color} />
                      </span>
                    ))}
                  </span>
                )}

                <span
                  className={`relative z-10 inline-flex items-center justify-center transition-transform duration-200 ${
                    isOpen ? '-translate-y-1 scale-115' : 'group-hover:-translate-y-1 group-hover:scale-110'
                  }`}
                >
                  {renderBorderlessAppLogo(app, aura, 'dock')}
                </span>

                {isOpen && (
                  <>
                    <Star4Svg
                      size={10}
                      color="#FFD426"
                      className="orias-eco-star-twinkle pointer-events-none absolute -top-0.5 -right-0.5 z-20 drop-shadow-[0_0_5px_rgba(255,212,38,0.85)]"
                    />
                    <Star4Svg
                      size={7}
                      color={aura.primary}
                      className="orias-eco-star-twinkle pointer-events-none absolute bottom-0 -left-0.5 z-20"
                    />
                    <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                      <span
                        className="w-[2px] h-3 rounded-full"
                        style={{ background: `linear-gradient(180deg, ${aura.primary}, #FFD426, transparent)` }}
                      />
                    </span>
                  </>
                )}
              </button>
            </OriasTooltip>
          );
        })}
      </div>

      {/* Arcane Framed Magic Board */}
      {renderedApp && (
        <div
          key={`stage-${renderedApp.id}-${revealKey}`}
          className="relative"
          style={{ '--orias-burn-x': `${burnXPercent}%` } as CSSProperties}
        >
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <defs>
              <filter id={burnFilterId} x="-25%" y="-25%" width="150%" height="150%">
                <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="7" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="22" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[24px]">
            <div
              className={
                phase === 'closing'
                  ? 'orias-eco-ember-wave-close absolute top-0 w-[340px] h-[340px] rounded-full'
                  : 'orias-eco-ember-wave absolute top-0 w-[340px] h-[340px] rounded-full'
              }
              style={{
                left: `${burnXPercent}%`,
                border: '5px solid #FFD426',
                boxShadow: `0 0 24px 6px rgba(255, 212, 38, 0.85), inset 0 0 22px 4px ${renderedAura.primary}, 0 0 42px 10px ${renderedAura.softGlow}`,
                filter: `url(#${burnFilterId})`,
              }}
            />
            {BURN_SPARKS.map((sp, i) => (
              <span
                key={i}
                className="orias-eco-spark-spread absolute top-1"
                style={
                  {
                    left: `${burnXPercent}%`,
                    '--sx': sp.sx,
                    '--sy': sp.sy,
                    '--sr': sp.sr,
                    '--sd': phase === 'closing' ? '0.36s' : sp.sd,
                    '--sdelay': phase === 'closing' ? `${Math.min(i * 8, 90)}ms` : sp.delay,
                  } as CSSProperties
                }
              >
                {sp.kind === 'star' ? (
                  <Star4Svg size={sp.size} color={sp.color} className="drop-shadow-[0_0_6px_rgba(255,212,38,0.75)]" />
                ) : (
                  <span
                    className="block rounded-full"
                    style={{ width: sp.size, height: sp.size, backgroundColor: sp.color, boxShadow: `0 0 8px ${sp.color}` }}
                  />
                )}
              </span>
            ))}
          </div>

          <div
            id={`${testId}-eco-panel-${renderedApp.id}`}
            role="region"
            aria-label={`Papan statistik ${renderedApp.name}`}
            data-testid={`${testId}-eco-panel-${renderedApp.id}`}
            className={`relative rounded-[24px] p-5 sm:p-6 overflow-hidden ${
              phase === 'closing' ? 'orias-eco-burn-close' : 'orias-eco-burn-open'
            }`}
            style={{
              background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 52%, #F3F8FF 100%)',
              border: `1.5px solid ${renderedAura.frameOuter}`,
              boxShadow: `0 22px 50px -30px ${renderedAura.softGlow}, inset 0 1px 0 rgba(255,255,255,0.95)`,
            }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-[8px] rounded-[17px]" style={{ border: `1px solid ${renderedAura.frameInner}` }} />

            <div aria-hidden="true" className="pointer-events-none absolute top-[3px] left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 bg-[#FCFBF9] rounded-full">
              <span className="w-6 h-[1.5px] rounded-full opacity-55" style={{ background: renderedAura.primary }} />
              <Star4Svg size={11} color="#FFD426" className="drop-shadow-[0_0_4px_rgba(217,119,6,0.55)]" />
              <span className="w-6 h-[1.5px] rounded-full opacity-55" style={{ background: renderedAura.primary }} />
            </div>

            <ArcaneCornerBracket position="tl" stroke={renderedAura.cornerStroke} />
            <ArcaneCornerBracket position="tr" stroke={renderedAura.cornerStroke} />
            <ArcaneCornerBracket position="bl" stroke={renderedAura.cornerStroke} />
            <ArcaneCornerBracket position="br" stroke={renderedAura.cornerStroke} />

            <svg aria-hidden="true" viewBox="0 0 220 140" fill="none" className="pointer-events-none absolute -top-2 right-4 w-52 h-32 opacity-[0.11]">
              <circle cx="156" cy="52" r="46" stroke={renderedAura.primary} strokeWidth="1" strokeDasharray="3 4" />
              <circle cx="156" cy="52" r="28" stroke={renderedAura.primary} strokeWidth="0.9" />
              <path d="M98 22L156 52L196 28M156 52L130 104" stroke={renderedAura.primary} strokeWidth="0.9" />
              <circle cx="98" cy="22" r="2.2" fill={renderedAura.primary} />
              <circle cx="156" cy="52" r="3" fill="#FFD426" />
              <circle cx="196" cy="28" r="2.2" fill={renderedAura.primary} />
              <circle cx="130" cy="104" r="2.2" fill={renderedAura.primary} />
            </svg>

            <div className="relative z-10 space-y-5 px-1 sm:px-2 py-1">
              {/* Board Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 bg-white"
                    style={{
                      border: `1.5px solid ${renderedAura.frameOuter}`,
                      boxShadow: `0 8px 20px -10px ${renderedAura.softGlow}`,
                    }}
                  >
                    {renderBorderlessAppLogo(renderedApp, renderedAura, 'header')}
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-extrabold text-[#1A1429] tracking-tight">
                      {renderedApp.name}
                    </h3>
                    {typeof renderedApp.exp === 'number' && renderedApp.exp > 0 && (
                      <OriasBadge shape="cloud" tone={renderedAura.badgeTone} size="sm">
                        +{renderedApp.exp.toLocaleString('id-ID')} EXP
                      </OriasBadge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {renderedApp.badge && (
                    <OriasBadge shape="crown" tone="prism" size="sm" sparkle>
                      {renderedApp.badge}
                    </OriasBadge>
                  )}
                  {renderedApp.href && (
                    <a
                      href={renderedApp.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center h-7 px-3 rounded-full bg-white/90 border border-[#DCE5F5] hover:border-[#5227CC] font-mono text-[11px] font-bold text-[#5227CC] transition-colors"
                    >
                      Buka ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Bespoke Per-Ecosystem Body (Each ecosystem owns its own visual style) */}
              {renderedKind === 'habit-tracker' && renderedApp.cadenceStats ? (
                <HabitTrackerCard
                  cadenceStats={renderedApp.cadenceStats}
                  metrics={renderedApp.metrics}
                />
              ) : renderedKind === 'programming' ? (
                <ProgrammingCard
                  programming={renderedApp.programming}
                  metrics={renderedApp.metrics}
                  testId={`${testId}-programming-${renderedApp.id}`}
                />
              ) : renderedKind === 'akuntansi' ? (
                <AkuntansiCard
                  accounting={renderedApp.accounting}
                  metrics={renderedApp.metrics}
                  testId={`${testId}-akuntansi-${renderedApp.id}`}
                />
              ) : renderedKind === 'metafisika' && renderedApp.metaphysics ? (
                <MetafisikaCard
                  stats={renderedApp.metaphysics}
                  metrics={renderedApp.metrics}
                  testId={`${testId}-metaphysics-${renderedApp.id}`}
                />
              ) : renderedApp.metrics && renderedApp.metrics.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {renderedApp.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[15px] bg-white/95 border border-[#E2EAF7] px-4 py-3"
                    >
                      <p className="font-display text-xl font-extrabold text-[#1A1429] tabular-nums leading-tight">
                        {metric.value}
                      </p>
                      <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] mt-1">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Shared Reusable Active Quests Section */}
              <QuestListSection
                quests={activeQuests}
                heading={renderedApp.questsHeading}
                nowMs={nowMs}
                aura={renderedAura}
                testId={testId}
              />

              {/* 4. Milestone Tags */}
              {renderedApp.tags && renderedApp.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {renderedApp.tags.map((tag) => (
                    <OriasTag key={tag} size="sm" variant="soft">
                      {tag}
                    </OriasTag>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
