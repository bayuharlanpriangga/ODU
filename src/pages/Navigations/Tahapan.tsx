import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard } from '@orias/ui';

const WORKFLOW_STEPS = [
  { step: 1, title: '01. Skema' },
  { step: 2, title: '02. Integrasi' },
  { step: 3, title: '03. Publikasi' },
] as const;

const TAHAPAN_CODE_TABS = [
  {
    id: 'komponen',
    label: 'Komponen Tahapan',
    title: 'WorkflowStepper.tsx — Tahapan Alur Kerja Interaktif',
    code: `import { useState } from 'react';

const STEPS = [
  { step: 1, title: '01. Skema' },
  { step: 2, title: '02. Integrasi' },
  { step: 3, title: '03. Publikasi' },
] as const;

export function WorkflowStepper() {
  const [activeStep, setActiveStep] = useState(2);

  return (
    <div className="w-full grid grid-cols-3 gap-2.5">
      {STEPS.map((item) => {
        const current = item.step === activeStep;
        const done = item.step < activeStep;
        return (
          <button
            key={item.step}
            type="button"
            onClick={() => setActiveStep(item.step)}
            className={\`p-3.5 rounded-[12px] text-left border transition-all cursor-pointer \${
              current
                ? 'orias-tab-active text-[#1A1429]'
                : done
                ? 'bg-[#E5F4FF] border-[#93D2FF] text-[#0A549E]'
                : 'bg-white border-[#D4DBE6] text-[#545A6E] hover:border-[#93D2FF]'
            }\`}
          >
            <span className="block text-xs font-semibold">{item.title}</span>
          </button>
        );
      })}
    </div>
  );
}`,
  },
  {
    id: 'style',
    label: 'Style Tahapan',
    title: 'WorkflowStepper.css — Indikator Progres Aktif & Selesai',
    code: `/* Bilah Progres Tahapan Aktif Memakai Gradien 4 Warna Orias */
.orias-step-bar-active {
  width: 100%;
  height: 6px;
  border-radius: 9999px;
  background: var(--orias-scrollbar-gradient-x);
}

/* Tahapan Selesai Memakai Aksen Biru Ice */
.orias-step-bar-done {
  width: 100%;
  height: 6px;
  border-radius: 9999px;
  background: #49A6F2;
}`,
  },
] as const;

export function Tahapan() {
  const [activeStep, setActiveStep] = useState(2);

  return (
    <div className="space-y-10" data-testid="navigations-subpage-tahapan">
      <OriasPlaygroundCard
        title="01. Tahapan Alur Kerja (Stepper)"
        description="Klik tiap kartu tahapan untuk menguji status selesai (Biru Ice), aktif (gradien prisma Orias), dan belum dimulai."
        testId="nav-stepper-playground"
        padding="lg"
        headerAction={
          <span
            data-testid="demo-stepper-readout"
            className="font-mono text-xs font-semibold text-[#5227CC] tabular-nums"
          >
            Tahap {activeStep} / {WORKFLOW_STEPS.length}
          </span>
        }
        bodyClassName="flex items-center min-h-[160px]"
      >
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3">
          {WORKFLOW_STEPS.map((item) => {
            const current = item.step === activeStep;
            const done = item.step < activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                className={`p-3.5 rounded-[12px] text-left border transition-all cursor-pointer ${
                  current
                    ? 'orias-tab-active text-[#1A1429]'
                    : done
                    ? 'bg-[#E5F4FF] border-[#93D2FF] text-[#0A549E]'
                    : 'bg-white border-[#D4DBE6] text-[#545A6E] hover:border-[#93D2FF]'
                }`}
              >
                <span className="block text-xs font-semibold">{item.title}</span>
                <span className="mt-2.5 block h-1.5 rounded-full bg-[#E9ECF2] overflow-hidden">
                  <span
                    className={`block h-full rounded-full ${
                      current
                        ? 'w-full'
                        : done
                        ? 'w-full bg-[#49A6F2]'
                        : 'w-0'
                    }`}
                    style={
                      current
                        ? { background: 'var(--orias-scrollbar-gradient-x)' }
                        : undefined
                    }
                  />
                </span>
              </button>
            );
          })}
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tahapan
        </h2>
        <CodeBlock tabs={TAHAPAN_CODE_TABS} />
      </section>
    </div>
  );
}
