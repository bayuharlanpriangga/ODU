import type { OriasBadgeTone } from '../../../components/AvatarTag/Badge/OriasBadge';

export type OriasAiProviderId =
  | 'gemini'
  | 'openai'
  | 'anthropic'
  | 'groq'
  | 'deepseek'
  | 'openrouter'
  | (string & {});

export interface OriasAiProvider {
  id: OriasAiProviderId;
  name: string;
  shortName: string;
  tagline: string;
  accent: string;
  softBg: string;
  softBorder: string;
  badgeTone: OriasBadgeTone;
  keyPrefix?: string;
  keyPlaceholder: string;
  docsHint?: string;
  /** Official API model ID example shown as placeholder (not a hardcoded default list) */
  modelExample?: string;
  /** Short hint explaining the provider's official model ID format */
  modelFormatHint?: string;
  /** User-managed list of models for this provider (empty by default for future flexibility) */
  models: readonly string[];
}

export interface OriasAiApiKey {
  id: string;
  providerId: OriasAiProviderId;
  label: string;
  apiKey: string;
  model: string;
  createdAt: string;
}

export interface OriasAiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  providerId?: OriasAiProviderId;
  providerName?: string;
  model?: string;
}

export interface OriasAiChatThread {
  id: string;
  title: string;
  messages: readonly OriasAiChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface OriasAiKeyValidationResult {
  valid: boolean;
  error?: string;
  warning?: string;
}

export interface OriasAiKeyProviderGroup {
  provider: OriasAiProvider;
  keys: readonly OriasAiApiKey[];
}

export interface OriasAiDetectResult {
  provider: OriasAiProvider;
  confidence: 'exact' | 'heuristic';
}

export interface OriasAiModelFormatResult {
  valid: boolean;
  normalized: string;
  error?: string;
  suggestion?: string;
}

export type OriasAiModelVerifyStatus =
  | 'available'
  | 'not_found'
  | 'auth_error'
  | 'invalid_format'
  | 'network_error'
  | 'provider_error';

export interface OriasAiModelVerifyResult {
  available: boolean;
  status: OriasAiModelVerifyStatus;
  normalizedModel: string;
  message: string;
  suggestion?: string;
}

export interface OriasAiModelCheckRequest {
  url: string;
  headers: Record<string, string>;
  mode: 'single' | 'list';
}

/**
 * Official provider catalog with EMPTY default `models: []` so users manage their own
 * current & future models without stale hardcoded model lists.
 */
export const ORIAS_AI_PROVIDERS: readonly OriasAiProvider[] = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    shortName: 'Gemini',
    tagline: 'Multimodal cepat & konteks panjang',
    accent: '#4F46E5',
    softBg: '#EEF2FF',
    softBorder: '#C7D2FE',
    badgeTone: 'amethyst',
    keyPrefix: 'AIza',
    keyPlaceholder: 'AIzaSy...',
    docsHint: 'aistudio.google.com/apikey',
    modelExample: 'gemini-2.5-flash',
    modelFormatHint: 'Format resmi Gemini API tanpa prefix vendor (mis. gemini-2.5-flash)',
    models: [],
  },
  {
    id: 'openai',
    name: 'OpenAI',
    shortName: 'OpenAI',
    tagline: 'GPT & seri reasoning o-series',
    accent: '#059669',
    softBg: '#ECFDF5',
    softBorder: '#A7F3D0',
    badgeTone: 'emerald',
    keyPrefix: 'sk-',
    keyPlaceholder: 'sk-proj-...',
    docsHint: 'platform.openai.com/api-keys',
    modelExample: 'gpt-4.1-mini',
    modelFormatHint: 'Format resmi OpenAI API tanpa "openai/" (mis. gpt-4.1-mini, o4-mini)',
    models: [],
  },
  {
    id: 'anthropic',
    name: 'Anthropic Claude',
    shortName: 'Claude',
    tagline: 'Penulisan rapi & analisis mendalam',
    accent: '#D97706',
    softBg: '#FFFBEB',
    softBorder: '#FDE68A',
    badgeTone: 'citrine',
    keyPrefix: 'sk-ant-',
    keyPlaceholder: 'sk-ant-api03-...',
    docsHint: 'console.anthropic.com/settings/keys',
    modelExample: 'claude-sonnet-4-5',
    modelFormatHint: 'Format resmi Anthropic API tanpa prefix vendor (mis. claude-sonnet-4-5)',
    models: [],
  },
  {
    id: 'groq',
    name: 'Groq',
    shortName: 'Groq',
    tagline: 'Inferensi ultra-cepat LPU',
    accent: '#E11D48',
    softBg: '#FFF1F2',
    softBorder: '#FECDD3',
    badgeTone: 'rose',
    keyPrefix: 'gsk_',
    keyPlaceholder: 'gsk_...',
    docsHint: 'console.groq.com/keys',
    modelExample: 'llama-3.3-70b-versatile',
    modelFormatHint: 'ID katalog Groq (mis. llama-3.3-70b-versatile atau meta-llama/...)',
    models: [],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    shortName: 'DeepSeek',
    tagline: 'Hemat biaya & reasoning kuat',
    accent: '#0284C7',
    softBg: '#F0F9FF',
    softBorder: '#BAE6FD',
    badgeTone: 'ice',
    keyPrefix: 'sk-',
    keyPlaceholder: 'sk-...',
    docsHint: 'platform.deepseek.com/api_keys',
    modelExample: 'deepseek-chat',
    modelFormatHint: 'Format resmi DeepSeek API tanpa prefix vendor (mis. deepseek-chat)',
    models: [],
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    shortName: 'OpenRouter',
    tagline: '1 kunci untuk ratusan model lintas vendor',
    accent: '#7C3AED',
    softBg: '#F5F3FF',
    softBorder: '#DDD6FE',
    badgeTone: 'prism',
    keyPrefix: 'sk-or-',
    keyPlaceholder: 'sk-or-v1-...',
    docsHint: 'openrouter.ai/keys',
    modelExample: 'openai/gpt-4.1-mini',
    modelFormatHint: 'Wajib format vendor/model (mis. openai/gpt-4.1-mini, google/gemini-2.5-flash)',
    models: [],
  },
];

