import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ORIAS_AI_PROVIDERS,
  buildProviderModelCheckRequest,
  createAiChatThread,
  deriveAiThreadTitle,
  detectProviderFromApiKey,
  formatAiModelDisplayName,
  getAiProviderById,
  getAiThreadPreview,
  groupApiKeysByProvider,
  maskApiKey,
  sliceAiContextHistory,
  validateProviderApiKey,
  validateProviderModelFormat,
  verifyProviderModelAvailability,
  type OriasAiApiKey,
} from '../../../lib/utils/Modals/aiChat.ts';
import {
  isSafeMarkdownHref,
  parseAiChatMarkdown,
  parseMarkdownInline,
} from '../../../lib/utils/Modals/aiChatMarkdown.ts';

function createMockResponse(status: number, body: unknown = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('aiChatUtils', () => {
  it('defines providers with empty default models for future-proof flexibility', () => {
    for (const provider of ORIAS_AI_PROVIDERS) {
      assert.equal(provider.models.length, 0);
      assert.ok(provider.modelExample);
    }
  });

  it('masks API keys safely without exposing full secrets', () => {
    assert.equal(maskApiKey('AIzaSyD-1234567890abcd9kP2'), 'AIzaSy••••••9kP2');
    assert.equal(maskApiKey('sk-1234'), 'sk••••34');
    assert.equal(maskApiKey('   '), '••••••••');
  });

  it('validates provider API keys and warns softly on non-standard prefixes', () => {
    const gemini = getAiProviderById('gemini');
    assert.ok(gemini);

    assert.equal(validateProviderApiKey('', gemini).valid, false);
    assert.equal(validateProviderApiKey('short', gemini).valid, false);
    assert.equal(validateProviderApiKey('AIzaSy with space 123', gemini).valid, false);

    const exact = validateProviderApiKey('AIzaSyD-9876543210abcdef', gemini);
    assert.equal(exact.valid, true);
    assert.equal(exact.warning, undefined);

    const proxy = validateProviderApiKey('custom-proxy-key-9876543210', gemini);
    assert.equal(proxy.valid, true);
    assert.ok(proxy.warning?.includes('AIza'));
  });

  it('groups saved BYOK keys cleanly by provider in catalog order', () => {
    const keys: OriasAiApiKey[] = [
      {
        id: 'k1',
        providerId: 'openai',
        label: 'OpenAI Kerja',
        apiKey: 'sk-proj-1234567890123456',
        model: 'gpt-4.1-mini',
        createdAt: '2026-12-03',
      },
      {
        id: 'k2',
        providerId: 'gemini',
        label: 'Gemini Pribadi',
        apiKey: 'AIzaSyD-1234567890123456',
        model: 'gemini-2.5-flash',
        createdAt: '2026-12-03',
      },
      {
        id: 'k3',
        providerId: 'gemini',
        label: 'Gemini Eksperimen',
        apiKey: 'AIzaSyE-9999999999999999',
        model: 'gemini-2.5-pro',
        createdAt: '2026-12-03',
      },
    ];

    const groups = groupApiKeysByProvider(keys, ORIAS_AI_PROVIDERS);
    assert.equal(groups.length, 2);
    assert.equal(groups[0].provider.id, 'gemini');
    assert.equal(groups[0].keys.length, 2);
    assert.equal(groups[1].provider.id, 'openai');
    assert.equal(groups[1].keys.length, 1);
  });

  it('auto-detects AI providers accurately from API key patterns', () => {
    assert.equal(detectProviderFromApiKey('AIzaSyD98x4K2pLq7mN1vB5cZ8')?.provider.id, 'gemini');
    assert.equal(detectProviderFromApiKey('sk-ant-api03-8kL2mN4pQ6rS8tU0')?.provider.id, 'anthropic');
    assert.equal(detectProviderFromApiKey('sk-or-v1-9a8b7c6d5e4f3g2h1i')?.provider.id, 'openrouter');
    assert.equal(detectProviderFromApiKey('gsk_9876543210abcdef1234')?.provider.id, 'groq');
    assert.equal(detectProviderFromApiKey('sk-0123456789abcdef0123456789abcdef')?.provider.id, 'deepseek');
    assert.equal(detectProviderFromApiKey('sk-proj-7a9f2d8c4b1e6g3h5j0k2m')?.provider.id, 'openai');
    assert.equal(detectProviderFromApiKey('short'), null);
    assert.equal(detectProviderFromApiKey('unknown-format-1234567890'), null);
  });

  it('enforces official provider API model ID formats and suggests corrections', () => {
    // OpenAI: bare ID valid; `openai/` prefix rejected with suggestion
    assert.equal(validateProviderModelFormat('openai', 'gpt-6-astra').valid, true);
    const openaiPrefixed = validateProviderModelFormat('openai', 'openai/gpt-6-astra');
    assert.equal(openaiPrefixed.valid, false);
    assert.equal(openaiPrefixed.suggestion, 'gpt-6-astra');

    // Gemini: bare ID valid, `models/` normalized, `gemini/` prefix rejected with suggestion
    assert.equal(validateProviderModelFormat('gemini', 'gemini-4-hydrogen').valid, true);
    const geminiResource = validateProviderModelFormat('gemini', 'models/gemini-2.5-flash');
    assert.equal(geminiResource.valid, true);
    assert.equal(geminiResource.normalized, 'gemini-2.5-flash');
    const geminiPrefixed = validateProviderModelFormat('gemini', 'gemini/gemini-4-hydrogen');
    assert.equal(geminiPrefixed.valid, false);
    assert.equal(geminiPrefixed.suggestion, 'gemini-4-hydrogen');

    // Anthropic & DeepSeek: bare IDs only
    assert.equal(validateProviderModelFormat('anthropic', 'claude-sonnet-4-5').valid, true);
    assert.equal(validateProviderModelFormat('anthropic', 'anthropic/claude-sonnet-4-5').valid, false);
    assert.equal(validateProviderModelFormat('deepseek', 'deepseek-reasoner').valid, true);
    assert.equal(validateProviderModelFormat('deepseek', 'deepseek/deepseek-reasoner').valid, false);

    // Groq: supports both bare and vendor/model
    assert.equal(validateProviderModelFormat('groq', 'llama-3.3-70b-versatile').valid, true);
    assert.equal(validateProviderModelFormat('groq', 'meta-llama/llama-4-scout-17b-16e-instruct').valid, true);

    // OpenRouter: strictly requires `vendor/model`
    assert.equal(validateProviderModelFormat('openrouter', 'openai/gpt-6-astra').valid, true);
    assert.equal(validateProviderModelFormat('openrouter', 'google/gemini-4-hydrogen:free').valid, true);
    assert.equal(validateProviderModelFormat('openrouter', 'gpt-6-astra').valid, false);
  });

  it('strips vendor prefixes for clean UI model display while preserving bare IDs', () => {
    assert.equal(formatAiModelDisplayName('openai/gpt-oss-120b'), 'gpt-oss-120b');
    assert.equal(formatAiModelDisplayName('gemini/gemini-3.8-flash'), 'gemini-3.8-flash');
    assert.equal(
      formatAiModelDisplayName('meta-llama/llama-4-scout-17b-16e-instruct'),
      'llama-4-scout-17b-16e-instruct'
    );
    assert.equal(formatAiModelDisplayName('gemini-2.5-flash'), 'gemini-2.5-flash');
    assert.equal(formatAiModelDisplayName('   '), '');
  });

  it('builds official provider verification endpoints cleanly', () => {
    const geminiReq = buildProviderModelCheckRequest('gemini', 'gemini-2.5-flash', 'AIzaTestKey');
    assert.equal(
      geminiReq?.url,
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash?key=AIzaTestKey'
    );

    const openaiReq = buildProviderModelCheckRequest('openai', 'gpt-4.1-mini', 'sk-proj-test');
    assert.equal(openaiReq?.url, 'https://api.openai.com/v1/models/gpt-4.1-mini');
    assert.equal(openaiReq?.headers.Authorization, 'Bearer sk-proj-test');

    const anthropicReq = buildProviderModelCheckRequest('anthropic', 'claude-sonnet-4-5', 'sk-ant-test');
    assert.equal(anthropicReq?.url, 'https://api.anthropic.com/v1/models/claude-sonnet-4-5');
    assert.equal(anthropicReq?.headers['x-api-key'], 'sk-ant-test');

    const openrouterReq = buildProviderModelCheckRequest('openrouter', 'openai/gpt-4.1-mini', 'sk-or-test');
    assert.equal(openrouterReq?.url, 'https://openrouter.ai/api/v1/models');
    assert.equal(openrouterReq?.mode, 'list');
  });

  it('verifies model availability against mocked provider endpoints across all outcomes', async () => {
    // 1. OpenAI available (200)
    const okOpenAI = await verifyProviderModelAvailability({
      providerId: 'openai',
      model: 'gpt-6-astra',
      apiKey: 'sk-proj-validkey123456',
      fetchImpl: async () => createMockResponse(200, { id: 'gpt-6-astra' }),
    });
    assert.equal(okOpenAI.available, true);
    assert.equal(okOpenAI.status, 'available');

    // 2. Gemini not found (404)
    const missingGemini = await verifyProviderModelAvailability({
      providerId: 'gemini',
      model: 'gemini-99-nonexistent',
      apiKey: 'AIzaSyValidKey123456',
      fetchImpl: async () => createMockResponse(404, { error: { message: 'Not found' } }),
    });
    assert.equal(missingGemini.available, false);
    assert.equal(missingGemini.status, 'not_found');

    // 3. Invalid format blocked before calling fetch
    let fetchCalled = false;
    const badFormat = await verifyProviderModelAvailability({
      providerId: 'openai',
      model: 'openai/gpt-6-astra',
      apiKey: 'sk-proj-validkey123456',
      fetchImpl: async () => {
        fetchCalled = true;
        return createMockResponse(200);
      },
    });
    assert.equal(fetchCalled, false);
    assert.equal(badFormat.status, 'invalid_format');
    assert.equal(badFormat.suggestion, 'gpt-6-astra');

    // 4. OpenRouter list mode checks catalog membership
    const okOpenRouter = await verifyProviderModelAvailability({
      providerId: 'openrouter',
      model: 'openai/gpt-6-astra',
      apiKey: 'sk-or-v1-validkey123456',
      fetchImpl: async () =>
        createMockResponse(200, {
          data: [{ id: 'google/gemini-2.5-flash' }, { id: 'openai/gpt-6-astra' }],
        }),
    });
    assert.equal(okOpenRouter.available, true);
    assert.equal(okOpenRouter.status, 'available');

    const missingOpenRouter = await verifyProviderModelAvailability({
      providerId: 'openrouter',
      model: 'openai/does-not-exist',
      apiKey: 'sk-or-v1-validkey123456',
      fetchImpl: async () =>
        createMockResponse(200, { data: [{ id: 'openai/gpt-6-astra' }] }),
    });
    assert.equal(missingOpenRouter.available, false);
    assert.equal(missingOpenRouter.status, 'not_found');

    // 5. Auth error (401)
    const authFail = await verifyProviderModelAvailability({
      providerId: 'anthropic',
      model: 'claude-sonnet-4-5',
      apiKey: 'sk-ant-invalidkey123456',
      fetchImpl: async () => createMockResponse(401),
    });
    assert.equal(authFail.available, false);
    assert.equal(authFail.status, 'auth_error');

    // 6. Network/CORS error handled gracefully
    const netFail = await verifyProviderModelAvailability({
      providerId: 'deepseek',
      model: 'deepseek-chat',
      apiKey: 'sk-0123456789abcdef0123456789abcdef',
      fetchImpl: async () => {
        throw new Error('Failed to fetch');
      },
    });
    assert.equal(netFail.available, false);
    assert.equal(netFail.status, 'network_error');
  });
});

describe('aiChatMarkdown', () => {
  it('parses LLM headings, bullet lists, and bold emphasis cleanly without raw symbols', () => {
    const sample = [
      'Karena berada di rumah 10, identitasnya kuat.',
      '- **Kekuatan:** Inisiatif dan semangat kompetitif.',
      '- **Tantangan:** Kesabaran yang terbatas.',
      '',
      '### 2. Penampilan & Cara Menyapa Dunia – **Ascendant Cancer**',
    ].join('\n');

    const blocks = parseAiChatMarkdown(sample);
    assert.equal(blocks.length, 3);

    assert.equal(blocks[0].type, 'paragraph');
    assert.equal(blocks[1].type, 'unordered-list');
    if (blocks[1].type === 'unordered-list') {
      assert.equal(blocks[1].items.length, 2);
      assert.equal(blocks[1].items[0].children[0].type, 'bold');
      if (blocks[1].items[0].children[0].type === 'bold') {
        assert.deepEqual(blocks[1].items[0].children[0].children, [
          { type: 'text', value: 'Kekuatan:' },
        ]);
      }
    }

    assert.equal(blocks[2].type, 'heading');
    if (blocks[2].type === 'heading') {
      assert.equal(blocks[2].level, 3);
      assert.equal(blocks[2].children[0].type, 'text');
      assert.equal(blocks[2].children[1].type, 'bold');
    }
  });

  it('parses fenced code blocks, tables, ordered lists, blockquotes, and dividers', () => {
    const sample = [
      '1. Pertama *miring* dan `inline()`',
      '2. Kedua ~~coret~~ dan ***tebal miring***',
      '',
      '> Kutipan bijak penyihir.',
      '',
      '---',
      '',
      '| Planet | Zodiak |',
      '| --- | --- |',
      '| Matahari | **Aries** |',
      '',
      '```ts',
      'const x = 42;',
      '```',
    ].join('\n');

    const blocks = parseAiChatMarkdown(sample);
    assert.deepEqual(
      blocks.map((b) => b.type),
      ['ordered-list', 'blockquote', 'hr', 'table', 'code-block']
    );

    const table = blocks[3];
    if (table.type === 'table') {
      assert.equal(table.headers.length, 2);
      assert.equal(table.rows.length, 1);
      assert.equal(table.rows[0][1][0].type, 'bold');
    }

    const code = blocks[4];
    if (code.type === 'code-block') {
      assert.equal(code.language, 'ts');
      assert.equal(code.code, 'const x = 42;');
    }
  });

  it('allows safe http/https/mailto links and strips unsafe javascript: links', () => {
    assert.equal(isSafeMarkdownHref('https://orias.my.id'), true);
    assert.equal(isSafeMarkdownHref('mailto:halo@orias.my.id'), true);
    assert.equal(isSafeMarkdownHref('javascript:alert(1)'), false);

    const tokens = parseMarkdownInline(
      'Buka [Orias](https://orias.my.id) dan [Jahat](javascript:alert(1))'
    );
    const linkToken = tokens.find((t) => t.type === 'link');
    assert.ok(linkToken && linkToken.type === 'link');
    assert.equal(linkToken.href, 'https://orias.my.id');

    // Unsafe link downgraded safely to plain text
    assert.equal(
      tokens.some((t) => t.type === 'link' && t.href.startsWith('javascript:')),
      false
    );
    assert.equal(
      tokens.some((t) => t.type === 'text' && t.value === 'Jahat'),
      true
    );
  });
});

describe('aiChat multi-thread helpers', () => {
  it('derives concise thread titles from the first user message and strips markdown in previews', () => {
    const emptyThread = createAiChatThread({ id: 't-1', nowLabel: '10:00' });
    assert.equal(emptyThread.title, 'Obrolan Baru');
    assert.equal(emptyThread.messages.length, 0);
    assert.equal(getAiThreadPreview(emptyThread.messages), '');

    const msgs = [
      ...emptyThread.messages,
      {
        id: 'u1',
        role: 'user' as const,
        content: 'Tolong jelaskan arti Ascendant Cancer pada chart synastry ini secara detail',
      },
      {
        id: 'a1',
        role: 'assistant' as const,
        content: '### Ascendant Cancer\n- **Kekuatan:** Hangat dan intuitif.',
      },
    ];

    const title = deriveAiThreadTitle(msgs, 'Obrolan Baru', 36);
    assert.ok(title.endsWith('…'));
    assert.ok(title.length <= 36);

    const preview = getAiThreadPreview(msgs);
    assert.equal(preview.includes('###'), false);
    assert.equal(preview.includes('**'), false);
    assert.ok(preview.includes('Ascendant Cancer'));
  });

  it('slices context history cleanly when maxContextMessages is configured', () => {
    const history = Array.from({ length: 10 }, (_, idx) => ({
      id: `m-${idx}`,
      role: (idx % 2 === 0 ? 'user' : 'assistant') as 'user' | 'assistant',
      content: `Pesan ${idx}`,
    }));

    assert.equal(sliceAiContextHistory(history).length, 10);
    const trimmed = sliceAiContextHistory(history, 4);
    assert.equal(trimmed.length, 4);
    assert.equal(trimmed[0].id, 'm-6');
    assert.equal(trimmed[3].id, 'm-9');
  });
});
