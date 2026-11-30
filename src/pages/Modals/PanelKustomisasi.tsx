import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAtelierPanel,
  OriasButton,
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
    label: 'OriasAtelierPanel (Inline / Modal)',
    title: 'OriasAtelierPanel — Panel Dropdown untuk Background, Efek Klik, Suara, Trail Kursor & Efek Ketik',
    code: `import { OriasAtelierPanel } from '@bayuharlanpriangga/orias-ui';

export function SettingsThemeTab() {
  return (
    <OriasAtelierPanel
      mode="inline"
      pageKey="settings"
      pageLabel="Pengaturan"
      defaultCategory="background"
    />
  );
}`,
  },
] as const;

export function PanelKustomisasi() {
  const exp = useOriasExperience();

  return (
    <div className="space-y-10" data-testid="modals-subpage-panel-kustomisasi">
      <OriasPlaygroundCard
        title="01. Orias Atelier Studio (Panel Dropdown Kustomisasi Lengkap)"
        description="Satu panel terpadu dengan pemilih OriasDropDown yang merangkum 5 kategori: Background (12 style + modal cakupan Halaman Ini vs Semua Halaman), Efek Klik (6 style), Suara Klik (4 style + volume), Trail Kursor (6 style), dan Efek Ketik (4 style + 3 suara tuts)!"
        testId="modals-panel-kustomisasi-playground"
      >
        <div className="space-y-5">
          {exp && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#DCE6F7] bg-[#F8FAFF] px-4 py-3">
              <div className="text-xs text-[#4A5168]">
                <strong className="text-[#1A1429]">Panel ini terhubung live dengan seluruh web!</strong>{' '}
                Coba pilih background dan tekan <em>Halaman Ini Saja</em> atau <em>Semua Halaman</em>, lalu pindah halaman di sidebar untuk melihat perbedaannya.
              </div>
              <OriasButton
                variant="primary"
                size="sm"
                iconId="wand"
                onClick={() => exp.setPanelOpen(true)}
              >
                <span>Buka Versi Modal Melayang</span>
              </OriasButton>
            </div>
          )}

          {/* Embedded Live Interactive OriasAtelierPanel */}
          <div className="max-w-[580px] mx-auto">
            <OriasAtelierPanel
              mode="inline"
              testId="demo-atelier-panel-inline"
            />
          </div>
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