export function getAiProviderById(
  providerId: OriasAiProviderId | null | undefined,
  providers: readonly OriasAiProvider[] = ORIAS_AI_PROVIDERS
): OriasAiProvider | null {
  if (!providerId) return null;
  return providers.find((p) => p.id === providerId) ?? null;
}

/**
 * Masks a raw API key cleanly for display in the key vault without exposing secrets.
 */
export function maskApiKey(rawKey: string): string {
  const trimmed = rawKey.trim();
  if (!trimmed) return '••••••••';
  if (trimmed.length <= 8) {
    return `${trimmed.slice(0, 2)}••••${trimmed.slice(-2)}`;
  }
  const head = trimmed.slice(0, 6);
  const tail = trimmed.slice(-4);
  return `${head}••••••${tail}`;
}

/**
 * Validates an API key string against the chosen provider.
 */
export function validateProviderApiKey(
  rawKey: string,
  provider: OriasAiProvider | null
): OriasAiKeyValidationResult {
  const trimmed = rawKey.trim();
  if (!trimmed) {
    return { valid: false, error: 'Masukkan API key terlebih dahulu.' };
  }
  if (/\s/.test(trimmed)) {
    return { valid: false, error: 'API key tidak boleh mengandung spasi.' };
  }
  if (trimmed.length < 12) {
    return { valid: false, error: 'API key terlalu pendek (minimal 12 karakter).' };
  }
  if (provider?.keyPrefix && !trimmed.startsWith(provider.keyPrefix)) {
    return {
      valid: true,
      warning: `Kunci ${provider.shortName} biasanya diawali "${provider.keyPrefix}". Pastikan sesuai atau tetap simpan jika memakai proxy.`,
    };
  }
  return { valid: true };
}

