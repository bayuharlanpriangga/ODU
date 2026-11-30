import { CodeBlock } from '../../components/CodeBlock';
import { OriasPlaygroundCard, OriasUndian } from '@orias/ui';

const ENTRIES = [
  { id: 'v1', label: 'Doorprize #01' },
  { id: 'v2', label: 'Doorprize #02' },
  { id: 'v3', label: 'Doorprize #03' },
  { id: 'v4', label: 'Doorprize #04' },
  { id: 'v5', label: 'Doorprize #05' },
  { id: 'v6', label: 'Grand Prize ✦' },
];

const CODE_TABS = [
  {
    id: 'crystal-vortex-draw',
    label: 'Crystal Vortex Draw',
    title: 'OriasUndian — Style Crystal Vortex Draw (Pusaran Gravitasi 60fps)',
    code: `import { OriasUndian } from '@bayuharlanpriangga/orias-ui';

export function VortexLottery() {
  return (
    <OriasUndian
      variant="crystal-vortex-draw"
      durationMs={4500}
      initialEntries={[
        { id: '1', label: 'Doorprize #01' },
        { id: '2', label: 'Doorprize #02' },
        { id: '3', label: 'Grand Prize ✦' },
      ]}
    />
  );
}`,
  },
] as const;

export function CrystalVortexDraw() {
  return (
    <div className="space-y-10" data-testid="undian-subpage-crystal-vortex-draw">
      <OriasPlaygroundCard
        title="01. Crystal Vortex Draw (Pusaran Gravitasi Nebula 60fps)"
        description="Tiga pita spiral logaritmik bercahaya, 74 partikel komet stardust, dan bola kristal peserta mengorbit fleksibel dalam ruang 3D yang bergelombang, tertarik masuk ke singularitas gravitasi sebelum memancarkan supernova pemenang!"
        testId="undian-crystal-vortex-draw-playground"
      >
        <OriasUndian
          variant="crystal-vortex-draw"
          initialEntries={ENTRIES}
          testId="demo-spinner-crystal-vortex-draw"
        />
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Crystal Vortex Draw
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
