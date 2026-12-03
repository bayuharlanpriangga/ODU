import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAtelierPanel,
  OriasAtelierTrigger,
  OriasPlaygroundCard,
  useOriasExperience,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'experience-provider',
    label: 'OriasExperienceProvider (1 Baris)',
    title: 'OriasExperienceProvider — Bungkus Root Aplikasi untuk Background + Efek Klik + Panel Melayang',
    code: `import { OriasExperienceProvider } from '@bayuharlanpriangga/orias-ui';

export function App({ currentRoute, routeTitle }: { currentRoute: string; routeTitle: string }) {
  return (
    <OriasExperienceProvider
      pageKey={currentRoute}       // Mendukung "Terapkan di Halaman Ini Saja" vs "Semua Halaman"
      pageLabel={routeTitle}
      persistKey="my-app-atelier"  // Otomatis simpan pilihan user ke localStorage
      showFloatingTrigger          // Tampilkan tombol Atelier lucu di pojok kanan bawah
    >
      <MyAppRoutes />
    </OriasExperienceProvider>
  );
}`,
  },
  {
    id: 'inline-panel',
    label: 'OriasAtelierPanel + Trigger',
    title: 'OriasAtelierPanel & OriasAtelierTrigger — Buka & Tutup Panel Kustomisasi',
    code: `import { useState } from 'react';
import { OriasAtelierPanel, OriasAtelierTrigger } from '@bayuharlanpriangga/orias-ui';

export function SettingsThemeTab() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4">
      {open && (
        <OriasAtelierPanel
          mode="inline"
          onClose={() => setOpen(false)}
          pageKey="settings"
          pageLabel="Pengaturan"
          defaultCategory="background"
        />
      )}
      <OriasAtelierTrigger open={open} onClick={() => setOpen((o) => !o)} />
    </div>
  );
}`,
  },
] as const;

export function PanelKustomisasi() {
  const exp = useOriasExperience();
  const [inlineOpen, setInlineOpen] = useState(true);

  const hasCustomActive = Boolean(
    exp &&
      (exp.effectiveBackground.variant !== 'none' ||
        exp.state.clickEffect !== 'none' ||
        exp.state.clickSound !== 'none' ||
        exp.state.cursorTrail !== 'none' ||
        exp.state.typingEffect !== 'none' ||
        exp.state.typingSound !== 'none')
  );

  return (
    <div className="space-y-10" data-testid="modals-subpage-panel-kustomisasi">
      <OriasPlaygroundCard
        title="01. Panel Kustomisasi"
        padding="lg"
        testId="modals-panel-kustomisasi-playground"
      >
        <div className="flex flex-col items-center justify-center gap-5 py-2">
          {inlineOpen && (
            <div className="w-full max-w-[580px] orias-ai-panel-in">
              <OriasAtelierPanel
                mode="inline"
                onClose={() => setInlineOpen(false)}
                testId="demo-atelier-panel-inline"
              />
            </div>
          )}

          <OriasAtelierTrigger
            active={hasCustomActive}
            open={inlineOpen}
            onClick={() => setInlineOpen((o) => !o)}
            testId="demo-atelier-inline-trigger"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Panel Kustomisasi
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
