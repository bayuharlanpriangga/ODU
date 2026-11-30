import { useState } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';
import {
  ORIAS_TYPING_SOUND_CATALOG,
  OriasButton,
  OriasPlaygroundCard,
  OriasTypingEffect,
  useOriasExperience,
  type OriasTypingSoundStyle,
} from '@orias/ui';

const CODE_TABS = [
  {
    id: 'sparkle-caret',
    label: 'Sparkle Caret',
    title: 'OriasTypingEffect — Style Sparkle Caret + Suara Pengetikan',
    code: `import { OriasTypingEffect } from '@bayuharlanpriangga/orias-ui';

export function AppWithSparkleTyping() {
  return (
    <OriasTypingEffect
      variant="sparkle-caret"
      sound="crystal-keys"
      soundVolume={0.4}
    />
  );
}`,
  },
] as const;

export function SparkleCaret() {
  const [sound, setSound] = useState<OriasTypingSoundStyle>('crystal-keys');
  const [text, setText] = useState('');
  const [notes, setNotes] = useState('');
  const [keys, setKeys] = useState(0);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.typingEffect === 'sparkle-caret';

  return (
    <div className="space-y-10" data-testid="efek-ketik-sparkle-caret">
      <OriasPlaygroundCard
        title="01. Sparkle Caret (Percikan Bintang di Posisi Kursor Ketik)"
        description="Setiap tombol yang ditekan memancarkan bintang kristal 4-sudut tepat di posisi karakter baru pada input maupun textarea, ditemani suara tuts kristal opsional!"
        testId="efek-ketik-sparkle-caret-playground"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#545A6E] mr-1">
                Suara Ketik:
              </span>
              <button
                type="button"
                onClick={() => setSound('none')}
                className={`px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${
                  sound === 'none' ? 'bg-[#1A1429] text-white' : 'bg-[#F4F6FB] text-[#545A6E]'
                }`}
              >
                Bisu
              </button>
              {ORIAS_TYPING_SOUND_CATALOG.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSound(s.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer ${
                    sound === s.id ? 'bg-[#FFD426] text-[#1A1429]' : 'bg-[#F4F6FB] text-[#545A6E]'
                  }`}
                >
                  {s.glyph} {s.name}
                </button>
              ))}
            </div>

            {exp && (
              <OriasButton
                variant={isGlobalActive ? 'citrine' : 'primary'}
                size="sm"
                iconId="spark-prism"
                onClick={() => {
                  exp.setTypingSound(isGlobalActive ? 'none' : sound);
                  exp.setTypingEffect(isGlobalActive ? 'none' : 'sparkle-caret');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasTypingEffect
            scope="container"
            variant="sparkle-caret"
            sound={sound}
            onKeystroke={() => setKeys((k) => k + 1)}
            className="rounded-[22px] border border-[#DCE6F7] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8FF] to-[#EFF7FF] p-5 space-y-4"
            testId="demo-typing-sparkle-caret"
          >
            <div className="space-y-1.5">
              <label className="block font-display text-xs font-bold text-[#1A1429]">
                Input Baris Tunggal ({keys} ketukan)
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ketik kalimat apa saja di sini untuk melihat percikan bintang ✦..."
                className="orias-input-prism w-full h-11 px-4 text-sm text-[#1A1429] placeholder:text-[#8A94AC]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-display text-xs font-bold text-[#1A1429]">
                Catatan Multi-Baris (Textarea)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Coba ketik beberapa baris di sini..."
                className="orias-input-prism w-full p-3.5 text-sm text-[#1A1429] placeholder:text-[#8A94AC] resize-none"
              />
            </div>
          </OriasTypingEffect>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Sparkle Caret
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
