import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasBanner,
  OriasButton,
  OriasPersonalityTest,
  OriasPlaygroundCard,
  OriasSoulRevealTransition,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'personality-arena',
    label: 'OriasPersonalityTest',
    title: 'OriasPersonalityTest — Input Soal + Transisi Selesai 60fps',
    code: `import { OriasPersonalityTest } from '@bayuharlanpriangga/orias-ui';

export function MbtiTestPage() {
  return (
    <OriasPersonalityTest
      answerStyle="crystal-scale" // 'crystal-scale' | 'astral-compass' | 'elixir-meter'
      allowStyleSwitch
      autoAdvance
      revealDurationMs={2250}
      onComplete={(result) => {
        // Setelah transisi selesai, arahkan ke halaman hasil buatanmu sendiri
        navigate('/hasil/' + result.typeCode, { state: result });
      }}
    />
  );
}`,
  },
  {
    id: 'personality-standalone',
    label: 'Input & Transisi Terpisah',
    title: 'Gunakan OriasPersonalityAnswerControl & OriasSoulRevealTransition Secara Terpisah',
    code: `import {
  OriasPersonalityAnswerControl,
  OriasSoulRevealTransition,
} from '@bayuharlanpriangga/orias-ui';

// 1. Pakai hanya kontrol input uniknya di form tes buatanmu:
<OriasPersonalityAnswerControl
  styleVariant="elixir-meter" // 'crystal-scale' | 'astral-compass' | 'elixir-meter'
  value={answer}
  onChange={setAnswer}
/>

// 2. Tampilkan transisi 60fps saat pengguna menyelesaikan tes:
<OriasSoulRevealTransition
  durationMs={2250}
  onFinished={() => navigate('/hasil')}
/>`,
  },
] as const;

export function TesKepribadian() {
  const [lastCompletedCode, setLastCompletedCode] = useState<string | null>(null);
  const [previewingTransition, setPreviewingTransition] = useState(false);

  return (
    <div
      className="max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-10 pt-6 lg:pt-8 pb-10 space-y-10"
      data-testid="template-subpage-tes-kepribadian"
    >
      <OriasPlaygroundCard
        title="01. Gaya Input Tes Kepribadian (OriasPersonalityTest)"
        description="Fokus pada arena input soal tes dengan 3 mekanik unik (Neraca Kristal, Kompas Astral, Ramuan Sihir) yang dipilih lewat OriasDropDown, dipadukan dengan OriasProgress dan transisi 60fps saat tes selesai sebelum diteruskan ke halaman hasil aplikasimu."
        testId="template-tes-kepribadian-playground"
      >
        <div className="space-y-4">
          {lastCompletedCode && (
            <OriasBanner
              tone="success"
              title="Transisi Selesai — Siap Arahkan ke Halaman Hasil"
              message={`Callback onComplete terpanggil dengan kode tipe ${lastCompletedCode}. Di aplikasimu, gunakan callback ini untuk redirect ke halaman hasil buatanmu sendiri.`}
              onDismiss={() => setLastCompletedCode(null)}
            />
          )}

          <OriasPersonalityTest
            allowStyleSwitch
            autoAdvance
            onComplete={(res) => setLastCompletedCode(res.typeCode)}
            testId="demo-personality-test"
          />
        </div>
      </OriasPlaygroundCard>

      <OriasPlaygroundCard
        title="02. Transisi Saat Tes Selesai (OriasSoulRevealTransition)"
        description="Animasi kanvas 60fps mandiri yang diputar tepat ketika semua soal selesai dijawab sebelum membuka halaman hasil buatanmu."
        testId="template-tes-kepribadian-transition-playground"
      >
        <div className="rounded-[24px] border border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8FF] to-[#F1F7FF] p-6 sm:p-8 flex flex-col items-center justify-center min-h-[260px]">
          {previewingTransition ? (
            <OriasSoulRevealTransition
              durationMs={2250}
              onFinished={() => setPreviewingTransition(false)}
              testId="demo-standalone-reveal"
            />
          ) : (
            <div className="text-center space-y-4 max-w-md">
              <p className="font-display text-base font-bold text-[#1A1429]">
                Pratinjau Transisi Penutup Tes
              </p>
              <p className="text-xs sm:text-sm text-[#545A6E]">
                Empat orb energi dimensi berputar menyatu ke inti kristal lalu mekar menjadi ledakan cahaya sebelum memanggil <code className="font-mono text-[#5227CC]">onFinished()</code>.
              </p>
              <OriasButton
                variant="primary"
                size="md"
                iconId="play"
                onClick={() => setPreviewingTransition(true)}
                data-testid="preview-transition-btn"
              >
                <span>Putar Transisi Selesai</span>
              </OriasButton>
            </div>
          )}
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Komponen Tes Kepribadian
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
