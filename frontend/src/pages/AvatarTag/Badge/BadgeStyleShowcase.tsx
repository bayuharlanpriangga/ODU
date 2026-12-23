import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasAvatar,
  OriasBadge,
  OriasButton,
  OriasCounterBadge,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasBadgeShape,
  type OriasBadgeSize,
} from '@orias/ui';

export interface BadgeStyleShowcaseProps {
  shape: OriasBadgeShape;
  title: string;
  samples: {
    prism: string;
    amethyst: string;
    ice: string;
    citrine: string;
    emerald: string;
    rose: string;
    glass: string;
  };
  defaultLive?: boolean;
  defaultSparkle?: boolean;
  codeLabel: string;
  codeTitle: string;
  code: string;
  testIdPrefix: string;
}

export function BadgeStyleShowcase({
  shape,
  title,
  samples,
  defaultLive = false,
  defaultSparkle = false,
  codeLabel,
  codeTitle,
  code,
  testIdPrefix,
}: BadgeStyleShowcaseProps) {
  const [size, setSize] = useState<OriasBadgeSize>('md');
  const [live, setLive] = useState(defaultLive);
  const [sparkle, setSparkle] = useState(defaultSparkle);
  const [notifCount, setNotifCount] = useState(7);

  return (
    <div
      className="space-y-10"
      data-testid={`avatar-tag-subpage-badge-${testIdPrefix}`}
    >
      <OriasPlaygroundCard
        title={title}
        padding="lg"
        testId={`badge-${testIdPrefix}-playground`}
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasBadgeSize>
              ariaLabel="Pilih ukuran badge"
              value={size}
              onChange={setSize}
              size="xs"
              tabs={[
                { id: 'sm', label: 'SM' },
                { id: 'md', label: 'MD' },
                { id: 'lg', label: 'LG' },
              ]}
            />
            <OriasButton
              variant={live ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setLive((v) => !v)}
              className="!h-8 !px-3"
            >
              <span>Live: {live ? 'Aktif' : 'Off'}</span>
            </OriasButton>
            <OriasButton
              variant={sparkle ? 'citrine' : 'outline'}
              size="sm"
              onClick={() => setSparkle((v) => !v)}
              className="!h-8 !px-3"
            >
              <span>Sparkle: {sparkle ? 'Aktif' : 'Off'}</span>
            </OriasButton>
          </div>
        }
      >
        <div className="space-y-7">
          {/* All 6 Light Crystal Tones */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <OriasBadge shape={shape} tone="prism" size={size} live={live} sparkle={sparkle}>
              {samples.prism}
            </OriasBadge>
            <OriasBadge shape={shape} tone="amethyst" size={size} live={live} sparkle={sparkle}>
              {samples.amethyst}
            </OriasBadge>
            <OriasBadge shape={shape} tone="ice" size={size} live={live} sparkle={sparkle}>
              {samples.ice}
            </OriasBadge>
            <OriasBadge shape={shape} tone="citrine" size={size} live={live} sparkle={sparkle}>
              {samples.citrine}
            </OriasBadge>
            <OriasBadge shape={shape} tone="emerald" size={size} live={live} sparkle={sparkle}>
              {samples.emerald}
            </OriasBadge>
            <OriasBadge shape={shape} tone="rose" size={size} live={live} sparkle={sparkle}>
              {samples.rose}
            </OriasBadge>
          </div>

          {/* Dark Surface Glass Preview */}
          <div className="rounded-[18px] bg-[#16102A] px-5 py-4 flex flex-wrap items-center justify-between gap-4 border border-white/10">
            <div className="flex flex-wrap items-center gap-4">
              <OriasBadge shape={shape} tone="glass" size={size} live={live} sparkle={sparkle}>
                {samples.glass}
              </OriasBadge>
              <OriasBadge shape={shape} tone="citrine" size={size} sparkle>
                {samples.citrine}
              </OriasBadge>
            </div>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white/60">
              Glass Tone
            </span>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Counter Badge */}
      <OriasPlaygroundCard
        title="02. Counter Badge"
        padding="lg"
        testId={`badge-${testIdPrefix}-counter-playground`}
        headerAction={
          <div className="flex items-center gap-2">
            <OriasButton
              variant="outline"
              size="sm"
              onClick={() => setNotifCount((c) => Math.max(0, c - 1))}
              className="!h-8 !px-3"
            >
              -1
            </OriasButton>
            <OriasButton
              variant="ice"
              size="sm"
              onClick={() => setNotifCount((c) => c + 1)}
              className="!h-8 !px-3"
            >
              +1
            </OriasButton>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-7 py-2">
          <OriasCounterBadge count={notifCount} shape="cloud" tone="rose" pulse>
            <OriasButton variant="outline" size="sm" iconId="bell">
              <span>Notifikasi</span>
            </OriasButton>
          </OriasCounterBadge>

          <OriasCounterBadge count={notifCount} shape="star" tone="citrine">
            <OriasAvatar name="Nadia Kusuma" size="md" ring />
          </OriasCounterBadge>

          <OriasCounterBadge count={128} max={99} shape="seal" tone="amethyst">
            <span className="w-10 h-10 rounded-[13px] bg-white border border-[#DCE5F5] inline-flex items-center justify-center shadow-xs">
              <OriasAnimatedIcon iconId="mail" size={18} variant="duotone-purple" compact />
            </span>
          </OriasCounterBadge>

          <OriasCounterBadge dot tone="emerald" pulse>
            <OriasAvatar name="Raka Pratama" size="md" />
          </OriasCounterBadge>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode {codeLabel}
        </h2>
        <CodeBlock
          tabs={[
            {
              id: testIdPrefix,
              label: codeLabel,
              title: codeTitle,
              code,
            },
          ]}
        />
      </section>
    </div>
  );
}
