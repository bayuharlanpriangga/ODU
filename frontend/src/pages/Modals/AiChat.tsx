import { useMemo, useState } from 'react';
import {
  ORIAS_AI_PROVIDERS,
  OriasAiChatBubble,
  OriasAiKeyForm,
  OriasAiKeyVault,
  OriasButton,
  OriasDropDown,
  OriasPlaygroundCard,
  validateProviderModelFormat,
  verifyProviderModelAvailability,
  type OriasAiApiKey,
  type OriasAiProvider,
  type OriasAiProviderId,
  type OriasAiVerifyModelFn,
  type OriasChatBubbleSkinId,
} from '@orias/ui';

const DEMO_BUBBLE_SKIN_OPTIONS: readonly { value: OriasChatBubbleSkinId | 'none'; label: string }[] = [
  { value: 'arcane-rune', label: 'Skin: Grimoire Rune' },
  { value: 'prism-orbit', label: 'Skin: Prism Orbit' },
  { value: 'celestial-astrolabe', label: 'Skin: Celestial Astrolabe' },
  { value: 'cosmic-nebula', label: 'Skin: Cosmic Nebula' },
  { value: 'crystal-crown', label: 'Skin: Crystal Crown' },
  { value: 'sakura-bloom', label: 'Skin: Sakura Bloom' },
  { value: 'starlight-cloud', label: 'Skin: Starlight Cloud' },
  { value: 'none', label: 'Skin: Polos (Default)' },
];
import { CodeBlock } from '../../components/CodeBlock';

const DEMO_API_KEYS: readonly OriasAiApiKey[] = [
  {
    id: 'demo-gemini-1',
    providerId: 'gemini',
    label: 'Gemini Pribadi',
    apiKey: 'AIzaSyD98x4K2pLq7mN1vB5cZ8wR3tY6uH2jF4aP',
    model: 'gemini-2.5-flash',
    createdAt: '2026-12-01',
  },
  {
    id: 'demo-gemini-2',
    providerId: 'gemini',
    label: 'Gemini Pro Riset',
    apiKey: 'AIzaSyK44mN8pQ2rS6tU0vW2xY4zA6bC8dE9fG1',
    model: 'gemini-2.5-pro',
    createdAt: '2026-12-02',
  },
  {
    id: 'demo-openai-1',
    providerId: 'openai',
    label: 'OpenAI Kerja',
    apiKey: 'sk-proj-7a9f2d8c4b1e6g3h5j0k2m4n6p8q1r3s5t7v',
    model: 'gpt-4.1-mini',
    createdAt: '2026-12-03',
  },
];

const DEMO_KEY_STRINGS = new Set(DEMO_API_KEYS.map((k) => k.apiKey));

/**
 * Uses the real official provider `/models` verifier when the user tests with their own API key,
 * and simulates realistic format + availability checks when using the preloaded demo keys.
 */
const docsVerifyModel: OriasAiVerifyModelFn = async ({ providerId, model, apiKey }) => {
  if (!DEMO_KEY_STRINGS.has(apiKey)) {
    return verifyProviderModelAvailability({ providerId, model, apiKey });
  }
  const fmt = validateProviderModelFormat(providerId, model);
  if (!fmt.valid) {
    return {
      available: false,
      status: 'invalid_format',
      normalizedModel: fmt.normalized,
      message: fmt.error ?? 'Format ID model tidak valid.',
      suggestion: fmt.suggestion,
    };
  }
  await new Promise((r) => window.setTimeout(r, 420));
  const looksValidDemoModel =
    providerId === 'openai'
      ? /^(gpt-|o1|o3|o4|chatgpt-)/i.test(fmt.normalized)
      : providerId === 'gemini'
        ? /^(gemini-|gemma-|imagen-|veo-)/i.test(fmt.normalized)
        : providerId === 'anthropic'
          ? /^claude-/i.test(fmt.normalized)
          : providerId === 'deepseek'
            ? /^deepseek-/i.test(fmt.normalized)
            : providerId === 'groq'
              ? /^(llama|meta-llama\/|qwen|mixtral|gemma|openai\/)/i.test(fmt.normalized)
              : providerId === 'openrouter'
                ? /^[a-z0-9._-]+\/[a-z0-9._:-]+$/i.test(fmt.normalized)
                : true;

  if (!looksValidDemoModel || /not-found|invalid|404|fake/i.test(fmt.normalized)) {
    return {
      available: false,
      status: 'not_found',
      normalizedModel: fmt.normalized,
      message: `Model "${fmt.normalized}" tidak tersedia di provider ini.`,
    };
  }
  return {
    available: true,
    status: 'available',
    normalizedModel: fmt.normalized,
    message: `Model "${fmt.normalized}" tersedia & terhubung.`,
  };
};