/**
 * Automatically detects the AI provider from a raw API key prefix/pattern.
 */
export function detectProviderFromApiKey(
  rawKey: string,
  providers: readonly OriasAiProvider[] = ORIAS_AI_PROVIDERS
): OriasAiDetectResult | null {
  const trimmed = rawKey.trim();
  if (trimmed.length < 12 || /\s/.test(trimmed)) return null;

  const find = (id: OriasAiProviderId) => getAiProviderById(id, providers);

  if (/^AIza[0-9A-Za-z_-]{8,}$/.test(trimmed)) {
    const provider = find('gemini');
    if (provider) return { provider, confidence: 'exact' };
  }

  if (/^sk-ant-[0-9A-Za-z_-]{6,}$/.test(trimmed)) {
    const provider = find('anthropic');
    if (provider) return { provider, confidence: 'exact' };
  }

  if (/^sk-or-[0-9A-Za-z_-]{6,}$/.test(trimmed)) {
    const provider = find('openrouter');
    if (provider) return { provider, confidence: 'exact' };
  }

  if (/^gsk_[0-9A-Za-z_-]{8,}$/.test(trimmed)) {
    const provider = find('groq');
    if (provider) return { provider, confidence: 'exact' };
  }

  if (/^(sk-ds-|ds-)[0-9A-Za-z_-]{6,}$/.test(trimmed) || /^sk-[a-f0-9]{32}$/.test(trimmed)) {
    const provider = find('deepseek');
    if (provider) return { provider, confidence: 'exact' };
  }

  if (/^sk-(proj|svcacct|live|test)-[0-9A-Za-z_-]{6,}$/.test(trimmed)) {
    const provider = find('openai');
    if (provider) return { provider, confidence: 'exact' };
  }
  if (/^sk-[0-9A-Za-z_-]{12,}$/.test(trimmed)) {
    const provider = find('openai');
    if (provider) return { provider, confidence: 'heuristic' };
  }

  const sortedCustom = [...providers]
    .filter((p) => Boolean(p.keyPrefix))
    .sort((a, b) => (b.keyPrefix?.length ?? 0) - (a.keyPrefix?.length ?? 0));
  for (const p of sortedCustom) {
    if (p.keyPrefix && trimmed.startsWith(p.keyPrefix)) {
      return { provider: p, confidence: 'heuristic' };
    }
  }

  return null;
}

/**
 * Validates and normalizes a model ID against each provider's OFFICIAL REST API format.
 *
 * Official API rules:
 * - OpenAI API (`GET /v1/models/{model}`): bare model ID (e.g. `gpt-4.1-mini`, `o4-mini`), NOT `openai/...`
 * - Gemini API (`GET /v1beta/models/{model}`): bare model ID (e.g. `gemini-2.5-flash`), optional `models/` stripped, NOT `gemini/...`
 * - Anthropic API (`GET /v1/models/{model}`): bare model ID (e.g. `claude-sonnet-4-5`), NOT `anthropic/...`
 * - DeepSeek API (`GET /models`): bare model ID (e.g. `deepseek-chat`), NOT `deepseek/...`
 * - Groq API (`GET /openai/v1/models/{model}`): bare OR `vendor/model` (Groq catalog uses both)
 * - OpenRouter API (`GET /api/v1/models`): REQUIRED `vendor/model` (e.g. `openai/gpt-4.1-mini`, `google/gemini-2.5-flash`)
 */
