import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBadge,
  OriasBloopIcon,
  OriasLevitate,
  OriasPlaygroundCard,
  OriasSvgIcon,
  OriasTabs,
} from '@orias/ui';

type LevitateMode = 'float-magnetic' | 'magnetic-only' | 'float-only';

const LEVITATE_CODE_TABS = [
  {
    id: 'levitate',
    label: 'OriasLevitate',
    title: 'OriasLevitate.tsx — Gravitasi Melayang & 3D Magnetic Prism Tilt',
    code: `import { OriasLevitate } from '@bayuharlanpriangga/orias-ui';

export function RelicCard() {
  return (
    <OriasLevitate amplitude={8} maxTiltDeg={10} magneticPullPx={7} showGlare>
      <div className="rounded-[24px] border border-[#D8CEFA] bg-white p-5 shadow-md">
        <h3 className="font-display text-base font-extrabold text-[#1A1429]">
          Grimoire Bintang
        </h3>
        <p className="text-xs text-[#64748B] mt-1">
          Arahkan kursor untuk merasakan tarikan pegas 3D & kilau holografik.
        </p>
      </div>
    </OriasLevitate>
  );
}`,
  },
] as const;

const RELICS = [
  {
    id: 'grimoire',
    title: 'Grimoire Bintang',
    badge: 'Mythic',
    tone: 'amethyst' as const,
    icon: 'book' as const,
    desc: 'Melayang dengan orbit halus dan bereaksi elastis saat didekati kursor.',
    gradient: 'from-[#F6F1FF] via-white to-[#EEF7FF]',
    border: 'border-[#D3C4FA]',
  },
  {
    id: 'elixir',
    title: 'Botol Bloop Murni',
    badge: 'Citrine',
    tone: 'citrine' as const,
    icon: 'bloop' as const,
    desc: 'Pantulan prismatik lembut mengikuti sudut kursor dengan redaman pegas alami.',
    gradient: 'from-[#FFFDF0] via-white to-[#F5F1FF]',
    border: 'border-[#F3DF82]',
  },
  {
    id: 'astrolabe',
    title: 'Kompas Astrolabe',
    badge: 'Astral',
    tone: 'ice' as const,
    icon: 'astrology' as const,
    desc: 'Setiap artefak memiliki fase melayang berbeda agar terasa hidup & organik.',
    gradient: 'from-[#EEF8FF] via-white to-[#F5F2FF]',
    border: 'border-[#B9E1FF]',
  },
] as const;

export function Levitate() {
  const [mode, setMode] = useState<LevitateMode>('float-magnetic');

  const amplitude = mode === 'magnetic-only' ? 0 : 8;
  const magnetic = mode !== 'float-only';

  return (
    <div className="space-y-10" data-testid="motion-subpage-levitate">
      <OriasPlaygroundCard
        title="02. Levitate"
        padding="lg"
        testId="motion-levitate-playground"
        headerAction={
          <OriasTabs<LevitateMode>
            ariaLabel="Mode gravitasi levitate"
            track="none"
            size="xs"
            value={mode}
            onChange={setMode}
            tabs={[
              { id: 'float-magnetic', label: 'Melayang + Magnet 3D' },
              { id: 'magnetic-only', label: 'Magnet 3D Saja' },
              { id: 'float-only', label: 'Melayang Saja' },
            ]}
          />
        }
      >
        <div className="w-full max-w-3xl mx-auto py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {RELICS.map((relic, idx) => (
              <OriasLevitate
                key={relic.id}
                amplitude={amplitude}
                durationSec={4.2 + idx * 0.55}
                phaseDelaySec={idx * -1.1}
                magnetic={magnetic}
                maxTiltDeg={11}
                magneticPullPx={7}
                showGlare
              >
                <div
                  className={`rounded-[24px] border-2 ${relic.border} bg-gradient-to-br ${relic.gradient} p-5 space-y-3.5 shadow-[0_18px_36px_-22px_rgba(82,39,204,0.32)] select-none`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-[16px] bg-white border border-[#E4ECF8] flex items-center justify-center shadow-xs">
                      {relic.icon === 'bloop' ? (
                        <OriasBloopIcon size={24} tier={2} />
                      ) : (
                        <OriasSvgIcon id={relic.icon} size={22} />
                      )}
                    </div>
                    <OriasBadge shape="cloud" tone={relic.tone} size="sm" sparkle>
                      <span>{relic.badge}</span>
                    </OriasBadge>
                  </div>

                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#1A1429]">
                      {relic.title}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed mt-1">{relic.desc}</p>
                  </div>
                </div>
              </OriasLevitate>
            ))}
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Levitate
        </h2>
        <CodeBlock tabs={[...LEVITATE_CODE_TABS]} />
      </section>
    </div>
  );
}