const AI_CHAT_CODE_TABS = [
  {
    id: 'floating',
    label: 'OriasAiChatBubble',
    title: 'OriasAiChatBubble.tsx — Floating Chat + Stacked BYOK & Live Model Verify',
    code: `import { OriasAiChatBubble, OriasProvider } from '@bayuharlanpriangga/orias-ui';

export function AppWithAiAssistant({ userBubbleSkin }: { userBubbleSkin: 'arcane-rune' | 'prism-orbit' | 'none' }) {
  return (
    // Pasang sekali di OriasProvider (atau langsung via prop chatBubbleSkin) agar bubble AI & balasan user memakai skin aktif
    <OriasProvider chatBubbleSkin={userBubbleSkin}>
      <OriasAiChatBubble
        assistantName="Orias AI"
        position="bottom-right"
        storageKey="orias-byok-keys"
        onSendMessage={async ({ message, activeKey, provider }) => {
          if (!activeKey || !provider) {
            return 'Klik ikon kunci lalu "+" untuk menambahkan API key Anda.';
          }
          return callProviderApi(provider.id, activeKey.apiKey, activeKey.model, message);
        }}
      />
    </OriasProvider>
  );
}`,
  },
  {
    id: 'standalone',
    label: 'Vault & Form Terpisah',
    title: 'OriasAiKeyVault & OriasAiKeyForm — Kelola Provider & Model Fleksibel',
    code: `import { OriasAiKeyVault, OriasAiKeyForm } from '@bayuharlanpriangga/orias-ui';

export function AiByokSettings({ keys, activeKeyId, providers, setKeys, setActiveKeyId, onAddModel, onDeleteModel }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <OriasAiKeyVault
        apiKeys={keys}
        activeKeyId={activeKeyId}
        providers={providers}
        onAddProviderModel={onAddModel}
        onDeleteProviderModel={onDeleteModel}
        onSelectKey={setActiveKeyId}
        onDeleteKey={(id) => setKeys((prev) => prev.filter((k) => k.id !== id))}
        onChangeModel={(id, model) =>
          setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, model } : k)))
        }
      />

      <OriasAiKeyForm
        providers={providers}
        onSubmitKeys={(entries) => {
          const created = entries.map((e) => ({
            ...e,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
          }));
          setKeys((prev) => [...created, ...prev]);
          setActiveKeyId(created[0].id);
        }}
      />
    </div>
  );
}`,
  },
] as const;