export function validateProviderModelFormat(
  providerId: OriasAiProviderId,
  rawModel: string
): OriasAiModelFormatResult {
  const trimmed = rawModel.trim();
  if (!trimmed) {
    return { valid: false, normalized: '', error: 'Masukkan ID model terlebih dahulu.' };
  }
  if (/\s/.test(trimmed)) {
    return { valid: false, normalized: trimmed, error: 'ID model tidak boleh mengandung spasi.' };
  }

  if (providerId === 'openrouter') {
    const normalized = trimmed.toLowerCase();
    if (!/^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._:-]*$/.test(normalized)) {
      return {
        valid: false,
        normalized,
        error: 'OpenRouter wajib memakai format resmi "vendor/nama-model" (contoh: openai/gpt-4.1-mini).',
      };
    }
    return { valid: true, normalized };
  }

  if (providerId === 'gemini') {
    const lower = trimmed.toLowerCase();
    // Strip official Gemini resource prefix `models/` if pasted from REST docs
    const stripped = lower.startsWith('models/') ? lower.slice('models/'.length) : lower;
    if (stripped.includes('/')) {
      const bare = stripped.split('/').pop() ?? stripped;
      return {
        valid: false,
        normalized: stripped,
        suggestion: bare,
        error: `Gemini API resmi tidak memakai prefix "/" — gunakan "${bare}".`,
      };
    }
    if (!/^[a-z0-9][a-z0-9._-]{1,}$/.test(stripped)) {
      return {
        valid: false,
        normalized: stripped,
        error: 'Format model Gemini tidak valid (contoh resmi: gemini-2.5-flash).',
      };
    }
    return { valid: true, normalized: stripped };
  }

  if (providerId === 'openai' || providerId === 'anthropic' || providerId === 'deepseek') {
    const lower = trimmed.toLowerCase();
    if (lower.includes('/')) {
      const bare = lower.split('/').pop() ?? lower;
      const providerLabel =
        providerId === 'openai'
          ? 'OpenAI'
          : providerId === 'anthropic'
            ? 'Anthropic'
            : 'DeepSeek';
      return {
        valid: false,
        normalized: lower,
        suggestion: bare,
        error: `Format resmi ${providerLabel} API tanpa prefix vendor — gunakan "${bare}" (prefix "vendor/" hanya untuk OpenRouter).`,
      };
    }
    if (!/^[a-z0-9][a-z0-9._:-]{1,}$/.test(lower)) {
      return {
        valid: false,
        normalized: lower,
        error: `ID model tidak valid untuk ${providerId}.`,
      };
    }
    return { valid: true, normalized: lower };
  }

  if (providerId === 'groq') {
    const lower = trimmed.toLowerCase();
    if (!/^[a-z0-9][a-z0-9._-]*(\/[a-z0-9][a-z0-9._-]*)?$/.test(lower)) {
      return {
        valid: false,
        normalized: lower,
        error: 'Format model Groq tidak valid (contoh: llama-3.3-70b-versatile atau meta-llama/...).',
      };
    }
    return { valid: true, normalized: lower };
  }

  if (!/^[a-zA-Z0-9][a-zA-Z0-9._:/-]{1,}$/.test(trimmed)) {
    return { valid: false, normalized: trimmed, error: 'Format ID model tidak valid.' };
  }
  return { valid: true, normalized: trimmed };
}

/**
 * Builds the official zero-token metadata endpoint request for checking whether a model
 * exists and is accessible by the user's API key on the target provider.
 */
export function buildProviderModelCheckRequest(
  providerId: OriasAiProviderId,
  normalizedModel: string,
  apiKey: string
): OriasAiModelCheckRequest | null {
  const encoded = encodeURIComponent(normalizedModel);
  switch (providerId) {
    case 'gemini':
      return {
        url: `https://generativelanguage.googleapis.com/v1beta/models/${encoded}?key=${encodeURIComponent(apiKey)}`,
        headers: { Accept: 'application/json' },
        mode: 'single',
      };
    case 'openai':
      return {
        url: `https://api.openai.com/v1/models/${encoded}`,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
        mode: 'single',
      };
    case 'anthropic':
      return {
        url: `https://api.anthropic.com/v1/models/${encoded}`,
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
          Accept: 'application/json',
        },
        mode: 'single',
      };
    case 'groq':
      return {
        url: `https://api.groq.com/openai/v1/models/${encoded}`,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
        mode: 'single',
      };
    case 'deepseek':
      return {
        url: 'https://api.deepseek.com/models',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
        mode: 'list',
      };
    case 'openrouter':
      return {
        url: 'https://openrouter.ai/api/v1/models',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
        mode: 'list',
      };
    default:
      return null;
  }
}

