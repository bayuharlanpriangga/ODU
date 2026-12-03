import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAvatar,
  OriasAvatarGroup,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasAvatarShape,
  type OriasAvatarSize,
  type OriasAvatarGroupItem,
} from '@orias/ui';

const TEAM_MEMBERS: readonly OriasAvatarGroupItem[] = [
  { id: 'u1', name: 'Alya Kirana', status: 'online', ring: true },
  { id: 'u2', name: 'Bima Mahendra', status: 'online' },
  { id: 'u3', name: 'Citra Dewi', status: 'away' },
  { id: 'u4', name: 'Dimas Saputra', status: 'busy' },
  { id: 'u5', name: 'Eka Lestari', status: 'online' },
  { id: 'u6', name: 'Fajar Nugroho', status: 'offline' },
  { id: 'u7', name: 'Gita Larasati', status: 'online' },
];

const AVATAR_CODE_TABS = [
  {
    id: 'avatar',
    label: 'OriasAvatar',
    title: 'OriasAvatar.tsx — Profil, Inisial Otomatis, Ring Prisma & Status',
    code: `import { OriasAvatar } from '@bayuharlanpriangga/orias-ui';

export function UserProfileAvatar() {
  return (
    <OriasAvatar
      name="Alya Kirana"
      size="lg"       // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
      shape="circle"  // 'circle' | 'squircle'
      status="online" // 'online' | 'busy' | 'away' | 'offline'
      ring
      sparkle
    />
  );
}`,
  },
  {
    id: 'group',
    label: 'OriasAvatarGroup',
    title: 'OriasAvatarGroup.tsx — Tumpukan Tim dengan Efek Fan-Out Hover',
    code: `import { OriasAvatarGroup } from '@bayuharlanpriangga/orias-ui';

export function TeamStack() {
  return (
    <OriasAvatarGroup
      max={4}
      size="md"
      items={[
        { id: '1', name: 'Alya Kirana', status: 'online', ring: true },
        { id: '2', name: 'Bima Mahendra' },
        { id: '3', name: 'Citra Dewi' },
        { id: '4', name: 'Dimas Saputra' },
        { id: '5', name: 'Eka Lestari' },
      ]}
    />
  );
}`,
  },
] as const;

export function Avatar() {
  const [shape, setShape] = useState<OriasAvatarShape>('circle');
  const [ring, setRing] = useState(true);
  const [sparkle, setSparkle] = useState(true);
  const [maxGroup, setMaxGroup] = useState<3 | 4 | 5>(4);

  const sizes: readonly OriasAvatarSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

  return (
    <div className="space-y-10" data-testid="avatar-tag-subpage-avatar">
      {/* 01. Sizes, Shapes, Ring & Status */}
      <OriasPlaygroundCard
        title="01. Avatar"
        padding="lg"
        testId="avatar-main-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasAvatarShape>
              ariaLabel="Pilih bentuk avatar"
              value={shape}
              onChange={setShape}
              size="xs"
              tabs={[
                { id: 'circle', label: 'Bulat' },
                { id: 'squircle', label: 'Squircle' },
              ]}
            />
            <OriasButton
              variant={ring ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setRing((r) => !r)}
              className="!h-8 !px-3"
            >
              <span>Ring: {ring ? 'Aktif' : 'Off'}</span>
            </OriasButton>
            <OriasButton
              variant={sparkle ? 'citrine' : 'outline'}
              size="sm"
              onClick={() => setSparkle((s) => !s)}
              className="!h-8 !px-3"
            >
              <span>Bintang: {sparkle ? 'Aktif' : 'Off'}</span>
            </OriasButton>
          </div>
        }
      >
        <div className="space-y-8">
          {/* Scale Showcase */}
          <div className="space-y-3">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Ukuran
            </p>
            <div className="flex flex-wrap items-end gap-5">
              {sizes.map((sz, i) => (
                <div key={sz} className="flex flex-col items-center gap-2">
                  <OriasAvatar
                    name={TEAM_MEMBERS[i].name}
                    size={sz}
                    shape={shape}
                    ring={ring}
                    sparkle={sparkle && (sz === 'lg' || sz === 'xl')}
                    status={i === 0 ? 'online' : i === 2 ? 'away' : i === 3 ? 'busy' : undefined}
                  />
                  <span className="font-mono text-[10px] font-bold uppercase text-[#64748B]">
                    {sz}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Presence Status Showcase */}
          <div className="pt-5 border-t border-[#E8EEF7] space-y-3">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#545A6E]">
              Status Kehadiran
            </p>
            <div className="flex flex-wrap items-center gap-6">
              {(
                [
                  { status: 'online', label: 'Online', name: 'Nadia Putri' },
                  { status: 'away', label: 'Away', name: 'Reza Mahendra' },
                  { status: 'busy', label: 'Sibuk', name: 'Sinta Kirana' },
                  { status: 'offline', label: 'Offline', name: 'Tama Wijaya' },
                ] as const
              ).map((item) => (
                <div key={item.status} className="inline-flex items-center gap-2.5">
                  <OriasAvatar
                    name={item.name}
                    size="md"
                    shape={shape}
                    ring={item.status === 'online' && ring}
                    status={item.status}
                  />
                  <div>
                    <p className="font-display text-xs font-bold text-[#1A1429]">{item.name}</p>
                    <p className="font-mono text-[10px] text-[#64748B]">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Avatar Group with Fan-Out Hover */}
      <OriasPlaygroundCard
        title="02. Avatar Group"
        padding="lg"
        testId="avatar-group-playground"
        headerAction={
          <OriasTabs<'3' | '4' | '5'>
            ariaLabel="Jumlah maksimum avatar grup"
            value={String(maxGroup) as '3' | '4' | '5'}
            onChange={(next) => setMaxGroup(Number(next) as 3 | 4 | 5)}
            size="xs"
            tabs={[
              { id: '3', label: 'Max 3' },
              { id: '4', label: 'Max 4' },
              { id: '5', label: 'Max 5' },
            ]}
          />
        }
      >
        <div className="py-4 flex flex-wrap items-center justify-around gap-8">
          <div className="flex flex-col items-center gap-2.5">
            <OriasAvatarGroup items={TEAM_MEMBERS} max={maxGroup} size="sm" shape={shape} />
            <span className="font-mono text-[10px] text-[#64748B]">Ukuran SM</span>
          </div>
          <div className="flex flex-col items-center gap-2.5">
            <OriasAvatarGroup items={TEAM_MEMBERS} max={maxGroup} size="md" shape={shape} />
            <span className="font-mono text-[10px] text-[#64748B]">Ukuran MD</span>
          </div>
          <div className="flex flex-col items-center gap-2.5">
            <OriasAvatarGroup items={TEAM_MEMBERS} max={maxGroup} size="lg" shape={shape} />
            <span className="font-mono text-[10px] text-[#64748B]">Ukuran LG</span>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Avatar
        </h2>
        <CodeBlock tabs={AVATAR_CODE_TABS} />
      </section>
    </div>
  );
}
