import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasUndian } from '@orias/ui';

const ENTRIES = [
  { id: 'r1', label: 'Tim Amethyst' },
  { id: 'r2', label: 'Tim Biru Ice' },
  { id: 'r3', label: 'Tim Citrine' },
  { id: 'r4', label: 'Tim Komet' },
  { id: 'r5', label: 'Tim Prisma' },
  { id: 'r6', label: 'Tim Astral' },
];

const CODE_TABS = [
  {
    id: 'lucky-reel',
    label: 'Lucky Reel',
    title: 'OriasUndian — Style Lucky Reel (Gulungan Slot Kristal)',
    code: `import { OriasUndian } from '@bayuharlanpriangga/orias-ui';

export function TeamLuckyReel() {
  return (
    <OriasUndian
      variant="lucky-reel"
      initialEntries={[
        { id: '1', label: 'Tim Amethyst' },
        { id: '2', label: 'Tim Biru Ice' },
        { id: '3', label: 'Tim Citrine' },
      ]}
    />
  );
}`,
  },
] as const;

export function LuckyReel() {
  return (
    <div className="space-y-10" data-testid="undian-subpage-lucky-reel">
      <OriasPlaygroundCard
        title="01. Lucky Reel (Gulungan Slot Prisma)"
        description="Gulungan slot kristal bercahaya dengan lampu indikator berdenyut, garis laser Citrine di tengah, dan pengereman elastis dramatis tepat pada pemenang."
        testId="undian-lucky-reel-playground"
      >
        <OriasUndian
          variant="lucky-reel"
          initialEntries={ENTRIES}
          testId="demo-spinner-lucky-reel"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Lucky Reel
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
