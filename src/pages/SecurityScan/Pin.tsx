import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPinPad,
  OriasPlaygroundCard,
  OriasTabs,
  OriasToggle,
  type OriasPinStatus,
} from '@orias/ui';

type PinLengthTab = '6' | '4';

const PIN_CODE_TABS = [
  {
    id: 'vault-card',
    label: 'Kartu PIN Keuangan',
    title: 'FinancePinVault.tsx — Brankas PIN 6 Digit Terenkripsi',
    code: `import { useState } from 'react';
import { OriasPinPad, type OriasPinStatus } from '@bayuharlanpriangga/orias-ui';

export function FinancePinVault() {
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState<OriasPinStatus>('idle');

  const handleComplete = (code: string) => {
    setStatus('verifying');
    setTimeout(() => {
      if (code === '123456') {
        setStatus('success');
      } else {
        setStatus('error');
        setTimeout(() => {
          setPin('');
          setStatus('idle');
        }, 700);
      }
    }, 350);
  };

  return (
    <OriasPinPad
      length={6}
      value={pin}
      onChange={(next) => {
        if (status === 'error') setStatus('idle');
        setPin(next);
      }}
      onComplete={handleComplete}
      status={status}
      scrambleKeypad
      badgeLabel="Enkripsi AES-256"
    />
  );
}`,
  },
  {
    id: 'fullscreen-lock',
    label: 'Mode Layar Penuh',
    title: 'FullscreenVaultLock.tsx — Kunci Layar Penuh (Portal)',
    code: `import { useState } from 'react';
import { OriasButton, OriasPinPad } from '@bayuharlanpriangga/orias-ui';

export function FullscreenVaultLock() {
  const [locked, setLocked] = useState(false);

  return (
    <>
      <OriasButton onClick={() => setLocked(true)}>
        Kunci Layar Keuangan
      </OriasButton>

      <OriasPinPad
        surface="fullscreen"
        open={locked}
        length={6}
        title="Otorisasi Transfer Dana"
        onCancel={() => setLocked(false)}
        onComplete={(pin) => {
          if (pin === '123456') setLocked(false);
        }}
      />
    </>
  );
}`,
  },
] as const;

