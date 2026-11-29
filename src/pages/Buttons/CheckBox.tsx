import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasCheckbox,
  OriasCheckboxGroup,
  OriasPlaygroundCard,
  OriasTabs,
} from '@orias/ui';

type SurfaceBackdrop = 'silver' | 'ice' | 'ink';
type ModuleChoice = 'tarot' | 'astrology' | 'tzolkin';
type NotifyChoice = 'email' | 'push' | 'digest';

const CHECKBOX_CODE_TABS = [
  {
    id: 'style',
    label: 'Style CheckBox',
    title: 'OriasCheckbox.css — Kotak Kristal Kenyal & Status Tercentang',
    code: `/* Kotak CheckBox Kristal Orias (Seragam dengan OriasTable) */
.orias-table-checkbox {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  border: 1.5px solid #C6D3E8;
  background: #FFFFFF;
  transition:
    transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1),
    background-color 160ms ease,
    border-color 160ms ease;
}

.orias-table-checkbox-checked {
  border-color: #5227CC;
  background: linear-gradient(145deg, #6B42E8 0%, #5227CC 100%);
  box-shadow:
    0 2px 0 0 #31128A,
    0 4px 10px -4px rgba(82, 39, 204, 0.52);
}`,
  },
  {
    id: 'single',
    label: 'Komponen CheckBox',
    title: 'ExampleCheckbox.tsx — Pemakaian OriasCheckbox & Indeterminate',
    code: `import { useState } from 'react';
import { OriasCheckbox } from '@bayuharlanpriangga/orias-ui';

export function ExampleCheckbox() {
  const [checked, setChecked] = useState(true);

  return (
    <OriasCheckbox
      checked={checked}
      onChange={setChecked}
      label="Aktifkan sinkronisasi otomatis"
      description="Menjaga seluruh token & preferensi tetap selaras."
    />
  );
}`,
  },
  {
    id: 'group',
    label: 'CheckBox Group',
    title: 'ExampleCheckboxGroup.tsx — Multi-Pilih Gaya Kartu Kristal',
    code: `import { useState } from 'react';
import { OriasCheckboxGroup } from '@bayuharlanpriangga/orias-ui';

export function ModuleSelector() {
  const [selected, setSelected] = useState<string[]>(['tarot', 'astrology']);

  return (
    <OriasCheckboxGroup
      legend="Pilih Modul Ekosistem"
      variant="card"
      columns={3}
      values={selected}
      onChange={setSelected}
      options={[
        { value: 'tarot', label: 'Tarot Arcana', description: '78 kartu 3D flip' },
        { value: 'astrology', label: 'Birth Chart', description: 'Roda 12 zodiak & aspek' },
        { value: 'tzolkin', label: 'Tzolk’in', description: '20 Nawal & 5 Castle' },
      ]}
    />
  );
}`,
  },
] as const;

const ALL_NOTIFY: readonly NotifyChoice[] = ['email', 'push', 'digest'];

