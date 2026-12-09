import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasOtpInput,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasScaleSize,
} from '@orias/ui';

const OTP_CODE_TABS = [
  {
    id: 'otp',
    label: 'OriasOtpInput',
    title: 'OriasOtpInput.tsx — Input Kode Verifikasi 6 Digit',
    code: `import { useState } from 'react';
import { OriasOtpInput } from '@bayuharlanpriangga/orias-ui';

export function VerifyCodeForm() {
  const [code, setCode] = useState('');

  return (
    <OriasOtpInput
      label="Kode Verifikasi Email"
      length={6}
      value={code}
      onChange={setCode}
      onComplete={(finalCode) => {
        console.log('Kode siap diverifikasi:', finalCode);
      }}
    />
  );
}`,
  },
] as const;

export function Otp() {
  const [size, setSize] = useState<OriasScaleSize>('sm');
  const [sixDigit, setSixDigit] = useState('429');
  const [maskedPin, setMaskedPin] = useState('7812');
  const [verifiedBanner, setVerifiedBanner] = useState<string | null>(null);

  return (
    <div className="space-y-10" data-testid="forms-subpage-otp">
      <OriasPlaygroundCard
        title="01. OTP Rune Verification"
        padding="lg"
        testId="forms-otp-playground"
        headerAction={
          <OriasTabs<OriasScaleSize>
            ariaLabel="Ukuran OTP"
            value={size}
            onChange={setSize}
            size="xs"
            tabs={[
              { id: 'sm', label: 'SM' },
              { id: 'md', label: 'MD' },
              { id: 'lg', label: 'LG' },
            ]}
          />
        }
      >
        <div className="w-full max-w-2xl mx-auto space-y-7 py-2">
          <div className="flex flex-col items-center text-center gap-3">
            <OriasOtpInput
              size={size}
              label="Kode Verifikasi 6 Digit"
              length={6}
              value={sixDigit}
              onChange={(val) => {
                setSixDigit(val);
                if (val.length < 6) setVerifiedBanner(null);
              }}
              onComplete={(done) => setVerifiedBanner(`Kode "${done}" diterima oleh portal ✦`)}
              testId="demo-otp-6"
            />
            {verifiedBanner && (
              <p className="font-mono text-xs font-bold text-[#059669]">
                {verifiedBanner}
              </p>
            )}
            <div className="flex items-center gap-2">
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setSixDigit('839204');
                  setVerifiedBanner('Kode "839204" diterima oleh portal ✦');
                }}
              >
                <span>Simulasi Paste 839204</span>
              </OriasButton>
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setSixDigit('');
                  setVerifiedBanner(null);
                }}
              >
                <span>Reset</span>
              </OriasButton>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E6ECF8] flex flex-col sm:flex-row items-center justify-center gap-8">
            <OriasOtpInput
              size={size}
              label="Mode Rahasia"
              length={4}
              masked
              value={maskedPin}
              onChange={setMaskedPin}
              helperText="Cocok untuk PIN rahasia"
              testId="demo-otp-masked"
            />
            <OriasOtpInput
              size={size}
              label="State Error Validasi"
              length={4}
              defaultValue="1902"
              error="Kode kedaluwarsa, minta kirim ulang."
              testId="demo-otp-error"
            />
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode OTP Input
        </h2>
        <CodeBlock tabs={[...OTP_CODE_TABS]} />
      </section>
    </div>
  );
}
