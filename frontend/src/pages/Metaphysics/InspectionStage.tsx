import { useState, type ReactNode } from 'react';
import {
  OriasButton,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
  useOriasInterpretation,
  type OriasInterpretationItem,
  type OriasInterpretationTone,
  type OriasMetaphysicsSystem,
} from '@orias/ui';

export interface MetaphysicsInspectionCardEntry {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  preview: ReactNode;
  item: OriasInterpretationItem;
}

interface InnerStageProps {
  sectionTitle: string;
  testIdPrefix: string;
  entries: readonly MetaphysicsInspectionCardEntry[];
  gridClassName?: string;
}

function InnerInspectionStage({
  sectionTitle,
  testIdPrefix,
  entries,
  gridClassName = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
}: InnerStageProps) {
  const { inspecting, toggleInspect, getTargetProps } = useOriasInterpretation();

  return (
    <OriasPlaygroundCard
      title={sectionTitle}
      testId={`${testIdPrefix}-playground`}
      padding="lg"
      overflowVisible
      headerAction={
        <div className="flex items-center gap-3">
          <OriasButton
            variant={inspecting ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleInspect}
            className="!h-8 !px-3"
          >
            <span>{inspecting ? 'Sihir Aktif' : 'Aktifkan Sihir'}</span>
          </OriasButton>
          <OriasInterpretationButton size={52} />
        </div>
      }
      footer={
        inspecting
          ? 'Mode Inspeksi Aktif — arahkan kursor untuk mengunci energi, lalu klik kartu mana saja untuk menyambar & membuka modal interpretasi. Klik di luar modal atau tekan Esc untuk menutup.'
          : 'Aktifkan Bola Kristal terlebih dahulu — modal interpretasi hanya dapat dibuka saat Mode Inspeksi Sihir sedang aktif.'
      }
    >
      <div className={`grid ${gridClassName} gap-3.5 w-full`}>
        {entries.map((entry) => {
          const targetProps = getTargetProps(entry.item);
          return (
            <div
              key={entry.id}
              {...targetProps}
              data-testid={`${testIdPrefix}-target-${entry.id}`}
              className={`group relative flex flex-col gap-3 rounded-[18px] border p-4 text-left transition-all duration-200 ${
                inspecting
                  ? 'cursor-pointer border-[#BFA8FA] bg-white/95 shadow-[0_6px_22px_-10px_rgba(124,90,240,0.45)] hover:-translate-y-0.5 hover:border-[#7C5AF0]'
                  : 'cursor-default border-[#DCE5F5] bg-white/90 shadow-[0_2.5px_0_rgba(212,219,230,0.55)] opacity-90'
              }`}
            >
              <div className="flex items-start justify-between gap-2.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#E6ECFA] bg-[#F8FAFF] transition-transform duration-200 ${
                    inspecting ? 'group-hover:scale-105' : ''
                  }`}
                >
                  {entry.preview}
                </div>
                <span className="rounded-full border border-[#E2D9FA] bg-[#F6F3FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#5227CC]">
                  {entry.badge}
                </span>
              </div>

              <div className="min-w-0 space-y-0.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] truncate">
                  {entry.eyebrow}
                </p>
                <p
                  className={`font-display text-sm font-extrabold text-[#1A1429] truncate ${
                    inspecting ? 'group-hover:text-[#5227CC] transition-colors' : ''
                  }`}
                >
                  {entry.title}
                </p>
                <p className="text-xs text-[#545A6E] line-clamp-2 leading-relaxed">
                  {entry.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </OriasPlaygroundCard>
  );
}

export interface MetaphysicsInspectionStageProps {
  system: OriasMetaphysicsSystem;
  auraTone: OriasInterpretationTone;
  sectionTitle: string;
  testIdPrefix: string;
  entries: readonly MetaphysicsInspectionCardEntry[];
  gridClassName?: string;
}

export function MetaphysicsInspectionStage({
  system,
  auraTone,
  sectionTitle,
  testIdPrefix,
  entries,
  gridClassName,
}: MetaphysicsInspectionStageProps) {
  const [inspecting, setInspecting] = useState(false);

  return (
    <OriasInterpretationProvider
      system={system}
      auraTone={auraTone}
      items={entries.map((e) => e.item)}
      allowDirectOpen={false}
      inspecting={inspecting}
      onInspectingChange={setInspecting}
    >
      <InnerInspectionStage
        sectionTitle={sectionTitle}
        testIdPrefix={testIdPrefix}
        entries={entries}
        gridClassName={gridClassName}
      />
    </OriasInterpretationProvider>
  );
}