export interface VerifyProviderModelOptions {
  providerId: OriasAiProviderId;
  model: string;
  apiKey: string;
  fetchImpl?: typeof fetch;
}

/**
 * Verifies model format & live availability against the provider's official `/models` endpoint
 * without spending generation tokens. Supports injectable `fetchImpl` for deterministic unit tests.
 */
export async function verifyProviderModelAvailability({
  providerId,
  model,
  apiKey,
  fetchImpl = typeof fetch !== 'undefined' ? fetch : undefined,
}: VerifyProviderModelOptions): Promise<OriasAiModelVerifyResult> {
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

  const key = apiKey.trim();
  if (!key) {
    return {
      available: false,
      status: 'auth_error',
      normalizedModel: fmt.normalized,
      message: 'API key diperlukan untuk menguji ketersediaan model.',
    };
  }

  const req = buildProviderModelCheckRequest(providerId, fmt.normalized, key);
  if (!req || !fetchImpl) {
    return {
      available: false,
      status: 'network_error',
      normalizedModel: fmt.normalized,
      message: 'Endpoint verifikasi otomatis tidak tersedia untuk provider ini.',
    };
  }

  try {
    const res = await fetchImpl(req.url, {
      method: 'GET',
      headers: req.headers,
    });

    if (res.status === 401 || res.status === 403) {
      return {
        available: false,
        status: 'auth_error',
        normalizedModel: fmt.normalized,
        message: 'API key ditolak atau tidak memiliki akses ke provider ini.',
      };
    }

    if (res.status === 404) {
      return {
        available: false,
        status: 'not_found',
        normalizedModel: fmt.normalized,
        message: `Model "${fmt.normalized}" tidak tersedia di provider ini.`,
      };
    }

    if (!res.ok) {
      return {
        available: false,
        status: 'provider_error',
        normalizedModel: fmt.normalized,
        message: `Provider merespons status HTTP ${res.status}.`,
      };
    }

    if (req.mode === 'list') {
      const payload = (await res.json()) as { data?: Array<{ id?: string }> };
      const list = Array.isArray(payload?.data) ? payload.data : [];
      const found = list.some(
        (entry) =>
          typeof entry?.id === 'string' &&
          entry.id.toLowerCase() === fmt.normalized.toLowerCase()
      );
      if (!found) {
        return {
          available: false,
          status: 'not_found',
          normalizedModel: fmt.normalized,
          message: `Model "${fmt.normalized}" tidak ditemukan pada katalog provider.`,
        };
      }
    }

    return {
      available: true,
      status: 'available',
      normalizedModel: fmt.normalized,
      message: `Model "${fmt.normalized}" tersedia & siap digunakan.`,
    };
  } catch {
    return {
      available: false,
      status: 'network_error',
      normalizedModel: fmt.normalized,
      message: 'Tidak dapat menjangkau endpoint provider (jaringan/CORS).',
    };
  }
}

/**
 * Formats an official API model ID for clean UI display by stripping leading
 * vendor/namespace prefixes (e.g. `"openai/gpt-oss-120b"` -> `"gpt-oss-120b"`,
 * `"google/gemini-2.5-flash"` -> `"gemini-2.5-flash"`), while keeping the full
 * raw model ID untouched for actual provider API requests.
 */
export function formatAiModelDisplayName(rawModel: string | null | undefined): string {
  const trimmed = (rawModel ?? '').trim();
  if (!trimmed) return '';
  const slashIdx = trimmed.lastIndexOf('/');
  if (slashIdx >= 0 && slashIdx < trimmed.length - 1) {
    return trimmed.slice(slashIdx + 1);
  }
  return trimmed;
}

