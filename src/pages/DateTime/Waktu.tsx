import { useMemo, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAstrologyIcon,
  OriasDatePicker,
  OriasPlaygroundCard,
  OriasTabs,
  OriasTimeDial,
  OriasTimePicker,
  formatOriasDate,
  formatOriasTime,
  getCelestialSkyPhase,
  normalizeCalendarDate,
  type OriasTimeFormat,
  type OriasTimeValue,
} from '@orias/ui';

const TIME_CODE_TABS = [
  {
    id: 'picker',
    label: 'TimePicker Popover',
    title: 'BirthTimeInput.tsx — Pemilih Waktu Popover Celestial Chrono-Dial',
    code: `import { useState } from 'react';
import { OriasTimePicker, type OriasTimeValue } from '@bayuharlanpriangga/orias-ui';

export function BirthTimeInput() {
  const [birthTime, setBirthTime] = useState<OriasTimeValue | null>({
    hours: 4,
    minutes: 27,
  });

  return (
    <OriasTimePicker
      label="Jam Lahir (Presisi Menit)"
      value={birthTime}
      onChange={setBirthTime}
      format="24h"
      clearable
    />
  );
}`,
  },
  {
    id: 'dial',
    label: 'Chrono-Dial Inline',
    title: 'CelestialDialCard.tsx — Jam Dial Bundar Interaktif Tanpa Popover',
    code: `import { useState } from 'react';
import { OriasTimeDial, type OriasTimeValue } from '@bayuharlanpriangga/orias-ui';

export function CelestialDialCard() {
  const [time, setTime] = useState<OriasTimeValue>({ hours: 21, minutes: 45 });

  return (
    <OriasTimeDial
      value={time}
      onChange={setTime}
      format="24h"
      showPresets
      showQuickInput
    />
  );
}`,
  },
] as const;

export function Waktu() {
  const today = useMemo(() => normalizeCalendarDate(new Date()), []);

  const [dialFormat, setDialFormat] = useState<OriasTimeFormat>('24h');
  const [dialTime, setDialTime] = useState<OriasTimeValue>({ hours: 21, minutes: 45 });

  const [birthDate, setBirthDate] = useState<Date | null>(today);
  const [birthTime24, setBirthTime24] = useState<OriasTimeValue | null>({ hours: 4, minutes: 27 });
  const [sessionTime12, setSessionTime12] = useState<OriasTimeValue | null>({ hours: 16, minutes: 15 });

  const dialPhase = getCelestialSkyPhase(dialTime.hours);

  return (
    <div className="space-y-10 pb-12" data-testid="datetime-subpage-waktu">
      {/* 01. Standalone Celestial Chrono-Dial */}
      <OriasPlaygroundCard
        title="01. Jam Dial Astrolabe Interaktif (OriasTimeDial)"
        testId="time-dial-playground"
        padding="lg"
        headerAction={
          <OriasTabs<OriasTimeFormat>
            ariaLabel="Format jam dial"
            value={dialFormat}
            onChange={setDialFormat}
            size="xs"
            tabs={[
              { id: '24h', label: 'Format 24 Jam' },
              { id: '12h', label: 'Format 12 Jam (AM/PM)' },
            ]}
          />
        }
        bodyClassName="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 items-start"
      >
        <div className="flex justify-center lg:justify-start">
          <OriasTimeDial
            value={dialTime}
            onChange={setDialTime}
            format={dialFormat}
            testId="demo-time-dial"
          />
        </div>

        <div className="bg-white border border-[#D4DBE6] rounded-[18px] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#545A6E]">Waktu Chrono Terpilih</p>
              <p
                data-testid="time-dial-readout"
                className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1A1429] tabular-nums"
              >
                {formatOriasTime(dialTime, dialFormat)}
              </p>
            </div>

            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-xs font-bold"
              style={{
                backgroundColor: dialPhase.badgeBg,
                borderColor: dialPhase.badgeBorder,
                color: dialPhase.badgeText,
              }}
            >
              <OriasAstrologyIcon
                id={dialPhase.isNight ? 'moon' : 'sun'}
                size={16}
                color={dialPhase.badgeText}
                active
                showSpark={false}
              />
              <span>
                {dialPhase.label} · {dialPhase.subtitle}
              </span>
            </span>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Floating OriasTimePicker + Astrology Birth Form Simulation */}
      <OriasPlaygroundCard
        title="02. Input Pemilih Waktu (OriasTimePicker)"
        testId="time-picker-playground"
        padding="lg"
        bodyClassName="space-y-6"
      >
        {/* Row 1: Birth Chart Date + Time Pair */}
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#1A1429]">
              Pasangan Input Tanggal Lahir &amp; Jam Lahir
            </p>
            <span className="font-mono text-[11px] font-semibold text-[#0A549E] bg-[#EAF6FF] border border-[#93D2FF] px-2.5 py-1 rounded-full">
              {birthDate ? formatOriasDate(birthDate, 'short') : '—'} ·{' '}
              {birthTime24 ? formatOriasTime(birthTime24, '24h') : '—'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <OriasDatePicker
              label="Tanggal Lahir"
              mode="single"
              value={birthDate}
              onChange={setBirthDate}
              testId="demo-birth-date-picker"
            />
            <OriasTimePicker
              label="Jam Lahir (24 Jam)"
              value={birthTime24}
              onChange={setBirthTime24}
              format="24h"
              testId="demo-birth-time-picker"
            />
          </div>
        </div>

        {/* Row 2: 12-Hour AM/PM Mode */}
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <OriasTimePicker
            label="Jadwal Konsultasi (Format 12 Jam AM/PM)"
            value={sessionTime12}
            onChange={setSessionTime12}
            format="12h"
            testId="demo-12h-time-picker"
          />
          <div className="text-xs text-[#545A6E] space-y-1">
            <p className="font-semibold text-[#1A1429]">Mode 12 Jam dengan Sakelar AM/PM</p>
            <p className="leading-relaxed">
              Nilai aktif:{' '}
              <strong className="font-mono text-[#5227CC]">
                {sessionTime12 ? formatOriasTime(sessionTime12, '12h') : 'Belum dipilih'}
              </strong>{' '}
              (nilai mentah 24j:{' '}
              <code className="font-mono text-[#1A1429]">
                {sessionTime12 ? formatOriasTime(sessionTime12, '24h') : '—'}
              </code>
              ).
            </p>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 03. Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Cuplikan Kode Pemilih Waktu
        </h2>
        <CodeBlock tabs={TIME_CODE_TABS} />
      </section>
    </div>
  );
}
