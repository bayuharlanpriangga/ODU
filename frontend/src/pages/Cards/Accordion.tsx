import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAccordion,
  OriasPlaygroundCard,
  type OriasAccordionEntry,
} from '@orias/ui';

const FAQ_ITEMS: readonly OriasAccordionEntry[] = [
  {
    id: 'faq-1',
    title: 'Apa yang membedakan OriasAccordion dari panel lipat biasa?',
    subtitle: 'Tepi gradien 4 warna, plinth 3D taktil, dan orb segel bintang',
    content: (
      <p>
        <strong>OriasAccordion</strong> memakai bingkai gradien 4 warna Orias, bayangan dasar 3D
        kenyal, medali nomor kristal di kiri, orb segel bintang berputar elastis di kanan, serta
        garis pemisah konstelasi saat konten terbuka.
      </p>
    ),
  },
  {
    id: 'faq-2',
    title: 'Kapan memakai OriasAccordion vs OriasAccordionItem?',
    subtitle: 'Grup daftar terkoordinasi vs panel lipat tunggal',
    content: (
      <p>
        Gunakan <strong>OriasAccordion</strong> untuk daftar berurutan seperti FAQ atau silabus
        (mendukung mode satu terbuka atau <code>allowMultiple</code>). Gunakan{' '}
        <strong>OriasAccordionItem</strong> untuk panel tunggal seperti daftar referensi atau
        pendalaman materi di dalam artikel panjang.
      </p>
    ),
  },
  {
    id: 'faq-3',
    title: 'Bagaimana animasi pembukaan dan aksesibilitasnya?',
    subtitle: 'Transisi CSS grid-row 60fps dengan dukungan keyboard & ARIA',
    content: (
      <p>
        Animasi pembukaan memakai <code>grid-template-rows: 0fr → 1fr</code> sehingga mulus tanpa
        mengukur tinggi DOM, lengkap dengan <code>aria-expanded</code>, <code>role="region"</code>,
        dan dukungan <code>prefers-reduced-motion</code>.
      </p>
    ),
  },
];

const ACCORDION_CODE_TABS = [
  {
    id: 'group',
    label: 'Grup Accordion',
    title: 'OriasAccordion.tsx — Grup Panel Lipat Kristal Orias',
    code: `import { OriasAccordion } from '@bayuharlanpriangga/orias-ui';

<OriasAccordion
  tone="prism"
  allowMultiple={false}
  items={[
    {
      id: 'bab-1',
      title: 'Apa itu Fungsi Kognitif?',
      subtitle: 'Pengantar singkat delapan pola mental Jungian',
      content: <p>Penjelasan panjang yang tersimpan rapi...</p>,
    },
    {
      id: 'bab-2',
      title: 'Cara Membaca Peta Tipologi',
      content: <p>Gunakan sebagai kompas refleksi tim...</p>,
    },
  ]}
/>`,
  },
  {
    id: 'single',
    label: 'Panel Tunggal',
    title: 'OriasAccordionItem.tsx — Panel Lipat Tunggal',
    code: `import { OriasAccordionItem } from '@bayuharlanpriangga/orias-ui';

<OriasAccordionItem
  title="Referensi & Daftar Pustaka"
  subtitle="Sumber primer dan rujukan akademik"
  emblem="§"
  tone="prism"
>
  <ol className="space-y-2 text-sm">
    <li>[1] Jung, C. G. (1921). Psychologische Typen.</li>
    <li>[2] Kahneman, D. (2011). Thinking, Fast and Slow.</li>
  </ol>
</OriasAccordionItem>`,
  },
] as const;

export function Accordion() {
  const [allowMultiple, setAllowMultiple] = useState(false);

  return (
    <div className="space-y-10" data-testid="cards-subpage-accordion">
      <OriasPlaygroundCard
        title="01. Accordion"
        padding="lg"
        testId="cards-accordion-playground"
        headerAction={
          <button
            type="button"
            onClick={() => setAllowMultiple((v) => !v)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              allowMultiple
                ? 'bg-[#FFD426] text-[#1A1429] shadow-xs'
                : 'bg-[#F4F6FB] text-[#545A6E] hover:text-[#1A1429]'
            }`}
          >
            Buka Banyak: {allowMultiple ? 'Aktif' : 'Off'}
          </button>
        }
      >
        <OriasAccordion
          items={FAQ_ITEMS}
          allowMultiple={allowMultiple}
          defaultOpenIds={['faq-1']}
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Accordion
        </h2>
        <CodeBlock tabs={ACCORDION_CODE_TABS} />
      </section>
    </div>
  );
}
