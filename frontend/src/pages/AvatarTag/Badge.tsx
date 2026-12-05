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
  type OriasBadgeShape,
  type OriasBadgeSize,
} from '@orias/ui';

const SHAPE_LIST: readonly { id: OriasBadgeShape; label: string; sample: string }[] = [
  { id: 'cloud', label: 'Awan', sample: 'Sinkron Live' },
  { id: 'crystal', label: 'Kristal', sample: 'PERIODE 30H' },
  { id: 'ribbon', label: 'Pita', sample: 'PRO MEMBER' },
  { id: 'ticket', label: 'Tiket', sample: 'PASS #01' },
  { id: 'pill', label: 'Kapsul', sample: 'v1.2 Live' },
];

const BADGE_CODE_TABS = [
  {
    id: 'badge',
    label: 'OriasBadge',
    title: 'OriasBadge.tsx — Bentuk Awan, Kristal, Pita, Tiket & Kapsul',
    code: `import { OriasBadge } from '@bayuharlanpriangga/orias-ui';

export function StatusBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <OriasBadge shape="cloud" tone="prism" live>
        Sinkron Live
      </OriasBadge>
      <OriasBadge shape="crystal" tone="citrine" sparkle>
        PERIODE 30H
      </OriasBadge>
      <OriasBadge shape="ribbon" tone="amethyst">
        PRO
      </OriasBadge>
      <OriasBadge shape="ticket" tone="ice">
        PASS #01
      </OriasBadge>
    </div>
  );
}`,
  },
  {
    id: 'counter',
    label: 'OriasCounterBadge',
    title: 'OriasCounterBadge.tsx — Counter Notifikasi Awan & Bintang',
    code: `import { OriasButton, OriasCounterBadge } from '@bayuharlanpriangga/orias-ui';

export function NotificationButton() {
  return (
    <OriasCounterBadge count={12} shape="cloud" tone="rose" pulse>
      <OriasButton variant="outline" size="sm" iconId="bell">
        <span>Notifikasi</span>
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
    <div className="space-y-10" data-testid="avatar-tag-subpage-badge">
      {/* 01. 5 Signature Badge Shapes */}
      <OriasPlaygroundCard
        title="01. Bentuk Badge"
        padding="lg"
        testId="badge-shapes-playground"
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
              <span>Bintang: {sparkle ? 'Aktif' : 'Off'}</span>
            </OriasButton>
          </div>
        }
      >
        <div className="space-y-7">
          {/* 5 Shapes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SHAPE_LIST.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-[16px] bg-[#FAFBFD] border border-[#E4ECF8] px-3.5 py-5 flex flex-col items-center justify-center gap-3"
              >
                <OriasBadge
                  shape={item.id}
                  tone={
                    idx === 0
                      ? 'prism'
                      : idx === 1
                        ? 'citrine'
                        : idx === 2
                          ? 'amethyst'
                          : idx === 3
                            ? 'ice'
                            : 'emerald'
                  }
                  size={size}
                  live={live && (item.id === 'cloud' || item.id === 'pill')}
                  sparkle={sparkle || item.id === 'crystal'}
                >
                  {item.sample}
                </OriasBadge>
                <span className="font-mono text-[10.5px] font-bold uppercase text-[#64748B]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Cloud Tone Palette + Dark Surface Glass Preview */}
          <div className="pt-5 border-t border-[#E8EEF7] space-y-4">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Warna Awan
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <OriasBadge shape="cloud" tone="prism" size={size} sparkle>
                Orias Prism
              </OriasBadge>
              <OriasBadge shape="cloud" tone="amethyst" size={size}>
                Amethyst
              </OriasBadge>
              <OriasBadge shape="cloud" tone="ice" size={size}>
                Ice Blue
              </OriasBadge>
              <OriasBadge shape="cloud" tone="citrine" size={size} sparkle>
                Citrine
              </OriasBadge>
              <OriasBadge shape="cloud" tone="emerald" size={size} live>
                Aktif
              </OriasBadge>
              <OriasBadge shape="cloud" tone="rose" size={size}>
                Penting
              </OriasBadge>
            </div>

            {/* Dark Cockpit Preview */}
            <div className="rounded-[16px] bg-gradient-to-r from-[#190D3E] via-[#2D1674] to-[#1A3E8A] px-5 py-4 flex flex-wrap items-center gap-3">
              <OriasBadge shape="cloud" tone="glass" size={size} live>
                Sinkron Live
              </OriasBadge>
              <OriasBadge shape="crystal" tone="citrine" size={size} sparkle>
                PERIODE 30H
              </OriasBadge>
              <OriasBadge shape="ribbon" tone="glass" size={size}>
                ASTRAL MODE
              </OriasBadge>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Counter / Notification Overlay Badges */}
      <OriasPlaygroundCard
        title="02. Counter Badge"
        padding="lg"
        testId="badge-counter-playground"
        headerAction={
          <div className="flex items-center gap-2">
            <OriasButton
              variant="outline"
              size="sm"
              onClick={() => setNotifCount((c) => Math.max(0, c - 1))}
              className="!h-8 !px-3"
            >
              <span>−</span>
            </OriasButton>
            <span className="font-mono text-xs font-extrabold text-[#5227CC] min-w-[28px] text-center tabular-nums">
              {notifCount}
            </span>
            <OriasButton
              variant="ice"
              size="sm"
              onClick={() => setNotifCount((c) => c + 3)}
              className="!h-8 !px-3"
            >
              <span>+3</span>
            </OriasButton>
          </div>
        }
      >
        <div className="py-4 flex flex-wrap items-center justify-around gap-8">
          <div className="flex flex-col items-center gap-2.5">
            <OriasCounterBadge count={notifCount} shape="cloud" tone="rose" pulse>
              <span className="w-11 h-11 rounded-[14px] bg-[#FAFBFD] border border-[#DCE5F5] inline-flex items-center justify-center">
                <OriasAnimatedIcon iconId="bell" size={20} variant="duotone-purple" compact />
              </span>
            </OriasCounterBadge>
            <span className="font-mono text-[10px] font-bold uppercase text-[#64748B]">Awan</span>
          </div>

          <div className="flex flex-col items-center gap-2.5">
            <OriasCounterBadge count={notifCount} shape="star" tone="citrine">
              <OriasAvatar name="Bayu Harlan" size="md" ring />
            </OriasCounterBadge>
            <span className="font-mono text-[10px] font-bold uppercase text-[#64748B]">Bintang</span>
          </div>

          <div className="flex flex-col items-center gap-2.5">
            <OriasCounterBadge count={128} max={99} shape="pill" tone="amethyst">
              <OriasButton variant="outline" size="sm" iconId="layers">
                <span>Pesan</span>
              </OriasButton>
            </OriasCounterBadge>
            <span className="font-mono text-[10px] font-bold uppercase text-[#64748B]">Max 99+</span>
          </div>

          <div className="flex flex-col items-center gap-2.5">
            <OriasCounterBadge dot tone="emerald" pulse>
              <span className="w-11 h-11 rounded-[14px] bg-[#FAFBFD] border border-[#DCE5F5] inline-flex items-center justify-center">
                <OriasAnimatedIcon iconId="spark-prism" size={20} variant="duotone-ice" compact />
              </span>
            </OriasCounterBadge>
            <span className="font-mono text-[10px] font-bold uppercase text-[#64748B]">Live Dot</span>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Badge
        </h2>
        <CodeBlock tabs={BADGE_CODE_TABS} />
      </section>
    </div>
  );
}