export function CheckBox() {
  const [backdrop, setBackdrop] = useState<SurfaceBackdrop>('silver');
  const [selectedModules, setSelectedModules] = useState<ModuleChoice[]>(['tarot', 'astrology']);
  const [notifyItems, setNotifyItems] = useState<NotifyChoice[]>(['email', 'digest']);
  const [clickCount, setClickCount] = useState(0);

  const isInk = backdrop === 'ink';
  const labelToneClass = isInk ? 'text-[#D4DBE6]' : 'text-[#545A6E]';
  const dividerToneClass = isInk ? 'border-white/15' : 'border-[#D4DBE6]/80';

  const allNotifyChecked = ALL_NOTIFY.every((item) => notifyItems.includes(item));
  const someNotifyChecked = !allNotifyChecked && notifyItems.length > 0;

  const handleToggleAllNotify = () => {
    setClickCount((c) => c + 1);
    setNotifyItems(allNotifyChecked ? [] : [...ALL_NOTIFY]);
  };

  const handleToggleNotify = (id: NotifyChoice) => {
    setClickCount((c) => c + 1);
    setNotifyItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-10 pb-12" data-testid="buttons-subpage-checkbox">
      <OriasPlaygroundCard
        title="01. Ruang Uji CheckBox Kristal (Inline, Indeterminate & Kartu)"
        description="Memakai gaya checkbox kristal yang sama persis dengan OriasTable — dilengkapi animasi membal saat dicentang, state indeterminate (pilih sebagian), dan varian kartu multi-pilih."
        stageTone={backdrop}
        padding="lg"
        testId="buttons-checkbox-playground"
        headerAction={
          <OriasTabs
            ariaLabel="Uji latar permukaan checkbox"
            value={backdrop}
            onChange={(next) => setBackdrop(next)}
            size="xs"
            tabs={[
              { id: 'silver', label: 'Kanvas Perak' },
              { id: 'ice', label: 'Embun Biru Ice' },
              { id: 'ink', label: 'Tinta Ungu' },
            ]}
          />
        }
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              Satu gaya checkbox konsisten untuk formulir, daftar filter, maupun seleksi baris di OriasTable.
            </span>
            <span
              data-testid="checkbox-click-counter"
              className="font-mono font-semibold text-[#5227CC] tabular-nums"
            >
              Total klik: {clickCount}
            </span>
          </div>
        }
      >
        <div className="space-y-7">
          {/* 1. Indeterminate Parent + Inline Child Checkboxes */}
          <div className="space-y-3">
            <p className={`font-mono text-[11px] font-bold uppercase tracking-wider ${labelToneClass}`}>
              A. Varian Inline &amp; Status Indeterminate (Pilih Sebagian)
            </p>
            <div className="rounded-[16px] bg-white/95 border border-[#D4DBE6] p-5 space-y-3.5 max-w-lg">
              <OriasCheckbox
                checked={allNotifyChecked}
                indeterminate={someNotifyChecked}
                onChange={handleToggleAllNotify}
                size="md"
                label="Pilih Semua Kanal Notifikasi"
                description={
                  allNotifyChecked
                    ? 'Seluruh kanal aktif'
                    : someNotifyChecked
                    ? `${notifyItems.length} dari ${ALL_NOTIFY.length} kanal aktif (Indeterminate)`
                    : 'Belum ada kanal dipilih'
                }
                testId="demo-checkbox-select-all"
              />

              <div className="pl-7 pt-2 border-t border-[#EAEFF8] space-y-2.5">
                <OriasCheckbox
                  checked={notifyItems.includes('email')}
                  onChange={() => handleToggleNotify('email')}
                  label="Ringkasan Email Harian"
                  testId="demo-checkbox-email"
                />
                <OriasCheckbox
                  checked={notifyItems.includes('push')}
                  onChange={() => handleToggleNotify('push')}
                  label="Notifikasi Transit Planet Langsung"
                  testId="demo-checkbox-push"
                />
                <OriasCheckbox
                  checked={notifyItems.includes('digest')}
                  onChange={() => handleToggleNotify('digest')}
                  label="Pengingat Kin Tzolk'in Pagi"
                  testId="demo-checkbox-digest"
                />
              </div>
            </div>
          </div>

          {/* 2. Card Checkbox Group */}
          <div className={`pt-6 border-t ${dividerToneClass} space-y-3`}>
            <p className={`font-mono text-[11px] font-bold uppercase tracking-wider ${labelToneClass}`}>
              B. Grup CheckBox Kartu (OriasCheckboxGroup · variant=&quot;card&quot;)
            </p>
            <OriasCheckboxGroup<ModuleChoice>
              variant="card"
              columns={3}
              size="md"
              values={selectedModules}
              onChange={(next) => {
                setClickCount((c) => c + 1);
                setSelectedModules(next);
              }}
              testId="demo-checkbox-card-group"
              options={[
                {
                  value: 'tarot',
                  label: 'Tarot Arcana',
                  description: 'Dek 78 kartu 3D flip dengan makna tegak & terbalik.',
                },
                {
                  value: 'astrology',
                  label: 'Birth Chart',
                  description: 'Roda 12 zodiak berwarna elemen, rumah, & jaring aspek.',
                },
                {
                  value: 'tzolkin',
                  label: 'Tzolk’in Matrix',
                  description: '20 Solar Seals Nawal & 5 Istana Warna siklus 260 Kin.',
                },
              ]}
            />
          </div>

          {/* 3. Sizes & Disabled States */}
          <div className={`pt-6 border-t ${dividerToneClass} space-y-3`}>
            <p className={`font-mono text-[11px] font-bold uppercase tracking-wider ${labelToneClass}`}>
              C. Ukuran (sm 18px / md 20px) &amp; Keadaan Nonaktif
            </p>
            <div className="rounded-[15px] bg-white/95 border border-[#D4DBE6] p-4 flex flex-wrap items-center gap-6">
              <OriasCheckbox defaultChecked size="sm" label="Ukuran sm (18px · Tabel)" />
              <OriasCheckbox defaultChecked size="md" label="Ukuran md (20px · Form)" />
              <OriasCheckbox disabled label="Nonaktif (Kosong)" />
              <OriasCheckbox disabled checked label="Nonaktif (Tercentang)" />
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          02. Spesifikasi Kode OriasCheckbox
        </h2>
        <CodeBlock tabs={CHECKBOX_CODE_TABS} />
      </section>
    </div>
  );
}