export function Pin() {
  const [pinLength, setPinLength] = useState<4 | 6>(6);
  const [scrambleKeypad, setScrambleKeypad] = useState(false);
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState<OriasPinStatus>('idle');
  const [unlocked, setUnlocked] = useState(false);
  const [attempts, setAttempts] = useState(0);

  // Fullscreen vault preview state
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [fsPin, setFsPin] = useState('');
  const [fsStatus, setFsStatus] = useState<OriasPinStatus>('idle');

  const [activeCodeTab, setActiveCodeTab] = useState<string>('vault-card');
  const verifyTimerRef = useRef<number | null>(null);
  const fsTimerRef = useRef<number | null>(null);

  const expectedPin = pinLength === 6 ? '123456' : '1234';

  useEffect(() => {
    return () => {
      if (verifyTimerRef.current !== null) window.clearTimeout(verifyTimerRef.current);
      if (fsTimerRef.current !== null) window.clearTimeout(fsTimerRef.current);
    };
  }, []);

  const handleLengthChange = (nextLen: 4 | 6) => {
    setPinLength(nextLen);
    setPin('');
    setStatus('idle');
    setUnlocked(false);
  };

  const handlePinComplete = (entered: string) => {
    setStatus('verifying');
    if (verifyTimerRef.current !== null) window.clearTimeout(verifyTimerRef.current);

    verifyTimerRef.current = window.setTimeout(() => {
      if (entered === expectedPin) {
        setStatus('success');
        setUnlocked(true);
      } else {
        setStatus('error');
        setAttempts((c) => c + 1);
        verifyTimerRef.current = window.setTimeout(() => {
          setPin('');
          setStatus('idle');
        }, 760);
      }
    }, 320);
  };

  const handleRelock = () => {
    setPin('');
    setStatus('idle');
    setUnlocked(false);
  };

  const handleOpenFullscreen = () => {
    setFsPin('');
    setFsStatus('idle');
    setFullscreenOpen(true);
  };

  const handleFullscreenComplete = (entered: string) => {
    setFsStatus('verifying');
    if (fsTimerRef.current !== null) window.clearTimeout(fsTimerRef.current);

    fsTimerRef.current = window.setTimeout(() => {
      if (entered === expectedPin) {
        setFsStatus('success');
        fsTimerRef.current = window.setTimeout(() => {
          setFullscreenOpen(false);
          setUnlocked(true);
          setStatus('success');
          setPin(entered);
        }, 720);
      } else {
        setFsStatus('error');
        fsTimerRef.current = window.setTimeout(() => {
          setFsPin('');
          setFsStatus('idle');
        }, 760);
      }
    }, 300);
  };

  const currentSnippet =
    PIN_CODE_TABS.find((t) => t.id === activeCodeTab) ?? PIN_CODE_TABS[0];

  return (
    <div className="space-y-10 pb-12" data-testid="security-subpage-pin">
      {/* 01. Interactive Finance PIN Encryption Vault */}
      <OriasPlaygroundCard
        title="01. Brankas Enkripsi PIN Keuangan (OriasPinPad)"
        description={`Masukkan PIN demo ${expectedPin} lewat numpad kristal 3D atau keyboard fisik untuk membuka saldo brankas. Mendukung 4/6 digit, acak keypad anti-intip, dan mode layar penuh.`}
        padding="lg"
        testId="security-pin-playground"
        headerAction={
          <OriasTabs<PinLengthTab>
            ariaLabel="Pilih panjang digit PIN"
            size="xs"
            value={String(pinLength) as PinLengthTab}
            onChange={(next) => handleLengthChange(next === '4' ? 4 : 6)}
            tabs={[
              { id: '6', label: '6 Digit' },
              { id: '4', label: '4 Digit' },
            ]}
          />
        }
      >
        {/* Interactive Controls Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5F4] bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <OriasToggle
              checked={scrambleKeypad}
              onChange={setScrambleKeypad}
              ariaLabel="Acak Keypad Anti-Intip"
            />
            <span className="text-[12.5px] font-semibold text-[#1A1429]">
              Acak Keypad (Anti-Intip)
            </span>
          </div>

          <OriasButton size="sm" variant="ice" onClick={handleOpenFullscreen}>
            Preview Layar Penuh
          </OriasButton>
        </div>

        {/* Two-Column Vault Playground */}
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
          {/* Left: OriasPinPad Card */}
          <div className="flex justify-center lg:col-span-6">
            <OriasPinPad
              length={pinLength}
              value={pin}
              onChange={(next) => {
                if (status === 'error') setStatus('idle');
                setPin(next);
              }}
              onComplete={handlePinComplete}
              status={status}
              scrambleKeypad={scrambleKeypad}
              enableKeyboard={!fullscreenOpen}
              title="Otorisasi Brankas Orias"
              subtitle={`Ketik ${pinLength} digit PIN keamanan untuk membuka rincian dana.`}
              badgeLabel="Enkripsi AES-256"
              errorMessage={`PIN salah! Gunakan PIN demo ${expectedPin}.`}
              successMessage="Kunci cocok! Brankas terbuka."
              footerSlot={
                <div className="flex items-center justify-between border-t border-[#EDF1FA] pt-3 text-[11.5px] text-[#545A6E]">
                  <span>
                    PIN Demo:{' '}
                    <strong className="font-mono text-[#5227CC]">{expectedPin}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handlePinComplete('0'.repeat(pinLength))}
                    className="font-semibold text-[#E11D48] hover:underline"
                  >
                    Uji PIN Salah
                  </button>
                </div>
              }
              testId="orias-pin-pad-demo"
            />
          </div>

          {/* Right: Live Finance Vault Preview Card */}
          <div className="space-y-4 lg:col-span-6">
            <div
              className={`relative overflow-hidden rounded-[26px] border p-6 transition-all duration-300 ${
                unlocked
                  ? 'border-[#A7F3D0] bg-gradient-to-br from-[#F0FFF7] via-[#FFFFFF] to-[#FFFDF0] shadow-[0_20px_44px_-22px_rgba(39,196,125,0.35)]'
                  : 'border-[#DCE5F4] bg-gradient-to-br from-[#F7F4FF] via-[#FFFFFF] to-[#F1F8FF] shadow-[0_18px_40px_-24px_rgba(82,39,204,0.22)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                    unlocked
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#EDE9FE] text-[#5227CC]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      unlocked ? 'bg-[#22C55E]' : 'bg-[#7C5AF0]'
                    }`}
                  />
                  {unlocked ? 'Brankas Terbuka' : 'Brankas Terkunci'}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#64748B]">
                  VAULT • ID-9921
                </span>
              </div>

              <p className="mt-5 text-[12px] font-semibold uppercase tracking-wider text-[#545A6E]">
                Saldo Kas & Investasi Utama
              </p>

              <div className="mt-1.5 flex items-baseline gap-2">
                <p
                  className={`font-display text-[30px] font-extrabold tracking-tight tabular-nums transition-all duration-300 ${
                    unlocked
                      ? 'text-[#14532D]'
                      : 'select-none text-[#1A1429] blur-[5px]'
                  }`}
                >
                  {unlocked ? 'Rp 148.750.000' : 'Rp 888.888.888'}
                </p>
              </div>

              <p className="mt-2 text-[12.5px] leading-relaxed text-[#545A6E]">
                {unlocked
                  ? 'Sesi otorisasi aktif. Anda dapat melanjutkan pencairan dana, ekspor mutasi, atau mengunci kembali brankas.'
                  : 'Nominal saldo dan aksi transfer disamarkan otomatis sampai PIN kristal terverifikasi.'}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#E6ECF7] bg-white/85 p-3">
                  <p className="text-[11px] font-semibold text-[#64748B]">
                    Mode Keypad
                  </p>
                  <p className="mt-0.5 text-[13px] font-bold text-[#1A1429]">
                    {scrambleKeypad ? 'Acak Anti-Intip' : 'Standar 1–9, 0'}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E6ECF7] bg-white/85 p-3">
                  <p className="text-[11px] font-semibold text-[#64748B]">
                    Percobaan Gagal
                  </p>
                  <p className="mt-0.5 text-[13px] font-bold text-[#1A1429]">
                    {attempts} kali
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {unlocked ? (
                  <OriasButton size="sm" variant="primary" onClick={handleRelock}>
                    Kunci Kembali Brankas
                  </OriasButton>
                ) : (
                  <OriasButton
                    size="sm"
                    variant="outline"
                    onClick={handleOpenFullscreen}
                  >
                    Buka di Layar Penuh
                  </OriasButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Fullscreen Portal PIN Lock Preview */}
      <OriasPinPad
        surface="fullscreen"
        open={fullscreenOpen}
        length={pinLength}
        value={fsPin}
        onChange={(next) => {
          if (fsStatus === 'error') setFsStatus('idle');
          setFsPin(next);
        }}
        onComplete={handleFullscreenComplete}
        status={fsStatus}
        scrambleKeypad={scrambleKeypad}
        title="Kunci Layar Keuangan Orias"
        subtitle={`Masukkan PIN demo ${expectedPin} atau tekan Esc untuk menutup pratinjau layar penuh.`}
        badgeLabel="Brankas Layar Penuh"
        errorMessage={`PIN salah! Gunakan ${expectedPin}.`}
        successMessage="Otorisasi berhasil! Membuka brankas..."
        onCancel={() => setFullscreenOpen(false)}
      />

      {/* 02. Code Usage */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-[#1A1429]">
            02. Contoh Kode OriasPinPad
          </h3>
          <OriasTabs
            size="xs"
            tabs={PIN_CODE_TABS.map((t) => ({ id: t.id, label: t.label }))}
            value={activeCodeTab}
            onChange={(id) => setActiveCodeTab(id)}
          />
        </div>

        <CodeBlock title={currentSnippet.title} code={currentSnippet.code} />
      </section>
    </div>
  );
}
