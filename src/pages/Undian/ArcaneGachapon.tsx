import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasUndian } from '@orias/ui';

const ENTRIES = [
  { id: 'g1', label: 'Voucher Kopi' },
  { id: 'g2', label: 'Libur 1 Hari' },
  { id: 'g3', label: 'Es Krim Matcha' },
  { id: 'g4', label: 'Hadiah Misteri' },
  { id: 'g5', label: 'Bonus Poin 2x' },
  { id: 'g6', label: 'Traktir Tim' },
];

const CODE_TABS = [
  {
    id: 'arcane-gachapon',
    label: 'Arcane Gachapon',
    title: 'OriasUndian — Style Arcane Gachapon (Mesin Kapsul Kristal)',
    code: `import { OriasUndian } from '@bayuharlanpriangga/orias-ui';

export function PrizeGachapon() {
  return (
    <OriasUndian
      variant="arcane-gachapon"
      initialEntries={[
        { id: '1', label: 'Voucher Kopi' },
        { id: '2', label: 'Hadiah Misteri' },
        { id: '3', label: 'Bonus Poin 2x' },
      ]}
    />
  );
}`,
  },
] as const;

export function ArcaneGachapon() {
  return (
    <div className="space-y-10" data-testid="undian-subpage-arcane-gachapon">
      <OriasPlaygroundCard
        title="01. Arcane Gachapon (Mesin Kapsul Sihir)"
        description="Putar tuas bintang emas untuk mengocok kapsul 4 warna secara kacau di dalam kubah kaca kristal — lalu lihat 1 kapsul jatuh keluar dan terbelah dua memancarkan sinar pemenang!"
        testId="undian-arcane-gachapon-playground"
      >
        <OriasUndian
          variant="arcane-gachapon"
          initialEntries={ENTRIES}
          testId="demo-spinner-arcane-gachapon"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Arcane Gachapon
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
