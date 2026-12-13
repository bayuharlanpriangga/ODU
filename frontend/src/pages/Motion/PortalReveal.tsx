import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBadge,
  OriasButton,
  OriasPlaygroundCard,
  OriasPortalReveal,
  OriasSvgIcon,
  OriasTabs,
  type OriasPortalShape,
} from '@orias/ui';

const PORTAL_CODE_TABS = [
  {
    id: 'portal-reveal',
    label: 'OriasPortalReveal',
    title: 'OriasPortalReveal.tsx — Bukaan Celah Bintang & Tirai Prisma',
    code: `import { useState } from 'react';
import { OriasButton, OriasPortalReveal } from '@bayuharlanpriangga/orias-ui';

export function AstralRevealDemo() {
  const [replay, setReplay] = useState(0);

  return (
    <div className="space-y-4">
      <OriasButton size="sm" onClick={() => setReplay((k) => k + 1)}>
        Putar Ulang Portal
      </OriasButton>

      <OriasPortalReveal shape="star-iris" replayKey={replay} durationMs={680}>
        <div className="rounded-[24px] p-6 bg-gradient-to-br from-[#2B126E] via-[#5227CC] to-[#49A6F2] text-white">
          <h3 className="font-display text-xl font-extrabold">Gerbang Astral Terbuka</h3>
          <p className="text-sm text-white/85 mt-1">
            Terungkap mulus lewat celah bintang 4-sudut dengan sapuan kilau 4 warna Orias.
          </p>
        </div>
      </OriasPortalReveal>
    </div>
  );
}`,
  },
] as const;

export function PortalReveal() {
  const [shape, setShape] = useState<OriasPortalShape>('star-iris');
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="space-y-10" data-testid="motion-subpage-portal-reveal">
      <OriasPlaygroundCard
        title="01. Portal Reveal"
        padding="lg"
        testId="motion-portal-reveal-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasPortalShape>
              ariaLabel="Bentuk bukaan portal"
              track="none"
              size="xs"
              value={shape}
              onChange={(next) => {
                setShape(next);
                setReplayKey((k) => k + 1);
              }}
              tabs={[
                { id: 'star-iris', label: 'Star Iris' },
                { id: 'diamond-rift', label: 'Diamond Rift' },
                { id: 'prism-curtain', label: 'Prism Curtain' },
                { id: 'crystal-arc', label: 'Crystal Arc' },
              ]}
            />
            <OriasButton
              size="sm"
              variant="outline"
              iconId="reset"
              onClick={() => setReplayKey((k) => k + 1)}
            >
              Putar Ulang
            </OriasButton>
          </div>
        }
      >
        <div className="w-full max-w-2xl mx-auto py-4">
          <OriasPortalReveal
            shape={shape}
            replayKey={replayKey}
            durationMs={720}
            className="rounded-[26px]"
          >
            <div className="relative overflow-hidden rounded-[26px] border-2 border-[#7C5AF0]/40 bg-gradient-to-br from-[#231059] via-[#4B22BF] to-[#2F7FD6] p-7 sm:p-8 text-white shadow-[0_22px_50px_-24px_rgba(82,39,204,0.55)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full opacity-45 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, #FFD426 0%, rgba(73,166,242,0.45) 55%, transparent 72%)',
                }}
              />

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-2.5 max-w-md">
                  <OriasBadge shape="crystal" tone="citrine" size="sm" sparkle>
                    <span>Astral Aperture</span>
                  </OriasBadge>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight">
                    Gerbang Celah Bintang Orias
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Konten muncul dari bukaan geometri sihir yang mulus di GPU—pas untuk hasil
                    chart metafisika, kartu langka, maupun panel bacaan AI.
                  </p>
                </div>

                <div className="shrink-0 w-20 h-20 rounded-[22px] bg-white/15 border border-white/25 backdrop-blur-xs flex items-center justify-center shadow-inner">
                  <OriasSvgIcon id="spark-prism" size={38} />
                </div>
              </div>
            </div>
          </OriasPortalReveal>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Portal Reveal
        </h2>
        <CodeBlock tabs={[...PORTAL_CODE_TABS]} />
      </section>
    </div>
  );
}