export function AiChat() {
  const [floatingDemo, setFloatingDemo] = useState(false);
  const [activeBubbleSkin, setActiveBubbleSkin] = useState<OriasChatBubbleSkinId | 'none'>(
    'arcane-rune'
  );

  const [standaloneKeys, setStandaloneKeys] = useState<OriasAiApiKey[]>([
    ...DEMO_API_KEYS,
  ]);
  const [standaloneActiveId, setStandaloneActiveId] = useState<string | null>(
    DEMO_API_KEYS[0].id
  );
  const [standaloneModels, setStandaloneModels] = useState<
    Record<string, readonly string[]>
  >({
    gemini: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    openai: ['gpt-4.1-mini'],
  });

  const standaloneProviders = useMemo<readonly OriasAiProvider[]>(
    () =>
      ORIAS_AI_PROVIDERS.map((p) =>
        standaloneModels[p.id] ? { ...p, models: standaloneModels[p.id] } : p
      ),
    [standaloneModels]
  );

  const handleStandaloneAddModel = (providerId: OriasAiProviderId, model: string) => {
    const cur = standaloneProviders.find((p) => p.id === providerId)?.models ?? [];
    if (cur.includes(model)) return;
    setStandaloneModels((prev) => ({ ...prev, [providerId]: [...cur, model] }));
    setStandaloneKeys((prev) =>
      prev.map((k) => (k.providerId === providerId && !k.model ? { ...k, model } : k))
    );
  };

  const handleStandaloneDeleteModel = (providerId: OriasAiProviderId, model: string) => {
    const cur = standaloneProviders.find((p) => p.id === providerId)?.models ?? [];
    const next = cur.filter((m) => m !== model);
    setStandaloneModels((prev) => ({ ...prev, [providerId]: next }));
    setStandaloneKeys((prev) =>
      prev.map((k) =>
        k.providerId === providerId && k.model === model
          ? { ...k, model: next[0] ?? '' }
          : k
      )
    );
  };

  return (
    <div className="space-y-10" data-testid="modal-subpage-ai-chat">
      {/* 01. Ai Chat Playground inside official OriasPlaygroundCard (auto-fits content height) */}
      <OriasPlaygroundCard
        title="01. Ai Chat"
        stageTone="ice"
        padding="lg"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <div className="w-[190px]">
              <OriasDropDown
                size="sm"
                ariaLabel="Pilih skin chat bubble aktif"
                value={activeBubbleSkin}
                options={DEMO_BUBBLE_SKIN_OPTIONS}
                onChange={(val) =>
                  setActiveBubbleSkin(val as OriasChatBubbleSkinId | 'none')
                }
              />
            </div>
            <OriasButton
              variant={floatingDemo ? 'ice' : 'outline'}
              size="sm"
              onClick={() => setFloatingDemo((f) => !f)}
              className="!h-9 !px-3.5"
            >
              <span>
                {floatingDemo ? 'Matikan Floating Pojok' : 'Coba Floating di Pojok Layar'}
              </span>
            </OriasButton>
          </div>
        }
        testId="ai-chat-bubble-playground"
      >
        <div className="flex flex-col items-center justify-center py-2">
          <OriasAiChatBubble
            floating={false}
            defaultOpen
            assistantName="Orias AI"
            chatBubbleSkin={activeBubbleSkin}
            initialApiKeys={DEMO_API_KEYS}
            initialActiveKeyId={DEMO_API_KEYS[0].id}
            onVerifyModel={docsVerifyModel}
            testId="docs-inline-ai-bubble"
          />
        </div>
      </OriasPlaygroundCard>

      {floatingDemo && (
        <OriasAiChatBubble
          floating
          position="bottom-left"
          defaultOpen
          assistantName="Orias AI"
          chatBubbleSkin={activeBubbleSkin}
          initialApiKeys={DEMO_API_KEYS}
          initialActiveKeyId={DEMO_API_KEYS[0].id}
          onVerifyModel={docsVerifyModel}
          testId="docs-floating-ai-bubble"
        />
      )}

      {/* 02. Standalone Provider & Multi-Input BYOK inside official OriasPlaygroundCard */}
      <OriasPlaygroundCard
        title="02. Provider & Multi-Input BYOK"
        stageTone="silver"
        padding="md"
        testId="ai-chat-byok-playground"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 rounded-[24px] bg-white border border-[#DCE5F5] p-5 sm:p-6 shadow-[0_18px_44px_-32px_rgba(82,39,204,0.25)] space-y-4">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EAEFF9]">
              <h3 className="font-display text-sm font-extrabold text-[#1A1429]">
                Provider
              </h3>
              <span className="font-mono text-[10.5px] font-bold text-[#5227CC]">
                Klik logo untuk detail &amp; kelola model
              </span>
            </div>
            <OriasAiKeyVault
              apiKeys={standaloneKeys}
              activeKeyId={standaloneActiveId}
              providers={standaloneProviders}
              onAddProviderModel={handleStandaloneAddModel}
              onDeleteProviderModel={handleStandaloneDeleteModel}
              onVerifyModel={docsVerifyModel}
              onSelectKey={setStandaloneActiveId}
              onDeleteKey={(id) => {
                setStandaloneKeys((prev) => {
                  const next = prev.filter((k) => k.id !== id);
                  if (standaloneActiveId === id) {
                    setStandaloneActiveId(next[0]?.id ?? null);
                  }
                  return next;
                });
              }}
              onChangeModel={(id, model) => {
                setStandaloneKeys((prev) =>
                  prev.map((k) => (k.id === id ? { ...k, model } : k))
                );
              }}
              testId="docs-standalone-vault"
            />
          </div>

          <div className="lg:col-span-6 rounded-[24px] bg-white border border-[#DCE5F5] p-5 sm:p-6 shadow-[0_18px_44px_-32px_rgba(82,39,204,0.25)] space-y-4">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EAEFF9]">
              <h3 className="font-display text-sm font-extrabold text-[#1A1429]">
                Tambah API Key
              </h3>
              <span className="font-mono text-[10.5px] font-semibold text-[#64748B]">
                Auto-detect multi-key
              </span>
            </div>
            <OriasAiKeyForm
              providers={standaloneProviders}
              onSubmitKeys={(entries) => {
                const today = new Date().toISOString().slice(0, 10);
                const createdList: OriasAiApiKey[] = entries.map((entry, idx) => ({
                  ...entry,
                  id: `demo-key-${Date.now()}-${idx}`,
                  createdAt: today,
                }));
                setStandaloneKeys((prev) => [...createdList, ...prev]);
                setStandaloneModels((prev) => {
                  const next = { ...prev };
                  for (const item of createdList) {
                    if (!item.model) continue;
                    const cur = next[item.providerId] ?? [];
                    if (!cur.includes(item.model)) {
                      next[item.providerId] = [...cur, item.model];
                    }
                  }
                  return next;
                });
                if (createdList[0]) {
                  setStandaloneActiveId(createdList[0].id);
                }
              }}
              testId="docs-standalone-form"
            />
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3 pt-2">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode AI Chat &amp; BYOK
        </h2>
        <CodeBlock tabs={AI_CHAT_CODE_TABS} />
      </section>
    </div>
  );
}
