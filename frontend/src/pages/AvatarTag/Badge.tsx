import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasAvatar,
  OriasBadge,
  OriasButton,
  OriasCounterBadge,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasBadgeSize,
} from '@orias/ui';

const UMBRELLA_CODE_TABS = [
  {
    id: 'umbrella',
    label: 'OriasBadge',
    title: 'Umbrella.tsx — Full-HD 3D Umbrella',
    code: `import { OriasBadge } from '@bayuharlanpriangga/orias-ui';

export function UmbrellaDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge tone="prism" live>
        Sinkron Live
      </OriasBadge>
      <OriasBadge tone="emerald">
        Terhubung
      </OriasBadge>
      <OriasBadge tone="citrine" sparkle>
        Siaga
      </OriasBadge>
    </div>
  );
}`,
  },
  {
    id: 'counter',
    label: 'OriasCounterBadge',
    title: 'CounterUmbrellaDemo.tsx — Counter Notifikasi Payung 3D',
    code: `import { OriasButton, OriasCounterBadge } from '@bayuharlanpriangga/orias-ui';

export function NotificationTrigger() {
  return (
    <OriasCounterBadge count={7} shape="umbrella" tone="rose" pulse>
      <OriasButton variant="outline" size="sm" iconId="bell">
        Notifikasi
      </OriasButton>
    </OriasCounterBadge>
  );
}`,
  },
] as const;

export function Badge() {
  const [size, setSize] = useState<OriasBadgeSize>('md');
  const [live, setLive] = useState(true);
  const [sparkle, setSparkle] = useState(false);
  const [notifCount, setNotifCount] = useState(7);

  return (
    <div className="space-y-10 pb-12" data-testid="avatar-tag-subpage-umbrella">
      {/* 01. 3D Umbrella */}
      <OriasPlaygroundCard
        title="01. Umbrella"
        padding="lg"
        testId="umbrella-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasBadgeSize>
              ariaLabel="Pilih ukuran umbrella"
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
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <OriasBadge tone="prism" size={size} live={live} sparkle={sparkle}>
              Sinkron Live
            </OriasBadge>
            <OriasBadge tone="amethyst" size={size} live={live} sparkle={sparkle}>
              Ruang Awan
            </OriasBadge>
            <OriasBadge tone="ice" size={size} live={live} sparkle={sparkle}>
              Nonaktif
            </OriasBadge>
            <OriasBadge tone="citrine" size={size} live={live} sparkle={sparkle}>
              Siaga
            </OriasBadge>
            <OriasBadge tone="emerald" size={size} live={live} sparkle={sparkle}>
              Terhubung
            </OriasBadge>
            <OriasBadge tone="rose" size={size} live={live} sparkle={sparkle}>
              Terputus
            </OriasBadge>
          </div>

          <div className="rounded-[18px] bg-[#16102A] px-5 py-4 flex flex-wrap items-center justify-between gap-4 border border-white/10">
            <div className="flex flex-wrap items-center gap-4">
              <OriasBadge tone="glass" size={size} live={live} sparkle={sparkle}>
                Cloud Live
              </OriasBadge>
              <OriasBadge tone="citrine" size={size} sparkle>
                Siaga
              </OriasBadge>
            </div>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white/60">
              Glass Tone
            </span>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Counter */}
      <OriasPlaygroundCard
        title="02. Counter"
        padding="lg"
        testId="umbrella-counter-playground"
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
          <OriasCounterBadge count={notifCount} shape="umbrella" tone="rose" pulse>
            <OriasButton variant="outline" size="sm" iconId="bell">
              <span>Notifikasi</span>
            </OriasButton>
          </OriasCounterBadge>

          <OriasCounterBadge count={128} max={99} shape="umbrella" tone="amethyst">
            <div className="h-11 w-11 rounded-[13px] border border-[#DCE5F5] bg-white flex items-center justify-center shadow-xs">
              <OriasAnimatedIcon iconId="mail" size={20} variant="duotone-purple" />
            </div>
          </OriasCounterBadge>

          <OriasCounterBadge count={3} shape="star" tone="citrine">
            <OriasAvatar name="Nadia Aruna" size="md" />
          </OriasCounterBadge>

          <OriasCounterBadge dot tone="emerald" pulse>
            <OriasAvatar name="Raka Bima" size="md" />
          </OriasCounterBadge>
        </div>
      </OriasPlaygroundCard>

      <CodeBlock tabs={UMBRELLA_CODE_TABS} />
    </div>
  );
}
