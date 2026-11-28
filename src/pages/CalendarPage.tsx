import { useMemo, useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  OriasCalendar,
  OriasDatePicker,
  OriasTabs,
  createCalendarDate,
  formatOriasDate,
  formatOriasDateRange,
  getCalendarDaysDifference,
  isSameCalendarDay,
  normalizeCalendarDate,
  type OriasCalendarEvent,
  type OriasDateRange,
} from '@orias/ui';

interface DemoScheduleItem extends OriasCalendarEvent {
  date: Date;
  title: string;
  time: string;
  category: string;
}

const CALENDAR_CODE_TABS = [
  {
    id: 'single',
    label: 'Kalender Tunggal',
    title: 'OriasCalendar.tsx — Pilihan Tanggal Tunggal + Penanda Agenda',
    code: `import { useState } from 'react';
import { OriasCalendar } from '@bayuharlanpriangga/orias-ui';

export function ScheduleCalendar() {
  const [selected, setSelected] = useState<Date | null>(new Date());

  return (
    <OriasCalendar
      mode="single"
      value={selected}
      onChange={setSelected}
      clearable
      events={[
        { date: new Date(), label: 'Rilis v1.2.0', tone: 'amethyst' },
      ]}
    />
  );
}`,
  },
  {
    id: 'range',
    label: 'Rentang Tanggal',
    title: 'OriasCalendar.tsx — Mode Rentang Pita Biru Ice',
    code: `import { useState } from 'react';
import { OriasCalendar, type OriasDateRange } from '@bayuharlanpriangga/orias-ui';

export function AnalyticsRangeCalendar() {
  const [range, setRange] = useState<OriasDateRange>({
    start: new Date(2026, 10, 10),
    end: new Date(2026, 10, 18),
  });

  return (
    <OriasCalendar
      mode="range"
      rangeValue={range}
      onRangeChange={setRange}
      clearable
    />
  );
}`,
  },
  {
    id: 'datepicker',
    label: 'DatePicker Popover',
    title: 'OriasDatePicker.tsx — Input Pemilih Tanggal & Pintasan Dashboard',
    code: `import { useState } from 'react';
import { OriasDatePicker, type OriasDateRange } from '@bayuharlanpriangga/orias-ui';

export function DashboardDateFilters() {
  const [date, setDate] = useState<Date | null>(new Date());
  const [range, setRange] = useState<OriasDateRange>({ start: null, end: null });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <OriasDatePicker
        label="Tanggal Jadwal"
        mode="single"
        value={date}
        onChange={setDate}
      />
      <OriasDatePicker
        label="Periode Laporan"
        mode="range"
        rangeValue={range}
        onRangeChange={setRange}
      />
    </div>
  );
}`,
  },
] as const;

