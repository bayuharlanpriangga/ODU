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
        eyebrow="CELESTIAL CHRONO-DIAL · GAYA KHUSUS PEMILIH WAKTU"
        title="01. Jam Dial Astrolabe Interaktif (OriasTimeDial)"
        description="Berbeda dari gaya kotak kalender, pemilih waktu memakai jam dial bundar berjarum bintang Sitrin dengan header fase langit hidup (Fajar, Siang, Senja, Malam). Seret jarum melingkar, klik angka, atau ketik menit presisi langsung."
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

        <div className="bg-white border border-[#D4DBE6] rounded-[18px] p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E9ECF2]">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-[13px] bg-[#F7F9FE] border border-[#E1E8F5] p-3.5 space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase text-[#5227CC]">
                Cincin Ganda 24 Jam
              </p>
              <p className="text-[#545A6E] leading-relaxed">
                Lingkaran luar memilih <strong>01–12</strong> dan lingkaran dalam memilih <strong>13–23 &amp; 00</strong>; setelah dilepas dial otomatis berpindah ke menit.
              </p>
            </div>
            <div className="rounded-[13px] bg-[#FFFDF2] border border-[#F2DF96] p-3.5 space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase text-[#8F6E00]">
                Presisi 1 Menit Astrologi
              </p>
              <p className="text-[#545A6E] leading-relaxed">
                Geser bebas ke 60 titik menit, tekan tombol <strong>−1m / +1m</strong>, atau ketik cepat langsung format <code>JJ:MM</code> untuk jam lahir akurat.
              </p>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Floating OriasTimePicker + Astrology Birth Form Simulation */}
      <OriasPlaygroundCard
        eyebrow="INPUT POPOVER · SIAP UNTUK FORM BIRTH CHART"
        title="02. Input Pemilih Waktu (OriasTimePicker)"
        description="Pemicu waktu beridentitas horologi dengan lencana fase langit hidup & popover portal Celestial Chrono-Dial — ideal dipasangkan berdampingan dengan OriasDatePicker untuk input Tanggal & Jam Lahir."
        testId="time-picker-playground"
        padding="lg"
        bodyClassName="space-y-6"
      >
        {/* Row 1: Birth Chart Date + Time Pair */}
        <div className="rounded-[16px] bg-white border border-[#D4DBE6] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5227CC]">
                SIMULASI FORM BIRTH CHART
              </p>
              <p className="text-sm font-bold text-[#1A1429]">
                Pasangan Input Tanggal Lahir &amp; Jam Lahir
              </p>
            </div>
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
