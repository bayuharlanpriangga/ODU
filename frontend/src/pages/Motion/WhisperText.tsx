import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBadge,
  OriasButton,
  OriasPlaygroundCard,
  OriasTabs,
  OriasWhisperText,
  type OriasWhisperMode,
} from '@orias/ui';

const WHISPER_CODE_TABS = [
  {
    id: 'whisper-text',
    label: 'OriasWhisperText',
    title: 'OriasWhisperText.tsx — Teks Mantra Starlight Ink & Arcane Decode',
    code: `import { useState } from 'react';
import { OriasButton, OriasWhisperText } from '@bayuharlanpriangga/orias-ui';

export function IncantationHero() {
  const [replay, setReplay] = useState(0);

  return (
    <div className="space-y-4">
      <OriasWhisperText
        as="h2"
        mode="starlight-ink"
        replayKey={replay}
        text="Peta bintangmu telah tersingkap dengan presisi kristal."
        className="font-display text-2xl font-extrabold text-[#1A1429]"
      />
      <OriasWhisperText
        as="p"
        mode="arcane-decode"
        replayKey={replay}
        text="ORIAS · ASTRAL RESONANCE UNLOCKED"
        className="font-mono text-sm font-bold text-[#5227CC]"
      />
      <OriasButton size="sm" onClick={() => setReplay((k) => k + 1)}>
        Ulangi Mantra
      </OriasButton>
    </div>
  );
}`,
  },
] as const;

export function WhisperText() {
  const [mode, setMode] = useState<OriasWhisperMode>('starlight-ink');
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="space-y-10" data-testid="motion-subpage-whisper-text">
      <OriasPlaygroundCard
        title="05. Whisper Text"
        padding="lg"
        testId="motion-whisper-text-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasTabs<OriasWhisperMode>
              ariaLabel="Mode animasi teks mantra"
              track="none"
              size="xs"
              value={mode}
              onChange={(next) => {
                setMode(next);
                setReplayKey((k) => k + 1);
              }}
              tabs={[
                { id: 'starlight-ink', label: 'Starlight Ink' },
                { id: 'arcane-decode', label: 'Arcane Decode' },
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
        <div className="w-full max-w-2xl mx-auto py-6">
          <div className="rounded-[24px] border-2 border-[#DCE5F5] bg-gradient-to-br from-[#FBF9FF] via-white to-[#F4FAFF] p-7 sm:p-8 text-center space-y-4 shadow-[0_16px_40px_-24px_rgba(82,39,204,0.22)]">
            <div className="flex justify-center">
              <OriasBadge shape="cloud" tone="amethyst" size="sm" sparkle>
                <span>{mode === 'starlight-ink' ? 'Tinta Cahaya Bintang' : 'Dekode Rune Astral'}</span>
              </OriasBadge>
            </div>

            <OriasWhisperText
              as="h3"
              mode={mode}
              replayKey={replayKey}
              wordStepMs={65}
              durationMs={900}
              text={
                mode === 'starlight-ink'
                  ? 'Setiap gerbang bintang terbuka saat cahaya kristal menyentuh arahmu.'
                  : 'SEGEL GRIMOIRE TERBUKA · KONEKSI ELECTROMAGNETIC AKTIF'
              }
              className={
                mode === 'starlight-ink'
                  ? 'font-display text-2xl sm:text-3xl font-extrabold text-[#1A1429] leading-snug block'
                  : 'font-mono text-lg sm:text-xl font-extrabold text-[#5227CC] tracking-wide block'
              }
            />

            <p className="text-xs text-[#64748B] max-w-md mx-auto">
              {mode === 'starlight-ink'
                ? 'Setiap kata terangkat dari kabut blur dengan kilau lembut Citrine & Biru Ice yang ramah aksesibilitas.'
                : 'Huruf berkedip lembut melewati simbol bintang Orias (✦ ✧ ◇ ◈ ⊹) sebelum mengunci rapi dari kiri ke kanan.'}
            </p>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Whisper Text
        </h2>
        <CodeBlock tabs={[...WHISPER_CODE_TABS]} />
      </section>
    </div>
  );
}
