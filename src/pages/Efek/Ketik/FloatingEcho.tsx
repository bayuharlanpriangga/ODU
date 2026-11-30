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
    id: 'floating-echo',
    label: 'Floating Echo',
    title: 'OriasTypingEffect — Style Floating Echo (Gema Huruf Melayang)',
    code: `import { OriasTypingEffect } from '@bayuharlanpriangga/orias-ui';

export function AppWithFloatingEchoTyping() {
  return (
    <OriasTypingEffect
      variant="floating-echo"
      sound="harp-whisper"
    />
  );
}`,
  },
] as const;

export function FloatingEcho() {
  const [sound, setSound] = useState<OriasTypingSoundStyle>('harp-whisper');
  const [text, setText] = useState('');
  const [keys, setKeys] = useState(0);
  const exp = useOriasExperience();
  const isGlobalActive = exp?.state.typingEffect === 'floating-echo';

  return (
    <div className="space-y-10" data-testid="efek-ketik-floating-echo">
      <OriasPlaygroundCard
        title="01. Floating Echo (Gema Huruf & Bintang Melayang)"
        description="Bayangan karakter yang baru Anda ketik melayang naik membesar lembut disertai bintang mikro — super playful dan cocok dipadukan dengan suara Harp Whisper!"
        testId="efek-ketik-floating-echo-playground"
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
                  exp.setTypingEffect(isGlobalActive ? 'none' : 'floating-echo');
                }}
              >
                <span>{isGlobalActive ? 'Aktif di Web ✦ (Matikan)' : 'Pasang di Seluruh Web'}</span>
              </OriasButton>
            )}
          </div>

          <OriasTypingEffect
            scope="container"
            variant="floating-echo"
            sound={sound}
            onKeystroke={() => setKeys((k) => k + 1)}
            className="rounded-[22px] border border-[#DCE6F7] bg-gradient-to-br from-[#FBF8FF] via-[#FFFFFF] to-[#FFFDF2] p-6 space-y-3"
            testId="demo-typing-floating-echo"
          >
            <label className="block font-display text-xs font-bold text-[#1A1429]">
              Ketik Mantra atau Catatan ({keys} huruf terpantul)
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ketik di sini — setiap huruf akan melayang naik!"
              className="orias-input-prism w-full h-12 px-4 text-sm text-[#1A1429] placeholder:text-[#8A94AC]"
            />
          </OriasTypingEffect>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Floating Echo
        </h2>
        <CodeBlock tabs={CODE_TABS} />
      </section>
    </div>
  );
}
