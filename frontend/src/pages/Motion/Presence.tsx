import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBadge,
  OriasBloopIcon,
  OriasButton,
  OriasPlaygroundCard,
  OriasPresence,
  OriasTabs,
  type OriasPresenceVariant,
} from '@orias/ui';

const PRESENCE_CODE_TABS = [
  {
    id: 'presence',
    label: 'OriasPresence',
    title: 'OriasPresence.tsx — Koreografi Mount & Exit Tanpa Patah',
    code: `import { useState } from 'react';
import { OriasButton, OriasPresence } from '@bayuharlanpriangga/orias-ui';

export function PresenceCardDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="space-y-4">
      <OriasButton size="sm" onClick={() => setOpen((v) => !v)}>
        {open ? 'Tutup Kartu' : 'Panggil Kartu'}
      </OriasButton>

      <OriasPresence present={open} variant="parchment-fold">
        <div className="rounded-[20px] border border-[#D8CEFA] bg-white p-5">
          Konten ini tetap terpasang di DOM sampai animasi keluarnya selesai mulus.
        </div>
      </OriasPresence>
    </div>
  );
}`,
  },
] as const;

export function Presence() {
  const [variant, setVariant] = useState<OriasPresenceVariant>('portal-close');
  const [present, setPresent] = useState(true);
  const [isMounted, setIsMounted] = useState(true);

  const togglePresent = () => {
    setPresent((v) => {
      const next = !v;
      if (next) setIsMounted(true);
      return next;
    });
  };

  return (
    <div className="space-y-10" data-testid="motion-subpage-presence">
      <OriasPlaygroundCard
        title="06. Presence"
        padding="lg"
        testId="motion-presence-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasPresenceVariant>
              ariaLabel="Varian koreografi mount dan exit"
              track="none"
              size="xs"
              value={variant}
              onChange={(next) => {
                setVariant(next);
                setPresent(true);
                setIsMounted(true);
              }}
              tabs={[
                { id: 'portal-close', label: 'Portal Close' },
                { id: 'levitate-away', label: 'Levitate Away' },
                { id: 'stardust-dissolve', label: 'Stardust Dissolve' },
                { id: 'parchment-fold', label: 'Parchment Fold' },
              ]}
            />
            <OriasButton
              size="sm"
              variant={present ? 'outline' : 'primary'}
              iconId="spark-prism"
              onClick={togglePresent}
            >
              {present ? 'Sembunyikan' : 'Munculkan'}
            </OriasButton>
          </div>
        }
      >
        <div className="w-full max-w-lg mx-auto min-h-[192px] flex items-center justify-center py-4">
          <OriasPresence
            present={present}
            variant={variant}
            onExited={() => setIsMounted(false)}
            className="w-full"
          >
            <div className="rounded-[24px] border-2 border-[#D4C6FA] bg-gradient-to-br from-[#F7F3FF] via-white to-[#EEF7FF] p-6 shadow-[0_18px_40px_-24px_rgba(82,39,204,0.34)] flex items-start gap-4">
              <div className="w-12 h-12 rounded-[16px] bg-white border border-[#E2EBF8] flex items-center justify-center shrink-0 shadow-xs">
                <OriasBloopIcon size={26} tier={3} />
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                    Peti Hadiah Quest Tersingkap
                  </h3>
                  <OriasBadge shape="crystal" tone="citrine" size="sm">
                    <span>+150 Bloop</span>
                  </OriasBadge>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Klik tombol di pojok kanan atas untuk melihat animasi keluar mulus sebelum elemen
                  benar-benar dilepas dari DOM.
                </p>
              </div>
            </div>
          </OriasPresence>

          {!isMounted && (
            <p className="font-mono text-xs text-[#94A3B8] select-none">
              Elemen telah dilepas dari DOM dengan mulus.
            </p>
          )}
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Presence
        </h2>
        <CodeBlock tabs={[...PRESENCE_CODE_TABS]} />
      </section>
    </div>
  );
}
