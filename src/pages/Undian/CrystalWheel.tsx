import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasUndian } from '@orias/ui';

const ENTRIES = [
  { id: 'w1', label: 'Ramen Pedas' },
  { id: 'w2', label: 'Sushi Salmon' },
  { id: 'w3', label: 'Nasi Padang' },
  { id: 'w4', label: 'Ayam Geprek' },
  { id: 'w5', label: 'Pizza Keju' },
  { id: 'w6', label: 'Sate Taichan' },
];

const CODE_TABS = [
  {
    id: 'crystal-wheel',
    label: 'Crystal Wheel',
    title: 'OriasUndian — Style Crystal Wheel (Roda Takdir Kristal)',
    code: `import { OriasUndian } from '@bayuharlanpriangga/orias-ui';

export function LunchWheel() {
  return (
    <OriasUndian
      variant="crystal-wheel"
      initialEntries={[
        { id: '1', label: 'Ramen Pedas' },
        { id: '2', label: 'Sushi Salmon' },
        { id: '3', label: 'Nasi Padang' },
        { id: '4', label: 'Pizza Keju' },
      ]}
      onSelectWinner={(winner) => console.log('Terpilih:', winner.label)}
    />
  );
}`,
  },
] as const;

export function CrystalWheel() {
  return (
    <div className="space-y-10" data-testid="undian-subpage-crystal-wheel">
      <OriasPlaygroundCard
        title="01. Crystal Wheel (Roda Takdir Kristal)"
        description="Roda undian berbingkai astrolabe bercahaya dengan fisika putaran nyata, pasak permata di tiap batas irisan, jarum bintang Citrine yang memantul setiap melewati pasak, serta ledakan konfeti bintang."
        testId="undian-crystal-wheel-playground"
      >
        <OriasUndian
          variant="crystal-wheel"
          initialEntries={ENTRIES}
          testId="demo-spinner-crystal-wheel"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Crystal Wheel
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
