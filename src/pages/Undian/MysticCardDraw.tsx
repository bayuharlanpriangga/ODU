import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasUndian } from '@orias/ui';

const ENTRIES = [
  { id: 'c1', label: '0 · The Fool (Awal Baru)' },
  { id: 'c2', label: 'I · The Magician (Kreasi)' },
  { id: 'c3', label: 'II · High Priestess (Intuisi)' },
  { id: 'c4', label: 'X · Wheel of Fortune (Takdir)' },
  { id: 'c5', label: 'XVII · The Star (Harapan)' },
  { id: 'c6', label: 'XVIII · The Moon (Misteri)' },
  { id: 'c7', label: 'XIX · The Sun (Kejayaan)' },
];

const CODE_TABS = [
  {
    id: 'mystic-card-draw',
    label: 'Mystic Card Draw (Tarot & Gacha)',
    title: 'OriasUndian — Style Mystic Card Draw (1–5 Kartu + Step Pilih & Buka)',
    code: `import { OriasUndian } from '@bayuharlanpriangga/orias-ui';

export function TarotAndGachaDraw() {
  return (
    <OriasUndian
      variant="mystic-card-draw"
      drawCount={3}
      durationMs={3000}
      onSelectWinners={(cards) => console.log('Kartu terungkap:', cards)}
      initialEntries={[
        { id: '1', label: '0 · The Fool (Awal Baru)' },
        { id: '2', label: 'I · The Magician (Kreasi)' },
        { id: '3', label: 'XVII · The Star (Harapan)' },
        { id: '4', label: 'XVIII · The Moon (Misteri)' },
        { id: '5', label: 'XIX · The Sun (Kejayaan)' },
      ]}
    />
  );
}`,
  },
] as const;

export function MysticCardDraw() {
  return (
    <div className="space-y-10" data-testid="undian-subpage-mystic-card-draw">
      <OriasPlaygroundCard
        title="01. Mystic Card Draw (Ritual Tarot & Gacha 1–5 Kartu)"
        description="Pilih jumlah penarikan 1 hingga 5 kartu dan atur durasi kocoknya. Kartu menari dalam lintasan orbit mistis bertabur energi bintang, lalu masuk ke step memilih kartu dari kipas tertutup dan step mengetuk kartu untuk membaliknya dalam 3D!"
        testId="undian-mystic-card-draw-playground"
      >
        <OriasUndian
          variant="mystic-card-draw"
          drawCount={3}
          initialEntries={ENTRIES}
          testId="demo-spinner-mystic-card-draw"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Mystic Card Draw
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
