import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasUndian } from '@orias/ui';

const ENTRIES = [
  { id: 'o1', label: 'Kerja dari Kafe' },
  { id: 'o2', label: 'Kerja dari Rumah' },
  { id: 'o3', label: 'Olahraga Sore' },
  { id: 'o4', label: 'Nonton Film' },
  { id: 'o5', label: 'Baca Buku' },
  { id: 'o6', label: 'Main Game' },
];

const CODE_TABS = [
  {
    id: 'oracle-coin-cube',
    label: 'Oracle Coin & Cube',
    title: 'OriasUndian — Style Oracle Coin & Cube (Koin & Dadu 3D)',
    code: `import { OriasUndian } from '@bayuharlanpriangga/orias-ui';

export function QuickDecisionOracle() {
  return (
    <OriasUndian
      variant="oracle-coin-cube"
      initialEntries={[
        { id: '1', label: 'Kerja dari Kafe' },
        { id: '2', label: 'Kerja dari Rumah' },
        { id: '3', label: 'Olahraga Sore' },
        { id: '4', label: 'Nonton Film' },
        { id: '5', label: 'Baca Buku' },
        { id: '6', label: 'Main Game' },
      ]}
    />
  );
}`,
  },
] as const;

export function OracleCoinCube() {
  return (
    <div className="space-y-10" data-testid="undian-subpage-oracle-coin-cube">
      <OriasPlaygroundCard
        title="01. Oracle Coin & Cube (Dadu Kristal & Koin 3D)"
        description="Pengambil keputusan kilat dalam 2 mode 3D nyata: Dadu Kristal 6-sisi (`preserve-3d`) yang berguling ke sisi pemenang, atau Koin Takdir Emas yang melambung tinggi di udara!"
        testId="undian-oracle-coin-cube-playground"
      >
        <OriasUndian
          variant="oracle-coin-cube"
          initialEntries={ENTRIES}
          testId="demo-spinner-oracle-coin-cube"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Oracle Coin &amp; Cube
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
