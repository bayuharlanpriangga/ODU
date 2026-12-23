import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  OriasButton,
  OriasModuleCard,
  OriasPlaygroundCard,
} from '@orias/ui';

const MODULE_CODE_TABS = [
  {
    id: 'usage',
    label: 'Modul Integrasi',
    title: 'OriasModuleCard.tsx — Kartu Integrasi + Sakelar & Aksi Cepat',
    code: `import { OriasModuleCard } from '@bayuharlanpriangga/orias-ui';

<OriasModuleCard
  category="Kartu Modul · Integrasi Webhook"
  title="Pemicu Peristiwa Real-Time"
  description="Kirim muatan JSON terenkripsi secara otomatis ke layanan eksternal setiap kali perubahan data terjadi di ruang kerja."
  iconId="terminal"
  tone="ice"
  toggleable
  defaultEnabled
  tags={['HMAC-SHA256', 'Retry 3x']}
  metaLabel="12 Titik Akhir Aktif"
  actionLabel="Kelola"
  onAction={() => console.log('manage webhooks')}
/>`,
  },
] as const;

export function Module() {
  const [webhookCount, setWebhookCount] = useState(12);
  const [webhookEnabled, setWebhookEnabled] = useState(true);
  const [ssoEnabled, setSsoEnabled] = useState(false);
  const [aiAuditEnabled, setAiAuditEnabled] = useState(true);
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-10" data-testid="cards-dashboard-module">
      <OriasPlaygroundCard
        title="01. Module"
        padding="lg"
        testId="cards-module-playground"
        headerAction={
          <OriasButton
            variant={loading ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setLoading((v) => !v)}
          >
            {loading ? 'Tampilkan Data' : 'Uji Loading'}
          </OriasButton>
        }
      >
        <div className="pt-2 grid grid-cols-1 md:grid-cols-3 gap-6">
          <OriasModuleCard
            title="Webhook Real-Time"
            description="Kirim muatan JSON terenkripsi otomatis setiap perubahan data terjadi."
            iconId="terminal"
            tone="ice"
            loading={loading}
            toggleable
            enabled={webhookEnabled}
            onToggle={setWebhookEnabled}
            tags={['HMAC-SHA256', 'Retry 3x']}
            metaLabel={`${webhookCount} endpoint aktif`}
            actionLabel="Kelola"
            onAction={() => setWebhookCount((c) => (c >= 16 ? 12 : c + 1))}
          />

          <OriasModuleCard
            title="Single Sign-On (SAML)"
            description="Akses sekali klik dan sinkronisasi direktori melalui Okta atau Google Workspace."
            iconId="shield"
            tone="prism"
            loading={loading}
            toggleable
            enabled={ssoEnabled}
            onToggle={setSsoEnabled}
            tags={['SAML 2.0', 'SCIM']}
            metaLabel={ssoEnabled ? '2 penyedia aktif' : 'Belum aktif'}
            actionLabel="Atur"
            actionVariant="outline"
            onAction={() => setSsoEnabled(true)}
          />

          <OriasModuleCard
            title="Deteksi Anomali Kas"
            description="Pantau lonjakan transaksi tidak biasa dengan peringatan dini otomatis."
            iconId="spark-prism"
            tone="citrine"
            status={aiAuditEnabled ? 'beta' : 'inactive'}
            loading={loading}
            toggleable
            enabled={aiAuditEnabled}
            onToggle={setAiAuditEnabled}
            tags={['Real-time', 'Slack']}
            metaLabel="99,4% akurasi"
            actionLabel="Aturan"
            actionVariant="citrine"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Module
        </h2>
        <CodeBlock tabs={MODULE_CODE_TABS} />
      </section>
    </div>
  );
}
