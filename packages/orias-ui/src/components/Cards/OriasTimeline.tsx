import type { ReactNode } from 'react';
import { OriasBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';

export type OriasTimelineStatus = 'completed' | 'active' | 'upcoming' | 'danger';
export type OriasTimelineLayout = 'left' | 'alternate';

export interface OriasTimelineItem {
  id: string;
  title: string;
  description?: ReactNode;
  timestamp?: string;
  /** Semantic milestone state (default `'completed'`) */
  status?: OriasTimelineStatus;
  /** Optional Cloud badge tag (e.g. `"v1.12.0"`, `"Terkirim"`) */
  tag?: string;
  /** Optional OriasAnimatedIcon ID inside the crystal orb node */
  iconId?: string;
  /** Optional custom node icon */
  icon?: ReactNode;
  /** Optional footer metadata or action buttons inside the card */
  meta?: ReactNode;
}

export interface OriasTimelineProps {
  items: readonly OriasTimelineItem[];
  /** Left spine or alternating zigzag constellation on desktop (default `'left'`) */
  layout?: OriasTimelineLayout;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  className?: string;
  testId?: string;
}

const STATUS_SPEC: Record<
  OriasTimelineStatus,
  {
    orbBg: string;
    orbBorder: string;
    orbGlow: string;
    lineBg: string;
    badgeTone: 'emerald' | 'prism' | 'ice' | 'rose';
    cardBorder: string;
  }
> = {
  completed: {
    orbBg: 'linear-gradient(135deg, #5227CC 0%, #49A6F2 100%)',
    orbBorder: '#1A1429',
    orbGlow: '0 4px 12px rgba(82,39,204,0.32)',
    lineBg: 'linear-gradient(180deg, #5227CC 0%, #49A6F2 100%)',
    badgeTone: 'emerald',
    cardBorder: 'border-[#DCE6F8]',
  },
  active: {
    orbBg: 'linear-gradient(135deg, #FFD426 0%, #F59E0B 52%, #5227CC 100%)',
    orbBorder: '#1A1429',
    orbGlow: '0 0 0 5px rgba(255,212,38,0.28), 0 6px 16px rgba(82,39,204,0.35)',
    lineBg: 'linear-gradient(180deg, #FFD426 0%, #93D2FF 100%)',
    badgeTone: 'prism',
    cardBorder: 'border-[#B9A6FA]',
  },
  upcoming: {
    orbBg: '#F4F7FC',
    orbBorder: '#B8C6E0',
    orbGlow: 'none',
    lineBg: '#DCE5F5',
    badgeTone: 'ice',
    cardBorder: 'border-[#E6ECF8]',
  },
  danger: {
    orbBg: 'linear-gradient(135deg, #FB7185 0%, #E11D48 100%)',
    orbBorder: '#1A1429',
    orbGlow: '0 4px 12px rgba(225,29,72,0.32)',
    lineBg: 'linear-gradient(180deg, #FB7185 0%, #E2E8F5 100%)',
    badgeTone: 'rose',
    cardBorder: 'border-[#FECDD3]',
  },
};

function TimelineOrb({ item }: { item: OriasTimelineItem }) {
  const status = item.status ?? 'completed';
  const spec = STATUS_SPEC[status];

  return (
    <span className="relative inline-flex items-center justify-center w-8 h-8 shrink-0">
      {status === 'active' && (
        <span
          aria-hidden="true"
          className="orias-badge-sonar absolute inset-0 rounded-full bg-[#FFD426]/65"
        />
      )}
      <span
        className="relative z-10 w-8 h-8 rounded-full inline-flex items-center justify-center border-[1.8px] transition-transform duration-200 group-hover:scale-110"
        style={{
          background: spec.orbBg,
          borderColor: spec.orbBorder,
          boxShadow: spec.orbGlow,
        }}
      >
        {item.icon ? (
          item.icon
        ) : item.iconId ? (
          <OriasAnimatedIcon
            iconId={item.iconId}
            size={14}
            variant={status === 'upcoming' ? 'duotone-purple' : 'inverse'}
            compact
          />
        ) : status === 'completed' ? (
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : status === 'active' ? (
          <span aria-hidden="true" className="text-[11px] leading-none text-white drop-shadow">✦</span>
        ) : status === 'danger' ? (
          <span aria-hidden="true" className="font-mono text-xs font-extrabold text-white">!</span>
        ) : (
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#94A3B8]" />
        )}
      </span>
    </span>
  );
}

/**
 * OriasTimeline — Starlight Chronicle & Constellation Event Spine
 * Displays chronological histories, shipment tracking, or release changelogs with glowing
 * crystal orbs, pulsing active milestones, and optional desktop zigzag layout.
 */
export function OriasTimeline({
  items,
  layout = 'left',
  size: rawSize,
  className = '',
  testId = 'orias-timeline',
}: OriasTimelineProps) {
  const size = useOriasSize(rawSize);
  const cardPad = size === 'lg' ? 'p-4' : size === 'md' ? 'p-3.5' : 'p-3';

  const renderCard = (item: OriasTimelineItem, alignRight = false) => {
    const status = item.status ?? 'completed';
    const spec = STATUS_SPEC[status];

    return (
      <div
        className={`relative rounded-[16px] border-[1.5px] bg-white transition-all duration-200 group-hover:-translate-y-0.5 shadow-[0_3px_0_rgba(82,39,204,0.06),0_12px_24px_-18px_rgba(82,39,204,0.2)] ${spec.cardBorder} ${cardPad} ${
          status === 'active'
            ? 'bg-gradient-to-br from-[#FAF7FF] via-white to-[#FFFDF2]'
            : ''
        } ${alignRight ? 'md:text-right' : 'text-left'}`}
      >
        <div
          className={`flex flex-wrap items-center gap-2 ${
            alignRight ? 'md:justify-end' : 'justify-between'
          }`}
        >
          {item.timestamp && (
            <span className="font-mono text-[10.5px] font-bold text-[#6D4AFF] tabular-nums">
              {item.timestamp}
            </span>
          )}
          {item.tag && (
            <OriasBadge
              shape="cloud"
              tone={spec.badgeTone}
              size="sm"
              live={status === 'active'}
            >
              {item.tag}
            </OriasBadge>
          )}
        </div>

        <h4 className="mt-1.5 font-display text-sm font-extrabold text-[#1A1429]">
          {item.title}
        </h4>

        {item.description && (
          <div className="mt-1 text-xs text-[#545A6E] leading-relaxed">
            {item.description}
          </div>
        )}

        {item.meta && (
          <div
            className={`mt-2.5 pt-2 border-t border-[#EDF1FA] text-[11px] text-[#6F7894] ${
              alignRight ? 'md:flex md:justify-end' : ''
            }`}
          >
            {item.meta}
          </div>
        )}
      </div>
    );
  };

  if (layout === 'alternate') {
    return (
      <ol
        data-testid={testId}
        data-layout="alternate"
        className={`relative space-y-5 ${className}`}
      >
        {items.map((item, idx) => {
          const status = item.status ?? 'completed';
          const spec = STATUS_SPEC[status];
          const isLast = idx === items.length - 1;
          const isLeftCard = idx % 2 === 0;

          return (
            <li
              key={item.id}
              className="group relative grid grid-cols-[32px_1fr] md:grid-cols-[1fr_40px_1fr] items-start gap-3.5"
            >
              {/* Mobile/Left Card or Desktop Left Slot */}
              <div className={`hidden md:block ${isLeftCard ? '' : 'opacity-0 pointer-events-none'}`}>
                {isLeftCard && renderCard(item, true)}
              </div>

              {/* Center Constellation Orb + Spine */}
              <div className="relative flex flex-col items-center self-stretch">
                <TimelineOrb item={item} />
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={`w-[2.5px] flex-1 min-h-[26px] mt-1.5 rounded-full ${
                      status === 'upcoming' ? 'border-l-2 border-dashed border-[#CBD5E1] bg-transparent' : ''
                    }`}
                    style={status === 'upcoming' ? undefined : { background: spec.lineBg }}
                  />
                )}
              </div>

              {/* Mobile Always Right / Desktop Right Slot */}
              <div className={isLeftCard ? 'md:hidden' : ''}>
                {renderCard(item, false)}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol
      data-testid={testId}
      data-layout="left"
      className={`relative space-y-4 ${className}`}
    >
      {items.map((item, idx) => {
        const status = item.status ?? 'completed';
        const spec = STATUS_SPEC[status];
        const isLast = idx === items.length - 1;

        return (
          <li key={item.id} className="group relative flex items-stretch gap-3.5">
            <div className="flex flex-col items-center shrink-0">
              <TimelineOrb item={item} />
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`w-[2.5px] flex-1 min-h-[22px] mt-1.5 rounded-full ${
                    status === 'upcoming' ? 'border-l-2 border-dashed border-[#CBD5E1] bg-transparent' : ''
                  }`}
                  style={status === 'upcoming' ? undefined : { background: spec.lineBg }}
                />
              )}
            </div>
            <div className="flex-1 min-w-0 pb-1">{renderCard(item, false)}</div>
          </li>
        );
      })}
    </ol>
  );
}