export function CalendarPage() {
  const today = useMemo(() => normalizeCalendarDate(new Date()), []);

  const [calMode, setCalMode] = useState<'single' | 'range'>('single');
  const [weekStart, setWeekStart] = useState<'mon' | 'sun'>('mon');
  const [selectedDate, setSelectedDate] = useState<Date | null>(today);
  const [selectedRange, setSelectedRange] = useState<OriasDateRange>({
    start: createCalendarDate(today.getFullYear(), today.getMonth(), Math.max(1, today.getDate() - 4)),
    end: createCalendarDate(today.getFullYear(), today.getMonth(), Math.min(28, today.getDate() + 2)),
  });

  const [pickerDate, setPickerDate] = useState<Date | null>(today);
  const [pickerRange, setPickerRange] = useState<OriasDateRange>({
    start: createCalendarDate(today.getFullYear(), today.getMonth(), Math.max(1, today.getDate() - 6)),
    end: today,
  });

  // Grounded sample events distributed across distinct dates in the current month
  const demoSchedule = useMemo<DemoScheduleItem[]>(() => {
    const y = today.getFullYear();
    const m = today.getMonth();
    const day = today.getDate();
    const nearbyOffsetA = day <= 24 ? day + 2 : day - 1;
    const nearbyOffsetB = day >= 5 ? day - 3 : day + 4;
    const midMonthDay = day >= 16 ? day - 9 : day + 8;

    return [
      {
        date: createCalendarDate(y, m, day),
        title: 'Sinkronisasi Rilis Orias UI',
        time: '10:00 WIB',
        category: 'Produk',
        tone: 'amethyst',
      },
      {
        date: createCalendarDate(y, m, day),
        title: 'Tinjauan Analitik Mingguan',
        time: '14:30 WIB',
        category: 'Analitik',
        tone: 'ice',
      },
      {
        date: createCalendarDate(y, m, nearbyOffsetA),
        title: 'Audit Aksesibilitas & Kontras',
        time: '11:00 WIB',
        category: 'Desain',
        tone: 'citrine',
      },
      {
        date: createCalendarDate(y, m, nearbyOffsetB),
        title: 'Evaluasi Performa Paket NPM',
        time: '16:00 WIB',
        category: 'Teknis',
        tone: 'deepIce',
      },
      {
        date: createCalendarDate(y, m, midMonthDay),
        title: 'Demo Dashboard Klien',
        time: '09:30 WIB',
        category: 'Presentasi',
        tone: 'amethyst',
      },
    ];
  }, [today]);

  const matchingEvents = useMemo(() => {
    if (calMode === 'single') {
      if (!selectedDate) return [];
      return demoSchedule.filter((ev) => isSameCalendarDay(ev.date, selectedDate));
    }
    if (!selectedRange.start) return [];
    const end = selectedRange.end ?? selectedRange.start;
    const lo = selectedRange.start <= end ? selectedRange.start : end;
    const hi = selectedRange.start <= end ? end : selectedRange.start;
    return demoSchedule.filter((ev) => ev.date >= lo && ev.date <= hi);
  }, [calMode, selectedDate, selectedRange, demoSchedule]);

  const rangeDayCount =
    selectedRange.start && selectedRange.end
      ? getCalendarDaysDifference(selectedRange.start, selectedRange.end)
      : null;

  return (
    <div className="space-y-10">
      {/* 01. Interactive Orias Crystal Calendar */}
      <section className="orias-card-prism overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E9ECF2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1429]">
              01. Kalender Kristal Interaktif (Tunggal &amp; Rentang)
            </h2>
            <p className="text-xs text-[#545A6E] mt-0.5">
              Tanggal aktif bersinar Ungu Royal dengan bintang sitrin di sudutnya, rentang dihubungkan pita Biru Ice, serta klik nama bulan/tahun untuk melompat cepat.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <OriasTabs
              ariaLabel="Mode seleksi kalender"
              value={calMode}
              onChange={(next) => setCalMode(next)}
              size="xs"
              tabs={[
                { id: 'single', label: 'Tanggal Tunggal' },
                { id: 'range', label: 'Rentang Tanggal' },
              ]}
            />
            <OriasTabs
              ariaLabel="Hari awal pekan"
              value={weekStart}
              onChange={(next) => setWeekStart(next)}
              size="xs"
              tabs={[
                { id: 'mon', label: 'Mulai Senin' },
                { id: 'sun', label: 'Mulai Minggu' },
              ]}
            />
          </div>
        </div>

        <div className="p-6 bg-[#F4F5F8] grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 items-start">
          {/* Crystal Calendar */}
          <div className="flex justify-center lg:justify-start">
            <OriasCalendar
              mode={calMode}
              value={selectedDate}
              onChange={setSelectedDate}
              rangeValue={selectedRange}
              onRangeChange={setSelectedRange}
              weekStartsOn={weekStart === 'mon' ? 1 : 0}
              events={demoSchedule}
              clearable
              testId="demo-calendar"
            />
          </div>

          {/* Live Readout & Agenda List (clean single-elevation surface) */}
          <div className="bg-white border border-[#D4DBE6] rounded-[16px] p-5 space-y-4">
            <div className="pb-4 border-b border-[#E9ECF2] flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[#545A6E]">
                  {calMode === 'single' ? 'Tanggal Terpilih' : 'Rentang Terpilih'}
                </p>
                <p
                  data-testid="calendar-selection-readout"
                  className="mt-1 font-display text-lg font-bold text-[#1A1429]"
                >
                  {calMode === 'single'
                    ? selectedDate
                      ? formatOriasDate(selectedDate, 'long')
                      : 'Belum ada tanggal dipilih'
                    : formatOriasDateRange(selectedRange) || 'Pilih tanggal mulai & selesai'}
                </p>
              </div>
              {calMode === 'range' && rangeDayCount !== null && (
                <span className="font-mono text-xs font-semibold text-[#5227CC] tabular-nums">
                  {rangeDayCount} hari
                </span>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1A1429] mb-2">
                Agenda pada Pilihan Ini ({matchingEvents.length})
              </p>

              {matchingEvents.length === 0 ? (
                <p className="text-xs text-[#646B82] py-4">
                  Tidak ada agenda tercatat pada tanggal yang dipilih. Klik tanggal bertitik warna untuk melihat jadwal terkait.
                </p>
              ) : (
                <div className="divide-y divide-[#E9ECF2]">
                  {matchingEvents.map((ev, idx) => (
                    <div
                      key={`${ev.title}-${idx}`}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1A1429] truncate">
                          {ev.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#545A6E] tabular-nums">
                          {ev.category} · {formatOriasDate(ev.date, 'short')}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#0A549E] shrink-0 tabular-nums">
                        {ev.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 02. Floating DatePicker Inputs */}
      <section className="orias-card-prism overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E9ECF2]">
          <h2 className="font-display text-lg font-bold text-[#1A1429]">
            02. Input Pemilih Tanggal (OriasDatePicker)
          </h2>
          <p className="text-xs text-[#545A6E] mt-0.5">
            Pemicu kristal mengambang yang membuka kalender melalui portal aman di atas layar, lengkap dengan pintasan rentang cepat untuk filter dashboard.
          </p>
        </div>

        <div className="p-6 bg-[#F4F5F8] grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="space-y-2">
            <OriasDatePicker
              label="Tanggal Tunggal (Jadwal Rilis)"
              mode="single"
              value={pickerDate}
              onChange={setPickerDate}
              events={demoSchedule}
              testId="demo-single-datepicker"
            />
            <p className="text-xs text-[#545A6E] tabular-nums">
              Nilai aktif: <strong className="text-[#1A1429]">{pickerDate ? formatOriasDate(pickerDate, 'long') : '—'}</strong>
            </p>
          </div>

          <div className="space-y-2">
            <OriasDatePicker
              label="Rentang Tanggal Analitik (dengan Pintasan Cepat)"
              mode="range"
              rangeValue={pickerRange}
              onRangeChange={setPickerRange}
              testId="demo-range-datepicker"
            />
            <p className="text-xs text-[#545A6E] tabular-nums">
              Periode aktif: <strong className="text-[#5227CC]">{formatOriasDateRange(pickerRange) || '—'}</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Cuplikan Kode Kalender
        </h2>
        <CodeBlock tabs={CALENDAR_CODE_TABS} />
      </section>
    </div>
  );
}