/**
 * Groups saved API keys by their provider while preserving catalog ordering.
 * Only providers that have at least 1 saved API key are included.
 */
export function groupApiKeysByProvider(
  keys: readonly OriasAiApiKey[],
  providers: readonly OriasAiProvider[] = ORIAS_AI_PROVIDERS
): OriasAiKeyProviderGroup[] {
  const grouped = new Map<string, OriasAiApiKey[]>();
  for (const key of keys) {
    const bucket = grouped.get(key.providerId) ?? [];
    bucket.push(key);
    grouped.set(key.providerId, bucket);
  }

  const result: OriasAiKeyProviderGroup[] = [];
  for (const provider of providers) {
    const providerKeys = grouped.get(provider.id);
    if (providerKeys && providerKeys.length > 0) {
      result.push({ provider, keys: providerKeys });
      grouped.delete(provider.id);
    }
  }

  for (const [providerId, providerKeys] of grouped.entries()) {
    result.push({
      provider: {
        id: providerId,
        name: providerId,
        shortName: providerId,
        tagline: 'Provider Kustom',
        accent: '#5227CC',
        softBg: '#F4F0FF',
        softBorder: '#DDD6FE',
        badgeTone: 'amethyst',
        keyPlaceholder: 'api-key-...',
        models: [],
      },
      keys: providerKeys,
    });
  }

  return result;
}

/**
 * Derives a clean, concise thread title from the first user message in a conversation.
 */
export function deriveAiThreadTitle(
  messages: readonly OriasAiChatMessage[],
  fallback = 'Obrolan Baru',
  maxLength = 44
): string {
  const firstUser = messages.find((m) => m.role === 'user' && m.content.trim().length > 0);
  if (!firstUser) return fallback;
  const compact = firstUser.content.replace(/\s+/g, ' ').trim();
  if (compact.length <= maxLength) return compact;
  return `${compact.slice(0, Math.max(8, maxLength - 1)).trimEnd()}…`;
}

/**
 * Builds a clean single-line preview snippet from the latest message in a thread,
 * stripping common Markdown punctuation so thread cards stay legible.
 */
export function getAiThreadPreview(
  messages: readonly OriasAiChatMessage[],
  maxLength = 74
): string {
  const last = messages[messages.length - 1];
  if (!last) return '';
  const plain = last.content
    .replace(/```[\s\S]*?```/g, ' [kode] ')
    .replace(/[#*_`>~]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (!plain) return '';
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, Math.max(12, maxLength - 1)).trimEnd()}…`;
}

/**
 * Creates a fresh isolated Orias AI chat thread.
 * Starts cleanly empty by default so no unsolicited greeting pollutes the context window.
 */
export function createAiChatThread(options?: {
  id?: string;
  title?: string;
  initialMessages?: readonly OriasAiChatMessage[];
  nowLabel?: string;
}): OriasAiChatThread {
  const nowLabel = options?.nowLabel ?? 'Sekarang';
  const id =
    options?.id ?? `thread-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const messages: OriasAiChatMessage[] = options?.initialMessages
    ? [...options.initialMessages]
    : [];

  return {
    id,
    title: options?.title ?? deriveAiThreadTitle(messages),
    messages,
    createdAt: nowLabel,
    updatedAt: nowLabel,
  };
}

/**
 * Slices a thread's message history to the newest `maxMessages` entries when a context
 * window cap is configured, keeping API payloads lean without removing messages from the UI.
 */
export function sliceAiContextHistory(
  messages: readonly OriasAiChatMessage[],
  maxContextMessages?: number
): readonly OriasAiChatMessage[] {
  if (!maxContextMessages || maxContextMessages <= 0 || messages.length <= maxContextMessages) {
    return messages;
  }
  return messages.slice(messages.length - maxContextMessages);
}
